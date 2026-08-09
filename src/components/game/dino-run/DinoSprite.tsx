import { motion } from 'framer-motion';
import type { DinoAction } from '../../../types';
import { DINO_RUN_ASSETS, PLAYER_SIZE } from '../../../data/dinoRunAssets';

interface DinoSpriteProps {
  action: DinoAction | 'idle' | 'fail';
  isRunning: boolean;
}

export default function DinoSprite({ action, isRunning }: DinoSpriteProps) {
  const isJumping = action === 'jump' || action === 'climb';
  const isDucking = action === 'duck';
  const isHiding = action === 'hide';
  const isWaiting = action === 'wait';
  const isFail = action === 'fail';

  return (
    <motion.div
      className="relative z-20"
      style={{ width: PLAYER_SIZE.width, height: PLAYER_SIZE.height }}
      animate={{
        y: isJumping ? [0, -105, -135, -105, 0] : isDucking ? 18 : 0,
        scaleY: isDucking ? 0.6 : 1,
        scaleX: isHiding ? 0.85 : 1,
        opacity: isHiding ? 0.45 : 1,
        x: isFail ? [0, -4, 4, -2, 0] : 0,
        rotate: isFail ? [0, -2, 2, 0] : 0,
      }}
      transition={{
        y: { duration: isJumping ? 0.9 : 0.2, times:isJumping?[0,.28,.5,.72,1]:undefined, ease: 'easeInOut' },
        scaleY: { duration: 0.2 },
        x: { duration: 0.4 },
      }}
    >
      <motion.div
        className="relative w-full h-full"
        animate={isRunning && action === 'idle' ? { y: [0, -4, 0] } : {}}
        transition={{ duration: 0.28, repeat: Infinity, ease: 'easeInOut' }}
      >
        <img
          src={DINO_RUN_ASSETS.player}
          alt="Dinosaur"
          draggable={false}
          className="w-full h-full object-contain object-bottom drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
          style={{
            filter: isWaiting ? 'brightness(0.85)' : undefined,
            transform: isDucking ? 'scale(0.95)' : undefined,
          }}
        />

        {/* Dust when running */}
        {isRunning && action === 'idle' && (
          <div className="absolute -left-3 bottom-1 pointer-events-none flex gap-0.5">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-amber-700/50"
                animate={{ x: [-4, -16], y: [0, -5], opacity: [0.6, 0], scale: [0.8, 1.4] }}
                transition={{ duration: 0.4, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
