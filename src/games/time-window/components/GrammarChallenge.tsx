import { useMemo, useState } from 'react';
import type { TimeDiscovery } from '../types/timeWindow';

export default function GrammarChallenge({item,onComplete,onMistake}:{item:TimeDiscovery;onComplete:()=>void;onMistake:()=>void}) {
  const [step,setStep]=useState(0);
  const [picked,setPicked]=useState<string|null>(null);
  const challenge=item.challenges[step];
  const options=useMemo(()=>{
    const wrong=challenge.options.filter(option=>option!==challenge.answer);
    const discoveryIndex=Math.max(0,Number.parseInt(item.number,10)-1);
    const correctPosition=(discoveryIndex*2+step)%3;
    const ordered=[...wrong];
    ordered.splice(correctPosition,0,challenge.answer);
    return ordered;
  },[challenge,item.number,step]);
  const choose=(option:string)=>{setPicked(option);if(option===challenge.answer)setTimeout(()=>{if(step+1<item.challenges.length){setStep(step+1);setPicked(null)}else onComplete()},500);else onMistake()};
  return <div><p className="text-xl font-semibold">{challenge.sentence}</p><div className="mt-4 grid gap-2">{options.map(option=><button key={option} onClick={()=>choose(option)} className={`glass-panel p-3 text-left ${picked===option?(option===challenge.answer?'border-emerald-400 bg-emerald-500/20':'border-red-400 bg-red-500/20'):''}`}>{option}</button>)}</div></div>;
}
