import { motion } from 'framer-motion';
import type { Era } from '../../types';
import { useProgress } from '../../context/ProgressContext';
import { useAudio } from '../../context/AudioContext';

interface TimelineProps {
  eras: Era[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export default function Timeline({ eras, activeIndex, onSelect }: TimelineProps) {
  const { progress } = useProgress();
  const { playSfx } = useAudio();

  return (
    <div className="relative py-8 px-4">
      <svg
        className="absolute top-1/2 left-4 right-4 -translate-y-1/2 h-20 w-[calc(100%-2rem)] pointer-events-none"
        viewBox="0 0 1000 80"
        preserveAspectRatio="none"
      >
        <path
          d="M 20 40 Q 250 10, 500 40 T 980 40"
          fill="none"
          stroke="url(#timelineGrad)"
          strokeWidth="2"
          opacity="0.6"
        />
        <defs>
          <linearGradient id="timelineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative flex justify-between max-w-5xl mx-auto">
        {eras.map((era, i) => {
          const isActive = i === activeIndex;
          const isDiscovered = progress.eraProgress[era.id].discovered;

          return (
            <button
              key={era.id}
              onClick={() => {
                playSfx('click');
                onSelect(i);
              }}
              className="flex flex-col items-center gap-2 group relative z-10"
            >
              <motion.div
                className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                  isActive
                    ? 'scale-150 border-glow-cyan shadow-glow'
                    : isDiscovered
                      ? 'border-glow-blue bg-glow-blue/30'
                      : 'border-white/20 bg-white/5'
                }`}
                style={isActive ? { backgroundColor: era.color, borderColor: era.color } : undefined}
                whileHover={{ scale: 1.3 }}
              />
              <div className="text-center max-w-[100px]">
                <span
                  className={`text-[10px] md:text-xs font-bold tracking-wider block transition-colors ${
                    isActive ? 'text-white' : 'text-white/40 group-hover:text-white/70'
                  }`}
                >
                  {era.number}
                </span>
                <span
                  className={`text-[9px] md:text-[10px] hidden md:block transition-colors ${
                    isActive ? 'text-white/80' : 'text-white/30'
                  }`}
                >
                  {era.title.split(' ').slice(0, 2).join(' ')}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
