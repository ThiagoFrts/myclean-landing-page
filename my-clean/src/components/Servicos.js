import {analytics} from '../lib/analytics.js';
import {useState,useEffect,useRef} from 'react';
import {html} from '../lib/html.js';
import {Star} from './ui/Star.js';
import {Rv} from './ui/Reveal.js';
import {useIn,useProg,reduced} from '../hooks/useScroll.js';
import {EMP,IMG,wa} from '../data/empresa.js';
import {SERV,TOP,PTS,ST,TIPOS,FAQ,msgOf} from '../data/conteudo.js';

export function Servicos(){return html`<section class="sec" id="servicos"><div class="w"><div class="bh"><${Rv}><div class="eb"><${Star}/>Serviços</div><h2 class="h2">Cuidado em<br/>cada detalhe.</h2><//><${Rv} d=${150}><p>Cinco tipos de estofados atendidos na sua casa. Toque em um deles para pedir um orçamento específico.</p><//></div>
 <div class="bento">${SERV.map((s,i)=>html`<a class="sv" key=${s.n} onClick=${()=>analytics.service(s.n)} href=${wa(`Olá! Gostaria de um orçamento para higienização de ${s.n.toLowerCase()}.`)} target="_blank" rel="noopener">
 ${s.img?html`<img src=${s.img} alt=${s.alt} loading="lazy"/>`:html`<div class="fb"></div>`}${!s.img&&html`<span class="soon">foto em breve</span>`}
 <div class="t"><h3>${s.n}</h3><p>${s.d}</p><span class="go">Pedir orçamento →</span></div></a>`)}</div></div></section>`}
