// ---------- Module 2: Ring closure, Haworth and chair ----------
(() => {
  const PRESETS = [['glucose', 'D'], ['galactose', 'D'], ['mannose', 'D'], ['xylose', 'D'], ['ribose', 'D'], ['fructose', 'D'], ['glucose', 'L']];
  const st = { s: sugarByKey('glucose'), ring: 'pyranose', anomer: 'beta', step: 0, flip: null, custom: null };
  const root = () => $('#rings');
  window.ringsLoad = s => {
    st.s = s; st.ring = ringOptions(s)[0]; st.step = 0; st.flip = null;
    const id = identify(s);
    if (!PRESETS.some(([k, ser]) => k === id.key && ser === id.series)) st.custom = s;
    render();
  };
  const anomC = () => st.s.type === 'aldose' ? 1 : 2;
  const closeC = () => anomC() + (st.ring === 'pyranose' ? 4 : 3);
  const stepsFor = () => st.ring === 'pyranose' ? 5 : 4;

  function arrowPath(from, to) {
    const mx = (from.x + to.x) / 2 + 10, my = Math.min(from.y, to.y) - 30;
    return `<path class="arrow" d="M${from.x + 8},${from.y - 8} Q${mx},${my} ${to.x - 6},${to.y - 12}" marker-end="url(#ah)"/>`;
  }
  const defs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#0b7a6b"/></marker></defs>`;

  function drawing() {
    const s = st.s, a = anomC(), c = closeC(), step = st.step;
    const name = sugarName(s);
    if (step === 0) {
      const f = fischerSVG(sugarRows(s), { hl: new Set([a, c]) });
      return `<div class="mol-wrap" style="max-width:380px;margin:auto">${svgWrap(f.svg, f.w, f.h, tt('Fischer projection of ', 'Fischer projeksiyonu: ') + name)}</div>`;
    }
    if (step === 1) return `<div class="mol-wrap">${tippedSVG(s, { hl: new Set([a, c]), label: tt('Chain laid on its side', 'Yan yatırılmış zincir') })}</div>`;
    const atoms = ringAtoms(s, st.ring, st.anomer);
    if (step === 2) {
      const open = ringAtoms(s, st.ring, 'alpha'); // carbonyl drawn on the down side, other group up
      const h = haworth(open, st.ring, { open: true, nums: true, carbonylSide: open[1].up === 'OH' ? 'up' : 'down', hl: new Set([a, c]) });
      const ap = h.P[1];
      return `<div class="mol-wrap fade-in"><svg class="mol" viewBox="0 0 300 262" role="img" aria-label="${tt('Open chain bent into ring shape; the oxygen attacks the carbonyl carbon', 'Halka şekline bükülmüş açık zincir; oksijen karbonil karbonuna saldırır')}">${defs}${h.svg}${arrowPath(h.anchors.O, { x: ap[0], y: ap[1] })}</svg></div>`;
    }
    const hlGroup = new Set(['C' + a + (atoms[1].up === 'OH' ? 'up' : 'down')]);
    if (step === 3 || st.ring === 'furanose') {
      const h = haworth(atoms, st.ring, { nums: true, newBond: true, hlGroup, hl: new Set([a]) });
      return `<div class="mol-wrap fade-in">${svgWrap(h.svg, 300, 262, ringName(s, st.ring, st.anomer, LANG) + ' (Haworth)')}</div>`;
    }
    const flip = currentFlip(atoms);
    const as = chairAssign(atoms, flip);
    return `<div class="mol-wrap fade-in">${chairSVG(as, { nums: true, markAxial: true, hl: new Set([a]), label: ringName(s, st.ring, st.anomer, LANG) + ' ' + chairLabel(atoms, flip) })}</div>`;
  }
  // Default chair: the one with fewer bulky axial groups (CH2OH counts double).
  function currentFlip(atoms) {
    if (st.flip !== null) return st.flip;
    const score = f => bulkyAxial(chairAssign(atoms, f)).reduce((t, g) => t + (g.group === 'OH' ? 1 : 2.5), 0);
    return score(true) < score(false);
  }

  function explain() {
    const s = st.s, a = anomC(), c = closeC(), name = sugarName(s);
    const isAld = s.type === 'aldose', D = seriesOf(s) === 'D';
    const carbonyl = isAld ? tt('aldehyde', 'aldehit') : tt('ketone', 'keton');
    const product = isAld ? tt('hemiacetal', 'hemiasetal') : tt('hemiketal', 'hemiketal');
    const ringWord = st.ring === 'pyranose' ? tt('six-membered pyranose ring (like pyran)', 'altı üyeli piranoz halkası (piran gibi)') : tt('five-membered furanose ring (like furan)', 'beş üyeli furanoz halkası (furan gibi)');
    const atoms = ringAtoms(s, st.ring, st.anomer);
    switch (st.step) {
      case 0: return [tt('1. Find the two partners', '1. İki eşi bulun'),
        tt(`In open-chain ${name} the carbonyl is the ${carbonyl} at C${a}. The hydroxyl on C${c} will become the ring oxygen. The ring will be a ${ringWord}.`,
          `Açık zincirli ${name}’da karbonil, C${a} üzerindeki ${carbonyl} grubudur. C${c} üzerindeki hidroksil halka oksijeni olacak. Halka, ${ringWord} olacak.`)];
      case 1: return [tt('2. Lay the chain on its side', '2. Zinciri yan yatırın'),
        tt('Turn the Fischer projection 90° clockwise so that C1 is on the right. Every group that was on the right now points down; every group on the left now points up. This is the rule you use to draw Haworth projections.',
          'Fischer projeksiyonunu saat yönünde 90° çevirin; C1 sağa gelsin. Sağdaki her grup artık aşağı, soldaki her grup yukarı bakar. Haworth projeksiyonu çizerken bu kuralı kullanırsınız.')];
      case 2: return [tt('3. Bend the chain and attack', '3. Zinciri bükün ve saldırın'),
        tt(`Curl the chain into a ring. ${c === s.n - 1 ? `Rotating around the C${c - 1}–C${c} bond brings the C${c} oxygen next to C${a} and swings the terminal CH₂OH ${D ? 'up' : 'down'}.` : `The C${c} oxygen now sits next to C${a}.`} A lone pair on that oxygen attacks the carbonyl carbon (arrow). Proton transfers complete the reaction.`,
          `Zinciri halka şeklinde kıvırın. ${c === s.n - 1 ? `C${c - 1}–C${c} bağı etrafında dönme, C${c} oksijenini C${a} yanına getirir ve uçtaki CH₂OH grubunu ${D ? 'yukarı' : 'aşağı'} çevirir.` : `C${c} oksijeni artık C${a} yanında.`} Bu oksijenin ortaklanmamış elektron çifti karbonil karbonuna saldırır (ok). Proton aktarımları tepkimeyi tamamlar.`)];
      case 3: {
        const up = atoms[1].up === 'OH';
        return [tt(`4. A new stereocentre: the ${product}`, `4. Yeni bir stereomerkez: ${product}`),
          tt(`C${a} is now the <b>anomeric carbon</b>. The carbonyl was flat, so the oxygen could attack either face. The new OH on C${a} points ${up ? 'up' : 'down'}: ${st.anomer === 'alpha' ? 'α means it is on the opposite face from the reference CH₂OH group' : 'β means it is on the same face as the reference CH₂OH group'}. Switch between α and β above.`,
            `C${a} artık <b>anomerik karbon</b>. Karbonil düzlemsel olduğundan oksijen iki yüzden de saldırabilir. C${a} üzerindeki yeni OH ${up ? 'yukarı' : 'aşağı'} bakıyor: ${st.anomer === 'alpha' ? 'α, OH grubunun referans CH₂OH grubuyla zıt yüzde olduğunu gösterir' : 'β, OH grubunun referans CH₂OH grubuyla aynı yüzde olduğunu gösterir'}. Yukarıdan α ve β arasında geçiş yapın.`)];
      }
      case 4: {
        const conf = l => l.replace(/^(\d)C(\d)$/, (m, a, b) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[a] + 'C' + '₀₁₂₃₄₅₆₇₈₉'[b]);
        const flip = currentFlip(atoms), as = chairAssign(atoms, flip), ax = bulkyAxial(as), lab = conf(chairLabel(atoms, flip));
        const other = conf(chairLabel(atoms, !flip)), axOther = bulkyAxial(chairAssign(atoms, !flip));
        const list = g => g.length ? g.map(x => `${x.group} (C${x.num})`).join(', ') : tt('none', 'yok');
        return [tt('5. The real shape: a chair', '5. Gerçek şekil: sandalye'),
          tt(`The pyranose ring is not flat. In the <b>${lab}</b> chair, bulky groups in axial positions (orange) are: <b>${list(ax)}</b>. In the other chair (${other}) they would be: ${list(axOther)}. Axial groups crowd each other, so the chair with fewer of them is favoured.${identify(s).key === 'glucose' && D && st.anomer === 'beta' ? ' β-D-Glucopyranose is the only D-aldohexose with every bulky group equatorial, which helps explain why it is the most common sugar.' : ''}`,
            `Piranoz halkası düz değildir. <b>${lab}</b> sandalyesinde aksiyal konumdaki hacimli gruplar (turuncu): <b>${list(ax)}</b>. Diğer sandalyede (${other}) şunlar olurdu: ${list(axOther)}. Aksiyal gruplar birbirini sıkıştırır; bu yüzden daha az aksiyal grubu olan sandalye tercih edilir.${identify(s).key === 'glucose' && D && st.anomer === 'beta' ? ' β-D-Glukopiranoz, hacimli gruplarının hepsi ekvatoryal olan tek D-aldoheksozdur; en yaygın şeker olmasının bir nedeni budur.' : ''}`)];
      }
    }
  }

  function render() {
    const s = st.s, id = identify(s);
    const opts = ringOptions(s);
    if (!opts.includes(st.ring)) st.ring = opts[0];
    if (st.step >= stepsFor()) st.step = stepsFor() - 1;
    const [title, text] = explain();
    const stepNames = [tt('Open chain', 'Açık zincir'), tt('On its side', 'Yan yatmış'), tt('Ring closes', 'Halka kapanıyor'), 'Haworth', tt('Chair', 'Sandalye')].slice(0, stepsFor());
    const presetBtns = PRESETS.map(([k, ser]) => { const p = sugarByKey(k, ser); const on = identify(s).key === k && identify(s).series === ser; return `<button type="button" data-k="${k}" data-ser="${ser}" aria-pressed="${on}">${sugarName(p)}</button>`; }).join('')
      + (st.custom ? `<button type="button" data-custom aria-pressed="${s === st.custom}">${sugarName(st.custom)}</button>` : '');
    const atoms = ringAtoms(s, st.ring, st.anomer);
    root().innerHTML = `
    <div class="grid">
      <article class="card">
        <div class="card-head"><div><h2>${tt('From chain to ring', 'Zincirden halkaya')}</h2>
        <p class="small">${tt('Follow the steps. The carbonyl carbon and the carbon whose oxygen closes the ring are shaded.', 'Adımları izleyin. Karbonil karbonu ve oksijeni halkayı kapatan karbon gölgelidir.')}</p></div></div>
        <div class="toolbar tight" role="group" aria-label="${tt('Sugar', 'Şeker')}">${presetBtns}</div>
        <div class="toolbar tight">
          ${opts.length > 1 ? `<div class="seg" role="group" aria-label="${tt('Ring size', 'Halka büyüklüğü')}">${opts.map(r => `<button type="button" data-ring="${r}" aria-pressed="${st.ring === r}">${r === 'pyranose' ? tt('Pyranose (6)', 'Piranoz (6)') : tt('Furanose (5)', 'Furanoz (5)')}</button>`).join('')}</div>` : ''}
          <div class="seg" role="group" aria-label="${tt('Anomer', 'Anomer')}"><button type="button" data-an="alpha" aria-pressed="${st.anomer === 'alpha'}" ${st.step < 3 ? 'disabled' : ''}>α</button><button type="button" data-an="beta" aria-pressed="${st.anomer === 'beta'}" ${st.step < 3 ? 'disabled' : ''}>β</button></div>
          ${st.step === 4 && st.ring === 'pyranose' ? `<button type="button" id="rgFlip">${tt('Flip the chair', 'Sandalyeyi çevir')}</button>` : ''}
        </div>
        <div class="steps" role="group" aria-label="${tt('Steps', 'Adımlar')}">${stepNames.map((n, i) => `<button type="button" data-step="${i}" aria-pressed="${st.step === i}">${i + 1}. ${n}</button>`).join('')}</div>
        ${drawing()}
        <div class="toolbar"><button type="button" id="rgBack" ${st.step === 0 ? 'disabled' : ''}>${tt('Back', 'Geri')}</button><button type="button" class="primary" id="rgNext" ${st.step === stepsFor() - 1 ? 'disabled' : ''}>${tt('Next step', 'Sonraki adım')}</button></div>
        <div class="legend"><span><i style="background:#d8efe8"></i>${tt('Reacting carbons', 'Tepkimeye giren karbonlar')}</span><span><i style="background:#0b7a6b"></i>${tt('New O–C bond', 'Yeni O–C bağı')}</span>${st.step === 4 ? `<span><i style="background:#c2410c"></i>${tt('Bulky axial group', 'Hacimli aksiyal grup')}</span>` : ''}</div>
      </article>
      <aside class="card">
        <p class="small muted">${st.step >= 3 ? tt('Ring form', 'Halka formu') : tt('Open chain', 'Açık zincir')}</p>
        <p class="big-name">${st.step >= 3 ? ringName(s, st.ring, st.anomer, LANG).replace(/^(.)-(.)-(.)/, (m, g, ser, c) => g + '-' + ser + '-' + c.toUpperCase()) : sugarName(s)}</p>
        <h3 style="margin-top:12px">${title}</h3><p>${text}</p>
        <div class="note"><p><b>${tt('Rule for Haworth drawings', 'Haworth çizim kuralı')}</b></p><p>${tt('Right in Fischer → down in Haworth. In D-sugars the CH₂OH on the last ring carbon points up; α puts the anomeric OH down, β puts it up.', 'Fischer’de sağ → Haworth’ta aşağı. D-şekerlerde son halka karbonundaki CH₂OH yukarı bakar; α anomerik OH’yi aşağı, β yukarı koyar.')}</p></div>
        <details><summary>${tt('Why do sugars cyclize?', 'Şekerler neden halka kapatır?')}</summary><p>${tt('Five- and six-membered rings have little ring strain, and the reacting groups are on the same molecule, so ring closure is fast and favoured. In water, D-glucose is more than 99% cyclic; the open chain is below 0.02%.', 'Beş ve altı üyeli halkalarda halka gerginliği azdır ve tepkimeye giren gruplar aynı moleküldedir; bu yüzden halka kapanması hızlı ve elverişlidir. Suda D-glukozun %99’dan fazlası halkalıdır; açık zincir %0,02’nin altındadır.')}</p></details>
      </aside>
      <article class="card full" id="rgQuiz"><h2>${tt('Check yourself', 'Kendinizi sınayın')}</h2><div class="quiz"></div></article>
    </div>`;
    const R = root();
    $$('[data-k]', R).forEach(b => b.onclick = () => { st.s = sugarByKey(b.dataset.k, b.dataset.ser); st.ring = ringOptions(st.s)[0]; st.flip = null; render(); });
    $$('[data-custom]', R).forEach(b => b.onclick = () => { st.s = st.custom; st.flip = null; render(); });
    $$('[data-ring]', R).forEach(b => b.onclick = () => { st.ring = b.dataset.ring; st.flip = null; render(); });
    $$('[data-an]', R).forEach(b => b.onclick = () => { st.anomer = b.dataset.an; st.flip = null; render(); });
    $$('[data-step]', R).forEach(b => b.onclick = () => { st.step = +b.dataset.step; render(); });
    $('#rgBack').onclick = () => { st.step--; render(); $('#rgBack').disabled || $('#rgBack').focus(); };
    $('#rgNext').onclick = () => { st.step++; render(); ($('#rgNext').disabled ? $('#rgBack') : $('#rgNext')).focus(); };
    if ($('#rgFlip')) $('#rgFlip').onclick = () => { st.flip = !currentFlip(atoms); render(); $('#rgFlip').focus(); };
    drawQuiz();
  }

  let quiz = null;
  function newQuiz() {
    const kind = pick(['anomer', 'anomer', 'carbon', 'axial', 'ringsize']);
    const pool = [['glucose', 'pyranose'], ['galactose', 'pyranose'], ['mannose', 'pyranose'], ['fructose', 'furanose'], ['ribose', 'furanose']];
    const [k, ring] = pick(pool), s = sugarByKey(k), an = pick(['alpha', 'beta']);
    const atoms = ringAtoms(s, ring, an);
    const h = haworth(atoms, ring, { nums: kind !== 'carbon' });
    const fig = `<div class="mol-wrap" style="max-width:320px">${svgWrap(h.svg, 300, 262, 'Haworth')}</div>`;
    if (kind === 'anomer') return { text: tt('Is this the α or the β anomer?', 'Bu α mı yoksa β anomer mi?'), html: fig, choices: ['α', 'β'], answer: an === 'alpha' ? 0 : 1,
      explain: tt(`The anomeric OH is ${an === 'alpha' ? 'trans to (opposite face from)' : 'cis to (same face as)'} the CH₂OH on the last ring carbon: ${ringName(s, ring, an, 'en')}.`, `Anomerik OH, son halka karbonundaki CH₂OH grubuna göre ${an === 'alpha' ? 'trans (zıt yüzde)' : 'cis (aynı yüzde)'}: ${ringName(s, ring, an, 'tr')}.`),
      hint: tt('Find the carbon bonded to two oxygens, then compare its OH with the CH₂OH group on the other side of the ring oxygen.', 'İki oksijene bağlı karbonu bulun, sonra OH grubunu halka oksijeninin öbür yanındaki CH₂OH grubuyla karşılaştırın.') };
    if (kind === 'carbon') {
      const a = s.type === 'aldose' ? 1 : 2;
      return { text: tt('Which carbon is the anomeric carbon (the former carbonyl carbon)?', 'Anomerik karbon (eski karbonil karbonu) hangisi?'), html: fig, choices: ['C1', 'C2', 'C3', 'C4', 'C5'], answer: a - 1,
        explain: tt(`C${a}: it is bonded to the ring oxygen and to an OH group. ${a === 2 ? 'Fructose is a ketose, so its carbonyl was at C2.' : 'Aldoses carry the carbonyl at C1.'}`, `C${a}: hem halka oksijenine hem de bir OH grubuna bağlı. ${a === 2 ? 'Fruktoz bir ketozdur; karbonili C2’deydi.' : 'Aldozlarda karbonil C1’dedir.'}`),
        hint: tt('Look for the ring carbon bonded to two oxygen atoms.', 'İki oksijen atomuna bağlı halka karbonunu arayın.') };
    }
    if (kind === 'ringsize') return { text: tt('What kind of ring is this?', 'Bu ne tür bir halka?'), html: fig, choices: [tt('Pyranose', 'Piranoz'), tt('Furanose', 'Furanoz')], answer: ring === 'pyranose' ? 0 : 1,
      explain: tt(`It has ${ring === 'pyranose' ? 'five carbons and one oxygen (six atoms)' : 'four carbons and one oxygen (five atoms)'} in the ring.`, `Halkada ${ring === 'pyranose' ? 'beş karbon ve bir oksijen (altı atom)' : 'dört karbon ve bir oksijen (beş atom)'} var.`) };
    const gal = sugarByKey(pick(['glucose', 'galactose', 'mannose'])), an2 = pick(['alpha', 'beta']);
    const ax = bulkyAxial(chairAssign(ringAtoms(gal, 'pyranose', an2), false)).length;
    const fig2 = `<div class="mol-wrap" style="max-width:380px">${chairSVG(chairAssign(ringAtoms(gal, 'pyranose', an2), false), { nums: true, label: '4C1' })}</div>`;
    return { text: tt(`How many OH or CH₂OH groups are axial in this ⁴C₁ chair of ${ringName(gal, 'pyranose', an2, 'en')}?`, `${ringName(gal, 'pyranose', an2, 'tr')} için bu ⁴C₁ sandalyesinde kaç OH veya CH₂OH grubu aksiyal?`), html: fig2,
      choices: ['0', '1', '2', '3'], answer: ax, explain: tt('Axial bonds run straight up or down, parallel to the ring axis.', 'Aksiyal bağlar halka eksenine paralel, dümdüz yukarı veya aşağı uzanır.'), hint: tt('Ignore H atoms. Count only the vertical bonds that carry OH or CH₂OH.', 'H atomlarını saymayın. Yalnızca OH veya CH₂OH taşıyan dikey bağları sayın.') };
  }
  function drawQuiz() { if (!quiz) quiz = newQuiz(); quizBlock($('#rgQuiz .quiz'), quiz, () => { quiz = newQuiz(); drawQuiz(); }); }
  registerModule({ id: 'rings', render: () => { quiz = null; render(); } });
})();
