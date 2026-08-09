import type { AmbienceType, SfxType } from '../types';

export const AUDIO_STORAGE_KEY = 'time-machine-audio';
export const PROGRESS_STORAGE_KEY = 'time-machine-progress';

export const SFX_CONFIG: Record<SfxType, { frequency: number; duration: number; type: OscillatorType; volume: number }> = {
  click: { frequency: 800, duration: 0.05, type: 'sine', volume: 0.15 },
  discovery: { frequency: 600, duration: 0.3, type: 'sine', volume: 0.25 },
  success: { frequency: 520, duration: 0.4, type: 'sine', volume: 0.3 },
  error: { frequency: 300, duration: 0.2, type: 'triangle', volume: 0.15 },
  star: { frequency: 880, duration: 0.5, type: 'sine', volume: 0.3 },
  fact: { frequency: 700, duration: 0.6, type: 'sine', volume: 0.25 },
  missionComplete: { frequency: 440, duration: 0.8, type: 'sine', volume: 0.35 },
  timeMachine: { frequency: 220, duration: 1.2, type: 'sawtooth', volume: 0.2 },
  scanner: { frequency: 1200, duration: 0.1, type: 'sine', volume: 0.1 },
  pickup: { frequency: 660, duration: 0.15, type: 'sine', volume: 0.2 },
  timeline: { frequency: 500, duration: 0.25, type: 'sine', volume: 0.25 },
  portal: { frequency: 180, duration: 1.5, type: 'sine', volume: 0.25 },
  jump: { frequency: 440, duration: 0.15, type: 'sine', volume: 0.2 },
  landing: { frequency: 220, duration: 0.2, type: 'triangle', volume: 0.18 },
  footstep: { frequency: 120, duration: 0.05, type: 'triangle', volume: 0.08 },
};

export const ERA_MUSIC_CONFIG: Record<AmbienceType, { baseFreq: number; layers: number[] }> = {
  home: { baseFreq: 110, layers: [165, 220, 330] },
  dinosaurs: { baseFreq: 98, layers: [147, 196, 262] },
  humans: { baseFreq: 130, layers: [195, 260, 330] },
  industrial: { baseFreq: 120, layers: [180, 240, 300] },
};

export const ERA_AMBIENCE_CONFIG: Record<AmbienceType, string[]> = {
  home: ['soft wind', 'distant hum'],
  dinosaurs: ['wind', 'leaves', 'water', 'distant movement'],
  humans: ['fire crackling', 'wind', 'night insects'],
  industrial: ['distant horses', 'train', 'steam', 'clock'],
};
