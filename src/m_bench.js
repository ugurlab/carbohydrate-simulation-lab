// ---------- Module 7: Test bench – identify an unknown sugar ----------
(() => {
  // Result codes per test: colour of the tube and a short reading.
  const TESTS = {
    molisch: { en: 'Molisch', tr: 'Molisch', what: ['α-naphthol + conc. H₂SO₄ layered underneath', 'α-naftol + altına derişik H₂SO₄'], tests: ['any carbohydrate', 'her karbonhidrat'] },
    benedict: { en: 'Benedict', tr: 'Benedict', what: ['alkaline Cu²⁺, boil 3 min', 'bazik Cu²⁺, 3 dk kaynat'], tests: ['reducing sugars', 'indirgen şekerler'] },
    barfoed: { en: 'Barfoed', tr: 'Barfoed', what: ['Cu²⁺ in acetic acid, boil 2 min', 'asetik asitte Cu²⁺, 2 dk kaynat'], tests: ['reducing monosaccharides (fast)', 'indirgen monosakkaritler (hızlı)'] },
    seliwanoff: { en: 'Seliwanoff', tr: 'Seliwanoff', what: ['resorcinol + HCl, boil 1 min', 'rezorsinol + HCl, 1 dk kaynat'], tests: ['ketoses (fast)', 'ketozlar (hızlı)'] },
    bial: { en: 'Bial', tr: 'Bial', what: ['orcinol + HCl + FeCl₃, heat', 'orsinol + HCl + FeCl₃, ısıt'], tests: ['pentoses', 'pentozlar'] },
    iodine: { en: 'Iodine', tr: 'İyot', what: ['I₂/KI, room temperature', 'I₂/KI, oda sıcaklığı'], tests: ['starch and glycogen', 'nişasta ve glikojen'] },
    mucic: { en: 'Mucic acid', tr: 'Müsik asit', what: ['conc. HNO₃, heat 1 h, cool overnight', 'derişik HNO₃, 1 sa ısıt, gece soğut'], tests: ['galactose, lactose', 'galaktoz, laktoz'] }
  };
  const R = {
    molPos: { tube: ['#cfe6f7', '#7b2d8e', 'ring'], txt: ['Purple ring at the boundary', 'Sınırda mor halka'], pos: true },
    benPos: { tube: ['#2f7fc1', '#b5401f', 'ppt'], txt: ['Brick-red precipitate', 'Kiremit kırmızısı çökelti'], pos: true },
    benNeg: { tube: ['#2f7fc1'], txt: ['Stays clear blue', 'Berrak mavi kalır'], pos: false },
    barPos: { tube: ['#3f8fd0', '#b5401f', 'thin'], txt: ['Red precipitate within 2 min', '2 dk içinde kırmızı çökelti'], pos: true },
    barNeg: { tube: ['#3f8fd0'], txt: ['No precipitate at 2 min (disaccharides may react after long boiling)', '2 dk’da çökelti yok (disakkaritler uzun kaynatmada tepkime verebilir)'], pos: false },
    barNeg2: { tube: ['#3f8fd0'], txt: ['No precipitate', 'Çökelti yok'], pos: false },
    selPos: { tube: ['#c8203a'], txt: ['Cherry red within 1 min', '1 dk içinde vişne kırmızısı'], pos: true },
    selSuc: { tube: ['#c8203a'], txt: ['Cherry red (the acid hydrolyses sucrose, freeing fructose)', 'Vişne kırmızısı (asit sükrozu hidrolizler, fruktoz açığa çıkar)'], pos: true },
    selNeg: { tube: ['#f6e6c8'], txt: ['Faint pink only after long heating', 'Ancak uzun ısıtmada soluk pembe'], pos: false },
    bialPos: { tube: ['#2f8f7a'], txt: ['Blue-green colour', 'Mavi-yeşil renk'], pos: true },
    bialNeg: { tube: ['#b98a3c'], txt: ['Yellow-brown, no blue-green', 'Sarı-kahverengi, mavi-yeşil yok'], pos: false },
    ioBlue: { tube: ['#1d1d4a'], txt: ['Blue-black', 'Mavi-siyah'], pos: true },
    ioRed: { tube: ['#8a3324'], txt: ['Red-brown', 'Kırmızı-kahverengi'], pos: true },
    ioNeg: { tube: ['#e6b44c'], txt: ['Stays yellow-brown (iodine colour)', 'Sarı-kahverengi kalır (iyotun rengi)'], pos: false },
    mucPos: { tube: ['#eef2f2', '#ffffff', 'xtal'], txt: ['White crystals of mucic acid', 'Beyaz müsik asit kristalleri'], pos: true },
    mucNeg: { tube: ['#eef2f2'], txt: ['Clear: no crystals', 'Berrak: kristal yok'], pos: false },
    insol: { tube: ['#eef2f2', '#d8d2c0', 'ppt'], txt: ['Insoluble fibres; no colour change', 'Çözünmeyen lifler; renk değişimi yok'], pos: false }
  };
  const SAMPLES = {
    glucose: { en: 'Glucose', tr: 'Glukoz', r: { molisch: 'molPos', benedict: 'benPos', barfoed: 'barPos', seliwanoff: 'selNeg', bial: 'bialNeg', iodine: 'ioNeg', mucic: 'mucNeg' } },
    fructose: { en: 'Fructose', tr: 'Fruktoz', r: { molisch: 'molPos', benedict: 'benPos', barfoed: 'barPos', seliwanoff: 'selPos', bial: 'bialNeg', iodine: 'ioNeg', mucic: 'mucNeg' } },
    galactose: { en: 'Galactose', tr: 'Galaktoz', r: { molisch: 'molPos', benedict: 'benPos', barfoed: 'barPos', seliwanoff: 'selNeg', bial: 'bialNeg', iodine: 'ioNeg', mucic: 'mucPos' } },
    ribose: { en: 'Ribose', tr: 'Riboz', r: { molisch: 'molPos', benedict: 'benPos', barfoed: 'barPos', seliwanoff: 'selNeg', bial: 'bialPos', iodine: 'ioNeg', mucic: 'mucNeg' } },
    sucrose: { en: 'Sucrose', tr: 'Sükroz', r: { molisch: 'molPos', benedict: 'benNeg', barfoed: 'barNeg2', seliwanoff: 'selSuc', bial: 'bialNeg', iodine: 'ioNeg', mucic: 'mucNeg' } },
    lactose: { en: 'Lactose', tr: 'Laktoz', r: { molisch: 'molPos', benedict: 'benPos', barfoed: 'barNeg', seliwanoff: 'selNeg', bial: 'bialNeg', iodine: 'ioNeg', mucic: 'mucPos' } },
    maltose: { en: 'Maltose', tr: 'Maltoz', r: { molisch: 'molPos', benedict: 'benPos', barfoed: 'barNeg', seliwanoff: 'selNeg', bial: 'bialNeg', iodine: 'ioNeg', mucic: 'mucNeg' } },
    starch: { en: 'Starch', tr: 'Nişasta', r: { molisch: 'molPos', benedict: 'benNeg', barfoed: 'barNeg2', seliwanoff: 'selNeg', bial: 'bialNeg', iodine: 'ioBlue', mucic: 'mucNeg' } },
    glycogen: { en: 'Glycogen', tr: 'Glikojen', r: { molisch: 'molPos', benedict: 'benNeg', barfoed: 'barNeg2', seliwanoff: 'selNeg', bial: 'bialNeg', iodine: 'ioRed', mucic: 'mucNeg' } },
    cellulose: { en: 'Cellulose', tr: 'Selüloz', r: { molisch: 'molPos', benedict: 'insol', barfoed: 'insol', seliwanoff: 'insol', bial: 'insol', iodine: 'insol', mucic: 'insol' } }
  };
  const st = { mode: 'unknown', sample: null, known: 'glucose', done: [], guess: null, solved: false, wrong: [] };
  const root = () => $('#bench');
  function newUnknown() { st.sample = pick(Object.keys(SAMPLES)); st.done = []; st.guess = null; st.solved = false; st.wrong = []; }
  newUnknown();
  const lg = a => a[LANG === 'tr' ? 1 : 0];

  function tubeSVG(code, label, fresh) {
    const r = code ? R[code] : null;
    const base = r ? r.tube[0] : '#eef6fb';
    let extra = '';
    if (r && r.tube[2] === 'ppt') extra = `<path d="M8,94 Q30,${fresh ? 106 : 100} 52,94 L52,112 Q30,128 8,112 Z" fill="${r.tube[1]}"/>`;
    if (r && r.tube[2] === 'thin') extra = `<path d="M10,108 Q30,112 50,108 L50,114 Q30,128 10,114 Z" fill="${r.tube[1]}"/>`;
    if (r && r.tube[2] === 'ring') extra = `<rect x="7" y="70" width="46" height="9" fill="${r.tube[1]}"/><path d="M7,79 L53,79 L53,112 Q30,130 7,112 Z" fill="#f2ead8"/>`;
    if (r && r.tube[2] === 'xtal') extra = [14, 24, 34, 44, 20, 38, 29].map((x, i) => `<rect x="${x}" y="${100 + (i % 3) * 5}" width="5" height="5" fill="#fff" stroke="#9aa" stroke-width=".6" transform="rotate(${i * 25} ${x + 2} ${100 + (i % 3) * 5})"/>`).join('');
    return `<svg viewBox="0 0 60 150" width="58" role="img" aria-label="${label}${r ? ': ' + lg(r.txt) : ''}"><path d="M6,10 L6,112 Q30,134 54,112 L54,10" fill="#fff" stroke="#6b8a93" stroke-width="2.5"/><path d="M7,40 L7,112 Q30,132 53,112 L53,40 Z" fill="${base}" ${fresh ? 'class="fade-in"' : ''}/>${extra}<rect x="2" y="6" width="56" height="6" rx="3" fill="#6b8a93"/></svg>`;
  }

  function render() {
    const sKey = st.mode === 'unknown' ? st.sample : st.known;
    const S = SAMPLES[sKey];
    const last = st.done.at(-1);
    root().innerHTML = `
    <div class="grid">
      <article class="card">
        <div class="card-head"><div><h2>${st.mode === 'unknown' ? tt('Identify the unknown sugar', 'Bilinmeyen şekeri tanımlayın') : tt('Learn the tests on known sugars', 'Testleri bilinen şekerlerde öğrenin')}</h2>
        <p class="small">${st.mode === 'unknown' ? tt('Tube X holds one of ten carbohydrates. Run as few tests as you can, then name it. Each test uses a fresh portion of the sample.', 'X tüpünde on karbonhidrattan biri var. Olabildiğince az test yapın, sonra adını söyleyin. Her test örneğin taze bir kısmıyla yapılır.') : tt('Choose a sugar and run any test to see what a positive and a negative result look like.', 'Bir şeker seçin ve olumlu ve olumsuz sonucun neye benzediğini görmek için herhangi bir testi yapın.')}</p></div>
        <div class="seg" role="group" aria-label="${tt('Mode', 'Mod')}"><button type="button" data-mode="unknown" aria-pressed="${st.mode === 'unknown'}">${tt('Unknown', 'Bilinmeyen')}</button><button type="button" data-mode="learn" aria-pressed="${st.mode === 'learn'}">${tt('Learn', 'Öğren')}</button></div></div>
        ${st.mode === 'learn' ? `<div class="toolbar tight">${Object.keys(SAMPLES).map(k => `<button type="button" data-known="${k}" aria-pressed="${st.known === k}">${SAMPLES[k][LANG]}</button>`).join('')}</div>` : ''}
        <span class="label">${tt('Reagents', 'Reaktifler')}</span>
        <div class="rack">${Object.keys(TESTS).map(k => `<button type="button" class="reagent" data-test="${k}" aria-pressed="${st.done.includes(k)}">${TESTS[k][LANG]}<span>${lg(TESTS[k].tests)}</span></button>`).join('')}</div>
        <div style="display:flex;gap:18px;align-items:flex-end;flex-wrap:wrap;margin-top:16px">
          <div style="text-align:center">${tubeSVG(null, tt('Sample', 'Örnek'))}<div class="small"><b>${st.mode === 'unknown' ? (st.solved ? S[LANG] : 'X') : S[LANG]}</b></div></div>
          ${st.done.map(k => `<div style="text-align:center">${tubeSVG(S.r[k], TESTS[k][LANG], k === last)}<div class="small">${TESTS[k][LANG]}</div></div>`).join('')}
        </div>
        ${last ? `<div class="note"><p><b>${TESTS[last][LANG]}</b> (${lg(TESTS[last].what)}): ${lg(R[S.r[last]].txt)}.</p></div>` : ''}
      </article>
      <aside class="card">
        <h3>${tt('Lab notebook', 'Laboratuvar defteri')}</h3>
        ${st.done.length ? `<table class="nb"><thead><tr><th>${tt('Test', 'Test')}</th><th>${tt('Result', 'Sonuç')}</th><th></th></tr></thead><tbody>${st.done.map(k => `<tr><td>${TESTS[k][LANG]}</td><td>${lg(R[S.r[k]].txt)}</td><td>${R[S.r[k]].pos ? '<span class="ok">+</span>' : '<span class="muted">−</span>'}</td></tr>`).join('')}</tbody></table>` : `<p class="small">${tt('No tests yet. A good first test splits the possibilities roughly in half.', 'Henüz test yok. İyi bir ilk test olasılıkları kabaca ikiye böler.')}</p>`}
        ${st.mode === 'unknown' ? `<span class="label">${tt('What is X?', 'X nedir?')}</span>
          <div class="choices">${Object.keys(SAMPLES).map(k => `<button type="button" data-guess="${k}" class="${st.wrong.includes(k) ? 'wrong' : st.solved && k === st.sample ? 'right' : ''}" ${st.solved || st.wrong.includes(k) ? 'disabled' : ''}>${SAMPLES[k][LANG]}</button>`).join('')}</div>
          <p class="status small" role="status">${st.solved ? `<span class="ok">${tt('Correct!', 'Doğru!')}</span> ${tt(`X is ${S.en.toLowerCase()}. You used ${st.done.length} test${st.done.length === 1 ? '' : 's'}${st.wrong.length ? ` and ${st.wrong.length} wrong guess${st.wrong.length === 1 ? '' : 'es'}` : ''}.`, `X, ${S.tr.toLocaleLowerCase('tr')}. ${st.done.length} test${st.wrong.length ? ` ve ${st.wrong.length} yanlış tahmin` : ''} kullandınız.`)}` : st.wrong.length ? `<span class="bad">${tt('Not this one.', 'Bu değil.')}</span> ${tt('Which result in your notebook does it contradict?', 'Defterinizdeki hangi sonuçla çelişiyor?')}` : ''}</p>
          <div class="toolbar"><button type="button" class="primary" id="bnNew">${tt('New unknown', 'Yeni bilinmeyen')}</button></div>` : ''}
        <details><summary>${tt('How the tests work', 'Testler nasıl çalışır?')}</summary>
          <p>${tt('<b>Molisch:</b> concentrated acid dehydrates any sugar to a furfural, which forms a purple dye with α-naphthol. <b>Benedict:</b> a free anomeric carbon reduces blue Cu²⁺ to red Cu₂O. <b>Barfoed:</b> in acid solution only monosaccharides reduce Cu²⁺ quickly. <b>Seliwanoff:</b> ketoses dehydrate faster than aldoses, giving a red colour in about a minute. <b>Bial:</b> pentoses give furfural, which forms a blue-green dye with orcinol. <b>Iodine:</b> fits inside the amylose helix (blue-black); the short chains of glycogen give red-brown. <b>Mucic acid:</b> nitric acid oxidizes galactose to insoluble galactaric acid.', '<b>Molisch:</b> derişik asit her şekeri bir furfurala dehidrate eder; bu da α-naftolle mor bir boya verir. <b>Benedict:</b> serbest anomerik karbon mavi Cu²⁺’yi kırmızı Cu₂O’ya indirger. <b>Barfoed:</b> asidik çözeltide Cu²⁺’yi yalnızca monosakkaritler hızla indirger. <b>Seliwanoff:</b> ketozlar aldozlardan daha hızlı dehidrate olur ve yaklaşık bir dakikada kırmızı renk verir. <b>Bial:</b> pentozlar furfural verir; bu orsinolle mavi-yeşil boya oluşturur. <b>İyot:</b> amiloz sarmalının içine girer (mavi-siyah); glikojenin kısa zincirleri kırmızı-kahverengi verir. <b>Müsik asit:</b> nitrik asit galaktozu çözünmeyen galaktarik aside yükseltger.')}</p>
          <p>${tt('Colours are illustrations of typical textbook results; real results depend on concentration and timing.', 'Renkler tipik ders kitabı sonuçlarının çizimleridir; gerçek sonuçlar derişime ve süreye bağlıdır.')}</p></details>
      </aside>
    </div>`;
    const Rt = root();
    $$('[data-mode]', Rt).forEach(b => b.onclick = () => { st.mode = b.dataset.mode; st.done = []; if (st.mode === 'unknown') newUnknown(); render(); });
    $$('[data-known]', Rt).forEach(b => b.onclick = () => { st.known = b.dataset.known; st.done = []; render(); });
    $$('[data-test]', Rt).forEach(b => b.onclick = () => { const k = b.dataset.test; st.done = st.done.filter(x => x !== k).concat(k); render(); const again = $(`[data-test="${k}"]`, root()); again && again.focus(); });
    $$('[data-guess]', Rt).forEach(b => b.onclick = () => { const k = b.dataset.guess; if (k === st.sample) st.solved = true; else st.wrong.push(k); render(); });
    if ($('#bnNew')) $('#bnNew').onclick = () => { newUnknown(); render(); };
  }
  registerModule({ id: 'bench', render });
})();
