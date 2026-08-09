import type { TimeDiscovery } from '../types/timeWindow';
import GrammarChallenge from './GrammarChallenge';

export default function DiscoveryPanel({item,onComplete,onClose,onMistake}:{item:TimeDiscovery;onComplete:()=>void;onClose:()=>void;onMistake:()=>void}) {
  return <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"><div className="glass-panel relative w-full max-w-xl p-7"><button onClick={onClose} className="absolute right-4 top-4">×</button><p className="text-xs tracking-[.25em] text-glow-cyan">DISCOVERY {item.number}</p><h2 className="mb-2 mt-1 text-2xl font-bold">{item.title}</h2><GrammarChallenge item={item} onComplete={onComplete} onMistake={onMistake}/><p className="mt-5 border-t border-white/10 pt-4 text-sm text-white/55">{item.fact}</p></div></div>;
}
