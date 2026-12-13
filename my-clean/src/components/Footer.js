import {Cookies} from './Cookies.js';
import {analytics} from '../lib/analytics.js';
import {useState,useEffect,useRef} from 'react';
import {html} from '../lib/html.js';
import {Star} from './ui/Star.js';
import {Rv} from './ui/Reveal.js';
import {useIn,useProg,reduced} from '../hooks/useScroll.js';
import {EMP,IMG,wa} from '../data/empresa.js';
import {SERV,TOP,PTS,ST,TIPOS,FAQ,msgOf} from '../data/conteudo.js';

export function Footer(){return html`<footer id="contato"><div class="w"><div class="fgr"><div><a class="logo" href="#inicio"><${Star}/><span>my clean</span></a><p style=${{maxWidth:360,marginTop:20}}>Limpeza e higienização profissional de estofados, com atendimento em domicílio. Mais limpeza, bem-estar e conforto para você.</p></div>
 <div><h4>Navegação</h4><a href="#servicos">Serviços</a><a href="#resultados">Resultados</a><a href="#sobre">Como funciona</a><a href="#faq">Dúvidas</a><a href="#orcamento">Orçamento</a></div>
 <div><h4>Contato</h4><a onClick=${()=>analytics.whatsapp("rodape")} href=${wa('Olá! Gostaria de um orçamento.')} target="_blank" rel="noopener">WhatsApp ${EMP.telFmt}</a><a onClick=${analytics.instagram} href=${EMP.ig} target="_blank" rel="noopener">Instagram @mycleanlimpezadeestofados</a><p style=${{margin:'12px 0 0'}}>${EMP.reg}.<br/>Atendimento em domicílio.</p></div></div>
 <div class="cp"><span>© My Clean. Versão demonstrativa.</span><${Cookies}/><span>${EMP.resp}</span></div></div></footer>
 <a class="wa" onClick=${()=>analytics.whatsapp("flutuante")} href=${wa('Olá! Gostaria de um orçamento.')} target="_blank" rel="noopener" aria-label="Falar no WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm5.200 14.200c-.2.600-1.300 1.200-1.800 1.200-.5.100-1 .200-3.300-.700-2.800-1.200-4.600-4-4.700-4.200-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 2c.1.200.1.400 0 .5l-.4.600c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.200 1.300 2.500 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.400-.2.600-.1l1.900.9c.3.100.5.200.5.300.1.100.1.600-.1 1.200z"/></svg></a>`}
