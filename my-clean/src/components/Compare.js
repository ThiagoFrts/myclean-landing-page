import {analytics} from '../lib/analytics.js';
import {useState,useEffect,useRef} from 'react';
import {html} from '../lib/html.js';
import {Star} from './ui/Star.js';
import {Rv} from './ui/Reveal.js';
import {useIn,reduced} from '../hooks/useScroll.js';

const MODOS=[['slider','Deslizar'],['lado','Lado a lado'],['alt','Alternar']];

export function Compare({resultId,a,b,alt,modo='slider'}){
 const dragging=useRef(false);
 const track=action=>analytics.compare(resultId,action);
 const[m,setM]=useState(modo),[v,setV]=useState(50),[an,setAn]=useState(false),[lado,setLado]=useState('depois'),[r,seen]=useIn();
 useEffect(()=>{if(!seen||modo!=='slider'||reduced())return;setAn(true);const ts=[setTimeout(()=>setV(22),500),setTimeout(()=>setV(78),1300),setTimeout(()=>setV(50),2100),setTimeout(()=>setAn(false),2800)];return()=>ts.forEach(clearTimeout)},[seen]);
 return html`<div ref=${r}><div class="media">
 ${m==='slider'&&html`<div class=${'cmp'+(an?' an':'')} style=${{'--p':v+'%'}}><img src=${b} alt=${'Depois: '+alt} loading="lazy" decoding="async"/><img class="bf" src=${a} alt=${'Antes: '+alt} loading="lazy" decoding="async"/><span class="lb" style=${{left:12}}>Antes</span><span class="lb" style=${{right:12}}>Depois</span><div class="hd"><span aria-hidden="true">↔</span></div>
 <input type="range" min="0" max="100" value=${v} onPointerUp=${()=>dragging.current=false} onPointerCancel=${()=>dragging.current=false} onKeyUp=${()=>dragging.current=false} onBlur=${()=>dragging.current=false} onInput=${e=>{if(!dragging.current)track("deslizar");dragging.current=true;setAn(false);setV(+e.target.value)}} aria-label=${'Comparador antes e depois: '+alt}/></div>`}
 ${m==='lado'&&html`<div class="sbs"><div><img src=${a} alt=${'Antes: '+alt} loading="lazy" decoding="async"/><span class="lb" style=${{left:8}}>Antes</span></div><div><img src=${b} alt=${'Depois: '+alt} loading="lazy" decoding="async"/><span class="lb" style=${{left:8}}>Depois</span></div></div>`}
 ${m==='alt'&&html`<div class="alt"><img key=${lado} src=${lado==='antes'?a:b} alt=${(lado==='antes'?'Antes: ':'Depois: ')+alt} decoding="async"/><div class="sw" role="group" aria-label="Escolher foto">${['antes','depois'].map(k=>html`<button key=${k} aria-pressed=${lado===k} onClick=${()=>{track(k);setLado(k)}}>${k==='antes'?'Antes':'Depois'}</button>`)}</div></div>`}
 </div><div class="modos" role="group" aria-label="Modo de comparação">${MODOS.map(([k,t])=>html`<button key=${k} aria-pressed=${m===k} onClick=${()=>{track(k);setM(k)}}>${t}</button>`)}</div></div>`}
