/* Prusa XL Card – the Prusa XL (or another PrusaLink printer) as a drawing with tool changer, growing print, progress and job buttons.
   Optional: Spoolman spools on the tool heads (tap a head to load a spool, subtract usage, set the price) and a print log.
   All Home Assistant languages, follows the Home Assistant language.  MIT License – see LICENSE */
const PXC_VERSION = '1.2.2';
const PXC_I18N = {
  en: {
    loc: 'en-GB', prefix: 'Please set prefix (the entity ID of your printer without "sensor.", e.g. prusa_xl)',
    st: { off: 'off', idle: 'ready', ready: 'ready', busy: 'busy', printing: 'printing', paused: 'paused', finished: 'finished', stopped: 'stopped', error: 'error', attention: 'needs you' },
    offPic: 'switched off', offText: 'The printer is off or not on the network. Job and progress appear here as soon as it is switched on.',
    eta: (day, time, left) => `done ${day ? day + ' ' : ''}at ${time}${left ? ' · ' + left + ' left' : ''}`, pause: '⏸ Pause', resume: '▶ Resume', cancel: '⏹ Cancel', confirmCancel: 'Really cancel the running print?',
    log: 'Print log', running: (t, d) => `This job has been running since ${t} · ${d}`, ok: 'done', bad: 'cancelled', time: 'print time', avg: 'on average', longest: (n, name, d) => `Longest of the last ${n}: ${name} with ${d}`, empty: 'Nothing logged yet. Count, duration and the last five jobs appear here after the next print.',
    filFor: (t) => `Filament for T${t}`, empty_head: 'nothing loaded', subtract: 'Subtract usage', remaining: 'Remaining', price: 'Spool price', pricePh: 'e.g. 19.99', save: 'Save', other: 'Load another spool', clear: 'Clear head', details: 'Details', close: 'Cancel',
    errPrice: 'Please enter a valid price, e.g. 19.99.', errUse: 'Please enter the used weight in grams.', errRem: 'Please enter a remaining weight of 0 g or more.', errBig: (n) => `The used weight is larger than what is left (${n} g).`, saving: (n) => `Saving ${n} …`, saveFail: 'Saving failed: ', back: (n, box) => `${n} back to ${box} …`, clearing: (n) => `Clearing ${n} …`, loading: (t, n) => `Loading T${t} with ${n} …`, savingShort: 'Saving …',
    speed: 'speed', cost: 'cost ≈', perKg: 'per kg', worth: 'remaining worth ≈', noPrice: 'no price, no cost estimate', remNow: 'Remaining now: ', remAfter: 'Remaining after: ', before: 'currently ',
    filament: 'Filament', material: 'Material', used: 'Used amount', onePrice: 'Price', planned: 'planned', runs: 'printing', also: 'Also subtract in Spoolman', showAll: 'Show all {0} prints', showLess: 'Show less',
  },
  de: {
    loc: 'de-DE', prefix: 'Bitte prefix angeben (Entitäts-ID des Druckers ohne "sensor.", z. B. prusa_xl)',
    st: { off: 'ausgeschaltet', idle: 'bereit', ready: 'bereit', busy: 'beschäftigt', printing: 'druckt', paused: 'pausiert', finished: 'fertig', stopped: 'abgebrochen', error: 'Fehler', attention: 'braucht dich' },
    offPic: 'ausgeschaltet', offText: 'Der Drucker ist aus oder nicht im Netz. Sobald er eingeschaltet wird, erscheinen hier Auftrag und Fortschritt.',
    eta: (day, time, left) => `fertig ${day ? day + ' ' : ''}um ${time} Uhr${left ? ' · noch ' + left : ''}`, pause: '⏸ Pause', resume: '▶ Fortsetzen', cancel: '⏹ Abbrechen', confirmCancel: 'Den laufenden Druck wirklich abbrechen?',
    log: 'Druckbuch', running: (t, d) => `Dieser Auftrag läuft seit ${t} Uhr · ${d}`, ok: 'fertig', bad: 'abgebrochen', time: 'Druckzeit', avg: 'im Schnitt', longest: (n, name, d) => `Längster der letzten ${n}: ${name} mit ${d}`, empty: 'Noch nichts mitgeschrieben. Ab dem nächsten Druck stehen hier Anzahl, Dauer und die letzten fünf Aufträge.',
    filFor: (t) => `Filament für T${t}`, empty_head: 'nichts eingelegt', subtract: 'Verbrauch abziehen', remaining: 'Restmenge', price: 'Preis der Spule', pricePh: 'z. B. 19,99', save: 'Speichern', other: 'Andere Spule einlegen', clear: 'Kopf leeren', details: 'Details', close: 'Abbrechen',
    errPrice: 'Bitte einen gültigen Preis eingeben, z. B. 19,99.', errUse: 'Bitte den Verbrauch in Gramm eingeben.', errRem: 'Bitte eine Restmenge ab 0 g eingeben.', errBig: (n) => `Der Verbrauch ist größer als die Restmenge (${n} g).`, saving: (n) => `Speichere Menge von ${n} …`, saveFail: 'Speichern fehlgeschlagen: ', back: (n, box) => `${n} zurück in ${box} …`, clearing: (n) => `Nehme ${n} vom Druckkopf …`, loading: (t, n) => `Belege T${t} mit ${n} …`, savingShort: 'Speichere …',
    speed: 'Tempo', cost: 'Kosten ≈', perKg: 'pro kg', worth: 'Restwert ≈', noPrice: 'ohne Preis keine Kostenschätzung', remNow: 'Rest jetzt: ', remAfter: 'Rest danach: ', before: 'bisher ',
    filament: 'Filament', material: 'Material', used: 'Verbrauch', onePrice: 'Preis', planned: 'geplant', runs: 'läuft', also: 'Gleich in Spoolman abziehen', showAll: 'Alle {0} Drucke anzeigen', showLess: 'Weniger anzeigen',
  },
};
// English and German are built in. All other languages of Home Assistant are in prusa-xl-card-lang.js (made from translations/*.json) and are loaded when needed.
const PXC_ALIAS = { 'es-419': 'es', gsw: 'de', nn: 'nb', no: 'nb' };
const PXC_CODES = ['af', 'ar', 'bg', 'bn', 'bs', 'ca', 'cs', 'cy', 'da', 'el', 'eo', 'es', 'et', 'eu', 'fa', 'fi', 'fr', 'fy', 'ga', 'gl', 'he', 'hi', 'hr', 'hu', 'hy', 'id', 'is', 'it', 'ja', 'ka', 'ko', 'lb', 'lt', 'lv', 'mk', 'ml', 'ms', 'nb', 'nl', 'pl', 'pt', 'pt-BR', 'ro', 'ru', 'sk', 'sl', 'sq', 'sr', 'sr-Latn', 'sv', 'ta', 'te', 'th', 'tr', 'uk', 'ur', 'vi', 'zh-Hans', 'zh-Hant'];
const PXC_CARDS = new Set(), PXC_WAIT = {};
const PXC_LOAD = (l) => {
  if (PXC_WAIT[l]) return;
  PXC_WAIT[l] = import(new URL('./prusa-xl-card-lang.js?v=' + PXC_VERSION, import.meta.url)).then((m) => {
    const x = m.load(l); if (!x) return;
    PXC_FORM[l] = x.PXC_FORM; PXC_I18N[l] = x.PXC_I18N;
    PXC_CARDS.forEach((ref) => { const c = ref.deref(); if (!c) { PXC_CARDS.delete(ref); return; } const h = c._hass || c._h; if (h) { c._sig = null; c.hass = h; } });
  }).catch((e) => console.warn('prusa-xl-card: language file not loaded, texts stay in English', e));
};
const PXC_LANG = (h) => {
  const w = String((h && ((h.locale && h.locale.language) || h.language)) || 'en'), l = PXC_ALIAS[w] || (PXC_CODES.includes(w) ? w : w.split('-')[0]);
  if (PXC_I18N[l]) return l;
  if (PXC_CODES.includes(l)) PXC_LOAD(l);
  return 'en';
};
// Labels of the visual editor follow the language of the Home Assistant user.
const PXC_UI = (o) => { const el = document.querySelector('home-assistant'); return o[PXC_LANG(el && el.hass)]; };
const PXC_FORM = {
  en: { prefix: 'Printer', prefix_: 'Entity ID of the status sensor without "sensor.", e.g. prusa_xl', title: 'Title', view: 'View', full: 'Printer', log: 'Print log only', tools: 'Tool heads', spoolman: 'Show Spoolman spools', spool_location: 'Spoolman location of the printer', storage_location: 'Storage location', storage_location_: 'Where a spool goes when it is taken off a head', low: 'Running low below', show_log: 'Show the print log', advanced: 'Advanced', thumbnails: 'Folder with thumbnails', currency: 'Currency', wait_ms: 'Pause when changing a spool', entities: 'Choose entities yourself', progress: 'Progress', file: 'File name', done: 'Print finish', start: 'Print start', speed: 'Print speed', material: 'Material', pause: 'Pause', resume: 'Resume', cancel: 'Cancel', camera: 'Preview', n_ok: 'Prints done', n_bad: 'Prints cancelled', mins: 'Print minutes', book: 'Print log as a to-do list', log_max: 'Rows in the print log', prices: 'Show cost and price per print', lock_days: 'Days in which the used amount can be changed (0 = always)' },
  de: { prefix: 'Drucker', prefix_: 'Entitäts-ID des Statussensors ohne „sensor.“, z. B. prusa_xl', title: 'Titel', view: 'Ansicht', full: 'Drucker', log: 'Nur Druckprotokoll', tools: 'Druckköpfe', spoolman: 'Spoolman-Spulen anzeigen', spool_location: 'Spoolman-Lagerort des Druckers', storage_location: 'Lagerort für abgenommene Spulen', storage_location_: 'Dorthin kommt eine Spule, wenn sie vom Druckkopf genommen wird', low: 'Fast leer unter', show_log: 'Druckprotokoll anzeigen', advanced: 'Erweitert', thumbnails: 'Ordner mit Vorschaubildern', currency: 'Währung', wait_ms: 'Pause beim Spulenwechsel', entities: 'Entitäten selbst wählen', progress: 'Fortschritt', file: 'Dateiname', done: 'Druck fertig', start: 'Druckstart', speed: 'Druckgeschwindigkeit', material: 'Material', pause: 'Pausieren', resume: 'Fortsetzen', cancel: 'Abbrechen', camera: 'Vorschau', n_ok: 'Fertige Drucke', n_bad: 'Abgebrochene Drucke', mins: 'Druckminuten', book: 'Druckbuch als To-do-Liste', log_max: 'Zeilen im Druckbuch', prices: 'Kosten und Preis je Druck zeigen', lock_days: 'Verbrauch änderbar bis (Tage nach dem Druck, 0 = immer)' },
};
const PXC_ENT = { progress: 'sensor', file: 'sensor', done: 'sensor', start: 'sensor', speed: 'sensor', material: 'sensor', pause: 'button', resume: 'button', cancel: 'button', camera: 'camera', n_ok: 'counter', n_bad: 'counter', mins: 'input_number', log: 'input_text', book: 'todo' };
const pxcIs = (h, id) => { const s = h && h.states && h.states[id], e = h && h.entities && h.entities[id], o = (s && s.attributes && s.attributes.options) || []; return !!s && /^sensor\.[a-z0-9_]+$/.test(id) && Array.isArray(o) && o.includes('printing') && (!e || !e.platform || e.platform === 'prusalink'); };
// Numbers and times follow the user's Home Assistant profile (number format, 12/24 hours).
let PXC_F = { n: 'en', t: {} }, PXC_L = null;
const PXC_SYNC = (h) => {
  const l = (h && h.locale) || null; if (!l || l === PXC_L) return; PXC_L = l;
  const num = { comma_decimal: 'en-US', decimal_comma: 'de', space_comma: 'fr', quote_decimal: 'de-CH', system: undefined }, f = l.number_format in num ? num[l.number_format] : l.language || 'en';
  let n = f; try { new Intl.NumberFormat(f); } catch (e) { n = 'en'; }
  PXC_F = { n, t: l.time_format === '12' ? { hour: 'numeric', hour12: true } : l.time_format === '24' ? { hourCycle: 'h23' } : {} };
};
// Accessibility: keyboard operation, names for screen readers, visible focus, no motion when the system asks for it.
const PXC_A11Y = (card, o) => {
  if (!card._i18n) { card._i18n = true; PXC_CARDS.add(new WeakRef(card)); }
  const root = card.shadowRoot; if (!root || root._a11y) return; root._a11y = true;
  try { const s = new CSSStyleSheet(); s.replaceSync('@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}svg{direction:ltr}:is(button,a,input,select,[tabindex]):focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:-2px}'); root.adoptedStyleSheets = [...root.adoptedStyleSheets, s]; } catch (e) { /* old browser */ }
  const all = (q) => (q ? [...root.querySelectorAll(q)] : []), set = (e, k, v) => { if (v && !e.hasAttribute(k)) e.setAttribute(k, v); }, txt = (e) => (e ? e.textContent.replace(/\s+/g, ' ').trim() : '');
  const foc = () => all('button,a[href],input,select,[tabindex="0"]');
  // Name of a field or group: the label in front of it; for a switch the chosen side.
  const before = (e) => { for (let n = e; n && n !== root; n = n.parentNode) for (let p = n.previousElementSibling; p; p = p.previousElementSibling) if (p.matches(o.label)) return txt(p.querySelector('.on') || p); return ''; };
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  let last = null;
  // Right-to-left languages: a number and its unit stay together and in their order.
  const ltr = () => {
    if (getComputedStyle(card).direction !== 'rtl') return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), l = []; while (w.nextNode()) l.push(w.currentNode);
    const unit = '(?:°[CF]?|%|mph|km\\/h|m\\/s|kn|Bft|mm|cm|in|hPa|mbar|inHg|mmHg|kPa|psi|kg|g|AM|PM|min|h|s)(?:\\/h)?(?![A-Za-z])(?:\\s?\\/\\s?3\\s?h)?', num = '\\d(?:[\\d.,:/–]*\\d)?'; const re = new RegExp(`(?<![\\w.,])(?:[-+−]?${num}\\s?${unit}|[-+−]${num})|°[CF]`, 'g');
    l.forEach((n) => { if (/[\d°]/.test(n.data) && !n.data.includes('\u2066') && !n.parentNode.closest('style,svg,option')) n.data = n.data.replace(re, '\u2066$&\u2069'); });
  };
  const run = () => {
    ltr();
    all(o.keys).forEach((e) => { if (!e.matches('button,a')) { set(e, 'tabindex', '0'); set(e, 'role', 'button'); } });
    all(o.toggles).forEach((e) => set(e, 'aria-pressed', String(e.classList.contains('on'))));
    all(o.hide).forEach((e) => set(e, 'aria-hidden', 'true'));
    all(o.alert).forEach((e) => set(e, 'role', 'alert'));
    if (o.label) { all('input:not([type=checkbox]),select').forEach((e) => set(e, 'aria-label', before(e))); all(o.groups).forEach((e) => { set(e, 'role', 'group'); set(e, 'aria-label', before(e)); }); }
    all('svg').forEach((e) => { const n = o.svg ? o.svg(e, txt, card) : ''; if (n) { set(e, 'role', 'img'); set(e, 'aria-label', n); } else if (!e.hasAttribute('role')) set(e, 'aria-hidden', 'true'); });
    if (o.more) o.more(root, set, card);
    if (calm) all('animate,animateTransform,animateMotion').forEach((e) => e.remove());
    // The card is redrawn on updates: give the focus back to the same control.
    if (last && !last.el.isConnected && !root.activeElement) { const n = foc()[last.i]; if (n && n.tagName === last.el.tagName) setTimeout(() => { if (n.isConnected && !root.activeElement) n.focus({ preventScroll: true }); }); else last = null; }
  };
  root.addEventListener('focusin', (e) => { last = { el: e.target, i: foc().indexOf(e.target) }; });
  root.addEventListener('focusout', (e) => { const el = e.target; setTimeout(() => { if (last && last.el === el && el.isConnected) last = null; }); });
  root.addEventListener('keydown', (e) => { const t = e.target; if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && o.keys && t.matches(o.keys) && !t.matches('button,a')) { e.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true })); } });
  new MutationObserver(run).observe(root, { childList: true });  new MutationObserver(ltr).observe(root, { childList: true, subtree: true }); run();
};
class PrusaXlCard extends HTMLElement {
  setConfig(c) { if (!c || !c.prefix) throw new Error(PXC_I18N.en.prefix); this._c = c; this._sig = null; this._bk = undefined; if (!this.shadowRoot) this.attachShadow({ mode: 'open' }); PXC_A11Y(this, { keys: '.sp[data-t]', toggles: '.pm, .pki', label: '.pws, .pwl, .pkh', groups: '.pws, .pkl', alert: '.pke' }); }
  static getStubConfig(h) { const s = Object.keys((h && h.states) || {}).find((i) => /^sensor\.[a-z0-9_]+$/.test(i) && h.states[i].attributes && Array.isArray(h.states[i].attributes.options) && h.states[i].attributes.options.includes('printing')); return { prefix: s ? s.slice(7) : 'prusa_xl' }; }
  static getConfigForm() {
    const T = PXC_UI(PXC_FORM);
    return {
      schema: [
        { name: 'prefix', required: true, selector: { text: {} } },
        { name: 'title', selector: { text: {} } },
        { name: 'view', selector: { select: { mode: 'dropdown', options: [{ value: 'log', label: T.log }] } } },
        { name: '', type: 'grid', schema: [{ name: 'tools', selector: { number: { mode: 'box', min: 1, max: 5 } } }, { name: 'low', selector: { number: { mode: 'box', min: 0, max: 5000, unit_of_measurement: 'g' } } }] },
        { name: 'show_log', default: true, selector: { boolean: {} } },
        { name: 'log_max', selector: { number: { mode: 'box', min: 1, max: 500 } } },
        { name: 'prices', selector: { boolean: {} } },
        { name: 'lock_days', selector: { number: { mode: 'box', min: 0, max: 3650 } } },
        { name: 'spoolman', default: true, selector: { boolean: {} } },
        { name: 'spool_location', selector: { text: {} } },
        { name: 'storage_location', selector: { text: {} } },
        { name: 'advanced', type: 'expandable', flatten: true, title: T.advanced, schema: [{ name: 'thumbnails', selector: { text: {} } }, { name: 'currency', selector: { text: {} } }, { name: 'wait_ms', selector: { number: { mode: 'box', min: 0, max: 20000, unit_of_measurement: 'ms' } } }] },
        { name: 'entities', type: 'expandable', title: T.entities, schema: Object.keys(PXC_ENT).map((name) => ({ name, selector: { entity: { filter: { domain: PXC_ENT[name] } } } })) },
      ],
      computeLabel: (s) => T[s.name], computeHelper: (s) => T[s.name + '_'],
      // thumbnails: false (hide) can only be written in YAML
      assertConfig: (c) => { if (c.thumbnails === false) throw new Error('thumbnails: false'); },
    };
  }
  _t() { return PXC_I18N[PXC_LANG(this._hass)]; }
  _n() { const n = Number(this._c.tools); return n >= 1 && n <= 5 ? Math.round(n) : 5; }
  _money(v) { try { return v.toLocaleString(PXC_F.n, { style: 'currency', currency: this._c.currency || 'EUR' }); } catch (x) { return (Math.round(v * 100) / 100) + ' ' + (this._c.currency || 'EUR'); } }
  _fmtIn(v) { return this._t().loc === 'de-DE' ? String(v).replace('.', ',') : String(v); }
  getCardSize() { return 6; }
  getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 6 }; }
  /* PrusaLink entity IDs in English and German; anything can be overridden with `entities:` */
  _ids() {
    const p = this._c.prefix, e = this._c.entities || {}, st = (this._hass && this._hass.states) || {}, pick = (...c) => c.find((x) => st[x]) || c[0];
    return Object.assign({
      state: `sensor.${p}`, progress: pick(`sensor.${p}_progress`, `sensor.${p}_fortschritt`), file: pick(`sensor.${p}_filename`, `sensor.${p}_dateiname`),
      done: pick(`sensor.${p}_print_finish`, `sensor.${p}_druck_fertig`), start: pick(`sensor.${p}_print_start`, `sensor.${p}_druckstart`), speed: pick(`sensor.${p}_print_speed`, `sensor.${p}_druckgeschwindigkeit`),
      material: `sensor.${p}_material`, pause: pick(`button.${p}_pause_job`, `button.${p}_job_pausieren`), resume: pick(`button.${p}_resume_job`, `button.${p}_job_fortsetzen`, `button.${p}_job_wiederaufnehmen`),
      cancel: pick(`button.${p}_cancel_job`, `button.${p}_job_abbrechen`), camera: pick(`camera.${p}_preview`, `camera.${p}_vorschau`),
      n_ok: pick(`counter.${p}_prints_done`, `counter.${p}_drucke_fertig`), n_bad: pick(`counter.${p}_prints_cancelled`, `counter.${p}_drucke_abgebrochen`),
      mins: pick(`input_number.${p}_print_minutes`, `input_number.${p}_druckminuten`), log: pick(`input_text.${p}_print_log`, `input_text.${p}_letzte_drucke`),
    }, e);
  }

  _spools() { const h = this._hass, loc = this._c.spool_location || '', n = this._n(), out = Array(n).fill(null); Object.keys(h.states).forEach((i) => { if (!/^sensor\.spoolman_spool_\d+$/.test(i)) return; const s = h.states[i], a = s.attributes || {}; if (a.archived || (loc && a.location !== loc)) return; const t = Number(String(a.extra_active_toolhead == null ? '' : a.extra_active_toolhead).replace(/[^0-9]/g, '')); if (!(t >= 1 && t <= n) || isNaN(parseFloat(s.state))) return; const iw = Number(a.initial_weight) || Number(a.filament_weight) || 1000; out[t - 1] = { id: i, sid: a.id, price: Number(a.price) > 0 ? Number(a.price) : null, iw, ppg: Number(a.price) > 0 ? Number(a.price) / iw : Number(a.filament_price) > 0 ? Number(a.filament_price) / (Number(a.filament_weight) || iw) : null, rem: parseFloat(s.state), name: a.filament_name || a.friendly_name || i, col: /^[0-9a-f]{6}/i.test(a.filament_color_hex || '') ? '#' + a.filament_color_hex.slice(0, 6) : '#b0b0b0' }; }); return out; }

  _tn(p) { return Number(String(p.tool == null ? '' : p.tool).replace(/[^0-9]/g, '')) || 0; }

  _all() { const h = this._hass; return Object.keys(h.states).filter((i) => /^sensor\.spoolman_spool_\d+$/.test(i)).map((i) => { const s = h.states[i], a = s.attributes || {}; return { id: i, sid: a.id, rem: parseFloat(s.state), arch: a.archived, name: a.filament_name || a.friendly_name || i, sub: [a.filament_vendor_name, a.filament_material].filter(Boolean).join(' · '), col: /^[0-9a-f]{6}/i.test(a.filament_color_hex || '') ? '#' + a.filament_color_hex.slice(0, 6) : '#b0b0b0', loc: a.location || '', tool: a.extra_active_toolhead }; }).filter((p) => !p.arch && p.sid != null && !isNaN(p.rem)).sort((p, q) => p.name.localeCompare(q.name)); }

  _num(v) { return parseFloat(String(v == null ? '' : v).replace(',', '.')); }
  async _weight() {
    const h = this._hass, P = this._pick, ids = this._ids(), T = this._t();
    if (!P || P.busy) return;
    const sp = this._spools()[P.tool - 1], use = P.mode !== 'rem', empty = String(P.val == null ? '' : P.val).trim() === '', v = empty ? (use ? 0 : sp && sp.rem) : this._num(P.val);
    if (!sp) return;
    const p0 = sp.price != null ? this._fmtIn(sp.price) : '', ps = P.price == null ? p0 : String(P.price).trim(), pr = ps === '' ? null : this._num(ps), newPrice = ps !== p0 && pr != null;
    if (newPrice && (isNaN(pr) || pr < 0)) { P.err = T.errPrice; this._render(ids); return; }
    if (isNaN(v) || v < 0) { P.err = use ? T.errUse : T.errRem; this._render(ids); return; }
    if (use && v > sp.rem + 0.05) { P.err = T.errBig(Math.round(sp.rem)); this._render(ids); return; }
    P.busy = true; P.err = ''; P.msg = T.saving(sp.name); this._render(ids);
    try {
      const patch = { id: sp.sid };
      if (newPrice) patch.price = pr;
      if (!use && Math.abs(v - sp.rem) > 0.05) patch.remaining_weight = v;
      if (Object.keys(patch).length > 1) await h.callService('spoolman', 'patch_spool', patch);
      if (use && v > 0) await h.callService('spoolman', 'use_spool_filament', { id: sp.sid, use_weight: v });
      this._pick = null;
    } catch (x) { P.busy = false; P.err = T.saveFail + ((x && x.message) || x); }
    this._render(ids);
  }

  async _assign(tool, sp) {
    const h = this._hass, c = this._c, P = this._pick, ids = this._ids(), loc = c.spool_location || '', box = c.storage_location || '', T = this._t(), wait = c.wait_ms != null ? Number(c.wait_ms) : 1500;
    if (!P || P.busy) return;
    const old = this._all().filter((p) => this._tn(p) === tool && (!sp || p.id !== sp.id));
    P.busy = true; P.err = ''; const names = old.map((p) => p.name).join(', ');
    P.msg = old.length ? (box ? T.back(names, box) : T.clearing(names)) : T.savingShort; this._render(ids);
    try {
      for (const o of old) await h.callService('spoolman', 'patch_spool', Object.assign({ id: o.sid, extra: { active_toolhead: '' } }, box ? { location: box } : {}));
      if (sp) {
        if (old.length) { await new Promise((r) => setTimeout(r, wait)); P.msg = T.loading(tool, sp.name); this._render(ids); }
        await h.callService('spoolman', 'patch_spool', Object.assign({ id: sp.sid, extra: { active_toolhead: String(tool) } }, loc ? { location: loc } : {}));
      }
      this._pick = null;
    } catch (x) { P.busy = false; P.err = T.saveFail + ((x && x.message) || x); }
    this._render(ids);
  }

  /* Print log in a to-do list (optional, entities.book): one item per print, details as JSON in the description. */
  async _loadBook(ids) {
    if (this._bookBusy) return; this._bookBusy = true;
    try {
      const r = await this._hass.callWS({ type: 'todo/item/list', entity_id: ids.book });
      this._book = (r && r.items ? r.items : []).map((it) => { let j; try { j = JSON.parse(it.description || '{}'); } catch (x) { j = null; } if (!j || typeof j !== 'object') j = {}; j.sp = (Array.isArray(j.sp) ? j.sp : []).filter((x) => Array.isArray(x) && Number.isInteger(Number(x[0])) && isFinite(Number(x[1]))).map((x) => [Number(x[0]), Number(x[1]), Number(x[2]) || 0]); return { uid: it.uid, n: it.summary, j, s: Number.isInteger(Number(j.s)) ? Number(j.s) : 0 }; }).sort((a, b) => b.s - a.s);
    } catch (x) { this._book = null; }
    this._bookBusy = false; this._sig = null; this._render(ids);
  }

  async _savePrice(ids, e, val) {
    const T = this._t(), v = String(val == null ? '' : val).trim(), p = v === '' ? null : this._num(v);
    if (p != null && (isNaN(p) || p < 0)) { this._ped = { uid: e.uid, val: v, err: T.errPrice }; this._render(ids); return; }
    const j = Object.assign({}, e.j, { p: p == null ? null : Math.round(p * 100) / 100 });
    try { await this._hass.callService('todo', 'update_item', { entity_id: ids.book, item: e.uid, description: JSON.stringify(j) }); e.j = j; this._ped = null; } catch (x) { this._ped = { uid: e.uid, val: v, err: T.saveFail + ((x && x.message) || x) }; }
    this._render(ids);
  }

  /* Used amount of a print, entered by hand per spool and, if wanted, subtracted in Spoolman.
     `sp` of an entry counts as already booked: a change only books the difference. */
  _gedRows(e) {
    const SPL = this._spools(), old = {}, rows = [];
    (Array.isArray(e.j.sp) ? e.j.sp : []).forEach((x) => { old[String(x[0])] = Number(x[1]) || 0; });
    SPL.forEach((s, i) => { if (s) rows.push({ sid: String(s.sid), t: 'T' + (i + 1), name: s.name, col: s.col, ppg: s.ppg, rem: s.rem }); });
    Object.keys(old).forEach((sid) => { if (rows.some((r) => r.sid === sid)) return; const st = this._hass.states['sensor.spoolman_spool_' + sid], a = st ? st.attributes || {} : {}, iw = Number(a.initial_weight) || Number(a.filament_weight) || 1000; rows.push({ sid, t: '', name: a.filament_name || '#' + sid, col: /^[0-9a-f]{6}/i.test(a.filament_color_hex || '') ? '#' + a.filament_color_hex.slice(0, 6) : '#b0b0b0', ppg: Number(a.price) > 0 ? Number(a.price) / iw : null, rem: st ? parseFloat(st.state) : NaN }); });
    return { rows, old };
  }

  _gedHtml(e, esc) {
    const G = this._ged, T = this._t(), rows = this._gedRows(e).rows;
    if (G.busy) return `<div class="ge"><div class="pkm">${esc(G.msg)}</div></div>`;
    return `<div class="ge">${G.err ? `<div class="pke">${esc(G.err)}</div>` : ''}${rows.length ? rows.map((r) => `<div class="gr"><span class="dot" style="background:${r.col}"></span><span class="sn">${r.t ? '<b>' + r.t + '</b> ' : ''}${esc(r.name)}</span><input class="pin gi" data-sid="${esc(r.sid)}" aria-label="${esc(r.name)} (g)" type="text" inputmode="decimal" autocomplete="off" value="${esc(G.vals[r.sid] != null ? G.vals[r.sid] : '')}" placeholder="0"><span>g</span></div>`).join('') : `<div class="pkm">${esc(T.empty_head)}</div>`}<label class="gk"><input type="checkbox" class="gc"${G.deduct ? ' checked' : ''}> ${esc(T.also)}</label><div class="pka"><span class="fx"></span><button data-gx="1">${esc(T.close)}</button><button class="bt pr" data-gs="${esc(e.uid)}">${esc(T.save)}</button></div></div>`;
  }

  async _saveUse(ids, e) {
    const G = this._ged, h = this._hass, T = this._t(); if (!G || G.busy) return;
    const { rows, old } = this._gedRows(e), target = {}, ops = [];
    for (const r of rows) {
      const raw = String(G.vals[r.sid] == null ? '' : G.vals[r.sid]).trim(), g = raw === '' ? 0 : this._num(raw);
      if (isNaN(g) || g < 0) { G.err = r.name + ': ' + T.errUse; this._render(ids); return; }
      const g1 = Math.round(g * 10) / 10, d = Math.round((g1 - (old[r.sid] || 0)) * 10) / 10;
      target[r.sid] = g1;
      if (G.deduct && d !== 0) { if (d > 0 && !isNaN(r.rem) && d > r.rem + 0.05) { G.err = r.name + ': ' + T.errBig(Math.round(r.rem)); this._render(ids); return; } ops.push([r, d]); }
    }
    const booked = {}; rows.forEach((r) => { booked[r.sid] = ops.some((o) => o[0].sid === r.sid) ? old[r.sid] || 0 : target[r.sid]; });
    const save = async () => { const sp = rows.filter((r) => booked[r.sid] > 0).map((r) => [Number(r.sid), booked[r.sid], r.ppg ? Math.round(booked[r.sid] * r.ppg * 100) / 100 : 0]), j = Object.assign({}, e.j, { sp, k: Math.round(sp.reduce((a, x) => a + x[2], 0) * 100) / 100 }); await h.callService('todo', 'update_item', { entity_id: ids.book, item: e.uid, description: JSON.stringify(j) }); e.j = j; };
    G.busy = true; G.err = ''; G.msg = T.savingShort; this._render(ids);
    try {
      for (const [r, d] of ops) {
        G.msg = `${r.name}: ${d > 0 ? '−' : '+'}${Math.abs(d).toLocaleString(PXC_F.n)} g …`; this._render(ids);
        if (d > 0) await h.callService('spoolman', 'use_spool_filament', { id: Number(r.sid), use_weight: d });
        else await h.callService('spoolman', 'patch_spool', { id: Number(r.sid), remaining_weight: Math.round((r.rem - d) * 100) / 100 });
        booked[r.sid] = target[r.sid];
      }
      await save(); this._ged = null;
    } catch (x) { try { await save(); } catch (y) { /* the entry stays as it was */ } G.busy = false; G.err = T.saveFail + ((x && x.message) || x); }
    this._render(ids);
  }

  _bindBook(ids) {
    const R = this.shadowRoot, find = (u) => (this._book || []).find((x) => x.uid === u);
    R.querySelectorAll('.bp').forEach((b) => b.addEventListener('click', () => { const e = find(b.dataset.p); if (!e) return; this._ped = { uid: e.uid, val: e.j.p != null ? this._fmtIn(e.j.p) : '', err: '' }; this._render(ids); const i = this.shadowRoot.querySelector('.bpi'); if (i && i.focus) i.focus(); }));
    const bpi = R.querySelector('.bpi');
    if (bpi) { bpi.addEventListener('input', () => { if (this._ped) this._ped.val = bpi.value; }); bpi.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { const e = this._ped && find(this._ped.uid); if (e) this._savePrice(ids, e, bpi.value); } else if (ev.key === 'Escape') { this._ped = null; this._render(ids); } }); }
    R.querySelectorAll('[data-ps]').forEach((b) => b.addEventListener('click', () => { const e = find(b.dataset.ps); if (e && bpi) this._savePrice(ids, e, bpi.value); }));
    R.querySelectorAll('[data-pc]').forEach((b) => b.addEventListener('click', () => { this._ped = null; this._render(ids); }));
    R.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => { const e = find(b.dataset.g); if (!e) return; const old = this._gedRows(e).old, vals = {}; Object.keys(old).forEach((k) => { vals[k] = this._fmtIn(old[k]); }); this._ped = null; this._ged = { uid: e.uid, vals, deduct: true, err: '' }; this._render(ids); const i = this.shadowRoot.querySelector('.gi'); if (i && i.focus) i.focus(); }));
    R.querySelectorAll('.gi').forEach((i) => { i.addEventListener('input', () => { if (this._ged) this._ged.vals[i.dataset.sid] = i.value; }); i.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') { this._ged = null; this._render(ids); } }); });
    const gc = R.querySelector('.gc'); if (gc) gc.addEventListener('change', () => { if (this._ged) this._ged.deduct = gc.checked; });
    R.querySelectorAll('[data-sa]').forEach((b) => b.addEventListener('click', () => { this._showAll = !this._showAll; this._render(ids); }));
    R.querySelectorAll('[data-gx]').forEach((b) => b.addEventListener('click', () => { this._ged = null; this._render(ids); }));
    R.querySelectorAll('[data-gs]').forEach((b) => b.addEventListener('click', () => { const e = find(b.dataset.gs); if (e) this._saveUse(ids, e); }));
  }

  set hass(h) { PXC_SYNC(h);
    this._hass = h;
    const bi = (this._c.entities || {}).book, bs = bi && h.states[bi], bk = bs ? bs.state + '|' + bs.last_updated : '';
    if (bk !== this._bk) { this._bk = bk; if (bs) this._loadBook(this._ids()); else this._book = null; }
    // The number of open items stays the same when an entry is only changed: look again after the state of the printer changed.
    const ps = (h.states[this._ids().state] || {}).state; if (bs && this._ps !== undefined && ps !== this._ps) { clearTimeout(this._pt1); clearTimeout(this._pt2); this._pt1 = setTimeout(() => this._loadBook(this._ids()), 8000); this._pt2 = setTimeout(() => this._loadBook(this._ids()), 40000); } this._ps = ps;
    const ids = this._ids(), sig = PXC_LANG(h) + Object.values(ids).map((i) => (h.states[i] ? h.states[i].state : '-')).join('|') + '#' + (h.states[ids.camera] ? h.states[ids.camera].attributes.entity_picture : '') + '#' + this._spools().map((x) => (x ? x.rem + x.col + x.name : '')).join('|') + '#' + this._all().map((x) => x.id + x.rem + x.loc + x.tool).join('|');
    const ae = this.shadowRoot && this.shadowRoot.activeElement;
    if (sig !== this._sig && !(ae && ae.classList && ae.classList.contains('pin'))) { this._sig = sig; this._render(ids); }
  }

  _render(ids) {
    const h = this._hass, c = this._c, T = this._t(), L = T.loc, S = (k) => h.states[ids[k]], ok = (s) => s && !['unknown', 'unavailable', ''].includes(s.state);
    const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
    const st = S('state'), sv = ok(st) ? st.state : 'off', off = sv === 'off', printing = sv === 'printing', paused = sv === 'paused', done = sv === 'finished', err = sv === 'error' || sv === 'attention', busy = printing || sv === 'busy';
    const pr = ok(S('progress')) && !isNaN(Number(S('progress').state)) ? Math.max(0, Math.min(100, Number(S('progress').state))) : null, job = printing || paused || done;
    const LBL = T.st;
    const lvl = off ? 'off' : err ? 'bad' : printing || busy ? 'run' : paused ? 'warn' : done ? 'ok' : 'idle';
    const OR = '#fa6831', FR = off ? '#45474b' : '#1d1e21', ORA = off ? '#7a4a38' : OR, part = job && pr != null ? pr / 100 : done ? 1 : 0, ph = 6 + part * 60;
    const SPL = this._spools(), hasSp = SPL.some(Boolean), ALL = c.spoolman === false ? [] : this._all(), showSp = c.spoolman !== false && (hasSp || ALL.length > 0), PK = this._pick, NT = this._n();
    const pk = PK ? `<div class="pk"><div class="pkh">${esc(T.filFor(PK.tool))}</div>${PK.busy ? `<div class="pkm">${esc(PK.msg)}</div>` : `${PK.err ? `<div class="pke">${esc(PK.err)}</div>` : ''}${SPL[PK.tool - 1] ? `<div class="pw"><div class="pws"><button class="pm${PK.mode !== 'rem' ? ' on' : ''}" data-m="use">${T.subtract}</button><button class="pm${PK.mode === 'rem' ? ' on' : ''}" data-m="rem">${T.remaining}</button></div><div class="pwr"><input class="pin" type="text" inputmode="decimal" autocomplete="off" value="${esc(PK.val || '')}" placeholder="${PK.mode === 'rem' ? Math.round(SPL[PK.tool - 1].rem) : '0'}"><span>g</span></div><div class="pwi"></div><div class="pwr"><span class="pwl">${T.price}</span><input class="pin pp" type="text" inputmode="decimal" autocomplete="off" value="${esc(PK.price != null ? PK.price : SPL[PK.tool - 1].price != null ? this._fmtIn(SPL[PK.tool - 1].price) : '')}" placeholder="${esc(T.pricePh)}"><span>${esc(c.currency || '€')}</span><button class="bt pr" data-w="1">${T.save}</button></div><div class="pwi pph"></div></div><div class="pkh">${T.other}</div>` : ''}<div class="pkl">${ALL.map((p) => { const t = this._tn(p); return `<button class="pki${t === PK.tool ? ' on' : ''}" data-s="${esc(p.id)}"><span class="dot" style="background:${p.col}"></span><span class="sn">${esc(p.name)}${p.sub ? ` <small>${esc(p.sub)}</small>` : ''}</span><i>${Math.round(p.rem)} g · ${t ? 'T' + t + ' · ' : ''}${esc(p.loc)}</i></button>`; }).join('')}</div><div class="pka">${ALL.some((p) => this._tn(p) === PK.tool) ? `<button data-a="clear">${T.clear}</button>` : ''}${SPL[PK.tool - 1] ? `<button data-a="info">${T.details}</button>` : ''}<span class="fx"></span><button data-a="close">${T.close}</button></div>`}</div>` : '';
    const cam = ok(S('camera')) && S('camera').attributes.entity_picture && job ? (h.hassUrl ? h.hassUrl(S('camera').attributes.entity_picture) : S('camera').attributes.entity_picture) : '';
    const TX = (i) => 86 + i * 32, SPOS = [[22, 104], [22, 146], [22, 188], [278, 118], [278, 168]].slice(0, NT);
    const tools = SPOS.map((_, i) => { const x = TX(i), sp = SPL[i]; return `<g><path d="M${x},70 V30 q0,-14 9,-14 q8,0 8,12 V58" fill="none" stroke="#17181a" stroke-width="5" stroke-linecap="round"/><path d="M${x - 4},70 V34 q0,-12 6,-14" fill="none" stroke="${sp ? sp.col : '#9aa0a8'}" stroke-width="1.6" stroke-linecap="round" opacity=".95"/><rect x="${x - 9}" y="64" width="18" height="24" rx="3" fill="#26282c"/><rect x="${x + 5}" y="68" width="4" height="12" rx="1" fill="${ORA}"/><rect x="${x - 6}" y="67" width="9" height="${sp ? 8 : 3}" rx="1.5" fill="${sp ? sp.col : '#3a3d42'}" stroke="rgba(255,255,255,.3)" stroke-width=".5"/><path d="M${x - 3},88 h6 l-3,5z" fill="#8e9299"/>${hasSp ? `<text x="${x}" y="58" text-anchor="middle" font-size="6.5" font-weight="700" font-family="sans-serif" fill="#fff" stroke="#17181a" stroke-width="2.2" paint-order="stroke">T${i + 1}</text>` : ''}</g>`; }).join('');
    const spools = hasSp ? SPOS.map((q, i) => { const sp = SPL[i], lf = q[0] < 150, ax = lf ? 40 : 260; return `${sp ? `<path d="M${q[0]},${q[1] - 17} C${q[0]},${20 + i * 3} ${TX(i) - 4},${-6 + i * 2} ${TX(i) - 4},34" fill="none" stroke="${sp.col}" stroke-width="1.5" opacity=".9"/>` : ''}<rect x="${Math.min(q[0], ax)}" y="${q[1] - 2}" width="${Math.abs(ax - q[0])}" height="4" fill="#2c2e32"/><ellipse cx="${q[0]}" cy="${q[1]}" rx="10" ry="19" fill="#e4e6e9" stroke="#aeb3ba"/><ellipse cx="${q[0]}" cy="${q[1]}" rx="7.5" ry="15.5" fill="${sp ? sp.col : 'none'}" stroke="${sp ? 'rgba(0,0,0,.25)' : '#c5c9ce'}" stroke-dasharray="${sp ? '0' : '2 2'}"/><ellipse cx="${q[0]}" cy="${q[1]}" rx="2.6" ry="5" fill="#2c2e32"/><circle cx="${lf ? q[0] - 9 : q[0] + 9}" cy="${q[1]}" r="3.4" fill="#17181a"/>`; }).join('') : '';
    const spl = showSp ? `<div class="sps">${SPL.map((x, i) => `<div class="sp${x && x.rem <= (c.low || 100) ? ' lo' : ''}${PK && PK.tool === i + 1 ? ' se' : ''}" data-t="${i + 1}"><span class="dot" style="background:${x ? x.col : 'transparent'}"></span><b>T${i + 1}</b><span class="sn">${x ? esc(x.name) : esc(T.empty_head)}</span><i>${x ? Math.round(x.rem) + ' g' : ''}</i></div>`).join('')}</div>${pk}` : '';
    const top = 204 - (cam ? 96 * Math.max(part, 0.04) : ph), gy = Math.max(100, top - 12);
    const head = printing || paused ? `<rect x="56" y="${gy.toFixed(1)}" width="188" height="4" rx="2" fill="#3a3d42"/><g${printing ? ' class="mv"' : ''}><rect x="142" y="${(gy - 8).toFixed(1)}" width="16" height="16" rx="3" fill="#2c2e32" stroke="${OR}" stroke-width="1"/><path d="M147,${(gy + 8).toFixed(1)} h6 l-3,5z" fill="#b8bcc2"/></g>` : '';
    const tick = done ? '<circle cx="150" cy="150" r="13" fill="#2e9b57"/><path d="M143.5,150 l4.5,4.5 l8,-9" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>' : '';
    const obj = cam ? `<defs><clipPath id="pc"><rect x="60" y="${(204 - 96 * part).toFixed(1)}" width="180" height="${(96 * part).toFixed(1)}"/></clipPath></defs><image href="${esc(cam)}" x="90" y="108" width="120" height="96" preserveAspectRatio="xMidYMax meet" opacity=".22"/><image href="${esc(cam)}" x="90" y="108" width="120" height="96" preserveAspectRatio="xMidYMax meet" clip-path="url(#pc)"/>${tick}` : part > 0 ? `<g><rect x="124" y="${(204 - ph).toFixed(1)}" width="52" height="${ph.toFixed(1)}" rx="3" fill="${OR}" opacity=".92"/>${Array.from({ length: Math.floor(ph / 5) }, (_, k) => `<line x1="124" x2="176" y1="${(204 - k * 5 - 2.5).toFixed(1)}" y2="${(204 - k * 5 - 2.5).toFixed(1)}" stroke="rgba(0,0,0,.18)" stroke-width=".8"/>`).join('')}${tick}</g>` : '';
    const scr = off ? '#0c0d0f' : err ? '#ff5a4f' : printing ? OR : paused ? '#ffb300' : done ? '#43d17a' : '#f3f3f0';
    const pic = `<svg viewBox="0 0 300 246" class="pic${off ? ' off' : ''}">
<ellipse cx="150" cy="236" rx="126" ry="6" fill="rgba(0,0,0,.16)"/>
${spools}
<rect x="40" y="62" width="220" height="162" rx="3" fill="${FR}"/>
<rect x="52" y="92" width="196" height="118" fill="${off ? '#2c2e31' : '#0e0f11'}"/>
<rect x="52" y="92" width="3.5" height="118" fill="${ORA}"/><rect x="244.5" y="92" width="3.5" height="118" fill="${ORA}"/>
<rect x="48" y="84" width="204" height="4" fill="#4a4d52"/>
${[[40, 62], [248, 62], [40, 212], [248, 212]].map((q) => `<rect x="${q[0]}" y="${q[1]}" width="12" height="12" rx="2" fill="#2c2e32"/>`).join('')}
${tools}
${[0, 1, 2].map((k) => `<rect x="${118 + k * 26}" y="186" width="12" height="16" rx="1.5" fill="#1c1d20"/>`).join('')}
${obj}${head}
<rect x="64" y="204" width="172" height="4" rx="1.5" fill="${off ? '#5a554d' : '#7a6a52'}"/><rect x="60" y="208" width="180" height="3" fill="#2b2d31"/>
<rect x="36" y="222" width="228" height="8" rx="2" fill="${ORA}"/><rect x="40" y="222" width="220" height="6" rx="2" fill="${FR}"/>
<rect x="124" y="216" width="52" height="24" rx="3" fill="#17181a"/><rect x="129" y="220" width="30" height="16" rx="2" fill="${scr}"${printing ? '><animate attributeName="opacity" values="1;.6;1" dur="1.6s" repeatCount="indefinite"/></rect>' : '/>'}
${!off ? `<text x="144" y="231" text-anchor="middle" font-size="7" font-weight="700" font-family="sans-serif" fill="#1d1e21">${pr != null && job ? Math.round(pr) + ' %' : 'XL'}</text>` : ''}
<circle cx="167" cy="228" r="4.5" fill="#2c2e32" stroke="${ORA}" stroke-width="1.6"/>
${off ? '<text x="150" y="154" text-anchor="middle" font-size="12" font-family="sans-serif" fill="#9a9fa6">' + esc(T.offPic) + '</text>' : ''}
</svg>`;
    const file = ok(S('file')) ? S('file').state : '', mat = ok(S('material')) ? S('material').state : '', sp = ok(S('speed')) ? S('speed').state : '';
    const dn = ok(S('done')) && !isNaN(new Date(S('done').state)) ? new Date(S('done').state) : null, now = new Date();
    const eta = dn && (printing || paused) ? T.eta(dn.toDateString() === now.toDateString() ? '' : dn.toLocaleDateString(L, { weekday: 'short' }), dn.toLocaleTimeString(L, { hour: '2-digit', minute: '2-digit', ...PXC_F.t }), dn > now ? `${Math.floor((dn - now) / 36e5) ? Math.floor((dn - now) / 36e5) + ' h ' : ''}${Math.round(((dn - now) % 36e5) / 6e4)} min` : '') : '';
    const btn = (k, label, cls) => (S(k) && S(k).state !== 'unavailable' ? `<button class="bt ${cls || ''}" data-k="${k}">${label}</button>` : '');
    const acts = printing ? btn('pause', T.pause) + btn('cancel', T.cancel, 'dg') : paused ? btn('resume', T.resume, 'pr') + btn('cancel', T.cancel, 'dg') : '';
    const D = (m) => '\u2066' + (m >= 60 ? Math.floor(m / 60) + ' h ' + (m % 60 ? (m % 60) + ' min' : '') : m + ' min').trim() + '\u2069', num = (k) => (ok(S(k)) && !isNaN(Number(S(k).state)) ? Number(S(k).state) : 0);
    const nOk = num('n_ok'), nBad = num('n_bad'), mins = Math.round(num('mins'));
    const log = (ok(S('log')) ? S('log').state.split('¦') : []).map((e) => e.split('~')).filter((e) => e.length >= 4).map((e) => ({ k: /^\d+$/.test(e[0]) ? e[0] : '', t: new Date(Number(e[0]) * 6e4), d: Number(e[1]), ok: e[2] === '1', n: e.slice(3).join('~') }));
    const longest = log.filter((e) => e.ok).sort((a, b) => b.d - a.d)[0];
    const st0 = ok(S('start')) && !isNaN(new Date(S('start').state)) && (printing || paused) ? new Date(S('start').state) : null;
    const tp = c.thumbnails === false ? '' : c.thumbnails || '/local/druckbuch';
    const BK = this._book && this._book.length ? this._book : null, LIM0 = Math.max(1, Number(c.log_max) || (c.view === 'log' ? 50 : 5)), lim = this._showAll ? Infinity : LIM0, PE = this._ped, GE = this._ged, PR = c.prices === true, ST = c.lock_days != null && !isNaN(Number(c.lock_days)) ? Number(c.lock_days) : 7, LOCK = ST > 0 ? ST * 1440 : Infinity;
    const gr = (v) => (Math.round(v * 10) / 10).toLocaleString(PXC_F.n) + ' g', thumb = (k) => (tp ? (k ? `<img class="lt" src="${esc(tp)}/${k}.jpg" alt="" loading="lazy" onerror="this.style.visibility='hidden'">` : '<span class="lt"></span>') : '');
    const spc = (sid) => { const s = h.states['sensor.spoolman_spool_' + sid], a = s ? s.attributes || {} : {}; return { col: /^[0-9a-f]{6}/i.test(a.filament_color_hex || '') ? '#' + a.filament_color_hex.slice(0, 6) : '#b0b0b0', name: a.filament_name || a.friendly_name || '#' + sid }; };
    const bookRows = !BK ? '' : BK.slice(0, lim).map((e) => {
      const j = e.j, sp = j.sp, k = Number(j.k) || 0, p = j.p == null || isNaN(Number(j.p)) ? null : Number(j.p), ed = PE && PE.uid === e.uid, ge = GE && GE.uid === e.uid, lb = j.run ? T.runs : j.ok ? T.ok : T.bad;
      const use = ge || j.run || (e.s && Date.now() / 6e4 - e.s > LOCK) ? '' : `<button class="bg" data-g="${esc(e.uid)}">${sp.length ? '✎' : '+'} ${esc(T.used)}</button>`, price = ed || !PR ? '' : `<button class="bg bp" data-p="${esc(e.uid)}">${p != null ? '✎ ' + esc(T.onePrice) + ' ' + esc(this._money(p)) : '+ ' + esc(T.onePrice)}</button>`;
      return `<div class="bk"><div class="lg">${thumb(e.s)}<span class="${j.run ? 'rn' : j.ok ? 'y' : 'n'}" role="img" aria-label="${esc(lb)}">${j.run ? '⏳' : j.ok ? '✓' : '✕'}</span><span class="ln">${esc(e.n)}</span><i>${e.s ? new Date(e.s * 6e4).toLocaleDateString(L, { day: 'numeric', month: 'short' }) + ' · ' : ''}${j.run ? esc(T.runs) : D(Math.round(Number(j.d)) || 0)}</i></div>
<div class="bm">${j.run && sp.length ? `<span class="bs">${esc(T.planned)}</span>` : ''}${sp.map((x) => { const q = spc(x[0]); return `<span class="bs" title="${esc(q.name)}"><span class="dot" style="background:${q.col}"></span>${gr(x[1])}</span>`; }).join('')}${PR && k > 0 ? `<span class="bs">${esc(T.material)} ${esc(this._money(k))}</span>` : ''}<span class="fx"></span>${use}${price}</div>${ed ? `<div class="pwr be">${PE.err ? `<span class="pke">${esc(PE.err)}</span>` : ''}<span class="pwl">${esc(T.onePrice)}</span><input class="pin bpi" type="text" inputmode="decimal" autocomplete="off" value="${esc(PE.val)}" placeholder="${esc(T.pricePh)}"><span>${esc(c.currency || '€')}</span><button class="bt pr" data-ps="${esc(e.uid)}">${esc(T.save)}</button><button data-pc="1">${esc(T.close)}</button></div>` : ''}${ge ? this._gedHtml(e, esc) : ''}</div>`;
    }).join('');
    const sum = (fn) => BK.reduce((a, e) => a + (Number(fn(e.j)) || 0), 0);
    const bookSum = !BK ? '' : `${BK.length > LIM0 ? `<button class="bg sa" data-sa="1">${esc(this._showAll ? T.showLess : T.showAll.replace('{0}', BK.length))}</button>` : ''}<div class="su">${esc(T.log)}: ${BK.length} · ${esc(T.filament)} ${gr(sum((j) => j.sp.reduce((b, x) => b + x[1], 0)))}${PR ? ` · ${esc(T.material)} ${esc(this._money(sum((j) => j.k)))}${BK.some((e) => e.j.p != null) ? ` · ${esc(T.onePrice)} ${esc(this._money(sum((j) => j.p)))}` : ''}` : ''}</div>`;
    const stats = (S('n_ok') || BK) && c.show_log !== false ? `<div class="st"><div class="sh">${T.log}</div>${st0 ? `<div class="su">${esc(T.running(st0.toLocaleTimeString(L, { hour: '2-digit', minute: '2-digit', ...PXC_F.t }), D(Math.max(0, Math.round((now - st0) / 6e4)))))}</div>` : ''}${nOk + nBad ? `<div class="kp"><div><b>${nOk}</b><span>${T.ok}</span></div><div><b>${nBad}</b><span>${T.bad}</span></div><div><b>${D(mins)}</b><span>${T.time}</span></div><div><b>${nOk ? D(Math.round(mins / nOk)) : '–'}</b><span>${T.avg}</span></div></div>${BK ? '' : log.map((e) => `<div class="lg">${thumb(e.k)}<span class="${e.ok ? 'y' : 'n'}" role="img" aria-label="${e.ok ? T.ok : T.bad}">${e.ok ? '✓' : '✕'}</span><span class="ln">${esc(e.n)}</span><i>${e.t.toLocaleDateString(L, { day: 'numeric', month: 'short' })} · ${D(e.d)}</i></div>`).join('')}${!BK && longest && log.length > 1 ? `<div class="su">${esc(T.longest(log.length, longest.n, D(longest.d)))}</div>` : ''}` : BK ? '' : `<div class="su">${T.empty}</div>`}${bookRows}${bookSum}</div>` : '';
    const CSS = `<style>
ha-card{display:block;padding:14px;overflow:hidden}
.hd{display:flex;justify-content:space-between;align-items:center;gap:8px}.tt{font-size:20px}
.pl{font-size:12px;padding:3px 10px;border-radius:99px;font-weight:600;white-space:nowrap}.pl.off,.pl.idle{background:rgba(127,127,127,.16);color:var(--secondary-text-color,#666)}.pl.run{background:rgba(250,104,49,.18);color:#c2410c;color:color-mix(in srgb,#c2410c 50%,var(--primary-text-color,#212121))}.pl.warn{background:rgba(255,179,0,.2);color:#9a6700;color:color-mix(in srgb,#9a6700 50%,var(--primary-text-color,#212121))}.pl.ok{background:rgba(67,185,107,.16);color:#1e8a4c;color:color-mix(in srgb,#1e8a4c 50%,var(--primary-text-color,#212121))}.pl.bad{background:rgba(229,57,53,.15);color:#c62828;color:color-mix(in srgb,#c62828 50%,var(--primary-text-color,#212121))}
.pic{width:100%;display:block;margin-top:6px;cursor:pointer}.pic.off{opacity:.8}
.mv{animation:mv 3.2s ease-in-out infinite}@keyframes mv{0%,100%{transform:translateX(-40px)}50%{transform:translateX(40px)}}
.pb{height:8px;border-radius:4px;background:rgba(127,127,127,.2);overflow:hidden;margin-top:8px}.pf{height:100%;background:#fa6831;border-radius:4px}
.fn{font-size:14.5px;font-weight:600;margin-top:8px;overflow-wrap:anywhere}.su{font-size:12.5px;color:var(--secondary-text-color,#666);margin-top:2px}
.cps{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.cp{font-size:12px;padding:3px 9px;border-radius:99px;background:rgba(127,127,127,.14)}
.ac{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
button{font:inherit;border:none;cursor:pointer;border-radius:99px;padding:7px 14px;font-size:13px;background:rgba(127,127,127,.16);color:var(--primary-text-color,#222)}
.bt.pr{background:#fa6831;background:color-mix(in srgb,#fa6831 70%,#000);color:#fff}.bt.dg{color:#c62828;color:color-mix(in srgb,#c62828 50%,var(--primary-text-color,#212121))}
.st{margin-top:12px;border-top:1px solid rgba(127,127,127,.2);padding-top:10px}.sh{font-size:13px;font-weight:600;margin-bottom:4px}.kp{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0}.kp div{background:rgba(127,127,127,.1);border-radius:10px;padding:6px 4px;text-align:center}.kp b{display:block;font-size:14px}.kp span{font-size:11px;color:var(--secondary-text-color,#666)}.lg{display:flex;gap:6px;align-items:center;font-size:12.5px;padding:3px 0}.ln{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lg i{font-style:normal;color:var(--secondary-text-color,#666);white-space:nowrap}.lt{width:${c.view === 'log' ? 48 : 36}px;height:${c.view === 'log' ? 48 : 36}px;border-radius:8px;object-fit:contain;background:rgba(127,127,127,.12);flex:none}.lg{gap:8px}.y{color:#1e8a4c;color:color-mix(in srgb,#1e8a4c 50%,var(--primary-text-color,#212121));font-weight:700}.n{color:#c62828;color:color-mix(in srgb,#c62828 50%,var(--primary-text-color,#212121));font-weight:700}
.no{font-size:13px;color:var(--secondary-text-color,#666);margin-top:6px}
.sps{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}.sp{display:flex;align-items:center;gap:6px;font-size:12.5px;background:rgba(127,127,127,.1);border-radius:10px;padding:5px 8px;min-width:0;cursor:pointer}.dot{width:14px;height:14px;border-radius:50%;border:1px solid rgba(0,0,0,.28);flex:none}.sn{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sp i{font-style:normal;color:var(--secondary-text-color,#666);font-variant-numeric:tabular-nums}.sp.lo i{color:#c62828;color:color-mix(in srgb,#c62828 50%,var(--primary-text-color,#212121));font-weight:700}
.sp.se{outline:2px solid #fa6831}
.pk{margin-top:8px;border:1px solid rgba(127,127,127,.3);border-radius:12px;padding:10px;background:rgba(127,127,127,.08)}
.pkh{font-size:13px;font-weight:600;margin-bottom:6px}.pkm{font-size:13px;padding:8px 2px}.pke{font-size:13px;color:#c62828;color:color-mix(in srgb,#c62828 50%,var(--primary-text-color,#212121));margin-bottom:6px}
.pkl{display:flex;flex-direction:column;gap:4px;max-height:260px;overflow:auto}
.pki{display:flex;align-items:center;gap:8px;width:100%;text-align:start;border-radius:10px;padding:8px 10px;min-height:40px}.pki.on{outline:2px solid #fa6831}
.pki small{color:var(--secondary-text-color,#666);font-size:11px}.pki i{font-style:normal;font-size:12px;color:var(--secondary-text-color,#666);white-space:nowrap}
.pw{margin-bottom:10px}.pws{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px}.pm.on{background:#fa6831;background:color-mix(in srgb,#fa6831 70%,#000);color:#fff;font-weight:700}.pwr{display:flex;align-items:center;gap:8px}.pin{font:inherit;width:110px;min-height:36px;box-sizing:border-box;border-radius:8px;border:1px solid rgba(127,127,127,.4);padding:6px 10px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#222)}.pwl{font-size:12.5px;min-width:96px}.pwr+.pwi+.pwr{margin-top:6px}.pwi{font-size:12px;color:var(--secondary-text-color,#666);margin-top:4px;min-height:15px}
.pka{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.fx{flex:1}
.bk{padding:2px 0 6px;border-bottom:1px solid rgba(127,127,127,.12)}.bk:last-of-type{border-bottom:none}.bm{display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-inline-start:${c.view === 'log' ? 76 : 64}px;font-size:12px}.bs{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:99px;background:rgba(127,127,127,.12);white-space:nowrap}.bs .dot{width:10px;height:10px}.bp{padding:4px 10px;font-size:12px}.be{margin-block:6px 0;margin-inline:${c.view === 'log' ? 76 : 64}px 0;flex-wrap:wrap}.be .pke{width:100%;margin:0}
.bg{padding:4px 10px;font-size:12px}.rn{color:#c2410c;color:color-mix(in srgb,#c2410c 50%,var(--primary-text-color,#212121));font-weight:700}.sa{display:block;margin:8px auto 2px}.ge{margin-block:6px 4px;margin-inline:${c.view === 'log' ? 76 : 64}px 0;border:1px solid rgba(127,127,127,.3);border-radius:12px;padding:8px 10px;background:rgba(127,127,127,.06)}.gr{display:flex;align-items:center;gap:8px;margin:4px 0;font-size:12.5px}.gr .pin{width:90px}.gk{display:flex;gap:6px;align-items:center;font-size:12.5px;margin-top:6px}
${c.view === 'log' ? '.st{margin-top:6px;border-top:none;padding-top:0}' : ''}</style>`;
    if (c.view === 'log') { this.shadowRoot.innerHTML = `${CSS}<ha-card><div class="hd"><div class="tt">${esc(c.title || T.log)}</div></div>${stats.replace(`<div class="sh">${T.log}</div>`, '')}</ha-card>`; this._bindBook(ids); return; }
    this.shadowRoot.innerHTML = `${CSS}<ha-card><div class="hd"><div class="tt">${esc(c.title || 'Prusa XL')}</div><span class="pl ${lvl}">${LBL[sv] || esc(sv)}</span></div>
${pic}${spl}
${job && pr != null ? `<div class="pb" role="progressbar" aria-label="${esc(file || T.st.printing)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pr)}"><div class="pf" style="width:${pr}%"></div></div>` : ''}
${file && job ? `<div class="fn">${esc(file)}</div>` : ''}${eta ? `<div class="su">${eta}</div>` : ''}
${!off && (mat || sp) ? `<div class="cps">${mat ? `<span class="cp">🧵 ${esc(mat)}</span>` : ''}${sp && printing ? `<span class="cp">⚡ ${esc(sp)} % ${T.speed}</span>` : ''}</div>` : ''}
${off ? `<div class="no">${T.offText}</div>` : ''}
${acts ? `<div class="ac">${acts}</div>` : ''}${c.show_log === false ? '' : stats}</ha-card>`;
    this._bindBook(ids);
    const R = this.shadowRoot;
    R.querySelector('.pic').addEventListener('click', () => this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: ids.state }, bubbles: true, composed: true })));
    R.querySelectorAll('.sp[data-t]').forEach((e) => e.addEventListener('click', () => { if (this._pick && this._pick.busy) return; const t = Number(e.dataset.t); this._pick = this._pick && this._pick.tool === t ? null : { tool: t }; this._render(ids); }));
    R.querySelectorAll('.pki').forEach((b) => b.addEventListener('click', () => this._assign(this._pick.tool, this._all().find((p) => p.id === b.dataset.s))));
    R.querySelectorAll('.pka button[data-a]').forEach((b) => b.addEventListener('click', () => { const a = b.dataset.a, t = this._pick.tool; if (a === 'clear') { this._assign(t, null); return; } if (a === 'info' && SPL[t - 1]) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: SPL[t - 1].id }, bubbles: true, composed: true })); this._pick = null; this._render(ids); }));
    const pin = R.querySelector('.pin:not(.pp):not(.gi):not(.bpi)'), pwi = R.querySelector('.pwi'), ppin = R.querySelector('.pp'), pph = R.querySelector('.pph');
    const hint = () => { if (!pwi || !this._pick) return; const sp0 = SPL[this._pick.tool - 1], pv = this._pick.price == null ? NaN : this._num(this._pick.price), sp = sp0 && pv > 0 ? Object.assign({}, sp0, { ppg: pv / sp0.iw }) : sp0 && this._pick.price != null && String(this._pick.price).trim() !== '' ? Object.assign({}, sp0, { ppg: null }) : sp0, v = this._num(this._pick.val);
      if (pph) pph.textContent = sp && sp.ppg ? this._money(sp.ppg * 1000) + ' ' + T.perKg + ' · ' + T.worth + ' ' + this._money(sp.rem * sp.ppg) : T.noPrice; pwi.textContent = !sp ? '' : this._pick.mode === 'rem' ? T.before + Math.round(sp.rem) + ' g' : isNaN(v) ? T.remNow + Math.round(sp.rem) + ' g' : T.remAfter + (Math.round((sp.rem - v) * 10) / 10).toLocaleString(PXC_F.n) + ' g' + (sp.ppg && v > 0 ? ' · ' + T.cost + ' ' + this._money(v * sp.ppg) : ''); };
    hint();
    if (ppin) { ppin.addEventListener('input', () => { this._pick.price = ppin.value; hint(); }); ppin.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { this._pick.price = ppin.value; this._weight(); } }); }
    if (pin) { pin.addEventListener('input', () => { this._pick.val = pin.value; hint(); }); pin.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { this._pick.val = pin.value; this._weight(); } }); }
    R.querySelectorAll('.pm').forEach((b) => b.addEventListener('click', () => { this._pick.mode = b.dataset.m; this._pick.val = ''; this._pick.err = ''; this._render(ids); const i = this.shadowRoot.querySelector('.pin'); if (i && i.focus) i.focus(); }));
    R.querySelectorAll('[data-w]').forEach((b) => b.addEventListener('click', () => { if (pin) this._pick.val = pin.value; if (ppin) this._pick.price = ppin.value; this._weight(); }));
    R.querySelectorAll('button[data-k]').forEach((b) => b.addEventListener('click', () => { const k = b.dataset.k; if (k === 'cancel' && !confirm(T.confirmCancel)) return; h.callService('button', 'press', { entity_id: ids[k] }); }));
  }
}
if (!customElements.get('prusa-xl-card')) customElements.define('prusa-xl-card', PrusaXlCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === 'prusa-xl-card')) window.customCards.push({ type: 'prusa-xl-card', name: 'Prusa XL Card', description: 'Prusa XL as a drawing with tool changer, progress, job buttons, Spoolman spools on the tool heads and a print log', preview: true, documentationURL: 'https://github.com/matthiasnattke/prusa-xl-card', getEntitySuggestion: (h, id) => (pxcIs(h, id) ? { config: { type: 'custom:prusa-xl-card', prefix: id.slice(7) } } : null) });
console.info(`%c PRUSA-XL-CARD %c ${PXC_VERSION} `, 'color:#fff;background:#fa6831;font-weight:700', 'color:#fa6831;background:#1d1e21');
{ const el = document.querySelector('home-assistant'); if (el && el.hass) PXC_LANG(el.hass); }
