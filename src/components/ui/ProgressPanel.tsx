import { motion } from 'framer-motion';
import { Globe, Target, Star } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';

export default function ProgressPanel() {
  const { progress } = useProgress();

  const stats = [
    { icon: Globe, label: 'Eras discovered', value: progress.erasDiscovered, max: 5 },
    { icon: Target, label: 'Missions completed', value: progress.missionsCompleted, max: 10 },
    { icon: Star, label: 'Stars collected', value: progress.starsCollected, max: 20 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-panel p-5 w-full max-w-xs"
    >
      <h3 className="text-xs font-bold tracking-[0.15em] text-white/50 mb-4 uppercase">
        Mission Progress
      </h3>
      <div className="space-y-4">
        {stats.map(({ icon: Icon, label, value, max }) => (
          <div key={label}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <Icon size={14} className="text-glow-cyan" />
                <span className="text-sm text-white/70">{label}</span>
              </div>
              <span className="text-sm font-bold text-glow-cyan">{value}</span>
            </div>
            <div className="h-1 rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-glow-blue to-glow-cyan"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((value / max) * 100, 100)}%` }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
