import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useAudio } from '../../context/AudioContext';

interface TimeMachineTransitionProps {
  eraTitle: string;
  eraYear: string;
  onComplete: () => void;
}

export default function TimeMachineTransition({ eraTitle, eraYear, onComplete }: TimeMachineTransitionProps) {
  const { playTimeMachineTransition } = useAudio();
  const [canSkip, setCanSkip] = useState(false);

  useEffect(() => {
    playTimeMachineTransition();
    const skipTimer = setTimeout(() => setCanSkip(true), 1500);
    const completeTimer = setTimeout(onComplete, 2500);
    return () => {
      clearTimeout(skipTimer);
      clearTimeout(completeTimer);
    };
  }, [playTimeMachineTransition, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center bg-black"
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="w-24 h-24 mx-auto mb-6 rounded-full border-2 border-glow-cyan/40
                       flex items-center justify-center relative"
          >
            <div className="w-16 h-16 rounded-full bg-glow-cyan/10 animate-pulse-glow" />
            <div className="absolute inset-0 rounded-full border border-glow-blue/20 scale-125" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-glow-cyan text-sm tracking-[0.3em] mb-2"
          >
            TRAVELLING TO
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-3xl font-bold tracking-wide text-glow mb-1"
          >
            {eraTitle}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-white/50"
          >
            {eraYear}
          </motion.p>
        </motion.div>

        {canSkip && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={onComplete}
            className="absolute bottom-8 btn-secondary"
          >
            SKIP
          </motion.button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

interface AssistantProps {
  message: string;
  visible: boolean;
}

export function TimeMachineAssistant({ message, visible }: AssistantProps) {
  const { speak } = useAudio();

  useEffect(() => {
    if (visible && message) {
      speak(message);
    }
  }, [visible, message, speak]);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-full px-4"
    >
      <div className="glass-panel p-4 flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-glow-cyan/10 border border-glow-cyan/30
                        flex items-center justify-center flex-shrink-0 animate-pulse-glow">
          <div className="w-4 h-4 rounded-full bg-glow-cyan/60" />
        </div>
        <div>
          <p className="text-xs text-glow-cyan/60 font-bold tracking-wider mb-1">TIME MACHINE ASSISTANT</p>
          <p className="text-sm text-white/90">{message}</p>
        </div>
      </div>
    </motion.div>
  );
}
