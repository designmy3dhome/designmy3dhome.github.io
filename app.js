{
/* ---- Settings you may want to edit ---- */
const WHATSAPP = '918125259053';
/* package prices: [ground floor, G+1, G+2] */
const PRICE = [['₹2,999', '₹4,499', '₹5,999'], ['₹4,999', '₹7,499', '₹9,999'], ['₹9,999', '₹14,999', '₹19,999']];

/* ---- Telugu. A bar | starts a new line ---- */
const TE = {
  nav1: 'మీకు వచ్చేది', nav2: 'ధరలు', nav3: 'ప్లాన్ పంపండి', cta: 'WhatsAppలో ప్లాన్ పంపండి',
  h1: 'కట్టకముందే|మీ ఇంటిని చూడండి.', r1: '2D ప్లాన్', r2: 'గోడలు', r3: 'గదులు', r4: 'మీ ఇల్లు',
  s1: 'ఈరోజు మీరు|ఓకే చెప్పేది దీనికే.', s2: 'దాన్ని మేం|నిలబెడతాం.', s3: 'ప్రతి గదీ|ఫర్నిచర్‌తో చూడండి.', s4: 'ముఖద్వారం నుంచి|లోపలికి రండి.', s5: 'నచ్చే వరకు|మార్చుకోండి.', s6: 'ఎలివేషన్‌ని ఎంచుకోండి.', s7: 'మీ వీధిలోనే|మీ ఇల్లు.', ww: 'ఇల్లంతా నడిచి చూడండి',
  lw: 'గోడ', lf: 'టైల్స్', f1: 'మార్బుల్', f2: 'చెక్క', f3: 'ఎర్ర గచ్చు', f4: 'స్లేట్', f5: 'ఆత్తంగుడి', le: 'ఎలివేషన్', e1: 'మోడర్న్', e2: 'సంప్రదాయ', e3: 'స్టోన్', e5: 'ఇటుక', e6: 'ఆర్చ్‌లు', lo: 'రంగు', lt: 'సమయం', t1: 'ఉదయం', t2: 'సాయంత్రం', ht: 'తిప్పి చూడండి. Zoom చేసి మొత్తం చూడండి.',
  c: 'కట్టాక మారిస్తే', ca0: 'నేరుగా పనికి', ca1: 'ఇరుకు', ca2: 'పగలగొట్టాలి', ca3: 'లక్షలు', ca4: 'అతుకులే', cs0: '2D ప్లాన్‌కి ఓకే చెప్పారు. ఇల్లు కట్టేశారు.', cs1: 'లోపలికి వెళ్తే డైనింగ్ ఇరుకుగా ఉంది.', cs2: 'ఒక్క గోడ జరపాలంటే అన్నీ పగలగొట్టాలి.', cs3: 'పనివాళ్ళందరూ మళ్ళీ రావాలి. మళ్ళీ ఖర్చు.', cs4: 'అయినా మీరు కోరుకున్న ఇల్లు రాదు.', i1: 'కూల్చడం', i2: 'వైరింగ్', i3: 'టైల్స్', i4: 'పెయింట్',
  cbh: 'ముందే 3Dలో మారిస్తే', cb0: 'ముందు 3Dలో', cb1: '₹0', cb2: 'లక్షలు ఆదా', ct0: 'ఇప్పుడు అదే ఇంటిని ముందు 3Dలో కడతాం.', ct1: 'అదే గోడ జరపండి. ఖర్చేమీ లేదు.', ct2: 'ఆ తర్వాత ఒక్కసారే కట్టండి, కోరుకున్నట్టే.', sl: 'గోడను జరపండి',
  hh: 'మీకు ఏం వస్తుందో చూడండి', hn1: 'విహాన్ విల్లా', hn2: 'లక్ష్మీ నివాసం', hn3: 'అన్విక హైట్స్', ho1: 'సింగిల్ ఫ్లోర్', ho2: 'G+1', ho3: 'G+2', hf1: '4 బెడ్‌రూమ్‌లు, 5 ఎలివేషన్లు', hf2: '2 బెడ్‌రూమ్‌లు, 5 ఎలివేషన్లు', hf3: '6 బెడ్‌రూమ్‌లు, 5 ఎలివేషన్లు', open: 'ఈ ఇల్లు తెరవండి',
  w: 'మీ ఇంటికి సొంత వెబ్ పేజీ.', w1: 'మీరు ప్లాన్ పంపుతారు', w1p: 'WhatsAppలో ఫోటో లేదా PDF', w2: 'మేం 3Dలో కడతాం', w2p: 'గదులు, ఎలివేషన్, మీ వీధి', w3: 'మీరు మార్చుకుంటారు', w3p: 'రంగులు, ఇంటీరియర్, ఎలివేషన్', w4: 'మీ బిల్డర్‌కి ఇస్తారు', w4p: 'ఫైనల్ ప్లాన్ డౌన్‌లోడ్ చేసి, పని మొదలుపెట్టండి',
  p: 'ధరలు', g0: 'గ్రౌండ్ ఫ్లోర్', p1: 'బేసిక్', p2: 'కస్టమ్', p3: 'ప్రీమియం', p1p: 'మీ ప్లాన్ 3D ఇల్లుగా, సొంత వెబ్ పేజీలో. ప్రతి గదిలో నడిచి చూడండి. చూడటానికి మాత్రమే.', p2p: 'బేసిక్‌లో ఉన్నవన్నీ, పైగా మీరే మార్చుకోవచ్చు: ఎలివేషన్, రంగులు, తలుపులు, ఫ్లోరింగ్. మీ వీధి, బిల్డర్‌కి PDF కూడా.', p3p: 'కస్టమ్‌లో ఉన్నవన్నీ, నిజమైన ఇల్లులా కనిపించే వెలుతురు, మెటీరియల్స్, పూర్తి వీడియో. ఫోటోలు: శాంపిల్ G+1 ఇల్లు.', pb: 'WhatsAppలో మొదలుపెట్టండి',
  k: 'మీ ప్లాన్ చూపించండి.', k1: 'మీ పేరు', k2: 'ఊరు', k3: 'కట్టేది', o1: 'సింగిల్ ఫ్లోర్ ఇల్లు', o2: 'డూప్లెక్స్ (G+1)', o3: 'నా క్లయింట్ల ఇళ్ళు', o4: 'G+2 ఇల్లు', k4: 'వివరాలు (ఐచ్ఛికం)', k5: 'WhatsApp తెరవండి', kp: 'మీ మెసేజ్ సిద్ధంగా ఉంటుంది. అక్కడ ప్లాన్ జత చేసి పంపండి.',
  word: 'Design My 3D Home', ftx: 'చూడండి. మార్చుకోండి. ఆ తర్వాత కట్టండి.', up: 'మళ్ళీ పైకి',
  cb: 'అన్ని ఇళ్ళు', sv: 'ప్లాన్ సేవ్ చేయండి', lv: 'ఫ్లోర్', rf: 'పైకప్పు తీయండి', v2: '3D ఇల్లు', v3: 'లోపల నడవండి', v5: 'వీధి', mr: 'గదులు', mw: 'గోడలు', mf: 'టైల్స్',
  l0: 'గ్రౌండ్', l1: '1వ ఫ్లోర్', l2: '2వ ఫ్లోర్', tp1: 'నడవడానికి గుండ్రటి బటన్ జరపండి. చుట్టూ చూడటానికి స్క్రీన్ మీద లాగండి.', tp2: 'నడవడానికి బాణం కీలు. చుట్టూ చూడటానికి లాగండి.',
  'Living': 'హాల్', 'Hall': 'హాల్', 'Dining': 'డైనింగ్', 'Kitchen': 'వంటగది', 'Bedroom': 'బెడ్‌రూమ్', 'Bedroom 2': 'బెడ్‌రూమ్ 2', 'Bedroom 3': 'బెడ్‌రూమ్ 3', 'Bedroom 4': 'బెడ్‌రూమ్ 4', 'Bedroom 5': 'బెడ్‌రూమ్ 5', 'Bedroom 6': 'బెడ్‌రూమ్ 6', 'Lounge': 'లాంజ్', 'Study': 'స్టడీ', 'Family hall': 'ఫ్యామిలీ హాల్', 'Balcony': 'బాల్కనీ', 'Car porch': 'కార్ పోర్చ్', 'Sit-out': 'వరండా', y1: 'మీ ఇల్లు', yn: '# గారి ఇల్లు',
  sn: 'ఎండ', fc: 'ముఖం', d1: 'తూర్పు', d2: 'పడమర', d3: 'ఉత్తరం', d4: 'దక్షిణం', ml: 'వెలుతురు', want: 'నాకు ఇలాంటి ఇల్లు కావాలి', tour: 'ఇల్లంతా చూపించు', halt: 'ఆపండి', copied: 'లింక్ కాపీ అయింది', picks: 'మీరు ఎంచుకున్నవి మెసేజ్‌లో వెళ్తాయి: ', facing: '# ముఖం', seeit: 'నేను మార్చిన ఇల్లు చూడండి:',
  Peacock: 'నెమలి రంగు', Turmeric: 'పసుపు', Brick: 'ఇటుక రంగు', Sky: 'ఆకాశ నీలం', White: 'తెలుపు', Leaf: 'ఆకుపచ్చ', Sandal: 'గంధం రంగు', Sage: 'లేత ఆకుపచ్చ', Peach: 'పీచ్', 'Blue grey': 'నీలి బూడిద'
};
const EN = { l0: 'Ground', l1: 'First', l2: 'Second', tp1: 'Push the round button to walk. Drag the view to look around.', tp2: 'Arrow keys to walk. Drag to look around.', y1: 'Your home', yn: "#'s home", tour: 'Play the tour', halt: 'Stop', copied: 'Link copied', picks: 'Your choices go with the message: ', facing: '# facing', seeit: 'See the home I changed:' };
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement, body = document.body;
$$('[data-t]').forEach(e => EN[e.dataset.t] = e.innerHTML.replace(/<br>/g, '|')); PRICE.forEach((p, i) => { TE['a' + i] = p[0]; });
let lang = 'en', H = null, level = 0; /* level: floors picked in the prices */ const tr = k => (lang === 'te' ? TE : EN)[k] ?? k;
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { } };
function put(e) {
  const t = tr(e.dataset.t); if (!e.classList.contains('bk')) { e.textContent = t.replace(/\|/g, ' '); return; }
  e.textContent = ''; e.classList.toggle('num', /^₹/.test(t)); t.split('|').forEach((l, i) => { const a = document.createElement('span'), b = document.createElement('span'); a.className = 'ln'; a.style.setProperty('--i', i); b.textContent = l; a.append(b, ' '); e.append(a); });
}
function setLang(l) { lang = l; root.lang = l; $$('[data-t]').forEach(put); const b = $('#lang'); b.textContent = l === 'te' ? 'English' : 'తెలుగు'; b.lang = l === 'te' ? 'en' : 'te'; b.setAttribute('aria-label', l === 'te' ? 'Switch to English' : 'Switch to Telugu'); $('#err').textContent = ''; links(); words(); fit(); hours(); if (cl) names(); }

/* ---- WhatsApp ---- */
const wa = t => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`, val = i => $('#' + i).value.trim();
function links() {
  const te = lang === 'te', hi = te ? 'నమస్తే, నా 2D ప్లాన్‌ని 3D ఇల్లుగా చూడాలనుకుంటున్నాను.' : 'Hello, I want to see my 2D plan as a 3D home.';
  $$('a.wa').forEach(a => { const i = a.dataset.plan; a.href = wa(i ? `${hi}\n${te ? 'ప్యాకేజీ' : 'Package'}: ${tr('p' + (+i + 1))}, ${[tr('g0'), 'G+1', 'G+2'][level]}, ${PRICE[i][level]}` : hi); });
  const L = te ? ['పేరు', 'ఊరు', 'కడుతున్నది', 'వివరాలు'] : ['Name', 'Town', 'Building', 'Notes'];
  $('#send').href = wa([hi, '', ...[[L[0], val('fn')], [L[1], val('ft')], [L[2], $('#fh').selectedOptions[0].textContent], [L[3], val('fm')], [te ? 'నచ్చినవి' : 'My choices', picks()]].filter(r => r[1]).map(r => r.join(': '))].join('\n')); $('#picks').hidden = !picks(); $('#picks').textContent = tr('picks') + picks();
}
$('#form').addEventListener('input', () => { $('#err').textContent = ''; links(); words(); });
let kind = 0; $('#fh').addEventListener('change', () => { kind = 1; links(); rebuilt = 0; });
$('#form').addEventListener('submit', e => { e.preventDefault(); $('#send').click(); });
$('#send').addEventListener('click', e => { links(); if (!val('fn')) { e.preventDefault(); $('#err').textContent = lang === 'te' ? 'మీ పేరు రాయండి.' : 'Please write your name.'; $('#fn').focus(); } });
/* a finger that was only scrolling must never open WhatsApp */
let scrolled = 0; addEventListener('scroll', () => { scrolled = performance.now(); }, { passive: true });
addEventListener('click', e => { if (e.detail && performance.now() - scrolled < 350 && e.target.closest('a.wa')) { e.preventDefault(); e.stopPropagation(); } }, true);
$('#lang').addEventListener('click', () => { setLang(lang === 'te' ? 'en' : 'te'); store('d3-lang', lang); });

/* ---- chapters: each one is its own screen of 3D that scrolls away before the next arrives ---- */
const { clamp, mix, ease, ft, HOMES = {} } = window.Home3D || { clamp: x => x, mix: x => x, ease: x => x };
const sun = { on: 0, hour: 10, now: 10, face: 'east', told: 0 }; let shown = null;
const tall = () => innerWidth <= innerHeight;
const BASE = { plan: 1, rise: 1, up: 1, furn: 1, paint: 1, street: 0, night: 0, door: 0, inside: 0, ox: 0, oy: 0, my: 0, far: 1.75, yaw: 0, tilt: 0, zoom: 0, fov: 30, bs: 0, bc: 0, bg: 0, sw: 0, brick: 0, bh: 0, mv: 0, bk: 0, pt: 0, ph: 0, lg: 0, lr: 0, row: 0 };
const st = o => { const { p, ...q } = o, s = { ...BASE, ...q, ...(p && tall() ? p : {}) }; /* p: what changes on a phone */ s.day = o.day ?? ease((s.paint - .1) / .7); return s; };
const at = (x, o) => st({ ...o, p: o.p?.at || o.p?.eye ? { ...o.p, ...(o.p.at ? { at: [o.p.at[0] + x, o.p.at[1], o.p.at[2]] } : {}), ...(o.p.eye ? { eye: [o.p.eye[0] + x, o.p.eye[1], o.p.eye[2]] } : {}) } : o.p, eye: [o.eye[0] + x, o.eye[1], o.eye[2]], at: [o.at[0] + x, o.at[1], o.at[2]] });
const LINE = { up: 0, furn: 0, paint: 0 }, TOP = { eye: [0, 62, .9], at: [0, 0, .3], fov: 17, far: 1.5 }, ISO = { eye: [11, 18, 23], at: [0, .6, 3], fov: 34, far: 1.8, p: { far: 2.45, my: .05 } };
const HOME = { eye: [15, 9, 29], at: [0, 3, 1], fov: 35, oy: -.15, my: -.07, far: 1.75 };
const IN = { door: 1, inside: 1, fov: 62 }, LIV = { ...IN, eye: [.2, 1.75, 1.75], at: [-4.4, 1.55, 3.35], my: .03 };
const SHOW = { up: 1, day: 0, paint: 0, sw: 300, fov: 33, far: 1.7, oy: -.12, my: -.04, p: { far: 2.15 } };
const CUT = { ...SHOW, brick: 1, bh: 1, fov: 42, far: 1.5, ox: .07, oy: -.1, my: -.03, p: { far: 1.75, my: .0 } }, DOWN = { ...CUT, up: 0, eye: [7.5, 18.5, 18.5], at: [-.6, .6, 1.4] };
const PH_ = { ...SHOW, bc: 1, ph: 1, fov: 40, ox: .2, p: { far: 1.95 }, my: .06, oy: -.05 };
/* per chapter: its flat colours, then its steps [name, height in screens x100, ...camera and world at each point] */
const CH = {
  story: [{},
    ['hero', 90, [.3, 'hero']],
    ['plan', 150, [0, { ...TOP, ...LINE, rise: 0, ox: .17, my: .13 }], [.75, { ...TOP, ...LINE, rise: 0, ox: .17, my: .13 }]],
    ['rise', 170, [.05, { ...ISO, ...LINE, rise: .08 }], [.9, { ...ISO, ...LINE, eye: [13, 15, 22.5], rise: 1 }]],
    ['rooms', 200, [0, { ...ISO, eye: [10, 18, 22.5], up: 0, furn: .3, paint: 0 }], [.3, { ...ISO, eye: [9, 18.5, 22.5], up: 0, furn: 1, paint: .1 }, 1], [.8, { ...ISO, eye: [5, 19, 23], up: 0 }]],
    ['walk', 620, [0, { eye: [1.4, 2.4, 17.5], at: [-.6, 2.5, 2], fov: 44, inside: 1 }], [.12, { eye: [.9, 2.2, 14.5], at: [-.3, 2.2, 2], fov: 46, inside: 1 }, 1], [.3, { ...IN, eye: [1.3, 1.95, 6], at: [1.25, 1.85, 0], fov: 54 }, 1], [.42, { ...IN, eye: [1.2, 1.95, 1.2], at: [-1.2, 1.4, -2.2] }, 1], [.5, { ...IN, eye: [-1.2, 1.9, -1.5], at: [-3.4, 1.2, -4] }, 1], [.58, { ...IN, eye: [-2.2, 1.9, -2.1], at: [-3.5, 1.05, -5] }], [.63, { ...IN, eye: [-1.6, 1.9, -1.8], at: [-2.9, 1.3, -4.6] }, 1], [.7, { ...IN, eye: [.1, 1.9, -2.35], at: [2.6, 1.3, -2.9] }, 1], [.77, { ...IN, eye: [1.5, 1.95, -2.4], at: [3.7, .9, -3.9] }], [.82, { ...IN, eye: [.7, 1.9, -2.5], at: [3.2, 1.1, -3.1] }, 1], [.91, { ...IN, eye: [.1, 1.9, -1.7], at: [-1.5, 1.3, 2.6] }, 1], [1, LIV]],
    ['inside', 150, [0, LIV], [1, LIV]]],
  elev: [{ base: [255, 178, 26], grid: '#0d1a4d', shade: '#5a3a00' },
    ['elev', 170, [0, { ...SHOW, eye: [14, 5.4, 25], at: [0, 3.2, 1], fov: 36, far: 1.6, oy: -.1, my: -.03, p: { far: 1.8 } }], [.9, { ...SHOW, eye: [6, 5.4, 28], at: [0, 3.2, 1], fov: 36, far: 1.6, oy: -.1, my: -.03, p: { far: 1.8 } }]]],
  street: [{},
    ['street', 230, [0, { free: 0, eye: [11, 3.4, 19.2], at: [-3, 2.6, 4], fov: 58, far: 1, street: 1, p: { fov: 80, eye: [7, 3.6, 19.4], at: [-1, 2.4, 4] } }], [.12, { free: 0, eye: [11, 3.4, 19.2], at: [-3, 2.6, 4], fov: 58, far: 1, street: 1, p: { fov: 80, eye: [7, 3.6, 19.4], at: [-1, 2.4, 4] } }], [.62, { free: 1, eye: [15, 32, 37], at: [0, 1, 6], fov: 49, far: 1.35, street: 1, my: .02, p: { fov: 56, far: 1.2, eye: [22, 42, 44] } }], [1, { free: 1, eye: [15, 32, 37], at: [0, 1, 6], fov: 49, far: 1.35, street: 1, my: .02, p: { fov: 56, far: 1.2, eye: [22, 42, 44] } }]]],
  after: [{ base: [13, 26, 77], shade: '#030820' },
    ['a0', 150, [0, { ...CUT, brick: 0, eye: [14, 14, 25], at: [0, 2, 1], rise: .06, furn: 0, up: 0 }], [.4, { ...CUT, brick: 0, eye: [14, 11, 26], at: [0, 2.6, 1], up: 0 }], [.68, { ...CUT, brick: 0, eye: [13, 9, 27], at: [0, 3, 1] }], [.8, { ...CUT, brick: 0, eye: [13, 9, 27], at: [0, 3, 1] }]],
    ['a1', 130, [.25, DOWN], [.95, { ...DOWN, eye: [5, 16, 15], at: [-1, .5, .8] }]],
    ['a2', 150, [.1, { ...DOWN, eye: [5, 16, 15], at: [-1, .5, .8] }], [.75, { ...DOWN, eye: [6, 16.5, 16], at: [-1, .5, 1], bk: 1 }]],
    ['a3', 120, [.2, { ...DOWN, eye: [5.6, 16.5, 16], at: [-1, .5, 1.2], bk: 1 }], [.9, { ...DOWN, eye: [3.4, 15, 13], at: [-1.4, .4, 1.5], bk: 1, brick: 0, pt: .5 }]],
    ['a4', 110, [.2, { ...DOWN, eye: [1.6, 12, -6.6], at: [-2.2, .4, 1.6], brick: 0, bk: 1, pt: 1, oy: -.2, p: { far: 1.5, my: -.03 } }], [1, { ...DOWN, eye: [.2, 10.4, -6.6], at: [-2.2, .4, 1.6], brick: 0, bk: 1, pt: 1, oy: -.2, p: { far: 1.5, my: -.03 } }]]],
  before: [{ base: [233, 238, 244], grid: '#1d3fd8', shade: '#5a6b96' },
    ['b0', 130, [0, { ...CUT, eye: [8, 19, 21], at: [0, .6, 1.5], rise: .02, furn: 0, up: 0, brick: .02 }], [.75, { ...DOWN, eye: [8, 19, 19] }]],
    ['b1', 170, [.1, DOWN], [1, { ...DOWN, eye: [5.6, 18.5, 18] }]],
    ['b2', 130, [.12, { ...DOWN, eye: [9, 17, 20] }], [.65, { ...CUT, eye: [14, 8, 27], at: [0, 3, 1], fov: 37, far: 1.7, p: { far: 2.1 } }], [1, { ...CUT, eye: [12, 7.5, 28], at: [0, 3, 1], fov: 37, far: 1.7, p: { far: 2.1 } }]]],
  homes: [{},
    ['h-single', 150, [0, [60, { ...SHOW, bs: 1, eye: [14, 7.5, 26], at: [0, 1.6, 1], fov: 31 }]], [.7, [60, { ...SHOW, bs: 1, eye: [7, 7, 28.5], at: [0, 1.6, 1], fov: 31 }]]],
    ['h-duplex', 150, [.2, { ...SHOW, bs: 1, eye: [15, 8, 27], at: [0, 2.8, 1] }], [.75, { ...SHOW, eye: [7, 7, 30], at: [0, 2.8, 1] }]],
    ['h-g2', 150, [.2, [-60, { ...SHOW, bg: 1, eye: [16, 10, 31], at: [0, 4.2, 1], fov: 35 }]], [1, [-60, { ...SHOW, bg: 1, eye: [6, 9, 34], at: [0, 4.2, 1], fov: 35 }]]]],
  how: [{ base: [255, 255, 255], grid: '#1d3fd8', shade: '#33406e' },
    ['how', 330, [0, [120, { ...PH_, bc: .16, eye: [6, 40, 26], at: [0, 0, 0] }]], [.2, [120, { ...PH_, bc: .16, eye: [6, 40, 26], at: [0, 0, 0] }]], [.46, [120, { ...PH_, eye: [14, 26, 32], at: [0, .5, 0] }]], [.78, [120, { ...PH_, eye: [20, 21, 32], at: [0, .5, 0] }]], [1, [120, { ...PH_, eye: [2, 34, 32], at: [0, .5, 0] }]]]],
  price: [{},
    ['price', 300, [0, () => offer(0)], [.07, () => offer(0)], [.27, () => offer(1)], [.38, () => offer(2)], [1, () => offer(3)]]],
  contact: [{}, ['contact', 50, [0, 'evening']]],
  foot: [{}, ['foot', 110, [0, [-190, { ...SHOW, eye: [-9, 17, 26], at: [-6, 1, 0], fov: 36, p: { far: 2.7 }, lg: 0, lr: .3 }]], [.85, [-190, { ...SHOW, eye: [-8, 12, 27], at: [1, 2.6, 0], fov: 34, lg: 1, lr: .15, oy: -.1, p: { far: 2.3 } }]]]]
};
/* the prices: the home of the floor picked. The ground floor home first shows its rooms, then closes */
function offer(k) {
  if (!k && level) k = 1; const x = [60, 0, -60][level], y = [1.2, 2.6, 4][level], f = [44, 49, 56][level];
  return { main: TYPES[level], ...at(x, { ...SHOW, bs: 1, bg: 1, up: k ? 1 : 0, eye: [[9, 17, 21], [13, 8.5, 27], [13, 8.5, 27], [7, 8.5, 30]][k], at: [0, k ? y : .8, 1], fov: (k ? f : 42) * (tall() ? 1 : 1.16), oy: -.03, my: .07, far: 2.6, p: { far: 2.15 } }) };
}
/* the visitor's own evening: the kind of home they pick, on a street, with their name on the wall */
const TYPES = ['single', 'duplex', 'g2', 'duplex']; let rebuilt = 1;
function evening() {
  const id = TYPES[$('#fh').selectedIndex], x = HOMES[id].x, t = rebuilt, [y, f] = { single: [1.7, 52], duplex: [2.7, 56], g2: [4, 64] }[id];
  return { ...at(x, { eye: [6.5, 2.7, 18.8], at: [0, y, 1], fov: f, far: 1, ox: .235, oy: -.03, my: .22, street: 1, p: { fov: f + 32, at: [-1.4, y, 1] } }), main: id, solo: 1, night: .88, rise: clamp(t * 2.2), furn: clamp(t * 2.6 - .9), up: clamp(t * 2.4 - 1.4), paint: 1, day: 1 };
}
/* words that live in the world. Landscape, then what changes on a phone */
const WORDS = [
  ['plan', 's1', { color: '#ffffff', on: 'ground', at: [-20, .03, -3.4], w: 13.4, maxH: 5.4 }, { at: [-6, .03, 8.6], w: 12 }],
  ['rise', 's2', { color: '#ffffff', on: 'ground', at: [-5.5, .03, 8.2], w: 11, maxH: 4.4 }, { at: [-4.8, .03, 8.4], w: 9.6 }],
  ['rooms', 's3', { color: '#1d3fd8', on: 'ground', at: [-5.5, .03, 8.2], w: 11, maxH: 4.1 }, { at: [-4.6, .03, 8.4], w: 9.6 }],
  ['walk', 's4', { color: '#1d3fd8', on: 'front', at: [-5.65, .84, 7.69], w: 5.6, maxH: 1.15 }, { on: 'ground', at: [-1.75, .02, 8.3], w: 3.7, maxH: 9, stretch: 1.7 }],
  ['inside', 's5', { color: '#ffffff', on: 'left', at: [-4.37, 2.12, 4.02], w: 2.65, maxH: .95 }, {}],
  ['street', 's7', { color: '#ffffff', on: 'ground', at: [-4.4, .02, 9.9], w: 7.6, maxH: 5, stretch: 1.3 }, { at: [-.9, .02, 10.2], w: 5 }]
];
function words() {
  if (!H) return; const te = lang === 'te', n = $('#fn').value.trim(), id = TYPES[$('#fh').selectedIndex];
  H.setLabels([...WORDS.map(([id, k, d, m]) => ({ id, lines: tr(k).split('|'), te, ...d, ...(tall() ? m : {}), ...(te ? tall() ? id === 'walk' ? { stretch: 1.15, w: 3.1, at: [-1.3, .02, 8.3] } : {} : { maxH: d.maxH * .82 } : {}) })),
    { id: 'contact', lines: [n ? tr('yn').replace('#', n) : tr('y1')], te: te || /[\u0c00-\u0c7f]/.test(n), color: '#ffc04d', on: 'front', at: [id === 'single' ? -.25 : -4.2, .8, 7.7], w: id === 'single' ? 5 : 4.2, maxH: 1.05 }]);
}

const HT = 17;
function hero(t) { // one loop: plan, walls, rooms, roof, colour, rest, back to plan
  const e = 1 - ease((t - 15.6) / 1.3), k = ease((t - 1.6) / 2.4) * e, s = lerp(st({ ...TOP, oy: -.13, my: -.05, far: 1.75, fov: 24 }), st(HOME), k);
  s.plan = clamp(.42 + t / 2.2); s.rise = clamp((t - 2) / 2.3) * clamp(e * 1.6); s.furn = clamp((t - 4.3) / 1.7) * clamp(e * 3 - 1.4); s.up = clamp((t - 6) / 1.4) * clamp(e * 3 - 2); s.paint = clamp((t - 7.4) / 2.7) * clamp(e * 2 - 1); s.day = ease((s.paint - .1) / .7); s.yaw = -.3 * ease((t - 4) / 11) * k; return s;
}
function lerp(a, b, t) { const o = {}; for (const k in a) o[k] = Array.isArray(a[k]) ? a[k].map((v, i) => mix(v, b[k]?.[i] ?? v, t)) : typeof a[k] === 'number' ? mix(a[k], b[k] ?? a[k], t) : a[k]; return o; }

/* indoors the head turns like a person's does, instead of the view sliding through a wall */
function turn(o, a, b, t) {
  const g = s => { const x = s.at[0] - s.eye[0], y = s.at[1] - s.eye[1], z = s.at[2] - s.eye[2], h = Math.hypot(x, z); return [Math.atan2(x, z), y / h, h]; }, A = g(a), B = g(b); let d = B[0] - A[0]; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
  const w = A[0] + d * t, h = mix(A[2], B[2], t), y = mix(A[1], B[1], t); o.at = [o.eye[0] + Math.sin(w) * h, o.eye[1] + y * h, o.eye[2] + Math.cos(w) * h]; return o;
}

const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, gl = $('#gl'), shot = $('#shot');
const chs = $$('.ch').map(e => { const [cfg, ...steps] = CH[e.dataset.c]; return { n: e.dataset.c, e, cfg, pin: e.querySelector('.pin'), bg: e.querySelector('.bg'), day: e.classList.contains('day'), sum: steps.reduce((a, s) => a + s[1], 0), steps: steps.map(([n, vh, ...k]) => ({ n, vh, k, dock: e.querySelector(`[data-s="${n}"]`) })), bks: Object.fromEntries([...e.querySelectorAll('.bk')].map(b => [b.dataset.b, b])) }; });
chs.forEach(c => { c.e.style.height = c.sum + 100 + 'vh'; c.e.style.height = c.sum + 100 + 'lvh'; });
let P = 1, last = 0, wasTall = tall(), size = '';
let was_ = '';
function layout() {
  const h = chs[0].pin.offsetHeight, k = innerWidth + 'x' + h; if (k === was_ && !cl) return; was_ = k; // the phone's address bar sliding away changes nothing here
  P = h; const u = P / 100;
  for (const c of chs) { c.top = c.e.offsetTop; c.end = c.top + c.e.offsetHeight - P; let y = c.top; c.keys = []; for (const s of c.steps) { s.top = y; s.h = s.vh * u; y += s.h; for (const [q, o, lin] of s.k) c.keys.push({ y: s.top + q * s.h, f: o === 'hero' ? () => hero(ht) : o === 'evening' ? evening : typeof o === 'function' ? o : 0, s: Array.isArray(o) ? at(...o) : typeof o === 'object' ? st(o) : 0, lin }); } }
  if (wasTall !== tall()) { wasTall = tall(); words(); if (cl && cl.intro < 0) go(cl.tab); }
  if (H && gl.parentNode !== body) measure(); fit();
}
function measure() { const z = gl.parentNode, n = z.clientWidth + 'x' + z.clientHeight; if (z.clientWidth && n !== size) { size = n; H.size(z.clientWidth, z.clientHeight); H.dirty(); shotOf = null; } }
/* giant words always fit the screen, whatever the language */
function fit() { for (const e of $$('.bk')) { e.style.fontSize = ''; const w = Math.max(...[...e.querySelectorAll('.ln>span')].map(x => x.offsetWidth)), W = e.clientWidth; if (W && w > W) e.style.fontSize = parseFloat(getComputedStyle(e).fontSize) * W / w * .985 + 'px'; } }
function stateAt(c, y) {
  const K = c.keys; let i = 0; while (i < K.length - 1 && K[i + 1].y <= y) i++; const a = K[i], b = K[i + 1], A = a.f ? a.f() : a.s; if (!b || y <= a.y) return { ...A };
  const t = clamp((y - a.y) / (b.y - a.y)); const e = b.lin || a.lin ? t : ease(t), B = b.s || b.f(), o = lerp(A, B, e); return A.inside === 1 && B.inside === 1 ? turn(o, A, B, e) : o;
}
/* what is said and which controls show at this point of a chapter */
/* Premium shows real renders, one after another. They load only when the prices come near */
const reels = $$('.real img'); let filmI = 0, filmT = 0;
function film(i) {
  if (i && !reels[0].src) reels[0].src = reels[0].dataset.src;
  if (i === 2 && !filmT && !calm) {
    reels.forEach(e => { if (!e.src) e.src = e.dataset.src; });
    filmT = setInterval(() => { if (sec !== 'price') return; const n = (filmI + 1) % reels.length; if (!reels[n].naturalWidth) return; filmI = n; reels.forEach((e, j) => e.classList.toggle('on', j === n)); }, 2600);
  }
  if (i !== 2 && filmT) { clearInterval(filmT); filmT = 0; }
}
function floors(v) {
  level = v; PRICE.forEach((p, i) => { EN['a' + i] = TE['a' + i] = p[v]; put($(`[data-t=a${i}]`)); }); $$('.plans em').forEach((e, i) => { e.textContent = PRICE[i][v]; }); mark($('#lvl'), b => +b.dataset.f === v);
  if (!kind) $('#fh').selectedIndex = v; links(); words(); fit(); if (H) H.dirty();
}
let howI = -1;
function look(c, y) {
  let s = c.steps[0]; for (const k of c.steps) if (k.top - P * (k === c.steps[0] ? 0 : .06) <= y) s = k; const q = clamp((y - s.top) / s.h); let b = s.n, i = -1;
  if (s.n === 'price') { i = q < .34 ? 0 : q < .7 ? 1 : 2; b = 'price' + i; c.pin.classList.toggle('photo', i === 2); film(i); }
  if (s.n === 'how') { i = q < .2 ? 0 : q < .45 ? 1 : q < .76 ? 2 : 3; const w = q < .5 ? 0 : q < .6 ? 1 : q < .7 ? 2 : 0; if (w !== howI && H) { howI = w; H.home('court').style(['classic', 'white', 'stone'][w]); H.dirty(); } }
  if (s.n === 'a2' || s.n === 'a3') { const n = s.n === 'a3' ? 4 : Math.floor(q * 5.4); c.pin.querySelectorAll('.bill').forEach(l => [...l.children].forEach((e, j) => e.classList.toggle('on', j < n))); }
  if (s.n === 'hero' && q > .55 || s.n === 'foot' && q < .1) b = '';
  if (s !== c.now) { c.now = s; c.steps.forEach(k => k.dock?.classList.toggle('on', k === s)); c.pin.querySelectorAll('.pickh [data-h]').forEach(e => e.setAttribute('aria-pressed', 'h-' + e.dataset.h === s.n)); }
  if (i >= 0 && i !== c.i) { c.i = i; s.dock.querySelectorAll('li,article').forEach((e, j) => e.classList.toggle('on', j === i)); }
  if (b !== c.b) { c.bks[c.b]?.classList.remove('on'); c.b = b; c.bks[b]?.classList.add('on'); }
  return s;
}
function reveal(c, y) { const o = { contact: c.n === 'contact' ? 1 : 0 }; for (const [id] of WORDS) { const s = c.steps.find(x => x.n === id); if (!s) continue; const q = (y - s.top) / s.h; o[id] = id === 'walk' ? Math.min(clamp((q + .05) / .06), clamp((.22 - q) / .03)) : id === 'inside' ? clamp((q + .1) / .2) : id === 'street' ? clamp((.4 - q) / .1) : Math.min(clamp((q + .06) / .24), clamp((.96 - q) / .12)); } return o; }

/* ---- drawing. One 3D canvas moves into the chapter on screen; while two chapters are visible the old one keeps a still picture ---- */
let ht = calm ? 12 : 0, playing = !calm, pos = scrollY, act = null, shotOf = null, sec = '', prev = '', slow = 0, frames = 0, wig = 0, busy = false;
const V = { yaw: 0, tilt: 0, zoom: 0 }, VT = { yaw: 0, tilt: 0, zoom: 0 }, still = () => { Object.assign(V, { yaw: 0, tilt: 0, zoom: 0 }); Object.assign(VT, V); };
function draw(c, s, pin, bg, force) {
  if (gl.parentNode !== pin) { bg.after(gl); pin.querySelector('.bks').after(gl); measure(); force = 1; }
  const key = JSON.stringify(s); if (!force && key === prev && !H.needs()) return false; prev = key; const r = H.render(shown = { ...s, ...c?.cfg }), b = c?.cfg.base || [29, 63, 216];
  const k = r.sky || `rgb(${b})`; if (bg._k !== k) bg.style.background = bg._k = k; const day = c?.day || r.day > .45 && s.night < .5; if (c) c.lit = day; pin.classList.toggle('day', !!day); return true;
}
function full(c, y) {
  const s = stateAt(c, y); s.tx = reveal(c, y); if (c.n === 'street') shine(s); s.yaw += V.yaw; s.tilt += V.tilt; s.zoom += V.zoom;
  if (c.n === 'before') s.mv = 1.4 * mvv() * clamp((y - c.steps[1].top) / (P * .1) + .3); return s;
}
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (document.hidden) return;
  const go1 = (o, t, k, r) => { o += (t - o) * (1 - Math.exp(-dt * r)); return Math.abs(t - o) < k ? t : o; };
  sun.now = go1(sun.now, sun.hour, .004, 7); for (const k in V) V[k] = go1(V[k], VT[k], .0006, 8); if (rebuilt < 1) rebuilt = Math.min(1, rebuilt + dt / 2.4);
  if (cl) { if (H) { const s = client(dt); if (draw(null, s, $('#client'), $('#client .bg'))) pace(dt); } return; }
  const y = scrollY; far(y); let i = 0; while (i < chs.length - 1 && chs[i + 1].top <= y) i++; const C = chs[i], zone = y > C.end + 1 && i < chs.length - 1, A = zone ? chs[i + 1] : C;
  if (zone && H && shotOf !== C) { look(C, C.end); draw(C, full(C, C.end), C.pin, C.bg, 1); H.shot(shot); C.pin.querySelector('.bks').after(shot); shotOf = C; return; } else if (!zone) shotOf = null;
  if (A !== act) { act = A; pos = y; tapped = 0; }
  pos = clamp((pos + (y - pos) * (1 - Math.exp(-dt * 8)) - A.top) / Math.max(1, A.end - A.top)) * (A.end - A.top) + A.top; if (Math.abs(y - pos) < .3) pos = y;
  const S = look(A, pos); if (S.n !== sec) { sec = S.n; if (zone) still(); else Object.assign(VT, { yaw: 0, tilt: 0, zoom: 0 }); cyc = 1.6;  sync(); }
  const nav = zone && y + 40 > C.top + C.e.offsetHeight ? A : zone ? C : A; $('#nav').classList.toggle('day', !!(nav.lit ?? nav.day)); $('#nav').classList.toggle('ong', nav.n === 'elev'); if (!H) return;
  if (!zone) { if (sec === 'hero') { if (playing) ht = (ht + dt) % HT; reel(); } demo(dt); }
  if (draw(A, full(A, pos), A.pin, A.bg)) pace(dt);
}
/* if this phone cannot keep up, draw a little smaller at once instead of stuttering */
function pace(dt) { if (busy) return; if (dt > .023) slow++; if (++frames === 24) { if (slow > 13 && H.lighter()) { H.dirty(); if (!cl) shotOf = null; } frames = slow = 0; } }
const MARK = [0, 1.7, 4.3, 6.1, 10.2];
const bars = $$('.reel i'); function reel() { bars.forEach((b, i) => b.style.setProperty('--p', ht > 15.6 ? 1 - ease((ht - 15.6) / 1.3) : clamp((ht - MARK[i]) / (MARK[i + 1] - MARK[i])))); }
$$('.reel [data-at]').forEach(b => b.addEventListener('click', () => { ht = +b.dataset.at; if (H) H.dirty(); }));
const showPlay = () => { $('#play').classList.toggle('off', !playing); $('#play').setAttribute('aria-label', playing ? 'Pause animation' : 'Play animation'); }; showPlay();
$('#play').addEventListener('click', () => { playing = !playing; showPlay(); });

/* the wall slider moves by itself until a visitor takes it */
let held = 0; const mvv = () => held ? $('#mv').value / 140 : .5 - .5 * Math.cos(wig);
$('#mv').addEventListener('input', () => { held = 1; });

/* ---- choices. Every tap shows at once ---- */
const WALL = [['#1f6f68', 'Peacock'], ['#e0a02c', 'Turmeric'], ['#b4553f', 'Brick'], ['#8fa9bf', 'Sky'], ['#efece4', 'White'], ['#7c8f5c', 'Leaf']], OUT = [['#f4f3ef', 'White'], ['#f3dfb4', 'Sandal'], ['#c9d6c6', 'Sage'], ['#e2b39a', 'Peach'], ['#a9b7c4', 'Blue grey']], TILE = ['marble', 'wood', 'oxide', 'slate', 'athan'], FACE = ['modern', 'classic', 'stone', 'brick', 'arch'];
let cl = null, tapped = 0, cyc = 0; const curId = () => cl ? cl.id : sec.startsWith('h-') ? sec.slice(2) : sec === 'price' ? TYPES[level] : 'duplex', cur = () => H?.home(curId());
const mark = (box, f) => [...box.children].forEach(x => x.setAttribute('aria-pressed', !!f(x))), mark2 = (k, v) => $$(`[data-k=${k}]`).forEach(b => mark(b, x => (x.dataset.v ?? x.dataset.c) === v));
const sync = () => { const p = cur()?.pick; if (p) { mark2('wall', p.wall); mark2('out', p.out); mark2('floor', p.floor); mark2('style', p.style); } };
const ACT = { wall: v => cur().wall(v), out: v => cur().outside(v), floor: v => cur().floor(v), style: v => cur().style(v), face: v => { sun.face = v; sun.on = 1; sun.told = 1; mark2('face', v); } };
function choose(k, v) { if (!H) return; ACT[k](v); sync(); H.dirty(); }
for (const [k, L] of [['wall', WALL], ['out', OUT]]) $$(`[data-k=${k}]`).forEach(box => L.forEach(([c, n]) => { const b = document.createElement('button'); b.style.background = c; b.ariaLabel = b.title = n; b.dataset.c = c; box.append(b); }));
$$('[data-k]').forEach(box => box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; tapped = 1; note(box.dataset.k); choose(box.dataset.k, b.dataset.v ?? b.dataset.c); links(); navigator.vibrate?.(8); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }));
/* until someone taps, the choices change on their own so the visitor sees what can change */
function demo(dt) {
  if (calm || window.D3_TEST) return; if (act.n === 'before' && !held) { wig += dt * 1.5; $('#mv').value = mvv() * 140; }
  if (tapped || !(['inside', 'elev'].includes(sec) || sec.startsWith('h-') || sec === 'price' && act.i === 1)) return; if ((cyc -= dt) > 0) return; cyc = 1.9;
  const p = cur().pick, nx = (L, v) => L[(L.indexOf(v) + 1) % L.length]; if (sec === 'inside') { demo.f = !demo.f; demo.f ? choose('wall', nx(WALL.map(w => w[0]), p.wall)) : choose('floor', nx(TILE, p.floor)); } else choose('style', nx(FACE, p.style));
}

/* ---- drag to turn, pinch or buttons to zoom ---- */
const pts = new Map(); let gap = 0;
const canTurn = () => cl ? cl.tab !== 'plan' : ['hero', 'inside', 'elev', 'rooms', 'street', 'foot'].includes(sec) || sec.startsWith('h-'), orbit = () => cl ? cl.tab === 'home' || cl.tab === 'street' : sec === 'street';
const zoom = d => { VT.zoom = clamp(((VT.zoom + d) + 1.1) / 1.75) * 1.75 - 1.1; };
addEventListener('pointerdown', e => { if (e.button || e.target.closest('a,button,input,.dock,.bar,.tabs,#nav,#mini,#stick,.zoom') || !e.target.closest('.pin') || !canTurn()) return; pts.set(e.pointerId, [e.clientX, e.clientY]); gap = 0; root.style.cursor = 'grabbing'; });
addEventListener('pointermove', e => {
  const p = pts.get(e.pointerId); if (!p) return; const dx = (e.clientX - p[0]) / innerWidth, dy = (e.clientY - p[1]) / innerHeight; pts.set(e.pointerId, [e.clientX, e.clientY]); if (e.pointerType === 'mouse') getSelection()?.removeAllRanges();
  if (pts.size > 1) { const [a, b] = [...pts.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap && orbit()) zoom((gap - g) / 220); gap = g; return; }
  const k = innerWidth < 700 ? 2.6 : 3.6; if (cl?.tab === 'walk') { W.a -= dx * k * .8; W.p = Math.max(-1, Math.min(1, W.p + dy * 2)); return; }
  const lim = sec === 'rooms' && !cl ? 1.1 : 1e9; VT.yaw = Math.max(-lim, Math.min(lim, VT.yaw - dx * k)); if (orbit() && (cl || e.pointerType === 'mouse')) VT.tilt = Math.max(-1.1, Math.min(1.3, VT.tilt + dy * 1.8));
});
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { pts.delete(e.pointerId); gap = 0; root.style.cursor = ''; });
$('#client').addEventListener('wheel', e => { e.preventDefault(); if (orbit()) zoom(e.deltaY * .0012); }, { passive: false });
$$('[data-z]').forEach(b => b.addEventListener('click', () => zoom(+b.dataset.z)));

/* ---- one client's own page ---- */
const SLUG = { 'vihaan-villa': 'duplex', 'lakshmi-nivasam': 'single', 'anvika-heights': 'g2' }, NAME = { duplex: 'hn1', single: 'hn2', g2: 'hn3' };
const btn = (v, t) => { const b = document.createElement('button'); b.dataset.v = v; b.textContent = t; return b; };
const seg = (id, f) => { const box = $(id); box.onclick = e => { const b = e.target.closest('button'); if (b) { mark(box, x => x === b); f(b.dataset.v); } }; };
function names() {
  document.title = cl ? `${tr(NAME[cl.id])}, Design My 3D Home` : 'Design My 3D Home'; if (!cl) return; const d = HOMES[cl.id]; $('#cname').textContent = tr(NAME[cl.id]); spot = ''; label();
  $('#plv').replaceChildren(...[0, ...d.levels.map((_, i) => i + 1)].map(l => btn(l, tr('l' + l)))); $('.lv').hidden = !d.n; mark($('#plv'), x => +x.dataset.v === cl.lv);
  $('#croom').replaceChildren(...[d, ...d.levels].flatMap((v, l) => v.rooms.map((r, i) => [r, l, i])).filter(([r]) => !/Bath|Pooja/.test(r[0])).map(([r, l, i]) => btn(l + ',' + i, tr(r[0])))); tip();
}
function tip() { $('#tip').textContent = tr(matchMedia('(pointer:coarse)').matches ? 'tp1' : 'tp2'); }
function pose(tab) {
  const d = HOMES[cl.id], y = [1.8, 3, 4.3][d.n], S = { main: cl.id, solo: 1 }, f = [30, 34, 40][d.n], Q = o => ({ ...at(d.x, o), ...S });
  if (tab === 'plan') return Q({ ...TOP, ...LINE, rise: 0, fov: 19, oy: .06, my: .04, far: 1.5 });
  if (tab === 'street') return Q({ free: 1, eye: [15, 30, 37], at: [0, y - .6, 5], fov: 50, far: 1.2, street: 1, oy: .05, my: .05, p: { fov: 58, far: 1.15, eye: [18, 34, 40] } });
  return Q({ eye: [15, y + 5, 26], at: [0, cl.roof ? .6 : y, 1], fov: cl.roof ? 30 : f, far: 1.8, oy: .08, my: .05, up: cl.roof ? 0 : 1, p: { far: 2.1 } });
}
function build(t) { // the 2D plan becomes the home
  const k = ease((t - 1.2) / 2), s = lerp(pose('plan'), pose('home'), k); s.plan = clamp(t / 1.3); s.rise = clamp((t - 1.5) / 1.8); s.furn = clamp((t - 2.9) / 1.1); s.up = clamp((t - 3.8) / 1.1); s.paint = clamp((t - 4.5) / 1.8); s.day = ease((s.paint - .1) / .7); s.yaw = -.35 * ease((t - 3) / 4); return s;
}
/* walking */
let W = null; const HIGH = 1.62, held_ = new Set(), stick = [0, 0];
function enter(id) { const w = H.walker(id), d = HOMES[id], m = d.walls.flatMap(q => q[4].filter(o => o[4] === 'main').map(o => [o[0], q[1]]))[0]; W = { w, x: m[0], z: m[1] + 1.75, y: 0, a: 0, p: 0, e: 0 }; W.e = W.y; $('#tip').classList.remove('off'); W.fresh = 1; miniMap(0); }
function room(l, i) { const d = HOMES[cl.id], r = (l ? d.levels[l - 1] : d).rooms[i], [, x0, x1, z0, z1] = r, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; let b = null, bd = -1; /* stand in the free corner that sees the most of the room */
  { const V = (l ? d.levels[l - 1] : d).views, v = V?.[r[0] === 'Hall' ? 'living' : r[0].toLowerCase().replace(' ', '')]; if (v) { const [[ex, , ez], [ax, , az]] = v, n = W.w.near(ex, ez, l); if (n.x > x0 && n.x < x1 && n.z > z0 && n.z < z1) return warp(n, Math.atan2(ax - n.x, -(az - n.z))); } } // a spot chosen by hand, when there is one
  for (const x of [x0 + .45, x1 - .45, cx]) for (const z of [z0 + .45, z1 - .45, cz]) { const n = W.w.near(x, z, l); if (n.x < x0 || n.x > x1 || n.z < z0 || n.z > z1) continue; const q = Math.hypot(n.x - cx, n.z - cz); if (q > bd) { bd = q; b = n; } }
  b ||= W.w.near(cx, cz, l); warp(b, Math.atan2(cx - b.x + (bd < .3 ? 1 : 0), -(cz - b.z))); }
let warpT = 0; function warp(b, a) { $('#veil').style.opacity = 1; clearTimeout(warpT); warpT = setTimeout(() => { Object.assign(W, b); W.e = W.y; if (a !== undefined) { W.a = a; W.p = -.12; } $('#veil').style.opacity = 0; }, window.D3_TEST ? 0 : 240); }
let mapL = -1; function miniMap(l) { mapL = l; const c = $('#mini canvas'), g = c.getContext('2d'), p = H.planCanvas(cl.id, l), k = p.width / 16.4; g.clearRect(0, 0, 480, 600); g.drawImage(p, p.width / 2 - 6.3 * k, p.height / 2 - 7.8 * k, 12.6 * k, 15.75 * k, 0, 0, 480, 600); }
function step(dt) {
  const K = (...k) => k.some(x => held_.has(x)) ? 1 : 0; let f = K('ArrowUp', 'KeyW') - K('ArrowDown', 'KeyS') - stick[1], r = K('KeyD') - K('KeyA') + stick[0]; W.a += (K('ArrowRight') - K('ArrowLeft')) * dt * 1.9; const m = Math.hypot(f, r); 
  if (m > .05) { const v = 2.3 * dt * Math.min(1, m) / m; f *= v; r *= v; const c = Math.cos(W.a), s = Math.sin(W.a); W.w.move(W, f * s + r * c, -f * c + r * s); if (W.fresh) { W.fresh = 0; $('#tip').classList.add('off'); } }
  W.e += (W.y - W.e) * (1 - Math.exp(-dt * 11)); if (Math.abs(W.y - W.e) < .002) W.e = W.y; const l = W.w.lev(W.y); if (l !== mapL) miniMap(l);
  const i = $('#mini i').style; i.left = clamp((W.x + 6.3) / 12.6, 0, 1) * 100 + '%'; i.top = clamp((W.z + 7.8) / 15.75, 0, 1) * 100 + '%'; i.transform = `rotate(${W.a}rad)`;
  if (tour) guide(dt); where(l);
  const d = HOMES[cl.id], c = Math.cos(W.p), E = [d.x + W.x, .4 + W.e + HIGH, W.z]; return { ...st({ eye: E, at: [E[0] + Math.sin(W.a) * c * 4, E[1] + Math.sin(W.p) * 4, E[2] - Math.cos(W.a) * c * 4], fov: 62, inside: 1, door: 1, street: 1, walk: 1 }), main: cl.id, solo: 1 };
}
addEventListener('keydown', e => { if (cl?.tab === 'walk' && /^(Arrow|Key[WASD])/.test(e.code) && !e.ctrlKey && !e.metaKey) { held_.add(e.code); e.preventDefault(); } }); addEventListener('keyup', e => held_.delete(e.code)); addEventListener('blur', () => held_.clear());
{ const s = $('#stick'), k = s.firstElementChild, set = (x, y) => { stick[0] = x; stick[1] = y; k.style.translate = `${x * 34}px ${y * 34}px`; }, mv = e => { const b = s.getBoundingClientRect(); let x = (e.clientX - b.left - b.width / 2) / 44, y = (e.clientY - b.top - b.height / 2) / 44; const m = Math.max(1, Math.hypot(x, y)); set(x / m, y / m); };
  s.addEventListener('pointerdown', e => { s.setPointerCapture(e.pointerId); mv(e); e.preventDefault(); }); s.addEventListener('pointermove', e => { if (s.hasPointerCapture(e.pointerId)) mv(e); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) s.addEventListener(n, () => set(0, 0)); }
$('#mini').addEventListener('click', e => { const b = $('#mini').getBoundingClientRect(); warp(W.w.near((e.clientX - b.left) / b.width * 12.6 - 6.3, (e.clientY - b.top) / b.height * 15.75 - 7.8, mapL)); });

function go(tab, now) {
  const was = cl.tab; cl.tab = tab; held_.clear(); Object.assign(VT, { yaw: 0, tilt: 0, zoom: 0 }); if (tab === 'walk' || was === 'walk') still(); halt();
  mark($('.tabs'), x => x.dataset.c === tab); $$('.copt,.only').forEach(e => e.classList.toggle('on', e.dataset.c === tab)); $('#client .zoom').hidden = tab !== 'home' && tab !== 'street';
  if (tab === 'plan') { cl.lv = 0; H.planLevel(cl.id, 0); mark($('#plv'), x => x.dataset.v === '0'); } if (tab === 'home') { H.planLevel(cl.id, 0); } if (tab === 'walk' && !W) enter(cl.id);
  cl.intro = tab === 'home' && (now || was === 'plan') ? 0 : -1; if (cl.intro < 0) { cl.from = cl.now; cl.to = tab === 'walk' ? null : pose(tab); cl.t = cl.from && !cl.from.walk && cl.to ? 0 : 1; }
}
function client(dt) {
  let s; if (cl.tab === 'walk') s = step(dt); else if (cl.intro >= 0) { cl.intro = Math.min(6.9, cl.intro + (calm ? 9 : dt)); s = build(cl.intro); if (cl.intro >= 6.9) { cl.intro = -1; cl.to = pose('home'); cl.from = cl.now = { ...s }; cl.t = 0; } }
  else { cl.t = Math.min(1, cl.t + dt / 1.4); s = cl.t < 1 ? lerp(cl.from, cl.to, ease(cl.t)) : { ...cl.to }; }
  cl.now = { ...s }; if (s.street > .5) shine(s); if (cl.tab !== 'walk') { s.yaw += V.yaw; s.tilt += V.tilt; s.zoom += V.zoom; } return s;
}
let back = 0;
function route() {
  const [slug, tab, more] = location.hash.slice(1).split('/'), id = SLUG[slug]; if (id && H) {
    if (!cl) back = scrollY; W = null; cl = { id, tab: '', lv: 0, roof: false }; still(); body.classList.add('client'); $('#client').hidden = false; H.home(id); restore(more); $('#roof').setAttribute('aria-pressed', false); mode('room');
    names(); sync(); go(['walk', 'street'].includes(tab) ? tab : 'home', 1); prev = ''; size = ''; $('#client .bks').after(gl); layout();
  } else if (cl) { cl = null; W = null; body.classList.remove('client'); $('#client').hidden = true; halt(); still(); sec = ''; act = shotOf = null; prev = size = was_ = ''; layout(); const t = back || chs.find(c => c.n === 'homes').top; scrollTo({ top: t, behavior: 'instant' }); pos = scrollY; names(); if (H) H.dirty(); }
}
$('.tabs').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.c); };
const mode = m => { mark($('#mode'), x => x.dataset.v === m); $$('.strip').forEach(e => e.classList.toggle('on', e.dataset.m === m)); }; seg('#mode', mode);
seg('#croom', v => { halt(); room(...v.split(',').map(Number)); }); seg('#plv', v => { cl.lv = +v; if (cl.lv) H.planLevel(cl.id, cl.lv); else H.planLevel(cl.id, 0); });
$('#roof').onclick = () => { cl.roof = !cl.roof; $('#roof').setAttribute('aria-pressed', cl.roof); cl.intro = -1; cl.from = cl.now; cl.to = pose('home'); cl.t = 0; if (cl.roof) VT.tilt = Math.max(VT.tilt, .45); };
$('#cback').onclick = e => { e.preventDefault(); history.pushState(null, '', location.pathname + location.search); route(); };
$('#save').onclick = () => { const p = H.planCanvas(cl.id, cl.lv), c = document.createElement('canvas'), n = cl.id, l = cl.lv; c.width = p.width + 160; c.height = p.height + 320; const g = c.getContext('2d'); g.fillStyle = '#1d3fd8'; g.fillRect(0, 0, c.width, c.height); g.drawImage(p, 80, 200); g.fillStyle = '#fff'; g.font = '680 90px "Anek Telugu",sans-serif'; g.fillText(tr(NAME[n]) + (HOMES[n].n ? ', ' + tr('l' + l) : ''), 80, 140); g.font = '500 40px "Anek Telugu",sans-serif'; g.fillText('Design My 3D Home', 80, c.height - 50); c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = Object.keys(SLUG).find(k => SLUG[k] === n) + (l ? '-floor-' + l : '') + '-plan.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9e3); }); };
addEventListener('hashchange', route); addEventListener('popstate', route);

/* ---- the sun: any hour of the day, for a home facing any way ---- */
function shine(s) { if (!sun.on) return; s.hour = sun.now; s.face = sun.face; s.night = .92 * ease((sun.now - 17.5) / 2.1); }
function hours() { const h = Math.round(sun.hour * 4) / 4, m = h % 1 * 60, t = `${(Math.floor(h) + 11) % 12 + 1}:${String(m).padStart(2, 0)} ${h < 12 ? 'AM' : 'PM'}`; $$('.hr').forEach(o => o.textContent = t); $$('.hour').forEach(i => { if (+i.value !== sun.hour) i.value = sun.hour; i.setAttribute('aria-valuetext', t); }); mark2('face', sun.face); }
$$('.hour').forEach(i => i.addEventListener('input', () => { sun.on = 1; sun.hour = +i.value; hours(); }));

/* ---- a guided tour, and the name and size of the room you stand in ---- */
let spot = ''; function where(l) { const d = HOMES[cl.id], v = l ? d.levels[l - 1] : d, i = v.rooms.findIndex(r => W.x > r[1] && W.x < r[2] && W.z > r[3] && W.z < r[4]), k = cl.id + l + i + lang; if (k === spot) return; spot = k; const r = v.rooms[i]; $('#here p').textContent = r ? `${tr(r[0])}, ${ft(r[2] - r[1])} × ${ft(r[4] - r[3])}` : tr(NAME[cl.id]); if (r) { mark($('#croom'), b => b.dataset.v === l + ',' + i); $('#croom [aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'center' }); } }
let tour = null; const label = () => { $('#tour').textContent = tr(tour ? 'halt' : 'tour'); $('#tour').classList.toggle('on', !!tour); };
function halt() { if (tour) { tour = null; label(); } }
function guide(dt) { // a slow look across each room, then on to the next
  tour.t -= dt; if (tour.t <= 0) { if (++tour.i >= tour.L.length) { halt(); enter(cl.id); return; } tour.t = 5.4; const [l, i] = tour.L[tour.i].dataset.v.split(',').map(Number); room(l, i); tour.a = null; return; }
  if (tour.t > 5) return; if (tour.a === null) tour.a = W.a; const q = (5 - tour.t) / 5; W.a = tour.a + .5 * Math.sin(q * 2 * Math.PI); const v = .16 * dt; W.w.move(W, Math.sin(tour.a) * v, -Math.cos(tour.a) * v);
}
$('#tour').onclick = () => { if (tour) return halt(); tour = { L: [...$('#croom').children].filter(b => { const [l, i] = b.dataset.v.split(','), d = HOMES[cl.id]; return (+l ? d.levels[l - 1] : d).rooms[i][0] !== 'Car porch'; }), i: -1, t: 0, a: null }; $('#tip').classList.add('off'); label(); };
addEventListener('pointerdown', e => { if (tour && !e.target.closest('.cdock,.ctop')) halt(); }, true); addEventListener('keydown', e => { if (/^(Arrow|Key[WASD])/.test(e.code)) halt(); });

/* ---- what the visitor chose goes with them: into the message, the shared link and the photo ---- */
const chosen = {}; function note(k) { const id = curId(); if (k !== 'face') (chosen[id] ||= new Set()).add(k); if (!kind) $('#fh').selectedIndex = TYPES.indexOf(id); }
function picks() { const id = TYPES[$('#fh').selectedIndex], c = chosen[id], p = H?.home(id).pick, L = [], nm = (A, v) => tr(A.find(x => x[0] === v)?.[1] ?? ''); if (c && p) { if (c.has('style')) L.push(tr(['e1', 'e2', 'e3', 'e5', 'e6'][FACE.indexOf(p.style)])); if (c.has('out')) L.push(nm(OUT, p.out)); if (c.has('wall')) L.push(nm(WALL, p.wall)); if (c.has('floor')) L.push(tr('f' + (TILE.indexOf(p.floor) + 1))); } if (sun.told) L.push(tr('facing').replace('#', tr({ east: 'd1', west: 'd2', north: 'd3', south: 'd4' }[sun.face]))); return L.filter(Boolean).join(', '); }
const SITE = 'https://designmy3dhome.github.io/', slugOf = id => Object.keys(SLUG).find(k => SLUG[k] === id);
const link = () => { const p = cur().pick; return SITE + '#' + [slugOf(cl.id), cl.tab, [p.style, p.out.slice(1), p.wall.slice(1), p.floor, sun.on ? sun.face + '-' + sun.hour.toFixed(1) : ''].filter(Boolean).join('-')].join('/'); };
function restore(more) { if (!more) return; const [s, o, w, f, face, h] = more.split('-'), k = cur(); if (FACE.includes(s)) k.style(s); if (OUT.some(x => x[0] === '#' + o)) k.outside('#' + o); if (WALL.some(x => x[0] === '#' + w)) k.wall('#' + w); if (TILE.includes(f)) k.floor(f); if (['east', 'west', 'north', 'south'].includes(face) && +h >= 6.5 && +h <= 20.5) { sun.on = 1; sun.face = face; sun.hour = sun.now = +h; hours(); } }
let toastT = 0; const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 2200); };
$('#cshare').onclick = async () => { const url = link(), text = tr(NAME[cl.id]) + ', Design My 3D Home'; try { if (navigator.share) await navigator.share({ title: text, text, url }); else { await navigator.clipboard.writeText(url); toast(tr('copied')); } } catch (e) { if (e.name !== 'AbortError') prompt_(url); } };
const prompt_ = url => { const i = document.createElement('textarea'); i.value = url; body.append(i); i.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { } i.remove(); toast(ok ? tr('copied') : url); };
$('#cphoto').onclick = () => { // the picture on screen, with the logo under it
  const r = H.render(shown), w = gl.width, h = gl.height, b = Math.round(Math.min(w, h) * .13), c = document.createElement('canvas'), g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, h); c.width = w; c.height = h + b;
  const S = [...r.sky.matchAll(/(rgb\([^)]*\)) (-?[\d.]+)%/g)].map(m => [m[1], +m[2]]), lo = Math.min(0, ...S.map(s => s[1])), hi = Math.max(100, ...S.map(s => s[1])); let sky = '#1d3fd8'; if (S.length) { sky = g.createLinearGradient(0, h * lo / 100, 0, h * hi / 100); S.forEach(([k, p]) => sky.addColorStop((p - lo) / (hi - lo), k)); }
  g.fillStyle = sky; g.fillRect(0, 0, w, h); g.drawImage(gl, 0, 0); g.fillStyle = '#1d3fd8'; g.fillRect(0, h, w, b); const k = b * .62 / 87.22; g.save(); g.translate(b * .35, h + b * .19); g.scale(k, k); const F = { a: '#ffffff', b: '#ffb21a', c: '#ffd166', d: '#c26a00', e: '#8f4700' }; $$('#mark path').forEach(p => { g.fillStyle = F[p.getAttribute('class')]; g.fill(new Path2D(p.getAttribute('d'))); }); g.restore();
  g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.font = `680 ${b * .34}px "Anek Telugu",sans-serif`; g.fillText('Design My 3D Home', b * 1.25, h + b * .55);
  c.toBlob(async B => { const n = slugOf(cl?.id || 'duplex') + '.jpg', f = new File([B], n, { type: 'image/jpeg' }); if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } } const a = document.createElement('a'); a.href = URL.createObjectURL(B); a.download = n; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9e3); }, 'image/jpeg', .92);
};
$('#want').onclick = e => { e.preventDefault(); note('style'); links(); words(); history.pushState(null, '', location.pathname + location.search); back = 1; route(); jump('contact'); };
const farE = $('#far'); let farK = -1; function far(y) { const k = Math.round(y / Math.max(1, chs.at(-1).end) * 500) / 500; if (k !== farK) farE.style.transform = `scaleX(${farK = k})`; }
label();

/* ---- moving around ---- */
const jump = (n, q = 0) => { for (const c of chs) for (const s of c.steps) if (s.n === n) scrollTo({ top: s.top + s.h * q, behavior: 'instant' }); pos = scrollY; };
const TO = { top: ['hero'], homes: ['h-single'], price: ['price'], contact: ['contact'] };
$$('a[href^="#"]').forEach(a => { const t = TO[a.getAttribute('href').slice(1)]; if (t && a.id !== 'cback') a.addEventListener('click', e => { e.preventDefault(); jump(...t); }); });
$$('.plans button').forEach(b => b.addEventListener('click', () => jump('price', [0, .5, .92][b.dataset.i])));
$$('#lvl button').forEach(b => b.addEventListener('click', () => { floors(+b.dataset.f); navigator.vibrate?.(8); }));
$$('.pickh [data-h]').forEach(b => b.addEventListener('click', () => { tapped = 0; jump('h-' + b.dataset.h, b.dataset.h === 'single' ? 0 : .3); }));

/* ---- start ---- */
setLang(store('d3-lang') === 'te' ? 'te' : 'en'); addEventListener('resize', layout); layout(); chs.forEach(c => look(c, c.top)); tip(); hours();
const boot = () => {
  try { chs[0].pin.querySelector('.bks').after(gl); H = Home3D(gl, window.D3_TEST || {}); was_ = ''; layout(); words(); sync(); prev = ''; route(); if (window.D3_TEST) { H.warm.forEach(f => f()); gl.classList.add('on'); } else ready(); }
  catch (err) { console.error(err); H = null; $('#draft').remove(); root.classList.add('nogl'); }
  if (!H && !window.D3_TEST) requestAnimationFrame(frame);
};
/* the graphics chip prepares in the background, then the picture fades in. The rest is made in small pieces between frames */
function ready() {
  Promise.race([H.compile(), new Promise(r => setTimeout(r, 5000))]).catch(() => { }).then(() => { requestAnimationFrame(t => { last = t; frame(t); gl.classList.add('on'); const d = $('#draft'); d.classList.add('off'); setTimeout(() => d.remove(), 900); }); const job = H.prepare(); busy = true;
    let wait = 0; const go = () => { const t = performance.now(), calm_ = t - scrolled > 160 && !pts.size; if (calm_ || wait !== 2) do { const r = job.next(); wait = r.value; if (r.done) { busy = false; frames = slow = 0; return; } if (wait) break; } while (performance.now() - t < (calm_ ? 5 : 1)); setTimeout(go, 24); }; setTimeout(go, 700); });
}
Promise.race([document.fonts?.load ? Promise.all([document.fonts.load('680 38px "Anek Telugu"', 'Living'), document.fonts.load('680 38px "Anek Telugu"', 'ఇల్లు')]).catch(() => { }) : 0, new Promise(r => setTimeout(r, 1800))]).then(() => setTimeout(() => { fit(); boot(); }, 30));
if (window.D3_TEST) Object.assign(window.D3_TEST, { jump, choose, go: t => go(t), walker: () => W, mk: i => H.walker(i), view: V, step(t, intro) { if (t !== undefined) ht = t; if (cl) { if (intro !== undefined) cl.intro = intro; else if (cl.intro >= 0) cl.intro = 6.9; cl.t = 1; } Object.assign(V, VT); sun.now = sun.hour; rebuilt = 1; prev = ''; const p = playing; playing = false; const q = requestAnimationFrame; window.requestAnimationFrame = () => 0; pos = scrollY; frame(performance.now()); frame(performance.now()); pos = scrollY; frame(performance.now()); if (cl && cl.t < 1) { cl.t = 1; frame(performance.now()); } window.requestAnimationFrame = q; playing = p; } });
}
