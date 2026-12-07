// Lanternlight Garden — 100% offline procedural WebAudio soundscape and effects.
// Synthesizes footsteps, brass chimes, lamp oil pour, match flare, padlock click, and victory arpeggio.

export function createAudioEngine() {
  let ctx = null;
  let muted = false;
  let ambienceStarted = false;
  let ambienceGain = null;
  let cricketTimer = null;

  function ensureContext() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        ctx = new AudioCtx();
      } catch {
        ctx = null;
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    if (ctx && !ambienceStarted) {
      startNightAmbience(ctx);
    }
    return ctx;
  }

  function startNightAmbience(ac) {
    ambienceStarted = true;
    ambienceGain = ac.createGain();
    ambienceGain.gain.value = muted ? 0 : 0.018;
    ambienceGain.connect(ac.destination);

    // Warm soft twilight pad (D3 + A3)
    [146.83, 220.0].forEach((freq, idx) => {
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      g.gain.value = idx === 0 ? 0.55 : 0.3;
      osc.connect(g).connect(ambienceGain);
      osc.start();
    });

    // Gentle distant twilight cricket chirp every few seconds
    cricketTimer = window.setInterval(() => {
      if (muted || !ctx || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      for (let p = 0; p < 3; p++) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 3980 + p * 35;
        const start = now + p * 0.055;
        g.gain.setValueAtTime(0, start);
        g.gain.linearRampToValueAtTime(0.008, start + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.045);
        osc.connect(g).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.05);
      }
    }, 4600);
  }

  function tone(freq, delay, dur, type = 'sine', peak = 0.07, slideTo = null) {
    const ac = ensureContext();
    if (!ac) return;
    const t0 = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo !== null) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + 0.018);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  function noiseBurst(delay, dur, cutoff, peak, q = 1.2) {
    const ac = ensureContext();
    if (!ac) return;
    const frames = Math.max(1, Math.floor(ac.sampleRate * dur));
    const buf = ac.createBuffer(1, frames, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < frames; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (frames * 0.45));
    }
    const src = ac.createBufferSource();
    src.buffer = buf;
    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = cutoff;
    filter.Q.value = q;
    const g = ac.createGain();
    const t0 = ac.currentTime + delay;
    g.gain.setValueAtTime(peak, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter).connect(g).connect(ac.destination);
    src.start(t0);
  }

  return {
    isMuted: () => muted,
    toggleMute() {
      muted = !muted;
      if (ambienceGain && ctx) {
        ambienceGain.gain.setTargetAtTime(muted ? 0 : 0.018, ctx.currentTime, 0.08);
      }
      return muted;
    },
    click() {
      tone(587.33, 0, 0.09, 'triangle', 0.045, 659.25);
    },
    step() {
      noiseBurst(0, 0.055, 320, 0.045, 0.9);
    },
    wrong() {
      tone(280, 0, 0.11, 'triangle', 0.05, 220);
      tone(220, 0.09, 0.14, 'triangle', 0.04, 196);
    },
    pickupKey() {
      tone(880, 0, 0.22, 'sine', 0.065);
      tone(1318.5, 0.055, 0.26, 'triangle', 0.05);
      tone(1760, 0.11, 0.34, 'sine', 0.04);
    },
    pickupOil() {
      noiseBurst(0, 0.11, 680, 0.035, 2.2);
      tone(523.25, 0.04, 0.18, 'sine', 0.06);
      tone(783.99, 0.12, 0.26, 'sine', 0.055);
    },
    pourOil() {
      noiseBurst(0, 0.28, 920, 0.04, 2.8);
      tone(392, 0.05, 0.24, 'sine', 0.05, 493.88);
      tone(587.33, 0.18, 0.32, 'sine', 0.055);
    },
    lightLantern() {
      noiseBurst(0, 0.14, 2400, 0.055, 1.4);
      [293.66, 369.99, 440.0, 587.33, 659.25].forEach((f, i) => {
        tone(f, 0.06 + i * 0.055, 0.72, 'sine', 0.05);
      });
    },
    unlockGate() {
      noiseBurst(0, 0.06, 1900, 0.06, 3.0);
      tone(329.63, 0.05, 0.16, 'triangle', 0.06);
      tone(440.0, 0.14, 0.22, 'triangle', 0.055);
      tone(659.25, 0.24, 0.42, 'sine', 0.06);
    },
    win() {
      const notes = [587.33, 739.99, 880.0, 1108.73, 1174.66, 1479.98];
      notes.forEach((f, i) => {
        tone(f, i * 0.11, 0.65, 'sine', 0.058);
        tone(f * 2, i * 0.11, 0.32, 'triangle', 0.018);
      });
    },
    dispose() {
      if (cricketTimer !== null) window.clearInterval(cricketTimer);
    },
  };
}
