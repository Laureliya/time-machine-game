import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, Eye, Search, X } from 'lucide-react';
import { CAVE_EXPLORER_SCENES } from '../../data/gameData';
import { getFactById } from '../../data/eras';
import { useAudio } from '../../context/AudioContext';
import { useProgress } from '../../context/ProgressContext';
import MissionComplete from '../ui/MissionComplete';
import GameStoryOverlay from './GameStoryOverlay';
import { GAME_STORIES } from '../../data/gameStories';
import { GameOverOverlay, LivesDisplay } from './GameLives';
import { assetUrl } from '../../utils/assetUrl';

type CaveObject = (typeof CAVE_EXPLORER_SCENES)[number]['objects'][number];
const NOTICE_TIME = 750;

export default function CaveExplorerGame({ onComplete }: { onComplete: () => void }) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [found, setFound] = useState<string[]>([]);
  const [noticed, setNoticed] = useState<string[]>([]);
  const [active, setActive] = useState<CaveObject | null>(null);
  const [optionOrder, setOptionOrder] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answerState, setAnswerState] = useState<'correct' | 'incorrect' | null>(null);
  const [feedback, setFeedback] = useState('Move the Time Light slowly. Keep it over anything unusual.');
  const [complete, setComplete] = useState(false);
  const [storyState, setStoryState] = useState<'intro' | 'playing' | 'outro'>('intro');
  const [lives, setLives] = useState(3);
  const [showGameOver, setShowGameOver] = useState(false);
  const [nearbyId, setNearbyId] = useState<string | null>(null);
  const worldRef = useRef<HTMLElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 180, y: 230 });
  const currentRef = useRef({ x: 180, y: 230 });
  const hoverRef = useRef<{ id: string | null; since: number }>({ id: null, since: 0 });
  const debug = import.meta.env.DEV && new URLSearchParams(window.location.search).get('debugCave') === 'true';
  const { playSfx } = useAudio();
  const { completeMission } = useProgress();
  const scene = CAVE_EXPLORER_SCENES[sceneIndex];
  const foundHere = scene.objects.filter((object) => found.includes(object.id)).length;
  const sceneDone = foundHere === scene.objects.length;

  const openClue = (object: CaveObject) => {
    const shuffled = [...object.options];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }
    setOptionOrder(shuffled);
    setSelectedOption(null);
    setAnswerState(null);
    setActive(object);
  };

  useEffect(() => {
    let frame = 0;
    const update = (time: number) => {
      const world = worldRef.current;
      const light = lightRef.current;
      if (world && light) {
        currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.2;
        currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.2;
        const x = currentRef.current.x;
        const y = currentRef.current.y;
        light.style.setProperty('--light-x', `${x}px`);
        light.style.setProperty('--light-y', `${y}px`);
        world.style.setProperty('--light-x', `${x}px`);
        world.style.setProperty('--light-y', `${y}px`);
        const rect = world.getBoundingClientRect();
        let closest: CaveObject | null = null;
        let closestDistance = Infinity;
        for (const object of scene.objects) {
          const objectX = rect.width * object.x / 100;
          const objectY = rect.height * object.y / 100;
          const distance = Math.hypot(x - objectX, y - objectY);
          const radius = rect.width * object.discoveryRadius / 100;
          if (distance <= radius && distance < closestDistance) {
            closest = object;
            closestDistance = distance;
          }
        }
        if (closest?.id !== hoverRef.current.id) {
          hoverRef.current = { id: closest?.id ?? null, since: time };
          setNearbyId(closest?.id ?? null);
        } else if (closest && time - hoverRef.current.since >= NOTICE_TIME) {
          setNoticed((items) => items.includes(closest.id) ? items : [...items, closest.id]);
        }
      }
      frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [scene]);

  useEffect(() => {
    setNearbyId(null);
    hoverRef.current = { id: null, since: 0 };
  }, [sceneIndex]);

  const moveLight = useCallback((event: ReactPointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    targetRef.current = {
      x: Math.max(0, Math.min(rect.width, event.clientX - rect.left)),
      y: Math.max(0, Math.min(rect.height, event.clientY - rect.top)),
    };
  }, []);

  const answer = (choice: string) => {
    if (!active || answerState === 'correct') return;
    setSelectedOption(choice);
    if (choice !== active.answer) {
      setLives((current) => { const next=current-1; if(next<=0)setShowGameOver(true); return Math.max(0,next); });
      setAnswerState('incorrect');
      setFeedback('Almost! Look at the verb and try another way.');
      playSfx('error');
      return;
    }
    setAnswerState('correct');
    setFound((items) => items.includes(active.id) ? items : [...items, active.id]);
    setFeedback('Discovery recorded. Move the light to continue searching.');
    playSfx('discovery');
    window.setTimeout(() => setActive(null), 650);
  };

  const continueJourney = () => {
    if (!sceneDone) return;
    if (sceneIndex < CAVE_EXPLORER_SCENES.length - 1) {
      setSceneIndex((index) => index + 1);
      setFeedback('A darker chamber is open. Search with the Time Light.');
      playSfx('portal');
    } else {
      setStoryState('outro');
      playSfx('discovery');
    }
  };

  const finishOutro = () => {
    const result = { grammar: 3, logic: 3, exploration: 3, starsEarned: 3, factUnlocked: getFactById('human-2') };
    completeMission('humans', 'cave-explorer', result);
    setStoryState('playing');
    setComplete(true);
    playSfx('missionComplete');
  };

  const ambientOpacity = [0.08, 0.045, 0.025][sceneIndex];

  const retryMission = () => {
    setSceneIndex(0); setFound([]); setNoticed([]); setActive(null); setComplete(false);
    setFeedback('Move the Time Light slowly. Keep it over anything unusual.');
    setLives(3); setShowGameOver(false); setStoryState('intro');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-space-950 px-3 pb-3 pt-20 md:px-6 md:pb-6 md:pt-20">
      <AnimatePresence>{storyState === 'intro' && <GameStoryOverlay mode="intro" story={GAME_STORIES['cave-explorer'].intro} onContinue={()=>{setStoryState('playing');playSfx('scanner')}} onSkip={()=>{setStoryState('playing');playSfx('click')}}/>}</AnimatePresence>
      <AnimatePresence>{storyState === 'outro' && <GameStoryOverlay mode="outro" story={GAME_STORIES['cave-explorer'].outro} onContinue={finishOutro}/>}</AnimatePresence>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <button onClick={onComplete} className="text-sm text-white/60 hover:text-white">← Back to missions</button>
          <div className="flex items-center gap-3"><LivesDisplay lives={lives}/><div className="flex items-center gap-2 text-xs tracking-wider text-white/60"><Compass size={15} className="text-glow-cyan"/> CHAMBER {sceneIndex + 1} / 3 · CLUES {foundHere} / {scene.objects.length}</div></div>
        </div>
        <section ref={worldRef} onPointerMove={moveLight} onPointerDown={moveLight} className="relative aspect-[16/9] min-h-[480px] max-h-[76vh] touch-none cursor-none select-none overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl">
          <img src={scene.background} alt={scene.title} draggable={false} className="absolute inset-0 z-0 h-full w-full object-cover"/>
          <div className="absolute inset-0 z-20">
            {scene.objects.map((object) => {
              const isFound = found.includes(object.id);
              const isNoticed = noticed.includes(object.id);
              const isNear = nearbyId === object.id;
              const isWallArt = object.id === 'handprints' || object.id.startsWith('painting-');
              return <button key={object.id} aria-label={`Investigate ${object.id}`} onClick={() => {
                if (isNoticed || isNear) {
                  setNoticed((items) => items.includes(object.id) ? items : [...items, object.id]);
                  openClue(object);
                  playSfx('scanner');
                } else {
                  setFeedback('Move the Time Light onto the clue, then click it.');
                }
              }} className="absolute -translate-x-1/2 -translate-y-1/2 aspect-square cursor-none focus:outline-none" style={{left:`${object.x}%`,top:`${object.y}%`,width:`${object.width}%`}}><img src={object.image} alt="" draggable={false} className={`h-full w-full object-contain transition-[filter,opacity] duration-300 ${isWallArt ? '' : 'drop-shadow-[0_3px_3px_rgba(0,0,0,.45)]'} ${isFound && isNear ? 'brightness-110' : ''}`}/>{!isFound && (isNoticed || isNear) && <span className="absolute inset-0 rounded-full border border-amber-100/50 shadow-[0_0_14px_rgba(255,226,170,.25)]"/>}</button>;
            })}
          </div>

          <div ref={lightRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-30" style={{
            '--light-x': '180px', '--light-y': '230px',
            background: `radial-gradient(ellipse 180px 155px at var(--light-x) var(--light-y), transparent 0%, rgba(0,0,0,.03) 30%, rgba(0,0,0,.28) 53%, rgba(0,0,0,.72) 76%, rgba(0,0,0,${1 - ambientOpacity}) 100%)`,
          } as React.CSSProperties}/>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-40" style={{background:'radial-gradient(circle 5px at var(--light-x,180px) var(--light-y,230px), rgba(255,239,204,.85), rgba(103,232,249,.32) 28%, transparent 75%)'}}/>

          {debug && <div className="pointer-events-none absolute inset-0 z-50">{scene.objects.map((object)=><div key={object.id} className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-fuchsia-400 text-[10px] text-fuchsia-200" style={{left:`${object.x}%`,top:`${object.y}%`,width:`${object.discoveryRadius * 2}%`,aspectRatio:'1'}}><span className="absolute left-1 top-1">{object.id} {object.x},{object.y}</span></div>)}</div>}

          <div className="pointer-events-none absolute left-4 top-4 z-50 max-w-sm rounded-xl border border-white/10 bg-black/65 p-3 backdrop-blur-md"><p className="text-xs tracking-[.25em] text-glow-cyan">TIME LIGHT · {scene.title.toUpperCase()}</p><p className="mt-1 text-sm text-white/70">{nearbyId && !noticed.includes(nearbyId) ? 'Hold the light steady…' : feedback}</p></div>
          <div className="pointer-events-none absolute right-4 top-4 z-50 flex items-center gap-2 rounded-full border border-white/10 bg-black/65 px-3 py-2 text-xs text-white/60"><Search size={14}/> MOVE · HOLD · CLICK</div>
          {sceneDone && <button onClick={continueJourney} className="absolute bottom-5 right-5 z-50 cursor-pointer btn-primary">{sceneIndex === 2 ? 'RECONSTRUCT CAMP' : 'ENTER NEXT CHAMBER'} →</button>}
          <div className="pointer-events-none absolute bottom-5 left-5 z-50 flex gap-2">{CAVE_EXPLORER_SCENES.map((item,index)=><span key={item.id} className={`h-1.5 rounded-full transition-all ${index===sceneIndex?'w-10 bg-glow-cyan':'w-5 bg-white/25'}`}/>)}</div>
        </section>
      </div>

      <AnimatePresence>{active && <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"><motion.div initial={{scale:.94}} animate={{scale:1}} className="glass-panel relative w-full max-w-lg p-6"><button onClick={()=>setActive(null)} aria-label="Close clue" className="absolute right-4 top-4 p-2"><X size={18}/></button><div className="flex items-center gap-4"><img src={active.image} alt="Found cave object" className="h-28 w-28 object-contain"/><div><p className="text-xs tracking-widest text-glow-cyan">GRAMMAR CONTROLS THE DISCOVERY</p><p className="mt-2 text-xl font-semibold">{active.sentence}</p></div></div><div className="mt-5 grid gap-2">{optionOrder.map(option=>{
        const isSelected = selectedOption === option;
        const feedbackClass = isSelected && answerState === 'correct'
          ? 'border-emerald-400 bg-emerald-500/25 text-emerald-100 shadow-[0_0_18px_rgba(52,211,153,.2)]'
          : isSelected && answerState === 'incorrect'
            ? 'border-red-400 bg-red-500/25 text-red-100 shadow-[0_0_18px_rgba(248,113,113,.2)]'
            : 'hover:border-glow-blue/50';
        return <button key={option} disabled={answerState === 'correct'} onClick={()=>answer(option)} className={`glass-panel p-3 text-left transition-colors ${feedbackClass}`}>{option}</button>;
      })}</div></motion.div></motion.div>}</AnimatePresence>

      {complete && <div className="fixed inset-0 z-40 bg-cover bg-center" style={{backgroundImage:`url(${assetUrl('images/games/cave-explorer/backgrounds/camp-reconstruction.webp')})`}}><div className="absolute inset-0 bg-black/45"/><div className="glass-panel absolute bottom-6 left-6 max-w-md p-5"><div className="flex items-center gap-2 text-glow-cyan"><Eye size={18}/> POSSIBLE RECONSTRUCTION</div><h2 className="mt-2 text-2xl font-bold">WHAT LIFE MAY HAVE LOOKED LIKE</h2><p className="mt-2 text-white/65">This scene is a careful game reconstruction, not exact archaeological evidence.</p></div><MissionComplete result={{grammar:3,logic:3,exploration:3,starsEarned:3,factUnlocked:getFactById('human-2')}} onContinue={onComplete}/></div>}
      {showGameOver && <GameOverOverlay onRetry={retryMission}/>} 
    </div>
  );
}
