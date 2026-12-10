// ---------- Module 6: Sugar derivatives ----------
(() => {
  const B = { CHO: { dO: 1, H: 1 }, COOH: { O: 1, dO: 1 }, CH2OH: { O: 1, H: 2 }, CHOH: { O: 1, H: 1 }, CH2: { H: 2 }, CO: { dO: 1 } };
  const PARENTS = ['glucose', 'galactose', 'mannose', 'ribose', 'fructose'];
  const N = (en, tr) => [en, tr];
  const NAMES_D = {
    aldonic: { glucose: N('D-Gluconic acid', 'D-Glukonik asit'), galactose: N('D-Galactonic acid', 'D-Galaktonik asit'), mannose: N('D-Mannonic acid', 'D-Mannonik asit'), ribose: N('D-Ribonic acid', 'D-Ribonik asit') },
    uronic: { glucose: N('D-Glucuronic acid', 'D-Glukuronik asit'), galactose: N('D-Galacturonic acid', 'D-Galakturonik asit'), mannose: N('D-Mannuronic acid', 'D-Mannuronik asit') },
    aldaric: { glucose: N('D-Glucaric acid', 'D-Glukarik asit'), galactose: N('Galactaric (mucic) acid', 'Galaktarik (müsik) asit'), mannose: N('D-Mannaric acid', 'D-Mannarik asit'), ribose: N('Ribaric acid', 'Ribarik asit') },
    alditol: { glucose: N('D-Glucitol (sorbitol)', 'D-Glusitol (sorbitol)'), galactose: N('Galactitol (dulcitol)', 'Galaktitol (dulsitol)'), mannose: N('D-Mannitol', 'D-Mannitol'), ribose: N('Ribitol', 'Ribitol'), fructose: N('D-Glucitol + D-mannitol', 'D-Glusitol + D-mannitol') },
    deoxy: { glucose: N('2-Deoxy-D-glucose', '2-Deoksi-D-glukoz'), galactose: N('2-Deoxy-D-galactose', '2-Deoksi-D-galaktoz'), mannose: N('2-Deoxy-D-glucose (the same compound)', '2-Deoksi-D-glukoz (aynı bileşik)'), ribose: N('2-Deoxy-D-ribose', '2-Deoksi-D-riboz') },
    amino: { glucose: N('D-Glucosamine', 'D-Glukozamin'), galactose: N('D-Galactosamine', 'D-Galaktozamin'), mannose: N('D-Mannosamine', 'D-Mannozamin') },
    nac: { glucose: N('N-Acetyl-D-glucosamine (GlcNAc)', 'N-Asetil-D-glukozamin (GlcNAc)'), galactose: N('N-Acetyl-D-galactosamine (GalNAc)', 'N-Asetil-D-galaktozamin (GalNAc)'), mannose: N('N-Acetyl-D-mannosamine (ManNAc)', 'N-Asetil-D-mannozamin (ManNAc)') },
    phos: { glucose: N('D-Glucose 6-phosphate', 'D-Glukoz 6-fosfat'), galactose: N('D-Galactose 6-phosphate', 'D-Galaktoz 6-fosfat'), mannose: N('D-Mannose 6-phosphate', 'D-Mannoz 6-fosfat'), ribose: N('D-Ribose 5-phosphate', 'D-Riboz 5-fosfat'), fructose: N('D-Fructose 6-phosphate', 'D-Fruktoz 6-fosfat') },
    bisphos: { fructose: N('D-Fructose 1,6-bisphosphate', 'D-Fruktoz 1,6-bisfosfat') },
    glycoside: { glucose: N('Methyl α-D-glucopyranoside', 'Metil α-D-glukopiranozit'), galactose: N('Methyl α-D-galactopyranoside', 'Metil α-D-galaktopiranozit'), mannose: N('Methyl α-D-mannopyranoside', 'Metil α-D-mannopiranozit') }
  };
  const TRANS = {
    aldonic: { group: 'ox', t: N('Oxidize C1 (aldonic acid)', 'C1’i yükselt (aldonik asit)'), reducing: false,
      how: N('Mild oxidants such as bromine water, or the enzyme glucose oxidase, oxidize the aldehyde to a carboxylic acid. Glucose oxidase is the basis of most blood-glucose test strips, and the same oxidation happens to the sugar in Benedict’s test.', 'Bromlu su gibi ılımlı yükseltgenler veya glukoz oksidaz enzimi aldehiti karboksilik aside yükseltger. Kan şekeri test şeritlerinin çoğu glukoz oksidaza dayanır; Benedict testinde de şeker aynı şekilde yükseltgenir.') },
    uronic: { group: 'ox', t: N('Oxidize the last carbon (uronic acid)', 'Son karbonu yükselt (üronik asit)'), reducing: true,
      how: N('Cells oxidize C6 of UDP-glucose (UDP-glucose dehydrogenase) while C1 stays protected. Glucuronic acid tags bilirubin and many drugs for excretion (glucuronidation) and is part of hyaluronic acid; galacturonic acid builds pectin, mannuronic acid builds alginate.', 'Hücreler, C1 korunurken UDP-glukozun C6’sını yükseltger (UDP-glukoz dehidrogenaz). Glukuronik asit bilirubini ve birçok ilacı atılım için işaretler (glukuronidasyon) ve hyaluronik asidin parçasıdır; galakturonik asit pektini, mannuronik asit aljinatı oluşturur.') },
    aldaric: { group: 'ox', t: N('Oxidize both ends (aldaric acid)', 'İki ucu da yükselt (aldarik asit)'), reducing: false,
      how: N('Warm dilute nitric acid oxidizes both C1 and the last carbon. Galactaric (mucic) acid is poorly soluble and crystallizes: this is the mucic acid test for galactose and lactose.', 'Sıcak seyreltik nitrik asit hem C1’i hem son karbonu yükseltger. Galaktarik (müsik) asit az çözünür ve kristallenir: galaktoz ve laktoz için müsik asit testi budur.') },
    alditol: { group: 'red', t: N('Reduce the carbonyl (alditol)', 'Karbonili indirge (alditol)'), reducing: false,
      how: N('Sodium borohydride, or the enzyme aldose reductase, reduces the carbonyl to an alcohol. Sorbitol is a sweetener; in diabetes, aldose reductase forms sorbitol in the eye lens. Galactitol accumulates in galactosaemia. Ribitol is part of riboflavin.', 'Sodyum borhidrür veya aldoz redüktaz enzimi karbonili alkole indirger. Sorbitol bir tatlandırıcıdır; diyabette aldoz redüktaz göz merceğinde sorbitol oluşturur. Galaktitol galaktozemide birikir. Ribitol riboflavinin parçasıdır.') },
    deoxy: { group: 'red', t: N('Remove the C2 oxygen (deoxy sugar)', 'C2 oksijenini çıkar (deoksi şeker)'), reducing: true,
      how: N('An OH is replaced by H. 2-Deoxy-D-ribose is the sugar of DNA; cells make it at the nucleotide level with ribonucleotide reductase. 2-Deoxy-D-glucose is taken up and phosphorylated like glucose but then blocks glycolysis.', 'Bir OH yerine H gelir. 2-Deoksi-D-riboz DNA’nın şekeridir; hücreler onu nükleotit düzeyinde ribonükleotit redüktazla yapar. 2-Deoksi-D-glukoz glukoz gibi alınıp fosforlanır, sonra glikolizi durdurur.') },
    amino: { group: 'sub', t: N('Replace C2–OH by NH₂ (amino sugar)', 'C2–OH yerine NH₂ (amino şeker)'), reducing: true,
      how: N('In cells, glucosamine 6-phosphate is made from fructose 6-phosphate and glutamine. Glucosamine units build chitosan; galactosamine is found in cartilage glycosaminoglycans.', 'Hücrede glukozamin 6-fosfat, fruktoz 6-fosfat ve glutaminden yapılır. Glukozamin birimleri kitosanı oluşturur; galaktozamin kıkırdak glikozaminoglikanlarında bulunur.') },
    nac: { group: 'sub', t: N('N-Acetylate the amino sugar', 'Amino şekeri N-asetille'), reducing: true,
      how: N('Acetyl-CoA adds an acetyl group to the nitrogen. GlcNAc builds chitin and bacterial peptidoglycan; GalNAc starts O-linked glycans on proteins; ManNAc is the precursor of sialic acids.', 'Asetil-KoA azota bir asetil grubu ekler. GlcNAc kitin ve bakteri peptidoglikanını oluşturur; GalNAc proteinlerde O-bağlı glikanları başlatır; ManNAc sialik asitlerin öncüsüdür.') },
    phos: { group: 'sub', t: N('Phosphorylate the last carbon', 'Son karbonu fosforla'), reducing: true,
      how: N('A kinase transfers a phosphate from ATP to the terminal CH₂OH, forming a phosphate ester. The negative charge traps the sugar inside the cell. Glucose 6-phosphate is the hub of glucose metabolism; ribose 5-phosphate is used to make nucleotides.', 'Bir kinaz, ATP’den terminal CH₂OH’ye fosfat aktarır ve fosfat esteri oluşur. Negatif yük şekeri hücre içinde tutar. Glukoz 6-fosfat glukoz metabolizmasının kavşağıdır; riboz 5-fosfat nükleotit yapımında kullanılır.') },
    bisphos: { group: 'sub', t: N('Phosphorylate C1 and C6', 'C1 ve C6’yı fosforla'), reducing: true,
      how: N('Phosphofructokinase-1 adds the second phosphate to fructose 6-phosphate. This is the committed step of glycolysis.', 'Fosfofruktokinaz-1, fruktoz 6-fosfata ikinci fosfatı ekler. Bu, glikolizin geri dönüşsüz kararlılık adımıdır.') },
    glycoside: { group: 'sub', t: N('Make a methyl glycoside', 'Metil glikozit yap'), reducing: false,
      how: N('In methanol with an acid catalyst the anomeric OH is replaced by OCH₃ (an acetal). The ring can no longer open, so the glycoside does not mutarotate and does not reduce Benedict’s reagent. Glycosidic bonds in disaccharides are the same kind of acetal.', 'Asit katalizörlü metanolde anomerik OH yerine OCH₃ gelir (bir asetal). Halka artık açılamaz; glikozit mutarotasyon yapmaz ve Benedict reaktifini indirgemez. Disakkaritlerdeki glikozidik bağlar da aynı tür asetaldir.') }
  };
  const available = p => Object.keys(TRANS).filter(t => NAMES_D[t][p]);

  // Product rows and changed carbons
  function product(p, t) {
    const s = sugarByKey(p), rows = sugarRows(s).map(r => ({ ...r })), n = s.n, last = rows[n - 1];
    const set = (c, obj) => Object.assign(rows[c - 1], obj);
    switch (t) {
      case 'aldonic': set(1, { center: 'COOH', bonds: B.COOH }); return { rows, changed: [1] };
      case 'uronic': set(n, { center: 'COOH', bonds: B.COOH }); return { rows, changed: [n] };
      case 'aldaric': set(1, { center: 'COOH', bonds: B.COOH }); set(n, { center: 'COOH', bonds: B.COOH }); return { rows, changed: [1, n] };
      case 'alditol':
        if (s.type === 'aldose') { set(1, { center: 'CH₂OH', bonds: B.CH2OH }); return { rows, changed: [1] }; }
        { const a = rows.map(r => ({ ...r })), b = rows.map(r => ({ ...r }));
          Object.assign(a[1], { center: undefined, left: 'H', right: 'OH', stereo: true, bonds: B.CHOH });
          Object.assign(b[1], { center: undefined, left: 'HO', right: 'H', stereo: true, bonds: B.CHOH });
          a[1].left = 'H'; b[1].left = 'OH';
          return { rows: a, rows2: b, changed: [2] }; }
      case 'deoxy': set(2, { left: 'H', right: 'H', bonds: B.CH2 }); return { rows, changed: [2] };
      case 'amino': { const r = rows[1]; if (r.left === 'OH') r.left = 'H₂N'; else r.right = 'NH₂'; r.bonds = B.CHOH; return { rows, changed: [2], noRedox: true }; }
      case 'nac': { const r = rows[1]; if (r.left === 'OH') r.left = 'CH₃CONH'; else r.right = 'NHCOCH₃'; r.bonds = B.CHOH; return { rows, changed: [2], noRedox: true }; }
      case 'phos': set(n, { center: 'CH₂OPO₃²⁻', bonds: B.CH2OH }); return { rows, changed: [n], noRedox: true };
      case 'bisphos': set(1, { center: 'CH₂OPO₃²⁻', bonds: B.CH2OH }); set(n, { center: 'CH₂OPO₃²⁻', bonds: B.CH2OH }); return { rows, changed: [1, n], noRedox: true };
      case 'glycoside': return { rows, changed: [1], haworth: true, noRedox: true };
    }
  }
  const isMeso = rows => {
    const sig = r => r.center ? 'c' + r.center : r.left + '|' + r.right;
    const a = rows.map(sig), b = rows.slice().reverse().map(sig);
    return a.join() === b.join() && rows.some(r => r.stereo);
  };

  const st = { p: 'glucose', t: 'aldonic', stage: 'pick', wrong: 0 };
  const root = () => $('#deriv');
  const lg = a => a[LANG === 'tr' ? 1 : 0];

  function render() {
    if (!available(st.p).includes(st.t)) st.t = available(st.p)[0];
    const s = sugarByKey(st.p), pr = product(st.p, st.t), T = TRANS[st.t];
    const start = fischerSVG(sugarRows(s), { clickable: st.stage === 'pick', clickAll: true, hl: st.stage !== 'pick' ? new Set(pr.changed) : null });
    // allow clicking terminal rows too
    const startSvg = st.stage === 'pick' ? start.svg + sugarRows(s).filter(r => r.center).map((r, i) => '').join('') : start.svg;
    const show = st.stage !== 'pick';
    let prodHTML;
    if (!show) prodHTML = `<div class="mol-wrap" style="display:grid;place-items:center;min-height:240px"><p class="muted small" style="text-align:center;max-width:24ch">${tt('Find the carbon that changes to reveal the product.', 'Ürünü görmek için değişen karbonu bulun.')}</p></div>`;
    else if (pr.haworth) {
      const at = ringAtoms(s, 'pyranose', 'alpha');
      const h = haworth(at, 'pyranose', { nums: true, relabel: { C1down: 'OCH₃' }, hlGroup: new Set(['C1down']), hl: new Set([1]) });
      prodHTML = `<div class="mol-wrap fade-in">${svgWrap(h.svg, 300, 262, lg(NAMES_D[st.t][st.p]))}</div>`;
    } else if (pr.rows2) {
      const a = fischerSVG(pr.rows, { changed: new Set(pr.changed), rowH: 34 }), b = fischerSVG(pr.rows2, { changed: new Set(pr.changed), rowH: 34 });
      prodHTML = `<div class="fade-in" style="display:grid;gap:8px"><div class="mol-wrap">${svgWrap(a.svg, a.w, a.h, 'D-glucitol')}<p class="small" style="text-align:center;margin:0">D-${tt('glucitol', 'glusitol')}</p></div><div class="mol-wrap">${svgWrap(b.svg, b.w, b.h, 'D-mannitol')}<p class="small" style="text-align:center;margin:0">D-mannitol</p></div></div>`;
    } else {
      const f = fischerSVG(pr.rows, { changed: new Set(pr.changed) });
      prodHTML = `<div class="mol-wrap fade-in">${svgWrap(f.svg, f.w, f.h, lg(NAMES_D[st.t][st.p]))}</div>`;
    }
    const startRows = sugarRows(s);
    const c0 = pr.changed[0];
    const before = oxNumber(startRows[c0 - 1].bonds), after = pr.haworth ? before : oxNumber((pr.rows)[c0 - 1].bonds);
    const ons = [-2, -1, 0, 1, 2, 3];
    let sideHTML = '';
    if (st.stage === 'pick') sideHTML = `<div class="prompt"><p><b>${tt('Step 1', 'Adım 1')}</b> · ${tt('Which carbon does this reaction change? Click it on the starting sugar.', 'Bu tepkime hangi karbonu değiştirir? Başlangıç şekerinde ona tıklayın.')}</p></div><p class="status small" role="status" id="dvMsg">${st.wrong ? `<span class="bad">${tt('Not that one.', 'O değil.')}</span> ${tt('Read the reaction name again: which group is attacked?', 'Tepkimenin adını yeniden okuyun: hangi gruba saldırılıyor?')}` : ''}</p>`;
    else if (st.stage === 'on') sideHTML = `<div class="prompt"><p><b>${tt('Step 2', 'Adım 2')}</b> · ${tt(`C${c0} had oxidation number ${fmt(before, 0).replace('+0', '0').replace('−0', '0')} in ${sugarName(s)}. What is it in the product?`, `C${c0}’in ${sugarName(s)} içindeki yükseltgenme basamağı ${fmt(before, 0).replace('+0', '0').replace('−0', '0')} idi. Üründe kaç?`)}</p>
      <p class="small">${tt('Count +1 for each bond to O or N, +2 for C=O, −1 for each bond to H, 0 for C–C.', 'O veya N’ye her bağ için +1, C=O için +2, H’ye her bağ için −1, C–C için 0 sayın.')}</p>
      <div class="choices">${ons.map(v => `<button type="button" data-on="${v}">${v > 0 ? '+' + v : v < 0 ? '−' + (-v) : '0'}</button>`).join('')}</div><p class="status small" role="status" id="dvMsg"></p></div>`;
    else {
      const kind = pr.noRedox ? tt('No change in oxidation number: this is a substitution, not a redox reaction.', 'Yükseltgenme basamağı değişmez: bu bir yer değiştirmedir, redoks tepkimesi değildir.')
        : after > before ? tt(`C${c0}: ${fmt(before, 0)} → ${fmt(after, 0)}. The carbon is <b>oxidized</b>; the reagent is reduced.`, `C${c0}: ${fmt(before, 0)} → ${fmt(after, 0)}. Karbon <b>yükseltgenir</b>; reaktif indirgenir.`)
        : tt(`C${c0}: ${fmt(before, 0)} → ${fmt(after, 0)}. The carbon is <b>reduced</b>; the reagent is oxidized.`, `C${c0}: ${fmt(before, 0)} → ${fmt(after, 0)}. Karbon <b>indirgenir</b>; reaktif yükseltgenir.`);
      const meso = !pr.haworth && (st.t === 'aldaric' || st.t === 'alditol') && !pr.rows2 && isMeso(pr.rows);
      sideHTML = `<p class="big-name">${lg(NAMES_D[st.t][st.p])}</p>
        <dl class="facts"><dt>${tt('Change', 'Değişim')}</dt><dd>${kind.replace(/\+0|−0/g, '0')}</dd>
        <dt>${tt('Reducing sugar?', 'İndirgen şeker mi?')}</dt><dd>${T.reducing ? tt('Yes (Benedict positive)', 'Evet (Benedict pozitif)') : tt('No (Benedict negative)', 'Hayır (Benedict negatif)')}</dd>
        ${meso ? `<dt>${tt('Optical activity', 'Optik aktivite')}</dt><dd>${tt('None: a meso compound. Its top and bottom halves are mirror images.', 'Yok: mezo bileşik. Üst ve alt yarıları birbirinin ayna görüntüsü.')}</dd>` : ''}
        ${pr.rows2 ? `<dt>${tt('Why two products?', 'Neden iki ürün?')}</dt><dd>${tt('Reducing the C2 ketone creates a new stereocentre; the OH can end up on either side.', 'C2 ketonunun indirgenmesi yeni bir stereomerkez oluşturur; OH iki tarafa da gelebilir.')}</dd>` : ''}</dl>
        <div class="note"><p>${lg(T.how)}</p></div>`;
    }
    root().innerHTML = `
    <div class="grid">
      <article class="card">
        <div class="card-head"><div><h2>${tt('Change one group', 'Bir grubu değiştirin')}</h2>
        <p class="small">${tt('Choose a starting sugar and a reaction. Find the carbon that changes, work out its new oxidation number, then compare the structures.', 'Bir başlangıç şekeri ve bir tepkime seçin. Değişen karbonu bulun, yeni yükseltgenme basamağını hesaplayın, sonra yapıları karşılaştırın.')}</p></div></div>
        <div class="toolbar tight" role="group" aria-label="${tt('Starting sugar', 'Başlangıç şekeri')}">${PARENTS.map(p => `<button type="button" data-p="${p}" aria-pressed="${st.p === p}">${sugarName(sugarByKey(p))}</button>`).join('')}</div>
        ${[['ox', tt('Oxidation', 'Yükseltgenme')], ['red', tt('Reduction', 'İndirgenme')], ['sub', tt('Substitution, esters and glycosides', 'Yer değiştirme, esterler ve glikozitler')]].map(([g, gl]) => {
          const list = available(st.p).filter(t => TRANS[t].group === g); if (!list.length) return '';
          return `<span class="label">${gl}</span><div class="toolbar tight">${list.map(t => `<button type="button" data-t="${t}" aria-pressed="${st.t === t}">${lg(TRANS[t].t)}</button>`).join('')}</div>`;
        }).join('')}
        <div class="grid even" style="margin-top:12px;gap:10px">
          <div><span class="label">${tt('Starting sugar', 'Başlangıç şekeri')}: ${sugarName(s)}</span><div class="mol-wrap">${svgWrap(startSvg, start.w, start.h, sugarName(s))}</div></div>
          <div><span class="label">${tt('Product', 'Ürün')}</span>${prodHTML}</div>
        </div>
        <div class="toolbar">${st.stage !== 'done' ? `<button type="button" id="dvShow">${tt('Show the answer', 'Cevabı göster')}</button>` : ''}</div>
      </article>
      <aside class="card">${sideHTML}</aside>
    </div>`;
    const R = root();
    $$('[data-p]', R).forEach(b => b.onclick = () => { st.p = b.dataset.p; st.stage = 'pick'; st.wrong = 0; render(); });
    $$('[data-t]', R).forEach(b => b.onclick = () => { st.t = b.dataset.t; st.stage = 'pick'; st.wrong = 0; render(); });
    if (st.stage === 'pick') {
      // add hit areas for every carbon (terminal ones included)
      const svgEl = $('.grid.even svg', R);
      const rows = sugarRows(s), top = 30, rowH = 44;
      svgEl.insertAdjacentHTML('beforeend', rows.filter(r => !r.stereo).map((r, i) => `<rect class="hit" data-c="${r.num}" x="38" y="${top + (r.num - 1) * rowH - 20}" width="224" height="40" rx="8" tabindex="0" role="button" aria-label="C${r.num}"/>`).join(''));
      const choose = c => {
        if (pr.changed.includes(c)) { st.stage = pr.noRedox ? 'done' : 'on'; st.wrong = 0; render(); }
        else { st.wrong++; render(); }
      };
      $$('.hit', R).forEach(h => { h.onclick = () => choose(+h.dataset.c); h.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(+h.dataset.c); } }; });
    }
    $$('[data-on]', R).forEach(b => b.onclick = () => {
      if (+b.dataset.on === after) { st.stage = 'done'; render(); }
      else { b.classList.add('wrong'); b.disabled = true; $('#dvMsg').innerHTML = `<span class="bad">${tt('Not quite.', 'Tam değil.')}</span> ${tt('List every bond of that carbon in the product first.', 'Önce o karbonun üründeki bütün bağlarını sıralayın.')}`; }
    });
    if ($('#dvShow')) $('#dvShow').onclick = () => { st.stage = 'done'; render(); };
  }
  registerModule({ id: 'deriv', render });
})();
