import { motion, AnimatePresence } from 'framer-motion';
import { X, Star } from 'lucide-react';
import type { MissionResult } from '../../types';
import { useAudio } from '../../context/AudioContext';
import FactCardReveal from './FactCardReveal';

interface MissionCompleteProps {
  result: MissionResult;
  onContinue: () => void;
  onClose?: () => void;
}

export default function MissionComplete({ result, onContinue, onClose }: MissionCompleteProps) {
  const { playSfx } = useAudio();

  const categories = [
    { label: 'Grammar', stars: result.grammar },
    { label: 'Logic', stars: result.logic },
    { label: 'Exploration', stars: result.exploration },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="glass-panel p-8 max-w-md w-full text-center relative"
        >
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-white/10"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          )}

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-16 h-16 mx-auto mb-4 rounded-full bg-glow-blue/20 border border-glow-blue/40
                       flex items-center justify-center"
          >
            <Star size={28} className="text-glow-gold fill-glow-gold" />
          </motion.div>

          <h2 className="text-2xl font-bold tracking-wide mb-2 text-glow">MISSION COMPLETE</h2>

          <div className="flex justify-center gap-6 my-6">
            {categories.map(({ label, stars }) => (
              <div key={label} className="text-center">
                <p className="text-xs text-white/50 mb-1">{label}</p>
                <div className="flex gap-0.5">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      size={16}
                      className={s <= stars ? 'text-glow-gold fill-glow-gold' : 'text-white/20'}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="text-glow-cyan font-medium mb-6">
            +{result.starsEarned} stars earned
          </p>

          {result.factUnlocked && (
            <div className="mb-6">
              <FactCardReveal fact={result.factUnlocked} compact />
            </div>
          )}

          <button
            onClick={() => {
              playSfx('click');
              onContinue();
            }}
            className="btn-primary w-full"
          >
            Continue
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
