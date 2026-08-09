import { createContext, useContext, useCallback, useEffect, useState, type ReactNode } from 'react';
import type { GameProgress, EraId, MissionResult } from '../types';
import { DEFAULT_GAME_PROGRESS } from '../types';
import { PROGRESS_STORAGE_KEY } from '../audio/audioConfig';
import { getFactById } from '../data/eras';

interface ProgressContextValue {
  progress: GameProgress;
  discoverEra: (eraId: EraId) => void;
  completeMission: (eraId: EraId, missionId: string, result: MissionResult) => void;
  collectFact: (factId: string) => void;
  isMissionComplete: (eraId: EraId, missionId: string) => boolean;
  getEraStars: (eraId: EraId) => number;
  resetProgress: () => void;
}

const ProgressCtx = createContext<ProgressContextValue | null>(null);

function loadProgress(): GameProgress {
  try {
    const stored = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (stored) {
      const saved = JSON.parse(stored) as Partial<GameProgress>;
      const eraProgress = {
        dinosaurs: { ...DEFAULT_GAME_PROGRESS.eraProgress.dinosaurs, ...saved.eraProgress?.dinosaurs },
        humans: { ...DEFAULT_GAME_PROGRESS.eraProgress.humans, ...saved.eraProgress?.humans },
        industrial: { ...DEFAULT_GAME_PROGRESS.eraProgress.industrial, ...saved.eraProgress?.industrial },
      };
      const activeEras = Object.values(eraProgress);
      return {
        erasDiscovered: activeEras.filter((era) => era.discovered).length,
        missionsCompleted: activeEras.reduce((total, era) => total + era.missionsCompleted.length, 0),
        starsCollected: activeEras.reduce((total, era) => total + era.stars, 0),
        eraProgress,
        collectedFacts: (saved.collectedFacts ?? []).filter((factId) => Boolean(getFactById(factId))),
      };
    }
  } catch {
    // ignore
  }
  return { ...DEFAULT_GAME_PROGRESS };
}

function saveProgress(progress: GameProgress): void {
  localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<GameProgress>(loadProgress);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const discoverEra = useCallback((eraId: EraId) => {
    setProgress((prev) => {
      const era = prev.eraProgress[eraId];
      if (era.discovered) return prev;
      return {
        ...prev,
        erasDiscovered: prev.erasDiscovered + 1,
        eraProgress: {
          ...prev.eraProgress,
          [eraId]: { ...era, discovered: true },
        },
      };
    });
  }, []);

  const completeMission = useCallback((eraId: EraId, missionId: string, result: MissionResult) => {
    setProgress((prev) => {
      const era = prev.eraProgress[eraId];
      if (era.missionsCompleted.includes(missionId)) return prev;

      const newFacts = result.factUnlocked
        ? [...prev.collectedFacts, result.factUnlocked.id]
        : prev.collectedFacts;

      const eraFacts = result.factUnlocked
        ? [...era.factsCollected, result.factUnlocked.id]
        : era.factsCollected;

      return {
        ...prev,
        missionsCompleted: prev.missionsCompleted + 1,
        starsCollected: prev.starsCollected + result.starsEarned,
        collectedFacts: newFacts,
        eraProgress: {
          ...prev.eraProgress,
          [eraId]: {
            ...era,
            discovered: true,
            missionsCompleted: [...era.missionsCompleted, missionId],
            stars: era.stars + result.starsEarned,
            factsCollected: eraFacts,
          },
        },
      };
    });
  }, []);

  const collectFact = useCallback((factId: string) => {
    setProgress((prev) => {
      if (prev.collectedFacts.includes(factId)) return prev;
      const fact = getFactById(factId);
      if (!fact) return prev;
      return {
        ...prev,
        collectedFacts: [...prev.collectedFacts, factId],
        eraProgress: {
          ...prev.eraProgress,
          [fact.eraId]: {
            ...prev.eraProgress[fact.eraId],
            factsCollected: [...prev.eraProgress[fact.eraId].factsCollected, factId],
          },
        },
      };
    });
  }, []);

  const isMissionComplete = useCallback(
    (eraId: EraId, missionId: string) =>
      progress.eraProgress[eraId].missionsCompleted.includes(missionId),
    [progress],
  );

  const getEraStars = useCallback(
    (eraId: EraId) => progress.eraProgress[eraId].stars,
    [progress],
  );

  const resetProgress = useCallback(() => {
    setProgress({ ...DEFAULT_GAME_PROGRESS });
    localStorage.removeItem(PROGRESS_STORAGE_KEY);
  }, []);

  return (
    <ProgressCtx.Provider
      value={{
        progress,
        discoverEra,
        completeMission,
        collectFact,
        isMissionComplete,
        getEraStars,
        resetProgress,
      }}
    >
      {children}
    </ProgressCtx.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressCtx);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
