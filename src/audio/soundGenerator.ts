import type { SfxType } from '../types';
import { SFX_CONFIG } from './audioConfig';

class SoundGenerator {
  private ctx: AudioContext | null = null;

  private getContext(): AudioContext {
    if (!this.ctx) {
      this.ctx = new AudioContext();
    }
    return this.ctx;
  }

  resume(): void {
    const ctx = this.getContext();
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
  }

  playTone(
    frequency: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.2,
    masterVolume = 1,
  ): void {
    try {
      const ctx = this.getContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);

      const vol = volume * masterVolume;
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Audio not available
    }
  }

  playSfx(sfx: SfxType, masterVolume = 1): void {
    const config = SFX_CONFIG[sfx];
    if (!config) return;

    if (sfx === 'discovery' || sfx === 'star' || sfx === 'missionComplete') {
      this.playArpeggio(config.frequency, masterVolume * config.volume);
      return;
    }

    if (sfx === 'timeMachine' || sfx === 'portal') {
      this.playSweep(config.frequency, config.duration, masterVolume * config.volume);
      return;
    }

    this.playTone(config.frequency, config.duration, config.type, config.volume, masterVolume);
  }

  private playArpeggio(baseFreq: number, volume: number): void {
    const notes = [baseFreq, baseFreq * 1.25, baseFreq * 1.5];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.2, 'sine', volume, 1), i * 100);
    });
  }

  private playSweep(startFreq: number, duration: number, volume: number): void {
    try {
      const ctx = this.getContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(startFreq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(startFreq * 4, ctx.currentTime + duration * 0.7);
      osc.frequency.exponentialRampToValueAtTime(startFreq * 2, ctx.currentTime + duration);

      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Audio not available
    }
  }

  playScanner(intensity: number, masterVolume = 1): void {
    const freq = 800 + intensity * 600;
    this.playTone(freq, 0.08, 'sine', 0.05 + intensity * 0.1, masterVolume);
  }
}

export const soundGenerator = new SoundGenerator();
