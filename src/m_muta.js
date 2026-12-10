// ---------- Module 3: Mutarotation of D-glucose ----------
(() => {
  const TMAX = 360, N = 48;
  const st = { start: 'alpha', t: 0, running: false, speed: 15, both: false, mol: [], last: 0, raf: 0, answer: '' };
  const root = () => $('#muta');
  const fA0 = () => st.start === 'alpha' ? 1 : 0;
  function resetMolecules() { st.mol = Array.from({ length: N }, (_, i) => ({ a: st.start === 'alpha', flash: 0, x: 0, y: 0 })); }
  resetMolecules();

  function tubeSVG() {
    const s = mutaState(fA0(), st.t);
    const obs = s.rot * 0.1; // l = 1 dm, c = 0.10 g/mL
    const W = 760, H = 210;
    let g = '';
    // light path
    g += `<line x1="60" y1="105" x2="700" y2="105" stroke="#f5c84c" stroke-width="10" stroke-linecap="round" opacity=".45"/>`;
    g += `<circle cx="44" cy="105" r="22" fill="#fde68a" stroke="#c99a1e" stroke-width="2"/>` + tx(44, 150, tt('Na lamp', 'Na lambası'), 'cap');
    g += `<rect x="104" y="66" width="12" height="78" rx="3" fill="#cfe3dc" stroke="#6b8f84"/>` + tx(110, 160, tt('Polarizer', 'Polarizör'), 'cap');
    g += `<rect x="150" y="62" width="410" height="86" rx="43" fill="#eef6fb" stroke="#7aa6bf" stroke-width="2"/>` + tx(355, 170, tt('Sample tube, 1 dm · 0.10 g/mL D-glucose', 'Örnek tüpü, 1 dm · 0,10 g/mL D-glukoz'), 'cap');
    st.mol.forEach((m, i) => {
      const col = i % 12, row = Math.floor(i / 12);
      const x = 190 + col * 30 + (row % 2) * 12, y = 80 + row * 17;
      const color = m.flash > 0 ? '#c2410c' : m.a ? '#7c3aed' : '#0b7a6b';
      if (m.flash > 0) g += `<path d="M${x - 7},${y} l4,-5 h6 l4,5" fill="none" stroke="${color}" stroke-width="1.8"/>`;
      else g += `<polygon points="${[0, 1, 2, 3, 4, 5].map(k => (x + 7 * Math.cos(Math.PI / 3 * k)).toFixed(1) + ',' + (y + 5 * Math.sin(Math.PI / 3 * k)).toFixed(1)).join(' ')}" fill="${color}" opacity=".85"/><line x1="${x + 7}" y1="${y}" x2="${x + 7}" y2="${y + (m.a ? 7 : -7)}" stroke="${color}" stroke-width="1.6"/>`;
    });
    // analyzer dial
    const cx = 660, cy = 105, r = 42;
    g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#6b8f84" stroke-width="2"/>`;
    for (let d = 0; d <= 12; d += 2) { const a = (-90 + d * 6) * Math.PI / 180; g += ln(cx + (r - 7) * Math.cos(a), cy + (r - 7) * Math.sin(a), cx + r * Math.cos(a), cy + r * Math.sin(a), 'b thin'); }
    const a = (-90 + obs * 6) * Math.PI / 180;
    g += `<line x1="${cx}" y1="${cy}" x2="${(cx + (r - 6) * Math.cos(a)).toFixed(1)}" y2="${(cy + (r - 6) * Math.sin(a)).toFixed(1)}" stroke="#b42318" stroke-width="3" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="4" fill="#b42318"/>`;
    g += tx(cx, 162, tt('Analyzer', 'Analizör'), 'cap') + tx(cx, 182, fmt(obs, 2) + '°', '');
    return `<svg class="mol" viewBox="0 0 ${W} ${H}" role="img" aria-label="${tt('Polarimeter. Observed rotation', 'Polarimetre. Gözlenen çevirme')} ${fmt(obs, 2)}°">${g}</svg>`;
  }

  function graphSVG() {
    const W = 760, H = 280, L = 58, R = 20, T = 16, B = 44;
    const xs = t => L + (W - L - R) * t / TMAX, ys = v => T + (H - T - B) * (1 - v / 120);
    let g = '';
    for (let v = 0; v <= 120; v += 20) g += ln(L, ys(v), W - R, ys(v), 'b thin', 'opacity=".35"') + tx(L - 12, ys(v), String(v), 'cap', 'style="text-anchor:end"');
    for (let t = 0; t <= TMAX; t += 60) g += tx(xs(t), H - B + 16, String(t), 'cap');
    g += tx((L + W - R) / 2, H - 8, tt('Time (min)', 'Zaman (dk)'), 'cap') + `<text x="16" y="${(T + H - B) / 2}" class="cap" transform="rotate(-90 16 ${(T + H - B) / 2})">[α]D (°)</text>`;
    g += ln(L, ys(MUTA.rotEq), W - R, ys(MUTA.rotEq), 'b dash', 'stroke="#a45b24" style="stroke:#a45b24"') + tx(W - R - 4, ys(MUTA.rotEq) - 10, tt('equilibrium +52.7°', 'denge +52,7°'), 'cap', 'style="text-anchor:end"');
    const curve = (f0, upto) => { let d = ''; for (let t = 0; t <= upto + 0.01; t += 3) d += (d ? 'L' : 'M') + xs(t).toFixed(1) + ',' + ys(mutaState(f0, Math.min(t, upto)).rot).toFixed(1); return d; };
    if (st.both) g += `<path d="${curve(1 - fA0(), TMAX)}" fill="none" stroke="${st.start === 'alpha' ? '#0b7a6b' : '#7c3aed'}" stroke-width="2" stroke-dasharray="6 5" opacity=".6"/>`;
    g += `<path d="${curve(fA0(), st.t)}" fill="none" stroke="${st.start === 'alpha' ? '#7c3aed' : '#0b7a6b'}" stroke-width="3"/>`;
    const now = mutaState(fA0(), st.t);
    g += `<circle cx="${xs(st.t)}" cy="${ys(now.rot)}" r="5" fill="#172f2d"/>`;
    return `<svg class="mol" viewBox="0 0 ${W} ${H}" role="img" aria-label="${tt('Specific rotation against time', 'Zamana karşı özgül çevirme')}">${g}</svg>`;
  }

  function readout() {
    const s = mutaState(fA0(), st.t);
    return `<div class="metrics">
      <div class="metric">${tt('Time', 'Zaman')}<strong>${st.t.toFixed(0)} ${tt('min', 'dk')}</strong></div>
      <div class="metric">[α]D<strong>${fmt(s.rot)}°</strong></div>
      <div class="metric">${tt('Observed rotation', 'Gözlenen çevirme')}<strong>${fmt(s.rot * 0.1, 2)}°</strong></div></div>
      <p class="label">${tt('Composition of the solution', 'Çözeltinin bileşimi')}</p>
      <div class="bar"><span style="width:${(s.fA * 100).toFixed(1)}%;background:#7c3aed">${s.fA > 0.12 ? 'α ' + (s.fA * 100).toFixed(0) + '%' : ''}</span><span style="width:${(s.fB * 100).toFixed(1)}%;background:#0b7a6b">${s.fB > 0.12 ? 'β ' + (s.fB * 100).toFixed(0) + '%' : ''}</span></div>
      <p class="small">${tt('Open chain: below 0.02% at any moment, too little to show.', 'Açık zincir: her an %0,02’nin altında, gösterilemeyecek kadar az.')}</p>`;
  }

  function tick(now) {
    const dt = Math.min(0.1, (now - (st.last || now)) / 1000); st.last = now;
    const dtMin = dt * st.speed;
    st.t = Math.min(TMAX, st.t + dtMin);
    const pAB = 1 - Math.exp(-MUTA.kAB * dtMin), pBA = 1 - Math.exp(-MUTA.kBA * dtMin);
    for (const m of st.mol) {
      if (m.flash > 0) { m.flash -= dt; continue; }
      if (m.a ? Math.random() < pAB : Math.random() < pBA) { m.a = !m.a; m.flash = reduceMotion() ? 0 : 0.35; }
    }
    paint();
    if (st.t >= TMAX) { st.running = false; render(); return; }
    st.raf = requestAnimationFrame(tick);
  }
  function paint() {
    const R = root(); if (!R || !$('#mtTube', R)) return;
    $('#mtTube', R).innerHTML = tubeSVG(); $('#mtGraph', R).innerHTML = graphSVG(); $('#mtRead', R).innerHTML = readout();
  }
  function stop() { st.running = false; cancelAnimationFrame(st.raf); }

  function render() {
    root().innerHTML = `
    <div class="grid">
      <article class="card">
        <div class="card-head"><div><h2>${tt('Watch the rotation change', 'Çevirmenin değişimini izleyin')}</h2>
        <p class="small">${tt('Dissolve one pure anomer of D-glucose in water and follow its optical rotation. Each hexagon is a glucose molecule: purple α (anomeric OH down), green β (OH up); orange marks a ring that has just opened and closed again.', 'D-glukozun saf bir anomerini suda çözün ve optik çevirmesini izleyin. Her altıgen bir glukoz molekülüdür: mor α (anomerik OH aşağı), yeşil β (OH yukarı); turuncu, az önce açılıp yeniden kapanan bir halkayı gösterir.')}</p></div></div>
        <div class="toolbar">
          <div class="seg" role="group" aria-label="${tt('Dissolve', 'Çözülen')}"><button type="button" data-start="alpha" aria-pressed="${st.start === 'alpha'}">${tt('Dissolve α', 'α çöz')}</button><button type="button" data-start="beta" aria-pressed="${st.start === 'beta'}">${tt('Dissolve β', 'β çöz')}</button></div>
          <button type="button" class="primary" id="mtPlay">${st.running ? tt('Pause', 'Duraklat') : st.t > 0 && st.t < TMAX ? tt('Continue', 'Devam et') : tt('Start', 'Başlat')}</button>
          <button type="button" id="mtReset">${tt('Rewind', 'Başa sar')}</button>
          <div class="seg" role="group" aria-label="${tt('Speed', 'Hız')}">${[5, 15, 45].map(v => `<button type="button" data-speed="${v}" aria-pressed="${st.speed === v}">${v} ${tt('min/s', 'dk/sn')}</button>`).join('')}</div>
        </div>
        <div class="mol-wrap" id="mtTube"></div>
        <div class="mol-wrap" id="mtGraph" style="margin-top:10px"></div>
        <label class="small" style="display:inline-flex;gap:6px;align-items:center;margin-top:8px"><input type="checkbox" id="mtBoth" ${st.both ? 'checked' : ''}> ${tt('Also show the curve for the other anomer (dashed)', 'Diğer anomerin eğrisini de göster (kesikli)')}</label>
      </article>
      <aside class="card">
        <div id="mtRead"></div>
        <div class="note"><p>${tt('<b>Why does the rotation change?</b> The anomeric carbon is a hemiacetal. The ring opens to the aldehyde for a moment and can close again on either face, so α and β interconvert until about 36% α and 64% β remain. β is favoured because its anomeric OH is equatorial.', '<b>Çevirme neden değişiyor?</b> Anomerik karbon bir hemiasetaldir. Halka bir anlığına aldehite açılır ve iki yüzden de yeniden kapanabilir; böylece α ve β, yaklaşık %36 α ve %64 β kalana dek birbirine dönüşür. β tercih edilir, çünkü anomerik OH’si ekvatoryaldir.')}</p></div>
        <div class="prompt"><p><b>${tt('Measure the rate', 'Hızı ölçün')}</b></p><p>${tt('Run the experiment and find the time when [α]D has gone half-way from its starting value to +52.7°. That is the half-life t½. Then k = ln 2 / t½.', 'Deneyi çalıştırın ve [α]D değerinin başlangıçtan +52,7°’ye giden yolun yarısına geldiği zamanı bulun. Bu yarılanma süresidir (t½). Sonra k = ln 2 / t½.')}</p>
          <div class="toolbar tight"><label class="small">t½ (${tt('min', 'dk')}) <input type="number" id="mtHalf" min="1" max="300" step="1" style="width:90px" value="${st.answer}"></label><button type="button" id="mtCheck">${tt('Check', 'Kontrol et')}</button></div>
          <p class="status small" id="mtFeedback" role="status"></p></div>
        <details><summary>${tt('Model and sources', 'Model ve kaynaklar')}</summary>
          <p>${tt('Specific rotations: α-D-glucopyranose +112.2°, β +18.7°, equilibrium +52.7° (textbook values). The equilibrium fractions follow from these numbers: 36.4% α, 63.6% β; the open chain (below 0.02%) is ignored.', 'Özgül çevirmeler: α-D-glukopiranoz +112,2°, β +18,7°, denge +52,7° (ders kitabı değerleri). Denge oranları bu sayılardan çıkar: %36,4 α, %63,6 β; açık zincir (%0,02’nin altında) hesaba katılmaz.')}</p>
          <p>${tt('Rate: first-order approach to equilibrium with k = 1.30 × 10⁻² min⁻¹ (t½ ≈ 53 min), measured at 18 °C in water by cavity-enhanced polarimetry (arXiv:2401.05552). Acids, bases and higher temperature speed it up. Molecule switching in the tube is random; the curve and numbers come from the rate equation.', 'Hız: dengeye birinci dereceden yaklaşma, k = 1,30 × 10⁻² dk⁻¹ (t½ ≈ 53 dk); 18 °C’de suda kavite destekli polarimetriyle ölçülmüş (arXiv:2401.05552). Asit, baz ve yüksek sıcaklık hızlandırır. Tüpteki moleküllerin dönüşümü rastgeledir; eğri ve sayılar hız denkleminden gelir.')}</p></details>
      </aside>
    </div>`;
    const R = root();
    $$('[data-start]', R).forEach(b => b.onclick = () => { stop(); st.start = b.dataset.start; st.t = 0; resetMolecules(); render(); });
    $$('[data-speed]', R).forEach(b => b.onclick = () => { st.speed = +b.dataset.speed; $$('[data-speed]', R).forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $('#mtPlay').onclick = () => {
      if (st.running) { stop(); render(); return; }
      if (st.t >= TMAX) { st.t = 0; resetMolecules(); }
      st.running = true; st.last = 0; render(); st.raf = requestAnimationFrame(tick);
    };
    $('#mtReset').onclick = () => { stop(); st.t = 0; resetMolecules(); render(); };
    $('#mtBoth').onchange = e => { st.both = e.target.checked; paint(); };
    $('#mtCheck').onclick = () => {
      const v = parseFloat($('#mtHalf').value); st.answer = $('#mtHalf').value;
      const fb = $('#mtFeedback'), true_ = Math.LN2 / MUTA.kObs;
      if (!(v > 0)) { fb.innerHTML = tt('Enter a time in minutes.', 'Dakika olarak bir süre girin.'); return; }
      const k = Math.LN2 / v;
      fb.innerHTML = Math.abs(v - true_) <= 6
        ? `<span class="ok">${tt('Good reading.', 'İyi okuma.')}</span> k = ln 2 / ${v} = ${k.toFixed(4)} ${tt('min⁻¹', 'dk⁻¹')}. ${tt(`The model uses t½ = ${true_.toFixed(0)} min (k = 0.0130 min⁻¹). Both anomers relax with the same half-life.`, `Model t½ = ${true_.toFixed(0)} dk kullanıyor (k = 0,0130 dk⁻¹). İki anomer de aynı yarılanma süresiyle dengeye gelir.`)}`
        : `<span class="bad">${v < true_ ? tt('Too early.', 'Çok erken.') : tt('Too late.', 'Çok geç.')}</span> ${tt(`Half-way from ${st.start === 'alpha' ? '+112.2° to +52.7° is +82.5°' : '+18.7° to +52.7° is +35.7°'}. Find when the curve crosses that value.`, `${st.start === 'alpha' ? '+112,2° ile +52,7° arasının yarısı +82,5°' : '+18,7° ile +52,7° arasının yarısı +35,7°'}. Eğrinin bu değeri hangi zamanda kestiğini bulun.`)}`;
    };
    paint();
  }
  registerModule({ id: 'muta', render, onHide: () => { if (st.running) { stop(); render(); } } });
})();
