'use strict';
// The Buffs view (redesign/mockup/build.mjs, sectionView, activeView): the sources of the buffs on the
// left, on the right a grid of framed tiles. A click slides a band in under the tile's row with the
// buffs as boxes side by side. Three kinds of section: groups (a tile per group), single buffs under
// headings, mods as the game's cards. "Active" lists everything that is switched on, "Favorites" the buffs
// the user starred (ten to begin with), Incarnon comes from incarnon.js. Every number is the engine's (rules.js, state.js).

/* ---------- shared with incarnon.js: one buff as a box, its settings, its help ---------- */

/* The buffs whose "?" is open (ids). Cleared by Reset. */
const buffHelp = new Set();

/* A sentence ends with a stop. */
const buffStop = (text) => (/[.…!?]$/.test(text) ? text : text + '.');

/* The sentences of a text; a semicolon of the app's own summaries ends a part as well. */
const buffSentences = (text) => String(text == null ? '' : text).replace(/\s+/g, ' ').trim().split(/(?<=[!?;])\s+|(?<=\.)\s+(?=[A-Z0-9(])/).filter(Boolean);

/* A text up to the limit, cut only between sentences. A first sentence longer than the limit stands whole. */
function buffBrief(text, limit = 150) {
  const flat = String(text == null ? '' : text).replace(/\s+/g, ' ').trim();
  if (flat.length <= limit) return flat;
  let out = '';
  for (const part of buffSentences(flat)) {
    const next = out ? out + ' ' + part : part;
    if (out && next.length > limit) break;
    out = next;
    if (out.length > limit) break;
  }
  return buffStop(out.replace(/;$/, ''));
}

/* "Not modelled: ..." as one quiet sentence: the first sentence of the first note, the rest behind the question mark. Empty without notes. */
function buffQuiet(notes) {
  if (!notes || !notes.length) return '';
  const parts = buffSentences(notes[0]);
  const more = notes.length > 1 || parts.length > 1;
  return 'Not modelled: ' + buffStop(parts[0].replace(/;$/, '')) + (more ? ' More behind the question mark.' : '');
}

/* A condition as a switch label: whole when short, else its first clause; the whole text is behind the question mark. */
function buffCondLabel(text) {
  if (text.length <= 64) return text;
  const first = buffSentences(text)[0].replace(/[;.]$/, '');
  return first.length <= 64 && first.length < text.length ? first : 'Condition met';
}

/* The effects an entry has right now with its settings (choices, stacks, rank, strength), as the calculation takes them. */
const buffEffects = (entry, st, ctx) => expandEntry(entry, st, ctx).filter((f) => !f.special && f.stat !== 'info' && typeof f.value === 'number' && isFinite(f.value));

/* What the entry says of itself, without the wiki notes behind it, its X/Y/Z filled in for the selected weapon. */
function buffDescription(entry) {
  const own = entry.variants && entry.variants[curWeapon().name];
  const units = entry.variantUnits || {};
  const words = descText(entry.description).split(' | Wiki notes:')[0].split('\n')[0];
  return times(words.replace(/\b([XYZ])\b/g, (m, key) => {
    const v = own && own[key];
    return typeof v !== 'number' ? m : units[key] === 'fraction' ? fmtNum(v * 100) + '%' : units[key] === 'multiplier' ? '×' + fmtNum(v) : fmtNum(v);
  }));
}

/* One line of what an entry does. Where rank or stacks scale it and it is on, the finished effects (what the calculation takes); else the app's own summary. */
function buffSentence(entry, st, ctx) {
  if (st.on && (entry.maxRank > 0 || analyze(entry).stacks.length)) {
    const effects = buffEffects(entry, st, ctx);
    if (effects.length) return times(effects.map((f) => statLabel(f.stat) + ' ' + fmtStatValue(f.stat, f.value, f)).join('; '));
  }
  return times(summarize(entry, curWeapon().name, st, ctx));
}

/* A name without the note the app puts behind it in brackets. */
const buffPlain = (name) => String(name).replace(/ \(.*$/, '');

/* The class of a picture of the wiki: a black line drawing is turned white, a photo fills its cell. */
const buffFit = (image, place) => place + (image && image.invert ? ' ' + place + '--invert' : '') + (image && image.cover ? ' ' + place + '--cover' : '');

/* Where a group's picture serves for a buff that has none of its own (the box shows what the group shows). */
const BUFF_GROUP_FALLBACK = new Set(['shard', 'set', 'blessing', 'other']);

/* The picture of one buff: its own, else its group's where that makes sense. null without a loadable one. */
function buffArt(entry) {
  const own = art('buff', entry.id);
  if (own && own.url && !brokenArt.has(own.url)) return own;
  if (!BUFF_GROUP_FALLBACK.has(entry.source)) return null;
  const group = art('group', entry.source + '|' + entry.group);
  if (!group) return null;
  const url = entry.source === 'shard' && /^Tauforged/.test(entry.name) && group.tauforged ? group.tauforged : group.url;
  return url && !brokenArt.has(url) ? { url, invert: group.invert, cover: group.cover } : null;
}

const BUFF_WHERE = { ability: 'Warframe abilities', augment: 'Warframe abilities', passive: 'Warframe abilities', invigoration: 'Helminth', debuff: 'Enemy debuffs', arcane: 'Arcanes', incarnon: 'Incarnon' };
const buffWhere = (entry) => (BUFF_WHERE[entry.source] || SRC_LABEL[entry.source] || entry.source) + ' / ' + entry.group;

/* The state of an entry as it stands; an entry never touched gets a fresh one that is not stored (render stays pure). */
function buffState(entry) {
  const stored = S.sel[entry.id];
  return stored && typeof stored === 'object' ? stored : newSt(entry);
}

/* What a buff that is on is worth, as its first effect: "+50%", "×3". Empty when nothing of it applies right now. */
function buffValue(entry, st, ctx) {
  const first = buffEffects(entry, st, ctx)[0];
  return first ? times(fmtStatValue(first.stat, first.value, first)) : '';
}

/* The settings of a buff that is on: choices, conditions, stacks, amount, override, caster. */
function buffControls(entry, st, ctx) {
  const id = entry.id;
  const an = analyze(entry);
  const path = (p) => ({ 'data-id': id, 'data-path': p });
  const out = [];
  const choiceControl = (c) => {
    const chosen = choiceOf(entry, st, c.key);
    return c.options.length <= 4
      ? control(c.label, segment(c.label, c.options, chosen, { action: 'entry-field', attrs: path('ch.' + c.key) }))
      : selectField(c.label, c.options, chosen, { action: 'entry-field', key: `${id}:ch:${c.key}`, attrs: path('ch.' + c.key) });
  };
  const condControl = (c) => {
    const auto = c.kind ? AUTO_LABEL[c.kind] : null;
    return toggle('Active: ' + buffCondLabel(c.text) + (auto ? ` (also automatic with ${auto})` : ''), !!st.c[c.text], { action: 'entry-field', key: `${id}:c:${c.text}`, attrs: path('c.' + c.text) });
  };
  const stackControl = (sp) => {
    const current = st.s[sp.key] == null ? sp.def : st.s[sp.key];
    /* a set bonus: the typed number counts the Warframe pieces; the equipped weapon pieces of the set are added by the calculation (default 0) */
    const label = entry.setOf ? 'Warframe pieces of the set (equipped weapon mods count too)' : String(sp.label).replace(/^./, (c) => c.toUpperCase());
    return sp.max != null
      ? control(label, stepper(label, `${current} / ${sp.max}`, { action: 'entry-field', value: current, min: 0, max: sp.max, attrs: path('s.' + sp.key) }))
      : numberField(label, current, '', { action: 'entry-field', key: `${id}:s:${sp.key}`, min: 0, step: 1, attrs: { ...path('s.' + sp.key), 'data-type': 'number' } });
  };
  for (const c of entry.choices || []) if (!c.aug) out.push(choiceControl(c));
  /* The augments: one switch each; while it is on, its own choices, conditions and stacks follow it. An item that several augments share stands under the first of them that is on. */
  if (entry.augments && entry.augments.length) {
    const rows = [];
    const under = (item, a) => !!item.aug && item.augs.find((k) => augOn(st, k)) === a.key;
    for (const a of entry.augments) {
      rows.push(toggle(a.name + (a.weaponEffect === false ? ' (no weapon effect)' : ''), augOn(st, a.key), { action: 'entry-field', key: `${id}:aug:${a.key}`, attrs: path('aug.' + a.key) }));
      if (!augOn(st, a.key)) continue;
      for (const c of entry.choices || []) if (c.aug === a.key) rows.push(choiceControl(c));
      for (const c of an.conds) if (under(c, a)) rows.push(condControl(c));
      for (const sp of an.stacks) if (under(sp, a)) rows.push(stackControl(sp));
    }
    out.push(`<div class="control"><span class="control__label">Augments</span><div class="augments">${rows.join('')}</div></div>`);
  }
  for (const c of an.conds) if (!c.aug) out.push(condControl(c));
  if (entry.maxRank > 0) {
    const rank = st.rank == null ? entry.maxRank : clamp(Number(st.rank) || 0, 0, entry.maxRank);
    out.push(control('Rank', stepper('rank', `${rank} / ${entry.maxRank}`, { action: 'entry-field', value: rank, min: 0, max: entry.maxRank, attrs: path('rank') })));
  }
  if (entry.powerStack) {
    const ps = entry.powerStack;
    out.push(toggle(ps.toggle, !!st.ps, { action: 'entry-field', key: `${id}:ps`, attrs: path('ps') }));
    out.push(numberField(ps.label, st.pn == null ? ps.default : st.pn, '', { action: 'entry-field', key: `${id}:pn`, min: 1, max: ps.max, step: 1, disabled: !st.ps, attrs: { ...path('pn'), 'data-type': 'number' } }));
  }
  for (const sp of an.stacks) if (!sp.aug) out.push(stackControl(sp));
  if (isAura(entry)) {
    const guidance = entry.id === 'aura-aura-melee-guidance';
    const count = an.stacks.length ? stackCount(an.stacks[0], st) : 1;
    const allies = Math.max(0, count - (!guidance && st.mine && count >= 1 ? 1 : 0));
    if (!guidance) out.push(toggle('My Aura', !!st.mine, { action: 'entry-field', key: `${id}:mine`, attrs: path('mine') }));
    out.push(toggle('Coaction Drift', !!(S.buffs && S.buffs.cd), { action: 'field', key: `${id}:cd`, attrs: { 'data-path': 'buffs.cd' } }));
    out.push(numberField('Allies with Coaction Drift', clamp(Math.floor(Number(st.cda)) || 0, 0, allies), '', { action: 'entry-field', key: `${id}:cda`, min: 0, max: allies, step: 1, disabled: allies === 0, attrs: { ...path('cda'), 'data-type': 'number' } }));
  }
  if (an.hasRL) {
    out.push(numberField('Explosion radius lost', st.rl == null ? 1 : st.rl, 'm', { action: 'entry-field', key: `${id}:rl`, min: 0, step: 0.1, attrs: { ...path('rl'), 'data-type': 'number' } }));
  }
  if (entry.variable) {
    const amount = Math.round((st.f == null ? 1 : st.f) * 100);
    out.push(`<label class="control"><span class="control__label">Amount</span><span class="control__row"><input class="slider" type="range" min="0" max="100" step="1"${attrs({ value: amount, 'data-action': 'buffs-amount', 'data-id': id, 'data-key': `${id}:f` })}><output class="num">${amount}%</output></span></label>`);
  }
  const headline = headlineOf(entry, curWeapon().name, st);
  if (headline) {
    const multiplier = multOverride(entry, headline);
    out.push(numberField(multiplier ? 'In-game multiplier' : 'Value override (as shown in game)', st.ov == null ? '' : st.ov, multiplier ? '×' : headline.pct ? '%' : '', {
      action: 'entry-field', key: `${id}:ov`, step: multiplier ? 0.01 : 'any', min: multiplier ? 1 : null,
      placeholder: multiplier ? multPlaceholder(entry, st, ctx) : fmtNum((headline.pct ? 100 : 1) * headlineShown(entry, headline, st, ctx)), attrs: { ...path('ov'), 'data-type': 'number' }
    }));
  }
  if (['ability', 'augment', 'passive', 'debuff'].includes(entry.source)) {
    out.push(control('Caster', segment('Caster', [['me', 'Me'], ['ally', 'Ally']], st.who === 'ally' ? 'ally' : 'me', { action: 'entry-field', attrs: path('who') })));
    if (st.who === 'ally' && hasStrengthEffect(entry, st)) {
      out.push(numberField('Caster strength', st.as == null ? '' : st.as, '%', { action: 'entry-field', key: `${id}:as`, min: 0, max: 1000, step: 1, placeholder: '100', attrs: { ...path('as'), 'data-type': 'number' } }));
    }
  }
  return out;
}

/* What a buff's "?" opens: the full sentence, the description, the notes of the app, what is not modelled. */
function buffDetail(entry, fit, summary) {
  const lines = [];
  const seen = new Set();
  const add = (kind, text) => {
    const line = times(String(text || '').trim());
    if (!line || seen.has(line)) return;
    seen.add(line);
    lines.push(`<p${kind ? ` class="${kind}"` : ''}>${esc(line)}</p>`);
  };
  add('', summary);
  for (const line of descText(entry.description).split('\n')) add('', line);
  for (const bit of entryNotes(entry, fit)) add('note', bit);
  /* A condition too long for its switch label stands whole here, unless a line above already says it. */
  for (const c of analyze(entry).conds) {
    if (buffCondLabel(c.text) !== c.text && ![...seen].some((line) => line.includes(times(c.text)))) add('note', 'Condition: ' + c.text);
  }
  for (const note of entry.notModelled || []) add('note', 'Not modelled: ' + note);
  for (const a of entry.augments || []) {
    add('', a.name + ' (augment): ' + (a.description || (a.weaponEffect === false ? 'No weapon effect.' : '')));
    for (const note of a.notModelled || []) add('note', 'Not modelled: ' + note);
  }
  return `<div class="ability__detail" id="help-${esc(entry.id)}">${lines.join('')}</div>`;
}

/* The star of a buff, in the top right corner of its box, tile or card: filled when it is in the Favorites section, an outline when not. */
const STAR_ICON = '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/></svg>';
const buffStar = (entry, place = '') => {
  const on = isFavorite(entry.id);
  const label = on ? 'Remove ' + entry.name + ' from Favorites' : 'Add ' + entry.name + ' to Favorites';
  return `<button class="star${place ? ' ' + place : ''}" type="button" aria-pressed="${on}" aria-label="${esc(label)}" title="${esc(label)}" data-action="buffs-star" data-value="${esc(entry.id)}">${STAR_ICON}</button>`;
};

/* The same toggle with words on it, in the opened detail of a box. */
const buffStarButton = (entry) => {
  const on = isFavorite(entry.id);
  const label = on ? 'Remove from Favorites' : 'Add to Favorites';
  return `<button class="btn btn--sm btn--ghost star-button" type="button" aria-pressed="${on}" aria-label="${esc(label + ': ' + entry.name)}" data-action="buffs-star" data-value="${esc(entry.id)}">${STAR_ICON}${label}</button>`;
};

/* The "?" of a buff or perk: opens and closes its detail in place. */
const buffHint = (entry, open, place = '') =>
  `<button class="hint${place ? ' ' + place : ''}" type="button" aria-expanded="${open}"${attrs({ 'aria-controls': open ? 'help-' + entry.id : null, 'data-action': 'buffs-help', 'data-value': entry.id })} aria-label="More about ${esc(entry.name)}">${icon('help')}</button>`;

/* One buff as a box: switch, picture, name, what it is worth, then its settings while it is on. */
function buffBox(entry, { image, where } = {}) {
  const art0 = image === undefined ? buffArt(entry) : image;
  const st = buffState(entry);
  const fit = entryState(entry);
  const an = analyze(entry);
  const forms = entry.incarnonFormStats && entry.incarnonFormStats.length ? entry.incarnonFormStats : null;
  const modelled = an.fx.length > 0 || !!forms;
  const on = !!st.on;
  const ctx = summaryCtx();
  let text;
  if (forms) text = 'Tick when the weapon is in Incarnon Form. Adds: ' + forms.map((f) => f.text).join('; ');
  else if (an.fx.length) text = buffSentence(entry, st, ctx);
  else text = buffDescription(entry);
  text = times(text);
  const shown = buffBrief(text, modelled ? 200 : 150);
  const open = buffHelp.has(entry.id);
  const href = wikiHref(entry.wiki);
  const value = on && modelled ? buffValue(entry, st, ctx) : '';
  const name = entry.source === 'shard' ? entry.name.replace(/^(Tauforged )?\w+ Archon Shard: /, '$1') : entry.name;
  const notes = entry.notModelled || [];
  const quiet = !modelled
    ? 'Not modelled: this has no effect on the numbers.'
    : buffQuiet(notes);
  /* An entry with no effect of its own still names its augments (they are described behind the question mark). */
  const augNote = !modelled && entry.augments && entry.augments.length ? 'Augments: ' + entry.augments.map((a) => a.name).join(', ') + '.' : '';
  return `<article class="panel ability${modelled ? '' : ' ability--plain'}" data-key="box-${esc(entry.id)}" data-on="${on}" data-context="buffs-star" data-value="${esc(entry.id)}"${attrs({ 'data-fit': fit === 'yes' ? null : fit })}>
          ${modelled ? `<input class="switch" type="checkbox"${attrs({ checked: on, disabled: fit !== 'yes' && !on, 'data-action': 'entry-on', 'data-id': entry.id, 'aria-label': entry.name })}>` : ''}
          <h3 class="ability__name">${art0 ? picture(art0.url, buffFit(art0, 'ability__icon')) : ''}${esc(name)}</h3>
          ${value ? `<span class="ability__value">${esc(value)}</span>` : ''}
          ${buffStar(entry, 'star--corner')}
          <div class="ability__body">
            ${where ? `<p class="note">${esc(where)}</p>` : ''}
            <p>${esc(shown)} ${buffHint(entry, open)}${href ? ` <a href="${esc(href)}" target="_blank" rel="noopener noreferrer">Wiki</a>` : ''}</p>
            ${fit === 'yes' ? '' : '<p class="note">Does not apply to this weapon.</p>'}
            ${open ? buffDetail(entry, fit, shown === text ? '' : text) : ''}
            ${open ? `<p class="ability__fav">${buffStarButton(entry)}</p>` : ''}
            ${on && modelled ? `<div class="ability__controls">${buffControls(entry, st, ctx).join('')}</div>` : ''}
            ${quiet ? `<p class="note">${esc(quiet)}</p>` : ''}
            ${augNote ? `<p class="note">${esc(augNote)}</p>` : ''}
          </div>
        </article>`;
}

{
  const COLS = 8;
  const CARD_COLS = 4;
  const SEARCH_MAX = 100;
  const VEHICLES = ['Atomicycle', 'Bonewidow', 'Voidrig', 'Odonata'];
  /* Warframes by name, then the Helminth, then the vehicles the app lists with them at the end. */
  const frameRank = (group) => (VEHICLES.includes(group) ? 2 : group === 'Helminth' ? 1 : 0);
  const framesFirst = (a, b) => frameRank(a) - frameRank(b) || a.localeCompare(b);
  const byName = (a, b) => a.localeCompare(b);

  /*
    The sources, in the order of the list. `groups`: a tile per group that opens the group's buffs; `items`: a tile
    per buff, under the headings of `heads`; `cards`: mods as the game's cards. Active, Favorites and Incarnon have
    no sources of their own.
  */
  const SECTIONS = [
    { id: 'active', name: 'Active' },
    { id: 'favorites', name: 'Favorites', kind: 'items' },
    null,
    { id: 'abilities', name: 'Warframe abilities', kind: 'groups', sources: ['ability', 'augment', 'passive', 'invigoration'], sort: framesFirst },
    { id: 'debuffs', name: 'Enemy debuffs', kind: 'groups', sources: ['debuff'], sort: framesFirst },
    { id: 'arcanes', name: 'Arcanes', kind: 'items', sources: ['arcane'], heads: ['Primary', 'Bow', 'Shotgun', 'Secondary', 'Kitgun', 'Melee', 'Zaw', 'Warframe', 'Operator', 'Amp', 'Tektolyst Artifacts'] },
    { id: 'incarnon', name: 'Incarnon', sources: ['incarnon'] },
    null,
    { id: 'shards', name: 'Archon shards', kind: 'groups', sources: ['shard'] },
    { id: 'auras', name: 'Auras', kind: 'cards', sources: ['aura'] },
    { id: 'missions', name: 'Blessings and mission buffs', kind: 'groups', sources: ['blessing', 'other'] },
    { id: 'companions', name: 'Companions', kind: 'groups', sources: ['companion'], sort: byName },
    { id: 'decrees', name: 'Decrees', kind: 'items', sources: ['decree'], heads: ['Duviri Decree', 'Spiteful', 'Drifter Intrinsics'] },
    { id: 'focus', name: 'Focus', kind: 'groups', sources: ['focus'], sort: byName },
    { id: 'sets', name: 'Mod sets', kind: 'groups', sources: ['set'] },
    { id: 'mods', name: 'Warframe and squad mods', kind: 'cards', sources: ['mod', 'squad'] }
  ];
  const SECTION = new Map(SECTIONS.filter(Boolean).map((section) => [section.id, section]));
  /* Where the old tabs lead: the view opens on the section the saved tab names. */
  const FROM_TAB = { abilities: 'abilities', debuffs: 'debuffs', arcanes: 'arcanes', incarnon: 'incarnon', other: 'shards' };

  /* What only lasts until the next click: the text in the search field. */
  let search = '';
  /* The line under the Favorites tiles after a press on "Add favorites". */
  let favHint = false;

  /* 'common' is what older saved choices call the Favorites section. */
  const sectionId = () => {
    const saved = S.ui['buffs.section'] === 'common' ? 'favorites' : S.ui['buffs.section'];
    return SECTION.has(saved) ? saved : FROM_TAB[S.tab] || 'abilities';
  };
  const openKey = (section) => 'buffs.open.' + section.id;
  const visible = (entry) => entryState(entry) !== 'hide';
  const entriesOf = (section) => {
    if (!section._all) section._all = DATA.buffs.filter((entry) => section.sources.includes(entry.source));
    return section._all;
  };
  const favoriteEntries = () => favoriteIds().map((id) => ({ entry: IDX.entry.get(id), label: commonLabel(id) || (IDX.entry.get(id) || {}).name })).filter((item) => item.entry && visible(item.entry));

  /* ---------- the list of sources ---------- */

  function sectionCount(section, active) {
    if (section.id === 'active') return active.length;
    if (section.id === 'favorites') return favoriteIds().filter((id) => isOn(IDX.entry.get(id) || {})).length;
    return active.filter((entry) => section.sources.includes(entry.source)).length;
  }

  function navMarkup(current) {
    const active = activeEntries();
    return `<nav class="nav" aria-label="Buff sources">${SECTIONS.map((section) => {
      if (!section) return '<span class="nav__gap"></span>';
      const count = sectionCount(section, active);
      return `<button class="nav__item" type="button" data-key="nav-${section.id}" data-action="ui" data-ui="buffs.section" data-value="${section.id}"${section.id === current && !search.trim() ? ' aria-current="true"' : ''}>${esc(section.name)}${count ? `<span class="nav__count">${count} on</span>` : ''}</button>`;
    }).join('')}</nav>`;
  }

  /* ---------- strength and search ---------- */

  function strengthMarkup() {
    const total = lastModel ? lastModel.strength : null;
    const bonus = total && (Math.abs(total.add) > 1e-9 || Math.abs(total.mul - 1) > 1e-9);
    const shown = total ? fmtNum(total.total * 100, 1) + '%' : fmtNum(Number(S.buffs.strength) || 0, 1) + '%';
    let extra = '';
    const pd = IDX.entry.get('aura-aura-power-donation');
    if (pd && isOn(pd)) {
      const ctx = Object.assign(buildCtx(), { strength: total ? total.total : 1 });
      const share = entryStrengthAdd(pd, getSt(pd), ctx) * 100;
      extra += control('Power Donation', `<span class="strength__value">${esc(`${share >= 0 ? '+' : '-'}${fmtNum(Math.abs(share), 1)}%`)}</span>`);
    }
    if (S.buffs.cd) extra += control('Coaction Drift', '<span class="strength__value">ON</span>');
    return `<div class="strength">
      ${numberField('Your ability strength', S.buffs.strength, '%', { action: 'field', key: 'strength', min: 0, step: 1, attrs: { 'data-path': 'buffs.strength', 'data-type': 'number' } })}
      ${control('Strength in use', `<span class="strength__value" title="${esc(bonus ? `Base ${fmtNum(Number(S.buffs.strength) || 0, 1)}% plus ${fmtNum(total.add * 100, 1)}% from selected bonuses, ×${fmtNum(total.mul, 3)} from multipliers` : 'No strength bonus selected')}">${esc(shown)}</span>`)}
      ${extra}
      ${searchField('Search all buffs', 'strength__end', { action: 'buffs-search', key: 'buffs-search', value: search, attrs: { 'data-keys': 'buffs-search-key' } })}
    </div>`;
  }

  function searchMarkup() {
    const query = search.trim();
    const found = searchEntries(query);
    const shown = found.slice(0, SEARCH_MAX);
    const line = found.length
      ? found.length > shown.length ? `Showing the first ${shown.length} of ${found.length} matches. Keep typing to narrow.` : `${found.length} ${found.length === 1 ? 'match' : 'matches'}.`
      : `No buff matches "${query}" for this weapon.`;
    return `<div class="section"><p class="note">${esc(line)}</p>${shown.length ? `<div class="abilities">${shown.map((entry) => buffBox(entry, { where: buffWhere(entry) })).join('')}</div>` : ''}</div>`;
  }

  /* ---------- tiles, band, grid ---------- */

  function tile(section, { key, name, image, on, open }) {
    const picturePart = image && image.url && !brokenArt.has(image.url) ? picture(image.url, buffFit(image, 'tile__picture')) : '';
    return `<button class="tile" type="button" aria-expanded="${open}"${attrs({ 'aria-controls': open ? 'drawer' : null, 'data-key': `tile-${section.id}-${key}`, 'data-action': 'ui', 'data-ui': openKey(section), 'data-value': open ? '' : key })}><span class="tile__plate">${picturePart}</span><span class="tile__name">${esc(name).replace(/\//g, '/<wbr>')}</span>${on ? `<span class="tile__count">${on} on</span>` : ''}</button>`;
  }

  /* A tile of one buff with its star in the corner (the star is no part of the tile's button) and the right-click for the favorite. */
  const buffTile = (section, item) => `<div class="tilecell" data-key="cell-${section.id}-${esc(item.entry.id)}" data-context="buffs-star" data-value="${esc(item.entry.id)}">${tile(section, { key: item.entry.id, name: item.label, image: buffArt(item.entry), on: isOn(item.entry) ? 1 : 0, open: item.entry.id === (S.ui[openKey(section)] || '') })}${buffStar(item.entry, 'star--corner')}</div>`;

  /* The last tile of the Favorites section: it takes the user to the search, where every buff has its star. */
  const addTile = () => `<button class="tile tile--add" type="button" data-key="favorites-add" data-action="buffs-add-favorite"><span class="tile__plate">${icon('plus')}</span><span class="tile__name">Add favorites</span></button>`;

  /* The band under the row of the chosen tile; Escape closes it and puts the focus back on the tile. */
  function drawer(section, title, key, column, boxes) {
    return `<section class="drawer" id="drawer" style="--at: ${column}" aria-label="${esc(title)}" data-keys="buffs-key" data-ui="${openKey(section)}" data-tile="tile-${section.id}-${esc(key)}">
          <div class="drawer__head">
            <h2 class="heading drawer__title">${esc(title)}</h2>
            <button class="btn btn--ghost btn--sm btn--icon" type="button" aria-label="Close ${esc(title)}" data-action="ui" data-ui="${openKey(section)}" data-value="">${icon('x')}</button>
          </div>
          <div class="abilities">
            ${boxes.join('')}
          </div>
        </section>`;
  }

  /* The cells of a grid with the band put in after the row of the chosen one. */
  function grid(cells, openAt, band, cols, kind = '') {
    const all = cells.slice();
    if (openAt >= 0) all.splice(Math.min(all.length, (Math.floor(openAt / cols) + 1) * cols), 0, band((openAt % cols) + 1));
    return `<div class="tiles${kind ? ' tiles--' + kind : ''}" style="--cols: ${cols}">${all.join('')}</div>`;
  }

  /* A mod of a buff as the game's card; a press on it opens its band. */
  function card(section, entry, open, twice) {
    const own = art('buff', entry.id) || {};
    const facts = own.card || {};
    const aura = facts.drain < 0;
    const drain = Number.isFinite(facts.drain) ? (aura ? '+' + (facts.maxRank - facts.drain) : facts.drain + facts.maxRank) : '';
    /* The note in brackets stays where two cards of the section would otherwise carry the same name. */
    const name = twice ? entry.name : buffPlain(entry.name);
    const on = isOn(entry);
    return modCard({
      name,
      mod: { maxRank: facts.maxRank != null ? facts.maxRank : entry.maxRank || 0, polarity: facts.polarity, rarity: facts.rarity, type: facts.type || '', drain: facts.drain },
      picture: own.url && !brokenArt.has(own.url) ? own.url : '',
      lines: [esc(buffBrief(descText(entry.description).split(' | Wiki notes:')[0], 90))],
      drain,
      figure: on ? 'On' : '',
      selected: open,
      attrs: { 'data-key': `card-${section.id}-${entry.id}`, 'data-context': 'buffs-star', 'data-value': entry.id },
      extra: buffStar(entry, 'star--corner'),
      pick: { label: name + (on ? ', on' : ''), attrs: { 'aria-expanded': String(open), 'data-key': `tile-${section.id}-${entry.id}`, 'data-action': 'ui', 'data-ui': openKey(section), 'data-value': open ? '' : entry.id } }
    });
  }

  /* ---------- the three kinds of section ---------- */

  function groupsBody(section) {
    const entries = entriesOf(section).filter(visible);
    if (!entries.length) return '<p class="note">Nothing in this section applies to the selected weapon.</p>';
    const groups = [...new Set(entries.map((entry) => entry.group))];
    if (section.sort) groups.sort(section.sort);
    const chosen = S.ui[openKey(section)] || '';
    const cells = groups.map((group) => {
      const own = entries.filter((entry) => entry.group === group);
      let image = null;
      for (const entry of own) {
        const found = art('group', entry.source + '|' + entry.group);
        if (found && found.url && !brokenArt.has(found.url)) { image = found; break; }
      }
      return tile(section, { key: group, name: group, image, on: own.filter(isOn).length, open: group === chosen });
    });
    const band = (column) => drawer(section, chosen, chosen, column, entries.filter((entry) => entry.group === chosen).map((entry) => buffBox(entry)));
    return grid(cells, groups.indexOf(chosen), band, COLS);
  }

  function itemsBody(section) {
    const favorites = section.id === 'favorites';
    const hint = favorites && favHint ? '<p class="note" role="status">Search for a buff and click its star</p>' : '';
    const items = favorites ? favoriteEntries() : entriesOf(section).filter(visible).map((entry) => ({ entry, label: entry.name }));
    if (favorites && !items.length) {
      const empty = favoriteIds().length ? 'None of your favorites applies to the selected weapon.' : 'No favorites yet. Use the star on any buff to add it here.';
      return `<div class="section"><p class="note">${empty}</p>${grid([addTile()], -1, null, COLS)}${hint}</div>`;
    }
    if (!items.length) return '<p class="note">Nothing in this section applies to the selected weapon.</p>';
    const chosen = S.ui[openKey(section)] || '';
    let heads = [null];
    if (section.heads) {
      const present = [...new Set(items.map((item) => item.entry.group))];
      heads = [...section.heads.filter((head) => present.includes(head)), ...present.filter((group) => !section.heads.includes(group)).sort(byName)];
    }
    const parts = heads.map((head) => {
      const own = head ? items.filter((item) => item.entry.group === head) : items;
      const at = own.findIndex((item) => item.entry.id === chosen);
      const cells = own.map((item) => buffTile(section, item));
      if (favorites) cells.push(addTile());
      const band = (column) => drawer(section, own[at].entry.name, chosen, column, [buffBox(own[at].entry)]);
      return `${head ? `<h3 class="subhead">${esc(head)}</h3>` : ''}${grid(cells, at, band, COLS)}`;
    });
    return `<div class="section">${section.id === 'arcanes' ? warningMarkup() : ''}${parts.join('')}${hint}</div>`;
  }

  function cardsBody(section) {
    const entries = entriesOf(section).filter(visible);
    if (!entries.length) return '<p class="note">Nothing in this section applies to the selected weapon.</p>';
    const chosen = S.ui[openKey(section)] || '';
    const at = entries.findIndex((entry) => entry.id === chosen);
    const plain = entries.map((entry) => buffPlain(entry.name));
    const cells = entries.map((entry, i) => card(section, entry, entry.id === chosen, plain.indexOf(plain[i]) !== plain.lastIndexOf(plain[i])));
    const band = (column) => drawer(section, entries[at].name, chosen, column, [buffBox(entries[at])]);
    return grid(cells, at, band, CARD_COLS, 'cards');
  }

  const warningMarkup = () => {
    const warning = arcaneWarning();
    return warning ? `<p class="note note--danger">${esc(warning)}</p>` : '';
  };

  /* Everything that is switched on, as boxes side by side. */
  function activeBody() {
    const list = activeEntries();
    if (!list.length) return '<p class="note">Nothing is switched on. Pick a source on the left, open a tile and switch a buff on.</p>';
    return `<div class="section">${warningMarkup()}<div class="abilities">${list.map((entry) => buffBox(entry, { where: buffWhere(entry) })).join('')}</div></div>`;
  }

  function bodyOf(section) {
    if (section.id === 'active') return activeBody();
    if (section.id === 'incarnon') return incarnonView();
    if (section.kind === 'groups') return groupsBody(section);
    if (section.kind === 'cards') return cardsBody(section);
    return itemsBody(section);
  }

  function render() {
    const section = SECTION.get(sectionId());
    return `    ${strengthMarkup()}
    <div class="browser">
      ${navMarkup(section.id)}
      ${search.trim() ? searchMarkup() : bodyOf(section)}
    </div>`;
  }

  defineActions({
    'buffs-search': (value) => { search = value == null ? '' : String(value); favHint = false; redraw(); },
    /* The "Add favorites" tile: the hint appears and the search field takes the focus. */
    'buffs-add-favorite': () => {
      favHint = true;
      redraw();
      const field = Array.from(document.querySelectorAll('[data-key="buffs-search"]'))[0];
      if (field) field.focus();
    },
    'buffs-search-key': (key, el) => { if (key === 'Escape' && search) { search = ''; el.value = ''; redraw(); } },
    'buffs-star': (id) => toggleFavorite(id),
    'buffs-help': (id) => { if (buffHelp.has(id)) buffHelp.delete(id); else buffHelp.add(id); redraw(); },
    /* The slider runs 0 to 100; the state keeps 0 to 1. */
    'buffs-amount': (value, el) => setEntryField(el.dataset.id, 'f', (Number(value) || 0) / 100),
    'buffs-key': (key, el) => {
      if (key !== 'Escape') return;
      const tileKey = el.dataset.tile;
      setUi(el.dataset.ui, '');
      const back = Array.from(document.querySelectorAll('[data-key]')).find((node) => node.dataset.key === tileKey);
      if (back) back.focus();
    }
  });

  registerView('buffs', {
    render,
    reset() { search = ''; favHint = false; buffHelp.clear(); }
  });
}
