import type { Era, Fact } from '../types';
import { assetUrl } from '../utils/assetUrl';

export const ERAS: Era[] = [
  {
    id: 'dinosaurs',
    number: '01',
    title: 'AGE OF DINOSAURS',
    subtitle: 'Run through a lost world.',
    year: '66 million years ago',
    description: 'Run through the prehistoric jungle. Choose correct grammar to jump, duck, and survive.',
    grammarFocus: ['was / were', 'could', 'Past Simple', "didn't + verb"],
    image: assetUrl('images/era-dinosaurs-hero.png'),
    heroImage: assetUrl('images/era-dinosaurs-hero.png'),
    gameBackground: assetUrl('images/game-dinosaurs-explore.png'),
    color: '#22c55e',
    missions: [
      {
        id: 'dino-run',
        title: 'Dino Run',
        description: 'Run through the jungle! Choose the correct English sentence to jump, duck, hide, and survive.',
        gameComponent: 'DinoRunGame',
        starsAvailable: 3,
      },
    ],
    facts: ['dino-1', 'dino-2', 'dino-3'],
  },
  {
    id: 'humans',
    number: '02',
    title: 'FIRST HUMANS',
    subtitle: 'Learn how early people lived.',
    year: '50,000 – 10,000 BC',
    description: 'Discover how early humans survived. Find resources and make fire before night falls.',
    grammarFocus: ['had', "didn't have", 'could', 'Past Simple'],
    image: assetUrl('images/era-humans-hero.png'),
    heroImage: assetUrl('images/era-humans-hero.png'),
    gameBackground: assetUrl('images/era-humans-hero.png'),
    color: '#f97316',
    missions: [
      {
        id: 'cave-explorer',
        title: 'Cave Explorer',
        description: 'Explore three chambers, reveal cave art, and reconstruct a possible camp.',
        gameComponent: 'CaveExplorerGame',
        starsAvailable: 3,
      },
    ],
    facts: ['human-1', 'human-2', 'human-3'],
  },
  {
    id: 'industrial',
    number: '03',
    title: 'THE WORLD CHANGES',
    subtitle: 'See how life transformed.',
    year: '1800 – 1900',
    description: 'Watch a city change from horses to trains. Compare then and now.',
    grammarFocus: ['used to', 'Past Simple', 'comparatives'],
    image: assetUrl('images/era-industrial-hero.png'),
    heroImage: assetUrl('images/era-industrial-hero.png'),
    gameBackground: assetUrl('images/era-industrial-hero.png'),
    color: '#a855f7',
    missions: [
      {
        id: 'time-window',
        title: 'Time Window — The Century of Change',
        description: 'Compare the same room in 1790 and 1895. Find seven changes.',
        gameComponent: 'TimeWindowGame',
        starsAvailable: 3,
      },
    ],
    facts: ['industrial-1', 'industrial-2', 'industrial-3'],
  },
];

export const FACTS: Fact[] = [
  { id: 'dino-1', eraId: 'dinosaurs', category: 'DINOSAURS', year: '66 million years ago', text: 'The last dinosaurs disappeared about 66 million years ago.', image: assetUrl('images/era-dinosaurs-hero.png') },
  { id: 'dino-2', eraId: 'dinosaurs', category: 'DINOSAURS', year: '150 million years ago', text: 'Some dinosaurs were very big, but others were small like birds.', image: assetUrl('images/era-dinosaurs-hero.png') },
  { id: 'dino-3', eraId: 'dinosaurs', category: 'DINOSAURS', year: 'Prehistoric', text: 'Dinosaurs lived near rivers and forests where they could find food and water.', image: assetUrl('images/era-dinosaurs-hero.png') },
  { id: 'human-1', eraId: 'humans', category: 'HUMANS', year: '40,000 BC', text: 'Early humans made fire to stay warm and cook food.', image: assetUrl('images/era-humans-hero.png') },
  { id: 'human-2', eraId: 'humans', category: 'HUMANS', year: '30,000 BC', text: 'They used stone tools to cut wood and prepare food.', image: assetUrl('images/era-humans-hero.png') },
  { id: 'human-3', eraId: 'humans', category: 'HUMANS', year: '20,000 BC', text: 'Early people lived in caves and small camps near water.', image: assetUrl('images/era-humans-hero.png') },
  { id: 'industrial-1', eraId: 'industrial', category: 'INVENTIONS', year: '1825', text: 'The first public railway opened in England in 1825.', image: assetUrl('images/era-industrial-hero.png') },
  { id: 'industrial-2', eraId: 'industrial', category: 'INVENTIONS', year: '1837', text: 'People used to travel by horse, but trains were faster.', image: assetUrl('images/era-industrial-hero.png') },
  { id: 'industrial-3', eraId: 'industrial', category: 'INVENTIONS', year: '1876', text: 'The telegraph let people send messages across long distances.', image: assetUrl('images/era-industrial-hero.png') },
];

export function getEraById(id: string): Era | undefined {
  return ERAS.find((e) => e.id === id);
}

export function getFactById(id: string): Fact | undefined {
  return FACTS.find((f) => f.id === id);
}
