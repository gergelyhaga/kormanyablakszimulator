export const startCeremonyAnthem = (ctx, volumeScale = 1) => {
  if (!ctx || typeof ctx.createGain !== 'function' || typeof ctx.createOscillator !== 'function') {
    return () => {};
  }
  let stopped = false;
  let loopTimer = null;
  const activeNodes = new Set();
  const vol = typeof volumeScale === 'number' && Number.isFinite(volumeScale) ? Math.max(0.02, Math.min(2, volumeScale)) : 1;

  const master = ctx.createGain();
  const now0 = ctx.currentTime || 0;
  try {
    master.gain.setValueAtTime(0.0001, now0);
    master.gain.exponentialRampToValueAtTime(Math.max(0.001, 0.22 * vol), now0 + 0.18);
  } catch (err) {
    master.gain.value = 0.20 * vol;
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
const clampScale = (v) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0.02, Math.min(2, v)) : 1);

export const playDingDong = (ctx, volumeScale = 1) => {
  const s = clampScale(volumeScale);
  playTone(ctx, { freq: 659.25, type: 'sine', startOffset: 0, dur: 0.28, peakGain: 0.22 * s });
  playTone(ctx, { freq: 1318.5, type: 'sine', startOffset: 0, dur: 0.18, peakGain: 0.06 * s });
  playTone(ctx, { freq: 523.25, type: 'sine', startOffset: 0.21, dur: 0.44, peakGain: 0.22 * s });
  playTone(ctx, { freq: 1046.5, type: 'sine', startOffset: 0.21, dur: 0.26, peakGain: 0.06 * s });
};

// Pecsétcsattanás (gumibélyegző + papírlap puffanás) sikeres ügylezáráskor
export const playStampThud = (ctx, volumeScale = 1) => {
  const s = clampScale(volumeScale);
  playTone(ctx, { freq: 210, endFreq: 72, type: 'sine', startOffset: 0, dur: 0.11, peakGain: 0.28 * s });
  playNoiseBurst(ctx, { startOffset: 0, dur: 0.065, peakGain: 0.18 * s, filterType: 'bandpass', filterHz: 1400, q: 1.2, attack: 0.005 });
};

// Kávégép gőzsziszegés + mély főzőmorgás
export const playCoffeeSteam = (ctx, volumeScale = 1) => {
  const s = clampScale(volumeScale);
  playTone(ctx, { freq: 110, type: 'triangle', startOffset: 0, dur: 0.45, peakGain: 0.08 * s, filterHz: 260 });
  playNoiseBurst(ctx, { startOffset: 0.03, dur: 0.54, peakGain: 0.16 * s, filterType: 'bandpass', filterHz: 2200, q: 1.6, attack: 0.14 });
};

// KEK KH szerverhiba figyelmeztető kétcsippanás
export const playServerAlarm = (ctx, volumeScale = 1) => {
  const s = clampScale(volumeScale);
  playTone(ctx, { freq: 880, endFreq: 660, type: 'sawtooth', startOffset: 0, dur: 0.13, peakGain: 0.15 * s, filterHz: 1800 });
  playTone(ctx, { freq: 740, endFreq: 520, type: 'sawtooth', startOffset: 0.16, dur: 0.16, peakGain: 0.15 * s, filterHz: 1800 });
};

// Szerver helyreállt megerősítő hang
export const playServerOk = (ctx, volumeScale = 1) => {
  const s = clampScale(volumeScale);
  playTone(ctx, { freq: 523.25, type: 'triangle', startOffset: 0, dur: 0.11, peakGain: 0.17 * s });
  playTone(ctx, { freq: 783.99, type: 'triangle', startOffset: 0.11, dur: 0.22, peakGain: 0.19 * s });
};

// Rövid, visszafogott billentyűzet-/monitor-kattanás
export const playKeyClick = (ctx, volumeScale = 1) => {
  const s = clampScale(volumeScale);
  playNoiseBurst(ctx, { startOffset: 0, dur: 0.03, peakGain: 0.11 * s, filterType: 'highpass', filterHz: 2400, q: 0.8, attack: 0.003 });
};

// Fejlesztés / vásárlás fémes kasszahang
export const playPurchaseChime = (ctx, volumeScale = 1) => {
  const s = clampScale(volumeScale);
  playTone(ctx, { freq: 880, type: 'triangle', startOffset: 0, dur: 0.09, peakGain: 0.15 * s });
  playTone(ctx, { freq: 1318.5, type: 'sine', startOffset: 0.075, dur: 0.21, peakGain: 0.17 * s });
};

// Elégedetlen ügyfél távozásának halk, ereszkedő hangja
export const playWalkoutSad = (ctx, volumeScale = 1) => {
  const s = clampScale(volumeScale);
  playTone(ctx, { freq: 370, endFreq: 311, type: 'triangle', startOffset: 0, dur: 0.18, peakGain: 0.12 * s, filterHz: 900 });
  playTone(ctx, { freq: 277.18, endFreq: 220, type: 'triangle', startOffset: 0.15, dur: 0.28, peakGain: 0.12 * s, filterHz: 900 });
};

// Kitüntetés feloldásának rövid fanfárja
export const playAchievementFanfare = (ctx, volumeScale = 1) => {
  const s = clampScale(volumeScale);
  playTone(ctx, { freq: 523.25, type: 'triangle', startOffset: 0, dur: 0.14, peakGain: 0.17 * s });
  playTone(ctx, { freq: 659.25, type: 'triangle', startOffset: 0.1, dur: 0.16, peakGain: 0.17 * s });
  playTone(ctx, { freq: 1046.5, type: 'sine', startOffset: 0.21, dur: 0.42, peakGain: 0.2 * s });
};

// Záróra-csengő a munkanap végén
export const playClosingBell = (ctx, volumeScale = 1) => {
  const s = clampScale(volumeScale);
  playTone(ctx, { freq: 783.99, type: 'sine', startOffset: 0, dur: 0.26, peakGain: 0.17 * s });
  playTone(ctx, { freq: 659.25, type: 'sine', startOffset: 0.18, dur: 0.28, peakGain: 0.17 * s });
  playTone(ctx, { freq: 523.25, type: 'sine', startOffset: 0.36, dur: 0.56, peakGain: 0.2 * s });
};

// Rövid, hangulatfestő Web Audio effektek a Karrierút intró jeleneteihez
export const playStoryIntroCue = (ctx, sceneIndex = 0, volumeScale = 1) => {
  const s = clampScale(volumeScale);
  const idx = Math.max(0, Math.floor(Number(sceneIndex) || 0)) % 4;
  if (idx === 0) {
    // Várótermi lágy ding-dong (E5 -> C5)
    playTone(ctx, { freq: 659.25, type: 'sine', startOffset: 0, dur: 0.24, peakGain: 0.14 * s });
    playTone(ctx, { freq: 523.25, type: 'sine', startOffset: 0.2, dur: 0.38, peakGain: 0.15 * s });
  } else if (idx === 1) {
    // Pecsét-ütés + halk billentyű-kattanás
    playTone(ctx, { freq: 165, endFreq: 58, type: 'triangle', startOffset: 0, dur: 0.11, peakGain: 0.2 * s });
    playNoiseBurst(ctx, { startOffset: 0.01, dur: 0.06, peakGain: 0.1 * s, filterType: 'bandpass', filterHz: 950, q: 1.4, attack: 0.005 });
    playNoiseBurst(ctx, { startOffset: 0.16, dur: 0.03, peakGain: 0.09 * s, filterType: 'highpass', filterHz: 2400, q: 0.8, attack: 0.003 });
  } else if (idx === 2) {
    // Lendületes bürokratikus arpeggió (C4 -> E4 -> G4)
    playTone(ctx, { freq: 261.63, type: 'triangle', startOffset: 0, dur: 0.16, peakGain: 0.14 * s });
    playTone(ctx, { freq: 329.63, type: 'triangle', startOffset: 0.1, dur: 0.18, peakGain: 0.14 * s });
    playTone(ctx, { freq: 392.0, type: 'triangle', startOffset: 0.2, dur: 0.32, peakGain: 0.15 * s });
  } else {
    // Ünnepélyes záróakkord (C4 + G4 + C5 + E5)
    playTone(ctx, { freq: 261.63, type: 'triangle', startOffset: 0, dur: 0.72, peakGain: 0.11 * s });
    playTone(ctx, { freq: 392.0, type: 'triangle', startOffset: 0.04, dur: 0.7, peakGain: 0.1 * s });
    playTone(ctx, { freq: 523.25, type: 'sine', startOffset: 0.08, dur: 0.74, peakGain: 0.12 * s });
    playTone(ctx, { freq: 659.25, type: 'sine', startOffset: 0.14, dur: 0.76, peakGain: 0.1 * s });
  }
};


