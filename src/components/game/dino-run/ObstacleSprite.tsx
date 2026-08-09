import { motion } from 'framer-motion';
import type { DinoObstacle } from '../../../types';
import { DINO_RUN_ASSETS, OBSTACLE_SIZES } from '../../../data/dinoRunAssets';

interface ObstacleSpriteProps {
  obstacle: DinoObstacle;
  screenX: number;
  cleared: boolean;
}

export default function ObstacleSprite({ obstacle, screenX, cleared }: ObstacleSpriteProps) {
  if (cleared) return null;

  const size = OBSTACLE_SIZES[obstacle.type];
  const src = DINO_RUN_ASSETS.obstacles[obstacle.type];

  return (
    <motion.div
      className="absolute z-10 pointer-events-none"
      style={{
        left: screenX,
        bottom: '16%',
        width: size.width,
        height: size.height,
      }}
      initial={{ opacity: 0, scale: 0.85, x: 20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <img
        src={src}
        alt={obstacle.type}
        draggable={false}
        className="w-full h-full object-contain object-bottom drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
        style={{ background: 'transparent' }}
      />
    </motion.div>
  );
}
