import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import type { Era } from '../../types';
import { useProgress } from '../../context/ProgressContext';
import { useAudio } from '../../context/AudioContext';

interface EraCardProps {
  era: Era;
  onPlay: (era: Era) => void;
}

export default function EraCard({ era, onPlay }: EraCardProps) {
  const { getEraStars, progress } = useProgress();
  const { playSfx } = useAudio();
  const stars = getEraStars(era.id);
  const eraProgress = progress.eraProgress[era.id];
  const totalMissions = era.missions.length;
  const completedMissions = eraProgress.missionsCompleted.length;
  const progressPercent = totalMissions > 0 ? (completedMissions / totalMissions) * 100 : 0;

  return (
    <motion.div
      className="relative flex-shrink-0 w-full md:w-[calc(33.333%-1rem)] min-w-[280px] max-w-[400px]
                 rounded-2xl overflow-hidden era-card-glow group cursor-pointer"
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      onClick={() => {
        playSfx('click');
        onPlay(era);
      }}
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={era.image}
          alt={era.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-space-950 via-space-950/40 to-transparent" />

        <span
          className="absolute top-4 left-4 px-2.5 py-1 rounded-md text-xs font-bold tracking-wider"
          style={{ backgroundColor: `${era.color}30`, color: era.color, border: `1px solid ${era.color}50` }}
        >
          {era.number}
        </span>

        {stars > 0 && (
          <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 rounded-full bg-black/40">
            <Star size={12} className="text-glow-gold fill-glow-gold" />
            <span className="text-xs font-medium">{stars}</span>
          </div>
        )}
      </div>

      <div className="p-5 bg-space-900/90 border-t border-white/5">
        <h3 className="text-lg font-bold tracking-wide mb-1">{era.title}</h3>
        <p className="text-sm text-white/60 mb-3">{era.subtitle}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {era.grammarFocus.map((g) => (
            <span key={g} className="grammar-tag">{g}</span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex-1 mr-4">
            <div className="h-1 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%`, backgroundColor: era.color }}
              />
            </div>
          </div>
          <button
            className="btn-primary flex items-center gap-2 text-sm py-2 px-4"
            onClick={(e) => {
              e.stopPropagation();
              playSfx('click');
              onPlay(era);
            }}
          >
            <Play size={14} />
            PLAY
          </button>
        </div>
      </div>
    </motion.div>
  );
}

interface EraCarouselProps {
  eras: Era[];
  startIndex: number;
  onNavigate: (index: number) => void;
  onPlay: (era: Era) => void;
}

export function EraCarousel({ eras, startIndex, onNavigate, onPlay }: EraCarouselProps) {
  const { playSfx } = useAudio();
  const visibleEras = eras.slice(startIndex, startIndex + 3);
  const canGoLeft = startIndex > 0;
  const canGoRight = startIndex + 3 < eras.length;

  return (
    <div className="relative">
      <div className="flex gap-4 md:gap-6 overflow-hidden justify-center px-12">
        {visibleEras.map((era) => (
          <EraCard key={era.id} era={era} onPlay={onPlay} />
        ))}
      </div>

      {canGoLeft && (
        <button
          onClick={() => { playSfx('click'); onNavigate(startIndex - 1); }}
          className="absolute left-0 top-1/2 -translate-y-1/2 p-3 rounded-full glass-panel hover:bg-white/10 transition-colors"
          aria-label="Previous eras"
        >
          <ChevronLeft size={20} />
        </button>
      )}
      {canGoRight && (
        <button
          onClick={() => { playSfx('click'); onNavigate(startIndex + 1); }}
          className="absolute right-0 top-1/2 -translate-y-1/2 p-3 rounded-full glass-panel hover:bg-white/10 transition-colors"
          aria-label="Next eras"
        >
          <ChevronRight size={20} />
        </button>
      )}
    </div>
  );
}
