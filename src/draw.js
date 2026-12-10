// ---------- SVG drawing: Fischer, tipped chain, Haworth (open and closed), chair ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const ln = (x1, y1, x2, y2, cls = 'b', extra = '') => `<line class="${cls}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" ${extra}/>`;
const tx = (x, y, s, cls = '', extra = '') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" class="${cls}" ${extra}>${esc(s)}</text>`;
const groupCls = g => /^O|OH$|^HO|COOH|O–|OP|OCH|=O/.test(g) && g !== 'H' ? 'g o' : /N/.test(g) ? 'g n' : g === 'H' ? 'g h' : 'g';

// Rows for a sugar's Fischer projection: [{num, center} | {num, left, right}]
function sugarRows(s) {
  const rows = [];
  const first = s.type === 'aldose' ? 2 : 3;
  for (let c = 1; c <= s.n; c++) {
    if (c === 1) rows.push({ num: 1, center: s.type === 'aldose' ? 'CHO' : 'CH₂OH', bonds: s.type === 'aldose' ? { dO: 1, H: 1 } : { O: 1, H: 2 } });
    else if (c === 2 && s.type === 'ketose') rows.push({ num: 2, center: 'C=O', bonds: { dO: 1 } });
    else if (c === s.n) rows.push({ num: c, center: 'CH₂OH', bonds: { O: 1, H: 2 } });
    else {
      const right = s.cfg[c - first] === 'R';
      rows.push({ num: c, left: right ? 'H' : 'OH', right: right ? 'OH' : 'H', stereo: true, bonds: { O: 1, H: 1 } });
    }
  }
  return rows;
}

// Fischer projection. opts: {clickable, hl:Set, changed:Set, w, compact}
function fischerSVG(rows, opts = {}) {
  const W = opts.w || 300, cx = W / 2, rowH = opts.rowH || 44, top = 30;
  const H = top * 2 + rowH * (rows.length - 1);
  let back = '', bonds = '', labels = '';
  rows.forEach((r, i) => {
    const y = top + i * rowH;
    if (opts.hl && opts.hl.has(r.num)) back += `<rect class="hl" x="${cx - 112}" y="${y - rowH / 2 + 3}" width="224" height="${rowH - 6}" rx="8"/>`;
    if (opts.changed && opts.changed.has(r.num)) back += `<rect class="chg" x="${cx - 112}" y="${y - rowH / 2 + 3}" width="224" height="${rowH - 6}" rx="8"/>`;
    if (i < rows.length - 1) {
      const y2 = y + rowH, t1 = rows[i].center ? 12 : 0, t2 = rows[i + 1].center ? 12 : 0;
      bonds += ln(cx, y + t1, cx, y2 - t2);
    }
    if (r.center) {
      labels += tx(cx, y, r.center, 'g' + (/O/.test(r.center) && !/CH₂OH/.test(r.center) ? ' o' : ''));
    } else {
      bonds += ln(cx - 50, y, cx + 50, y);
      const lw = r.left.length > 3 ? 14 : 0, rw = r.right.length > 3 ? 14 : 0;
      labels += tx(cx - 66 - lw * 1.4, y, r.left, groupCls(r.left)) + tx(cx + 66 + rw * 1.4, y, r.right, groupCls(r.right));
    }
    if (!opts.noNums) labels += tx(W - 18, y, 'C' + r.num, 'num');
    if (opts.clickable && r.stereo) labels += `<rect class="hit" data-c="${r.num}" x="${cx - 112}" y="${y - rowH / 2 + 2}" width="224" height="${rowH - 4}" rx="8" tabindex="0" role="button" aria-label="C${r.num}"/>`;
  });
  return { svg: back + bonds + labels, w: W, h: H };
}
function svgWrap(inner, w, h, label, cls = '') {
  return `<svg class="mol ${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${inner}</svg>`;
}

// Mini Fischer for the family tree: only the stereocentre ticks.
function miniFischer(s, x, y, active) {
  const h = 9, n = s.n;
  let out = `<g class="mini${active ? ' on' : ''}">`;
  out += ln(x, y, x, y + h * (n - 1), 'mb');
  const first = s.type === 'aldose' ? 2 : 3;
  for (let i = 0; i < s.cfg.length; i++) {
    const yy = y + (i + first - 1) * h, r = s.cfg[i] === 'R';
    out += ln(x, yy, x + (r ? 9 : -9), yy, 'mb');
  }
  if (s.type === 'aldose') out += `<circle cx="${x}" cy="${y}" r="2.6" class="mdot"/>`;
  else out += ln(x, y + h, x + 7, y + h - 4, 'mb o');
  return out + '</g>';
}

// Tipped chain: the Fischer chain laid on its right side (C1 at right). Right-hand groups point down.
function tippedSVG(s, opts = {}) {
  const rows = sugarRows(s), W = 330, H = 200, y0 = 100, step = 252 / (rows.length - 1);
  let b = '', l = '';
  const xs = rows.map((_, i) => W - 40 - i * step);
  for (let i = 0; i < rows.length - 1; i++) b += ln(xs[i] - (i === 0 ? 20 : 0), y0, xs[i + 1] + (i + 1 === rows.length - 1 ? 26 : 0), y0);
  rows.forEach((r, i) => {
    const x = xs[i];
    if (opts.hl && opts.hl.has(r.num)) b = `<rect class="hl" x="${x - 20}" y="30" width="40" height="140" rx="8"/>` + b;
    if (r.center) l += tx(x + (i === 0 ? 4 : -6), y0, r.center, 'g' + (r.num === 1 && s.type === 'aldose' ? ' o' : ''));
    else {
      b += ln(x, y0 - 34, x, y0 + 34);
      l += tx(x, y0 - 48, r.left, groupCls(r.left)) + tx(x, y0 + 48, r.right, groupCls(r.right));
    }
    l += tx(x, 186, 'C' + r.num, 'num');
  });
  return svgWrap(b + l, W, H, opts.label || '', opts.cls);
}

// ---- Haworth ----
const HAW = {
  pyranose: [[192, 84], [240, 128], [196, 176], [104, 176], [60, 128], [108, 84]],
  furanose: [[150, 86], [228, 124], [196, 178], [104, 178], [72, 124]]
};
// Returns {svg, anchors}. opts: {dx, dy, rot180, hide:Set('C1up'), relabel:{C6up:'CH₂'}, hl:Set(nums), newBond, open, nums}
function haworth(atoms, ring, opts = {}) {
  const base = HAW[ring], dx = opts.dx || 0, dy = opts.dy || 0;
  const ySum = ring === 'pyranose' ? 260 : 264, W = 300;
  const P = base.map(([x, y]) => opts.rot180 ? [W - x + dx, ySum - y + dy] : [x + dx, y + dy]);
  const midY = (Math.min(...P.map(p => p[1])) + Math.max(...P.map(p => p[1]))) / 2;
  const L = 30;
  let bonds = '', labels = '', back = '';
  const anchors = {};
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length];
    const front = (a[1] + b[1]) / 2 > midY + 4;
    const isOC1 = (i === 0 && false) || (i === 0); // bond O(pos0) – anomeric C(pos1)
    if (opts.open && i === 0) continue;
    const cls = front ? 'b front' : 'b';
    if (isOC1 && opts.newBond) bonds += ln(a[0], a[1], b[0], b[1], 'b new');
    else bonds += ln(a[0], a[1], b[0], b[1], cls);
  }
  atoms.forEach((at, i) => {
    const [x, y] = P[i];
    if (at.ring) {
      labels += `<circle cx="${x}" cy="${y}" r="11" class="bg"/>` + tx(x, y, opts.open ? 'OH' : 'O', 'g o ring-o');
      anchors.O = { x, y };
      return;
    }
    if (opts.hl && opts.hl.has(at.num)) back += `<circle cx="${x}" cy="${y}" r="15" class="hl"/>`;
    for (const side of ['up', 'down']) {
      const g = at[side]; if (!g) continue;
      const key = 'C' + at.num + side, dir = side === 'up' ? -1 : 1;
      if (opts.open && at.anomeric && side === (opts.carbonylSide || 'down')) {
        // carbonyl O drawn as a double bond leaving the anomeric carbon sideways
        const ox = x + (opts.rot180 ? -34 : 34), oy = y + 16;
        bonds += ln(x, y, ox - 6, oy - 3) + ln(x + 3, y - 6, ox - 3, oy - 9, 'b');
        labels += tx(ox + 3, oy, 'O', 'g o');
        anchors.carbonylO = { x: ox, y: oy };
        continue;
      }
      const tip = i === 1 || i === 4;
      const isBack = !tip && y < midY, isFront = !tip && y > midY;
      const interior = (isBack && dir === 1) || (isFront && dir === -1);
      const outward = tip ? (x > (P[1][0] + P[4][0]) / 2 ? 1 : -1) * (ring === 'furanose' ? 1.6 : 1) : 0;
      const label = (opts.relabel && opts.relabel[key]) || g;
      const isH = label === 'H';
      const len = interior ? 17 : isH ? 22 : L;
      const ex = x + outward * len * 0.42, ey = y + dir * len;
      anchors[key] = { x: ex, y: ey, dir };
      if (opts.hide && opts.hide.has(key)) { bonds += ln(x, y, ex, ey); continue; }
      bonds += ln(x, y, ex, ey, isH ? 'b thin' : 'b');
      const cls = groupCls(label) + (opts.hlGroup && opts.hlGroup.has(key) ? ' hlg' : '') + (interior ? ' small' : '');
      const lx = ex + outward * (label.length > 2 ? 16 : 6);
      labels += tx(lx, ey + dir * (interior ? 9 : 12), label, cls);
    }
    if (opts.nums) {
      const cxr = P.reduce((a, p) => a + p[0], 0) / P.length, cyr = P.reduce((a, p) => a + p[1], 0) / P.length;
      const k = 0.24;
      labels += tx(x + (cxr - x) * k, y + (cyr - y) * k, String(at.num), 'cnum');
    }
  });
  return { svg: back + bonds + labels, anchors, P };
}

// ---- Chair ----
function chairSVG(assigned, opts = {}) {
  const W = 400, H = 290, S = 88, cx = 200, cy = 150;
  const e = 20 * Math.PI / 180, psi = -16 * Math.PI / 180;
  const proj = p => {
    const x = p[0] * Math.cos(psi) - p[1] * Math.sin(psi), y = p[0] * Math.sin(psi) + p[1] * Math.cos(psi);
    return [cx + S * x, cy - S * (p[2] * Math.cos(e) + y * Math.sin(e)), y];
  };
  let bonds = '', labels = '', back = '';
  const P = assigned.map(a => proj(a.pos));
  for (let i = 0; i < 6; i++) {
    const a = P[i], b = P[(i + 1) % 6];
    const front = (a[2] + b[2]) / 2 < -0.3;
    bonds += ln(a[0], a[1], b[0], b[1], front ? 'b front' : 'b');
  }
  assigned.forEach((at, i) => {
    const [x, y] = P[i];
    if (at.ring) { labels += `<circle cx="${x}" cy="${y}" r="11" class="bg"/>` + tx(x, y, 'O', 'g o ring-o'); return; }
    if (opts.hl && opts.hl.has(at.num)) back += `<circle cx="${x}" cy="${y}" r="14" class="hl"/>`;
    for (const kind of ['axial', 'equatorial']) {
      const side = kind === 'axial' ? at.axialSide : at.eqSide;
      const g = at[side];
      const len = g === 'H' ? (kind === 'axial' ? 0.3 : 0.36) : 0.62;
      const tip = proj(v3.add(at.pos, v3.mul(at[kind], len)));
      const lab = proj(v3.add(at.pos, v3.mul(at[kind], len + (g.length > 3 ? 0.42 : 0.2))));
      const cls = kind === 'axial' && g !== 'H' && opts.markAxial ? 'b ax' : g === 'H' ? 'b thin' : 'b';
      bonds += ln(x, y, tip[0], tip[1], cls);
      labels += tx(lab[0], lab[1], g, groupCls(g) + (kind === 'axial' && g !== 'H' && opts.markAxial ? ' axl' : ''));
    }
    if (opts.nums) labels += tx(x + 4, y + 15, String(at.num), 'cnum');
  });
  return svgWrap(back + bonds + labels, W, H, opts.label || '', 'chair');
}
