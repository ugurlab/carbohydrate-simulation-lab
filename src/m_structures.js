// ---------- Module 1: Structures and stereochemistry ----------
(() => {
  const st = { s: sugarByKey('glucose'), pin: null, quiz: null };
  const root = () => $('#structures');

  function relationText(a, b) {
    const r = relate(a, b);
    const A = sugarName(a), B = sugarName(b);
    switch (r.kind) {
      case 'identical': return tt(`${B} is the same sugar as the pinned one.`, `${B}, sabitlenen şekerle aynı.`);
      case 'enantiomers': return tt(`<b>Enantiomers.</b> Every stereocentre is inverted: ${A} and ${B} are mirror images.`, `<b>Enantiyomer.</b> Bütün stereomerkezler ters: ${A} ve ${B} birbirinin ayna görüntüsü.`);
      case 'epimers': return tt(`<b>Epimers at C${r.carbon}.</b> They differ at one stereocentre only.`, `<b>C${r.carbon} epimeri.</b> Yalnızca bir stereomerkezde farklılar.`);
      case 'diastereomers': return tt(`<b>Diastereomers.</b> They differ at ${r.carbons.map(c => 'C' + c).join(', ')}, but are not mirror images.`, `<b>Diastereomer.</b> ${r.carbons.map(c => 'C' + c).join(', ')} konumlarında farklılar ama ayna görüntüsü değiller.`);
      case 'constitutional': return tt('<b>Constitutional isomers.</b> Same formula, but the carbonyl group is in a different place (aldose vs ketose).', '<b>Yapı izomeri.</b> Formül aynı, ama karbonil grubu farklı yerde (aldoz ve ketoz).');
      default: return tt('Different chain lengths: these are not isomers.', 'Zincir uzunlukları farklı: izomer değiller.');
    }
  }

  function treeSVG(cur) {
    const type = cur.type, list = SUGARS[type];
    const W = 960, levelY = { 3: 22, 4: 122, 5: 222, 6: 322 }, H = 420;
    // order leaves by recursive R-then-L children
    const order = [];
    const visit = (cfg, n) => {
      const row = list.find(r => r[1] === n && r[2] === cfg); if (!row) return;
      order.push(row);
      for (const side of ['R', 'L']) visit(side + cfg, n + 1);
    };
    visit(type === 'aldose' ? 'R' : '', 3);
    const pos = {};
    const leaves = order.filter(r => r[1] === 6);
    leaves.forEach((r, i) => pos[r[0]] = (W / leaves.length) * (i + 0.5));
    for (let n = 5; n >= 3; n--) order.filter(r => r[1] === n).forEach(r => {
      const kids = list.filter(k => k[1] === n + 1 && k[2].slice(1) === r[2]);
      pos[r[0]] = kids.reduce((a, k) => a + pos[k[0]], 0) / kids.length;
    });
    const id = identify(cur);
    let edges = '', nodes = '';
    for (const r of order) {
      if (r[1] > 3) {
        const parent = list.find(p => p[1] === r[1] - 1 && p[2] === r[2].slice(1));
        edges += `<path class="edge" d="M${pos[parent[0]]},${levelY[r[1] - 1] + 74} C${pos[parent[0]]},${levelY[r[1]] - 10} ${pos[r[0]]},${levelY[r[1] - 1] + 90} ${pos[r[0]]},${levelY[r[1]]}"/>`;
      }
      const s = makeSugar(type, r[1], r[2]);
      const on = id.key === r[0] && cur.n === r[1];
      const cls = on ? (id.series === 'L' ? 'node mirror' : 'node on') : 'node';
      const x = pos[r[0]], y = levelY[r[1]];
      nodes += `<g class="${cls}" data-key="${r[0]}" tabindex="0" role="button" aria-label="D-${nm(r[0])}"><rect x="${x - 50}" y="${y}" width="100" height="74" rx="9"/>${miniFischer(s, x, y + 10, on)}${tx(x, y + 64, 'D-' + nm(r[0]))}</g>`;
    }
    return `<svg class="mol tree" viewBox="0 0 ${W} ${H}" role="img" aria-label="${tt('Family tree of D-sugars', 'D-şekerlerin aile ağacı')}">${edges}${nodes}</svg>`;
  }

  function newQuiz() {
    const kind = pick(['name', 'name', 'relation', 'dl', 'relation']);
    const all = [...SUGARS.aldose.filter(r => r[1] >= 4), ...SUGARS.ketose.filter(r => r[1] >= 5)];
    const fig = (s, w = 260) => { const f = fischerSVG(sugarRows(s), { w, rowH: 38 }); return `<div class="mol-wrap" style="max-width:${w}px">${svgWrap(f.svg, f.w, f.h, tt('Fischer projection', 'Fischer projeksiyonu'))}</div>`; };
    if (kind === 'name') {
      const row = pick(all.filter(r => r[1] === 6 || r[1] === 5)), series = Math.random() < 0.25 ? 'L' : 'D';
      const s = sugarByKey(row[0], series);
      const pool = shuffle(all.filter(r => r[1] === row[1] && r[0] !== row[0] && SUGARS[s.type].includes(r))).slice(0, 3).map(r => sugarName(sugarByKey(r[0], series)));
      const answer = sugarName(s);
      const choices = shuffle([answer, ...pool]);
      return { text: tt('Which sugar is this?', 'Bu hangi şeker?'), html: fig(s), choices, answer: choices.indexOf(answer),
        explain: tt(`It is ${answer}. Compare the OH pattern with the family tree above.`, `Bu ${answer}. OH düzenini yukarıdaki aile ağacıyla karşılaştırın.`),
        hint: tt('Read the OH sides from top to bottom and find the same pattern in the tree. For an L-sugar, mirror every OH first.', 'OH taraflarını yukarıdan aşağıya okuyun ve aynı düzeni ağaçta bulun. L-şekerde önce bütün OH gruplarını aynalayın.') };
    }
    if (kind === 'dl') {
      const row = pick(all), series = Math.random() < 0.5 ? 'L' : 'D', s = sugarByKey(row[0], series);
      const last = s.n - 1;
      return { text: tt('Is this a D- or an L-sugar?', 'Bu bir D- mi yoksa L-şeker mi?'), html: fig(s), choices: ['D', 'L'], answer: series === 'D' ? 0 : 1,
        explain: tt(`Look at C${last}, the stereocentre farthest from the carbonyl: its OH is on the ${series === 'D' ? 'right' : 'left'}.`, `Karbonile en uzak stereomerkez olan C${last} karbonuna bakın: OH grubu ${series === 'D' ? 'sağda' : 'solda'}.`),
        hint: tt('Only one carbon decides D or L. Which one is it?', 'D/L kararını yalnızca bir karbon verir. Hangisi?') };
    }
    const hex = SUGARS.aldose.filter(r => r[1] === 6);
    const a = sugarByKey(pick(hex)[0]);
    const kinds = ['epimer', 'enantiomer', 'diastereomer', 'constitutional'];
    const want = pick(kinds);
    let b;
    if (want === 'enantiomer') b = makeSugar('aldose', 6, mirrorCfg(a.cfg));
    else if (want === 'constitutional') b = sugarByKey('fructose');
    else {
      const cands = hex.map(r => sugarByKey(r[0])).filter(x => relate(a, x).kind === (want === 'epimer' ? 'epimers' : 'diastereomers'));
      b = pick(cands);
    }
    const labels = [tt('Epimers', 'Epimer'), tt('Enantiomers', 'Enantiyomer'), tt('Diastereomers (not epimers)', 'Diastereomer (epimer değil)'), tt('Constitutional isomers', 'Yapı izomeri')];
    const r = relate(a, b);
    const ans = { epimers: 0, enantiomers: 1, diastereomers: 2, constitutional: 3 }[r.kind];
    return { text: tt(`How are ${sugarName(a)} (left) and ${sugarName(b)} (right) related?`, `${sugarName(a)} (sol) ile ${sugarName(b)} (sağ) arasındaki ilişki nedir?`),
      html: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:520px">${fig(a, 250)}${fig(b, 250)}</div>`,
      choices: labels, answer: ans, explain: relationText(a, b), hint: tt('Compare the two projections carbon by carbon. How many stereocentres differ?', 'İki projeksiyonu karbon karbon karşılaştırın. Kaç stereomerkez farklı?') };
  }

  function render() {
    const s = st.s, id = identify(s), stereo = s.cfg.length;
    const f = fischerSVG(sugarRows(s), { clickable: true, hl: new Set([s.type === 'aldose' ? 1 : 2]) });
    const ringable = ringOptions(s).length > 0;
    const pinF = st.pin ? fischerSVG(sugarRows(st.pin), { w: 260, rowH: 34 }) : null;
    root().innerHTML = `
    <div class="grid">
      <article class="card">
        <div class="card-head"><div><h2>${tt('Fischer projection', 'Fischer projeksiyonu')}</h2>
        <p class="small">${tt('Click any stereocentre to swap its H and OH. Horizontal bonds point toward you, vertical bonds away from you.', 'Bir stereomerkeze tıklayarak H ve OH yerini değiştirin. Yatay bağlar size doğru, dikey bağlar sizden uzağa bakar.')}</p></div></div>
        <div class="toolbar">
          <div class="seg" role="group" aria-label="${tt('Carbonyl type', 'Karbonil türü')}">
            <button type="button" data-type="aldose" aria-pressed="${s.type === 'aldose'}">${tt('Aldose', 'Aldoz')}</button>
            <button type="button" data-type="ketose" aria-pressed="${s.type === 'ketose'}">${tt('Ketose', 'Ketoz')}</button></div>
          <div class="seg" role="group" aria-label="${tt('Number of carbons', 'Karbon sayısı')}">${[3, 4, 5, 6].map(n => `<button type="button" data-n="${n}" aria-pressed="${s.n === n}">${n} C</button>`).join('')}</div>
        </div>
        <div class="mol-wrap" style="max-width:420px;margin:auto">${svgWrap(f.svg, f.w, f.h, tt('Fischer projection of ', 'Fischer projeksiyonu: ') + sugarName(s))}</div>
        <div class="toolbar">
          <button type="button" id="stMirror">${tt('Mirror image', 'Ayna görüntüsü')}</button>
          <button type="button" id="stPin">${st.pin ? tt('Pin this one instead', 'Bunu sabitle') : tt('Pin to compare', 'Karşılaştırmak için sabitle')}</button>
          ${st.pin ? `<button type="button" id="stUnpin">${tt('Clear pin', 'Sabitlemeyi kaldır')}</button>` : ''}
          <button type="button" id="stToRing" ${ringable ? '' : 'disabled'}>${tt('Close it into a ring', 'Halkaya kapat')}</button>
        </div>
      </article>
      <aside class="card">
        <p class="small muted">${tt('This sugar', 'Bu şeker')}</p>
        <p class="big-name">${sugarName(s)}</p>
        <dl class="facts">
          <dt>${tt('Class', 'Sınıf')}</dt><dd>${cap(sugarClass(s))}</dd>
          <dt>${tt('Formula', 'Formül')}</dt><dd>${formula(s.n)}</dd>
          <dt>${tt('Stereocentres', 'Stereomerkez')}</dt><dd>${stereo ? stereoCarbons(s).map(c => 'C' + c).join(', ') : tt('none (achiral)', 'yok (akiral)')}</dd>
          <dt>${tt('Stereoisomers', 'Stereoizomer')}</dt><dd>${stereo ? `2<sup>${stereo}</sup> = ${2 ** stereo} ${tt(`(${2 ** (stereo - 1)} D and ${2 ** (stereo - 1)} L)`, `(${2 ** (stereo - 1)} D ve ${2 ** (stereo - 1)} L)`)}` : '1'}</dd>
        </dl>
        ${stereo ? `<div class="note"><p>${tt(`<b>${id.series}-series:</b> the OH on C${s.n - 1}, the stereocentre farthest from the carbonyl, is on the ${id.series === 'D' ? 'right' : 'left'}.`, `<b>${id.series} serisi:</b> karbonile en uzak stereomerkez olan C${s.n - 1} üzerindeki OH ${id.series === 'D' ? 'sağda' : 'solda'}.`)}</p></div>` : `<div class="note"><p>${tt('Dihydroxyacetone has no stereocentre, so it has no D or L form.', 'Dihidroksiasetonun stereomerkezi yoktur, bu yüzden D veya L formu yoktur.')}</p></div>`}
        ${st.pin ? `<p class="label">${tt('Pinned for comparison', 'Karşılaştırma için sabitlenen')}: ${sugarName(st.pin)}</p>
          <div class="mol-wrap" style="max-width:220px">${svgWrap(pinF.svg, pinF.w, pinF.h, sugarName(st.pin))}</div>
          <div class="prompt"><p>${relationText(st.pin, s)}</p></div>` :
          `<div class="prompt"><p>${tt('Try it: pin D-glucose, then flip only C2. Then flip only C4. Then press Mirror image.', 'Deneyin: D-glukozu sabitleyin, sonra yalnızca C2’yi çevirin. Sonra yalnızca C4’ü. Sonra Ayna görüntüsü’ne basın.')}</p></div>`}
      </aside>
      <article class="card full">
        <div class="card-head"><div><h2>${s.type === 'aldose' ? tt('The D-aldose family', 'D-aldoz ailesi') : tt('The D-ketose family', 'D-ketoz ailesi')}</h2>
        <p class="small">${tt('Each step down adds one carbon with a new stereocentre next to the carbonyl (the Kiliani–Fischer synthesis). Small ticks show which side each OH points to. Click a sugar to load it.', 'Her alt basamakta karbonilin yanına yeni bir stereomerkezli karbon eklenir (Kiliani–Fischer sentezi). Küçük çizgiler her OH grubunun hangi tarafta olduğunu gösterir. Yüklemek için bir şekere tıklayın.')}</p></div>
        ${id.series === 'L' ? `<p class="small"><span class="chip" style="border-color:var(--amber);color:var(--amber)">L</span> ${tt('Your sugar is the mirror image of the dashed card.', 'Şekeriniz kesikli çerçeveli kartın ayna görüntüsüdür.')}</p>` : ''}</div>
        <div style="overflow-x:auto"><div style="min-width:760px">${treeSVG(s)}</div></div>
      </article>
      <article class="card full" id="stQuiz"><h2>${tt('Check yourself', 'Kendinizi sınayın')}</h2><div class="quiz"></div></article>
    </div>`;
    const R = root();
    $$('[data-type]', R).forEach(b => b.onclick = () => { setSugar(b.dataset.type, st.s.n); });
    $$('[data-n]', R).forEach(b => b.onclick = () => { setSugar(st.s.type, +b.dataset.n); });
    const flip = c => { const i = c - (st.s.type === 'aldose' ? 2 : 3); const cfg = st.s.cfg.split(''); cfg[i] = cfg[i] === 'R' ? 'L' : 'R'; st.s = makeSugar(st.s.type, st.s.n, cfg.join('')); render(); const el = $(`.hit[data-c="${c}"]`, R); el && el.focus(); };
    $$('.hit', R).forEach(h => { h.onclick = () => flip(+h.dataset.c); h.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(+h.dataset.c); } }; });
    $$('.node', R).forEach(g => { const go = () => { st.s = sugarByKey(g.dataset.key); render(); }; g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; });
    $('#stMirror').onclick = () => { st.s = makeSugar(s.type, s.n, mirrorCfg(s.cfg)); render(); };
    $('#stPin').onclick = () => { st.pin = st.s; render(); };
    if ($('#stUnpin')) $('#stUnpin').onclick = () => { st.pin = null; render(); };
    $('#stToRing').onclick = () => { window.ringsLoad && window.ringsLoad(st.s); showTab('rings'); };
    if (!st.quiz) st.quiz = newQuiz();
    const nextQ = () => { st.quiz = newQuiz(); drawQuiz(); };
    const drawQuiz = () => quizBlock($('#stQuiz .quiz'), st.quiz, nextQ);
    drawQuiz();
  }
  function setSugar(type, n) {
    const list = SUGARS[type].filter(r => r[1] === n);
    const pref = { aldose: { 3: 'glyceraldehyde', 4: 'erythrose', 5: 'ribose', 6: 'glucose' }, ketose: { 3: 'dihydroxyacetone', 4: 'erythrulose', 5: 'ribulose', 6: 'fructose' } }[type][n];
    st.s = sugarByKey(pref || list[0][0]); render();
  }
  registerModule({ id: 'structures', render: () => { st.quiz = null; render(); } });
})();
