import { Heart, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export function LivesDisplay({lives,maxLives=3}:{lives:number;maxLives?:number}) {
  return <div aria-label={`${lives} lives remaining`} className="flex items-center gap-1 rounded-full border border-white/10 bg-black/55 px-3 py-2 backdrop-blur-md">{Array.from({length:maxLives},(_,index)=><Heart key={index} size={18} className={index<lives?'fill-rose-400 text-rose-300':'fill-transparent text-white/20'}/>)}</div>;
}

export function GameOverOverlay({onRetry}:{onRetry:()=>void}) {
  return <motion.div initial={{opacity:0}} animate={{opacity:1}} className="fixed inset-0 z-[130] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"><motion.div initial={{scale:.92,y:15}} animate={{scale:1,y:0}} className="glass-panel w-full max-w-md p-8 text-center"><p className="text-xs font-bold tracking-[.25em] text-rose-300">TIME SIGNAL LOST</p><h2 className="mt-2 text-3xl font-bold">NO LIVES LEFT</h2><p className="mt-3 text-white/60">Return to the beginning of the mission and try again.</p><button onClick={onRetry} className="btn-primary mx-auto mt-7 flex items-center gap-2"><RotateCcw size={17}/> TRY AGAIN</button></motion.div></motion.div>;
}
