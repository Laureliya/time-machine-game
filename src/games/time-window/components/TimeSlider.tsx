export default function TimeSlider({value,onChange}:{value:number;onChange:(value:number)=>void}) {
  return <div className="flex items-center gap-3"><strong className="text-amber-200">1790</strong><input aria-label="Time Window slider" className="w-full accent-cyan-400" type="range" min="0" max="100" value={value} onChange={e=>onChange(Number(e.target.value))} onKeyDown={e=>{if(e.key==='ArrowLeft')onChange(Math.max(0,value-2));if(e.key==='ArrowRight')onChange(Math.min(100,value+2));}}/><strong className="text-cyan-200">1895</strong></div>;
}
