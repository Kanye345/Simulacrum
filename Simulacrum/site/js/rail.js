'use strict';
// The result rail (rail() of the mockup): the enemy with its bars and statuses, the kill
// time, shots, damage per shot and DPS, the critical tiers as the numbers that fly off
// the enemy, the damage by type and the active buffs. Every number is the engine's
// (last, lastModel); nothing here calculates damage.

const RAIL_CRIT_HUES = ['crit-none', 'crit-yellow', 'crit-orange', 'crit-red'];
const railPct = (share, digits = 1) => fmtNum(share * 100, digits) + '%';

/* The rail is 320 px wide: a number of a million or more is shortened ("1.33 B", "39.96 M") so that three of them
   fit in a row at any level. Below a million fmtBig's full number fits. railExact is the full number, for a tooltip. */
const RAIL_SCALES = [[1e18, 'Qi'], [1e15, 'Qa'], [1e12, 'T'], [1e9, 'B'], [1e6, 'M']];
function railNum(x) {
  if (x == null || !isFinite(x)) return '-';
  const a = Math.abs(x);
  if (a >= 1e21) return x.toExponential(2).replace('e+', 'e');
  for (const [size, suffix] of RAIL_SCALES) {
    if (a >= size) {
      const v = x / size, abs = Math.abs(v);
      return v.toFixed(abs >= 100 ? 1 : 2) + ' ' + suffix;
    }
  }
  return fmtBig(x);
}
const railExact = (x) => (x != null && isFinite(x) && Math.abs(x) >= 1e6 ? Math.round(x).toLocaleString('en-US') : '');
const railTitle = (x) => { const t = railExact(x); return t ? ` title="${esc(t)}"` : ''; };

/* A bar of segments with their share and colour, read out as one label. */
function railBar(segments, label, small) {
  return `<div class="bar${small ? ' bar--sm' : ''}" role="img" aria-label="${esc(label)}">${segments
    .map(([share, style]) => `<span class="bar__seg" style="--share: ${Number(share.toFixed(4))}; ${style}"></span>`)
    .join('')}</div>`;
}

/* The enemy's pools after scaling, in the order damage meets them. */
function railPools(r) {
  const e = r.enemy;
  return [
    e.overguard > 0 ? ['Overguard', e.overguard, 'pool-overguard'] : null,
    e.shield > 0 ? ['Shield', e.shield, 'pool-shield'] : null,
    ['Health', e.health, r.netArmor > 0 ? 'pool-armored' : 'pool-health']
  ].filter(Boolean);
}

function railHead(r) {
  const e = S.enemy;
  const level = r ? r.enemy.level : Math.max(1, Number(e.level) || 1);
  const sub = ['Level ' + level + (e.exi ? ' Eximus' : ''), e.sp ? 'Steel Path' : '', e.faction, r && r.head ? 'head' : ''].filter(Boolean).join(', ');
  return `<div class="target__head">
      ${picture(artUrl('enemy', e.name), 'target__picture')}
      <h1 class="target__name">${esc(e.name)}</h1>
      <button class="btn btn--ghost btn--sm" type="button" data-action="step" data-value="enemy">Edit</button>
      <p class="target__sub">${esc(sub)}</p>
    </div>`;
}

function railVitals(r, m) {
  const pools = railPools(r);
  /* Manual mode shows the stacks as entered; Auto the weapon's steady state. */
  const standing = S.enemy.dmode === 'manual'
    ? STACK_TYPES.map((t) => ({ type: t[0], stacks: appliedStacks(m, r, t[0]) })).filter((s) => s.stacks >= 1)
    : r.status.filter((s) => s.stacks >= 0.5).sort((a, b) => b.weight - a.weight);
  return `<div class="target__vitals">
      ${railBar(pools.map(([, amount, token]) => [amount, hue(token)]), pools.map(([name, amount]) => name + ' ' + fmtBig(amount)).join(', '))}
      <div class="target__pools">${pools.map(([name, amount, token]) => `<span${railTitle(amount)}>${mark(name, railNum(amount), hue(token))}</span>`).join('')}</div>
      <p class="muted"${railTitle(r.enemy.armor)}>Armor ${esc(railNum(r.enemy.armor) + (Math.abs(r.netArmor - r.enemy.armor) > 0.5 ? ' (net ' + railNum(r.netArmor) + ')' : ''))}, ${esc(fmtNum(r.DR * 100, 1))}% damage reduction</p>
      ${standing.length ? `<div class="target__status">${standing.map((s) => typeMark(s.type, '×' + Math.round(s.stacks))).join('')}</div>` : ''}
    </div>`;
}

function railKill(r) {
  const time = fmtTime(r.ttk);
  const at = time.lastIndexOf(' ');
  const [value, unit] = at > 0 ? [time.slice(0, at), time.slice(at + 1)] : [time, ''];
  return `<div class="kill">
      <span class="kill__value">${esc(value)}${unit ? `<span class="kill__unit">${esc(unit)}</span>` : ''}</span>
      <span class="kill__name">Time to kill</span>
      <span class="kill__shots"${railTitle(r.shotsToKill)}><span class="kill__count">${esc(r.shotsToKill == null ? '-' : railNum(r.shotsToKill))}</span>shots to kill</span>
    </div>`;
}

/* The caveats the old result line carried for heavy attacks and melee. */
function railNotes(r, m) {
  const notes = [];
  if (r.heavy) notes.push('Heavy attacks spend combo: DPS and time to kill are as if the combo were kept.');
  if (m.weapon.isMelee) {
    const st = r.stance;
    if (st && st.active) notes.push('Stance ' + st.name + ', combo ' + st.comboName + ' (' + st.key + '): ' + fmtNum(st.hitsPerSec, 2) + ' hits per second, average hit x' + fmtNum(st.avgMult, 3) + ' of a hit at 100%. Per hit stays one hit at 100%; DPS and time to kill use the combo. Combo lengths are approximate.');
    else notes.push((st && st.note ? st.note + ' ' : '') + 'Melee DPS is the hit times attack speed.');
  }
  return notes.map((text) => `<p class="note">${esc(text)}</p>`).join('');
}

function railCrit(r) {
  const mult = r.perShotHp / (r.hpPerProj * r.hitAvg || 1);
  const rows = r.tiers.map((x) => ({
    name: x.tier <= 0 ? 'No crit' : 'Tier ' + x.tier + (x.tier >= 4 ? '!' : ''),
    chance: fmtNum(x.prob * 100, 2) + '%',
    prob: x.prob,
    hue: Math.max(0, Math.min(3, x.tier)),
    bodyN: r.hpPerProj * x.body * mult,
    headN: r.hpPerProj * x.head * mult
  })).map((row) => Object.assign(row, { body: railNum(row.bodyN), head: railNum(row.headN) }));
  return `<section class="target__section">
      ${heading('Critical hits')}
      ${railBar(rows.map((row) => [row.prob, hue(RAIL_CRIT_HUES[row.hue])]), rows.map((row) => row.name + ' ' + row.chance).join(', '), true)}
      <div class="hits">
        <span class="hits__head"></span><span class="hits__head">Body</span><span class="hits__head">Head</span>
        ${rows
          .map(
            (row) =>
              `<span class="hits__chance">${esc(row.chance)} ${esc(row.name.toLowerCase())}</span><span class="hits__damage crit" data-tier="${row.hue}"${railTitle(row.bodyN)}>${esc(row.body)}</span><span class="hits__damage crit" data-tier="${row.hue}"${railTitle(row.headN)}>${esc(row.head)}</span>`
          )
          .join('')}
      </div>
    </section>`;
}

function railTypes(r) {
  const rows = r.rows.filter((x) => x.health > 0);
  const total = sum(rows.map((x) => x.health)) || 1;
  const perShot = r.perShotHp / (r.hpPerProj || 1);
  const named = rows.map((x) => ({ type: x.type, label: x.label || x.type, share: x.health / total, n: x.health * perShot, amount: railNum(x.health * perShot) }));
  return `<section class="target__section">
      ${heading('Damage by type')}
      ${railBar(named.map((x) => [x.share, typeHue(x.type)]), named.map((x) => x.label + ' ' + railPct(x.share)).join(', '), true)}
      <div class="types">
        ${named.map((x) => `${typeMark(x.type, undefined, x.label)}<span class="types__share">${esc(railPct(x.share))}</span><span class="types__amount"${railTitle(x.n)}>${esc(x.amount)}</span>`).join('')}
      </div>
    </section>`;
}

function railBuffs() {
  const active = activeEntries();
  const warning = arcaneWarning();
  const chips = active
    .map((en) => {
      const name = en.name + choiceText(en, getSt(en), summaryCtx()) + (entryState(en) === 'yes' ? '' : ' (n/a)');
      return `<li class="chip" title="${esc((SRC_LABEL[en.source] || en.source) + ' / ' + en.group)}"><span>${esc(name)}</span><button class="btn btn--ghost btn--sm btn--icon" type="button" aria-label="Remove ${esc(en.name)}" data-action="entry-on" data-value="false" data-id="${esc(en.id)}">${icon('x')}</button></li>`;
    })
    .join('');
  return `<section class="target__section">
      <div class="target__heading">${heading('Active buffs')}<button class="btn btn--ghost btn--sm" type="button" aria-label="Clear all buffs" data-action="clear-buffs"${active.length ? '' : ' disabled'}>Clear all</button></div>
      ${active.length ? `<ul class="chips">${chips}</ul>` : '<p class="muted">None selected</p>'}
      ${warning ? `<p class="note note--danger">${esc(warning)}</p>` : ''}
    </section>`;
}

/* figure() of ui.js with a shortened number and the full one as a tooltip. */
const railFigure = (x, name) => `<div class="figure"${railTitle(x)}><span class="figure__value">${esc(railNum(x))}</span><span class="figure__name">${esc(name)}</span></div>`;

/* The whole rail for the current result. */
function rail() {
  const r = last, m = lastModel;
  if (!r || calcError) {
    return `<div class="target__body">
    ${railHead(null)}
    <p class="note note--danger">${esc('Calculation error: ' + (calcError || 'no result'))}</p>
  </div>`;
  }
  return `<div class="target__body">
    ${railHead(r)}
    ${railVitals(r, m)}
    ${railKill(r)}
    <div class="figures">
      ${railFigure(r.perShotHp, r.heavy || (m && m.weapon && m.weapon.isMelee) ? 'Per hit' : 'Per shot')}
      ${railFigure(r.burstDPS, 'Burst DPS')}
      ${railFigure(r.sustDPS, 'Sustained DPS')}    </div>
    ${railNotes(r, m)}
    ${railCrit(r)}
    ${railTypes(r)}
    ${railBuffs()}
  </div>`;
}
