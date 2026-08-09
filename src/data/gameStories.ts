export interface GameStoryScene {
  title: string; label?: string; lines: string[]; objective?: string; finalLine?: string;
  buttonLabel: string; image: string; assistant?: string; accentClass: string;
}
export interface GameStory { intro: GameStoryScene; outro: GameStoryScene }

export const GAME_STORIES: Record<'dino-run' | 'cave-explorer' | 'time-window', GameStory> = {
  'dino-run': {
    intro: { title:'DINO RUN', label:'66 MILLION YEARS AGO', lines:['The Time Machine has arrived in the Age of Dinosaurs.','A strange energy signal is hidden somewhere in this prehistoric valley.','Guide the young dinosaur safely past every obstacle.','Reach the signal before your three lives are lost.'], objective:'REACH THE END OF THE VALLEY', buttonLabel:'START RUN', image:assetUrl('images/dino-run/level-jungle.png'), assistant:'Use ← and → to move. At each obstacle, choose the correct English sentence. A wrong answer costs one life.', accentClass:'text-era-dinosaurs' },
    outro: { title:'SIGNAL FOUND', lines:['The dinosaur reaches the far side of the valley.','The strange signal is coming from the ground.','Your Time Machine records the location before the signal disappears.',"You found the first trace of Earth's distant past."], finalLine:'ERA DATA SAVED', buttonLabel:'CONTINUE JOURNEY', image:assetUrl('images/dino-run/level-jungle.png'), accentClass:'text-era-dinosaurs' },
  },
  'cave-explorer': {
    intro: { title:'CAVE EXPLORER', label:'A PREHISTORIC CAVE SITE', lines:['The Time Machine has reached the era of the first humans.','This dark cave contains traces of how people may have lived long ago.','Use the Time Light to uncover tools, fire remains and cave art.','Find every clue before your three lives are lost.'], objective:'FIND 6 CLUES', buttonLabel:'ACTIVATE TIME LIGHT', image:assetUrl('images/games/cave-explorer/backgrounds/cave-main.webp'), assistant:'Move the Time Light, hold it over unusual objects, then click a clue and choose the correct answer. A wrong answer costs one life.', accentClass:'text-glow-cyan' },
    outro: { title:'PAST RECONSTRUCTED', lines:['You found tools, fire remains, handprints and cave art.','Together, the clues show how people may have used this place.','The cave cannot tell us every detail.','But the evidence gives us a glimpse into human life long ago.'], finalLine:'CAVE RECORD COMPLETE', buttonLabel:'RETURN TO TIME MACHINE', image:assetUrl('images/games/cave-explorer/backgrounds/camp-reconstruction.webp'), accentClass:'text-glow-cyan' },
  },
  'time-window': {
    intro: { title:'TIME WINDOW', label:'1790 → 1895', lines:['The Time Machine has opened a window onto the Century of Change.','The same room appears at two moments more than a hundred years apart.','Old objects remained while new inventions transformed everyday life.','Find all seven changes before your three lives are lost.'], objective:'FIND 7 CHANGES', buttonLabel:'OPEN TIME WINDOW', image:assetUrl('images/games/time-window/room-1790.webp'), assistant:'Move the time slider, inspect both rooms, and click each change. Complete its English challenge; a wrong answer costs one life.', accentClass:'text-glow-cyan' },
    outro: { title:'A CENTURY OF CHANGE', lines:['You discovered new ways to write, communicate, travel and record memories.','But the old world did not disappear overnight.','Paintings, books, letters and horses remained while new technology appeared beside them.','History changes step by step.'], finalLine:'TIME WINDOW ARCHIVED', buttonLabel:'CONTINUE JOURNEY', image:assetUrl('images/games/time-window/room-1895.webp'), accentClass:'text-glow-cyan' },
  },
};
import { assetUrl } from '../utils/assetUrl';
