import { useEffect, useState } from 'react'; import type { TimeWindowState } from '../types/timeWindow';
const KEY='time-machine:time-window';
export function useTimeWindowGame(){const saved=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return{}}};const[state,setState]=useState<TimeWindowState>('INTRO');const[found,setFound]=useState<string[]>([]);useEffect(()=>{const old=saved();localStorage.setItem(KEY,JSON.stringify({...old,changesFound:found,factCards:found}))},[found]);return{state,setState,found,setFound};}
