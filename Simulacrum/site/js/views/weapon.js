'use strict';
// The Weapon view (redesign/mockup/build.mjs, weaponView): weapon, attack and values on the
// left; Exilus and arcane plates, the eight cards of the game and the selected mod in the
// middle; the collection of mods below. Every number comes from S, last and insights.js.
{
  const FIRST_PAGE = 12;
  const NEXT_PAGE = 24;
  const SORTS = [['kill', 'Fastest kill'], ['name', 'Name']];
  const ATTACK_LIST_MAX = 6;

  /* What only lasts until the next click: the search text and how many cards of the collection are shown. */
  let search = '';
  let shown = FIRST_PAGE;

  const slotIndex = (el) => Number(el.dataset.slot);
  const optional = (value) => (value == null || value === '' ? null : value);
  const titled = (text) => String(text).replace(/\b[a-z]/g, (c) => c.toUpperCase());

  /* The change of the kill time on a card: "−0.79 s", "+0.04 s" or "±0.00 s"; nothing without a kill. */
  function seconds(entry) {
    if (entry.change == null) return '';
    if (entry.trend === 'none') return '±0.00 s';
    return `${entry.change < 0 ? '−' : '+'}${Math.abs(entry.change).toFixed(2)} s`;
  }

  /* ---------- left: weapon, attack, values ---------- */

  function statRow(row) {
    const isType = row.key.startsWith('type:');
    const isTotal = row.key === 'total';
    const base = (row.trend === 'same' && !row.keepBase) || isType || isTotal ? '' : row.baseText;
    const name = isType ? sign(row.label.split(' ')[0]) + esc(row.label) : esc(row.key === 'statusChance' && !curInfo().isMelee ? 'Status / Projectile' : titled(row.label));
    const now = row.key === 'trigger' ? row.nowText.toUpperCase() : row.nowText;
    const trend = isTotal ? 'same' : row.trend;
    return `<div class="stat" data-trend="${trend}"><dt class="stat__name">${name}</dt><dd class="stat__base">${esc(base)}</dd><dd class="stat__now">${esc(now)}</dd></div>`;
  }

  function statsMarkup() {
    if (!last || calcError) return '';
    const rows = insightStats(last, lastModel).rows;
    const main = rows.filter((row) => row.group === 'main').map(statRow).join('');
    const damage = rows.filter((row) => row.group === 'damage').map(statRow).join('');
    const range = rows.filter((row) => row.group === 'range').map(statRow).join('');
    return `<div class="loadout__group">
          <dl class="stats">${main}</dl>
          ${range ? `<h2 class="stats__group">Range and accuracy</h2>
          <dl class="stats">${range}</dl>` : ''}
          <h2 class="stats__group">Damage / ${curInfo().isMelee ? 'Hit' : 'Projectile'}</h2>
          <dl class="stats">${damage}</dl>
          ${factsMarkup()}
        </div>`;
  }

  /* What the data says about the weapon and the stats do not carry: charge, bursts, forced procs, class. */
  function factsMarkup() {
    const w = curWeapon(), a = curAttack();
    const facts = [];
    if (a.chargeTime) facts.push(`Charge time ${fmtNum(a.chargeTime)} s`);
    if (a.burstCount > 1) facts.push(`Burst of ${a.burstCount} shots, ${fmtNum(a.burstDelay)} s apart`);
    if (w.windUp) facts.push(`Heavy wind-up ${fmtNum(w.windUp)} s`);
    if (a.forced.length) facts.push(`Forced procs: ${a.forced.join(', ')}`);
    const melee = curInfo().isMelee;
    const ammo = a.ammoCost || w.ammoCost || 0;
    if (!melee && ammo && ammo !== 1) facts.push(`Ammo per shot ${fmtNum(ammo)}`);
    if (a.explosionDelay) facts.push(`Explosion delay ${fmtNum(a.explosionDelay)} s`);
    if (a.extraHeadshot) facts.push(`Extra headshot damage ${a.extraHeadshot > 0 ? '+' : ''}${fmtNum(a.extraHeadshot)}`);
    if (!melee && w.reloadStyle === 'Regenerate' && (w.reloadDelay || w.reloadRate)) facts.push(`Recharge: ${fmtNum(w.reloadDelay || 0)} s delay, ${fmtNum(w.reloadRate || 0)} rounds/s`);
    else if (!melee && w.reloadStyle === 'ByRound') facts.push('Reloads by round');
    if (!melee && w.calcIgnoresFireRate && a.chargeTime) facts.push('The wiki leaves the fire rate out of this weapon\u2019s calculation: one shot per charge time');
    if (!melee && w.calcIgnoresReload) facts.push('The wiki leaves reloading out of this weapon\u2019s calculation');
    const kind = [w.class, w.disposition ? `disposition ${fmtNum(w.disposition)}` : ''].filter(Boolean).join(', ');
    if (kind) facts.push(kind);
    return facts.length ? `<p class="note">${esc(facts.join('. '))}</p>` : '';
  }

  function attackControl() {
    const options = curAttacks().map((a, i) => [i, a.name]);
    if (options.length <= ATTACK_LIST_MAX) return segment('Attack', options, S.attack, { action: 'weapon-attack', stack: true });
    return selectField('Attack', options, S.attack, { action: 'weapon-attack', key: 'attack' });
  }

  /* Stance and Combo of a melee weapon: the stances of its class (and its own unique one), and the combos of the chosen stance that have a length in the wiki data. */
  function stanceControls() {
    const w = curWeapon(), all = stancesFor(w, DATA.stances);
    if (!all.length) return '<p class="note">No stance data for this weapon: hits at listed attack speed.</p>';
    const ch = curStance();
    const stanceOptions = [['', 'None (hits at listed attack speed)']].concat(all.map((s) => [s.name, s.uniqueToWeapon ? s.name + ' (this weapon only)' : s.name]));
    const st = all.find((s) => s.name === ch.stance);
    const combos = st ? stanceCombosFor(w, st, DATA.stances) : [];
    const comboOptions = combos.map((c) => [c.key, `${c.name} (${c.key}): x${fmtNum(comboRate(c), 2)} hit damage per second at attack speed 1`]);
    return selectField('Stance', stanceOptions, ch.stance, { action: 'weapon-stance', key: 'stance' })
      + (st ? (comboOptions.length
        ? selectField('Combo', comboOptions, ch.combo, { action: 'weapon-combo', key: 'combo' })
        : '<p class="note">This stance has no combo with a length in the wiki data: hits at listed attack speed.</p>') : '');
  }

  /* Combo, heavy attack and finisher are the melee weapon's own switches. */
  /* The combo multiplier as the engine used it (res.comboMult: hits, initial combo and combo buffs), not recomputed from the hits. */
  function comboField() {
    const mult = last && !calcError ? last.comboMult : comboMultiplier(Number(S.cond.hits) || 0);
    return numberField('Combo hits', S.cond.hits, `Multiplier ×${fmtNum(mult, 2)}`, { action: 'field', key: 'combo-hits', min: 0, max: 999, step: 1, attrs: { 'data-path': 'cond.hits', 'data-type': 'number' } });
  }

  /* Does anything that is switched on scale with the combo multiplier (Blood Rush, Outburst, Tandem Bond, ...)? Then a non-melee weapon needs the Combo hits input as well. */
  function comboScaleUsed() {
    const scales = (entry) => (entry.effects || []).some((e) => e && (e.scaling === 'combo' || entry.scaling === 'combo' || e.stat === 'ccCombo' || e.stat === 'scCombo'));
    const mods = S.slots.map((s) => (s.mod && s.mod !== '__riven' ? IDX.mod.get(s.mod) : null)).filter(Boolean);
    const entries = typeof ALL_ENTRIES !== 'undefined' ? ALL_ENTRIES.filter(isOn) : [];
    return mods.some(scales) || entries.some(scales);
  }

  function meleeControls() {
    const heavyAt = curAttacks().findIndex(isPlainHeavy);
    return [
      comboField(),
      toggle(heavyAt < 0 ? 'Heavy attack (no heavy data)' : 'Heavy attack', isPlainHeavy(curAttack()), {
        action: 'weapon-heavy', key: 'heavy', disabled: heavyAt < 0, title: heavyAt < 0 ? 'This weapon has no heavy attack in the data' : 'Uses the heavy attack data and the combo multiplier'
      }),
      toggle('Finisher', S.cond.finisher, { action: 'field', key: 'finisher', attrs: { 'data-path': 'cond.finisher' } })
    ].join('');
  }

  /* Kuva, Tenet and Coda weapons carry a bonus element of their progenitor. */
  function progenitorControls() {
    const elements = PRIMARY.concat(['Blast', 'Corrosive', 'Gas', 'Magnetic', 'Radiation', 'Viral']);
    return `<div class="loadout__pair">
            ${selectField('Progenitor', elements, S.prog.el, { action: 'field', key: 'prog-el', attrs: { 'data-path': 'prog.el' } })}
            ${numberField('Bonus', S.prog.pct, '%', { action: 'field', key: 'prog-pct', min: 0, max: 60, step: 1, attrs: { 'data-path': 'prog.pct', 'data-type': 'number', title: 'Percent of the base damage' } })}
          </div>`;
  }

  /* Quantize, Condition Overload and the four custom rows, one click away. */
  function advancedMarkup() {
    const open = S.ui['weapon.more'] === 'yes';
    const toggleButton = `<button class="btn btn--ghost btn--sm loadout__more" type="button" aria-expanded="${open}" data-action="ui" data-ui="weapon.more" data-value="${open ? '' : 'yes'}">Advanced${icon(open ? 'chevron-up' : 'chevron')}</button>`;
    if (!open) return `<div class="loadout__group">${toggleButton}</div>`;
    const rows = S.custom.map((row, i) => `<div class="loadout__pair">
            ${selectField(`Custom modifier ${i + 1}`, CUSTOM_BUCKETS, row.bucket, { action: 'weapon-custom', key: `custom-${i}-bucket`, attrs: { 'data-i': i, 'data-field': 'bucket' } })}
            ${numberField('Percent', row.val, '%', { action: 'weapon-custom', key: `custom-${i}-val`, step: 0.1, attrs: { 'data-i': i, 'data-field': 'val', 'data-type': 'number' } })}
          </div>`).join('');
    return `<div class="loadout__group">
          ${toggleButton}
          ${toggle('Quantize damage', S.cond.quant, { action: 'field', key: 'quant', attrs: { 'data-path': 'cond.quant' } })}
          ${selectField('Condition Overload', [['additive', 'Additive with base damage'], ['separate', 'Separate multiplier']], S.cond.co, { action: 'field', key: 'co', attrs: { 'data-path': 'cond.co' } })}
          ${rows}
        </div>`;
  }

  function loadoutMarkup() {
    const w = curWeapon();
    return `<aside class="loadout">
        <div class="loadout__group">
          ${picture(artUrl('weapon', w.name), 'loadout__picture')}
          ${picker('weapon')}
          ${attackControl()}
          ${curInfo().isMelee ? stanceControls() : ''}
          ${toggle('Aiming', S.cond.aim, { action: 'field', key: 'aim', attrs: { 'data-path': 'cond.aim' } })}
          ${curInfo().isMelee ? meleeControls() : comboScaleUsed() ? comboField() : ''}
          ${w.isLich ? progenitorControls() : ''}
        </div>
        ${statsMarkup()}
        ${advancedMarkup()}
      </aside>`;
  }

  /* ---------- middle: slots and cards ---------- */

  const rivenTab = () => curWeapon().class || SLOT_LABEL[curWeapon().slot] || '';
  const RIVEN_LINES = ['Up to four stats you enter yourself'];

  /* The attributes every slot carries: select it, empty it with Delete or a right-click, accept a drop, find it again after a redraw. */
  const slotAttrs = (i) => ({ 'data-key': 'slot-' + i, 'data-slot': i, 'data-drop': 'weapon-drop', 'data-context': 'weapon-unequip' });
  const slotPick = (i) => ({ 'data-action': 'weapon-select', 'data-value': i, 'data-keys': 'weapon-slot-key', 'data-slot': i, 'data-focus': 'slot-' + i });

  function slotMarkup(i, placedList) {
    const s = S.slots[i];
    const selected = selSlot === i;
    if (!s.mod) {
      const hint = i === 8 ? 'Exilus slot: only Exilus mods fit here.' : `${slotLabel(i)} (empty)`;
      return emptySlot(i === 8 ? 'exilus' : '', slotLabel(i), { ...slotAttrs(i), ...slotPick(i), 'aria-pressed': String(selected), title: hint });
    }
    const riven = s.mod === '__riven';
    const mod = riven ? null : IDX.mod.get(s.mod);
    const name = riven ? 'Riven Mod' : s.mod;
    const placed = placedList.find((entry) => entry.slot === i);
    const pick = {
      label: `${slotLabel(i)}: ${name}${mod && mod.maxRank > 0 ? `, rank ${rankOf(s, mod)} of ${mod.maxRank}` : ''}. Right-click to remove`,
      attrs: { ...slotPick(i), draggable: 'true', 'data-drag': 'slot:' + i, title: `${name}. Enter selects, Delete or right-click removes, drag onto another slot to swap.` }
    };
    const rankAttrs = mod && mod.maxRank > 0 ? { 'data-action': 'weapon-star', 'data-slot': i, role: 'group', 'aria-label': `Rank ${rankOf(s, mod)} of ${mod.maxRank}. Click a star to set the rank.` } : null;
    const figureText = placed ? seconds(placed) : '';
    if (riven) {
      return modCard({ name, lines: RIVEN_LINES, frame: 'riven', picture: artUrl('misc', 'riven'), compat: rivenTab(), drain: 18, figure: figureText, trend: placed && placed.trend, selected, attrs: slotAttrs(i), pick });
    }
    return modCard({ name, figure: figureText, trend: placed && placed.trend, selected, rank: rankOf(s, mod), pick, rankAttrs, attrs: slotAttrs(i) });
  }

  /* The slots at the top: for melee weapons the Stance slot (layout only) beside Exilus. */
  function gridMarkup(placed) {
    const melee = curInfo().isMelee;
    const stance = melee
      ? emptySlot('stance', 'Stance slot', { disabled: true, title: 'Stance slot, layout only: the stance and its combo are chosen in Stance and Combo beside the attack, and they change the hits per second and the kill time.' })
      : '<span></span>';
    const cards = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => slotMarkup(i, placed));
    return `<div class="rig__grid">
          <span></span>${stance}${slotMarkup(8, placed)}<span></span>
          ${cards.join('\n          ')}
        </div>`;
  }

  /* The stack an effect counts with, found by the rule analyze() uses when it builds the entry's stacks. */
  function stackOfEffect(effect, entry, an) {
    if (effect.flat || effect.perStatusType || effect.perPunctureStatus || isCondOverload(effect, entry)) return null;
    let label = null;
    if (effect.maxStacks != null) label = effect.stackLabel || 'stacks';
    else if (effect.perUnit) label = String(effect.perUnit);
    else if (effect.perShell) label = 'shells loaded';
    else if (!an.perEff && (entry.maxStacks != null || entry.scaling === 'stacks') && !(effect.scaling === 'none' || effect.scaling === 'duration' || effect.scaling === 'range')) label = entry.stackLabel || 'stacks';
    if (label == null) return null;
    const max = effect.maxStacks != null ? effect.maxStacks : effect.perUnit || effect.perShell ? null : entry.maxStacks != null ? entry.maxStacks : null;
    return an.stacks.find((stack) => stack.key === 'k:' + label + '|' + max) || null;
  }

  /* What the arcane adds to the calculation: the effects as the engine counts them, with their stacks and rank. */
  function arcaneLine(entry) {
    const st = getSt(entry);
    const an = analyze(entry);
    const parts = expandEntry(entry, st, summaryCtx())
      .filter((effect) => typeof effect.value === 'number')
      .map((effect) => {
        const stack = stackOfEffect(effect, entry, an);
        const at = stack ? ` at ${fmtNum(stackCount(stack, st))} ${stack.label}` : '';
        return `${fmtStatValue(effect.stat, effect.value, effect)} ${statLabel(effect.stat)}${at}`;
      });
    if (parts.length) return clip(parts.join(', '), 200);
    if (an.conds.length) return `Inactive until: ${clip(an.conds.map((c) => c.text).join(', '), 120)}`;
    return `Does not change the numbers. ${clip(descText(entry.description), 120)}`;
  }

  function arcaneMarkup() {
    const list = weaponArcanes().sort((a, b) => a.name.localeCompare(b.name));
    const on = list.filter(isOn);
    const chosen = on[0] || null;
    let text = list.length ? 'No arcane chosen' : 'No weapon arcanes for this weapon';
    if (chosen) text = arcaneLine(chosen) + (on.length > 1 ? ` (${on.length - 1} more chosen under Buffs)` : '');
    const info = art('buff', chosen ? chosen.id : '');
    const place = { 'data-context': 'weapon-arcane-clear', title: chosen ? 'Right-click to remove' : null };
    const plate = chosen ? arcane(chosen.name, (info && info.rarity) || chosen.rarity, artUrl('buff', chosen.id), place) : emptyArcane('Weapon arcane', place);
    const options = [['', 'None']].concat(list.map((entry) => [entry.id, entry.name]));
    return `<div class="rig__arcane">
          ${plate}
          <div class="rig__arcane-body">
            <p>${esc(text)}</p>
            ${selectField('Arcane', options, chosen ? chosen.id : '', { action: 'weapon-arcane', key: 'arcane', disabled: !list.length })}
          </div>
        </div>`;
  }

  /* ---------- middle: the selected mod ---------- */

  /* The settings of a mod in a slot: its conditions, its stacks and the radius a blast loses. */
  function settingsMarkup(i, mod, st) {
    const an = analyze(mod);
    const where = { 'data-slot': i };
    const out = [];
    an.conds.forEach((c, k) => {
      const auto = c.kind ? AUTO_LABEL[c.kind] : null;
      out.push(toggle(`Active: ${c.text}${auto ? ` (also automatic with ${auto})` : ''}`, !!st.c[c.text], { action: 'weapon-field', key: `slot-${i}-c${k}`, attrs: { ...where, 'data-path': 'c.' + c.text } }));
    });
    an.stacks.forEach((stack, k) => {
      const now = st.s[stack.key];
      out.push(numberField(clip(stack.label, 60) + (stack.max != null ? ` (max ${stack.max})` : ''), now == null ? stack.def : now, '', { action: 'weapon-field', key: `slot-${i}-s${k}`, min: 0, step: 1, attrs: { ...where, 'data-path': 's.' + stack.key, 'data-type': 'number' } }));
    });
    if (an.hasRL) out.push(numberField('Explosion radius lost', st.rl == null ? 1 : st.rl, 'm', { action: 'weapon-field', key: `slot-${i}-rl`, min: 0, step: 0.1, attrs: { ...where, 'data-path': 'rl', 'data-type': 'number' } }));
    return out.length ? `<div class="inspector__settings">${out.join('')}</div>` : '';
  }

  function rivenMarkup(i) {
    const melee = rivenIsMelee(), w = curWeapon();
    const col = rivenColumn(w);
    const options = rivenOptionsFor(melee, col).map((o) => [o.id, o.label]);
    const rivenRows = S.slots[i].riven;
    rivenRows.forEach((row) => { if (!options.some(([id]) => id === row.stat)) row.stat = 'cc'; });
    const counts = rivenCounts(rivenRows, melee);
    /* Each stat is one block (its fields and its note), so the 2 x 2 grid keeps its shape whatever notes a stat has. */
    const rows = rivenRows.map((row, k) => {
      const def = rivenDef(row.stat, melee);
      const unit = def.unit === '%' ? '%' : def.unit === 'x' ? '×' : '';
      return `<div class="inspector__stat">
          <div class="inspector__pair">
            ${selectField(`Stat ${k + 1}`, options, row.stat, { action: 'weapon-riven', key: `riven-${k}-stat`, attrs: { 'data-slot': i, 'data-k': k, 'data-field': 'stat' } })}
            ${numberField(`Value ${k + 1}`, row.val, unit, { action: 'weapon-riven', key: `riven-${k}-val`, step: 'any', placeholder: def.unit === 'x' ? '1.45' : '', attrs: { 'data-slot': i, 'data-k': k, 'data-field': 'val', 'data-type': 'number' } })}
          </div>${def.note ? `<p class="note inspector__note">${esc(def.note)}</p>` : ''}
        </div>`;
    }).join('');
    const countText = `${esc(col)} riven: ${counts.buffs} positive, ${counts.curses} negative stat${counts.buffs + counts.curses === 1 ? '' : 's'}.`;
    return `<div class="inspector__riven">${rows}</div>
          <p class="note inspector__note">${countText}</p>
          <p class="note inspector__note">Values as shown in game: percent, or the multiplier for faction damage. Negative values are allowed. Traits are limited to what this weapon type can roll.</p>`;
  }

  function inspectorMarkup(placed, killTime) {
    const message = modMsg ? `<p class="note note--danger inspector__note" role="alert">${esc(modMsg)}</p>` : '';
    const i = selSlot;
    const s = i == null ? null : S.slots[i];
    if (!s) return `<div class="panel inspector"><p class="inspector__text note">Select a slot to see its mod. Pick mods from the collection.</p>${message}</div>`;
    if (!s.mod) return `<div class="panel inspector"><p class="inspector__text note">${esc(slotLabel(i))} is empty.${i === 8 ? ' Only Exilus mods fit here.' : ''}</p>${message}</div>`;
    const remove = `<button class="btn" type="button" data-action="weapon-remove" data-value="${i}" data-slot="${i}">Remove</button>`;
    if (s.mod === '__riven') {
      const c = rivenLayoutCounts(rivenLayoutOf(s));
      const slots = segment('Riven slots (number of stats)', RIVEN_SLOT_COUNTS.map((n) => [n, String(n)]), c.buffs + c.curses, { action: 'weapon-riven-slots', attrs: { 'data-slot': i } });
      return `<div class="panel inspector"><div class="inspector__head"><h2 class="inspector__name">Riven</h2>${slots}</div>${remove}${rivenMarkup(i)}${message}</div>`;
    }
    const mod = IDX.mod.get(s.mod);
    if (!mod) return '';
    const rank = rankOf(s, mod);
    const entry = placed.find((p) => p.slot === i);
    const lines = effectLines(mod.desc, rank, mod.maxRank, modFlatValues(mod)).filter(Boolean).map((line) => line.replace(/[.;]+$/, ''));
    const without = entry && entry.without != null && killTime != null ? `Without it the kill takes ${entry.without.toFixed(2)} s instead of ${killTime.toFixed(2)} s.` : '';
    const text = [lines.length ? lines.join('. ') + '.' : '', without].filter(Boolean).join(' ');
    const notModelled = (mod.notModelled || []).concat(mod.unparsed || []);
    if (!s.st) s.st = { c: {}, s: {} };
    return `<div class="panel inspector">
          <h2 class="inspector__name">${esc(mod.name)}</h2>
          ${mod.maxRank > 0 ? `<span class="setting"><span class="muted">Rank</span>${stepper('rank', `${rank} / ${mod.maxRank}`, { action: 'weapon-rank', value: rank, min: 0, max: mod.maxRank, attrs: { 'data-slot': i } })}</span>` : '<span></span>'}
          ${remove}
          <p class="inspector__text">${text}</p>
          ${settingsMarkup(i, mod, s.st)}
          ${mod.weapons ? `<p class="note inspector__note">Fits: ${esc(clip(mod.weapons.join(', '), 160))}</p>` : ''}
          ${notModelled.length ? `<p class="note inspector__note">Not modelled: ${esc(clip(notModelled.map(descText).join(' | '), 400))}</p>` : ''}
          ${message}
        </div>`;
  }

  /* ---------- below: the collection ---------- */

  /* Why a card of the collection cannot be placed in the chosen slot, or ''. */
  function blockReason(candidate) {
    if (candidate.state === 'equipped') return 'Already equipped';
    if (candidate.state === 'conflict') return `Blocked by ${candidate.blockedBy}`;
    if (candidate.state === 'slot') return 'The Exilus slot only accepts Exilus mods';
    return '';
  }

  function collectionCard(candidate) {
    const reason = blockReason(candidate);
    return modCard({
      name: candidate.name,
      figure: seconds(candidate),
      trend: candidate.trend,
      state: candidate.state === 'equipped' ? 'equipped' : reason ? 'blocked' : '',
      attrs: { 'data-key': 'mod-' + candidate.name, ...(reason ? { title: reason } : {}) },
      pick: { label: reason ? `${candidate.name}, ${reason}` : `Add ${candidate.name}`, attrs: { 'data-action': 'weapon-add', 'data-value': candidate.name, draggable: 'true', 'data-drag': 'mod:' + candidate.name } }
    });
  }

  function rivenCard() {
    const equipped = S.slots.some((s) => s.mod === '__riven');
    return modCard({
      name: 'Riven Mod', lines: RIVEN_LINES, frame: 'riven', picture: artUrl('misc', 'riven'), compat: rivenTab(), drain: 18,
      state: equipped ? 'equipped' : '', attrs: { 'data-key': 'mod-__riven', ...(equipped ? { title: 'Already equipped' } : {}) },
      pick: { label: equipped ? 'Riven Mod, already equipped' : 'Add Riven Mod', attrs: { 'data-action': 'weapon-add', 'data-value': '__riven', draggable: 'true', 'data-drag': 'mod:__riven' } }
    });
  }

  /* The cards that match the search and the category, in the chosen order. */
  function matching(candidates) {
    const terms = search.toLowerCase().split(/\s+/).filter(Boolean);
    const category = S.ui['weapon.cat'] || 'all';
    const list = candidates.filter((candidate) => {
      const mod = IDX.mod.get(candidate.name);
      if (!mod) return false;
      if (category !== 'all' && !modCats(mod).has(category)) return false;
      if (!terms.length) return true;
      if (!mod._hay) mod._hay = (mod.name + ' ' + descText(mod.desc) + ' ' + (mod.class || '') + ' ' + (mod.weapons ? mod.weapons.join(' ') : '')).toLowerCase();
      return terms.every((term) => mod._hay.includes(term));
    });
    const byName = (a, b) => a.name.localeCompare(b.name);
    if ((S.ui['weapon.sort'] || 'kill') === 'name') return list.sort(byName);
    const key = (c) => (c.change == null ? Infinity : c.change);
    return list.sort((a, b) => key(a) - key(b) || byName(a, b));
  }

  function collectionMarkup(mods) {
    const target = S.slots[mods.slot];
    const aim = target && target.mod ? `replaces ${target.mod === '__riven' ? 'the Riven' : target.mod}` : `fills ${slotLabel(mods.slot)}`;
    const category = S.ui['weapon.cat'] || 'all';
    const sort = S.ui['weapon.sort'] || 'kill';
    const withRiven = !search.trim() && category === 'all';
    const list = matching(mods.candidates);
    const total = list.length + (withRiven ? 1 : 0);
    const room = Math.max(0, shown - (withRiven ? 1 : 0));
    const cards = (withRiven ? [rivenCard()] : []).concat(list.slice(0, room).map(collectionCard));
    const more = total > cards.length
      ? `<p class="note">Showing ${cards.length} of ${total}. Search or pick a category to narrow. <button class="btn btn--ghost btn--sm" type="button" data-action="weapon-more">Show ${Math.min(NEXT_PAGE, total - cards.length)} more</button></p>`
      : '';
    return `<section class="collection">
          ${heading('Mods', `Value on a card: kill time if it ${aim}`)}
          <div class="toolbar">
            ${searchField('Search mods', '', { action: 'weapon-search', key: 'search', value: search })}
            <label class="setting toolbar__end"><span class="muted">Sort</span><select class="field field--auto" data-key="sort" data-action="weapon-sort">${SORTS.map(([id, label]) => `<option value="${id}"${id === sort ? ' selected' : ''}>${label}</option>`).join('')}</select></label>
            <div class="filter toolbar__wide" role="group" aria-label="Category">${MOD_CATS.map(([id, label]) => `<button class="filter__opt" type="button" aria-pressed="${id === category}" data-action="weapon-cat" data-value="${id}">${esc(label)}</button>`).join('')}</div>
          </div>
          ${cards.length ? `<div class="collection__grid">${cards.join('\n            ')}</div>` : '<p class="note">No compatible mods match.</p>'}
          ${more}
        </section>`;
  }

  /* ---------- the view ---------- */

  /* The kill-time figures on the cards cost one simulation per mod (about 85). The view draws after at most
     FIRST_SLICE ms of them, so a placed mod shows at once; the rest are measured in short slices after the
     frame and the view is drawn once more when all are in. On a fast PC everything fits the first slice. */
  const FIRST_SLICE = 30, NEXT_SLICE = 12;
  let finishing = null;
  function finishMeasuring() {
    if (finishing) return;
    const step = () => {
      finishing = null;
      if (S.step !== 'weapon') return;
      if (insightMods(selSlot, { budget: NEXT_SLICE }).complete) redraw();
      else finishing = setTimeout(step, 0);
    };
    finishing = setTimeout(step, 0);
  }

  function weaponView() {
    const measured = last && !calcError;
    const mods = insightMods(selSlot, { budget: FIRST_SLICE });
    if (!mods.complete) finishMeasuring();
    return `<div class="weapon">
      ${loadoutMarkup()}
      <section class="rig" aria-label="Mods">
        ${gridMarkup(measured ? mods.placed : [])}
        ${arcaneMarkup()}
        ${inspectorMarkup(measured ? mods.placed : [], measured ? mods.ttk : null)}
        ${collectionMarkup(mods)}
      </section>
    </div>`;
  }

  /* ---------- actions ---------- */

  const focusSlot = (i) => {
    const target = document.querySelector(`[data-focus="slot-${i}"]`);
    if (target) target.focus();
  };

  defineActions({
    'weapon-attack': (i) => pickAttack(i),
    'weapon-heavy': (on) => setHeavy(on),
    'weapon-stance': (value) => pickStance(value),
    'weapon-combo': (value) => pickCombo(value),
    'weapon-custom': (value, el) => setCustom(Number(el.dataset.i), el.dataset.field, value),
    'weapon-select': (i) => selectSlot(Number(i)),
    'weapon-slot-key': (key, el, ev) => {
      if (key !== 'Delete' && key !== 'Backspace') return;
      const i = slotIndex(el);
      if (!S.slots[i].mod) return;
      ev.preventDefault();
      removeSlot(i);
      focusSlot(i);
    },
    /* A right-click: a slot with a mod is emptied as Remove does, an empty one is left alone; on the arcane plate it chooses "None". */
    'weapon-unequip': (value, el) => { unequipSlot(slotIndex(el)); },
    'weapon-arcane-clear': () => { clearArcane(); },
    'weapon-remove': (i, el) => {
      removeSlot(slotIndex(el));
      focusSlot(slotIndex(el));
    },
    'weapon-add': (name) => addMod(name),
    /* The stepper sends the rank it leads to; full rank is stored as "not set", as the stars do. */
    'weapon-rank': (rank, el) => {
      const i = slotIndex(el);
      const mod = IDX.mod.get(S.slots[i].mod);
      if (mod) setSlotField(i, 'rank', Number(rank) >= mod.maxRank ? null : Number(rank));
    },
    /* A click on the stars of a card: the star under the pointer is the rank. */
    'weapon-star': (value, el, ev) => {
      const star = ev.target.closest('i');
      if (star) setRank(slotIndex(el), Array.from(el.children).indexOf(star) + 1);
    },
    'weapon-field': (value, el) => setSlotField(slotIndex(el), el.dataset.path, value),
    'weapon-riven': (value, el) => setRiven(slotIndex(el), Number(el.dataset.k), el.dataset.field, value),
    'weapon-riven-layout': (value, el) => setRivenLayout(slotIndex(el), value),
    /* Riven slot count (2, 3 or 4 stat rows) from the selector beside the title; rows it hides come back when the count goes up. */
    'weapon-riven-slots': (value, el) => setRivenLayout(slotIndex(el), rivenLayoutForSlots(Number(value))),
    'weapon-arcane': (id) => pickArcane(id ? IDX.entry.get(id) : null),
    'weapon-drop': (payload, el) => {
      const i = slotIndex(el);
      if (payload.startsWith('mod:')) placeMod(payload.slice(4), i);
      else if (payload.startsWith('slot:')) moveSlot(Number(payload.slice(5)), i);
    },
    'weapon-search': (text) => {
      search = text;
      shown = FIRST_PAGE;
      redraw();
    },
    'weapon-sort': (value) => {
      shown = FIRST_PAGE;
      setUi('weapon.sort', value);
    },
    'weapon-cat': (value) => {
      shown = FIRST_PAGE;
      setUi('weapon.cat', value);
    },
    'weapon-more': () => {
      shown += NEXT_PAGE;
      redraw();
    }
  });

  registerView('weapon', {
    render: weaponView,
    reset() {
      search = '';
      shown = FIRST_PAGE;
    }
  });
}
