/** Dino Run game image assets — sprites use transparent PNG (except background) */
export const DINO_RUN_ASSETS = {
  background: '/images/dino-run/dino-run-bg.png',
  levelBackgrounds: [
    '/images/dino-run/level-jungle.png',
    '/images/dino-run/level-volcano.png',
    '/images/dino-run/level-swamp.png',
    '/images/dino-run/level-meteor.png',
  ],
  treesBack: '/images/dino-run/dino-run-trees-back.png',
  ground: '/images/dino-run/dino-run-ground.png',
  player: '/images/dino-run/dino-player.png',
  obstacles: {
    rock: '/images/dino-run/obstacle-rock.png',
    river: '/images/dino-run/obstacle-river.png',
    log: '/images/dino-run/obstacle-log.png',
    eggs: '/images/dino-run/obstacle-eggs.png',
    bush: '/images/dino-run/obstacle-bush.png',
    dino: '/images/dino-run/obstacle-big-dino.png',
  },
} as const;

export const OBSTACLE_SIZES: Record<
  keyof typeof DINO_RUN_ASSETS.obstacles,
  { width: number; height: number; bottom?: number }
> = {
  rock: { width: 145, height: 126 },
  river: { width: 245, height: 108 },
  log: { width: 215, height: 94 },
  eggs: { width: 130, height: 113 },
  bush: { width: 174, height: 142 },
  dino: { width: 300, height: 300 },
};

export const PLAYER_SIZE = { width: 300, height: 172 };
