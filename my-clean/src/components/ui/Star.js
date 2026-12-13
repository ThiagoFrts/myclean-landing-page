import {useState,useEffect,useRef} from 'react';
import {html} from '../../lib/html.js';

export const Star=({c})=>html`<svg class=${'st '+(c||'')} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0z"/></svg>`;
