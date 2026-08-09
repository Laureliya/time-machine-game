import { useState } from 'react';
import { motion } from 'framer-motion';
import { FACTS } from '../data/eras';
import type { FactCategory } from '../types';
import { useProgress } from '../context/ProgressContext';
import { useAudio } from '../context/AudioContext';

const CATEGORIES: FactCategory[] = ['DINOSAURS', 'HUMANS', 'INVENTIONS'];

export default function ArchivePage() {
  const [activeCategory, setActiveCategory] = useState<FactCategory | 'ALL'>('ALL');
  const { progress } = useProgress();
  const { playSfx } = useAudio();

  const filteredFacts = FACTS.filter((f) => {
    if (activeCategory === 'ALL') return true;
    return f.category === activeCategory;
  });

  const collectedCount = progress.collectedFacts.length;

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl md:text-4xl font-bold tracking-wide text-glow mb-2">
          EARTH ARCHIVE
        </h1>
        <p className="text-white/60 mb-2">
          Collect fact cards during your time travels.
        </p>
        <p className="text-glow-cyan text-sm mb-8">
          {collectedCount} / {FACTS.length} facts collected
        </p>
      </motion.div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        <CategoryTab
          label="ALL"
          active={activeCategory === 'ALL'}
          onClick={() => { playSfx('click'); setActiveCategory('ALL'); }}
        />
        {CATEGORIES.map((cat) => (
          <CategoryTab
            key={cat}
            label={cat}
            active={activeCategory === cat}
            onClick={() => { playSfx('click'); setActiveCategory(cat); }}
          />
        ))}
      </div>

      {/* Fact grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredFacts.map((fact, i) => {
          const isCollected = progress.collectedFacts.includes(fact.id);
          return (
            <motion.div
              key={fact.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`glass-panel overflow-hidden ${
                isCollected ? 'border-glow-gold/20' : 'opacity-40'
              }`}
            >
              {fact.image && (
                <div className="h-28 overflow-hidden">
                  <img
                    src={fact.image}
                    alt=""
                    className={`w-full h-full object-cover ${isCollected ? '' : 'grayscale'}`}
                  />
                </div>
              )}
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-glow-gold">{fact.year}</span>
                  <span className="text-[10px] text-white/30 uppercase tracking-wider">
                    {fact.category}
                  </span>
                </div>
                {isCollected ? (
                  <>
                    <p className="text-sm text-white/80">{fact.text}</p>
                    <div className="mt-2">
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-white/30 italic">
                    Complete missions to unlock this fact.
                  </p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function CategoryTab({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider transition-all ${
        active
          ? 'bg-glow-blue/20 border border-glow-blue/40 text-white'
          : 'bg-white/5 border border-white/10 text-white/50 hover:text-white/80'
      }`}
    >
      {label}
    </button>
  );
}
