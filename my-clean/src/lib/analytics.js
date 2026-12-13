const id = 'G-EDDYMFTSSB';
const key = 'myclean.analytics.v1';
const host = location.hostname;
const production = import.meta.env.PROD && location.protocol === 'https:' &&
  host.includes('.') && !/(^|\.)(localhost|local|test|internal)$|^\d+\.\d+\.\d+\.\d+$|--.*\.netlify\.app$/i.test(host);

export function preference() {
  try {
    const value = localStorage.getItem(key);
    return ['yes', 'no'].includes(value) ? value : null;
  } catch { return null; }
}

let frame;
let pending = [];
let send;

// Keep automatic link/form listeners in a separate, empty document.
// Only explicit events from the landing page cross this boundary.
function start() {
  if (!production || frame) return;
  const container = document.createElement('iframe');
  frame = container;
  container.hidden = true;
  container.title = 'Google Analytics';
  container.referrerPolicy = 'no-referrer';
  container.src = import.meta.env.BASE_URL + 'analytics.html';
  container.onload = () => {
    if (container !== frame) return;
    const {gtag, document: doc} = container.contentWindow;
    if (!gtag) return;
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', id, {
      cookie_domain: 'none', cookie_path: '/',
      page_location: location.origin + import.meta.env.BASE_URL,
      page_referrer: '', page_title: 'My Clean',
      allow_google_signals: false, allow_ad_personalization_signals: false
    });
    send = (name, params) => gtag('event', name, params);
    for (const args of pending) send(...args);
    pending = [];
    const script = doc.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    doc.head.append(script);
  };
  document.body.append(container);
}

function stop() {
  send = null;
  pending = [];
  frame?.remove();
  frame = null;
  if (production) {
    for (const name of ['_ga', '_ga_' + id.slice(2)]) {
      document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax';
    }
  }
}

export function choose(value) {
  try { localStorage.setItem(key, value); } catch { /* Session only */ }
  if (value === 'yes') start();
  else stop();
}

export function observeConsent(update) {
  function sync() {
    const value = preference();
    update(value);
    if (value === 'yes') start();
    else if (frame || value === 'no') stop();
  }
  function onStorage(e) {
    if (e.key === key || e.key === null) sync();
  }
  sync();
  window.addEventListener('storage', onStorage);
  window.addEventListener('pageshow', sync);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('pageshow', sync);
  };
}

function event(name, section, details = {}) {
  if (!frame) return;
  const params = {section, ...details};
  if (send) send(name, params);
  else if (pending.length < 50) pending.push([name, params]);
}

// Arguments are catalog labels/IDs or constants, never DOM events or URLs.
export const analytics = {
  whatsapp: section => event('whatsapp_click', section),
  instagram: () => event('instagram_click', 'rodape'),
  service(service) {
    event('service_select', 'servicos', {service});
    event('whatsapp_click', 'servicos', {service});
  },
  select: service => event('service_select', 'orcamento', {service}),
  quote(services) {
    const details = {service: services.join(', ').slice(0, 100)};
    event('quote_request', 'orcamento', details);
    event('whatsapp_click', 'orcamento', details);
  },
  promotion() {
    event('promotion_click', 'promocao');
    event('whatsapp_click', 'promocao');
  },
  compare: (result_id, interaction) =>
    event('before_after_interaction', 'resultados', {result_id, interaction}),
  hotspot: hotspot_id => event('hotspot_click', 'sujeira_invisivel', {hotspot_id}),
  result: () => event('cleaning_result_view', 'sujeira_invisivel', {result_id: 'sofa_bege'})
};
