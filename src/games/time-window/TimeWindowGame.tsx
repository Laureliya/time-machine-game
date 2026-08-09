import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { TIME_DISCOVERIES } from './data/discoveries';
import { useTimeWindowGame } from './hooks/useTimeWindowGame';
import TimeComparison from './components/TimeComparison';
import TimeSlider from './components/TimeSlider';
import DiscoveryPanel from './components/DiscoveryPanel';
import GameHUD from './components/GameHUD';
import type { TimeDiscovery } from './types/timeWindow';
import { useAudio } from '../../context/AudioContext';
import { useProgress } from '../../context/ProgressContext';
import { getFactById } from '../../data/eras';
import GameStoryOverlay from '../../components/game/GameStoryOverlay';
import { GAME_STORIES } from '../../data/gameStories';
import { GameOverOverlay, LivesDisplay } from '../../components/game/GameLives';
import { assetUrl } from '../../utils/assetUrl';

export default function TimeWindowGame({onComplete}:{onComplete:()=>void}) {
  const {state,setState,found,setFound}=useTimeWindowGame();
  const [slider,setSlider]=useState(50);
  const [active,setActive]=useState<TimeDiscovery|null>(null);
  const [lives,setLives]=useState(3);
  const [showGameOver,setShowGameOver]=useState(false);
  const {playSfx}=useAudio(); const {completeMission}=useProgress();
  const result={grammar:3,logic:3,exploration:3,starsEarned:3,factUnlocked:getFactById('industrial-1')};
  const completeDiscovery=()=>{if(!active)return;if(found.includes(active.id)){setActive(null);return}const next=[...found,active.id];setFound(next);setActive(null);playSfx('discovery');setSlider(Math.min(100,slider+8));if(next.length===TIME_DISCOVERIES.length)window.setTimeout(()=>{setSlider(100);setState('STORY_OUTRO')},450)};
  const loseLife=()=>setLives(current=>{const next=current-1;if(next<=0){setActive(null);setShowGameOver(true)}return Math.max(0,next)});
  const retryMission=()=>{setFound([]);setSlider(50);setActive(null);setLives(3);setShowGameOver(false);setState('INTRO')};
  const finishOutro=()=>{completeMission('industrial','time-window',result);const old=JSON.parse(localStorage.getItem('time-machine:time-window')||'{}');localStorage.setItem('time-machine:time-window',JSON.stringify({...old,completed:true,stars:3}));setState('COMPLETE');playSfx('missionComplete')};
  const replay=()=>{setFound([]);setSlider(50);setState('INTRO')};
  if(state==='INTRO')return <AnimatePresence><GameStoryOverlay mode="intro" story={GAME_STORIES['time-window'].intro} onContinue={()=>{setState('COMPARE');playSfx('timeline')}} onSkip={()=>{setState('COMPARE');playSfx('click')}}/></AnimatePresence>;
  if(state==='STORY_OUTRO')return <AnimatePresence><GameStoryOverlay mode="outro" story={GAME_STORIES['time-window'].outro} onContinue={finishOutro}/></AnimatePresence>;
  if(state==='COMPLETE')return <div className="relative min-h-screen bg-cover bg-center p-6 pt-24" style={{backgroundImage:`url(${assetUrl('images/games/time-window/room-1895.webp')})`}}><div className="absolute inset-0 bg-black/65"/><div className="relative mx-auto max-w-xl"><div className="glass-panel p-6 text-center"><p className="text-cyan-300">THE WORLD CHANGED</p><h2 className="text-3xl font-bold">TIME WINDOW COMPLETE</h2><p className="mt-3">7 CHANGES DISCOVERED</p><p className="mt-4 text-white/65">Some old things stayed.<br/>New technology added new possibilities.</p><div className="mt-5 grid gap-2 text-gold-300"><span>GRAMMAR ★★★</span><span>OBSERVATION ★★★</span><span>HISTORY ★★★</span></div><div className="mt-6 flex flex-wrap justify-center gap-2"><button onClick={()=>setState('COMPARE')} className="rounded-lg border border-white/20 px-4 py-2">VIEW DISCOVERIES</button><button onClick={replay} className="rounded-lg border border-white/20 px-4 py-2">PLAY AGAIN</button><button onClick={onComplete} className="btn-primary">RETURN TO TIME MACHINE</button></div></div></div></div>;
  return <div className="min-h-screen bg-space-950 p-4 pt-20"><div className="mx-auto max-w-7xl"><div className="mb-3 flex items-center justify-between gap-3"><button onClick={onComplete} className="text-sm text-white/55">← Back to missions</button><LivesDisplay lives={lives}/></div><GameHUD count={found.length} hint={TIME_DISCOVERIES.find(d=>!found.includes(d.id))?.hint??'All changes found.'}/><TimeComparison value={slider} discoveries={TIME_DISCOVERIES} found={found} onOpen={setActive}/><div className="glass-panel mt-3 p-4"><TimeSlider value={slider} onChange={value=>{setSlider(value);playSfx('timeline')}}/></div></div>{active&&<DiscoveryPanel item={active} onClose={()=>setActive(null)} onComplete={completeDiscovery} onMistake={loseLife}/>} {showGameOver&&<GameOverOverlay onRetry={retryMission}/>}</div>;
}
