import React from 'react';
import {html} from './lib/html.js';
import {Header} from './components/Header.js';
import {Hero} from './components/Hero.js';
import {Servicos} from './components/Servicos.js';
import {Resultados} from './components/Resultados.js';
import {Scrolly} from './components/SujeiraInvisivel.js';
import {Passos} from './components/ComoFunciona.js';
import {Avaliacoes} from './components/Avaliacoes.js';
import {Promo} from './components/Promocao.js';
import {Orcamento} from './components/Orcamento.js';
import {Faq} from './components/Faq.js';
import {Footer} from './components/Footer.js';

export function App(){return html`<${React.Fragment}><${Header}/><main><${Hero}/><${Servicos}/><${Resultados}/><${Scrolly}/><${Passos}/><${Avaliacoes}/><${Promo}/><${Orcamento}/><${Faq}/></main><${Footer}/><//>`}
