import {useState,useEffect,useRef} from 'react';
import {html} from '../lib/html.js';
import {Star} from './ui/Star.js';
import {Rv} from './ui/Reveal.js';
import {useIn,useProg,reduced} from '../hooks/useScroll.js';
import {EMP,IMG,wa} from '../data/empresa.js';
import {SERV,TOP,PTS,ST,TIPOS,FAQ,msgOf} from '../data/conteudo.js';

export function Faq(){const[o,setO]=useState(0);return html`<section class="sec" id="faq"><div class="w"><${Rv}><div class="eb"><${Star}/>Perguntas frequentes</div><h2 class="h2" style=${{marginBottom:48}}>Ficou com dúvida?</h2><//>
 <div class="fq">${FAQ.map(([qq,a],i)=>html`<div key=${i}><button class=${o===i+1?'o':''} aria-expanded=${o===i+1} onClick=${()=>setO(o===i+1?0:i+1)}>${qq}<span class="pm" aria-hidden="true">+</span></button><div class="ans"><div><p>${a}</p></div></div></div>`)}</div></div></section>`}
