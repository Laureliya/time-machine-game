import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ERAS } from '../data/eras';
import type { Era } from '../types';
import Timeline from '../components/ui/Timeline';
import { EraCarousel } from '../components/ui/EraCard';
import ProgressPanel from '../components/ui/ProgressPanel';
import TimeMachineTransition from '../components/ui/TimeMachineTransition';
import { useAudio } from '../context/AudioContext';
import { useProgress } from '../context/ProgressContext';
import { assetUrl } from '../utils/assetUrl';

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [transitionEra, setTransitionEra] = useState<Era | null>(null);
  const navigate = useNavigate();
  const { markInteraction } = useAudio();
  const { discoverEra } = useProgress();

  const handlePlay = (era: Era) => {
    markInteraction();
    setTransitionEra(era);
  };

  const handleTransitionComplete = () => {
    if (transitionEra) {
      discoverEra(transitionEra.id);
      navigate(`/era/${transitionEra.id}`);
      setTransitionEra(null);
    }
  };

  const handleTimelineSelect = (index: number) => {
    setActiveIndex(index);
    setCarouselIndex(Math.max(0, Math.min(index, ERAS.length - 3)));
  };

  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={assetUrl('images/home-earth-hero.png')}
            alt="Earth from space"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-space-950/30 via-space-950/60 to-space-950" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full py-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-xl"
            >
              <h1 className="text-4xl md:text-6xl font-display font-bold tracking-[0.15em] mb-4 text-glow">
                TIME MACHINE
              </h1>
              <p className="text-lg md:text-xl text-white/70 leading-relaxed">
                Travel through time. Discover Earth. Practise English.
              </p>
            </motion.div>

            <ProgressPanel />
          </div>
        </div>

        {/* Floating Earth glow */}
        <motion.div
          className="absolute right-0 top-1/4 w-64 h-64 md:w-96 md:h-96 pointer-events-none"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-full h-full rounded-full bg-glow-blue/5 blur-3xl" />
        </motion.div>
      </section>

      {/* Timeline */}
      <section className="relative z-10 px-4">
        <Timeline
          eras={ERAS}
          activeIndex={activeIndex}
          onSelect={handleTimelineSelect}
        />
      </section>

      {/* Era Cards */}
      <section className="relative z-10 px-4 md:px-8 pb-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <EraCarousel
            eras={ERAS}
            startIndex={carouselIndex}
            onNavigate={setCarouselIndex}
            onPlay={handlePlay}
          />
        </motion.div>
      </section>

      {transitionEra && (
        <TimeMachineTransition
          eraTitle={transitionEra.title}
          eraYear={transitionEra.year}
          onComplete={handleTransitionComplete}
        />
      )}
    </div>
  );
}
