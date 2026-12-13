import React from 'react';
import {createRoot} from 'react-dom/client';
import {html} from './lib/html.js';
import {App} from './App.js';
import './styles/global.css';

createRoot(document.getElementById('root')).render(html`<${App}/>`);
