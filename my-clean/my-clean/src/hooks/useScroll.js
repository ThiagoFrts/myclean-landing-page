import {useState,useEffect,useRef} from 'react';

export function useIn(){const r=useRef(null);const[v,s]=useState(false);useEffect(()=>{const e=r.current;if(!e||!('IntersectionObserver' in window)){s(true);return}const o=new IntersectionObserver(([x])=>{if(x.isIntersecting){s(true);o.disconnect()}},{threshold:.15});o.observe(e);return()=>o.disconnect()},[]);return[r,v]}

export function useProg(ref,mode){const[p,s]=useState(0);useEffect(()=>{let f;const u=()=>{cancelAnimationFrame(f);f=requestAnimationFrame(()=>{const e=ref.current;if(!e)return;const b=e.getBoundingClientRect(),h=innerHeight;s(mode==='stick'?Math.min(1,Math.max(0,-b.top/(b.height-h))):Math.min(1,Math.max(0,(h*.7-b.top)/b.height)))})};u();addEventListener('scroll',u,{passive:true});addEventListener('resize',u);return()=>{removeEventListener('scroll',u);removeEventListener('resize',u);cancelAnimationFrame(f)}},[]);return p}

export const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
