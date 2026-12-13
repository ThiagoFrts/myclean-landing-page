import {useState,useEffect,useRef} from 'react';
import {html} from '../lib/html.js';
import {Star} from './ui/Star.js';
import {Rv} from './ui/Reveal.js';
import {useIn,useProg,reduced} from '../hooks/useScroll.js';
import {EMP,IMG,wa} from '../data/empresa.js';
import {SERV,TOP,PTS,ST,TIPOS,FAQ,msgOf} from '../data/conteudo.js';

export function Passos(){const r=useRef(null),p=useProg(r,'view');
 return html`<section class="sec" id="sobre"><div class="w stp"><div class="stky"><${Rv}><div class="eb"><${Star}/>Como funciona</div><h2 class="h2" style=${{fontSize:'clamp(32px,4.6vw,64px)'}}>Simples para você. Cuidadoso em cada etapa.</h2><p style=${{marginTop:24}}>Empresa familiar conduzida por ${EMP.resp}, levando higiene e cuidado até você.</p><//></div>
 <div class="tl" ref=${r}><div class="fl" style=${{'--h':Math.min(100,p*115)+'%'}}></div>${ST.map(([t,d],i)=>html`<div class=${'stx'+(p*115>=i*30+4?' on':'')} key=${t}><span class="dot"><${Star}/></span><small>ETAPA 0${i+1}</small><h3>${t}</h3><p>${d}</p></div>`)}</div></div></section>`}
