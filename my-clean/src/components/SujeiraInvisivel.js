import {analytics} from '../lib/analytics.js';
import {useState} from 'react';
import {html} from '../lib/html.js';
import {Star} from './ui/Star.js';
import antes from '../assets/img/sujeira-antes.png';
import depois from '../assets/img/sujeira-depois.png';
import {TOP} from '../data/conteudo.js';

const pontos = [[29, 30, 1.06], [48, 52, 1.11], [30, 71, 1.07], [77, 42, 1.10]];

function Amostra({indice}) {
    return html`<svg className="amostra" viewBox="0 0 160 160" aria-hidden="true">
        <defs>
            <linearGradient id="fio" x2="0" y2="1">
                <stop stopColor="#78a5e7"/><stop offset=".4" stopColor="#eef7ff"/>
                <stop offset="1" stopColor="#6392d9"/>
            </linearGradient>
            <pattern id="trama" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
                <rect width="40" height="40" fill="#2554a2"/>
                ${[0,90].map(a=>html`<g key=${a} transform=${'rotate('+a+' 20 20)'}>
                    <rect y="2" width="40" height="16" rx="8" fill="url(#fio)"/>
                    <rect y="22" width="40" height="16" rx="8" fill="url(#fio)"/>
                </g>`)}
                <path d="M0 10H20M20 30H40" stroke="#c4ddff" strokeWidth="14"/>
                <path d="M0 8H20M20 28H40" stroke="white" strokeOpacity=".65" strokeWidth="2"/>
            </pattern>
        </defs>
        <rect width="160" height="160" fill="url(#trama)"/>
        ${indice===0 && html`<g transform="rotate(32 80 80)" stroke="#123e8b" strokeWidth="5" strokeLinecap="round" fill="none">
            <path d="M65 67L47 53L46 39M61 78L37 73L29 61M61 88L38 96L34 110M65 98L51 113L55 125
                     M95 67L113 53L114 39M99 78L123 73L131 61M99 88L122 96L126 110M95 98L109 113L105 125"/>
            <circle cx="80" cy="52" r="11" fill="#679eff"/>
            <ellipse cx="80" cy="83" rx="25" ry="33" fill="#ebf5ff"/>
            <path d="M68 74Q80 66 92 74M67 85Q80 77 93 85M71 96Q80 90 89 96" stroke="#679eff" strokeWidth="3"/>
        </g>`}
        ${indice===1 && [[35,70,6],[52,46,4],[61,85,10],[77,60,5],[99,47,9],[108,83,7],[85,108,4],[49,116,5],[117,115,8],[130,62,3],[80,79,3]].map(([x,y,r])=>html`
            <circle key=${x} cx=${x} cy=${y} r=${r} fill="#173f85" stroke="#eef6ff" strokeWidth="2"/>`)}
        ${indice===2 && html`<g fill="#173e87" opacity=".75">
            <path d="M37 69Q26 42 56 48T97 38Q126 35 116 67T127 101Q134 124 96 116T58 128Q31 122 45 101T37 69Z"/>
            <circle cx="24" cy="95" r="6"/><circle cx="128" cy="48" r="5"/><circle cx="87" cy="135" r="4"/>
        </g>`}
        ${indice===3 && html`<g stroke="white" strokeWidth="5" strokeLinejoin="round">
            <path d="M80 34L116 48V78Q116 108 80 128Q44 108 44 78V48Z" fill="#154bb5" fillOpacity=".9"/>
            <path d="M62 80L75 93L99 66" fill="none" strokeLinecap="round"/>
        </g>`}
    </svg>`;
}

export function Scrolly() {
    const [ativo, selecionar] = useState(0);
    const [resultado, mostrarResultado] = useState(false);
    const [x,y,zoom] = pontos[ativo];
    const [titulo,texto] = TOP[ativo];

    return html`<section className="dark" id="sujeira" aria-labelledby="sujeira-titulo">
        <div className="w">
            <div className="eb"><${Star}/>Sujeira invisível</div>
            <h2 className="h2" id="sujeira-titulo">Parece limpo.<br/>Mas será que está?</h2>
            <p id="sujeira-instrucao">${resultado ? 'Veja como ficou o sofá após a higienização.' : 'Selecione um ponto no sofá para explorar o tecido.'}</p>
            <div className="explorar">
              <div>
                <div className="sofa" id="sujeira-fotos" role="group" aria-labelledby="sujeira-instrucao">
                    <div className="tecido" style=${{'--zoom':zoom,transformOrigin:x+'% '+y+'%'}}>
                        <img src=${antes} width="1548" height="1016" loading="lazy" aria-hidden=${resultado} alt="Sofá bege antes da limpeza, com marcas nos assentos e no encosto"/>
                        ${!resultado && pontos.map(([left,top],i)=>html`
                            <button key=${i} type="button" style=${{left:left+'%',top:top+'%'}}
                                aria-label=${'0'+(i+1)+' — '+TOP[i][0]} aria-pressed=${ativo===i}
                                aria-controls="sujeira-detalhe" onFocus=${()=>selecionar(i)} onClick=${()=>{selecionar(i);analytics.hotspot(i+1)}}>
                                <span>0${i+1}</span>
                            </button>`)}
                    </div>
                    <img className="depois" src=${depois} loading="lazy" aria-hidden=${!resultado} alt="O mesmo sofá bege após a limpeza, com o tecido mais uniforme"/>
                </div>
                <div className="comparar">
                    <strong>${resultado ? 'Depois' : 'Antes'}</strong>
                    <button type="button" className="btn wh" aria-controls="sujeira-fotos sujeira-detalhe"
                        onClick=${()=>{if(!resultado)analytics.result();mostrarResultado(!resultado)}}>${resultado ? 'Voltar ao antes' : 'Ver resultado'}</button>
                </div>
              </div>
                <div className="detalhe" id="sujeira-detalhe" aria-live="polite" aria-atomic="true">
                  ${resultado ? html`
                    <div className="assunto">
                        <h3>O resultado da higienização</h3>
                        <p>O sofá ganhou uma aparência mais uniforme e uma sensação de limpeza e cuidado.</p>
                        <strong>A higienização ajuda a</strong>
                        <ul>
                            <li>Remover sujeiras visíveis</li>
                            <li>Reduzir a poeira e os resíduos acumulados</li>
                            <li>Renovar a aparência do estofado</li>
                            <li>Conservar o tecido</li>
                        </ul>
                    </div>` : html`<div>
                    <div className="lupa"><${Amostra} indice=${ativo} key=${ativo}/><span aria-hidden="true">0${ativo+1} / 04</span></div>
                    <div className="assunto" key=${titulo}><h3>${titulo}</h3><p>${texto}</p></div>
                  </div>`}
                </div>
            </div>
            <div className="fin"><strong>O verdadeiro cuidado vai além das aparências.</strong>
                <a className="btn wh" href="#orcamento">Solicitar orçamento <${Star}/></a>
            </div>
        </div>
    </section>`;
}
