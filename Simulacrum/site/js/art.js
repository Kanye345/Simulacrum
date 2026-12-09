'use strict';
// Pictures of the game, looked up by kind and key (redesign/BUILD.md, "Bilder").
// The three files come from other build steps and may be missing: then every
// lookup gives nothing and the views show names alone.
//
//   data/art-items.json     mod, weapon, enemy, misc
//   data/art-buffs.json     buff, group
//   data/art-incarnon.json  perk
// Each file is { "<kind>": { "<key>": { "url": "...", ...more } } }.

const ART = { items: {}, buffs: {}, incarnon: {} };
const ART_FILES = [['items', 'art-items'], ['buffs', 'art-buffs'], ['incarnon', 'art-incarnon']];
const ART_KINDS = { mod: 'items', weapon: 'items', enemy: 'items', misc: 'items', buff: 'buffs', group: 'buffs', perk: 'incarnon' };
/* Addresses that failed to load in this session (ui.js fills it). */
const brokenArt = new Set();

/* The entry of a picture, or null. */
function art(kind, key) {
  const file = ART[ART_KINDS[kind]];
  const table = file && file[kind];
  return (table && Object.prototype.hasOwnProperty.call(table, key) && table[key]) || null;
}
/* The address of a picture, or "" when there is none or it failed to load. */
function artUrl(kind, key) {
  const entry = art(kind, key);
  const url = (entry && entry.url) || '';
  return url && !brokenArt.has(url) ? url : '';
}
