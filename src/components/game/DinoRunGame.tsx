import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react';
import type { GameState, DinoAction, MissionResult } from '../../types';
import { DINO_RUN_LEVELS, RUN_SPEED } from '../../data/dinoRunData';
import { DINO_RUN_ASSETS } from '../../data/dinoRunAssets';
import { getFactById } from '../../data/eras';
import { useAudio } from '../../context/AudioContext';
import { useProgress } from '../../context/ProgressContext';
import MissionComplete from '../ui/MissionComplete';
import DinoSprite from './dino-run/DinoSprite';
import ObstacleSprite from './dino-run/ObstacleSprite';
import ParallaxBackground from './dino-run/ParallaxBackground';
import GameStoryOverlay from './GameStoryOverlay';
import { GAME_STORIES } from '../../data/gameStories';
import { GameOverOverlay, LivesDisplay } from './GameLives';

interface DinoRunGameProps {
  onComplete: () => void;
}

const DINO_SCREEN_X = 120;
const ACTION_DURATION = 900;
const DINO_APPROACH_WIDTH = 230;

export default function DinoRunGame({ onComplete }: DinoRunGameProps) {
  const [gameState, setGameState] = useState<GameState>('NOT_STARTED');
  const [levelIndex, setLevelIndex] = useState(0);
  const [worldPos, setWorldPos] = useState(0);
  const [obstacleIndex, setObstacleIndex] = useState(0);
  const [clearedObstacles, setClearedObstacles] = useState<Set<string>>(new Set());
  const [dinoAction, setDinoAction] = useState<DinoAction | 'idle' | 'fail'>('idle');
  const [feedback, setFeedback] = useState('');
  const [mistakes, setMistakes] = useState(0);
  const [showLevelComplete, setShowLevelComplete] = useState(false);
  const [showMissionComplete, setShowMissionComplete] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [storyState, setStoryState] = useState<'intro' | 'playing' | 'outro'>('intro');
  const [isMoving, setIsMoving] = useState(false);
  const [fieldWidth, setFieldWidth] = useState(800);
  const [lives, setLives] = useState(3);
  const [showGameOver, setShowGameOver] = useState(false);

  const rafRef = useRef<number>(0);
  const actionRafRef = useRef<number>(0);
  const footstepRef = useRef(0);
  const moveDirectionRef = useRef<-1 | 0 | 1>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { playSfx } = useAudio();
  const { completeMission } = useProgress();

  const level = DINO_RUN_LEVELS[levelIndex];
  const currentObstacle = level.obstacles[obstacleIndex];
  const isLastLevel = levelIndex >= DINO_RUN_LEVELS.length - 1;

  const getObstacleScreenX = useCallback((index: number) => {
    const count = Math.max(1, level.obstacles.length);
    const routeStart = Math.max(360, fieldWidth * 0.3);
    const routeEnd = Math.max(routeStart, fieldWidth - 190);
    return count === 1 ? routeEnd : routeStart + (routeEnd - routeStart) * (index / (count - 1));
  }, [fieldWidth, level.obstacles.length]);
  const obstacleScreenX = getObstacleScreenX(obstacleIndex);
  const decisionOffset = Math.max(80, obstacleScreenX - DINO_SCREEN_X - DINO_APPROACH_WIDTH);

  /* ---- Game loop ---- */
  useEffect(() => {
    if (gameState !== 'PLAYING' || isAnimating) return;

    const tick = () => {
      setWorldPos((prev) => {
        const direction = moveDirectionRef.current;
        if (direction === 0) return prev;
        const next = Math.max(0, prev + RUN_SPEED * direction);

        if (direction > 0 && obstacleIndex < level.obstacles.length) {
          if (next >= decisionOffset) {
            setGameState('PAUSED');
            return decisionOffset;
          }
        }

        return next;
      });

      footstepRef.current += RUN_SPEED * Math.abs(moveDirectionRef.current);
      if (moveDirectionRef.current !== 0 && footstepRef.current > 40) {
        footstepRef.current = 0;
        playSfx('footstep');
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [gameState, isAnimating, obstacleIndex, level, decisionOffset, playSfx]);

  const setMovement = useCallback((direction: -1 | 0 | 1) => {
    moveDirectionRef.current = direction;
    setIsMoving(direction !== 0);
  }, []);

  useEffect(() => {
    if (gameState !== 'PLAYING') {
      setMovement(0);
      return;
    }
    const keyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); setMovement(1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); setMovement(-1); }
    };
    const keyUp = (event: KeyboardEvent) => {
      if ((event.key === 'ArrowRight' && moveDirectionRef.current === 1) || (event.key === 'ArrowLeft' && moveDirectionRef.current === -1)) setMovement(0);
    };
    const stop = () => setMovement(0);
    window.addEventListener('keydown', keyDown);
    window.addEventListener('keyup', keyUp);
    window.addEventListener('blur', stop);
    return () => { window.removeEventListener('keydown', keyDown); window.removeEventListener('keyup', keyUp); window.removeEventListener('blur', stop); };
  }, [gameState, setMovement]);

  /* ---- Actions ---- */
  const performAction = useCallback(
    (action: DinoAction) => {
      setIsAnimating(true);
      const visualAction = action === 'run' || action === 'dontEat' ? 'idle' : action;
      setDinoAction(visualAction);

      // Move the track while the dinosaur performs the action. The current
      // obstacle travels from the decision point, under the jump arc, and
      // finishes safely behind the player instead of the dino jumping in place.
      const startWorld=worldPos;
      const nextGap = obstacleIndex < level.obstacles.length - 1 ? getObstacleScreenX(obstacleIndex + 1) - obstacleScreenX : 180;
      const travel=Math.min(150,Math.max(45,nextGap*.35));
      const started=performance.now();
      const moveWorld=(now:number)=>{const t=Math.min(1,(now-started)/ACTION_DURATION);const eased=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;setWorldPos(startWorld+travel*eased);if(t<1)actionRafRef.current=requestAnimationFrame(moveWorld)};
      actionRafRef.current=requestAnimationFrame(moveWorld);

      if (action === 'jump' || action === 'climb') playSfx('jump');
      else if (action === 'run' || action === 'dontEat') playSfx('footstep');

      setTimeout(() => {
        if (action === 'jump' || action === 'climb') playSfx('landing');
        playSfx('success');

        setClearedObstacles((prev) => new Set(prev).add(currentObstacle.id));
        setDinoAction('idle');
        setFeedback('');
        setSelectedOption(null);

        if (obstacleIndex >= level.obstacles.length - 1) {
          setGameState('SUCCESS');
        } else {
          setObstacleIndex((i) => i + 1);
          setGameState('PLAYING');
        }

        setIsAnimating(false);
      }, ACTION_DURATION);
    },
    [currentObstacle, obstacleIndex, level.obstacles.length, playSfx, worldPos, getObstacleScreenX, obstacleScreenX],
  );

  const handleChoice = (optionIndex: number) => {
    if (isAnimating || !currentObstacle) return;

    const option = currentObstacle.options[optionIndex];
    setSelectedOption(optionIndex);
    playSfx('click');

    if (option.correct) {
      performAction(currentObstacle.action);
    } else {
      playSfx('error');
      setLives((current) => { const next=current-1; if(next<=0)setShowGameOver(true); return Math.max(0,next); });
      setDinoAction('fail');
      setMistakes((m) => m + 1);
      setFeedback(`Almost! ${currentObstacle.wrongFeedback}`);

      setTimeout(() => {
        setDinoAction('idle');
        setSelectedOption(null);
      }, 600);
    }
  };

  const startLevel = () => {
    setGameState('INTRO');
    setWorldPos(0);
    setObstacleIndex(0);
    setClearedObstacles(new Set());
    setDinoAction('idle');
    setFeedback('');
    setMistakes(0);
    setSelectedOption(null);
    playSfx('click');
  };

  const beginRunning = () => {
    setGameState('PLAYING');
    playSfx('click');
  };

  const beginStoryRun = (skipped = false) => {
    setWorldPos(0);
    setObstacleIndex(0);
    setClearedObstacles(new Set());
    setDinoAction('idle');
    setFeedback('');
    setMistakes(0);
    setSelectedOption(null);
    setGameState('PLAYING');
    setStoryState('playing');
    playSfx(skipped ? 'click' : 'portal');
  };

  const handleNextLevel = () => {
    setShowLevelComplete(false);
    if (isLastLevel) {
      setStoryState('outro');
      playSfx('discovery');
    } else {
      setLevelIndex((i) => i + 1);
      setGameState('NOT_STARTED');
    }
  };

  const handleMissionComplete = () => {
    const grammarStars = mistakes === 0 ? 3 : mistakes <= 3 ? 2 : 1;
    const result: MissionResult = {
      grammar: grammarStars,
      logic: 3,
      exploration: 3,
      starsEarned: grammarStars,
      factUnlocked: getFactById('dino-1'),
    };
    completeMission('dinosaurs', 'dino-run', result);
    setShowMissionComplete(false);
    onComplete();
  };

  const finishOutro = () => {
    setStoryState('playing');
    setShowMissionComplete(true);
    playSfx('missionComplete');
  };

  const handleRestart = () => {
    setLevelIndex(0);
    setGameState('NOT_STARTED');
    setWorldPos(0);
    setObstacleIndex(0);
    setClearedObstacles(new Set());
    setMistakes(0);
    setShowLevelComplete(false);
    setShowMissionComplete(false);
    setStoryState('intro');
    setLives(3);
    setShowGameOver(false);
    playSfx('click');
  };

  useEffect(() => {
    const measure = () => { if (containerRef.current) setFieldWidth(containerRef.current.clientWidth); };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    if (gameState !== 'PAUSED' || !currentObstacle) return;

    const onKey = (e: KeyboardEvent) => {
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= currentObstacle.options.length) {
        handleChoice(num - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [gameState, currentObstacle, isAnimating]);

  useEffect(() => {
    if (gameState === 'SUCCESS' && !showLevelComplete) {
      setShowLevelComplete(true);
      playSfx('star');
    }
  }, [gameState, showLevelComplete, playSfx]);

  const isRunning = gameState === 'PLAYING' && isMoving && dinoAction === 'idle';

  return (
    <div className="min-h-screen flex flex-col bg-space-950">
      <AnimatePresence>{storyState === 'intro' && <GameStoryOverlay mode="intro" story={GAME_STORIES['dino-run'].intro} onContinue={()=>beginStoryRun()} onSkip={()=>beginStoryRun(true)}/>}</AnimatePresence>
      <AnimatePresence>{storyState === 'outro' && <GameStoryOverlay mode="outro" story={GAME_STORIES['dino-run'].outro} onContinue={finishOutro}/>}</AnimatePresence>
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-white/5 z-30">
        <div>
          <h2 className="text-xl font-bold text-era-dinosaurs">DINO RUN</h2>
          {gameState !== 'NOT_STARTED' && (
            <p className="text-sm text-white/50">
              Level {level.number}: {level.title} — {obstacleIndex + 1}/{level.obstacles.length}
            </p>
          )}
        </div>
      </div>

      {/* Game viewport */}
      <div
        ref={containerRef}
        className="relative h-[calc(100vh-230px)] min-h-[540px] flex-none overflow-hidden md:min-h-[680px]"
      >
        {gameState === 'NOT_STARTED' ? (
          <StartScreen levelIndex={levelIndex} onStart={startLevel} />
        ) : gameState === 'INTRO' ? (
          <IntroScreen level={level} onBegin={beginRunning} />
        ) : (
          <>
            <ParallaxBackground scrollOffset={0} levelIndex={levelIndex} />
            <div className="absolute right-4 top-4 z-30"><LivesDisplay lives={lives}/></div>

            {/* Obstacles */}
            {level.obstacles.map((obstacle,index)=><ObstacleSprite key={obstacle.id} obstacle={obstacle} screenX={getObstacleScreenX(index)} cleared={clearedObstacles.has(obstacle.id)}/>)}

            {/* Dinosaur */}
            <div
              className="absolute bottom-[18%] z-20"
              style={{ left: DINO_SCREEN_X + worldPos }}
            >
              <DinoSprite action={dinoAction} isRunning={isRunning} />
            </div>

            {gameState === 'PLAYING' && <div className="absolute bottom-4 right-4 z-30 flex items-center gap-2">
              <button aria-label="Move dinosaur left" onPointerDown={()=>setMovement(-1)} onPointerUp={()=>setMovement(0)} onPointerCancel={()=>setMovement(0)} onPointerLeave={()=>setMovement(0)} className="flex h-14 w-14 touch-none items-center justify-center rounded-full border border-white/20 bg-space-950/75 text-white shadow-lg backdrop-blur active:scale-95"><ArrowLeft size={26}/></button>
              <button aria-label="Move dinosaur right" onPointerDown={()=>setMovement(1)} onPointerUp={()=>setMovement(0)} onPointerCancel={()=>setMovement(0)} onPointerLeave={()=>setMovement(0)} className="flex h-14 w-14 touch-none items-center justify-center rounded-full border border-era-dinosaurs/50 bg-space-950/75 text-era-dinosaurs shadow-lg backdrop-blur active:scale-95"><ArrowRight size={26}/></button>
            </div>}

            {/* Slow-mo overlay when paused */}
            <AnimatePresence>
              {gameState === 'PAUSED' && (
                <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="absolute inset-0 z-40 flex items-end justify-center bg-black/30 p-3 backdrop-blur-[1px] md:items-center md:p-6">
                  <motion.div initial={{scale:.92,y:20}} animate={{scale:1,y:0}} exit={{scale:.96,y:12}} className="w-full max-w-2xl rounded-2xl border border-era-dinosaurs/40 bg-space-950/90 p-4 shadow-[0_18px_60px_rgba(0,0,0,.65)] backdrop-blur-xl md:p-6">
                    {feedback && <motion.p initial={{opacity:0}} animate={{opacity:1}} className="mb-3 text-center text-sm text-orange-300">{feedback}</motion.p>}
                    <p className="mb-3 text-center text-xs uppercase tracking-wider text-white/55">What should the dinosaur do? <span className="hidden md:inline">(keys 1–3)</span></p>
                    <div className="space-y-2">{currentObstacle?.options.map((opt,i)=><button key={i} onClick={()=>handleChoice(i)} disabled={isAnimating} className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left text-sm transition-all md:p-4 md:text-base ${selectedOption===i?(opt.correct?'border-era-dinosaurs/60 bg-era-dinosaurs/20':'border-red-400/40 bg-red-500/15'):'border-white/15 bg-white/5 hover:border-era-dinosaurs/50 hover:bg-white/10'} active:scale-[.98] disabled:opacity-50`}><span>{opt.text}</span></button>)}</div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>

      <div className="border-t border-era-dinosaurs/20 bg-space-900/95 px-4 py-3 text-center text-sm text-white/45">{gameState==='PLAYING'?'Use ← and → to move. The next challenge is ahead.':'Questions appear over the game scene.'}</div>

      {/* Level progress bar */}
      {gameState === 'PLAYING' || gameState === 'PAUSED' ? (
        <div className="px-4 py-2 bg-space-900/80 border-t border-white/5">
          <div className="max-w-2xl mx-auto flex gap-1">
            {level.obstacles.map((obs, i) => (
              <div
                key={obs.id}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  clearedObstacles.has(obs.id)
                    ? 'bg-era-dinosaurs'
                    : i === obstacleIndex
                      ? 'bg-era-dinosaurs/40'
                      : 'bg-white/10'
                }`}
              />
            ))}
          </div>
        </div>
      ) : null}

      {/* Level complete */}
      {showLevelComplete && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        >
          <div className="glass-panel p-8 max-w-sm w-full text-center">
            <h3 className="text-2xl font-bold text-era-dinosaurs mb-2">LEVEL COMPLETE</h3>
            <p className="text-white/60 mb-4">{level.title}</p>
            <p className="text-sm text-white/40 mb-6">
              {mistakes === 0 ? 'Perfect grammar!' : `${mistakes} retry${mistakes > 1 ? 'ies' : ''} — keep practising!`}
            </p>
            <button onClick={handleNextLevel} className="btn-primary w-full flex items-center justify-center gap-2">
              {isLastLevel ? 'Finish Mission' : 'Next Level'}
              <ChevronRight size={16} />
            </button>
          </div>
        </motion.div>
      )}

      {showMissionComplete && (
        <MissionComplete
          result={{
            grammar: mistakes === 0 ? 3 : mistakes <= 4 ? 2 : 1,
            logic: 3,
            exploration: 3,
            starsEarned: mistakes === 0 ? 3 : mistakes <= 4 ? 2 : 1,
            factUnlocked: getFactById('dino-1'),
          }}
          onContinue={handleMissionComplete}
        />
      )}
      {showGameOver && <GameOverOverlay onRetry={handleRestart}/>} 
    </div>
  );
}

/* ---- Sub-screens ---- */

function StartScreen({ levelIndex, onStart }: { levelIndex: number; onStart: () => void }) {
  const level = DINO_RUN_LEVELS[levelIndex];
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-emerald-950/80 to-space-950">
      <img
        src={DINO_RUN_ASSETS.levelBackgrounds[levelIndex] ?? DINO_RUN_ASSETS.levelBackgrounds[0]}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div className="relative z-10 text-center max-w-md px-4">
        <h3 className="text-3xl font-bold text-era-dinosaurs mb-2">DINO RUN</h3>
        <p className="text-white/60 mb-2">
          Run through the prehistoric jungle. Choose the correct English sentence to jump, duck, and survive.
        </p>
        <p className="text-xs text-white/40 mb-6">
          Level {level.number} of {DINO_RUN_LEVELS.length} — {level.grammarFocus}
        </p>
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {DINO_RUN_LEVELS.map((l, i) => (
            <span
              key={l.id}
              className={`px-2 py-1 rounded text-xs ${
                i === levelIndex
                  ? 'bg-era-dinosaurs/20 text-era-dinosaurs border border-era-dinosaurs/40'
                  : i < levelIndex
                    ? 'bg-era-dinosaurs/10 text-era-dinosaurs/60'
                    : 'bg-white/5 text-white/30'
              }`}
            >
              {l.number}
            </span>
          ))}
        </div>
        <button onClick={onStart} className="btn-primary flex items-center gap-2 mx-auto">
          <Play size={16} /> START LEVEL {level.number}
        </button>
      </div>
    </div>
  );
}

function IntroScreen({
  level,
  onBegin,
}: {
  level: (typeof DINO_RUN_LEVELS)[0];
  onBegin: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 flex items-center justify-center bg-space-950/90 z-20"
    >
      <div className="text-center max-w-md px-4">
        <span className="text-xs font-bold text-era-dinosaurs tracking-wider">
          LEVEL {level.number}
        </span>
        <h3 className="text-2xl font-bold mt-2 mb-3">{level.title}</h3>
        <p className="text-white/60 mb-2">{level.intro}</p>
        <p className="text-sm text-white/40 mb-8">Grammar: {level.grammarFocus}</p>
        <button onClick={onBegin} className="btn-primary flex items-center gap-2 mx-auto">
          <Play size={16} /> RUN!
        </button>
      </div>
    </motion.div>
  );
}
