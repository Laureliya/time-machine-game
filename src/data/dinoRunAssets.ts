/** Dino Run game image assets — sprites use transparent PNG (except background) */
export const DINO_RUN_ASSETS = {
  background: assetUrl('images/dino-run/dino-run-bg.png'),
  levelBackgrounds: [
    assetUrl('images/dino-run/level-jungle.png'),
    assetUrl('images/dino-run/level-volcano.png'),
    assetUrl('images/dino-run/level-swamp.png'),
    assetUrl('images/dino-run/level-meteor.png'),
  ],
  treesBack: assetUrl('images/dino-run/dino-run-trees-back.png'),
  ground: assetUrl('images/dino-run/dino-run-ground.png'),
  player: assetUrl('images/dino-run/dino-player.png'),
  obstacles: {
    rock: assetUrl('images/dino-run/obstacle-rock.png'),
    river: assetUrl('images/dino-run/obstacle-river.png'),
    log: assetUrl('images/dino-run/obstacle-log.png'),
    eggs: assetUrl('images/dino-run/obstacle-eggs.png'),
    bush: assetUrl('images/dino-run/obstacle-bush.png'),
    dino: assetUrl('images/dino-run/obstacle-big-dino.png'),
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
import { assetUrl } from '../utils/assetUrl';
