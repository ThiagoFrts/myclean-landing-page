import {useEffect, useRef, useState} from 'react';
import {html} from '../lib/html.js';
import {choose, observeConsent, preference} from '../lib/analytics.js';

export function Cookies() {
  const [value, setValue] = useState(preference);
  const [editing, edit] = useState(false);
  const button = useRef(null);
  useEffect(() => observeConsent(setValue), []);
  function save(next) {
    choose(next);
    setValue(next);
    if (editing) button.current.focus();
    edit(false);
  }
  return html`<div class="cookies">
    <button ref=${button} type="button" onClick=${()=>edit(true)}>Preferências de cookies</button>
    ${(!value || editing) && html`<aside aria-label="Cookies analíticos">
      <strong>Cookies analíticos</strong>
      <p>Podemos usar o Google Analytics para medir visitas e interações? Sua escolha pode ser alterada no rodapé.</p>
      ${value && html`<p>Preferência atual: ${value === 'yes' ? 'aceitos' : 'recusados'}.</p>`}
      <button type="button" onClick=${()=>save('yes')}>Aceitar</button>
      <button type="button" onClick=${()=>save('no')}>Recusar</button>
    </aside>`}
  </div>`;
}
