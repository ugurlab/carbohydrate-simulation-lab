// ---------- Language, names and app shell ----------
let LANG = (navigator.language || 'en').toLowerCase().startsWith('tr') ? 'tr' : 'en';
const tt = (en, tr) => LANG === 'tr' ? tr : en;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const NAMES = {
  glyceraldehyde: ['glyceraldehyde', 'gliseraldehit'], dihydroxyacetone: ['dihydroxyacetone', 'dihidroksiaseton'],
  erythrose: ['erythrose', 'eritroz'], threose: ['threose', 'treoz'], erythrulose: ['erythrulose', 'eritruloz'],
  ribose: ['ribose', 'riboz'], arabinose: ['arabinose', 'arabinoz'], xylose: ['xylose', 'ksiloz'], lyxose: ['lyxose', 'liksoz'],
  ribulose: ['ribulose', 'ribuloz'], xylulose: ['xylulose', 'ksiluloz'],
  allose: ['allose', 'alloz'], altrose: ['altrose', 'altroz'], glucose: ['glucose', 'glukoz'], mannose: ['mannose', 'mannoz'],
  gulose: ['gulose', 'guloz'], idose: ['idose', 'idoz'], galactose: ['galactose', 'galaktoz'], talose: ['talose', 'taloz'],
  psicose: ['psicose', 'psikoz'], fructose: ['fructose', 'fruktoz'], sorbose: ['sorbose', 'sorboz'], tagatose: ['tagatose', 'tagatoz']
};
const STEMS = {
  en: { glucose: 'gluco', galactose: 'galacto', mannose: 'manno', allose: 'allo', altrose: 'altro', gulose: 'gulo', idose: 'ido', talose: 'talo', ribose: 'ribo', arabinose: 'arabino', xylose: 'xylo', lyxose: 'lyxo', fructose: 'fructo', psicose: 'psico', sorbose: 'sorbo', tagatose: 'tagato' },
  tr: { glucose: 'gluko', galactose: 'galakto', mannose: 'manno', allose: 'allo', altrose: 'altro', gulose: 'gulo', idose: 'ido', talose: 'talo', ribose: 'ribo', arabinose: 'arabino', xylose: 'ksilo', lyxose: 'likso', fructose: 'frukto', psicose: 'psiko', sorbose: 'sorbo', tagatose: 'tagato' }
};
const nm = key => NAMES[key][LANG === 'tr' ? 1 : 0];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
function sugarName(s, capital = true) {
  const id = identify(s), base = nm(id.key);
  const n = id.series ? id.series + '-' + base : base;
  return capital && !id.series ? cap(n) : n.replace(/^([DL]-)(.)/, (m, a, b) => a + b.toUpperCase());
}
function sugarClass(s) {
  const len = { 3: ['triose', 'trioz'], 4: ['tetrose', 'tetroz'], 5: ['pentose', 'pentoz'], 6: ['hexose', 'heksoz'] }[s.n];
  return (s.type === 'aldose' ? tt('aldo', 'aldo') : tt('keto', 'keto')) + len[LANG === 'tr' ? 1 : 0];
}
const formula = n => 'C' + sub(n) + 'H' + sub(2 * n) + 'O' + sub(n);
const sub = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
const fmt = (x, d = 1) => (x >= 0 ? '+' : '−') + Math.abs(x).toFixed(d);

// Tabs and language
const MODULES = [];
function registerModule(m) { MODULES.push(m); }
const TAB_TITLES = [
  ['structures', 'Structures', 'Yapılar'], ['rings', 'Ring forms', 'Halka yapıları'], ['muta', 'Mutarotation', 'Mutarotasyon'],
  ['glyco', 'Disaccharides', 'Disakkaritler'], ['poly', 'Polysaccharides', 'Polisakkaritler'],
  ['deriv', 'Derivatives', 'Türevler'], ['bench', 'Test bench', 'Test tezgahı']
];
let activeTab = 'structures';
function showTab(id) {
  activeTab = id;
  for (const m of MODULES) { const el = $('#' + m.id); el.hidden = m.id !== id; if (m.id === id && m.onShow) m.onShow(); if (m.id !== id && m.onHide) m.onHide(); }
  renderShell();
}
function renderShell() {
  document.documentElement.lang = LANG;
  document.title = tt('Carbohydrate Simulation Lab', 'Karbonhidrat Simülasyon Laboratuvarı') + ' · Desk & Bench';
  $('#appName').textContent = tt('Carbohydrate Simulation Lab', 'Karbonhidrat Simülasyon Laboratuvarı');
  $('#version').textContent = tt('Version', 'Sürüm') + ' 1.0';
  $('#heroTitle').textContent = tt('Carbohydrate Simulation Lab', 'Karbonhidrat Simülasyon Laboratuvarı');
  $('#heroLead').textContent = tt(
    'Build sugars from their Fischer projections, close them into rings, watch mutarotation, link them into disaccharides and polysaccharides, and identify an unknown sugar at the test bench.',
    'Şekerleri Fischer projeksiyonundan kurun, halkaya kapatın, mutarotasyonu izleyin, disakkarit ve polisakkaritlere bağlayın, test tezgahında bilinmeyen bir şekeri tanımlayın.');
  $('#tabs').setAttribute('aria-label', tt('Lab sections', 'Laboratuvar bölümleri'));
  $('#tabs').innerHTML = TAB_TITLES.map(([id, en, tr], i) => `<button type="button" data-tab="${id}" aria-pressed="${id === activeTab}" aria-controls="${id}"><b>${i + 1}</b>${tt(en, tr)}</button>`).join('');
  $$('#tabs button').forEach(b => b.onclick = () => showTab(b.dataset.tab));
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === LANG));
  $('#madeBy').innerHTML = tt('Made by', 'Hazırlayan:') + ' <a href="https://github.com/ugurlab">ugurlab</a> · <a href="https://ugurlab.github.io/desk-and-bench/">Desk &amp; Bench</a>';
}
function setLang(l) { LANG = l; renderShell(); for (const m of MODULES) m.render(); }

// Shared multiple-choice helper. q = {text, html, choices:[label], answer:index, explain}
function quizBlock(container, q, onNext) {
  container.innerHTML = `<p class="quiz-q">${q.text}</p>${q.html || ''}<div class="choices">${q.choices.map((c, i) => `<button type="button" data-i="${i}">${c}</button>`).join('')}</div><p class="status small" role="status"></p><div class="toolbar tight"><button type="button" class="next">${tt('Next question', 'Sonraki soru')}</button></div>`;
  const status = $('.status', container);
  $$('.choices button', container).forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (i === q.answer) {
      $$('.choices button', container).forEach(x => x.disabled = true);
      b.classList.add('right');
      status.innerHTML = `<span class="ok">${tt('Correct.', 'Doğru.')}</span> ${q.explain}`;
    } else {
      b.classList.add('wrong'); b.disabled = true;
      status.innerHTML = `<span class="bad">${tt('Not this one.', 'Bu değil.')}</span> ${q.hint || tt('Try another answer.', 'Başka bir cevap deneyin.')}`;
    }
  });
  $('.next', container).onclick = onNext;
}
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
