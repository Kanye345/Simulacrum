'use strict';
// The game's own pieces, as markup: the mod card, an empty slot, the arcane, the damage
// type signs (redesign/mockup/cards.mjs, now fed from the app's data).
//
// Nothing here is drawn for this project. The card is the one built for Cinxia's build
// planner (css/gamecard.css): Overframe's card rules on the game's frame parts in
// img/modFrames. Pictures come from art.js. The damage type signs are glyphs of Overframe's
// WarframeIcons font and plain Unicode characters, as Overframe sets them
// (img/damage-icons.json). The polarity signs are the user's drawings (img/polarities),
// inlined below so that they take the colour of the text around them.

const hue = (name) => `--hue: var(--${name})`;
const typeHue = (type) => hue('dt-' + String(type).toLowerCase().split(' ')[0]);

const DAMAGE_SIGNS = {
  impact: '\u{EA11}',
  puncture: '\u{EA14}',
  slash: '\u{EA18}',
  viral: '\u{EA19}',
  gas: '\u{EA10}',
  corrosive: '\u{EA0B}',
  tau: '\u{EA17}',
  heat: '\u{1F525}',
  cold: '\u{2744}',
  toxin: '\u{1F571}',
  electricity: '\u{26A1}',
  blast: '\u{1F4A5}',
  magnetic: '\u{1F9F2}',
  radiation: '\u{2622}'
};

/* Bind, Marrow and Rend (Update 45) have no glyph in the font: the wiki icons (white on transparent, 365 x 365) are shown as pictures, loaded like the other wiki pictures.
   A picture that fails to load is dropped by ui.js (onError, brokenArt) and the type keeps its name. */
const WIKI_SIGNS = {
  bind: 'https://wiki.warframe.com/images/IconBind%28xWhite%29.png?9c2c3',
  marrow: 'https://wiki.warframe.com/images/IconMarrow%28xWhite%29.png?72112',
  rend: 'https://wiki.warframe.com/images/IconRend%28xWhite%29.png?020af'
};

/* The sign of a damage type in the colour the bars use for it; nothing where the game's font has none. */
function sign(type) {
  const key = String(type).toLowerCase().split(' ')[0];
  const url = WIKI_SIGNS[key];
  if (url) return brokenArt.has(url) ? '' : `<img class="sign sign--pic" src="${esc(url)}" width="16" height="16" alt="" loading="lazy">`;
  const character = DAMAGE_SIGNS[key];
  return character ? `<i class="wfic sign" style="${typeHue(type)}" aria-hidden="true">${character}</i>` : '';
}

/* A damage type: its sign, its name (or `label`), and a value behind it. */
function typeMark(type, value, label) {
  return `<span class="mark">${sign(type)}${esc(label || type)}${value === undefined ? '' : ` <span class="mark__value">${esc(value)}</span>`}</span>`;
}

/* A colour key for a bar segment (enemy pools); `style` is a hue() of a token. */
function mark(label, value, style) {
  return `<span class="mark"><span class="swatch" style="${style}"></span>${esc(label)}${value === undefined ? '' : ` <span class="mark__value">${esc(value)}</span>`}</span>`;
}


/* viewBox and inner markup of each polarity drawing, generated from img/polarities/<name>_Pol(xBlack).svg. */
const POLARITY_SVG = {
  Madurai: ['0 0 50 50', '<path d="m 10.59322,45.127118 0.635593,-29.449152 c 0,0 -2.3305077,-2.542373 -5.5084737,-4.025424 C 13.559322,8.2627119 19.915254,4.8728813 19.915254,4.8728813 l 0.211865,18.6440677 c 8.68644,-6.991526 16.313559,-13.9830507 16.313559,-13.9830507 5.932204,-1.2711865 9.322034,5.2966097 9.322034,5.2966097 0,0 -26.483051,7.415255 -35.169492,30.29661 z"/>'],
  Naramon: ['0 0 50 50', '<path d="m 10.242086,35.426443 c 0,0 -2.7932962,-7.44879 -6.8901312,-15.642458 l 20.6703922,-0.558659 15.828677,-0.18622 0.744879,-5.027933 3.165736,7.63501 3.351955,6.89013 -22.346368,0.186219 -12.849162,-0.186219 z"/>'],
  Penjaga: ['0 0 50 50', '<path d="m 30.528858,39.849889 c 0,0 -7.44879,2.793296 -15.642457,6.890131 L 14.327742,26.069628 14.141522,10.240951 9.1135894,9.4960727 l 7.6350086,-3.165736 6.89013,-3.351955 0.186219,22.3463673 -0.186219,12.849162 z"/> <path d="m 30.167597,31.564245 0,-0.558659 0.18622,-10.893855 11.080074,-4.748603 0.27933,11.824953 z"/>'],
  Umbra: ['0 0 52 52', '<path d="M47.9,1.2c-5.2,1.9-9.3,6.9-9.3,6.9l0,0c2.1,2.2,3.4,5,3.4,8c0,5.9-4.9,10.9-11.5,12.5c0,0,0,0,0,0l0,0 C27.6,26.1,27.9,18,27.9,18c0-1.5-0.7-3.1-1.9-3.1s-1.9,1.6-1.9,3.1c0,0,0.3,8.2-2.6,10.7C14.9,27,10,22.1,10,16.1 c0-3,1.3-5.8,3.4-8c0,0-4.5-5.2-9.4-7C8.6,5.5,7.4,10,6.9,12s-1.7,5-1.3,8.2c0,0,0,0,0-0.1c0,0,0,0,0,0.1c0,7.2,5.7,13.4,13.7,15.6 c0,0.7,0,1.5,0,2.4c0,2.1,0.9,3.7,2.2,4.7v3.3c0,2.5,2,4.6,4.4,4.6s4.4-2.1,4.4-4.6v-3.3c1.4-1,2.2-2.6,2.2-4.7c0-0.9,0-1.7,0-2.4 c8-2.2,13.7-8.4,13.7-15.6c0.4-3.2-0.8-6.3-1.3-8.2S43.4,5.5,47.9,1.2z M28.4,45.2c0,1.6-1.1,3-2.4,3s-2.4-1.3-2.4-3v-5.9 c0-1.6,1.1-3,2.4-3s2.4,1.3,2.4,3V45.2z"/>'],
  Unairu: ['0 0 50 50', '<path d="m 45.24285,24.981603 c -23.070858,-2.696593 -31.010828,0.299621 -31.010828,0.299621 -3.895079,1.947541 -1.94754,13.632779 -1.94754,13.632779 0.125247,4.420632 -3.3480364,1.041886 -3.5954584,0.299622 C 0.14981062,22.43482 12.883725,12.54731 12.883725,12.54731 18.276914,7.3039335 31.759881,7.0043121 31.759881,7.0043121 c 1.198486,2.3969718 -1.498107,4.9437549 -1.498107,4.9437549 -9.438078,4.044891 -5.393187,6.741484 -5.393187,6.741484 16.179561,3.295838 20.374263,6.292052 20.374263,6.292052 z"/>'],
  Vazarin: ['0 0 50 50', '<path d="m 36.652538,6.3559322 c 0,0 -13.559317,0 -31.355928,0.8474576 C 33.262712,25.211865 35.381356,44.279661 35.381356,44.279661 50.211868,27.330509 37.711868,4.0254237 37.711868,4.0254237 Z"/> <path d="m 38.135598,16.949153 -12.500004,0.847458 9.745763,11.440678 c 0,0 4.237291,-5.29661 2.754241,-12.288136 z"/> <path d="M 37.640856,5.1003873 C 36.765017,5.2841879 37.028695,6.7637876 35.901504,6.308675 26.719831,6.602264 17.523026,6.6025768 8.3526715,7.15241 7.5312902,7.0176536 6.7787941,7.9655835 7.6243876,8.5229078 11.40461,11.59298 15.425424,14.356797 18.925202,17.760941 c 7.318042,6.861254 13.4384,15.241864 16.215076,24.977241 0.705891,1.031852 1.741461,-0.291445 2.158368,-0.93601 C 41.62747,35.649636 43.195017,27.881506 42.40768,20.465226 41.853131,15.267761 40.540519,10.085642 38.225966,5.3904595 38.100324,5.1997821 37.878597,5.0560634 37.640856,5.1003873 Z m 0.525938,11.8751657 c 0.841342,4.226753 -0.293565,8.723053 -2.760444,12.237653 -3.277079,-3.736753 -6.494106,-7.526665 -9.656797,-11.35585 4.074873,-0.432813 8.315945,-0.644555 12.417241,-0.881803 z"/> <path d="M 7.0101176,7.2193778 C 6.5475877,7.255502 6.3929253,7.8639901 6.7369076,8.1492846 7.0042471,8.5658337 7.745735,8.3471082 7.6887024,7.8401981 7.6791581,7.5065169 7.3290564,7.2277311 7.0101176,7.2193778 Z"/>'],
  Zenurik: ['0 0 50 50', '<g transform="translate(2.9033123,12.232624)"/> <g transform="translate(2.9033123,12.232624)"> <path d="M -0.29103557,0.1444304 C 1.5711614,5.451692 6.9715343,9.8278559 6.9715343,9.8278559 12.092577,3.8688249 30.621441,6.7552299 30.621441,6.7552299 c 0,0 -6.517691,-8.7523273 -30.91247657,-6.6107995 z"/> <path d="m 11.440807,14.297129 c 1.955307,4.841713 7.91434,9.869646 7.91434,9.869646 8.752327,-6.517691 24.487895,-2.048417 24.487895,-2.048417 0,0 -9.217877,-10.800743 -32.402235,-7.821229 z"/> </g>']
};

/* A polarity drawing; '' for a mod without polarity or a drawing that is missing. */
function polarity(name) {
  const inner = POLARITY_SVG[name];
  return inner ? `<svg viewBox="${inner[0]}" aria-hidden="true">${inner[1]}</svg>` : '';
}

const TAGS = { FREEZE: 'Cold', FIRE: 'Heat', POISON: 'Toxin', SENTIENT: 'Tau', RADIANT: 'Void' };
const tagName = (key) => TAGS[key] || key.charAt(0) + key.slice(1).toLowerCase();

/*
  The text of a mod (written for its top rank) at a lower rank: the numbers of its stats scale by (rank + 1) / (maxRank + 1), as the game's
  card does. Scaled: a number with a "%", a signed or leading "x" multiplier ("+0.6x", "x1.5") and a flat number equal to one of
  the mod's effect values (`values`, at top rank). Left alone: durations and distances (s, sec, m, meters ...), stack limits ("up to 2x",
  "max 5 stacks"), counts, and anything unclear. The top rank (or none) gives the text unchanged. Up to one decimal, no trailing ".0".
*/
function scaleRankText(text, rank, maxRank, values) {
  const source = String(text == null ? '' : text);
  const max = Number(maxRank);
  if (!(max > 0) || rank == null || !(Number(rank) < max)) return source;
  const factor = (Math.max(0, Number(rank) || 0) + 1) / (max + 1);
  const flats = (values || []).filter((v) => typeof v === 'number' && isFinite(v)).map(Math.abs);
  const shown = (n) => String(Math.round(n * factor * 10) / 10);
  return source.replace(/(?<![\d.,A-WYZa-wyz_])(\d+(?:\.\d+)?)(?!,\d)/g, (m, digits, at) => {
    const before = source.slice(0, at);
    const after = source.slice(at + m.length);
    const n = Number(digits);
    if (/^\s?(?:s|sec|secs|seconds?|m|meters?|metres?|min|minutes?)\b/.test(after)) return m;
    if (/\b(?:up to|max(?:imum)?)\s*[x×]?$/i.test(before) || /^\s*(?:stacks?|times|hits|kills|enemies|targets)\b/i.test(after)) return m;
    if (after[0] === '%') return shown(n);
    if (/^[x×](?![A-Za-z])/.test(after)) return /[+\-\u2212]$/.test(before) ? shown(n) : m;
    /* a multiplier "x1.55" scales its part above 1: 1 + (x - 1) x factor (Primed Bane of Grineer rank 0 = x1.05), not x times the factor */
    if (/(?:^|[^A-Za-z])[x×]$/.test(before)) return n >= 1 ? String(Math.round((1 + (n - 1) * factor) * 100) / 100) : shown(n);
    return flats.some((v) => Math.abs(v - n) < 1e-6) ? shown(n) : m;
  });
}

/* The numbers of a mod's effects at top rank, for scaleRankText (the flat stats among them). */
const modFlatValues = (mod) => ((mod && mod.effects) || []).map((effect) => effect.value).filter((v) => typeof v === 'number');

/* The lines of a mod's text (its desc) as HTML, the game's sign in front of each damage type. At a rank below the top (rank, maxRank, values) the numbers are scaled by scaleRankText. */
function effectLines(desc, rank, maxRank, values) {
  return scaleRankText(String(desc || ''), rank, maxRank, values)
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => {
      // A colour tag stands in front of the type's name; where the name is missing the tag alone names it.
      const parts = line.split(/<DT_([A-Z]+)_COLOR>/);
      let html = esc(times(parts[0].replace(/<[^>]*>/g, '')));
      for (let i = 1; i < parts.length; i += 2) {
        const type = tagName(parts[i]);
        const rest = parts[i + 1].replace(/<[^>]*>/g, '');
        html += sign(type) + esc(times(/^[A-Za-z]/.test(rest) ? rest : type + rest));
      }
      return html.trim();
    })
    .filter(Boolean);
}

/* The first line of a text without markup, for a sentence. */
const effectText = (desc) => (effectLines(desc)[0] || '').replace(/<[^>]*>/g, '');

const FRAMES = { Common: 'common', Uncommon: 'uncommon', Rare: 'rare', Legendary: 'legendary' };
const frameOf = (mod) => (mod && mod.class && mod.class !== 'Primed' ? mod.class.toLowerCase() : FRAMES[mod && mod.rarity] || 'common');

/*
  One mod card, with the DOM of Cinxia's ModCard: small in a grid, whole under the pointer or when `open`.
    name      the mod's name; its facts come from mods.json unless `mod` brings them
              (an aura or a Warframe mod of buffs.json: { maxRank, polarity, rarity, type, drain, class })
    lines     the text as HTML lines; default: the mod's desc
    figure    the value in the top left corner (the change in kill time); trend "slower" or "none" mutes it
    rank      the rank shown; default: the highest. Below the top the numbers of the default text are scaled to it (scaleRankText)
    drain     the number in the top right corner; default: the mod's drain plus its rank
    frame     a frame other than the mod's rarity ("riven")
    picture   the card picture; default: art('mod', name)
    compat    the word on the tab; default: the mod's type
    selected, open, state ("equipped" or "blocked")
    pick      { label, attrs } puts a button over the whole card (gamecard.css .mface__pick)
    rankAttrs attributes that make the rank stars a control (gamecard.css .mface__fusion--rank)
    attrs     attributes of the card itself (data-key, data-drag, data-drop ...)
    extra     markup put into the card after its frame (the favorite star of the Buffs view)
*/
function modCard({ name, mod, lines, figure, trend, open, selected, state, frame, rank, picture: image, compat, drain, pick, rankAttrs, attrs: more, extra }) {
  const facts = mod || IDX.mod.get(name) || null;
  const max = facts && facts.maxRank > 0 ? facts.maxRank : 0;
  const at = rank == null ? max : rank;
  const url = image === undefined ? artUrl('mod', name) : image;
  const text = lines || effectLines(facts && facts.desc, at, max, modFlatValues(facts));
  const cost = drain !== undefined ? drain : facts && Number.isFinite(facts.drain) ? facts.drain + at : '';
  const classes = ['mcard', open ? 'is-open' : '', selected ? 'is-selected' : '', state ? 'is-' + state : ''].filter(Boolean).join(' ');
  const tone = trend === 'slower' || trend === 'none' ? 'neg' : 'pos';
  return `<div class="${classes}"${attrs(more)}><div class="mface mface--${esc(frame || frameOf(facts))}"><div class="mface__content">
      <div class="mface__border"></div>
      ${figure ? `<div class="mface__dmg mface__dmg--${tone}"><div class="mface__dmgtext">${esc(figure)}</div></div>` : ''}
      <div class="mface__drain">${esc(cost)}<i class="mface__pol">${facts && facts.polarity ? polarity(facts.polarity) : ''}</i></div>
      <figure class="mface__image">${url && !brokenArt.has(url) ? `<div class="mface__imgwrap"><img src="${esc(url)}" width="256" height="256" alt="" loading="lazy"></div>` : ''}</figure>
      <div class="mface__desc"><p class="mface__name">${esc(name)}</p>${text.map((line) => `<p>${line}</p>`).join('')}</div>
      <div class="mface__compat"><p>${esc(compat != null ? compat : (facts && facts.type) || '')}</p></div>
      <div class="mface__fusion${max && at >= max ? ' mface__fusion--max' : ''}${rankAttrs ? ' mface__fusion--rank' : ''}" data-rank="${at}"${rankAttrs ? attrs(rankAttrs) : ` role="img" aria-label="Rank ${at} of ${max}"`}>${'<i>★</i>'.repeat(max)}</div>
    </div>${pick ? `<button class="mface__pick" type="button" aria-label="${esc(pick.label)}"${attrs(pick.attrs)}></button>` : ''}</div>${extra || ''}</div>`;
}

/* An empty slot as the game draws it; `kind` is exilus, aura or stance, '' for a plain one. */
const emptySlot = (kind, name, more) =>
  `<button class="mslot${kind ? ' mslot--' + esc(kind) : ''}" type="button" aria-label="${esc(name)}, empty"${attrs(more)}></button>`;

/* An arcane in the game's arcane frame of its rarity (common, uncommon, rare, legendary). */
function arcane(name, rarity, image, more) {
  const url = image && !brokenArt.has(image) ? image : '';
  return `<div class="marc marc--${esc(String(rarity || 'common').toLowerCase())}"${attrs(more)}><figure>${url ? `<img src="${esc(url)}" alt="" loading="lazy">` : ''}</figure><div class="marc__name"><p>${esc(name)}</p></div></div>`;
}

/* The empty arcane place of the game. */
const emptyArcane = (name, more) => `<div class="marc-empty" role="img" aria-label="${esc(name)}, empty"${attrs(more)}></div>`;
