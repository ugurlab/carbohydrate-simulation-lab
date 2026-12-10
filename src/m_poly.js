// ---------- Module 5: Polysaccharides and the enzymes that digest them ----------
(() => {
  const POLY = {
    amylose: { en: 'Amylose', tr: 'Amiloz', info: ['Unbranched α1→4 glucose chain that coils into a helix (starch, 20–30%). Iodine fits inside the helix: blue-black colour.', 'Dallanmamış α1→4 glukoz zinciri; sarmal oluşturur (nişastanın %20–30’u). İyot sarmalın içine girer: mavi-siyah renk.'] },
    amylopectin: { en: 'Amylopectin', tr: 'Amilopektin', info: ['α1→4 chains with α1→6 branches about every 24–30 residues (starch, 70–80%).', 'Yaklaşık her 24–30 kalıntıda bir α1→6 dallanma taşıyan α1→4 zincirleri (nişastanın %70–80’i).'] },
    glycogen: { en: 'Glycogen', tr: 'Glikojen', info: ['Animal storage glucan: like amylopectin but branched about every 8–12 residues, so it has many non-reducing ends for fast release of glucose.', 'Hayvanlarda depo glukanı: amilopektine benzer ama yaklaşık her 8–12 kalıntıda bir dallanır; bu yüzden glukozu hızla salmak için çok sayıda indirgen olmayan ucu vardır.'] },
    cellulose: { en: 'Cellulose', tr: 'Selüloz', info: ['Unbranched β1→4 glucose chains. Each residue is flipped 180° relative to its neighbour, so chains are straight and pack into hydrogen-bonded microfibrils.', 'Dallanmamış β1→4 glukoz zincirleri. Her kalıntı komşusuna göre 180° dönüktür; zincirler düz kalır ve hidrojen bağlı mikrofibriller oluşturur.'] },
    chitin: { en: 'Chitin', tr: 'Kitin', info: ['β1→4 chains of N-acetylglucosamine (GlcNAc): insect and crustacean exoskeletons, fungal cell walls.', 'N-asetilglukozaminin (GlcNAc) β1→4 zincirleri: böcek ve kabuklu dış iskeletleri, mantar hücre duvarları.'] },
    xylan: { en: 'Arabinoxylan', tr: 'Arabinoksilan', info: ['β1→4 xylose backbone carrying arabinose side groups (α-L-Araf, here on O3): a major hemicellulose of cereal cell walls.', 'Arabinoz yan grupları (α-L-Araf, burada O3’te) taşıyan β1→4 ksiloz omurgası: tahıl hücre duvarlarının başlıca hemiselülozu.'] }
  };
  const ENZ = {
    alphaAmylase: { en: 'α-Amylase', tr: 'α-Amilaz', mode: ['endo, α1→4', 'endo, α1→4'], note: ['Cuts inside chains at random; cannot cut α1→6 or close to branches.', 'Zincirlerin içinden rastgele keser; α1→6 bağlarını ve dallara yakın bağları kesemez.'] },
    betaAmylase: { en: 'β-Amylase', tr: 'β-Amilaz', mode: ['exo, maltose units', 'ekzo, maltoz birimleri'], note: ['Removes maltose from non-reducing ends and stops before branch points (β-limit dextrin).', 'İndirgen olmayan uçlardan maltoz koparır ve dallanma noktalarından önce durur (β-limit dekstrin).'] },
    glucoamylase: { en: 'Glucoamylase', tr: 'Glukoamilaz', mode: ['exo, glucose units', 'ekzo, glukoz birimleri'], note: ['Removes glucose from non-reducing ends; also cuts α1→6, more slowly.', 'İndirgen olmayan uçlardan glukoz koparır; α1→6 bağlarını da daha yavaş keser.'] },
    phosphorylase: { en: 'Glycogen phosphorylase', tr: 'Glikojen fosforilaz', mode: ['exo, phosphorolysis', 'ekzo, fosforoliz'], note: ['Uses phosphate, not water, to release glucose 1-phosphate from non-reducing ends; stops 4 residues before a branch.', 'Su yerine fosfat kullanarak indirgen olmayan uçlardan glukoz 1-fosfat salar; dallanmadan 4 kalıntı önce durur.'] },
    debranch: { en: 'Isoamylase (debranching)', tr: 'İzoamilaz (dal kırıcı)', mode: ['α1→6 only', 'yalnız α1→6'], note: ['Hydrolyses α1→6 branch points.', 'α1→6 dallanma noktalarını hidrolizler.'] },
    cellulase: { en: 'Endoglucanase (cellulase)', tr: 'Endoglukanaz (selülaz)', mode: ['endo, β1→4 Glc', 'endo, β1→4 Glc'], note: ['Cuts β1→4 bonds between glucose residues inside chains.', 'Zincir içindeki glukozlar arası β1→4 bağlarını keser.'] },
    betaGlucosidase: { en: 'β-Glucosidase', tr: 'β-Glukozidaz', mode: ['exo, short β-glucans', 'ekzo, kısa β-glukanlar'], note: ['Splits cellobiose and short cello-oligosaccharides into glucose.', 'Selobiyoz ve kısa selo-oligosakkaritleri glukoza parçalar.'] },
    chitinase: { en: 'Chitinase', tr: 'Kitinaz', mode: ['endo, β1→4 GlcNAc', 'endo, β1→4 GlcNAc'], note: ['Cuts β1→4 bonds between GlcNAc residues.', 'GlcNAc kalıntıları arasındaki β1→4 bağlarını keser.'] },
    xylanase: { en: 'Endo-xylanase', tr: 'Endo-ksilanaz', mode: ['endo, β1→4 Xyl', 'endo, β1→4 Xyl'], note: ['Cuts the xylan backbone where neither xylose carries a side group.', 'Ksilan omurgasını, iki ksilozun da yan grup taşımadığı yerden keser.'] },
    betaXylosidase: { en: 'β-Xylosidase', tr: 'β-Ksilozidaz', mode: ['exo, short xylo-oligos', 'ekzo, kısa ksilo-oligolar'], note: ['Releases xylose from the non-reducing end of short xylo-oligosaccharides.', 'Kısa ksilo-oligosakkaritlerin indirgen olmayan ucundan ksiloz salar.'] },
    arabinofuranosidase: { en: 'α-L-Arabinofuranosidase', tr: 'α-L-Arabinofuranozidaz', mode: ['side groups', 'yan gruplar'], note: ['Removes arabinose side groups, opening the backbone to xylanase.', 'Arabinoz yan gruplarını uzaklaştırır; omurgayı ksilanaza açar.'] }
  };
  const SYM = {
    Glc: (x, y, c) => `<circle cx="${x}" cy="${y}" r="9" fill="${c || '#2f6fb0'}" stroke="#1d3f66" stroke-width="1.2"/>`,
    GlcNAc: (x, y, c) => `<rect x="${x - 8.5}" y="${y - 8.5}" width="17" height="17" fill="${c || '#2f6fb0'}" stroke="#1d3f66" stroke-width="1.2"/>`,
    Xyl: (x, y, c) => star(x, y, c || '#e0862b', '#8a4b10'),
    Ara: (x, y, c) => star(x, y, c || '#2f9e57', '#1d6337')
  };
  function star(x, y, fill, stroke) {
    const p = []; for (let k = 0; k < 10; k++) { const r = k % 2 ? 4.4 : 10.5, a = -Math.PI / 2 + k * Math.PI / 5; p.push((x + r * Math.cos(a)).toFixed(1) + ',' + (y + r * Math.sin(a)).toFixed(1)); }
    return `<polygon points="${p.join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`;
  }

  // Build polymer: residues with parent (towards the reducing end) and link type.
  function build(kind) {
    const R = [];
    const add = (sugar, link, parent, row, col) => { R.push({ id: R.length, sugar, link, parent, row, col, cut: false }); return R.length - 1; };
    let rows = 0;
    // chain grows leftwards (towards non-reducing end) from a start residue
    function chain(len, sugar, link, startParent, startLink, col, branches) {
      const row = rows++;
      let prev = add(sugar, startLink, startParent, row, col);
      const ids = [prev];
      for (let i = 1; i < len; i++) { prev = add(sugar, link, prev, row, col - i); ids.push(prev); }
      return ids;
    }
    const W = 22;
    if (kind === 'amylose') chain(W, 'Glc', 'a14', null, null, W - 1);
    if (kind === 'cellulose') chain(W, 'Glc', 'b14', null, null, W - 1);
    if (kind === 'chitin') chain(W, 'GlcNAc', 'b14', null, null, W - 1);
    if (kind === 'xylan') {
      const ids = chain(W, 'Xyl', 'b14', null, null, W - 1);
      rows = 1;
      for (const i of [3, 6, 7, 12, 16]) add('Ara', 'ara13', ids[i], 1, R[ids[i]].col);
    }
    if (kind === 'amylopectin' || kind === 'glycogen') {
      const gly = kind === 'glycogen';
      const spec = gly
        ? { main: 16, every: 4, len: [7, 6], depth: 3 }
        : { main: 22, every: 9, len: [12, 10], depth: 2 };
      const grow = (len, parent, col, depth) => {
        const ids = chain(len, 'Glc', 'a14', parent, parent === null ? null : 'a16', col);
        if (depth >= spec.depth) return;
        for (let i = 2; i < ids.length - 2; i += spec.every) {
          const L = spec.len[depth % 2];
          grow(Math.min(L, R[ids[i]].col + 1), ids[i], R[ids[i]].col, depth + 1);
        }
      };
      grow(spec.main, null, W - 1, 0);
    }
    return R;
  }

  const st = { kind: 'amylopectin', R: build('amylopectin'), log: [], busy: false, msg: '', added: [] };
  const root = () => $('#poly');
  const children = id => st.R.filter(r => r.parent === id && !r.cut);
  const kids = () => { const m = new Map(); for (const r of st.R) if (r.parent !== null && !r.cut) { if (!m.has(r.parent)) m.set(r.parent, []); m.get(r.parent).push(r.id); } return m; };
  function fragmentRoot(id) { let r = st.R[id]; while (r.parent !== null && !r.cut) r = st.R[r.parent]; return r.id; }
  function fragments() {
    const groups = new Map();
    for (const r of st.R) { const k = fragmentRoot(r.id); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(r); }
    return [...groups.values()];
  }
  function fragSize(id) { const root = fragmentRoot(id); return st.R.filter(r => fragmentRoot(r.id) === root).length; }

  // Candidate bonds (residue ids whose bond to parent can be cut) for an enzyme.
  function candidates(enz) {
    const K = kids(), live = st.R.filter(r => r.parent !== null && !r.cut);
    const nk = id => (K.get(id) || []).length;
    const isBranch = id => (K.get(id) || []).some(c => st.R[c].link === 'a16');
    const leaf = id => nk(id) === 0;
    const P = r => st.R[r.parent];
    switch (enz) {
      case 'alphaAmylase': return live.filter(r => r.link === 'a14' && !leaf(r.id) && P(r).parent !== null && !P(r).cut && !isBranch(r.id) && !isBranch(r.parent) && r.sugar === 'Glc' && !(K.get(r.id) || []).some(c => isBranch(c)));
      case 'betaAmylase': return live.filter(r => {
        if (r.link !== 'a14' || nk(r.id) !== 1) return false;
        const l = st.R[K.get(r.id)[0]];
        if (l.link !== 'a14' || !leaf(l.id)) return false;
        const q = P(r); return nk(q.id) === 1 && !isBranch(q.id);
      });
      case 'glucoamylase': return live.filter(r => r.sugar === 'Glc' && leaf(r.id) && (r.link === 'a14' || (r.link === 'a16' && Math.random() < 0.35)));
      case 'phosphorylase': return live.filter(r => {
        if (r.link !== 'a14' || !leaf(r.id)) return false;
        let cur = r, count = 1;
        while (true) {
          if (cur.parent === null || cur.cut) return count >= 2; // free chain: stop at the last residue
          if (cur.link === 'a16') return count > 4;           // reached the branch point this chain hangs from
          const p = P(cur);
          if (nk(p.id) > 1) return count > 4;                 // a branch leaves from the next residue
          cur = p; count++;
        }
      });
      case 'debranch': return live.filter(r => r.link === 'a16');
      case 'cellulase': return live.filter(r => r.link === 'b14' && r.sugar === 'Glc' && !leaf(r.id) && P(r).parent !== null);
      case 'betaGlucosidase': return live.filter(r => r.link === 'b14' && r.sugar === 'Glc' && leaf(r.id) && fragSize(r.id) <= 6);
      case 'chitinase': return live.filter(r => r.link === 'b14' && r.sugar === 'GlcNAc' && !leaf(r.id) && P(r).parent !== null);
      case 'xylanase': return live.filter(r => r.link === 'b14' && r.sugar === 'Xyl' && !(K.get(r.id) || []).some(c => st.R[c].sugar === 'Ara') && !(K.get(r.parent) || []).some(c => st.R[c].sugar === 'Ara') && nk(r.id) > 0 && P(r).parent !== null);
      case 'betaXylosidase': return live.filter(r => r.link === 'b14' && r.sugar === 'Xyl' && leaf(r.id) && fragSize(r.id) <= 6);
      case 'arabinofuranosidase': return live.filter(r => r.link === 'ara13');
    }
    return [];
  }
  function cutOne(enz) {
    let c = candidates(enz);
    if (!c.length) return false;
    const r = pick(c);
    if (enz === 'betaAmylase') { r.cut = true; }
    else if (enz === 'phosphorylase') { r.cut = true; r.g1p = true; }
    else r.cut = true;
    return true;
  }

  function productName(frag) {
    const n = frag.length, sug = new Set(frag.map(r => r.sugar));
    const has16 = frag.some(r => r.link === 'a16' && !r.cut);
    const root = frag.find(r => r.parent === null || r.cut);
    if (n === 1) {
      const s = frag[0].sugar;
      if (frag[0].g1p) return tt('Glucose 1-phosphate', 'Glukoz 1-fosfat');
      return { Glc: tt('Glucose', 'Glukoz'), GlcNAc: 'GlcNAc', Xyl: tt('Xylose', 'Ksiloz'), Ara: tt('Arabinose', 'Arabinoz') }[s];
    }
    if (sug.size === 1 && n <= 3 && !has16) {
      const s = [...sug][0], beta = frag.some(r => r.link === 'b14');
      if (s === 'Glc') return beta ? [, , tt('Cellobiose', 'Selobiyoz'), tt('Cellotriose', 'Selotrioz')][n] : [, , tt('Maltose', 'Maltoz'), tt('Maltotriose', 'Maltotrioz')][n];
      if (s === 'Xyl') return [, , tt('Xylobiose', 'Ksilobiyoz'), tt('Xylotriose', 'Ksilotrioz')][n];
      if (s === 'GlcNAc') return [, , tt('Chitobiose', 'Kitobiyoz'), tt('Chitotriose', 'Kitotrioz')][n];
    }
    if (n === 2 && frag.some(r => r.link === 'a16' && !r.cut)) return tt('Isomaltose', 'İzomaltoz');
    if (has16) return tt('Branched dextrin', 'Dallı dekstrin');
    return null; // long chain
  }

  function tally() {
    const fr = fragments(), out = new Map();
    let longest = 0;
    for (const f of fr) {
      const name = productName(f);
      if (!name || f.length > 3) { longest = Math.max(longest, f.length); if (f.length > 3) { const k = (f.some(r => r.link === 'a16' && !r.cut) ? tt('Branched chains', 'Dallı zincirler') : tt('Chains of 4+ residues', '4+ kalıntılı zincirler')); out.set(k, (out.get(k) || 0) + 1); continue; } }
      out.set(name, (out.get(name) || 0) + 1);
    }
    const reducing = fr.filter(f => !(f.length === 1 && f[0].g1p)).length;
    return { out, reducing, frags: fr.length };
  }

  function svg() {
    const R = st.R, cw = 34, rh = 40, maxRow = Math.max(...R.map(r => r.row)), minCol = Math.min(...R.map(r => r.col));
    const W = (22 - minCol) * cw + 90, H = (maxRow + 1) * rh + 50;
    const X = r => 30 + (r.col - minCol) * cw, Y = r => 30 + r.row * rh;
    const released = new Set();
    for (const f of fragments()) if (f.length <= 3 && productName(f)) f.forEach(r => released.add(r.id));
    let bonds = '', syms = '';
    for (const r of R) {
      if (r.parent === null) continue;
      const p = R[r.parent];
      const x1 = X(r), y1 = Y(r), x2 = X(p), y2 = Y(p);
      if (r.cut) { const mx = r.link === 'a16' || r.link === 'ara13' ? x1 : (x1 + x2) / 2, my = r.link === 'a16' || r.link === 'ara13' ? (y1 + y2) / 2 : y1; bonds += `<text x="${mx}" y="${my}" class="cap" style="fill:#c2410c;font-size:13px">✂</text>`; continue; }
      const col = r.link === 'a16' ? '#a45b24' : r.link === 'b14' ? '#0b7a6b' : r.link === 'ara13' ? '#2f9e57' : '#51666a';
      const op = released.has(r.id) ? 0.25 : 1;
      if (y1 === y2) bonds += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2.4" opacity="${op}"/>`;
      else bonds += `<path d="M${x1},${y1} L${x2},${y1} L${x2},${y2}" fill="none" stroke="${col}" stroke-width="2.4" ${r.link === 'a16' ? 'stroke-dasharray="4 3"' : ''} opacity="${op}"/>`;
    }
    for (const r of R) syms += `<g opacity="${released.has(r.id) ? 0.25 : 1}">${SYM[r.sugar](X(r), Y(r), r.g1p ? '#c2410c' : null)}</g>`;
    const roots = fragments().filter(f => !released.has(f[0].id)).map(f => f.find(r => r.parent === null || r.cut));
    for (const r of roots) syms += `<text x="${X(r) + 16}" y="${Y(r) - 12}" class="cap" style="font-size:10px;fill:#a45b24">R</text>`;
    return `<svg class="mol" viewBox="0 0 ${W} ${H}" role="img" aria-label="${tt('Polysaccharide model', 'Polisakkarit modeli')}">${bonds}${syms}</svg>`;
  }

  function enzymesFor() { return Object.keys(ENZ); }
  function run(enz, all) {
    if (st.busy) return;
    const steps = all ? 400 : 6;
    if (!candidates(enz).length) {
      st.msg = `<span class="bad">${tt('No cut.', 'Kesim yok.')}</span> ${ENZ[enz][LANG]} ${tt('finds no bond it can attack here. ', 'burada saldırabileceği bir bağ bulamıyor. ')}${ENZ[enz].note[LANG === 'tr' ? 1 : 0]}`;
      render(); return;
    }
    st.busy = true; let n = 0;
    const step = () => {
      const did = cutOne(enz);
      if (did) n++;
      paint();
      if (did && n < steps) setTimeout(step, reduceMotion() ? 0 : all ? 40 : 160);
      else {
        st.busy = false; st.added.push(enz);
        st.msg = `<span class="ok">${ENZ[enz][LANG]}:</span> ${n} ${tt('bonds cut.', 'bağ kesildi.')} ${ENZ[enz].note[LANG === 'tr' ? 1 : 0]}`;
        render();
      }
    };
    step();
  }
  function paint() {
    const R = root(); if (!$('#plDraw', R)) return;
    $('#plDraw', R).innerHTML = svg();
    const t = tally();
    $('#plTally', R).innerHTML = `<div class="metrics"><div class="metric">${tt('Reducing ends', 'İndirgen uçlar')}<strong>${t.reducing}</strong></div><div class="metric">${tt('Molecules', 'Molekül')}<strong>${t.frags}</strong></div><div class="metric">${tt('Bonds cut', 'Kesilen bağ')}<strong>${st.R.filter(r => r.cut).length}</strong></div></div>
      <p class="label">${tt('Products', 'Ürünler')}</p><div class="prod">${[...t.out].map(([k, v]) => `<div><b>${v}</b>${k}</div>`).join('')}</div>`;
  }
  function render() {
    const p = POLY[st.kind];
    root().innerHTML = `
    <div class="grid">
      <article class="card full">
        <div class="card-head"><div><h2>${tt('Digest a polysaccharide', 'Bir polisakkariti sindirin')}</h2>
        <p class="small">${tt('Pick a polymer, then add enzymes one after another. Each enzyme cuts only the bonds it recognizes. Non-reducing ends are on the left; R marks each reducing end. Faded residues have been released as small sugars.', 'Bir polimer seçin, sonra enzimleri sırayla ekleyin. Her enzim yalnızca tanıdığı bağları keser. İndirgen olmayan uçlar soldadır; R her indirgen ucu gösterir. Soluk kalıntılar küçük şekerler olarak serbest kalmıştır.')}</p></div></div>
        <div class="toolbar tight" role="group" aria-label="${tt('Polymer', 'Polimer')}">${Object.keys(POLY).map(k => `<button type="button" data-kind="${k}" aria-pressed="${st.kind === k}">${POLY[k][LANG]}</button>`).join('')}<button type="button" id="plReset">${tt('Fresh molecule', 'Yeni molekül')}</button></div>
        <p class="small">${p.info[LANG === 'tr' ? 1 : 0]}</p>
        <div class="mol-wrap" id="plDraw" style="overflow-x:auto"></div>
        <div class="legend">
          <span><svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="#2f6fb0"/></svg> Glc</span>
          <span><svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="2" width="16" height="16" fill="#2f6fb0"/></svg> GlcNAc</span>
          <span><svg width="16" height="16" viewBox="0 0 22 22" aria-hidden="true">${star(11, 11, '#e0862b', '#8a4b10')}</svg> Xyl</span>
          <span><svg width="16" height="16" viewBox="0 0 22 22" aria-hidden="true">${star(11, 11, '#2f9e57', '#1d6337')}</svg> Ara</span>
          <span><i style="background:#51666a;height:3px"></i>α1→4</span><span><i style="background:#a45b24;height:3px"></i>α1→6</span><span><i style="background:#0b7a6b;height:3px"></i>β1→4</span>
          <span>${tt('Symbols follow the SNFG convention.', 'Simgeler SNFG kuralına uyar.')}</span></div>
      </article>
      <article class="card">
        <h3>${tt('Add an enzyme', 'Enzim ekleyin')}</h3>
        <div class="rack" style="margin-top:10px">${enzymesFor().map(e => `<button type="button" class="reagent" data-enz="${e}" ${st.busy ? 'disabled' : ''}>${ENZ[e][LANG]}<span>${ENZ[e].mode[LANG === 'tr' ? 1 : 0]}</span></button>`).join('')}</div>
        <label class="small" style="display:inline-flex;gap:6px;align-items:center;margin-top:10px"><input type="checkbox" id="plAll" ${st.all ? 'checked' : ''}> ${tt('Run each enzyme to completion', 'Her enzimi sonuna kadar çalıştır')}</label>
        <p class="status" role="status">${st.msg}</p>
      </article>
      <aside class="card"><div id="plTally"></div>
        <div class="prompt"><p><b>${tt('Try it', 'Deneyin')}</b></p><p>${tt('Glycogen + phosphorylase to completion, then debranching enzyme, then phosphorylase again. Why does phosphorylase stop? · Cellulose + α-amylase: why nothing? · Arabinoxylan + xylanase, then add arabinofuranosidase first and compare. · Watch the reducing ends: the DNS assay measures exactly this number.', 'Glikojen + fosforilaz sonuna kadar, sonra dal kırıcı enzim, sonra yine fosforilaz. Fosforilaz neden duruyor? · Selüloz + α-amilaz: neden hiçbir şey olmuyor? · Arabinoksilan + ksilanaz; sonra önce arabinofuranozidaz ekleyip karşılaştırın. · İndirgen uçları izleyin: DNS yöntemi tam olarak bu sayıyı ölçer.')}</p></div>
        <details><summary>${tt('Model', 'Model')}</summary><p>${tt('A scaled-down model (about 20–60 residues). Branch spacing is shortened but keeps the real order: glycogen branches more often than amylopectin. Enzyme rules are simplified versions of their known specificities.', 'Küçültülmüş bir model (yaklaşık 20–60 kalıntı). Dallar arası mesafe kısaltılmıştır ama gerçek sıra korunur: glikojen amilopektinden daha sık dallanır. Enzim kuralları bilinen özgüllüklerin sadeleştirilmiş hâlidir.')}</p></details>
      </aside>
    </div>`;
    const R = root();
    $$('[data-kind]', R).forEach(b => b.onclick = () => { if (st.busy) return; st.kind = b.dataset.kind; st.R = build(st.kind); st.msg = ''; render(); });
    $('#plReset').onclick = () => { if (st.busy) return; st.R = build(st.kind); st.msg = ''; render(); };
    $('#plAll').onchange = e => { st.all = e.target.checked; };
    $$('[data-enz]', R).forEach(b => b.onclick = () => run(b.dataset.enz, st.all));
    paint();
  }
  registerModule({ id: 'poly', render });
})();
