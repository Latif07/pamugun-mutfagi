// Scenery, cooking vessels, motion effects and synthesized sounds.
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const svg = (box, body, cls = '', ratio = 'xMidYMid meet') =>
  `<svg class="${cls}" viewBox="${box}" preserveAspectRatio="${ratio}" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

// ---------- Backgrounds ----------
const spread = (count, fn) => Array.from({length: count}, (_, i) => fn(i)).join('');

const skyline = tone => svg('0 0 400 120', bare(
  `<g fill="${tone}">` +
  spread(9, i => `<rect x="${i * 48 - 8}" y="${86 - (i % 3) * 10}" width="40" height="${40 + (i % 3) * 10}" rx="3"/>`) +
  '<rect y="100" width="400" height="20"/>' +
  '<path d="M140 100V70h120v30zM150 70q0-44 50-44t50 44z"/><path d="M122 100V34l5-20 5 20v66zM268 100V34l5-20 5 20v66z"/><circle cx="200" cy="22" r="4"/><rect x="198" y="10" width="4" height="14"/></g>' +
  spread(14, i => `<rect x="${12 + i * 28}" y="${100 + (i % 2) * 6}" width="6" height="8" rx="3" fill="#ffd45c"/>`)), 'skyline', 'xMidYMax slice');

const bunting = () => svg('0 0 400 44', line('M0 6q100 26 200 6t200 0', '#8a4f1e', 2) + spread(13, i => {
  const x = 8 + i * 31, y = 9 + Math.round(9 * Math.abs(Math.sin(i * .5)));
  return shape(`M${x} ${y}h20l-10 22z`, g(['red', 'yellow', 'teal', 'pink', 'blue'][i % 5]));
}), 'bunting', 'xMidYMin slice');

const lanterns = () => `<div class="hang">${[40, 92, 58].map((drop, i) => `<span style="--drop:${drop}px;--d:${i * .7}s">${art('lantern', '100%')}</span>`).join('')}</div>`;

const nightSky = () => `<div class="twinkles">${spread(28, i => `<i style="left:${(i * 37) % 100}%;top:${(i * 23) % 62}%;--d:${(i % 7) * .4}s;--s:${3 + i % 4}px"></i>`)}</div><div class="crescent">${art('moon', '100%')}</div>`;

const SCENES = {
  home: () => '<div class="floorboards"></div>' + bunting(),
  cook: () => '<div class="counter"></div>' + bunting(),
  bazaar: () => '<div class="clouds"></div><div class="awning"></div>' + skyline('#7fb8d8') + '<div class="cobbles"></div>',
  iftar: () => nightSky() + skyline('#3b2466') + lanterns(),
  sahur: () => nightSky() + skyline('#121a4a') + lanterns(),
  party: () => '<div class="rays"></div>' + bunting(),
};

let currentScene = '';
function scene(name) {
  if (name === currentScene) return;
  currentScene = name;
  const bg = document.getElementById('bg');
  bg.className = 'bg-' + name;
  bg.innerHTML = SCENES[name]();
}

// Arched window with an evening view, the backdrop of the home screen.
function windowView() {
  return svg('0 0 300 200',
    '<path d="M30 200V100q0-92 120-92t120 92v100z" fill="#ffb95e"/>' +
    bare('<path d="M36 200V102q0-86 114-86t114 86v98z" fill="#6fc3f2"/><path d="M36 122h228v78H36z" fill="#ffd9a0"/><circle cx="150" cy="128" r="56" fill="#ffe9b0" opacity=".7"/>' +
      '<g fill="#8a5bb5"><path d="M92 170v-30h116v30zM104 140q0-42 46-42t46 42z"/><path d="M76 170v-64l6-20 6 20v64zM212 170v-64l6-20 6 20v64z"/><path d="M36 170q30-24 60 0zM204 170q30-24 60 0z"/></g>') +
    `<g transform="translate(196 34)">${art('moon', 42)}</g><g transform="translate(70 46)">${art('star', 16)}</g><g transform="translate(108 30)">${art('star', 11)}</g>` +
    line('M150 16v82M36 108h56M208 108h56', '#ffb95e', 6) +
    shape('M14 12q56-4 66 8q-8 70-50 100q10 46-4 80H10z', g('red')) + shape('M286 12q-56-4-66 8q8 70 50 100q-10 46 4 80h16z', g('red')) +
    shape('M20 116q14-6 24 2l-4 12q-10-6-18-2zM280 116q-14-6-24 2l4 12q10-6 18-2z', g('gold')) +
    shape('M6 6h288v14H6z', g('wood')), 'window');
}

const chefs = (pose = 'wave', extra = '', who = helper()) => `<div class="friends"><span class="bob" id="eater" role="img" aria-label="${PEOPLE[who].name}">${figure(who, pose)}</span>${extra}<button class="pet bob" aria-label="${PETS[myPet()].acc} sev">${petPicture('100%')}</button></div>`;

// ---------- Vessels: a 200x150 drawing with a mouth the ingredients drop into ----------
const flames = () => `<g class="flames">${spread(5, i => `<g transform="translate(${48 + i * 21} 126)"><g class="flame">${art('fire', 26)}</g></g>`)}</g>`;
const liquid = fill => `<ellipse id="liquid" cx="100" cy="58" rx="62" ry="17" fill="${fill || '#5d6b80'}"/>`;
const VESSELS = {
  pot: fill => shape('M40 136h120l8 12H32z', g('dark')) +
    line('M30 74q-24 2-20 22t24 14M170 74q24 2 20 22t-24 14', INK, 13) + line('M30 74q-24 2-20 22t24 14M170 74q24 2 20 22t-24 14', '#ee8a3c', 7) +
    shape('M26 56h148v44q0 36-40 36H66q-40 0-40-36z', g('teal')) + shape('M30 98q70 16 140 0l-2 10q-68 16-136 0z', g('cream')) +
    oval(100, 56, 76, 23, g('gold')) + liquid(fill) + shine(46, 88, 6, 18, 12) + flames(),
  pan: fill => shape('M40 136h120l8 12H32z', g('dark')) + line('M168 80l28-18', INK, 17) + line('M168 80l28-18', '#a4622c', 11) +
    shape('M16 66h168q-8 62-60 62H76q-52 0-60-62z', g('dark')) + oval(100, 66, 84, 27, g('steel')) + `<ellipse id="liquid" cx="100" cy="68" rx="68" ry="19" fill="${fill || '#5d6b80'}"/>` + shine(46, 98, 6, 13, 40) + flames(),
  bowl: fill => shape('M10 130h180v10q0 8-8 8H18q-8 0-8-8z', g('wood')) + shape('M22 58h156q-6 78-78 78T22 58z', g('red')) +
    line('M30 82q70 22 140 0', '#ffd45c', 5) + oval(100, 58, 80, 24, g('cream')) + liquid(fill || '#e9c690') + shine(46, 90, 6, 17, 30),
  board: fill => shape('M10 70q90-30 180 0l6 50q-96 36-192 0z', g('wood')) + line('M30 112q70 20 140 0', '#8a4f1e', 3) +
    `<ellipse id="liquid" cx="100" cy="82" rx="72" ry="30" fill="${fill || '#d79a55'}"/>` + shine(44, 70, 16, 5, -12),
  tray: fill => oval(100, 108, 94, 32, g('blue')) + oval(100, 98, 94, 30, g('white')) + `<ellipse id="liquid" cx="100" cy="96" rx="76" ry="22" fill="${fill || '#d5ecfb'}"/>` + shine(46, 88, 14, 4, -10),
};
const COOKWARE = {soup: 'pot', pide: 'bowl', gullac: 'tray', borek: 'board', menemen: 'pan', manti: 'pot', kofte: 'pan',
  sutlac: 'pot', couscous: 'pot', koshari: 'pot', nasi: 'pan', hummus: 'bowl', plov: 'pot'};
const FILLS = {oil: '#f7cb3d', onion: '#eab368', lentil: '#ef7424', water: '#8fd0f5', flour: '#fbeccb', yeast: '#eed9a8', egg: '#f7b42c', milk: '#fffaf0',
  sheet: '#ffe9bd', meat: '#a9503a', rice: '#fdf3d8', carrot: '#f08a2c', chickpea: '#e3b766', yogurt: '#fffdf8',
  tahini: '#d9b77a', pasta: '#f2c35c', semolina: '#f4cf62', garlic: '#f3e9d2', lemon: '#f4e27a', cheese: '#fff0c4', pepper: '#c4a62e', tomato: '#e2492f', butter: '#ffe27a', cornflour: '#f6cf4a', kadayif: '#e8b25a', wheat: '#e0b56a'};

function vessel(dishId, added) {
  const kind = COOKWARE[dishId] || DISHES.find(d => d.id === dishId).ware;
  let fill = added.map(k => FILLS[k]).filter(Boolean).pop();
  if (dishId === 'soup' && added.includes('lentil')) fill = FILLS.lentil;
  return svg('0 0 200 150', VESSELS[kind](fill), 'vessel');
}

// Low round floor table (sofra) with an embroidered cloth.
const sofra = () => svg('0 0 300 150',
  bare('<ellipse cx="150" cy="134" rx="140" ry="13" fill="#3a1208" opacity=".25"/>') +
  shape('M52 90l-10 46h22l8-40zM248 90l10 46h-22l-8-40z', g('brown')) +
  shape('M6 64v14c0 26 64 46 144 46s144-20 144-46V64z', g('red')) + line('M12 90q138 58 276 0', '#ffd45c', 4) +
  spread(11, i => dot(30 + i * 24, 92 + Math.round(24 * Math.sin((i + .4) / 11 * Math.PI)), 4, '#fff')) +
  oval(150, 64, 144, 52, g('wood')) + oval(150, 62, 126, 43, g('cream')) + line('M36 62a114 36 0 1 0 228 0a114 36 0 1 0-228 0', '#e2a85a', 2.5), 'sofra', 'none');

// ---------- Motion ----------
function fxNode(html, cls, x, y) {
  const el = document.createElement('div');
  el.className = 'fx ' + cls;
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  el.innerHTML = html;
  document.getElementById('fx').appendChild(el);
  return el;
}
const centre = el => { const r = el.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width}; };

// A copy of a drawing arcs from one element into another.
function fly(key, from, to) {
  if (calm() || !from || !to) return;
  const a = centre(from), b = centre(to), size = Math.max(48, a.w * .8);
  const el = fxNode(art(key, size), 'flyer', a.x - size / 2, a.y - size / 2);
  const dx = b.x - a.x, dy = b.y - a.y;
  el.animate([
    {transform: 'translate(0,0) scale(1) rotate(0)'},
    {transform: `translate(${dx * .5}px,${Math.min(dy, 0) - 90}px) scale(1.35) rotate(180deg)`, offset: .5},
    {transform: `translate(${dx}px,${dy}px) scale(.55) rotate(360deg)`},
  ], {duration: 480, easing: 'ease-in-out', fill: 'forwards'}).onfinish = () => { el.remove(); sparkle(to, 6); };
}

function sparkle(target, count = 9) {
  if (calm() || !target) return;
  const c = centre(target);
  for (let i = 0; i < count; i++) {
    const el = fxNode(art('star', 14 + (i % 3) * 8), 'spark', c.x - 10, c.y - 10);
    const angle = i / count * Math.PI * 2, far = 50 + (i % 3) * 26;
    el.style.setProperty('--x', Math.cos(angle) * far + 'px');
    el.style.setProperty('--y', Math.sin(angle) * far + 'px');
    setTimeout(() => el.remove(), 750);
  }
}

function confetti(count = 70) {
  if (calm()) return;
  const colors = ['#ff4d5e', '#ffd21f', '#23c4a8', '#4a8cff', '#c25cf0', '#ff8a1f'];
  for (let i = 0; i < count; i++) {
    const el = fxNode('', 'confetto', Math.random() * innerWidth, -20);
    el.style.background = colors[i % colors.length];
    el.style.setProperty('--x', (Math.random() * 120 - 60) + 'px');
    el.style.animationDuration = 1.8 + Math.random() * 1.6 + 's';
    el.style.animationDelay = Math.random() * .8 + 's';
    setTimeout(() => el.remove(), 4500);
  }
}
const clearFx = () => { document.getElementById('fx').innerHTML = ''; };

// Wrong choice: readable with the sound off. The card shakes and gets a cross, and Pamuk
// pops up showing what was picked and what is needed instead.
function oops(target, text, wanted) {
  sfx('oops');
  try { navigator.vibrate?.(90); } catch (e) {}
  if (target) {
    target.classList.remove('wrong'); void target.offsetWidth; target.classList.add('wrong');
    setTimeout(() => target.classList.remove('wrong'), 1100);
  }
  document.querySelector('.toast')?.remove();
  text = tr(text);
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.innerHTML = `<span class="who">${petPicture('100%')}</span><span><b>${text}</b>${wanted ? `<span class="need">${art(wanted, '100%')}</span>` : ''}</span>`;
  document.getElementById('fx').appendChild(el);
  setTimeout(() => el.remove(), 1800);
}

// Three bites at the eater's mouth with crumbs, then a happy face and floating hearts.
const BITE = 420;
function munch(eater, icon) {
  const show = pose => { if (eater.isConnected) eater.innerHTML = figure('beyza', pose); };
  show('eat');
  const box = eater.getBoundingClientRect(), x = box.left + box.width / 2, y = box.top + box.height * .68;
  const size = box.width * .42;
  const food = calm() ? null : fxNode(art(icon, size), 'bitefood', x - size / 2, y - size / 2);
  [0, 1, 2].forEach(bite => setTimeout(() => {
    if (!eater.isConnected) return food?.remove();
    sfx('munch');
    if (!food) return;
    food.style.transform = `scale(${[.8, .55, .3][bite]})`;
    for (let i = 0; i < 5; i++) {
      const crumb = fxNode('', 'crumb', x + (i - 2) * 9, y);
      crumb.style.setProperty('--x', (i - 2) * 14 + 'px');
      setTimeout(() => crumb.remove(), 600);
    }
  }, bite * BITE));
  setTimeout(() => {
    food?.remove();
    if (!eater.isConnected) return;
    show('happy'); sfx('yay');
    if (calm()) return;
    for (let i = 0; i < 6; i++) {
      const heart = fxNode(art('heart', 18 + (i % 3) * 7), 'heartfx', x + (i - 2.5) * box.width * .13, box.top + box.height * .3);
      heart.style.animationDelay = i * 90 + 'ms';
      setTimeout(() => heart.remove(), 1700);
    }
  }, 3 * BITE);
}

// ---------- Sounds ----------
const LOUDNESS = .4;
let audio = null;
function tone(freq, {at = 0, len = .22, type = 'sine', vol = .14, to = 0} = {}) {
  if (save.mute) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    const t = audio.currentTime + at, o = audio.createOscillator(), v = audio.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
    v.gain.setValueAtTime(.001, t);
    v.gain.exponentialRampToValueAtTime(vol * LOUDNESS, t + .015);
    v.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(v).connect(audio.destination);
    o.start(t);
    o.stop(t + len + .02);
  } catch (e) {}
}
const SOUNDS = {
  tap: () => tone(420, {to: 720, len: .1}),
  plop: () => { tone(600, {to: 180, len: .18}); tone(880, {at: .2, type: 'triangle'}); tone(1320, {at: .3, type: 'triangle'}); },
  oops: () => tone(230, {to: 150, len: .28, type: 'triangle'}),
  meow: () => { tone(620, {to: 920, len: .18, type: 'triangle'}); tone(920, {at: .17, to: 520, len: .32, type: 'triangle'}); },
  yay: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, {at: i * .11, len: .3, type: 'triangle'})),
  munch: () => { tone(190, {to: 90, len: .09, type: 'square', vol: .09}); tone(320, {at: .1, to: 140, len: .08, type: 'triangle'}); },
  chime: () => [523, 659, 784].forEach((f, i) => tone(f, {at: i * .18, len: .6})),
};
function sfx(name) { SOUNDS[name](); }
function beep(freq) { tone(freq, {type: 'triangle'}); }

document.addEventListener('click', e => {
  const pet = e.target.closest('.pet');
  if (pet) { petVoice(); sparkle(pet, 7); }
});
