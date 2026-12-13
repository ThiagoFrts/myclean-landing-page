import { useState, useEffect, useRef } from 'react';
import { html } from '../lib/html.js';
import { Star } from './ui/Star.js';
import { Rv } from './ui/Reveal.js';
import { useIn, useProg, reduced } from '../hooks/useScroll.js';
import { EMP, IMG, wa } from '../data/empresa.js';
import { SERV, TOP, PTS, ST, TIPOS, FAQ, msgOf } from '../data/conteudo.js';

export function Hero() {
    return html`<section class="hero" id="inicio"><div class="w hg"><div>
 <div class="eb"><${Star}/>Higienização de estofados em domicílio</div>
 <h1><span class="ln"><span>Mais que limpeza.</span></span><span class="ln"><span>Uma sensação de novo.</span></span></h1>
 <p class="l">Transformamos seus estofados com cuidado profissional, proporcionando mais limpeza, conforto e bem-estar sem você precisar sair de casa.</p>
 <div class="cta"><a class="btn" href="#orcamento">Solicitar orçamento <${Star}/></a><a class="btn gh" href="#resultados">Conhecer nossos resultados</a></div>
 <div class="reg"><${Star}/>Atendimento em ${EMP.reg}.</div></div>
 <div style=${{ position: 'relative' }}><svg class="hst" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0z"/></svg><svg class="hst s2" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0z"/></svg>
 <div class="ph"><img src=${IMG.retratilDepois} alt="Sofá marrom retrátil após a higienização pela My Clean"/></div>
 <div class="tag"><b>Resultado real.</b> Sofá higienizado pela My Clean.</div></div></div></section>
 <div class="band"><div class="w">${['Limpeza profunda', 'Conforto renovado', 'Atendimento em domicílio', 'Cuidado profissional'].map(t => html`<div><${Star}/>${t}</div>`)}</div></div>`
}
