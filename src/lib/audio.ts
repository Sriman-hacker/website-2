/**
 * Optional, singleton ambient audio engine for The Living Journal.
 * - Never autoplays; starts only on explicit button click.
 * - Gentle low harmonic chord matching a quiet reading room atmosphere.
 * - Suspends AudioContext after fade-out to free resources.
 * - Falls back gracefully when AudioContext is unsupported or blocked.
 */

interface Handles {
  ctx: AudioContext;
  gain: GainNode;
  timer: number | null;
}

const NOTES = [98.0, 146.83, 196.0, 246.94, 293.66]; // warm G-major fifth/ninth drone

class JournalAudio {
  private handles: Handles | null = null;
  private enabled = false;
  private listeners = new Set<(on: boolean) => void>();

  isAvailable(): boolean {
    if (typeof window === 'undefined') return false;
    return !!(window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext);
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  subscribe(fn: (on: boolean) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private ensure(): Handles | null {
    if (this.handles) return this.handles;
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    try {
      const ctx = new Ctx();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 540;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      filter.connect(gain).connect(ctx.destination);

      NOTES.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const vg = ctx.createGain();
        const lfo = ctx.createOscillator();
        const lg = ctx.createGain();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        osc.detune.value = idx * 2.5 - 5;
        vg.gain.value = 0.09 / (idx + 1);

        lfo.frequency.value = 0.04 + idx * 0.019;
        lg.gain.value = 0.03 / (idx + 1);

        lfo.connect(lg).connect(vg.gain);
        osc.connect(vg).connect(filter);
        osc.start();
        lfo.start();
      });

      this.handles = { ctx, gain, timer: null };
      return this.handles;
    } catch {
      return null;
    }
  }

  toggle(): boolean {
    const h = this.ensure();
    if (!h) {
      this.enabled = false;
      this.listeners.forEach((fn) => fn(false));
      return false;
    }

    if (h.timer !== null) {
      window.clearTimeout(h.timer);
      h.timer = null;
    }

    this.enabled = !this.enabled;
    const now = h.ctx.currentTime;
    if (this.enabled) {
      h.ctx.resume().catch(() => undefined);
      h.gain.gain.setTargetAtTime(0.22, now, 0.8);
    } else {
      h.gain.gain.setTargetAtTime(0, now, 0.5);
      h.timer = window.setTimeout(() => {
        h.timer = null;
        if (!this.enabled) h.ctx.suspend().catch(() => undefined);
      }, 2000);
    }
    this.listeners.forEach((fn) => fn(this.enabled));
    return this.enabled;
  }

  stop(): void {
    const h = this.handles;
    if (!h || !this.enabled) return;
    this.enabled = false;
    h.gain.gain.setTargetAtTime(0, h.ctx.currentTime, 0.4);
    h.timer = window.setTimeout(() => {
      h.timer = null;
      if (!this.enabled) h.ctx.suspend().catch(() => undefined);
    }, 1600);
    this.listeners.forEach((fn) => fn(false));
  }
}

export const journalAudio = new JournalAudio();
