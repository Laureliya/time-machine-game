import type { DiscoverableObject } from '../types';
import { assetUrl } from '../utils/assetUrl';

export const DINOSAUR_OBJECTS: DiscoverableObject[] = [
  {
    id: 'footprints',
    label: 'Footprints',
    x: 25,
    y: 70,
    sentence: 'It could run fast.',
    category: 'movement',
    dropZone: 'fast',
  },
  {
    id: 'eggs',
    label: 'Eggs',
    x: 60,
    y: 55,
    sentence: 'They were small and round.',
    category: 'size',
    dropZone: 'small',
  },
  {
    id: 'bones',
    label: 'Bones',
    x: 40,
    y: 40,
    sentence: 'It was very big.',
    category: 'size',
    dropZone: 'big',
  },
  {
    id: 'water',
    label: 'Water',
    x: 15,
    y: 45,
    sentence: 'It lived near water.',
    category: 'habitat',
    dropZone: 'water',
  },
  {
    id: 'plants',
    label: 'Plants',
    x: 75,
    y: 35,
    sentence: "It didn't eat meat.",
    category: 'diet',
    dropZone: 'plants',
  },
];

export const DROP_ZONES = [
  { id: 'big', label: 'Very Big', icon: '🦕' },
  { id: 'small', label: 'Small', icon: '🥚' },
  { id: 'fast', label: 'Fast Runner', icon: '💨' },
  { id: 'water', label: 'Near Water', icon: '💧' },
  { id: 'plants', label: 'Plant Eater', icon: '🌿' },
];

export const SURVIVE_CHOICES = [
  {
    id: 'step1',
    instruction: "You can't cross the river.",
    options: [
      { id: 'river', label: 'Cross the river', correct: false },
      { id: 'bridge', label: 'Go around the rocks', correct: true },
      { id: 'swim', label: 'Swim across', correct: false },
    ],
  },
  {
    id: 'step2',
    instruction: 'You must stay near the trees.',
    options: [
      { id: 'open', label: 'Walk in the open field', correct: false },
      { id: 'trees', label: 'Stay under the trees', correct: true },
      { id: 'cave', label: 'Go into the dark cave', correct: false },
    ],
  },
  {
    id: 'step3',
    instruction: 'Wait until the dinosaur moves away.',
    options: [
      { id: 'run', label: 'Run past it quickly', correct: false },
      { id: 'wait', label: 'Hide and wait', correct: true },
      { id: 'shout', label: 'Make a loud noise', correct: false },
    ],
  },
];

export const HUMAN_RESOURCES = [
  { id: 'wood', label: 'Wood', x: 20, y: 60, found: false },
  { id: 'food', label: 'Food', x: 70, y: 40, found: false },
  { id: 'water', label: 'Water', x: 45, y: 75, found: false },
  { id: 'cave', label: 'Safe Cave', x: 85, y: 55, found: false },
];

export const THEN_NOW_CHANGES = [
  { id: 'travel', then: 'People used to travel by horse.', now: 'People travel by train and bus.', match: 'transport' },
  { id: 'streets', then: 'Streets were quiet.', now: 'Streets became busier.', match: 'streets' },
  { id: 'cars', then: "People didn't use to have cars.", now: 'Cars are everywhere.', match: 'cars' },
  { id: 'factories', then: 'There were few factories.', now: 'Factories changed the city.', match: 'factories' },
];

export const CAVE_EXPLORER_SCENES = [
  {
    id: 'main', title: 'Main Cave', background: assetUrl('images/games/cave-explorer/backgrounds/cave-main.webp'),
    objects: [
      { id: 'stone-tool', image: assetUrl('images/games/cave-explorer/objects/stone-tool.png'), x: 22, y: 73, width: 8, discoveryRadius: 5, sentence: 'People ___ stone tools.', options: ['used', 'use', 'using'], answer: 'used' },
      { id: 'animal-bones', image: assetUrl('images/games/cave-explorer/objects/animal-bones.png'), x: 53, y: 82, width: 9, discoveryRadius: 5.5, sentence: 'They ___ food in the cave.', options: ['had', 'haved', 'have did'], answer: 'had' },
      { id: 'fire-stones', image: assetUrl('images/games/cave-explorer/objects/fire-stones.png'), x: 77, y: 68, width: 10, discoveryRadius: 6, sentence: 'They ___ make a fire here.', options: ['could', 'could made', 'can made'], answer: 'could' },
      { id: 'ash', image: assetUrl('images/games/cave-explorer/objects/ash.png'), x: 66, y: 88, width: 8, discoveryRadius: 5, sentence: 'The fire ___ hot.', options: ['was', 'were', 'did be'], answer: 'was' },
    ],
  },
  {
    id: 'paintings', title: 'Painting Chamber', background: assetUrl('images/games/cave-explorer/backgrounds/cave-painting-chamber.webp'),
    objects: [
      { id: 'handprints', image: assetUrl('images/games/cave-explorer/objects/handprints.png'), x: 20, y: 34, width: 10, discoveryRadius: 7, sentence: 'People ___ pictures on cave walls.', options: ['made', 'maked', 'did made'], answer: 'made' },
      { id: 'painting-1', image: assetUrl('images/games/cave-explorer/objects/cave-painting-part-1.png'), x: 42, y: 47, width: 13, discoveryRadius: 8, sentence: 'They ___ paint with modern tools.', options: ["didn't", "didn't used", 'not did'], answer: "didn't" },
      { id: 'painting-2', image: assetUrl('images/games/cave-explorer/objects/cave-painting-part-2.png'), x: 56, y: 49, width: 13, discoveryRadius: 8, sentence: 'They ___ use earth colours.', options: ['could', 'could used', 'can used'], answer: 'could' },
      { id: 'painting-3', image: assetUrl('images/games/cave-explorer/objects/cave-painting-part-3.png'), x: 70, y: 46, width: 13, discoveryRadius: 8, sentence: 'The lines ___ rough and uneven.', options: ['were', 'was', 'did were'], answer: 'were' },
    ],
  },
  {
    id: 'hidden', title: 'Hidden Chamber', background: assetUrl('images/games/cave-explorer/backgrounds/cave-hidden-chamber.webp'),
    objects: [
      { id: 'charcoal', image: assetUrl('images/games/cave-explorer/objects/charcoal.png'), x: 25, y: 67, width: 8, discoveryRadius: 5, sentence: 'People ___ charcoal for dark marks.', options: ['used', 'use did', 'used to using'], answer: 'used' },
      { id: 'wood', image: assetUrl('images/games/cave-explorer/objects/wood.png'), x: 43, y: 84, width: 10, discoveryRadius: 6, sentence: 'They ___ some dry wood.', options: ['had', "didn't had", 'were have'], answer: 'had' },
      { id: 'camp-food', image: assetUrl('images/games/cave-explorer/objects/camp-food.png'), x: 60, y: 73, width: 9, discoveryRadius: 5.5, sentence: 'They ___ gather food near the camp.', options: ['could', 'could gathered', 'can gathered'], answer: 'could' },
      { id: 'sleeping-material', image: assetUrl('images/games/cave-explorer/objects/sleeping-material.png'), x: 75, y: 61, width: 11, discoveryRadius: 7, sentence: 'The sleeping place ___ simple.', options: ['was', 'were', 'did was'], answer: 'was' },
      { id: 'small-stones', image: assetUrl('images/games/cave-explorer/objects/small-stones.png'), x: 88, y: 86, width: 8, discoveryRadius: 5, sentence: 'There ___ small stones on the floor.', options: ['were', 'was', 'did be'], answer: 'were' },
    ],
  },
];

export const ASSISTANT_PHRASES = {
  welcome: 'Welcome to the Age of Dinosaurs.',
  missionReady: 'Your mission is ready.',
  lookCarefully: 'Look carefully.',
  tryAnother: 'Try another way.',
  foundSomething: 'You found something.',
  timelineComplete: 'The timeline is complete.',
  greatWork: 'Great work.',
  missionComplete: 'Mission complete.',
  signalFound: 'Signal found.',
  almostThere: 'Almost! Check the order.',
  lookAtClue: 'Look at the clue again.',
};
