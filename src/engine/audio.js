export const startCeremonyAnthem = (ctx) => {
  if (!ctx || typeof ctx.createGain !== 'function' || typeof ctx.createOscillator !== 'function') {
    return () => {};
  }
  let stopped = false;
  let loopTimer = null;
  const activeNodes = new Set();

  const master = ctx.createGain();
  const now0 = ctx.currentTime || 0;
  try {
    master.gain.setValueAtTime(0.0001, now0);
    master.gain.exponentialRampToValueAtTime(0.22, now0 + 0.18);
  } catch (err) {
    master.gain.value = 0.20;
  }
  master.connect(ctx.destination);

  const spawnTone = (freq, startAt, dur, type = 'triangle', peakGain = 0.22, useFilter = false) => {
    if (stopped) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startAt);

      let tail = gain;
      if (useFilter && typeof ctx.createBiquadFilter === 'function') {
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(Math.max(900, freq * 3.2), startAt);
        osc.connect(filter);
        filter.connect(gain);
      } else {
        osc.connect(gain);
      }
      tail.connect(master);

      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.001, peakGain), startAt + Math.min(0.05, dur * 0.2));
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);

      activeNodes.add(osc);
      osc.onended = () => {
        activeNodes.delete(osc);
        try { osc.disconnect(); gain.disconnect(); } catch (err) {}
      };
      osc.start(startAt);
      osc.stop(startAt + dur + 0.04);
    } catch (err) {}
  };

  const spawnTimpani = (freq, startAt, dur = 0.65) => {
    if (stopped) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * 1.45, startAt);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq * 0.68), startAt + Math.min(0.18, dur));
      gain.gain.setValueAtTime(0.001, startAt);
      gain.gain.exponentialRampToValueAtTime(0.32, startAt + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);
      osc.connect(gain);
      gain.connect(master);
      activeNodes.add(osc);
      osc.onended = () => {
        activeNodes.delete(osc);
        try { osc.disconnect(); gain.disconnect(); } catch (err) {}
      };
      osc.start(startAt);
      osc.stop(startAt + dur + 0.04);
    } catch (err) {}
  };

  // 1. Ünnepélyes nyitó rézfúvós fanfár + harangjáték (0.0 – 4.5 mp)
  const t0 = now0 + 0.06;
  spawnTimpani(98, t0, 0.7);
  [261.63, 392.00, 523.25].forEach(f => spawnTone(f, t0, 0.34, 'sawtooth', 0.14, true));
  [392.00, 493.88, 587.33].forEach(f => spawnTone(f, t0 + 0.36, 0.28, 'sawtooth', 0.14, true));
  [349.23, 440.00, 523.25].forEach(f => spawnTone(f, t0 + 0.68, 0.34, 'sawtooth', 0.14, true));
  [392.00, 493.88, 659.25].forEach(f => spawnTone(f, t0 + 1.06, 0.45, 'sawtooth', 0.15, true));
  spawnTimpani(130.81, t0 + 1.56, 0.9);
  [261.63, 523.25, 659.25, 783.99, 1046.50].forEach(f => spawnTone(f, t0 + 1.56, 1.45, 'sawtooth', 0.12, true));

  // Csillogó gála harang-arpeggió
  [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98].forEach((f, idx) => {
    spawnTone(f, t0 + 2.05 + idx * 0.13, 0.75, 'sine', 0.13, false);
  });

  // 2. Fenséges keringőző gála-harmóniamenet (12 másodpercenként ismétlődve)
  const galaProgression = [
    { bass: 130.81, chord: [261.63, 329.63, 392.00, 493.88], bell: 783.99 },
    { bass: 123.47, chord: [246.94, 293.66, 392.00, 493.88], bell: 783.99 },
    { bass: 110.00, chord: [220.00, 261.63, 329.63, 392.00], bell: 659.25 },
    { bass: 87.31,  chord: [220.00, 261.63, 329.63, 349.23], bell: 698.46 },
    { bass: 146.83, chord: [261.63, 349.23, 440.00], bell: 880.00 },
    { bass: 98.00,  chord: [246.94, 293.66, 349.23, 392.00], bell: 783.99 },
    { bass: 98.00,  chord: [246.94, 293.66, 349.23, 493.88], bell: 987.77 },
    { bass: 130.81, chord: [261.63, 329.63, 392.00, 587.33], bell: 1046.50 }
  ];

  const scheduleGalaLoop = (startAt) => {
    if (stopped) return;
    galaProgression.forEach((bar, i) => {
      const barTime = startAt + i * 1.5;
      spawnTone(bar.bass, barTime, 1.42, 'triangle', 0.18, false);
      bar.chord.forEach(f => spawnTone(f, barTime, 1.44, 'triangle', 0.08, true));
      spawnTone(bar.bell, barTime + 0.15, 0.9, 'sine', 0.08, false);
      spawnTone(bar.bell * 1.25, barTime + 0.78, 0.65, 'sine', 0.06, false);
    });
  };

  const firstLoopAt = t0 + 4.4;
  const startLoopTimeout = setTimeout(() => {
    if (stopped) return;
    const cTime = ctx.currentTime || 0;
    scheduleGalaLoop(cTime + 0.05);
    loopTimer = setInterval(() => {
      if (stopped) return;
      scheduleGalaLoop((ctx.currentTime || 0) + 0.05);
    }, 12000);
  }, Math.max(0, (firstLoopAt - now0) * 1000));

  return () => {
    if (stopped) return;
    stopped = true;
    clearTimeout(startLoopTimeout);
    if (loopTimer) clearInterval(loopTimer);
    try {
      const tStop = ctx.currentTime || 0;
      master.gain.cancelScheduledValues(tStop);
      master.gain.setValueAtTime(master.gain.value || 0.1, tStop);
      master.gain.exponentialRampToValueAtTime(0.0001, tStop + 0.18);
    } catch (err) {}
    activeNodes.forEach(osc => {
      try { osc.stop(); } catch (err) {}
      try { osc.disconnect(); } catch (err) {}
    });
    activeNodes.clear();
    setTimeout(() => {
      try { master.disconnect(); } catch (err) {}
    }, 220);
  };
};
