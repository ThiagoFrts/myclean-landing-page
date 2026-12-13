import {analytics} from '../lib/analytics.js';
import {useState,useEffect,useRef} from 'react';
import {html} from '../lib/html.js';
import {Star} from './ui/Star.js';
import {Rv} from './ui/Reveal.js';
import {useIn,useProg,reduced} from '../hooks/useScroll.js';
import {EMP,IMG,wa} from '../data/empresa.js';
import {SERV,TOP,PTS,ST,TIPOS,FAQ,msgOf} from '../data/conteudo.js';

export function Promo(){return html`<section class="sec promo"><svg class="bgs" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0z"/></svg><div class="w in"><${Rv}><div class="eb" style=${{color:'#fff'}}><${Star}/>Promoção especial</div><h2>Renove mais.<br/>Pague menos.</h2><p>10% de desconto na higienização de dois ou mais estofados diferentes no mesmo dia.</p><a class="btn wh" onClick=${analytics.promotion} href=${wa(msgOf())} target="_blank" rel="noopener">Quero aproveitar a oferta</a><//><${Rv} d=${200}><div class="big" aria-hidden="true">10%</div><//></div></section>`}
