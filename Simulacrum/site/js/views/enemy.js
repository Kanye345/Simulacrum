'use strict';
// The Enemy view: who you shoot at (left) and what the level makes of them (right).
// Every number comes from the engine through insightEnemy(last, lastModel); the inputs
// are the fields of the old Enemy step, all set through setField() and friends in state.js.
{
  /* The stack fields of the manual mode: label, path, limit as in the old inputs. */
  /* Every status type, in the order of the game's damage types; the limit is the engine's cap (STATUS_MAX), 99 where it has none. */
  const STACK_FIELDS = STACK_TYPES.map(([type, key]) => [type + ' stacks', 'enemy.stacks.' + key, type === 'Corrosive' ? 30 : type === 'Puncture' ? 10 : STATUS_MAX[type] || 99]);

  const fixed = (x, digits) => (x == null || !isFinite(x) ? '–' : Number(x).toLocaleString('en-US', { maximumFractionDigits: digits }));
  const plural = (n, one, many) => (n === 1 ? one : many);

  /* A number input bound to a path of S; the path is also the key that keeps the field the same element across redraws. */
  function field(label, path, unit, more) {
    return numberField(label, getPath(path), unit, Object.assign({ action: 'field', key: 'enemy.' + path, attrs: { 'data-path': path, 'data-type': 'number' } }, more));
  }

  /*
    The advanced group is open when the user opened it, and by itself for a custom enemy, whose base
    stats are the point of choosing it. Closing it on a custom enemy is remembered as its own value, so that
    a "closed" from a real enemy does not keep the custom enemy's fields hidden.
  */
  const advancedOpen = () => S.ui['enemy.advanced'] === 'open' || (!!S.enemy.custom && S.ui['enemy.advanced'] !== 'closed-custom');
  const advancedClosedValue = () => (S.enemy.custom ? 'closed-custom' : 'closed');

  function picturePlace(e) {
    return picture(artUrl('enemy', e.name), 'enemy__picture');
  }

  function levelRow(e) {
    return `<div class="form__row">
        <label class="control"><span class="control__label">Level</span><input class="field field--level" type="number" min="1" max="9999" step="1" value="${esc(e.level)}" data-action="field" data-path="enemy.level" data-type="number" data-key="enemy.level"></label>
        ${control('Hit location', segment('Hit location', [['body', 'Body'], ['head', 'Head']], e.hit, { action: 'field', attrs: { 'data-path': 'enemy.hit' } }))}
      </div>
      <div class="form__row">
        ${toggle('Steel Path', e.sp, { action: 'field', key: 'enemy.sp', attrs: { 'data-path': 'enemy.sp' } })}
        ${toggle('Eximus', e.exi, { action: 'field', key: 'enemy.exi', attrs: { 'data-path': 'enemy.exi' } })}
      </div>`;
  }

  /* One status the weapon keeps on the enemy: a capped one shows lit pips in its damage type's colour, an uncapped one its number. */
  function stackRow(s) {
    const lit = Math.round(s.stacks);
    const pips = s.cap
      ? `<span class="pips" style="${typeHue(s.type)}" role="img" aria-label="${esc(fmtNum(s.stacks, 1))} of ${s.cap} stacks">${Array.from({ length: s.cap }, (unused, i) => `<span class="pip" data-on="${i < lit}"></span>`).join('')}</span>`
      : `<span class="muted">${s.tick != null ? 'No cap' : ''}</span>`;
    const amount = s.cap ? `${fmtNum(s.stacks, 1)} / ${s.cap}` : fmtNum(s.stacks, 1);
    const quiet = s.inert || (!s.standing && s.tick == null);
    return `${typeMark(s.type)}${pips}<span class="num">${esc(amount)}</span><span class="${quiet ? 'stacks__quiet' : 'muted'}">${esc(times(s.effect))}</span>`;
  }

  function standingNote(info) {
    if (!info.statuses.length) return 'Your weapon puts no status on the enemy.';
    const parts = ['Average stacks while you keep firing.'];
    if (info.ogUp) parts.push('Overguard is up: statuses still land (crowd control is ignored), and Cold is held to ' + info.coldCap + ' stacks.');
    parts.push(info.count
      ? `${info.count} status ${plural(info.count, 'type counts', 'types count')} as standing: ${info.standing.join(', ')}.`
      : 'No status type counts as standing.');
    if (info.below.length) parts.push(`${info.below.join(', ')} ${plural(info.below.length, 'stays', 'stay')} below half a stack.`);
    if (info.immune.length) parts.push(`${S.enemy.name} is immune to ${info.immune.join(', ')}.`);
    return parts.join(' ');
  }

  function statusGroup(e, info) {
    const auto = e.dmode !== 'manual';
    let body;
    if (auto) {
      body = info
        ? `<div class="stacks">${info.statuses.map(stackRow).join('')}</div><p class="note">${esc(standingNote(info))}</p>`
        : '<p class="note">No result to read the statuses from.</p>';
    } else {
      body = `<div class="form__row">${STACK_FIELDS.map(([label, path, max]) => field(label, path, '', { min: 0, max, step: 1 })).join('')}${field('Status types on target', 'cond.uniq', '', { min: 0, max: 20, step: 1 })}</div>
        <p class="note">${esc('Status types on target counts every type above with at least 1 stack, until you type a number of your own. "Estimate once from this weapon" goes back to counting.')}</p>
        <div><button class="btn" type="button" data-action="enemy-estimate">Estimate once from this weapon</button></div>`;
    }
    return `<div class="form__group">
        ${heading('Status on the enemy')}
        ${segment('Status on the enemy', [['auto', 'Auto from your weapon'], ['manual', 'Manual']], auto ? 'auto' : 'manual', { action: 'field', attrs: { 'data-path': 'enemy.dmode' } })}
        ${body}
      </div>`;
  }

  /* Distance, target size, spread and reloads: what happens between the muzzle and the enemy. Saved in S.eng (FIELDS in state.js). */
  function engagementGroup() {
    const g = S.eng;
    return `<div class="form__group">
        ${heading('Engagement')}
        <div class="form__row">
          ${field('Distance to target', 'eng.dist', 'm', { min: 0, step: 1 })}
          ${field('Distance from blast centre', 'eng.blast', 'm', { min: 0, step: 0.5 })}
          ${field('Target size, radius', 'eng.size', 'm', { min: 0.05, step: 0.05 })}
        </div>
        <div class="form__row">
          ${selectField('Spread', [['max', 'Sustained fire (max deviation)'], ['avg', 'Average'], ['min', 'Aimed first shot (min deviation)']], g.spread, { action: 'field', key: 'eng.spread', attrs: { 'data-path': 'eng.spread' } })}
          ${toggle('Count reloads', g.reloads, { action: 'field', key: 'eng.reloads', attrs: { 'data-path': 'eng.reloads' } })}
        </div>
        <div class="form__row">
          ${toggle('Recoil', g.recoil, { action: 'field', key: 'eng.recoil', attrs: { 'data-path': 'eng.recoil' } })}
          ${field('Recoil drift (degrees assumed)', 'eng.drift', 'deg', { min: 0, step: 0.1, placeholder: fmtNum(recoilBase(curWeapon(), curAttack())), disabled: !g.recoil })}
        </div>
        <div class="form__row">
          ${selectField('Pellet distribution (assumed)', [['centre', 'Centre-weighted (random angle)'], ['even', 'Even across the cone']], g.pellets, { action: 'field', key: 'eng.pellets', attrs: { 'data-path': 'eng.pellets' } })}
          ${curWeapon().class === 'Sniper Rifle' ? selectField('Sniper combo', [['1', '×1 (no combo)'], ['1.5', '×1.5 (start of a string of hits)'], ['2', '×2 (after about 5 hits in a row)']], g.sniper, { action: 'field', key: 'eng.sniper', attrs: { 'data-path': 'eng.sniper' } }) : ''}
        </div>
        <p class="note">${esc('Distance sets damage falloff, the range cut-off, travel time of projectiles and how many pellets land. Blast distance is used by explosions (area attacks). Spread uses the weapon\'s own deviation angles. Reloads are added to the time to kill when counted. Recoil drift is how far the reticle drifts off the target during sustained fire before recoil mods; the wiki names a recoil tier per weapon but gives no numbers, so the degrees are assumed (leave the field empty to use the weapon\'s value, or type your own). Drift lowers how many shots land. Pellet distribution is an assumption: the wiki only says extra pellets take random trajectories within the spread cone; centre-weighted bunches them toward the reticle, even spreads them over the whole cone; melee, area attacks, beams and Arca Plasmor ignore it.' + (curWeapon().class === 'Sniper Rifle' ? ' Sniper combo multiplies the whole hit and the procs it applies; it drops back after about 6 s without a hit.' : ''))}</p>
      </div>`;
  }

  function stripGroup() {
    return `<div class="form__group">
        ${heading('Armor strip')}
        <div class="form__row">
          ${field('Armor strip', 'enemy.stripPct', '%', { min: 0, max: 100, step: 1 })}
          ${field('Flat armor removed', 'enemy.stripFlat', '', { min: 0, step: 1 })}
          ${field('Corrosive Projection auras', 'enemy.cp', '', { min: 0, max: 4, step: 1 })}
        </div>
      </div>`;
  }

  /* The base stats of the enemy (every enemy, not only a custom one, as in the old page), the weak point and what Overguard and headshots do. */
  /* A base-level input with, under it, what that pool is at the effective level (the number of the "At level" panel). */
  function baseField(label, path, key, info) {
    const pool = info && info.pools.find((p) => p.key === key);
    let line = '';
    if (info) {
      const scaled = pool ? (key === 'armor' ? fixed(pool.scaled, 0) : fmtBig(pool.scaled)) : '–';
      line = `<span class="field-note__line">${esc(`Level ${info.level.effective}: ${scaled}`)}</span>`;
    }
    return `<div class="field-note">${field(label, path, '', { min: 0, step: 1 })}${line}</div>`;
  }

  function advancedGroup(e, info) {
    const open = advancedOpen();
    const fold = `<button class="fold" type="button" aria-expanded="${open}" aria-controls="enemy-advanced" data-action="ui" data-ui="enemy.advanced" data-value="${open ? advancedClosedValue() : 'open'}">Advanced${icon(open ? 'chevron-up' : 'chevron')}</button>`;
    if (!open) return `<div class="form__group">${fold}</div>`;
    return `<div class="form__group">${fold}
        <div class="form__group" id="enemy-advanced">
          <div class="form__row">
            ${selectField('Damage-type column', COLUMNS, e.column, { action: 'field', key: 'enemy.column', attrs: { 'data-path': 'enemy.column' } })}
            ${field('Base level', 'enemy.baseLevel', '', { min: 1, step: 1 })}
            ${baseField('Base health', 'enemy.health', 'health', info)}
            ${baseField('Base shield', 'enemy.shield', 'shield', info)}
            ${baseField('Base armor', 'enemy.armor', 'armor', info)}
            ${field('Head multiplier', 'enemy.head', '', { min: 0, step: 0.1 })}
          </div>
          <div class="form__row">
            ${field('Extra weak point bonus', 'enemy.weak', '', { step: 0.1 })}
            ${toggle('Overguard up (crowd control ignored, Cold max 4)', e.ogIntact, { action: 'field', key: 'enemy.ogIntact', attrs: { 'data-path': 'enemy.ogIntact' } })}
            ${toggle('Headshots can crit', e.headCrits, { action: 'field', key: 'enemy.headCrits', attrs: { 'data-path': 'enemy.headCrits' } })}
            ${selectField('Cold stack limit (untested)', [['10', '10 (wiki: the 10th stack freezes, +1.0)'], ['9', '9 (U45 game data, +0.5 at most)']], S.eng.coldCap === '9' ? '9' : '10', { action: 'field', key: 'eng.coldCap', attrs: { 'data-path': 'eng.coldCap' } })}
          </div>
        </div>
      </div>`;
  }

  function scaledPanel(info) {
    const pools = info.pools;
    const level = info.level;
    const rows = pools
      .map((p) => {
        const token = p.key === 'overguard' ? 'pool-overguard' : p.key === 'shield' ? 'pool-shield' : 'pool-armored';
        const scaled = p.key === 'armor' ? fixed(p.scaled, 0) : fmtBig(p.scaled);
        return `${mark(p.label, undefined, hue(token))}<span class="scaled__base">${esc(p.base == null || p.key === 'overguard' ? '–' : fixed(p.base, 0))}</span><span class="scaled__now">${esc(scaled)}</span>`;
      })
      .join('');
    const notes = [];
    if (level.steelPath) notes.push('Steel Path adds 100 levels and multiplies health and shields by 2.5.');
    if (level.eximus) {
      const own = pools.filter((p) => p.eximusBase != null).map((p) => `${p.label.toLowerCase()} ${fixed(p.eximusBase, 0)}`);
      notes.push(own.length ? `Eximus base at level ${level.effective}: ${own.join(' and ')}.` : 'Eximus gets Overguard, which is not part of the base stats.');
    }
    return `<section class="panel">
        ${heading('At level ' + level.effective)}
        <div class="scaled">
          <span></span><span class="scaled__head">Base, level ${esc(level.base)}</span><span class="scaled__head">Level ${esc(level.effective)}</span>
          ${rows}
        </div>
        ${notes.map((text) => `<p class="note">${esc(text)}</p>`).join('')}
      </section>`;
  }

  function armorSection(info) {
    const a = info.armor;
    const blocked = Math.round(a.reduction * 1000) / 10;
    const text = a.scaled > 0
      ? `of the damage to health is blocked by ${fixed(a.net, 0)} net armor${a.sources.length ? ` (${a.sources.join(', ')})` : ''}.`
      : 'This enemy has no armor, so health takes the full damage.';
    return `<section class="section">
        ${heading('Armor')}
        <div class="gauge">
          <span class="gauge__value">${esc(fixed(blocked, 1))}%</span>
          <div class="bar" role="img" aria-label="${esc(fixed(blocked, 1))}% of the damage is blocked">
            <span class="bar__seg" style="--share: ${a.reduction.toFixed(4)}; ${hue('pool-armored')}"></span>
            <span class="bar__seg" style="--share: ${(1 - a.reduction).toFixed(4)}; ${hue('bg-overlay')}"></span>
          </div>
          <p class="gauge__text">${esc(text)}</p>
        </div>
      </section>`;
  }

  /* The column's modifiers: what it is weak against and what it resists; the weapon's own types are said so. */
  function weakSection(info) {
    const line = (item, verb, loss) =>
      `${typeMark(item.type)}<span class="weak__value${loss ? ' weak__value--loss' : ''}">${esc(times('x' + fmtNum(item.mult, 2)))}</span><span class="muted">${esc(info.column)} ${verb}${item.hit ? '' : ', your weapon deals none'}</span>`;
    const weak = info.weak.map((item) => line(item, 'are vulnerable', false)).join('');
    const resist = info.resist.map((item) => line(item, 'resist it', true)).join('');
    const none = !info.weak.length && !info.resist.length;
    return `<section class="section">
        ${heading(info.weak.length || none ? 'Weak against' : 'Resists')}
        ${none ? `<p class="note">${esc(info.column)} take ×1 from every type.</p>` : ''}
        ${info.weak.length ? `<div class="weak">${weak}</div>` : ''}
        ${info.weak.length && info.resist.length ? heading('Resists') : ''}
        ${info.resist.length ? `<div class="weak">${resist}</div>` : ''}
        ${none ? '' : `<p class="note">Every other type deals ×1.${info.weak.length && !info.resist.length ? ` ${esc(info.column)} resist none.` : ''}</p>`}
      </section>`;
  }

  function renderEnemy() {
    const e = S.enemy;
    const info = last && lastModel && !calcError ? insightEnemy(last, lastModel) : null;
    const left = `<div class="form">
        <div class="form__group">
          ${picturePlace(e)}
          ${picker('enemy')}
          ${levelRow(e)}
        </div>
        ${engagementGroup()}
        ${statusGroup(e, info)}
        ${stripGroup()}
        ${advancedGroup(e, info)}
      </div>`;
    const right = info
      ? `<div class="form">${scaledPanel(info)}${armorSection(info)}${weakSection(info)}</div>`
      : `<div class="form"><p class="note note--danger">${esc('No result to show: ' + (calcError || 'the calculation has not run'))}</p></div>`;
    return `<div class="enemy">${left}${right}</div>`;
  }

  defineActions({
    'enemy-estimate': () => estimateDebuffs()
  });

  registerView('enemy', { render: renderEnemy });
}
