import {useState,useEffect,useRef} from 'react';
import {html} from '../lib/html.js';
import {Star} from './ui/Star.js';
import {Rv} from './ui/Reveal.js';
import {useIn,reduced} from '../hooks/useScroll.js';
import {Compare} from './Compare.js';
import {RES,CATEGORIAS} from '../data/resultados.js';

export function Resultados(){
 const[cat,setCat]=useState('Todos'),[all,setAll]=useState(false);
 const todos=cat==='Todos',list=todos?(all?RES:RES.filter(x=>x.destaque)):RES.filter(x=>x.cat===cat);
 const cnt=c=>c==='Todos'?RES.length:RES.filter(x=>x.cat===c).length;
 return html`<section class="sec" id="resultados" style=${{background:'#fff'}}><div class="w"><${Rv}><div class="eb"><${Star}/>Antes e depois</div><h2 class="h2">Resultados que<br/>falam por si.</h2><//>
 <p style=${{maxWidth:520,marginTop:24}}>Fotos reais de atendimentos da My Clean, sem edição. Escolha como comparar: deslizando, lado a lado ou alternando as fotos.</p>
 <div class="gf" role="group" aria-label="Filtrar resultados por categoria">${CATEGORIAS.map(c=>html`<button key=${c} aria-pressed=${cat===c} onClick=${()=>{setCat(c);setAll(false)}}>${c}<sup aria-hidden="true">${cnt(c)}</sup></button>`)}</div>
 <p class="sr" aria-live="polite">Exibindo ${list.length} resultados</p>
 <div class="gal" key=${cat}>${list.map((r,i)=>html`<article class="gi" key=${r.id} style=${{animationDelay:(i%3)*90+'ms'}}><${Compare} resultId=${r.id} a=${r.antes} b=${r.depois} alt=${r.alt} modo=${r.modo}/>
 <div class="gc"><small>${r.cat}${r.destaque?' · Destaque':''}</small><h3>${r.titulo}</h3><p>${r.desc}</p></div></article>`)}</div>
 ${todos&&RES.length>list.length||todos&&all?html`<div class="more"><button class="btn gh" aria-expanded=${all} onClick=${()=>setAll(!all)}>${all?'Mostrar menos':'Ver mais transformações'} <${Star}/></button></div>`:null}
 </div></section>`}
