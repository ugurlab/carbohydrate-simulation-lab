// ---------- Chemistry core: sugars, names, relationships, ring substituents, chair geometry ----------
// Configurations list the OH side (R = right, L = left) of each stereocentre in the Fischer projection,
// top to bottom: C2..C(n-1) for aldoses, C3..C(n-1) for ketoses. The last letter fixes D (R) or L (L).
const SUGARS = {
  aldose: [
    ['glyceraldehyde', 3, 'R'],
    ['erythrose', 4, 'RR'], ['threose', 4, 'LR'],
    ['ribose', 5, 'RRR'], ['arabinose', 5, 'LRR'], ['xylose', 5, 'RLR'], ['lyxose', 5, 'LLR'],
    ['allose', 6, 'RRRR'], ['altrose', 6, 'LRRR'], ['glucose', 6, 'RLRR'], ['mannose', 6, 'LLRR'],
    ['gulose', 6, 'RRLR'], ['idose', 6, 'LRLR'], ['galactose', 6, 'RLLR'], ['talose', 6, 'LLLR']
  ],
  ketose: [
    ['dihydroxyacetone', 3, ''],
    ['erythrulose', 4, 'R'],
    ['ribulose', 5, 'RR'], ['xylulose', 5, 'LR'],
    ['psicose', 6, 'RRR'], ['fructose', 6, 'LRR'], ['sorbose', 6, 'RLR'], ['tagatose', 6, 'LLR']
  ]
};
const mirrorCfg = cfg => cfg.replace(/[RL]/g, c => c === 'R' ? 'L' : 'R');
const stereoStart = type => type === 'aldose' ? 2 : 3;
const stereoCarbons = s => Array.from(s.cfg, (_, i) => i + stereoStart(s.type));

function makeSugar(type, n, cfg) { return { type, n, cfg }; }
function sugarByKey(key, series = 'D') {
  for (const type of ['aldose', 'ketose']) {
    const row = SUGARS[type].find(r => r[0] === key);
    if (row) return makeSugar(type, row[1], series === 'L' ? mirrorCfg(row[2]) : row[2]);
  }
  throw new Error('Unknown sugar ' + key);
}
// Returns {key, series} where series is 'D', 'L' or '' (achiral).
function identify(s) {
  const list = SUGARS[s.type];
  if (!s.cfg.length) { const row = list.find(r => r[1] === s.n); return { key: row[0], series: '' }; }
  let row = list.find(r => r[1] === s.n && r[2] === s.cfg);
  if (row) return { key: row[0], series: 'D' };
  row = list.find(r => r[1] === s.n && r[2] === mirrorCfg(s.cfg));
  return { key: row[0], series: 'L' };
}
function seriesOf(s) { return s.cfg ? (s.cfg.at(-1) === 'R' ? 'D' : 'L') : ''; }

// Relationship of b to a.
function relate(a, b) {
  if (a.n !== b.n) return { kind: 'different' };
  if (a.type !== b.type) return { kind: 'constitutional' };
  const diff = [];
  for (let i = 0; i < a.cfg.length; i++) if (a.cfg[i] !== b.cfg[i]) diff.push(i + stereoStart(a.type));
  if (!diff.length) return { kind: 'identical' };
  if (diff.length === a.cfg.length) return { kind: 'enantiomers' };
  if (diff.length === 1) return { kind: 'epimers', carbon: diff[0] };
  return { kind: 'diastereomers', carbons: diff };
}

// Which rings each sugar can form in this lab (furanose for pentoses and ketohexoses only).
function ringOptions(s) {
  if (s.type === 'aldose' && s.n === 6) return ['pyranose'];
  if (s.type === 'aldose' && s.n === 5) return ['pyranose', 'furanose'];
  if (s.type === 'ketose' && s.n === 6) return ['furanose', 'pyranose'];
  return [];
}

// Ring members in drawing order. pos0 is always the ring oxygen (back right), pos1 the anomeric carbon
// (right tip), then clockwise seen from above. Each carbon gets {num, up, down}.
// Haworth rule: a group on the right of the Fischer projection points down.
function ringAtoms(s, ring, anomer) {
  const D = seriesOf(s) === 'D';
  const first = stereoStart(s.type);
  const fromFischer = c => s.cfg[c - first] === 'R' ? { up: 'H', down: 'OH' } : { up: 'OH', down: 'H' };
  // α: anomeric O on the opposite face to the reference group of the D/L carbon (down for D sugars).
  const anomericDown = (anomer === 'alpha') === D;
  const anomC = s.type === 'aldose' ? 1 : 2;
  const last = anomC + (ring === 'pyranose' ? 4 : 3); // ring closes through the O of this carbon
  const atoms = [{ num: 0, ring: 'O' }];
  const exo = s.type === 'aldose' ? 'H' : 'CH₂OH';
  atoms.push(anomericDown
    ? { num: anomC, anomeric: true, up: exo, down: 'OH', upNum: exo === 'H' ? 0 : 1 }
    : { num: anomC, anomeric: true, up: 'OH', down: exo, downNum: exo === 'H' ? 0 : 1 });
  for (let c = anomC + 1; c <= last; c++) {
    if (c === last && c === s.n - 1) {
      // The D/L carbon closes the ring: its terminal CH2OH points up in D sugars.
      atoms.push(D ? { num: c, up: 'CH₂OH', down: 'H', upNum: c + 1 } : { num: c, up: 'H', down: 'CH₂OH', downNum: c + 1 });
    } else if (c <= s.n - 1) atoms.push({ num: c, ...fromFischer(c) });
    else atoms.push({ num: c, up: 'H', down: 'H' }); // terminal CH2 inside the ring
  }
  return atoms;
}

// Name of a ring form, e.g. α-D-glucopyranose.
function ringName(s, ring, anomer, lang) {
  const id = identify(s);
  const stem = STEMS[lang][id.key];
  const g = anomer === 'alpha' ? 'α' : 'β';
  return g + '-' + id.series + '-' + stem + (lang === 'tr' ? (ring === 'pyranose' ? 'piranoz' : 'furanoz') : ring);
}

// ---- Chair geometry (true tetrahedral chair, projected) ----
// Positions 0..5 at angles 60, 0, -60, -120, 180, 120 degrees (pos0 = ring O, back right).
function chairCoords(flip) {
  const R = 1.25, Z = 0.25, ang = [60, 0, -60, -120, 180, 120];
  const zs = [1, -1, 1, -1, 1, -1].map(v => (flip ? -v : v) * Z);
  return ang.map((a, i) => [R * Math.cos(a * Math.PI / 180), R * Math.sin(a * Math.PI / 180), zs[i]]);
}
const v3 = {
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  len: a => Math.hypot(a[0], a[1], a[2]),
  norm: a => { const l = Math.hypot(a[0], a[1], a[2]); return [a[0] / l, a[1] / l, a[2] / l]; },
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
};
// For each ring atom: {pos, axial:[vec], equatorial:[vec]} (unit vectors).
function chairBonds(flip) {
  const P = chairCoords(flip);
  return P.map((p, i) => {
    const a = P[(i + 5) % 6], b = P[(i + 1) % 6];
    const ua = v3.norm(v3.sub(a, p)), ub = v3.norm(v3.sub(b, p));
    const bis = v3.norm(v3.mul(v3.add(ua, ub), -1));
    const n = v3.norm(v3.cross(ua, ub));
    const t = 54.75 * Math.PI / 180;
    const d1 = v3.add(v3.mul(bis, Math.cos(t)), v3.mul(n, Math.sin(t)));
    const d2 = v3.add(v3.mul(bis, Math.cos(t)), v3.mul(n, -Math.sin(t)));
    const [ax, eq] = Math.abs(d1[2]) > Math.abs(d2[2]) ? [d1, d2] : [d2, d1];
    return { pos: p, axial: ax, equatorial: eq };
  });
}
// Which group of each ring carbon is axial in the given chair.
function chairAssign(atoms, flip) {
  const B = chairBonds(flip);
  return atoms.map((a, i) => {
    if (a.ring) return { ...a, ...B[i] };
    const axialUp = B[i].axial[2] > 0;
    return { ...a, ...B[i], axialGroup: axialUp ? a.up : a.down, axialSide: axialUp ? 'up' : 'down', eqSide: axialUp ? 'down' : 'up' };
  });
}
// Conformation label such as 4C1: atom above the plane at the left tip, C, atom below at the right tip.
function chairLabel(atoms, flip) { return flip ? atoms[1].num + 'C' + atoms[4].num : atoms[4].num + 'C' + atoms[1].num; }
function bulkyAxial(assigned) {
  return assigned.filter(a => !a.ring && a.axialGroup && a.axialGroup !== 'H').map(a => ({ num: a.num, group: a.axialGroup }));
}

// ---- Oxidation number of a carbon from its bonds ----
// bonds: {O: single bonds to O or N, dO: double bonds to O, H: bonds to H}
const oxNumber = b => (b.O || 0) + 2 * (b.dO || 0) - (b.H || 0);

// ---- Mutarotation model (D-glucose in water) ----
// [α]D: α +112.2°, β +18.7°, equilibrium +52.7° (open chain < 0.02 %, ignored). k(obs) = 1.298e-2 min⁻¹ at 18 °C.
const MUTA = { rotA: 112.2, rotB: 18.7, rotEq: 52.7, kObs: 1.298e-2 };
MUTA.fA = (MUTA.rotEq - MUTA.rotB) / (MUTA.rotA - MUTA.rotB); // equilibrium fraction α
MUTA.kAB = MUTA.kObs * (1 - MUTA.fA); // α → β
MUTA.kBA = MUTA.kObs * MUTA.fA;       // β → α
function mutaState(fA0, tMin) {
  const fA = MUTA.fA + (fA0 - MUTA.fA) * Math.exp(-MUTA.kObs * tMin);
  return { fA, fB: 1 - fA, rot: fA * MUTA.rotA + (1 - fA) * MUTA.rotB };
}

if (typeof module !== 'undefined') module.exports = { SUGARS, makeSugar, sugarByKey, identify, seriesOf, relate, mirrorCfg, ringOptions, ringAtoms, chairAssign, chairLabel, bulkyAxial, chairBonds, oxNumber, MUTA, mutaState, stereoCarbons };
