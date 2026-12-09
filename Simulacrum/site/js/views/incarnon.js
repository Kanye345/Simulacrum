'use strict';
// The Incarnon section of the Buffs view (redesign/mockup/build.mjs, incarnonView): the evolutions of the
// selected weapon on a rail of diamonds. Stage I is the Incarnon Form; every further stage offers perk
// plates with their graphic and takes one. Not a view of its own: buffs.js calls incarnonView().

const INCARNON_HINT_FORM = 'Pick the Incarnon Form attack on the Weapon tab to calculate with it.';

/* The lines on a plate: what the perk does (its own words when it has no effect on the numbers), the conditions that decide when. */
function incarnonLines(entry) {
  const modelled = analyze(entry).fx.length > 0;
  const first = buffBrief(modelled ? buffSentence(entry, buffState(entry), summaryCtx()) : buffDescription(entry), 110);
  const lines = [first];
  for (const bit of entryNotes(entry, 'yes')) {
    if (!/^(When|Incarnon Form|Normal attacks)/.test(bit)) continue;
    const line = buffBrief(times(bit.replace(/^When: /, '')), 80);
    if (line !== first && !lines.includes(line)) lines.push(line);
  }
  if (!modelled) lines.push('No effect on the numbers');
  return lines;
}

/* One perk of a stage: a plate that is a radio of its stage, with its own "?" beside it. */
function incarnonPlate(entry, group, evolution) {
  const on = !!buffState(entry).on;
  const image = art('perk', entry.id);
  const lines = incarnonLines(entry);
  return `<div class="evo__choice" data-key="perk-${esc(entry.id)}">
            <button class="plate perk" type="button" role="radio" aria-checked="${on}" data-action="incarnon-pick" data-value="${on ? '' : esc(entry.id)}" data-group="${esc(group)}" data-evo="${evolution}">
              ${picture(image && image.url, 'perk__icon')}
              <span class="perk__name">${esc(entry.name)}</span>
              ${lines.map((line) => `<span class="perk__text">${esc(line)}</span>`).join('')}
            </button>
            ${buffHint(entry, buffHelp.has(entry.id), 'evo__hint')}
          </div>`;
}

/* Under the plates of a stage: the "?" detail of every perk that has it open, and the settings of the chosen perk. */
function incarnonDetail(entries, group, evolution, end) {
  const parts = [];
  for (const entry of entries) if (buffHelp.has(entry.id)) parts.push(buffDetail(entry, 'yes', ''));
  const chosen = entries.find((entry) => buffState(entry).on);
  if (chosen && analyze(chosen).fx.length) {
    const st = buffState(chosen);
    const controls = buffControls(chosen, st, summaryCtx());
    const value = buffValue(chosen, st, summaryCtx());
    const href = wikiHref(chosen.wiki);
        parts.push(`<div class="evo__settings">
            <span class="evo__chosen">${esc(chosen.name)}${value ? `<span class="evo__value">${esc(value)}</span>` : ''}</span>
            ${controls.join('')}
            ${href ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">Wiki</a>` : ''}
          </div>
          ${buffQuiet(chosen.notModelled) ? `<p class="note">${esc(buffQuiet(chosen.notModelled))}</p>` : ''}`);
  }
  return parts.length ? `<div class="evo__detail${end ? ' evo__detail--end' : ''}" data-key="detail-${esc(group)}-${evolution}">${parts.join('')}</div>` : '';
}

/* Stage I: the Incarnon Form. A perk of it that carries stats gets a box with a switch. */
function incarnonFormTier(entries, end) {
  const stats = entries.filter((entry) => entry.incarnonFormStats && entry.incarnonFormStats.length);
  const first = entries[0];
  const image = first && art('perk', first.id);
  const open = !!first && buffHelp.has(first.id);
  return `<div class="evo__tier"><span class="evo__node" data-lit="true">I</span>
          <div class="evo__body">
            <p class="evo__form">${picture(image && image.url, 'perk__icon perk__icon--lit')}<span>Incarnon Form. ${esc(INCARNON_HINT_FORM)}</span>${first ? buffHint(first, open) : ''}</p>
            ${open ? buffDetail(first, 'yes', '') : ''}
            ${stats.length ? `<div class="abilities">${stats.map((entry) => buffBox(entry, { image: image && image.url ? image : null })).join('')}</div>` : ''}
          </div>
        </div>`;
}

function incarnonFamily(family) {
  const stages = Array.from(family.evos.keys()).sort((a, b) => a - b);
  const order = (entry) => { const image = art('perk', entry.id); return image && typeof image.order === 'number' ? image.order : Infinity; };
  const rows = [];
  stages.forEach((evolution, index) => {
    const entries = family.evos.get(evolution).slice().sort((a, b) => order(a) - order(b) || a.name.localeCompare(b.name));
    const end = index === stages.length - 1;
    if (evolution === 1) { rows.push(incarnonFormTier(entries, end)); return; }
    const lit = entries.some((entry) => buffState(entry).on);
    const detail = incarnonDetail(entries, family.name, evolution, end);
    rows.push(`<div class="evo__tier${end && detail ? ' evo__tier--end' : ''}"><span class="evo__node" data-lit="${lit}">${romanOf(evolution)}</span>
          <div class="evo__body">
            <div class="evo__perks" role="radiogroup" aria-label="Evolution ${romanOf(evolution)}" data-keys="incarnon-key">
              ${entries.map((entry) => incarnonPlate(entry, family.name, evolution)).join('')}
            </div>
          </div>
        </div>`, detail);
  });
  return `<section class="section">
        ${heading(`${family.name} Incarnon evolutions`, 'One perk per evolution')}
        <div class="evo">
          ${rows.join('')}
        </div>
      </section>`;
}

/* The evolutions of every Incarnon family that fits the selected weapon; a calm sentence when there is none. */
function incarnonView() {
  const families = weaponIncarnons();
  if (!families.length) {
    return `<section class="section">
        ${heading('Incarnon')}
        <p class="note">${esc(curWeapon().name)} has no Incarnon evolutions in the data. Pick an Incarnon Genesis weapon or a native Incarnon weapon on the Weapon tab.</p>
      </section>`;
  }
  return `<div class="section">${families.map(incarnonFamily).join('')}<p class="note">Perks that say Incarnon Form apply while the Incarnon Form attack is selected on the Weapon tab.</p></div>`;
}

defineActions({
  /* The value is the perk's id; empty when the perk is already the chosen one: a second press leaves the stage empty. */
  'incarnon-pick': (id, el) => pickPerk(el.dataset.group, el.dataset.evo, id || null),
  /* Arrows move between the plates of a stage; Enter and Space choose. */
  'incarnon-key': (key, el, ev) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[key];
    if (!step) return;
    const plates = Array.from(el.querySelectorAll('[role="radio"]'));
    const at = plates.indexOf(document.activeElement);
    if (at < 0) return;
    ev.preventDefault();
    plates[(at + step + plates.length) % plates.length].focus();
  }
});
