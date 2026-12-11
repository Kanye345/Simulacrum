// Turns the OpenWF lab pass 4 records (u45lab/verify4.json) into research/lab4.json, the source merge_enemies.cjs trusts most.
//
//   node tools/build_lab4.cjs [--verify <verify4.json>] [--out <file>]
//
// Only measurements go in: a record whose verdict is verified or contradicted, and for armour only a base solved from reads
// inside the 200..2700 clamp of GetArmourRating that fit within 1.6 armour (a read at the floor is only a bound, so the
// inconclusive records stay out). Each unit keeps its record id, agent, verdict and evidence file, so the audit can name them.
// The output is sorted by id and written the same way each time, so a re-run gives a byte-identical file.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const option = (flag, fallback) => { const at = args.indexOf(flag); return at >= 0 ? args.splice(at, 2)[1] : fallback; };
const scratch = path.resolve(root, '..', '..', 'Korp', '_scratch', 'damage');
const verifyFile = option('--verify', path.join(scratch, 'u45lab', 'verify4.json'));
const outFile = option('--out', path.join(root, 'research', 'lab4.json'));

const FIT_MAX = 1.6;
/* the lab's curve names to the app's curve groups (merge_enemies.cjs CENSUS_HEALTH / CENSUS_SHIELD) */
const HEALTH = { default: 'murmur', grineer: 'grineer', corpus: 'corpus', infested: 'infested', orokin: 'corrupted', techrot: 'techrot' };
const SHIELD = { default: 'grineer', grineer: 'grineer', infested: 'grineer', corpus: 'corpus', orokin: 'corrupted', techrot: 'techrot' };
const FACTION = { Infestation: 'Infested', Infested: 'Infested', Corpus: 'Corpus', Grineer: 'Grineer' };

const records = JSON.parse(fs.readFileSync(verifyFile, 'utf8'));
const units = [], skipped = [], rules = [];
const curves = (m, out) => {
  if (m && m.healthCurve && m.healthCurve.err < 0.005 && HEALTH[m.healthCurve.best]) out.healthGroup = HEALTH[m.healthCurve.best];
  if (m && m.shieldCurve && m.shieldCurve.err < 0.005 && SHIELD[m.shieldCurve.best]) out.shieldGroup = SHIELD[m.shieldCurve.best];
};
for (const x of records) {
  const base = { id: x.id, unit: String(x.unit).trim(), agent: x.agent || null, verdict: x.verdict, evidence: x.evidence || null };
  if (x.verdict !== 'verified' && x.verdict !== 'contradicted') { skipped.push(x.id + ' ' + base.unit + ': ' + x.verdict); continue; }
  const m = x.measured || {};
  if (/^base armour/.test(x.rule)) {
    const inClamp = (m.readings || []).filter((r) => r.armour > 200 && r.armour < 2700);
    /* units whose armour scales from another level than the one they spawned at: the note gives that level and the fit */
    const other = /at armour base level (\d+) .*max error ([\d.]+)/.exec(x.note || '');
    const err = other ? Number(other[2]) : m.fitErrAbs;
    if (!(m.base > 0) || !inClamp.length || !(err <= FIT_MAX)) { skipped.push(x.id + ' ' + base.unit + ': armour fit ' + err + ', ' + inClamp.length + ' reads inside the clamp'); continue; }
    units.push(Object.assign(base, { fields: { armor: m.base, armorBaseLevel: other ? Number(other[1]) : m.baseLevel || 1 }, fit: err, reads: inClamp.map((r) => [r.level, r.armour]) }));
    continue;
  }
  if (!x.agent) { rules.push({ id: x.id, rule: x.rule, verdict: x.verdict, measured: typeof x.verifiedValue === 'string' ? x.verifiedValue : m.formula || null, note: x.note || null }); continue; }
  const v = x.verifiedValue, f = {};
  if (/Executioner/.test(x.rule)) {
    Object.assign(f, { health: v.health, shield: v.shield, armor: v.armor });
    curves(m, f);
  } else if (/innate Overguard/.test(x.rule)) {
    f.innateOverguard = v;
    if (/Health 500/.test(x.note || '')) f.health = 500;
    curves(m, f);
  } else if (/^faction/.test(x.rule)) {
    f.faction = FACTION[v] || v;
    curves(m, f);
  } else if (/^base shield$/.test(x.rule)) {
    f.shield = v;
    if (/corpus/.test(m.shieldCurve || '')) f.shieldGroup = 'corpus';
  } else if (/^base health/.test(x.rule) || /^base shield \/ health|^base health \/ shield/.test(x.rule)) {
    if (typeof v === 'number') f.health = v;
    else { if (v.health != null) f.health = v.health; if (v.shield != null) f.shield = v.shield; }
    curves(m, f);
  } else { skipped.push(x.id + ' ' + base.unit + ': rule not used (' + x.rule + ')'); continue; }
  units.push(Object.assign(base, { fields: f, note: x.note || null }));
}
const out = {
  source: 'Korp/_scratch/damage/u45lab/verify4.json (OpenWF lab pass 4, Update 45, 2026-12-11; FINDINGS4.md)',
  rule: 'OpenWF measurements of the same agent. Armour: base solved from reads inside the 200..2700 clamp, fit within ' + FIT_MAX + '; armorBaseLevel is the level the armour scales from. Inconclusive records and reads at the floor are left out.',
  units: units.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)),
  rules,
  skipped
};
fs.writeFileSync(outFile, JSON.stringify(out, null, 1) + '\n');
console.log(`lab4: ${units.length} unit records (${units.filter((u) => u.fields.armor != null && Object.keys(u.fields).length <= 2).length} armour), ${rules.length} rules, ${skipped.length} left out -> ${outFile}`);
for (const s of skipped) console.log('  left out: ' + s);
