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

const safeNow = (ctx) => (typeof ctx?.currentTime === 'number' ? ctx.currentTime : 0);

const playTone = (ctx, { freq, endFreq = null, type = 'sine', startOffset = 0, dur = 0.2, peakGain = 0.14, filterHz = null, filterType = 'lowpass' }) => {
  if (!ctx || typeof ctx.createGain !== 'function' || typeof ctx.createOscillator !== 'function') return;
  try {
    const t0 = safeNow(ctx) + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (typeof endFreq === 'number' && typeof osc.frequency.exponentialRampToValueAtTime === 'function') {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
    }

    if (filterHz && typeof ctx.createBiquadFilter === 'function') {
      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.setValueAtTime(filterHz, t0);
      osc.connect(filter);
      filter.connect(gain);
    } else {
      osc.connect(gain);
    }
    gain.connect(ctx.destination);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.001, peakGain), t0 + Math.min(0.02, dur * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    osc.onended = () => {
      try { osc.disconnect(); gain.disconnect(); } catch (err) {}
    };
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  } catch (err) {}
};

const playNoiseBurst = (ctx, { startOffset = 0, dur = 0.12, peakGain = 0.08, filterType = 'bandpass', filterHz = 1800, q = 1.4, attack = 0.015 }) => {
  if (!ctx || typeof ctx.createBuffer !== 'function' || typeof ctx.createBufferSource !== 'function' || typeof ctx.createGain !== 'function') return;
  try {
    const sr = ctx.sampleRate || 44100;
    const length = Math.max(256, Math.floor(sr * dur));
    const buffer = ctx.createBuffer(1, length, sr);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const t0 = safeNow(ctx) + startOffset;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const gain = ctx.createGain();

    if (typeof ctx.createBiquadFilter === 'function') {
      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.setValueAtTime(filterHz, t0);
      if (filter.Q) filter.Q.setValueAtTime(q, t0);
      src.connect(filter);
      filter.connect(gain);
    } else {
      src.connect(gain);
    }
    gain.connect(ctx.destination);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.001, peakGain), t0 + Math.min(attack, dur * 0.45));
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    src.onended = () => {
      try { src.disconnect(); gain.disconnect(); } catch (err) {}
    };
    src.start(t0);
    src.stop(t0 + dur + 0.02);
  } catch (err) {}
};

// Klasszikus kormányablakos kéttonusú „ding-dong” sorszámhívó hang
export const playDingDong = (ctx) => {
  playTone(ctx, { freq: 659.25, type: 'sine', startOffset: 0, dur: 0.28, peakGain: 0.16 });
  playTone(ctx, { freq: 1318.5, type: 'sine', startOffset: 0, dur: 0.18, peakGain: 0.045 });
  playTone(ctx, { freq: 523.25, type: 'sine', startOffset: 0.21, dur: 0.44, peakGain: 0.16 });
  playTone(ctx, { freq: 1046.5, type: 'sine', startOffset: 0.21, dur: 0.26, peakGain: 0.04 });
};

// Pecsétcsattanás (gumibélyegző + papírlap puffanás) sikeres ügylezáráskor
export const playStampThud = (ctx) => {
  playTone(ctx, { freq: 165, endFreq: 48, type: 'sine', startOffset: 0, dur: 0.095, peakGain: 0.22 });
  playNoiseBurst(ctx, { startOffset: 0, dur: 0.055, peakGain: 0.12, filterType: 'bandpass', filterHz: 1100, q: 1.2, attack: 0.005 });
};

// Kávégép gőzsziszegés + mély főzőmorgás
export const playCoffeeSteam = (ctx) => {
  playTone(ctx, { freq: 110, type: 'triangle', startOffset: 0, dur: 0.45, peakGain: 0.05, filterHz: 260 });
  playNoiseBurst(ctx, { startOffset: 0.03, dur: 0.54, peakGain: 0.11, filterType: 'bandpass', filterHz: 2200, q: 1.6, attack: 0.14 });
};

// KEK KH szerverhiba figyelmeztető kétcsippanás
export const playServerAlarm = (ctx) => {
  playTone(ctx, { freq: 880, endFreq: 660, type: 'sawtooth', startOffset: 0, dur: 0.13, peakGain: 0.10, filterHz: 1800 });
  playTone(ctx, { freq: 740, endFreq: 520, type: 'sawtooth', startOffset: 0.16, dur: 0.16, peakGain: 0.10, filterHz: 1800 });
};

// Szerver helyreállt megerősítő hang
export const playServerOk = (ctx) => {
  playTone(ctx, { freq: 523.25, type: 'triangle', startOffset: 0, dur: 0.11, peakGain: 0.12 });
  playTone(ctx, { freq: 783.99, type: 'triangle', startOffset: 0.11, dur: 0.22, peakGain: 0.13 });
};

// Rövid, visszafogott billentyűzet-/monitor-kattanás
export const playKeyClick = (ctx) => {
  playNoiseBurst(ctx, { startOffset: 0, dur: 0.024, peakGain: 0.055, filterType: 'highpass', filterHz: 2400, q: 0.8, attack: 0.003 });
};
