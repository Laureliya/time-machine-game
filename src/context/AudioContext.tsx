import { createContext, useContext, useCallback, useEffect, useState, type ReactNode } from 'react';
import type { AudioSettings, SfxType, AmbienceType } from '../types';
import { DEFAULT_AUDIO_SETTINGS } from '../types';
import { audioManager } from '../audio/audioManager';

interface AudioContextValue {
  settings: AudioSettings;
  updateSettings: (partial: Partial<AudioSettings>) => void;
  playSfx: (sfx: SfxType) => void;
  playScanner: (intensity: number) => void;
  speak: (text: string, slow?: boolean) => void;
  setEraAudio: (era: AmbienceType) => void;
  stopAll: () => void;
  playTimeMachineTransition: (onComplete?: () => void) => void;
  markInteraction: () => void;
}

const AudioCtx = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AudioSettings>(() => {
    audioManager.updateSettings({ soundEnabled: true, sfxEnabled: true, musicEnabled: false, ambienceEnabled: false, voiceEnabled: false });
    return audioManager.getSettings();
  });

  useEffect(() => {
    return () => audioManager.stopAll();
  }, []);

  const updateSettings = useCallback((partial: Partial<AudioSettings>) => {
    audioManager.updateSettings(partial);
    setSettings(audioManager.getSettings());
  }, []);

  const playSfx = useCallback((sfx: SfxType) => audioManager.playSfx(sfx), []);
  const playScanner = useCallback((intensity: number) => audioManager.playScanner(intensity), []);
  const speak = useCallback((text: string, slow = false) => audioManager.speak(text, slow), []);
  const setEraAudio = useCallback((era: AmbienceType) => audioManager.setEraAudio(era), []);
  const stopAll = useCallback(() => audioManager.stopAll(), []);
  const playTimeMachineTransition = useCallback(
    (onComplete?: () => void) => audioManager.playTimeMachineTransition(onComplete),
    [],
  );
  const markInteraction = useCallback(() => audioManager.markUserInteraction(), []);

  return (
    <AudioCtx.Provider
      value={{
        settings,
        updateSettings,
        playSfx,
        playScanner,
        speak,
        setEraAudio,
        stopAll,
        playTimeMachineTransition,
        markInteraction,
      }}
    >
      {children}
    </AudioCtx.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error('useAudio must be used within AudioProvider');
  return ctx;
}

export { DEFAULT_AUDIO_SETTINGS };
