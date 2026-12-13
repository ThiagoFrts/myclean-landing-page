import {useState,useEffect,useRef} from 'react';
import {html} from '../lib/html.js';
import {Star} from './ui/Star.js';
import {Rv} from './ui/Reveal.js';
import {useIn,reduced} from '../hooks/useScroll.js';
import {AVAL,GOOGLE_URL} from '../data/avaliacoes.js';

const COR=['#08265E','#2563EB','#1d4ba8','#3b6fd6','#0b3a8f','#4f7fe0'];
const ini=n=>n.replace(/[^A-Za-zÀ-ú ]/g,'').split(' ').filter(Boolean).slice(0,2).map(s=>s[0].toUpperCase()).join('');
function usePv(){const f=()=>innerWidth>=980?3:innerWidth>=640?2:1;const[n,s]=useState(3);useEffect(()=>{const u=()=>s(f());u();addEventListener('resize',u);return()=>removeEventListener('resize',u)},[]);return n}

export function Avaliacoes(){
 const pv=usePv(),n=AVAL.length,max=Math.max(0,n-pv);
 const[i,setI]=useState(0),[hov,setHov]=useState(false);
 const x=Math.min(i,max);
 useEffect(()=>{if(reduced()||hov||max===0)return;const t=setInterval(()=>setI(k=>k>=max?0:k+1),6500);return()=>clearInterval(t)},[hov,max]);
 const go=d=>setI(d>0?(x>=max?0:x+1):(x<=0?max:x-1));
 return html`<section class="sec rev" aria-roledescription="carrossel" aria-label="Avaliações de clientes" onMouseEnter=${()=>setHov(true)} onMouseLeave=${()=>setHov(false)} onFocusCapture=${()=>setHov(true)} onBlurCapture=${()=>setHov(false)}><div class="w"><${Rv}><div class="eb"><${Star}/>Avaliações</div><h2 class="h2">A confiança de quem<br/>já sentiu a diferença.</h2><p style=${{maxWidth:520,marginTop:24}}><strong>Mais de 30 avaliações no Google</strong>, todas com 5 estrelas.</p><//>
 <div class="vw"><ul class="tk" style=${{transform:`translateX(-${x*100/pv}%)`}}>${AVAL.map((a,k)=>html`<li key=${k} style=${{flexBasis:100/pv+'%'}} aria-hidden=${k<x||k>=x+pv} role="group" aria-label=${`Avaliação ${k+1} de ${n}`}><figure class="rw">
 <div class="stz" role="img" aria-label="5 de 5 estrelas">★★★★★</div><blockquote><p>${a.texto}</p></blockquote>${a.trecho&&html`<small class="tr">Trecho da avaliação original</small>`}
 <figcaption><span class="av" aria-hidden="true" style=${{background:COR[k%COR.length]}}>${ini(a.nome)}</span><span><b>${a.nome}</b><small>Avaliação no Google</small></span></figcaption></figure></li>`)}</ul></div>
 <div class="ctl"><button onClick=${()=>go(-1)} aria-label="Avaliações anteriores">←</button><button onClick=${()=>go(1)} aria-label="Próximas avaliações">→</button>
 <div class="dts">${Array.from({length:max+1},(_,k)=>html`<button key=${k} aria-label=${`Ir para a posição ${k+1} de ${max+1}`} aria-current=${k===x} onClick=${()=>setI(k)}></button>`)}</div>
 </div>
 <div style=${{marginTop:44}}><a class="btn gh" href=${GOOGLE_URL} target="_blank" rel="noopener">Ver todas as avaliações no Google</a></div></div></section>`}
