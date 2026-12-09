// Final pass: the example build the mockups show, read from the real app.
// Braton Prime, eight mods, Primary Merciless, Roar, Eclipse, two Incarnon
// perks, against a Steel Path Heavy Gunner.
(() => {
  const q = (s) => document.querySelector(s);
  const qa = (s, root) => [...(root || document).querySelectorAll(s)];
  const txt = (s) => { const n = q(s); return n ? n.textContent.trim() : null; };
  const fire = (n, t) => n.dispatchEvent(new Event(t, { bubbles: true }));
  const setVal = (n, v) => { n.value = v; fire(n, 'input'); fire(n, 'change'); };
  const search = (name) => { setVal(q('#modSearch'), name); };
  const pick = (name) => {
    search(name);
    const it = qa('#modList .citem').find((x) => x.querySelector('.cn') && x.querySelector('.cn').textContent === name);
    if (!it) { search(''); return 'missing'; }
    it.click();
    const msg = q('#modMsg').textContent;
    search('');
    return msg || 'ok';
  };
  const table = (s) => qa(s + ' tr').map((tr) => [...tr.children].map((c) => c.textContent.trim()));
  const head = () => ({ shot: txt('#rShot'), burst: txt('#rBurst'), sust: txt('#rSust'), ttk: txt('#rTtk'), shots: txt('#rShots') });
  const step = (i) => qa('#stepTabs button')[i].click();
  qa('details').forEach((d) => { d.open = true; });

  const out = {};
  const BUILD = ['Serration', 'Galvanized Chamber', 'Critical Delay', 'Vital Sense', 'Infected Clip', 'Primed Cryo Rounds', 'Hunter Munitions', 'Primed Bane of Grineer'];
  BUILD.forEach(pick);
  q('#arcSlot').click();
  qa('#arcMenu .arcopt').find((b) => b.textContent === 'Primary Merciless').click();
  step(1);
  qa('#commonChips .cchip')[0].click();
  qa('#commonChips .cchip')[1].click();
  qa('#buffTabs button')[3].click();
  for (const perk of ['Munitions Grit', 'Critical Parallel']) {
    const lab = qa('#buffPane fieldset.evo .brow .top .chk').find((l) => l.textContent.trim() === perk);
    if (lab) lab.querySelector('input').click();
  }
  const rowDump = (row) => ({
    name: (row.querySelector('.top .chk span') || {}).textContent,
    on: !!(row.querySelector('.top input') || {}).checked,
    sum: (row.querySelector('.sum') || {}).textContent || null,
    notes: qa('p.small.muted', row).map((p) => p.textContent),
    notmod: (row.querySelector('.notmod') || {}).textContent || null,
    ctl: qa('.ctl > *', row).map((n) => n.tagName === 'LABEL' ? 'L:' + n.textContent : n.tagName === 'SELECT' ? 'S:' + qa('option', n).map((o) => o.textContent).join('/') + '=' + n.value : n.tagName === 'INPUT' ? 'I:' + n.type + '=' + n.value + (n.placeholder ? ' ph ' + n.placeholder : '') : n.tagName + ':' + n.textContent)
  });
  out.incarnon = {
    title: txt('#buffPane h3'),
    form: qa('#buffPane > .brow').map(rowDump),
    evos: qa('#buffPane fieldset.evo').map((fs) => ({ legend: fs.querySelector('legend').textContent, rows: qa('.brow', fs).map(rowDump) }))
  };
  step(2);
  q('#eSP').click(); q('#eExi').click(); setVal(q('#eLevel'), '150');
  step(0);
  const applyConds = () => {
    q('#slot-1').click();
    const cb = q('#slotDetail input[type=checkbox]');
    if (cb && !cb.checked) cb.click();
    setVal(qa('#slotDetail input[type=number]')[0], '5');
  };
  applyConds();

  out.head = head();
  out.who = txt('#rWho');
  out.legend = qa('#legend li').map((li) => [...li.children].map((c) => c.textContent.trim()).filter(Boolean));
  out.active = qa('#activeChips .chip').map((c) => c.firstChild.textContent.trim());
  out.weaponChips = qa('#weaponChips .chip').map((c) => c.textContent.trim());
  out.weaponStats = qa('#weaponStats div').map((d) => [d.querySelector('dt').textContent, d.querySelector('dd').textContent]);
  out.attacks = qa('#attackSelect option').map((o) => o.textContent);
  out.crit = table('#critTable');
  out.critNote = txt('#critNote');
  out.arsenal = qa('#arsenal div').map((d) => [d.querySelector('dt').textContent, d.querySelector('dd').textContent]);
  out.types = table('#typeTable');
  out.status = table('#statusTable');
  out.statusNote = txt('#statusNote');
  out.trace = qa('#trace li').map((li) => li.textContent.trim());
  out.enemyScaled = txt('#enemyScaled');
  out.strength = txt('#bStrOut');
  out.autoChips = qa('#autoChips .chip').map((c) => c.textContent.trim());
  out.arcWarn = txt('#arcWarn');

  out.without = BUILD.map((name, i) => {
    q('#slot-' + i + ' .rm').click();
    const h = head();
    q('#slot-' + i).click();
    pick(name);
    if (i === 1) applyConds();
    return Object.assign({ name }, h);
  });
  out.afterWithout = head();

  const names = new Map();
  for (const c of qa('#modCats .cat')) {
    c.click();
    for (const it of qa('#modList .citem')) {
      const n = it.querySelector('.cn').textContent;
      if (!names.has(n)) names.set(n, it.querySelector('.cs').textContent);
    }
  }
  qa('#modCats .cat')[0].click();
  out.modCount = names.size;
  const cand = [];
  for (const [n] of names) {
    if (BUILD.includes(n) || n.indexOf('Riven') === 0) continue;
    q('#slot-0').click();
    const r = pick(n);
    if (r === 'ok') cand.push(Object.assign({ name: n }, head())); else cand.push({ name: n, refused: r });
    q('#slot-0').click();
    if (q('#slot-0').getAttribute('aria-label').indexOf('Serration') < 0) pick('Serration');
  }
  applyConds();
  out.afterCandidates = head();
  out.cand = cand;

  setTimeout(() => { throw new Error('PROBE' + JSON.stringify(out) + 'ENDPROBE'); }, 0);
})();
