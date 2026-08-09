import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Lightbulb, Search } from 'lucide-react';
import { DINOSAUR_OBJECTS, DROP_ZONES } from '../../data/gameData';
import { getFactById } from '../../data/eras';
import type { MissionResult } from '../../types';
import { useAudio } from '../../context/AudioContext';
import { useProgress } from '../../context/ProgressContext';
import { assetUrl } from '../../utils/assetUrl';
import MissionComplete from '../ui/MissionComplete';
import { TimeMachineAssistant } from '../ui/TimeMachineTransition';

interface ExploreWorldGameProps {
  onComplete: () => void;
}

export default function ExploreWorldGame({ onComplete }: ExploreWorldGameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scannerPos, setScannerPos] = useState({ x: 50, y: 50 });
  const [foundObjects, setFoundObjects] = useState<string[]>([]);
  const [activeObject, setActiveObject] = useState<string | null>(null);
  const [placedObjects, setPlacedObjects] = useState<Record<string, string>>({});
  const [showHint, setShowHint] = useState(false);
  const [showComplete, setShowComplete] = useState(false);
  const [assistantMsg, setAssistantMsg] = useState('Use the scanner to explore the landscape.');
  const [dragging, setDragging] = useState<string | null>(null);
  const { playSfx, playScanner } = useAudio();
  const { completeMission } = useProgress();

  const handleMove = useCallback(
    (clientX: number, clientY: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;
      setScannerPos({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });

      DINOSAUR_OBJECTS.forEach((obj) => {
        if (foundObjects.includes(obj.id)) return;
        const dist = Math.sqrt((x - obj.x) ** 2 + (y - obj.y) ** 2);
        if (dist < 15) {
          playScanner(1 - dist / 15);
        }
      });
    },
    [foundObjects, playScanner],
  );

  const handleClick = useCallback(() => {
    DINOSAUR_OBJECTS.forEach((obj) => {
      if (foundObjects.includes(obj.id)) return;
      const dist = Math.sqrt(
        (scannerPos.x - obj.x) ** 2 + (scannerPos.y - obj.y) ** 2,
      );
      if (dist < 12) {
        setFoundObjects((prev) => [...prev, obj.id]);
        setActiveObject(obj.id);
        playSfx('discovery');
        setAssistantMsg('You found something.');
      }
    });
  }, [scannerPos, foundObjects, playSfx]);

  useEffect(() => {
    const allPlaced = foundObjects.every((id) => placedObjects[id]);
    if (foundObjects.length === DINOSAUR_OBJECTS.length && allPlaced) {
      setTimeout(() => setShowComplete(true), 500);
    }
  }, [foundObjects, placedObjects]);

  const handleDrop = (objectId: string, zoneId: string) => {
    const obj = DINOSAUR_OBJECTS.find((o) => o.id === objectId);
    if (!obj) return;

    if (obj.dropZone === zoneId) {
      setPlacedObjects((prev) => ({ ...prev, [objectId]: zoneId }));
      playSfx('success');
      setActiveObject(null);
      setAssistantMsg('Great work.');
    } else {
      playSfx('error');
      setAssistantMsg('Try another way.');
    }
    setDragging(null);
  };

  const handleMissionComplete = () => {
    const result: MissionResult = {
      grammar: 3,
      logic: foundObjects.length >= 4 ? 3 : 2,
      exploration: 3,
      starsEarned: 3,
      factUnlocked: getFactById('dino-1'),
    };
    completeMission('dinosaurs', 'explore-world', result);
    setShowComplete(false);
    onComplete();
  };

  const handleRestart = () => {
    setFoundObjects([]);
    setActiveObject(null);
    setPlacedObjects({});
    setShowHint(false);
    setAssistantMsg('Use the scanner to explore the landscape.');
    playSfx('click');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-4 md:p-6 flex items-center justify-between border-b border-white/5">
        <div>
          <h2 className="text-xl font-bold">Explore the World</h2>
          <p className="text-sm text-white/50">
            Move the scanner to find objects. Match them to the correct category.
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowHint(!showHint)} className="btn-secondary flex items-center gap-1">
            <Lightbulb size={14} /> Hint
          </button>
          <button onClick={handleRestart} className="btn-secondary flex items-center gap-1">
            <RotateCcw size={14} /> Restart
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Game scene */}
        <div
          ref={containerRef}
          className="relative flex-1 min-h-[300px] lg:min-h-0 cursor-crosshair overflow-hidden select-none"
          onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
          onClick={handleClick}
          onTouchMove={(e) => {
            const touch = e.touches[0];
            handleMove(touch.clientX, touch.clientY);
          }}
          onTouchEnd={handleClick}
        >
          <img
            src={assetUrl('images/game-dinosaurs-explore.png')}
            alt="Prehistoric landscape"
            className="w-full h-full object-cover"
            draggable={false}
          />
          <div className="absolute inset-0 bg-space-950/30" />

          {/* Found object markers */}
          {DINOSAUR_OBJECTS.map((obj) => {
            if (!foundObjects.includes(obj.id)) return null;
            return (
              <motion.div
                key={obj.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{ left: `${obj.x}%`, top: `${obj.y}%` }}
              >
                <div className="w-full h-full rounded-full bg-era-dinosaurs/60 border-2 border-era-dinosaurs animate-pulse-glow" />
              </motion.div>
            );
          })}

          {/* Scanner */}
          <div
            className="absolute w-32 h-32 -translate-x-1/2 -translate-y-1/2 pointer-events-none scan-ring rounded-full"
            style={{ left: `${scannerPos.x}%`, top: `${scannerPos.y}%` }}
          >
            <div className="absolute inset-4 rounded-full border border-glow-cyan/40" />
            <Search
              size={20}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-glow-cyan/60"
            />
          </div>

          {/* Progress */}
          <div className="absolute top-4 left-4 glass-panel px-3 py-2 text-sm">
            Found: {foundObjects.length} / {DINOSAUR_OBJECTS.length}
          </div>
        </div>

        {/* Side panel */}
        <div className="w-full lg:w-80 p-4 space-y-4 bg-space-900/80 border-l border-white/5 overflow-y-auto max-h-[40vh] lg:max-h-none">
          {showHint && (
            <div className="glass-panel p-3 text-sm text-white/60">
              Move the glowing scanner over the landscape. Click when you are close to something hidden.
            </div>
          )}

          {/* Active discovered object */}
          <AnimatePresence>
            {activeObject && !placedObjects[activeObject] && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="glass-panel p-4 border border-era-dinosaurs/30"
              >
                {(() => {
                  const obj = DINOSAUR_OBJECTS.find((o) => o.id === activeObject)!;
                  return (
                    <>
                      <p className="font-bold text-era-dinosaurs mb-2">{obj.label}</p>
                      <div className="flex items-start gap-2 mb-3">
                        <p className="text-sm text-white/80">{obj.sentence}</p>
                      </div>
                      <p className="text-xs text-white/40 mb-2">Drag to the correct category:</p>
                      <div
                        draggable
                        onDragStart={() => setDragging(activeObject)}
                        onTouchStart={() => setDragging(activeObject)}
                        className="p-3 rounded-lg bg-era-dinosaurs/10 border border-era-dinosaurs/30
                                   cursor-grab active:cursor-grabbing text-center text-sm font-medium"
                      >
                        {obj.label}
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Drop zones */}
          <div className="space-y-2">
            <p className="text-xs text-white/40 uppercase tracking-wider">Categories</p>
            {DROP_ZONES.map((zone) => (
              <div
                key={zone.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (dragging) handleDrop(dragging, zone.id);
                }}
                onClick={() => {
                  if (dragging) handleDrop(dragging, zone.id);
                }}
                className={`p-3 rounded-lg border transition-all ${
                  Object.values(placedObjects).includes(zone.id)
                    ? 'border-era-dinosaurs/40 bg-era-dinosaurs/10'
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <span className="text-lg mr-2">{zone.icon}</span>
                <span className="text-sm font-medium">{zone.label}</span>
                {Object.entries(placedObjects)
                  .filter(([, z]) => z === zone.id)
                  .map(([objId]) => {
                    const obj = DINOSAUR_OBJECTS.find((o) => o.id === objId);
                    return obj ? (
                      <span key={objId} className="ml-2 text-xs text-era-dinosaurs">
                        ✓ {obj.label}
                      </span>
                    ) : null;
                  })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <TimeMachineAssistant message={assistantMsg} visible={!!assistantMsg} />

      {showComplete && (
        <MissionComplete result={{
          grammar: 3,
          logic: 3,
          exploration: 3,
          starsEarned: 3,
          factUnlocked: getFactById('dino-1'),
        }} onContinue={handleMissionComplete} />
      )}
    </div>
  );
}
