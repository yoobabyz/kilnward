// Offline Web Audio synthesizer for KILNWARD: ceramic Kintsugi weld chime, bellows draft whoosh,
// Cobalt Prism resonance, thermal soot blister crack, and Master Potter verdict fanfare.

class KilnAudioSynth {
  constructor() { this.ctx = null; this.muted = false; }

  unlock() {
    if (this.muted) return;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  toggleMute() { this.muted = !this.muted; return this.muted; }

  tone(freq, dur, type, vol, delay, endFreq) {
    if (this.muted || !this.ctx) return;
    const t0 = this.ctx.currentTime + (delay || 0), osc = this.ctx.createOscillator(), g = this.ctx.createGain();
    osc.type = type || 'sine'; osc.frequency.setValueAtTime(freq, t0);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol || 0.08, t0 + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(this.ctx.destination); osc.start(t0); osc.stop(t0 + dur + 0.02);
  }

  playKintsugiWeld(streak, stoked) {
    this.unlock();
    const base = 440 + Math.min(7, streak || 1) * 52;
    this.tone(base, 0.22, 'triangle', 0.11, 0, base * 1.12);
    this.tone(base * 1.5, 0.28, 'sine', 0.08, 0.05);
    if (stoked) this.tone(base * 2, 0.32, 'sine', 0.07, 0.09);
  }

  playDraftToggle(active) {
    this.unlock();
    this.tone(active ? 180 : 280, 0.16, 'sawtooth', 0.05, 0, active ? 360 : 140);
  }

  playCobaltPrism() {
    this.unlock();
    this.tone(660, 0.34, 'sine', 0.08, 0, 880);
    this.tone(990, 0.38, 'triangle', 0.06, 0.07, 1320);
  }

  playBlisterCrack() {
    this.unlock();
    this.tone(165, 0.18, 'sawtooth', 0.09, 0, 62);
    this.tone(110, 0.22, 'square', 0.06, 0.04, 48);
  }

  playVerdictFanfare(won) {
    this.unlock();
    const notes = won ? [523, 659, 784, 1046] : [330, 294, 247, 196];
    notes.forEach((n, i) => this.tone(n, 0.26, won ? 'triangle' : 'sawtooth', 0.08, i * 0.09));
  }
}
