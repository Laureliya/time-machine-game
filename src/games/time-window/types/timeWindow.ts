export type TimeWindowState = 'INTRO' | 'COMPARE' | 'STORY_OUTRO' | 'COMPLETE';

export interface TimeDiscovery {
  id: string;
  number: string;
  title: string;
  x: number;
  y: number;
  hint: string;
  fact: string;
  challenges: Array<{ sentence: string; options: string[]; answer: string }>;
}
