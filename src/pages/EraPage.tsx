import type { ComponentType } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, CheckCircle } from 'lucide-react';
import { getEraById } from '../data/eras';
import type { EraId } from '../types';
import { useAudio } from '../context/AudioContext';
import { useProgress } from '../context/ProgressContext';
import { TimeMachineAssistant } from '../components/ui/TimeMachineTransition';
import DinoRunGame from '../components/game/DinoRunGame';
import TimeWindowGame from '../games/time-window/TimeWindowGame';
import CaveExplorerGame from '../components/game/CaveExplorerGame';

const GAME_MAP: Record<string, ComponentType<{ onComplete: () => void }>> = {
  DinoRunGame,
  TimeWindowGame,
  CaveExplorerGame,
};

export default function EraPage() {
  const { eraId } = useParams<{ eraId: string }>();
  const era = getEraById(eraId || '');
  const navigate = useNavigate();
  const { stopAll, playSfx } = useAudio();
  const { isMissionComplete, getEraStars, discoverEra } = useProgress();
  const [activeMission, setActiveMission] = useState<string | null>(() => era?.missions[0]?.id ?? null);
  const [assistantMsg, setAssistantMsg] = useState('');

  useEffect(() => {
    if (era) {
      setActiveMission(era.missions[0]?.id ?? null);
      discoverEra(era.id);
      setAssistantMsg(`Welcome to ${era.title}.`);
    }
    return () => stopAll();
  }, [era, stopAll, discoverEra]);

  if (!era) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-white/50">Era not found.</p>
      </div>
    );
  }

  const stars = getEraStars(era.id);

  if (activeMission) {
    const mission = era.missions.find((m) => m.id === activeMission);
    const GameComponent = mission ? GAME_MAP[mission.gameComponent] : null;

    return (
      <div className="min-h-screen">
        {GameComponent ? (
          <GameComponent onComplete={() => navigate('/')} />
        ) : (
          <div className="flex items-center justify-center min-h-[60vh]">
            <p className="text-white/50">Game not found.</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      {/* Hero */}
      <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <img
          src={era.heroImage}
          alt={era.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-space-950 via-space-950/50 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8">
          <div className="max-w-5xl mx-auto">
            <Link
              to="/"
              onClick={() => playSfx('click')}
              className="inline-flex items-center gap-1 text-sm text-white/50 hover:text-white mb-4 transition-colors"
            >
              <ArrowLeft size={14} />
              Back to Time Machine
            </Link>

            <div className="flex items-end justify-between">
              <div>
                <span
                  className="inline-block px-2 py-0.5 rounded text-xs font-bold mb-2"
                  style={{ backgroundColor: `${era.color}30`, color: era.color }}
                >
                  ERA {era.number}
                </span>
                <h1 className="text-3xl md:text-5xl font-bold tracking-wide">{era.title}</h1>
                <p className="text-white/60 mt-1">{era.year}</p>
              </div>
              <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-black/40">
                <Star size={16} className="text-glow-gold fill-glow-gold" />
                <span className="font-bold">{stars}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description & Missions */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 py-8">
        <p className="text-white/70 text-lg mb-2">{era.description}</p>
        <div className="flex flex-wrap gap-2 mb-8">
          {era.grammarFocus.map((g) => (
            <span key={g} className="grammar-tag">{g}</span>
          ))}
        </div>

        <h2 className="text-xl font-bold tracking-wide mb-4">MISSIONS</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {era.missions.map((mission) => {
            const completed = isMissionComplete(era.id as EraId, mission.id);
            return (
              <motion.button
                key={mission.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  playSfx('click');
                  setActiveMission(mission.id);
                  setAssistantMsg('Your mission is ready.');
                }}
                className={`glass-panel p-5 text-left transition-all hover:border-glow-blue/30 ${
                  completed ? 'border-glow-blue/20' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-lg">{mission.title}</h3>
                  {completed && <CheckCircle size={18} className="text-glow-cyan" />}
                </div>
                <p className="text-sm text-white/60 mb-3">{mission.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40">
                    Up to {mission.starsAvailable} stars
                  </span>
                  <span className="btn-primary text-xs py-1.5 px-4">
                    {completed ? 'PLAY AGAIN' : 'START'}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      <TimeMachineAssistant message={assistantMsg} visible={!!assistantMsg} />
    </div>
  );
}
