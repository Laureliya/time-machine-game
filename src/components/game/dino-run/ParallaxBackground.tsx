import { motion } from 'framer-motion';
import { DINO_RUN_ASSETS } from '../../../data/dinoRunAssets';

export default function ParallaxBackground({ scrollOffset, levelIndex }:{scrollOffset:number;levelIndex:number}) {
  const background=DINO_RUN_ASSETS.levelBackgrounds[levelIndex] ?? DINO_RUN_ASSETS.levelBackgrounds[0];
  const offset=-Math.min(70,scrollOffset*.035);
  const moods=['from-emerald-950/15','from-orange-950/20','from-slate-950/20','from-purple-950/25'];
  return <div className="absolute inset-0 overflow-hidden bg-black">
    <motion.img key={background} initial={{opacity:0,scale:1.08}} animate={{opacity:1,scale:1.08,x:offset}} transition={{opacity:{duration:.7},x:{duration:.08,ease:'linear'}}} src={background} alt="" draggable={false} className="absolute inset-0 h-full w-[110%] max-w-none object-cover object-bottom"/>
    <div className={`absolute inset-0 bg-gradient-to-t ${moods[levelIndex]??moods[0]} via-transparent to-black/10`}/>
    <motion.div className="absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-black/55 to-transparent" style={{x:-((scrollOffset*.18)%100)}}/>
    {[0,1,2,3].map(i=><motion.span key={i} className="absolute h-1.5 w-1.5 rounded-full bg-amber-100/35" style={{left:`${15+i*23}%`,top:`${22+i*9}%`}} animate={{x:[0,-18],y:[0,10],opacity:[0,.6,0]}} transition={{duration:2.8+i*.4,repeat:Infinity}}/>)}
  </div>;
}
