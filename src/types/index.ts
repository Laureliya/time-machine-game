export type EraId = 'dinosaurs' | 'humans' | 'industrial';

export type FactCategory = 'DINOSAURS' | 'HUMANS' | 'INVENTIONS';

export interface Mission {
  id: string;
  title: string;
  description: string;
  gameComponent: string;
  starsAvailable: number;
}

export interface Fact {
  id: string;
  eraId: EraId;
  category: FactCategory;
  year: string;
  text: string;
  image?: string;
}

export interface Era {
  id: EraId;
  number: string;
  title: string;
  subtitle: string;
  year: string;
  description: string;
  grammarFocus: string[];
  image: string;
  heroImage: string;
  gameBackground: string;
  color: string;
  missions: Mission[];
  facts: string[];
}

export interface EraProgress {
  discovered: boolean;
  missionsCompleted: string[];
  stars: number;
  factsCollected: string[];
}

export interface GameProgress {
  erasDiscovered: number;
  missionsCompleted: number;
  starsCollected: number;
  eraProgress: Record<EraId, EraProgress>;
  collectedFacts: string[];
}

export interface MissionResult {
  grammar: number;
  logic: number;
  exploration: number;
  starsEarned: number;
  factUnlocked?: Fact;
}

export interface AudioSettings {
  masterVolume: number;
  musicEnabled: boolean;
  ambienceEnabled: boolean;
  sfxEnabled: boolean;
  voiceEnabled: boolean;
  soundEnabled: boolean;
}

export type SfxType =
  | 'click'
  | 'discovery'
  | 'success'
  | 'error'
  | 'star'
  | 'fact'
  | 'missionComplete'
  | 'timeMachine'
  | 'scanner'
  | 'pickup'
  | 'timeline'
  | 'portal'
  | 'jump'
  | 'landing'
  | 'footstep';

export type GameState =
  | 'NOT_STARTED'
  | 'INTRO'
  | 'PLAYING'
  | 'PAUSED'
  | 'SUCCESS'
  | 'COMPLETE';

export type DinoAction =
  | 'jump'
  | 'duck'
  | 'run'
  | 'hide'
  | 'wait'
  | 'dontEat'
  | 'climb';

export interface GrammarOption {
  text: string;
  correct: boolean;
}

export interface DinoObstacle {
  id: string;
  type: 'rock' | 'river' | 'log' | 'eggs' | 'bush' | 'dino';
  action: DinoAction;
  options: GrammarOption[];
  wrongFeedback: string;
}

export interface DinoRunLevel {
  id: string;
  number: number;
  title: string;
  grammarFocus: string;
  intro: string;
  obstacles: DinoObstacle[];
  factId: string;
}

export type AmbienceType = EraId | 'home';

export interface DiscoverableObject {
  id: string;
  label: string;
  x: number;
  y: number;
  sentence: string;
  category: string;
  dropZone: string;
}

export const DEFAULT_AUDIO_SETTINGS: AudioSettings = {
  masterVolume: 0.7,
  musicEnabled: true,
  ambienceEnabled: true,
  sfxEnabled: true,
  voiceEnabled: true,
  soundEnabled: true,
};

export const DEFAULT_ERA_PROGRESS: EraProgress = {
  discovered: false,
  missionsCompleted: [],
  stars: 0,
  factsCollected: [],
};

export const DEFAULT_GAME_PROGRESS: GameProgress = {
  erasDiscovered: 0,
  missionsCompleted: 0,
  starsCollected: 0,
  eraProgress: {
    dinosaurs: { ...DEFAULT_ERA_PROGRESS },
    humans: { ...DEFAULT_ERA_PROGRESS },
    industrial: { ...DEFAULT_ERA_PROGRESS },
  },
  collectedFacts: [],
};
