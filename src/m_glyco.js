// ---------- Module 4: Glycosidic bonds and disaccharides ----------
const MONO = {
  Glc: { key: 'glucose', ring: 'pyranose', anom: 1 },
  Gal: { key: 'galactose', ring: 'pyranose', anom: 1 },
  Fru: { key: 'fructose', ring: 'furanose', anom: 2 }
};
const DISACCH = {
  'Glc-alpha-1-4-Glc': { en: 'Maltose', tr: 'Maltoz', enz: ['maltase (α-glucosidase)', 'maltaz (α-glukozidaz)'], src: ['Starch digestion; germinating grain (malt).', 'Nişasta sindirimi; çimlenen tahıl (malt).'] },
  'Glc-beta-1-4-Glc': { en: 'Cellobiose', tr: 'Selobiyoz', enz: ['β-glucosidase', 'β-glukozidaz'], src: ['Repeating unit released from cellulose by cellulases. Humans have no enzyme for it.', 'Selülazların selülozdan saldığı tekrar birimi. İnsanda bunu yıkan enzim yoktur.'] },
  'Glc-alpha-1-6-Glc': { en: 'Isomaltose', tr: 'İzomaltoz', enz: ['isomaltase (sucrase–isomaltase)', 'izomaltaz (sukraz–izomaltaz)'], src: ['Branch points of amylopectin and glycogen.', 'Amilopektin ve glikojenin dallanma noktaları.'] },
  'Glc-beta-1-6-Glc': { en: 'Gentiobiose', tr: 'Gentiobiyoz', enz: ['β-glucosidase', 'β-glukozidaz'], src: ['Part of amygdalin; gentian roots.', 'Amigdalinin parçası; centiyana kökü.'] },
  'Glc-alpha-1-2-Glc': { en: 'Kojibiose', tr: 'Kojibiyoz', enz: ['α-glucosidase', 'α-glukozidaz'], src: ['Honey and koji (rare).', 'Bal ve koji (az bulunur).'] },
  'Glc-alpha-1-3-Glc': { en: 'Nigerose', tr: 'Nigeroz', enz: ['α-glucosidase', 'α-glukozidaz'], src: ['Fungal α-1,3-glucans; honey.', 'Fungal α-1,3-glukanlar; bal.'] },
  'Glc-beta-1-3-Glc': { en: 'Laminaribiose', tr: 'Laminaribiyoz', enz: ['β-1,3-glucanase / β-glucosidase', 'β-1,3-glukanaz / β-glukozidaz'], src: ['Laminarin of brown algae; yeast cell-wall glucan.', 'Kahverengi alglerin laminarini; maya hücre duvarı glukanı.'] },
  'Glc-beta-1-2-Glc': { en: 'Sophorose', tr: 'Soforoz', enz: ['β-glucosidase', 'β-glukozidaz'], src: ['Inducer of cellulase genes in Trichoderma.', 'Trichoderma’da selülaz genlerinin indükleyicisi.'] },
  'Glc-alpha-1-1-Glc-alpha': { en: 'Trehalose', tr: 'Trehaloz', enz: ['trehalase', 'trehalaz'], src: ['Yeast, fungi, insects (blood sugar of insects); protects cells against drying and heat.', 'Maya, mantar, böcekler (böceklerin kan şekeri); hücreleri kuruma ve ısıya karşı korur.'] },
  'Glc-alpha-1-1-Glc-beta': { en: 'Neotrehalose', tr: 'Neotrehaloz', enz: ['—', '—'], src: ['Rare; mostly synthetic.', 'Nadir; çoğunlukla sentetik.'] },
  'Glc-beta-1-1-Glc-alpha': { en: 'Neotrehalose', tr: 'Neotrehaloz', enz: ['—', '—'], src: ['Same molecule as α1↔1β, drawn from the other side.', 'α1↔1β ile aynı molekül, öbür taraftan çizilmiş.'] },
  'Glc-beta-1-1-Glc-beta': { en: 'Isotrehalose', tr: 'İzotrehaloz', enz: ['—', '—'], src: ['Rare; mostly synthetic.', 'Nadir; çoğunlukla sentetik.'] },
  'Gal-beta-1-4-Glc': { en: 'Lactose', tr: 'Laktoz', enz: ['lactase (β-galactosidase)', 'laktaz (β-galaktozidaz)'], src: ['Milk sugar. Without lactase, colon bacteria ferment it (lactose intolerance).', 'Süt şekeri. Laktaz yoksa kalın bağırsak bakterileri onu fermente eder (laktoz intoleransı).'] },
  'Gal-alpha-1-6-Glc': { en: 'Melibiose', tr: 'Melibiyoz', enz: ['α-galactosidase', 'α-galaktozidaz'], src: ['Part of raffinose (legumes).', 'Rafinozun parçası (baklagiller).'] },
  'Gal-beta-1-4-Fru': { en: 'Lactulose', tr: 'Laktuloz', enz: ['not digested by humans', 'insanda sindirilmez'], src: ['Made from lactose by isomerization; used as a laxative.', 'Laktozdan izomerleşmeyle elde edilir; laksatif olarak kullanılır.'] },
  'Glc-alpha-1-2-Fru-beta': { en: 'Sucrose', tr: 'Sükroz', enz: ['sucrase (humans), invertase (yeast)', 'sukraz (insan), invertaz (maya)'], src: ['Table sugar from sugar cane and sugar beet.', 'Şeker kamışı ve şeker pancarından elde edilen sofra şekeri.'] },
  'Glc-alpha-1-6-Fru': { en: 'Isomaltulose', tr: 'İzomaltuloz', enz: ['sucrase–isomaltase', 'sukraz–izomaltaz'], src: ['Made from sucrose by bacterial isomerase (Palatinose).', 'Sükrozdan bakteriyel izomerazla elde edilir (Palatinoz).'] }
};
const GOALS = ['Glc-alpha-1-4-Glc', 'Gal-beta-1-4-Glc', 'Glc-alpha-1-2-Fru-beta', 'Glc-beta-1-4-Glc', 'Glc-alpha-1-6-Glc', 'Glc-alpha-1-1-Glc-alpha'];

// Draws a disaccharide. Returns {svg, info}.
function disaccharideSVG(A, aA, B, target, aB) {
  const mA = MONO[A], mB = MONO[B];
  const sA = sugarByKey(mA.key), sB = sugarByKey(mB.key);
  const atA = ringAtoms(sA, mA.ring, aA);
  const toAnomeric = target === mB.anom;
  const atB = ringAtoms(sB, mB.ring, aB);
  const sideA = atA[1].up === 'OH' ? 'up' : 'down';
  const kA = 'C' + mA.anom + sideA;
  let kB, relabel = {};
  if (target === 6) { const c5 = atB.find(a => a.num === 5); const side = c5.up === 'CH₂OH' ? 'up' : 'down'; kB = 'C5' + side; relabel[kB] = 'CH₂'; }
  else { const at = atB.find(a => a.num === target); kB = 'C' + target + (at.up === 'OH' ? 'up' : 'down'); }
  const dy = 22;
  const hA = haworth(atA, mA.ring, { dy, hide: new Set([kA]), hlGroup: new Set(), nums: true });
  const hB = haworth(atB, mB.ring, { dx: 330, dy, rot180: toAnomeric, hide: target === 6 ? new Set() : new Set([kB]), relabel, nums: true });
  const pA = hA.anchors[kA], pB0 = hB.anchors[kB];
  const pB = target === 6 ? { x: pB0.x, y: pB0.y + pB0.dir * 21, dir: pB0.dir } : pB0;
  const gap = 312, m = 16;
  const yA = pA.y + pA.dir * m, yB = pB.y + pB.dir * m;
  const pts = [[pA.x, pA.y], [pA.x, yA], [gap, yA], [gap, yB], [pB.x, yB], [pB.x, pB.y]];
  const d = 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' L');
  const oy = (yA + yB) / 2;
  const bridge = `<path class="b link" d="${d}"/><circle cx="${gap}" cy="${oy}" r="11" class="bg"/>${tx(gap, oy, 'O', 'g link-o')}`;
  const H = 300;
  const capA = tx(150, H - 10, `${aA === 'alpha' ? 'α' : 'β'}-D-${nm(mA.key)}`, 'cap');
  const capB = tx(480, H - 10, toAnomeric ? `${aB === 'alpha' ? 'α' : 'β'}-D-${nm(mB.key)}` : `D-${nm(mB.key)} (${tt('reducing end', 'indirgen uç')})`, 'cap');
  const key = `${A}-${aA}-${mA.anom}-${target}-${B}` + (toAnomeric ? '-' + aB : '');
  return { svg: `<svg class="mol" viewBox="0 0 630 ${H}" role="img" aria-label="${tt('Haworth drawing of the disaccharide', 'Disakkaritin Haworth çizimi')}">${hA.svg}${hB.svg}${bridge}${capA}${capB}</svg>`, key, toAnomeric };
}
function disaccharideName(A, aA, B, target, aB, lang) {
  const mA = MONO[A], mB = MONO[B], toAnomeric = target === mB.anom;
  const stem = k => STEMS[lang][k];
  const ringA = mA.ring === 'pyranose' ? (lang === 'tr' ? 'piranozil' : 'pyranosyl') : (lang === 'tr' ? 'furanozil' : 'furanosyl');
  const ringB = mB.ring === 'pyranose' ? (lang === 'tr' ? 'piranoz' : 'pyranos') : (lang === 'tr' ? 'furanoz' : 'furanos');
  const g = a => a === 'alpha' ? 'α' : 'β';
  const link = toAnomeric ? `(${mA.anom}↔${target})` : `(${mA.anom}→${target})`;
  const bPart = toAnomeric ? `${g(aB)}-D-${stem(mB.key)}${ringB}${lang === 'tr' ? 'it' : 'ide'}` : `D-${stem(mB.key)}${ringB}${lang === 'tr' ? '' : 'e'}`;
  return `${g(aA)}-D-${stem(mA.key)}${ringA}-${link}-${bPart}`;
}

(() => {
  const st = { A: 'Glc', aA: 'alpha', B: 'Glc', target: 4, aB: 'beta', built: new Set() };
  const root = () => $('#glyco');
  const targetsFor = B => B === 'Fru' ? [2, 4, 6] : [1, 2, 3, 4, 6];
  function render() {
    if (!targetsFor(st.B).includes(st.target)) st.target = targetsFor(st.B).at(-1) === 6 && st.B === 'Fru' ? 2 : 4;
    const d = disaccharideSVG(st.A, st.aA, st.B, st.target, st.aB);
    const known = DISACCH[d.key];
    if (known && GOALS.includes(d.key)) st.built.add(d.key);
    const reducing = !d.toAnomeric;
    const g = a => a === 'alpha' ? 'α' : 'β';
    const short = `${st.A}(${g(st.aA)}${MONO[st.A].anom}${d.toAnomeric ? '↔' : '→'}${st.target}${d.toAnomeric ? g(st.aB) : ''})${st.B}`;
    const seg = (name, val, opts, label) => `<div class="seg" role="group" aria-label="${label}">${opts.map(([v, l]) => `<button type="button" data-f="${name}" data-v="${v}" aria-pressed="${String(val) === String(v)}">${l}</button>`).join('')}</div>`;
    const sugarOpts = [['Glc', tt('Glucose', 'Glukoz')], ['Gal', tt('Galactose', 'Galaktoz')], ['Fru', tt('Fructose', 'Fruktoz')]];
    root().innerHTML = `
    <div class="grid">
      <article class="card">
        <div class="card-head"><div><h2>${tt('Build a disaccharide', 'Bir disakkarit kurun')}</h2>
        <p class="small">${tt('A glycosidic bond joins the anomeric carbon of one sugar to an oxygen of another, releasing water. Choose the two sugars, the anomer and the carbon of the second sugar.', 'Glikozidik bağ, bir şekerin anomerik karbonunu diğer şekerin bir oksijenine bağlar ve su açığa çıkar. İki şekeri, anomeri ve ikinci şekerin karbonunu seçin.')}</p></div></div>
        <div class="grid even" style="gap:10px">
          <div><span class="label">${tt('First sugar (gives its anomeric carbon)', 'Birinci şeker (anomerik karbonunu verir)')}</span>${seg('A', st.A, sugarOpts.slice(0, 2), 'A')} ${seg('aA', st.aA, [['alpha', 'α'], ['beta', 'β']], tt('Anomer', 'Anomer'))}</div>
          <div><span class="label">${tt('Second sugar', 'İkinci şeker')}</span>${seg('B', st.B, sugarOpts, 'B')}</div>
        </div>
        <span class="label">${tt('Bond to which carbon of the second sugar?', 'İkinci şekerin hangi karbonuna bağlansın?')}</span>
        <div class="toolbar tight">${seg('target', st.target, targetsFor(st.B).map(c => [c, 'C' + c + (c === MONO[st.B].anom ? ' ' + tt('(anomeric)', '(anomerik)') : '')]), tt('Target carbon', 'Hedef karbon'))}
        ${seg('aB', st.aB, [['alpha', 'α'], ['beta', 'β']], tt('Second sugar anomer', 'İkinci şeker anomeri'))}</div>
        <div class="mol-wrap fade-in">${d.svg}</div>
        <p class="small">${reducing ? tt('The second sugar keeps a free anomeric carbon. It can still open and mutarotate, so it is drawn here as one anomer only.', 'İkinci şekerin anomerik karbonu serbest kalır. Hâlâ açılıp mutarotasyon yapabilir; burada yalnızca bir anomeri çizilmiştir.') : tt('Both anomeric carbons are in the bond. The second ring is turned around (rotated 180°) so its anomeric carbon faces the first ring.', 'İki anomerik karbon da bağda. İkinci halka, anomerik karbonu birinci halkaya bakacak şekilde 180° döndürüldü.')}</p>
      </article>
      <aside class="card">
        <p class="small muted">${tt('You built', 'Kurduğunuz')}</p>
        <p class="big-name">${known ? known[LANG] : tt('A less common disaccharide', 'Daha az bilinen bir disakkarit')}</p>
        <p style="font-weight:600;color:var(--ink)">${short}</p>
        <p class="small">${disaccharideName(st.A, st.aA, st.B, st.target, st.aB, LANG)}</p>
        <dl class="facts">
          <dt>${tt('Reducing sugar?', 'İndirgen şeker mi?')}</dt><dd>${reducing ? tt('Yes: free anomeric carbon', 'Evet: serbest anomerik karbon') : tt('No: no free anomeric carbon', 'Hayır: serbest anomerik karbon yok')}</dd>
          <dt>Benedict</dt><dd>${reducing ? tt('Brick-red precipitate', 'Kiremit kırmızısı çökelti') : tt('Stays blue', 'Mavi kalır')}</dd>
          <dt>${tt('Mutarotates?', 'Mutarotasyon?')}</dt><dd>${reducing ? tt('Yes', 'Evet') : tt('No', 'Hayır')}</dd>
          ${known ? `<dt>${tt('Hydrolysed by', 'Hidrolizleyen')}</dt><dd>${known.enz[LANG === 'tr' ? 1 : 0]}</dd>` : ''}
        </dl>
        ${known ? `<div class="note"><p>${known.src[LANG === 'tr' ? 1 : 0]}</p></div>` : `<div class="note"><p>${tt('This linkage is possible, but it is not one of the common named disaccharides in this lab.', 'Bu bağ mümkündür ama bu laboratuvardaki yaygın, adı olan disakkaritlerden biri değildir.')}</p></div>`}
        <div class="prompt"><p><b>${tt('Challenge: build all six', 'Görev: altısını da kurun')}</b></p>
        <div class="chips">${GOALS.map(k => `<span class="chip ${st.built.has(k) ? 'done' : ''}">${st.built.has(k) ? '✓ ' : ''}${DISACCH[k][LANG]}</span>`).join('')}</div>
        <p class="small">${tt('Hint: sucrose links C1 of α-glucose to C2 of β-fructose.', 'İpucu: sükroz, α-glukozun C1’ini β-fruktozun C2’sine bağlar.')}</p></div>
      </aside>
    </div>`;
    $$('[data-f]', root()).forEach(b => b.onclick = () => {
      const f = b.dataset.f, v = b.dataset.v;
      st[f] = f === 'target' ? +v : v;
      render();
      const again = $(`[data-f="${f}"][data-v="${v}"]`, root()); again && again.focus();
    });
  }
  registerModule({ id: 'glyco', render });
})();
