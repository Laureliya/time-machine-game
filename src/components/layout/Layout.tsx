import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAudio } from '../../context/AudioContext';

export default function Layout() {
  const { playSfx } = useAudio();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            to="/"
            onClick={() => playSfx('click')}
            className="flex items-center gap-3 group"
          >
            <motion.div
              className="w-8 h-8 rounded-full border border-glow-cyan/40 flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
            >
              <div className="w-3 h-3 rounded-full bg-glow-cyan/60 animate-pulse-glow" />
            </motion.div>
            <span className="text-lg md:text-xl font-display font-bold tracking-[0.2em] text-white group-hover:text-glow-cyan transition-colors">
              TIME MACHINE
            </span>
          </Link>

        </div>
      </header>

      <main className="flex-1 pt-20">
        <Outlet />
      </main>
    </div>
  );
}
