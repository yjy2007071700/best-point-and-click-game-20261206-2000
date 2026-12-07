// Tiny original sounds for Lanternlight Garden, synthesized with WebAudio —
// no audio files, no network. A soft pluck on pickup, a warm chord on the win.
export function createAudio() {
  let ctx = null;
  function ensure() {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }
  function tone(freq, when, dur, type = 'sine', gain = 0.08) {
    const ac = ensure(); if (!ac) return;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, ac.currentTime + when);
    g.gain.linearRampToValueAtTime(gain, ac.currentTime + when + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + dur);
    o.connect(g).connect(ac.destination);
    o.start(ac.currentTime + when); o.stop(ac.currentTime + when + dur + 0.05);
  }
  return {
    click() { tone(660, 0, 0.12, 'triangle', 0.05); },
    pickup() { tone(523, 0, 0.15); tone(784, 0.08, 0.2); },
    unlock() { tone(392, 0, 0.15, 'triangle'); tone(523, 0.1, 0.15, 'triangle'); tone(659, 0.2, 0.3, 'triangle'); },
    win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.5, 'sine', 0.07)); },
  };
}
