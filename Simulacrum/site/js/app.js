'use strict';
// Start, update() and the tabs. Loads the data (embedded in the built page, else over
// http), builds the indexes, restores the remembered choices and draws.

const DATA_FILES = [['weapons', 'Weapons'], ['mods', 'Mods'], ['enemies', 'Enemies'], ['buffs', 'Buffs'], ['incarnon', 'Incarnon evolutions'], ['stances', 'Stances']];
const shellPart = (id) => document.getElementById(id);
/* "Copied" or "Copy failed" on the copy button for a moment after a press. */
let copyNote = '';

/* Recalculates, remembers the harmless choices and draws. Every action that changes S ends here. */
function update() {
  if (!booted) return;
  try {
    const r = solve();
    lastModel = r.model; last = r.res; calcError = '';
  } catch (err) {
    calcError = err.message || String(err);
    console.error(err);
  }
  sumCtx = null;
  saveState();
  redraw();
}

/* Draws the tabs, the shown view and the rail from the state as it is, without calculating. */
function redraw() {
  if (!booted) return;
  mount(shellPart('tabs'), tabsMarkup());
  mount(shellPart('actions'), actionsMarkup());
  mount(shellPart('view'), viewMarkup());
  mount(shellPart('rail'), rail());
}

function tabsMarkup() {
  return STEPS.map(([id, label]) => `<button class="tab" type="button" data-action="step" data-value="${id}"${S.step === id ? ' aria-current="page"' : ''}>${esc(label)}</button>`).join('');
}

function actionsMarkup() {
  return `<button class="btn btn--ghost" type="button" data-action="reset">Reset</button><button class="btn" type="button" data-action="copy">${esc(copyNote || 'Copy build')}</button>`;
}

/* The shown view's markup; a view whose file is missing leaves its place empty. */
function viewMarkup() {
  const view = VIEWS.get(S.step);
  if (!view) return '';
  try {
    return view.render();
  } catch (err) {
    console.error(err);
    const label = (STEPS.find((t) => t[0] === S.step) || [S.step, S.step])[1];
    return `<p class="note note--danger">${esc(label + ' could not be drawn: ' + (err.message || err))}</p>`;
  }
}

function copyBuild() {
  const done = (text) => {
    copyNote = text; redraw();
    setTimeout(() => { copyNote = ''; redraw(); }, 1600);
  };
  try {
    navigator.clipboard.writeText(buildSummary()).then(() => done('Copied'), () => done('Copy failed'));
  } catch (e) { done('Copy failed'); }
}

defineActions({
  step: (step) => { showStep(step); shellPart('page').scrollTo(0, 0); },
  /* the tab of the Buffs view */
  tab: (tab) => showTab(tab),
  reset: () => resetAll(),
  copy: () => copyBuild(),
  /* data-path names a field of S (FIELDS in state.js) */
  field: (value, el) => setField(el.dataset.path, value),
  /* data-id names a buff entry; a button sends data-value "true" or "false", or toggles without one */
  'entry-on': (on, el) => toggleEntry(el.dataset.id, on === undefined ? null : on === true || on === 'true'),
  'entry-field': (value, el) => setEntryField(el.dataset.id, el.dataset.path, value),
  'clear-buffs': () => clearAllBuffs(),
  /* data-ui names a remembered choice of a view (S.ui) */
  ui: (value, el) => setUi(el.dataset.ui, value)
});

definePicker('weapon', { label: 'Weapon', placeholder: 'Search weapons', items: weaponItems, text: () => curWeapon().name, pick: pickWeapon, limit: 250 });
definePicker('enemy', { label: 'Enemy', placeholder: 'Search enemies', items: enemyItems, text: () => S.enemy.name, pick: pickEnemy, limit: 200 });

function loaderMarkup(done, text, error) {
  return `<div class="loader" role="status"><progress class="loader__bar" max="${DATA_FILES.length}" value="${done}"></progress><p>${esc(text)}</p>${error ? `<p class="note note--danger">${esc(error)}</p>` : ''}</div>`;
}

/* A data file: from its embedded block in the built page, else over http. */
async function readData(name, embedded) {
  const block = document.getElementById('data-' + name);
  if (block) return JSON.parse(block.textContent);
  if (embedded) return null;
  const res = await fetch('data/' + name + '.json');
  if (!res.ok) throw new Error(name + '.json: HTTP ' + res.status);
  return res.json();
}

/* The picture files may be missing; the app runs without them. */
async function readArt(embedded) {
  for (const [slot, name] of ART_FILES) {
    try { ART[slot] = (await readData(name, embedded)) || {}; } catch (err) { ART[slot] = {}; }
  }
}

/*
  The desktop program has no title bar: the app bar carries the window buttons and moves the window.
  The host is its WebView (window.chrome.webview); a browser has none and shows no buttons.
  Sent: "minimize", "maximize" (toggles), "close", "drag". Received: "maximized" or "restored".
*/
function initHost(host) {
  if (!host) return;
  const bar = document.querySelector('.appbar'), buttons = shellPart('winbar');
  const control = 'button, a, input, select, textarea';
  document.documentElement.dataset.host = 'desktop';
  buttons.hidden = false;
  buttons.addEventListener('click', (event) => {
    const button = event.target.closest('[data-win]');
    if (button) host.postMessage(button.dataset.win);
  });
  bar.addEventListener('mousedown', (event) => {
    if (event.button === 0 && event.detail === 1 && !event.target.closest(control)) host.postMessage('drag');
  });
  bar.addEventListener('dblclick', (event) => {
    if (!event.target.closest(control)) host.postMessage('maximize');
  });
  host.addEventListener('message', (event) => {
    const maximized = event.data === 'maximized';
    if (!maximized && event.data !== 'restored') return;
    const button = buttons.querySelector('[data-win="maximize"]');
    button.setAttribute('aria-label', maximized ? 'Restore' : 'Maximize');
    button.querySelector('use').setAttribute('href', maximized ? '#i-restore' : '#i-square');
  });
}

async function boot() {
  listen();
  initHost(window.chrome && window.chrome.webview);
  const view = shellPart('view');
  const embedded = !!document.getElementById('data-weapons');
  try {
    for (let i = 0; i < DATA_FILES.length; i++) {
      mount(view, loaderMarkup(i, 'Loading ' + DATA_FILES[i][1].toLowerCase() + ' (' + (i + 1) + ' of ' + DATA_FILES.length + ')'));
      DATA[DATA_FILES[i][0]] = await readData(DATA_FILES[i][0], embedded);
    }
  } catch (err) {
    mount(view, loaderMarkup(0, 'Loading data', 'Could not load the data files (' + err.message + '). Serve the site folder over http, for example with tools/serve.ps1, instead of opening index.html from disk.'));
    return;
  }
  await readArt(embedded);
  buildIndexes();
  S = loadState();
  booted = true;
  mount(view, '');
  update();
}
boot();
