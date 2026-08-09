import type { DinoRunLevel } from '../types';

export const DINO_RUN_LEVELS: DinoRunLevel[] = [
  {
    id: 'level-1',
    number: 1,
    title: 'Could / Couldn\'t',
    grammarFocus: 'could / couldn\'t + verb',
    intro: 'Use "could" to help the dinosaur move through the jungle.',
    factId: 'dino-2',
    obstacles: [
      {
        id: 'l1-rock',
        type: 'rock',
        action: 'jump',
        wrongFeedback: 'Look at the verb.',
        options: [
          { text: 'The dinosaur could jump over the rock.', correct: true },
          { text: 'The dinosaur could jumped over the rock.', correct: false },
          { text: 'The dinosaur can jumped over the rock.', correct: false },
        ],
      },
      {
        id: 'l1-log',
        type: 'log',
        action: 'duck',
        wrongFeedback: 'Look at the verb.',
        options: [
          { text: 'The dinosaur could duck under the log.', correct: true },
          { text: 'The dinosaur could ducked under the log.', correct: false },
          { text: 'The dinosaur can duck under the log.', correct: false },
        ],
      },
      {
        id: 'l1-river',
        type: 'river',
        action: 'jump',
        wrongFeedback: 'Look at the verb.',
        options: [
          { text: 'It could jump over the river.', correct: true },
          { text: 'It could jumped over the river.', correct: false },
          { text: 'It couldn\'t jumped over the river.', correct: false },
        ],
      },
      {
        id: 'l1-bush',
        type: 'bush',
        action: 'hide',
        wrongFeedback: 'Try another way.',
        options: [
          { text: 'It could hide behind the bush.', correct: true },
          { text: 'It could hided behind the bush.', correct: false },
          { text: 'It could hides behind the bush.', correct: false },
        ],
      },
    ],
  },
  {
    id: 'level-2',
    number: 2,
    title: 'Past Simple',
    grammarFocus: 'Past Simple verbs',
    intro: 'Choose the correct past form to keep running.',
    factId: 'dino-3',
    obstacles: [
      {
        id: 'l2-rock',
        type: 'rock',
        action: 'jump',
        wrongFeedback: 'Look at the verb.',
        options: [
          { text: 'The dinosaur ran and jumped over the rock.', correct: true },
          { text: 'The dinosaur run and jump over the rock.', correct: false },
          { text: 'The dinosaur ran and jump over the rock.', correct: false },
        ],
      },
      {
        id: 'l2-dino',
        type: 'dino',
        action: 'wait',
        wrongFeedback: 'Look at the verb.',
        options: [
          { text: 'It waited until the big dinosaur moved away.', correct: true },
          { text: 'It wait until the big dinosaur moved away.', correct: false },
          { text: 'It waited until the big dinosaur move away.', correct: false },
        ],
      },
      {
        id: 'l2-log',
        type: 'log',
        action: 'duck',
        wrongFeedback: 'Look at the verb.',
        options: [
          { text: 'It ducked under the fallen tree.', correct: true },
          { text: 'It duck under the fallen tree.', correct: false },
          { text: 'It ducked under the fall tree.', correct: false },
        ],
      },
      {
        id: 'l2-river',
        type: 'river',
        action: 'climb',
        wrongFeedback: 'Look at the verb.',
        options: [
          { text: 'It climbed over the rocks near the river.', correct: true },
          { text: 'It climb over the rocks near the river.', correct: false },
          { text: 'It climbed over the rock near the river.', correct: false },
        ],
      },
    ],
  },
  {
    id: 'level-3',
    number: 3,
    title: 'Didn\'t + Verb',
    grammarFocus: 'did / didn\'t + infinitive',
    intro: 'Use "didn\'t" with the base verb to make the right choice.',
    factId: 'dino-1',
    obstacles: [
      {
        id: 'l3-eggs',
        type: 'eggs',
        action: 'dontEat',
        wrongFeedback: 'Look at the verb.',
        options: [
          { text: 'It didn\'t eat the eggs.', correct: true },
          { text: 'It didn\'t ate the eggs.', correct: false },
          { text: 'It doesn\'t ate the eggs.', correct: false },
        ],
      },
      {
        id: 'l3-river',
        type: 'river',
        action: 'run',
        wrongFeedback: 'Look at the verb.',
        options: [
          { text: 'It didn\'t cross the deep river.', correct: true },
          { text: 'It didn\'t crossed the deep river.', correct: false },
          { text: 'It didn\'t cross the deep rivers.', correct: false },
        ],
      },
      {
        id: 'l3-rock',
        type: 'rock',
        action: 'jump',
        wrongFeedback: 'Look at the verb.',
        options: [
          { text: 'It didn\'t stop. It jumped over the rock.', correct: true },
          { text: 'It didn\'t stopped. It jumped over the rock.', correct: false },
          { text: 'It didn\'t stop. It jump over the rock.', correct: false },
        ],
      },
      {
        id: 'l3-dino',
        type: 'dino',
        action: 'hide',
        wrongFeedback: 'Look at the verb.',
        options: [
          { text: 'It didn\'t run. It hid behind the trees.', correct: true },
          { text: 'It didn\'t ran. It hid behind the trees.', correct: false },
          { text: 'It didn\'t run. It hided behind the trees.', correct: false },
        ],
      },
    ],
  },
  {
    id: 'level-4',
    number: 4,
    title: 'Final Run',
    grammarFocus: 'Mixed grammar',
    intro: 'Everything you learned — one final run through the jungle!',
    factId: 'dino-2',
    obstacles: [
      {
        id: 'l4-rock',
        type: 'rock',
        action: 'jump',
        wrongFeedback: 'Look at the verb.',
        options: [
          { text: 'The dinosaur could jump over the rock.', correct: true },
          { text: 'The dinosaur could jumped over the rock.', correct: false },
          { text: 'The dinosaur can jump over the rock.', correct: false },
        ],
      },
      {
        id: 'l4-eggs',
        type: 'eggs',
        action: 'dontEat',
        wrongFeedback: 'Look at the verb.',
        options: [
          { text: 'It didn\'t eat the eggs.', correct: true },
          { text: 'It didn\'t ate the eggs.', correct: false },
          { text: 'It doesn\'t eat the eggs.', correct: false },
        ],
      },
      {
        id: 'l4-dino',
        type: 'dino',
        action: 'wait',
        wrongFeedback: 'Look at the verb.',
        options: [
          { text: 'It waited until the dinosaur moved away.', correct: true },
          { text: 'It wait until the dinosaur moved away.', correct: false },
          { text: 'It waited until the dinosaur move away.', correct: false },
        ],
      },
      {
        id: 'l4-log',
        type: 'log',
        action: 'duck',
        wrongFeedback: 'Look at the verb.',
        options: [
          { text: 'It ducked under the log.', correct: true },
          { text: 'It could ducked under the log.', correct: false },
          { text: 'It duck under the log.', correct: false },
        ],
      },
      {
        id: 'l4-bush',
        type: 'bush',
        action: 'run',
        wrongFeedback: 'Almost!',
        options: [
          { text: 'It ran past the plants quickly.', correct: true },
          { text: 'It run past the plants quickly.', correct: false },
          { text: 'It ran past the plant quick.', correct: false },
        ],
      },
    ],
  },
];

/** Distance between obstacles in world units */
export const OBSTACLE_SPACING = 520;
export const RUN_SPEED = 2.4;
export const DECISION_DISTANCE = 180;
