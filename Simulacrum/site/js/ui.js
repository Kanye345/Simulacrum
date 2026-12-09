'use strict';
// The building blocks of the views, as in the approved mockup (redesign/mockup/build.mjs):
// markup is text made by functions, everything from the data goes through esc().
// Also here: mount() (draws markup into a place without losing focus, caret or scroll),
// the one place where events are handed to named actions, the search picker for weapon
// and enemy, and the register of the views.

/* ---------- text and pictures ---------- */
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (text) => String(text == null ? '' : text).replace(/[&<>"']/g, (c) => ESC[c]);
/* "x2.5" in a text of the engine becomes "×2.5". */
const times = (text) => String(text).replace(/\bx(?=\d)/g, '×');

/* A line icon of the sprite in index.html (search, chevron, chevron-up, help, x, minus, plus). */
const icon = (name, place = '') => `<svg class="icon${place ? ' ' + place : ''}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

/* A picture of the game; nothing when there is no address or it failed to load before. */
function picture(url, place, alt = '') {
  if (!url || brokenArt.has(url)) return '';
  return `<img class="${esc(place)}" src="${esc(url)}" alt="${esc(alt)}" loading="lazy">`;
}

/* Extra attributes for an element, from an object: { 'data-action': 'x', disabled: true }. false and null leave one out. */
function attrs(map) {
  if (!map) return '';
  let out = '';
  for (const [name, value] of Object.entries(map)) {
    if (value == null || value === false) continue;
    out += value === true ? ` ${name}` : ` ${name}="${esc(value)}"`;
  }
  return out;
}

/* ---------- controls of the mockup ---------- */
const figure = (value, name) =>
  `<div class="figure"><span class="figure__value">${esc(value)}</span><span class="figure__name">${esc(name)}</span></div>`;

const heading = (text, aside) => `<h2 class="heading">${esc(text)}${aside ? `<span class="heading__aside">${esc(aside)}</span>` : ''}</h2>`;

const control = (label, body) => `<div class="control"><span class="control__label">${esc(label)}</span>${body}</div>`;

/* Options are strings or [value, text] pairs; each button sends its value to `action`. */
function segment(label, options, chosen, { action, stack, attrs: more } = {}) {
  return `<div class="seg${stack ? ' seg--stack' : ''}" role="group" aria-label="${esc(label)}">${options
    .map((option) => {
      const [value, text] = Array.isArray(option) ? option : [option, option];
      return `<button class="seg__opt" type="button" aria-pressed="${String(value) === String(chosen)}"${attrs({ 'data-action': action, 'data-value': value, ...more })}>${esc(text)}</button>`;
    })
    .join('')}</div>`;
}

/* Minus and plus send the value they lead to; at a bound the button is off. */
function stepper(label, shown, { action, value, min = -Infinity, max = Infinity, step = 1, attrs: more } = {}) {
  const button = (name, to, off) =>
    `<button class="btn btn--sm btn--icon" type="button" aria-label="${name} ${esc(label)}"${attrs({ 'data-action': action, 'data-value': to, disabled: off, ...more })}>${icon(name === 'Lower' ? 'minus' : 'plus')}</button>`;
  return `<span class="stepper">${button('Lower', value - step, !(value - step >= min))}<span class="stepper__value">${esc(shown)}</span>${button('Raise', value + step, !(value + step <= max))}</span>`;
}

/* A number input under its label. `key` keeps the field the same element across redraws (see mount). */
function numberField(label, value, unit, { action, key, min, max, step, placeholder, disabled, attrs: more } = {}) {
  return `<label class="control"><span class="control__label">${esc(label)}</span><span class="control__row"><input class="field field--num" type="number"${attrs({
    value: value == null ? '' : value, 'data-action': action, 'data-key': key, min, max, step, placeholder, disabled, ...more
  })}>${unit ? `<span class="muted">${esc(unit)}</span>` : ''}</span></label>`;
}

function searchField(placeholder, place = '', { action, key, value = '', attrs: more } = {}) {
  return `<label class="combo${place ? ' ' + place : ''}"><span class="sr-only">${esc(placeholder)}</span>${icon('search', 'combo__icon combo__icon--start')}<input class="field combo__input--start" type="search" autocomplete="off" placeholder="${esc(placeholder)}"${attrs({ value, 'data-action': action, 'data-key': key, ...more })}></label>`;
}

/* The look of the weapon and enemy title, without a list; picker() below is the working one. */
const titlePicker = (label, value) =>
  `<label class="combo"><span class="sr-only">${esc(label)}</span><input class="field field--title combo__input--end" type="text" value="${esc(value)}" readonly>${icon('chevron', 'combo__icon combo__icon--end')}</label>`;

/* A select under its label; options are strings or [value, text] pairs. */
function selectField(label, options, chosen, { action, key, place = '', disabled, attrs: more } = {}) {
  const opts = options
    .map((option) => {
      const [value, text] = Array.isArray(option) ? option : [option, option];
      return `<option value="${esc(value)}"${String(value) === String(chosen) ? ' selected' : ''}>${esc(text)}</option>`;
    })
    .join('');
  return `<label class="control${place ? ' ' + place : ''}"><span class="control__label">${esc(label)}</span><select class="field field--auto"${attrs({ 'data-action': action, 'data-key': key, disabled, ...more })}>${opts}</select></label>`;
}

function toggle(label, on, { action, key, disabled, title, attrs: more } = {}) {
  return `<label class="setting"${attrs({ title })}><input class="switch" type="checkbox"${attrs({ checked: !!on, 'data-action': action, 'data-key': key, disabled, ...more })}>${esc(label)}</label>`;
}

/* ---------- mount: draw markup into a place, keeping what the user is doing ---------- */
/*
  The new markup is compared with what stands in the place, and only what differs is
  changed. Elements stay the same objects, so focus, the caret in a field, an open select,
  the scroll position and running transitions survive a redraw. Elements are matched by
  id or data-key first, else by position and tag. A focused field keeps the text being typed.
*/
/*
  Moving a focused element in the DOM drops its focus, so the element that had it gets it back,
  with its caret. When it is gone (a switched-off buff leaves the Active list), focus goes to the
  next control that is still there, else the one before, so the keyboard keeps its place.
*/
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
let mountFocus = null;
function mount(host, html) {
  const active = document.activeElement;
  const focused = active && active !== host && host.contains(active) ? active : null;
  const around = focused ? Array.from(host.querySelectorAll(FOCUSABLE)) : [];
  let caret = null;
  try { if (focused && typeof focused.selectionStart === 'number') caret = [focused.selectionStart, focused.selectionEnd, focused.selectionDirection]; } catch (e) { caret = null; }
  const template = document.createElement('template');
  template.innerHTML = html;
  mountFocus = focused;
  morphChildren(host, template.content);
  mountFocus = null;
  if (!focused || document.activeElement === focused) return;
  if (focused.isConnected) {
    focused.focus({ preventScroll: true });
    if (caret) try { focused.setSelectionRange(caret[0], caret[1], caret[2]); } catch (e) { /* the field type has no caret */ }
    return;
  }
  const at = around.indexOf(focused);
  const next = around.slice(at + 1).concat(around.slice(0, at).reverse()).find((el) => el.isConnected && !el.disabled && el.getClientRects().length);
  if (next) next.focus();
}
const keyOf = (node) => (node.nodeType === 1 ? (node.id ? '#' + node.id : node.dataset && node.dataset.key ? 'k:' + node.dataset.key : '') : '');
const sameKind = (a, b) => a.nodeType === b.nodeType && a.nodeName === b.nodeName && (a.nodeName !== 'INPUT' || a.type === b.type);
function morphChildren(from, to) {
  const keyed = new Map();
  for (let c = from.firstChild; c; c = c.nextSibling) { const k = keyOf(c); if (k) keyed.set(k, c); }
  let cur = from.firstChild;
  for (const next of Array.from(to.childNodes)) {
    const k = keyOf(next);
    let match = null;
    if (k) { match = keyed.get(k) || null; if (match && !sameKind(match, next)) match = null; if (match) keyed.delete(k); }
    else if (cur && !keyOf(cur) && sameKind(cur, next)) match = cur;
    if (!match) { from.insertBefore(next, cur); continue; }
    if (match === cur) cur = cur.nextSibling; else from.insertBefore(match, cur);
    morphNode(match, next);
  }
  while (cur) { const after = cur.nextSibling; from.removeChild(cur); cur = after; }
}
function morphNode(el, next) {
  if (el.nodeType !== 1) { if (el.nodeValue !== next.nodeValue) el.nodeValue = next.nodeValue; return; }
  for (const { name } of Array.from(el.attributes)) if (!next.hasAttribute(name)) el.removeAttribute(name);
  for (const { name, value } of Array.from(next.attributes)) if (el.getAttribute(name) !== value) el.setAttribute(name, value);
  const tag = el.nodeName;
  if (tag === 'INPUT') {
    if (el.type === 'checkbox' || el.type === 'radio') el.checked = next.hasAttribute('checked');
    else if (el !== mountFocus && el !== document.activeElement) { const v = next.getAttribute('value') || ''; if (el.value !== v) el.value = v; }
    return;
  }
  if (tag === 'TEXTAREA') { if (el !== mountFocus && el !== document.activeElement && el.value !== next.value) el.value = next.value; return; }
  morphChildren(el, next);
  if (tag === 'SELECT') {
    const chosen = next.querySelector('option[selected]');
    const v = chosen ? chosen.getAttribute('value') : el.options.length ? el.options[0].value : '';
    if (el.value !== v) el.value = v;
  }
}

/* ---------- the register of the views ---------- */
/*
  A view registers once, when its file loads:
    registerView('weapon', { render: () => markup, reset() { ...clear own picks } });
  render() returns the markup of the view's place; it is called on every redraw while the view is shown.
*/
const VIEWS = new Map();
function registerView(id, view) {
  if (VIEWS.has(id)) console.error('registerView: ' + id + ' is registered twice');
  VIEWS.set(id, view);
}
function resetViews() {
  for (const view of VIEWS.values()) if (view.reset) view.reset();
  for (const p of PICKERS.values()) Object.assign(p, { open: false, typed: false, query: '', active: -1 });
}

/* ---------- actions: one listener per event type hands events to named actions ---------- */
/*
  data-action="name" on a button (click), a checkbox, radio or select (change) or a text,
  number, search or range field (input) calls ACTIONS[name](value, element, event):
    button   the element's data-value (a string, or undefined)
    checkbox true or false
    radio    its data-value or value, only when it becomes checked
    select   the chosen value
    field    the text of the field; with data-type="number" a number, or null for an empty field
  data-keys="name" on any element calls ACTIONS[name](key, element, event) on keydown.
  data-context="name" on any element: a right-click calls ACTIONS[name](data-value, element, event) and the browser menu stays closed.
  data-drag="payload" (with draggable="true") and data-drop="name": a drop calls
  ACTIONS[name](payload, element, event); the drop target carries data-over while something hovers it.
*/
const ACTIONS = Object.create(null);
function defineActions(map) {
  for (const [name, fn] of Object.entries(map)) {
    if (ACTIONS[name]) console.error('defineActions: ' + name + ' is defined twice');
    ACTIONS[name] = fn;
  }
}
const FORM_TAGS = new Set(['INPUT', 'SELECT', 'TEXTAREA']);
const TEXT_EVENTS = new Set(['text', 'number', 'search', 'range', 'email', 'url', 'tel', 'password']);
function runAction(name, value, el, ev) {
  const fn = ACTIONS[name];
  if (!fn) { console.error('No action named ' + name); return; }
  fn(value, el, ev);
}
function fieldValue(el) {
  if (el.dataset.type !== 'number') return el.value;
  return el.value === '' ? null : Number(el.value);
}
function onClick(ev) {
  const el = ev.target.closest('[data-action]');
  if (!el || FORM_TAGS.has(el.nodeName)) return;
  if (el.disabled || el.getAttribute('aria-disabled') === 'true') return;
  if (el.nodeName === 'A') ev.preventDefault();
  runAction(el.dataset.action, el.dataset.value, el, ev);
}
function onChange(ev) {
  const el = ev.target;
  if (!el.dataset || !el.dataset.action) return;
  if (el.type === 'checkbox') runAction(el.dataset.action, el.checked, el, ev);
  else if (el.type === 'radio') { if (el.checked) runAction(el.dataset.action, el.dataset.value != null ? el.dataset.value : el.value, el, ev); }
  else if (el.nodeName === 'SELECT') runAction(el.dataset.action, el.value, el, ev);
}
function onInput(ev) {
  const el = ev.target;
  if (el.closest('[data-picker]')) { pickerInput(el); return; }
  if (!el.dataset || !el.dataset.action) return;
  if (el.nodeName === 'TEXTAREA' || (el.nodeName === 'INPUT' && TEXT_EVENTS.has(el.type))) runAction(el.dataset.action, fieldValue(el), el, ev);
}
function onKeydown(ev) {
  if (ev.target.closest && ev.target.closest('[data-picker]') && ev.target.getAttribute('role') === 'combobox') { pickerKey(ev); return; }
  const el = ev.target.closest && ev.target.closest('[data-keys]');
  if (el) runAction(el.dataset.keys, ev.key, el, ev);
}
function onDragStart(ev) {
  const el = ev.target.closest && ev.target.closest('[data-drag]');
  if (!el) return;
  ev.dataTransfer.setData('text/plain', el.dataset.drag);
  ev.dataTransfer.effectAllowed = 'copyMove';
}
function onDragOver(ev) {
  const el = ev.target.closest && ev.target.closest('[data-drop]');
  if (!el) return;
  ev.preventDefault();
  el.setAttribute('data-over', '');
}
function onDragLeave(ev) {
  const el = ev.target.closest && ev.target.closest('[data-drop]');
  if (el && !el.contains(ev.relatedTarget)) el.removeAttribute('data-over');
}
function onDrop(ev) {
  const el = ev.target.closest && ev.target.closest('[data-drop]');
  if (!el) return;
  ev.preventDefault();
  el.removeAttribute('data-over');
  runAction(el.dataset.drop, ev.dataTransfer.getData('text/plain'), el, ev);
}
/* data-context="name" on an element: a right-click on it calls ACTIONS[name](data-value, element, event) and opens no browser menu. Fields and links keep their own menu. */
function onContextMenu(ev) {
  const target = ev.target;
  if (!target.closest || target.closest('input, select, textarea, a')) return;
  const el = target.closest('[data-context]');
  if (!el) return;
  ev.preventDefault();
  runAction(el.dataset.context, el.dataset.value, el, ev);
}
/* A picture that does not load disappears and is not asked for again; its name stays. */
function onError(ev) {
  const el = ev.target;
  if (el.nodeName !== 'IMG') return;
  brokenArt.add(el.getAttribute('src'));
  el.remove();
}

/* ---------- search picker for weapon and enemy (the old makeCombo) ---------- */
/*
  definePicker('weapon', { label, placeholder, items(query) -> [{ value, label, group, meta }],
                           text() -> current name, pick(value), limit })
  picker('weapon') gives the markup; typing, arrows, Enter, Escape and the list are handled here.
*/
const PICKERS = new Map();
function definePicker(id, spec) {
  PICKERS.set(id, Object.assign({ open: false, typed: false, query: '', active: -1, shown: [], limit: 160, placeholder: '' }, spec));
}
function picker(id, place = '') {
  return `<div class="combo picker${place ? ' ' + place : ''}" id="picker-${esc(id)}" data-picker="${esc(id)}">${pickerInner(id)}</div>`;
}
function pickerInner(id) {
  const p = PICKERS.get(id);
  const base = 'picker-' + id;
  let list = '';
  p.shown = [];
  if (p.open) {
    const items = p.items(p.typed ? p.query.trim() : '');
    let group = null;
    for (const it of items) {
      if (p.shown.length >= p.limit) break;
      if (it.group && it.group !== group) { list += `<li class="picker__group" role="presentation">${esc(it.group)}</li>`; group = it.group; }
      const n = p.shown.length;
      list += `<li class="picker__option" role="option" id="${base}-o${n}" data-option="${n}" aria-selected="${n === p.active}">${esc(it.label)}${it.meta ? `<span class="picker__meta">${esc(it.meta)}</span>` : ''}</li>`;
      p.shown.push(it);
    }
    if (!p.shown.length) list += '<li class="picker__none" role="presentation">No matches</li>';
    else if (items.length > p.shown.length) list += `<li class="picker__none" role="presentation">Showing ${p.shown.length} of ${items.length}. Keep typing to narrow.</li>`;
  }
  const active = p.open && p.active >= 0 && p.shown[p.active] ? base + '-o' + p.active : null;
  return `<label class="sr-only" for="${base}-input">${esc(p.label)}</label><input class="field field--title combo__input--end" id="${base}-input" type="text" role="combobox" autocomplete="off" spellcheck="false" aria-autocomplete="list"${attrs({
    'aria-expanded': String(p.open), 'aria-controls': base + '-list', 'aria-activedescendant': active, placeholder: p.placeholder, value: p.open && p.typed ? p.query : p.text()
  })}>${icon('chevron', 'combo__icon combo__icon--end')}<ul class="picker__list" role="listbox" id="${base}-list" aria-label="${esc(p.label)}"${p.open ? '' : ' hidden'}>${list}</ul>`;
}
function refreshPicker(id) {
  const host = document.getElementById('picker-' + id);
  if (!host) return;
  mount(host, pickerInner(id));
  const p = PICKERS.get(id);
  const option = p.active >= 0 && document.getElementById('picker-' + id + '-o' + p.active);
  if (option) option.scrollIntoView({ block: 'nearest' });
}
const pickerOf = (el) => { const host = el.closest('[data-picker]'); return host ? [host.dataset.picker, PICKERS.get(host.dataset.picker)] : [null, null]; };
function closePicker(id, input) {
  const p = PICKERS.get(id);
  Object.assign(p, { open: false, typed: false, query: '', active: -1 });
  refreshPicker(id);
  if (input) input.value = p.text();
}
function choose(id, input, item) {
  const p = PICKERS.get(id);
  Object.assign(p, { open: false, typed: false, query: '', active: -1 });
  p.pick(item.value);
  refreshPicker(id);
  input.value = p.text();
}
function onFocusIn(ev) {
  const el = ev.target;
  if (el.getAttribute && el.getAttribute('role') === 'combobox' && el.closest('[data-picker]')) {
    const [id, p] = pickerOf(el);
    Object.assign(p, { open: true, typed: false, query: '', active: -1 });
    refreshPicker(id);
    el.select();
  }
}
function onFocusOut(ev) {
  const el = ev.target;
  if (el.getAttribute && el.getAttribute('role') === 'combobox' && el.closest('[data-picker]')) closePicker(pickerOf(el)[0], el);
}
function pickerInput(el) {
  const [id, p] = pickerOf(el);
  Object.assign(p, { open: true, typed: true, query: el.value, active: 0 });
  refreshPicker(id);
  if (!p.shown.length) { p.active = -1; refreshPicker(id); }
}
function pickerKey(ev) {
  const el = ev.target;
  const [id, p] = pickerOf(el);
  if (ev.key === 'ArrowDown') {
    ev.preventDefault();
    if (!p.open) { Object.assign(p, { open: true, typed: false, query: '', active: -1 }); refreshPicker(id); }
    p.active = Math.min(p.shown.length - 1, p.active + 1);
    refreshPicker(id);
  } else if (ev.key === 'ArrowUp') {
    ev.preventDefault();
    p.active = Math.max(0, p.active - 1);
    refreshPicker(id);
  } else if (ev.key === 'Enter') {
    if (p.open && p.active >= 0 && p.shown[p.active]) { ev.preventDefault(); choose(id, el, p.shown[p.active]); }
  } else if (ev.key === 'Escape') {
    closePicker(id, el);
  }
}
/* A press on an option picks it before the field loses focus. */
function onMouseDown(ev) {
  const option = ev.target.closest && ev.target.closest('[data-option]');
  if (!option) return;
  const host = option.closest('[data-picker]');
  if (!host) return;
  ev.preventDefault();
  const p = PICKERS.get(host.dataset.picker);
  const item = p.shown[Number(option.dataset.option)];
  if (item) choose(host.dataset.picker, host.querySelector('[role=combobox]'), item);
}

function listen() {
  document.addEventListener('click', onClick);
  document.addEventListener('change', onChange);
  document.addEventListener('input', onInput);
  document.addEventListener('keydown', onKeydown);
  document.addEventListener('dragstart', onDragStart);
  document.addEventListener('dragover', onDragOver);
  document.addEventListener('dragleave', onDragLeave);
  document.addEventListener('drop', onDrop);
  document.addEventListener('focusin', onFocusIn);
  document.addEventListener('focusout', onFocusOut);
  document.addEventListener('mousedown', onMouseDown);
  document.addEventListener('contextmenu', onContextMenu);
  document.addEventListener('error', onError, true);
}
