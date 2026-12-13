import {useState,useEffect,useRef} from 'react';
import {html} from '../../lib/html.js';
import {useIn} from '../../hooks/useScroll.js';

export const Rv=({children,d=0,cls=''})=>{const[r,v]=useIn();return html`<div ref=${r} class=${'rv '+cls+(v?' in':'')} style=${{transitionDelay:d+'ms'}}>${children}</div>`};
