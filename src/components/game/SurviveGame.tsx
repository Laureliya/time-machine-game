import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { SURVIVE_CHOICES } from '../../data/gameData';
import { getFactById } from '../../data/eras';
import type { MissionResult } from '../../types';
import { useAudio } from '../../context/AudioContext';
import { useProgress } from '../../context/ProgressContext';
import { assetUrl } from '../../utils/assetUrl';
import MissionComplete from '../ui/MissionComplete';
import { TimeMachineAssistant } from '../ui/TimeMachineTransition';

interface SurviveGameProps {
  onComplete: () => void;
}

export default function SurviveGame({ onComplete }: SurviveGameProps) {
  const [step, setStep] = useState(0);
  const [showComplete, setShowComplete] = useState(false);
  const [assistantMsg, setAssistantMsg] = useState('Follow the instructions to survive.');
  const { playSfx } = useAudio();
  const { completeMission } = useProgress();

  const current = SURVIVE_CHOICES[step];

  const handleChoice = (correct: boolean) => {
    if (correct) {
      playSfx('success');
      if (step < SURVIVE_CHOICES.length - 1) {
        setStep(step + 1);
        setAssistantMsg('Good choice. Keep going.');
      } else {
        setShowComplete(true);
        setAssistantMsg('Mission complete.');
      }
    } else {
      playSfx('error');
      setAssistantMsg('Try another way.');
    }
  };

  const handleMissionComplete = () => {
    const result: MissionResult = {
      grammar: 3,
      logic: 3,
      exploration: 2,
      starsEarned: 3,
      factUnlocked: getFactById('dino-2'),
    };
    completeMission('dinosaurs', 'survive', result);
    setShowComplete(false);
    onComplete();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="p-4 md:p-6 flex items-center justify-between border-b border-white/5">
        <div>
          <h2 className="text-xl font-bold">Survive</h2>
          <p className="text-sm text-white/50">Step {step + 1} of {SURVIVE_CHOICES.length}</p>
        </div>
        <button
          onClick={() => { setStep(0); playSfx('click'); }}
          className="btn-secondary flex items-center gap-1"
        >
          <RotateCcw size={14} /> Restart
        </button>
      </div>

      <div className="flex-1 relative">
        <img
          src={assetUrl('images/game-dinosaurs-explore.png')}
          alt="Prehistoric landscape"
          className="w-full h-full object-cover absolute inset-0"
        />
        <div className="absolute inset-0 bg-space-950/60" />

        <div className="relative z-10 flex items-center justify-center min-h-[60vh] p-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-panel p-6 md:p-8 max-w-lg w-full"
            >
              <div className="flex items-start gap-2 mb-6">
                <p className="text-lg font-medium text-white/90">{current.instruction}</p>
              </div>

              <div className="space-y-3">
                {current.options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleChoice(opt.correct)}
                    className="w-full p-4 rounded-xl bg-white/5 border border-white/10
                               hover:bg-white/10 hover:border-glow-blue/30
                               active:scale-[0.98] transition-all text-left text-sm"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <TimeMachineAssistant message={assistantMsg} visible={!!assistantMsg} />

      {showComplete && (
        <MissionComplete
          result={{
            grammar: 3,
            logic: 3,
            exploration: 2,
            starsEarned: 3,
            factUnlocked: getFactById('dino-2'),
          }}
          onContinue={handleMissionComplete}
        />
      )}
    </div>
  );
}
