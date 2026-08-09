import { motion } from 'framer-motion';
import type { Fact } from '../../types';
import { useAudio } from '../../context/AudioContext';
import { useProgress } from '../../context/ProgressContext';

interface FactCardRevealProps {
  fact: Fact;
  compact?: boolean;
  onAddToArchive?: () => void;
}

export default function FactCardReveal({ fact, compact, onAddToArchive }: FactCardRevealProps) {
  const { playSfx } = useAudio();
  const { collectFact, progress } = useProgress();
  const isCollected = progress.collectedFacts.includes(fact.id);

  const handleAdd = () => {
    if (!isCollected) {
      collectFact(fact.id);
      playSfx('fact');
    }
    onAddToArchive?.();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl overflow-hidden border border-glow-gold/20 bg-space-800/80 ${
        compact ? 'p-4' : 'p-6'
      }`}
    >
      {!compact && fact.image && (
        <div className="h-32 -mx-6 -mt-6 mb-4 overflow-hidden">
          <img src={fact.image} alt="" className="w-full h-full object-cover opacity-60" />
        </div>
      )}

      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-xs font-bold text-glow-gold tracking-wider">{fact.year}</span>
          <p className={`text-white/90 mt-1 ${compact ? 'text-sm' : 'text-base'}`}>{fact.text}</p>
        </div>
      </div>

      {!isCollected && (
        <button
          onClick={handleAdd}
          className="mt-3 btn-secondary text-xs w-full"
        >
          ADD TO ARCHIVE
        </button>
      )}
      {isCollected && (
        <p className="mt-3 text-xs text-glow-gold/60 text-center">Added to Earth Archive</p>
      )}
    </motion.div>
  );
}
