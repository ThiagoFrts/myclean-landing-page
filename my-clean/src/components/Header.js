import {useState,useEffect,useRef} from 'react';
import {html} from '../lib/html.js';
import {Star} from './ui/Star.js';
import {Rv} from './ui/Reveal.js';
import {useIn,useProg,reduced} from '../hooks/useScroll.js';
import {EMP,IMG,wa} from '../data/empresa.js';
import {SERV,TOP,PTS,ST,TIPOS,FAQ,msgOf} from '../data/conteudo.js';

export function Header(){const[sc,setSc]=useState(false),[op,setOp]=useState(false);
 const botao=useRef(null);
 useEffect(()=>{
   if(!op)return;
   const fecharFora=e=>{
     if(!e.target.closest('header nav.d, header .bg'))setOp(false);
   };
   const escapar=e=>{
     if(e.key==='Escape'){setOp(false);botao.current?.focus()}
   };
   document.addEventListener('pointerdown',fecharFora);
   document.addEventListener('focusin',fecharFora);
   document.addEventListener('keydown',escapar);
   return ()=>{
     document.removeEventListener('pointerdown',fecharFora);
     document.removeEventListener('focusin',fecharFora);
     document.removeEventListener('keydown',escapar);
   };
 },[op]);
 useEffect(()=>{const f=()=>setSc(scrollY>40);f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
 const L=[['#inicio','Início'],['#servicos','Serviços'],['#resultados','Resultados'],['#sobre','Sobre'],['#contato','Contato']];
 return html`<header class=${sc?'sc':''}><div class="w"><a class="logo" href="#inicio"><${Star} c="" /><span>my clean<small>Limpeza e higienização de estofados</small></span></a>
 <button ref=${botao} class=${'bg'+(op?' op':'')} aria-controls="menu-principal" aria-label=${op?'Fechar menu':'Abrir menu'} aria-expanded=${op} onClick=${()=>setOp(!op)}><i></i><i></i></button>
 <nav id="menu-principal" class=${'d'+(op?' op':'')} aria-label="Principal">${L.map(([h,t])=>html`<a key=${h} href=${h} onClick=${()=>setOp(false)}>${t}</a>`)}<a class="btn" href="#orcamento" onClick=${()=>setOp(false)}>Solicitar orçamento</a></nav></div></header>`}
