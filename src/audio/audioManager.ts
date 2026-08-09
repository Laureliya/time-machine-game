import type { AmbienceType, AudioSettings, SfxType } from '../types';
import { DEFAULT_AUDIO_SETTINGS } from '../types';
import { AUDIO_STORAGE_KEY, ERA_MUSIC_CONFIG } from './audioConfig';
import { soundGenerator } from './soundGenerator';

type MusicStopFn = () => void;

class AudioManager {
  private settings: AudioSettings = { ...DEFAULT_AUDIO_SETTINGS };
  private musicInterval: ReturnType<typeof setInterval> | null = null;
  private ambienceInterval: ReturnType<typeof setInterval> | null = null;
  private currentMusic: AmbienceType | null = null;
  private currentAmbience: AmbienceType | null = null;
  private musicStopFns: MusicStopFn[] = [];
  private userInteracted = false;
  private speechSynth: SpeechSynthesis | null = null;

  constructor() {
    this.loadSettings();
    if (typeof window !== 'undefined') {
      this.speechSynth = window.speechSynthesis;
    }
  }

  loadSettings(): void {
    try {
      const stored = localStorage.getItem(AUDIO_STORAGE_KEY);
      if (stored) {
        this.settings = { ...DEFAULT_AUDIO_SETTINGS, ...JSON.parse(stored) };
      }
    } catch {
      this.settings = { ...DEFAULT_AUDIO_SETTINGS };
    }
  }

  saveSettings(): void {
    localStorage.setItem(AUDIO_STORAGE_KEY, JSON.stringify(this.settings));
  }

  getSettings(): AudioSettings {
    return { ...this.settings };
  }

  updateSettings(partial: Partial<AudioSettings>): void {
    this.settings = { ...this.settings, ...partial };
    this.saveSettings();
  }

  markUserInteraction(): void {
    if (!this.userInteracted) {
      this.userInteracted = true;
      soundGenerator.resume();
    }
  }

  private get effectiveVolume(): number {
    return this.settings.soundEnabled ? this.settings.masterVolume : 0;
  }

  playSfx(sfx: SfxType): void {
    if (!this.settings.soundEnabled || !this.settings.sfxEnabled) return;
    this.markUserInteraction();
    soundGenerator.playSfx(sfx, this.effectiveVolume);
  }

  playScanner(intensity: number): void {
    if (!this.settings.soundEnabled || !this.settings.sfxEnabled) return;
    soundGenerator.playScanner(intensity, this.effectiveVolume);
  }

  startMusic(era: AmbienceType): void {
    if (!this.settings.soundEnabled || !this.settings.musicEnabled) return;
    if (this.currentMusic === era) return;

    this.stopMusic();
    this.markUserInteraction();
    this.currentMusic = era;

    const config = ERA_MUSIC_CONFIG[era];
    let noteIndex = 0;

    this.musicInterval = setInterval(() => {
      const layer = config.layers[noteIndex % config.layers.length];
      soundGenerator.playTone(layer, 1.5, 'sine', 0.04, this.effectiveVolume * 0.5);
      noteIndex++;
    }, 2000);
  }

  stopMusic(): void {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
    this.musicStopFns.forEach((fn) => fn());
    this.musicStopFns = [];
    this.currentMusic = null;
  }

  startAmbience(era: AmbienceType): void {
    if (!this.settings.soundEnabled || !this.settings.ambienceEnabled) return;
    if (this.currentAmbience === era) return;

    this.stopAmbience();
    this.markUserInteraction();
    this.currentAmbience = era;

    this.ambienceInterval = setInterval(() => {
      const baseFreq = ERA_MUSIC_CONFIG[era].baseFreq;
      soundGenerator.playTone(baseFreq * 0.5, 2, 'triangle', 0.02, this.effectiveVolume * 0.3);
    }, 4000);
  }

  stopAmbience(): void {
    if (this.ambienceInterval) {
      clearInterval(this.ambienceInterval);
      this.ambienceInterval = null;
    }
    this.currentAmbience = null;
  }

  setEraAudio(era: AmbienceType): void {
    this.stopMusic();
    this.stopAmbience();
    this.startMusic(era);
    this.startAmbience(era);
  }

  stopAll(): void {
    this.stopMusic();
    this.stopAmbience();
    this.stopVoice();
  }

  speak(text: string, slow = false): void {
    if (!this.settings.soundEnabled || !this.settings.voiceEnabled) return;
    if (!this.speechSynth) return;

    this.markUserInteraction();
    this.speechSynth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = slow ? 0.85 : 1;
    utterance.pitch = 1;
    utterance.volume = this.effectiveVolume;

    const voices = this.speechSynth.getVoices();
    const englishVoice = voices.find((v) => v.lang.startsWith('en'));
    if (englishVoice) utterance.voice = englishVoice;

    this.speechSynth.speak(utterance);
  }

  stopVoice(): void {
    this.speechSynth?.cancel();
  }

  playTimeMachineTransition(onComplete?: () => void): void {
    this.playSfx('timeMachine');
    setTimeout(() => this.playSfx('portal'), 400);
    setTimeout(() => onComplete?.(), 1200);
  }
}

export const audioManager = new AudioManager();
