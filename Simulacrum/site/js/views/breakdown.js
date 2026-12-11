'use strict';
// The Breakdown view: how the numbers came about. Two ledgers (one shot, then from shot to
// kill) whose rows come from insightShot and insightKill, the engine's own text on request,
// and the tables of critical tiers, damage types and statuses. No number is calculated here.
{
  const OPEN_KEY = 'breakdown.open';
  const TRACE_KEY = 'breakdown.trace';

  const fixed = (x, digits) => (x == null || !isFinite(x) ? '–' : Number(x).toLocaleString('en-US', { maximumFractionDigits: digits }));
  /* A sentence of the engine with its typewriter signs set properly (the mockup's prose()). */
  const prose = (text) => times(text).replace(/ x (?!=)/g, ' × ').replace(/->/g, '→');
  /* Only <code>..</code> of the engine's own trace strings becomes markup; everything else is text. */
  function traceLine(line) {
    return String(line)
      .split(/(<code>.*?<\/code>)/g)
      .map((part) => {
        const code = /^<code>(.*)<\/code>$/.exec(part);
        return code ? `<code>${esc(prose(code[1]))}</code>` : esc(prose(part));
      })
      .join('');
  }

  /* The running total of a row: whole numbers from 100 on; the exact figure stands in the detail behind the "?". */
  const afterOf = (entry) => (entry.after == null || !isFinite(entry.after) ? entry.afterText : fixed(entry.after, Math.abs(entry.after) >= 100 ? 0 : 2));

  /* One step of a ledger. The name leads; the "?" at the end of the row opens the detail under what is in it, in place. */
  function ledgerRow(entry, opened) {
    const open = entry.key === opened;
    const id = 'detail-' + entry.key;
    const tone = entry.trend === 'loss' ? 'loss' : 'factor';
    return `<tr data-key="${esc(entry.key)}">
            <th class="ledger__cell ledger__name" scope="row">${esc(entry.name)}</th>
            <td class="ledger__cell ledger__parts">${esc(entry.parts)}<div class="ledger__detail" id="${esc(id)}"${open ? '' : ' hidden'}>${entry.detail.map((line) => `<p>${esc(prose(line))}</p>`).join('')}</div></td>
            <td class="ledger__cell ledger__num ledger__num--${tone}">${esc(entry.factorText)}</td>
            <td class="ledger__cell ledger__num">${entry.unit ? `<span class="ledger__unit">${esc(entry.unit)}</span>` : ''}${esc(afterOf(entry))}</td>
            <td class="ledger__cell ledger__aside"><button class="hint" type="button" aria-expanded="${open}" aria-controls="${esc(id)}" aria-label="How ${esc(entry.name)} is calculated" data-action="ui" data-ui="${OPEN_KEY}" data-value="${open ? '' : esc(entry.key)}">${icon('help')}</button></td>
          </tr>`;
  }

  function ledger(title, lastColumn, rows, result, opened) {
    return `<table class="ledger">
        <caption class="subhead ledger__title">${esc(title)}</caption>
        <colgroup><col class="ledger__col--name"><col><col class="ledger__col--factor"><col class="ledger__col--after"><col class="ledger__col--aside"></colgroup>
        <thead><tr><th class="ledger__label" scope="col">Step</th><th class="ledger__label" scope="col">What is in it</th><th class="ledger__label ledger__label--num" scope="col">Multiplier</th><th class="ledger__label ledger__label--num" scope="col">${esc(lastColumn)}</th><td></td></tr></thead>
        <tbody>
          ${rows.map((entry) => ledgerRow(entry, opened)).join('\n          ')}
        </tbody>
        <tfoot><tr>
          <th class="ledger__cell ledger__cell--result ledger__name ledger__name--result" scope="row">${esc(result.name)}</th>
          <td class="ledger__cell ledger__cell--result ledger__parts">${esc(result.parts)}</td>
          <td class="ledger__cell ledger__cell--result"></td>
          <td class="ledger__cell ledger__cell--result ledger__num ledger__num--result">${esc(result.valueText)}</td>
          <td class="ledger__cell ledger__cell--result"></td>
        </tr></tfoot>
      </table>`;
  }

  function calculation(r, m) {
    const shot = insightShot(r, m);
    const kill = insightKill(r, m);
    const opened = S.ui[OPEN_KEY] || '';
    const traceOpen = S.ui[TRACE_KEY] === 'open';
    const killResult = Object.assign({}, kill.result, { parts: kill.result.parts + (kill.note ? ', ' + kill.note : '') });
    return `<section class="section">
      ${heading('How this was calculated')}
      ${ledger('One shot', 'Damage', shot.rows, shot.result, opened)}
      ${ledger('From shot to kill', 'Result', kill.rows, killResult, opened)}
      <div class="detail">
        <button class="btn" type="button" aria-expanded="${traceOpen}" aria-controls="calculation-detail" data-action="ui" data-ui="${TRACE_KEY}" data-value="${traceOpen ? '' : 'open'}">Detailed calculation info${icon(traceOpen ? 'chevron-up' : 'chevron')}</button>
        ${traceOpen ? `<ol class="steps" id="calculation-detail">${r.trace.map((line) => `<li class="step"><span>${traceLine(line)}</span></li>`).join('')}</ol>` : ''}
      </div>
    </section>`;
  }

  /* A table from a head row and body rows of ready cells; the first `plain` columns stay left, the rest are numbers. */
  function table(head, rows, plain) {
    const cls = (i) => (i >= plain ? ' class="table__num"' : '');
    return `<table class="table">
        <thead><tr>${head.map((cell, i) => `<th scope="col"${cls(i)}>${esc(cell)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map((row) => `<tr>${row.map((cell, i) => `<td${cls(i)}>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>`;
  }

  function critSection(r) {
    const mult = r.perShotHp / (r.hpPerProj * r.hitAvg || 1);
    const rows = r.tiers.map((x) => {
      const tier = Math.max(0, Math.min(3, x.tier));
      const name = x.tier <= 0 ? 'No crit' : 'Tier ' + x.tier + (x.tier >= 4 ? '!' : '');
      return [esc(name), esc(fixed(x.prob * 100, 2) + '%'), esc(fixed(x.body, 3)), `<span class="crit" data-tier="${tier}">${esc(fmtBig(r.hpPerProj * x.body * mult))}</span>`, esc(fixed(x.head, 3)), `<span class="crit" data-tier="${tier}">${esc(fmtBig(r.hpPerProj * x.head * mult))}</span>`];
    });
    const note = `Crit chance ${fmtNum(r.CC * 100, 2)}%, crit damage x${fmtNum(r.CD, 3)}. Average multiplier x${fmtNum(r.bodyAvg, 3)} body, x${fmtNum(r.headAvg, 3)} head (head multiplier ${fmtNum(r.headMult, 2)}).${r.B.critTierUp ? ` Tier-up chance ${fmtNum(r.B.critTierUp * 100)}% is included in the tiers above.` : ''} Damage columns are per shot against the selected pools’ health.`;
    return `<section class="section">
      ${heading('Critical tiers')}
      ${table(['Tier', 'Chance', 'Body ×', 'Body damage', 'Head ×', 'Head damage'], rows, 1)}
      <p class="note">${esc(prose(note))}</p>
    </section>`;
  }

  function typeSection(r, m) {
    const rows = r.rows.map((x) => {
      const label = x.label || (x.parts && x.parts.length === 2 ? x.type + ' (' + x.parts.join(' + ') + ')' : x.type);
      return [typeMark(x.type, undefined, label), ...[fixed(x.base || 0, 3), fixed(x.q, 3), fixed(x.afterF, 3), '×' + fixed(x.mod, 2), fixed(x.health, 3), fixed(x.shield, 3), fixed(x.og, 3)].map(esc)];
    });
    return `<section class="section">
      ${heading('Per damage type', (m.attack && m.attack.name) || '')}
      ${table(['Type', 'Base', 'Modded', '× Faction', '× Type', 'Health', 'Shield', 'Overguard'], rows, 1)}
    </section>`;
  }

  /* The cap of a status type's stacks, or null where there is none. */
  const stackCap = (type, r) => (STATUS_MAX[type] ? (type === 'Cold' ? r.coldCap : STATUS_MAX[type]) + (type === 'Corrosive' ? r.B.corrosionMaxStacks || 0 : type === 'Puncture' ? r.B.punctureMaxStacks || 0 : 0) : null);   // Cold: res.coldCap (4 while Overguard is up)

  function statusSection(r, m) {
    const manual = S.enemy.dmode === 'manual';
    /* Manual shows the stacks as entered (raised to a buff's minimum); Auto the steady-state estimate. */
    const stacksOf = (s) => (manual ? appliedStacks(m, r, s.type) : s.stacks);
    const rows = r.status.map((s) => [
      typeMark(s.type),
      ...[fixed(r.SC * s.weight * 100, 1) + '%', fixed(s.weight * 100, 1) + '%', fixed(s.perSec, 3), fixed(s.duration, 1) + ' s', fixed(stacksOf(s), manual ? 0 : 1) + (s.max ? ' / ' + s.max : ''), s.tick != null ? fixed(s.tick, 2) : '–', s.dotDps != null ? fixed(s.dotDps, 2) : '–'].map(esc)
    ]);
    for (const f of r.forcedRows || []) rows.push([esc('Forced: ' + f.name), ...[fixed(f.count, 2) + ' per hit', '–', fixed(f.perSec, 3), '–', '–', '–', '–'].map(esc)]);
    if (manual) {
      /* Stacks the user entered for a type the weapon does not apply still stand on the enemy. */
      for (const [type] of STACK_TYPES) {
        if (r.status.some((s) => s.type === type)) continue;
        const n = appliedStacks(m, r, type);
        if (n > 0) rows.push([typeMark(type), ...['–', '–', '–', '–', fixed(n, 0) + (stackCap(type, r) ? ' / ' + stackCap(type, r) : ''), '–', '–'].map(esc)]);
      }
    }
    const stackNote = manual ? 'Stacks: as you entered them (Manual).' : 'Stacks are steady-state at sustained fire (Auto); the time to kill builds them up shot by shot.';
    const note = `${stackNote} Chance per hit is the status chance times the type’s share. Slash, Heat, Toxin and Electricity DoTs have no practical cap. The DoT seed takes the head multiplier on a head hit (wiki: body-part multipliers count); separate multipliers count, and whether the 2x headshot-crit bonus counts is assumed (it does not here); heavy-attack multipliers do not. The "+1" of a tick counts once per tick for Heat, Electricity and Gas (their stacks are consolidated) and once per stack for Slash and Toxin. Blast: every proc detonates on its own when it ends, for 0.3 x its seed (modded base, no faction) after armor; stacks never merge into a bigger blast on the target (lab U45). Total DoT DPS on health ${fixed(r.dotDps, 1)}.${r.immune.length ? ` Immune: ${r.immune.join(', ')}.` : ''}`;
    return `<section class="section">
      ${heading('Status')}
      <p class="note">${esc(`Status chance ${fmtNum(r.SC * 100, 1)}% per hit`)}</p>
      ${rows.length ? table(['Type', 'Chance per hit', 'Share', 'Procs/s', 'Lasts', 'Stacks', 'DoT tick', 'DoT DPS'], rows, 1) : ''}
      <p class="note">${esc(rows.length ? note : 'This attack puts no status on the enemy. ' + note)}</p>
    </section>`;
  }

  /* The enemy pool by pool: base, curve, level and Steel Path factors, what one shot does to it and how many shots it takes. */
  function enemySection(r, m) {
    const p = insightPools(r, m);
    const per = r.heavy || (m.weapon && m.weapon.isMelee) ? 'Per hit' : 'Per shot';
    const token = { overguard: 'pool-overguard', shield: 'pool-shield', health: 'pool-health' };
    const rows = p.rows.map((x) => [
      mark(x.label, undefined, hue(token[x.key])),
      esc(x.base == null ? '–' : fixed(x.base, 2)), esc(x.curve), esc('×' + fixed(x.mult, 4)), esc(x.sp !== 1 ? '×' + fixed(x.sp, 2) : '–'), esc(fmtBig(x.scaled)),
      esc(fmtBig(x.perShot)), esc(fmtBig(x.perSec)), esc(x.shots == null ? '–' : fixed(x.shots, 1))
    ]);
    const a = p.armor;
    if (a) rows.push([mark('Armor', undefined, hue('pool-armored')), esc(fixed(a.base, 0)), esc('Armor'), esc('×' + fixed(a.mult, 4)), esc('–'), esc(fixed(a.scaled, 0)), esc('net ' + fixed(a.net, 0)), esc('blocks ' + fixed(a.reduction * 100, 1) + '%'), esc('×' + fixed(a.factor, 3))]);
    const armorNote = a ? `Armor ${fixed(a.scaled, 0)}${a.sources.length ? ', less ' + a.sources.join(', ') : ''} = net ${fixed(a.net, 0)}, which blocks ${fixed(a.reduction * 100, 1)}% of the damage to health (0.9 × √(net / 2,700)): ×${fixed(a.factor, 3)}.` : '';
    return `<section class="section">
      ${heading('Enemy at level ' + p.level, S.enemy.name || '')}
      ${table(['Pool', 'Base', 'Curve', '× Level', '× Steel Path', 'Now', per, 'Per second', per === 'Per hit' ? 'Hits, no DoT' : 'Shots, no DoT'], rows, 1)}
      ${[armorNote].concat(p.notes).filter(Boolean).map((text) => `<p class="note">${esc(prose(text))}</p>`).join('')}
    </section>`;
  }

  /* The fight shot by shot: what is left of each pool, as the kill simulation saw it. */
  function timelineSection(r, m) {
    const tl = insightTimeline(r, m, 10);
    if (!tl) return `<section class="section">${heading('Kill timeline')}<p class="note">${esc('No kill: this build cannot get through the enemy’s pools.')}</p></section>`;
    const melee = !!(m.weapon && m.weapon.isMelee);
    const share = (v) => (tl.total > 0 ? Math.max(0, v) / tl.total : 0);
    const rows = tl.rows.map((x) => {
      const left = share(x.og) + share(x.sh) + share(x.hp);
      const bar = `<div class="bar bar--sm" role="img" aria-label="${esc(fixed(left * 100, 1))}% of the pools left">${x.og > 0 ? `<span class="bar__seg" style="--share: ${share(x.og).toFixed(4)}; ${hue('pool-overguard')}"></span>` : ''}${x.sh > 0 ? `<span class="bar__seg" style="--share: ${share(x.sh).toFixed(4)}; ${hue('pool-shield')}"></span>` : ''}${x.hp > 0 ? `<span class="bar__seg" style="--share: ${share(x.hp).toFixed(4)}; ${hue('pool-health')}"></span>` : ''}<span class="bar__seg" style="--share: ${Math.max(0, 1 - left).toFixed(4)}; ${hue('bg-overlay')}"></span></div>`;
      const cells = [esc(fixed(x.t, 2) + ' s'), esc(fixed(x.shot, 0)), bar];
      if (tl.max.og > 0) cells.push(esc(fmtBig(x.og)));
      if (tl.max.sh > 0) cells.push(esc(fmtBig(x.sh)));
      cells.push(esc(fmtBig(x.hp)));
      return cells;
    });
    const head = ['Time', melee ? 'Hits' : 'Shots', 'Left'].concat(tl.max.og > 0 ? ['Overguard'] : [], tl.max.sh > 0 ? ['Shield'] : [], ['Health']);
    return `<section class="section">
      ${heading('Kill timeline', fixed(r.ttk, 2) + ' s')}
      ${table(head, rows, 3)}
      ${tl.marks.map((text) => `<p class="note">${esc(prose(text))}</p>`).join('')}
      <p class="note">${esc('Expected values: every ' + (melee ? 'hit' : 'shot') + ' carries the average damage, statuses build up shot by shot, damage over time ticks between them.')}</p>
    </section>`;
  }

  /* The same build at level 1, 100 and the selected level, with and without the Steel Path. */
  function levelSection(m) {
    const rows = insightLevels(m, [1, 100]);
    const anyOg = rows.some((x) => x.og > 0), anySh = rows.some((x) => x.sh > 0), anyAr = rows.some((x) => x.armor > 0);
    const body = rows.map((x) => {
      const cells = [esc(fixed(x.level, 0) + (x.selected ? ' (selected)' : '')), esc(x.steelPath ? 'Yes' : 'No')];
      if (anyOg) cells.push(esc(fmtBig(x.og)));
      if (anySh) cells.push(esc(fmtBig(x.sh)));
      cells.push(esc(fmtBig(x.hp)));
      if (anyAr) cells.push(esc(x.armor > 0 ? fixed(x.armor, 0) + ' (net ' + fixed(x.net, 0) + ')' : '–'));
      cells.push(esc(fmtBig(x.perShot)), esc(x.shots == null ? '–' : fixed(x.shots, 0)), esc(x.ttk == null ? 'no kill' : fixed(x.ttk, 2) + ' s'));
      return cells;
    });
    const head = ['Level', 'Steel Path'].concat(anyOg ? ['Overguard'] : [], anySh ? ['Shield'] : [], ['Health'], anyAr ? ['Armor'] : [], ['Per shot to health', 'Shots', 'Time to kill']);
    return `<section class="section">
      ${heading('Time to kill by level')}
      ${table(head, body, 2)}
      <p class="note">${esc('The same build against ' + (S.enemy.name || 'the enemy') + '. Steel Path adds 100 levels and ×2.5 health and shields (provisional: measured before Update 45).')}</p>
    </section>`;
  }
  function renderBreakdown() {
    if (!last || !lastModel || calcError) return `<p class="note note--danger">${esc('No result to show: ' + (calcError || 'the calculation has not run'))}</p>`;
    return calculation(last, lastModel) + enemySection(last, lastModel) + critSection(last) + typeSection(last, lastModel) + statusSection(last, lastModel) + timelineSection(last, lastModel) + levelSection(lastModel);
  }

  registerView('breakdown', { render: renderBreakdown });
}
