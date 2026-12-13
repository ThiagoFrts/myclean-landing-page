import {analytics} from '../lib/analytics.js';
import {useState,useEffect,useRef} from 'react';
import {html} from '../lib/html.js';
import {Star} from './ui/Star.js';
import {Rv} from './ui/Reveal.js';
import {useIn,useProg,reduced} from '../hooks/useScroll.js';
import {EMP,IMG,wa} from '../data/empresa.js';
import {SERV,TOP,PTS,ST,TIPOS,FAQ,msgOf} from '../data/conteudo.js';

export function Orcamento(){const[q,setQ]=useState({}),[loc,setLoc]=useState(''),[obs,setObs]=useState(''),[er,setEr]=useState('');
 const sel=Object.keys(q).filter(k=>q[k]>0);
 const tog=k=>setQ(o=>{const c={...o};if(c[k])delete c[k];else c[k]=1;return c});
 const chg=(k,d)=>setQ(o=>({...o,[k]:Math.max(1,(o[k]||1)+d)}));
 const send=e=>{e.preventDefault();if(!sel.length)return setEr('Selecione ao menos um tipo de estofado.');if(!loc.trim())return setEr('Informe sua cidade ou bairro.');setEr('');
  let m=`Olá, My Clean! Gostaria de um orçamento.\n\n*Estofados:*\n`+sel.map(k=>`• ${k}: ${q[k]}`).join('\n')+`\n\n*Cidade/Bairro:* ${loc.trim()}`;
  if(obs.trim())m+=`\n*Observações:* ${obs.trim()}`;if(sel.length>=2)m+=`\n\nVi a promoção de 10% para 2 ou mais estofados diferentes no mesmo dia e gostaria de saber se posso aproveitar.`;
  analytics.quote(sel);
  open(wa(m),'_blank','noopener')};
 return html`<section class="sec" id="orcamento" style=${{background:'#fff'}}><div class="w fg"><${Rv}><div class="eb"><${Star}/>Orçamento</div><h2 class="h2" style=${{fontSize:'clamp(32px,4.6vw,64px)'}}>Conte o que precisa. A gente responde no WhatsApp.</h2><p style=${{marginTop:24}}>Sem valores automáticos: o orçamento é confirmado diretamente com a equipe.</p><//>
 <form onSubmit=${send} noValidate><fieldset style=${{border:0,padding:0,margin:0}}><legend class="dsp" style=${{fontWeight:700,marginBottom:14,color:'var(--n)'}}>Quais estofados?</legend>
 ${TIPOS.map(k=>html`<div class=${'it'+(q[k]?' on':'')} key=${k}><label><input type="checkbox" checked=${!!q[k]} onChange=${()=>{if(!q[k])analytics.select(k);tog(k)}}/>${k}</label>${q[k]&&html`<div class="qt"><button type="button" onClick=${()=>chg(k,-1)} aria-label=${'Diminuir '+k}>−</button><b aria-live="polite">${q[k]}</b><button type="button" onClick=${()=>chg(k,1)} aria-label=${'Aumentar '+k}>+</button></div>`}</div>`)}</fieldset>
 ${sel.length>=2&&html`<div class="hint" role="status"><${Star}/>Com 2 ou mais tipos diferentes no mesmo dia, você pode ter 10% de desconto (sujeito a confirmação).</div>`}
 <input class="fld" placeholder="Cidade ou bairro" value=${loc} onInput=${e=>setLoc(e.target.value)} aria-label="Cidade ou bairro"/>
 <textarea class="fld" rows="3" placeholder="Observações (opcional)" value=${obs} onInput=${e=>setObs(e.target.value)} aria-label="Observações"></textarea>
 ${er&&html`<p class="err" role="alert">${er}</p>`}
 <button class="btn" type="submit">Solicitar orçamento pelo WhatsApp <${Star}/></button></form></div></section>`}
