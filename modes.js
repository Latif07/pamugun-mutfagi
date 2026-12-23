// Market shopping and kitchen decoration. Uses the helpers declared in index.html.
const NUMBER_WORDS = ['', 'bir', 'iki', 'üç'];
const PRODUCE = ['tomato', 'onion', 'pepper', 'parsley', 'egg', 'milk', 'cheese', 'date', 'olive', 'walnut', 'banana', 'grape', 'corn', 'strawberry'];

function market() {
  const stall = shuffle(PRODUCE.slice()).slice(0, 6);
  const wanted = shuffle(stall.slice()).slice(0, 3).map(key => ({key, need: 1 + Math.floor(Math.random() * 3), got: 0}));
  run = {market: true, mistakes: 0};
  screen(`<h2>${art('basket', 44)} Pazar</h2><div class="bubble">Listedekileri sepete koyalım</div>
    <div class="list">${wanted.map(w => `<div class="item" id="w-${w.key}">${art(w.key, 52)}<b>${w.need}</b></div>`).join('')}</div>
    <div class="choices">${stall.map(k => `<button class="card" id="m-${k}"><b>${art(k)}</b>${NAMES[k]}</button>`).join('')}</div>
    <div class="basket" id="basket">${art('basket')}</div><button class="big" id="hear">${art('ear')} Listeyi dinle</button>`, 'bazaar');
  const readList = asked => say(wanted.map(w => `${NUMBER_WORDS[w.need]} ${NAMES[w.key]}`).join(', ') + ' alalım', asked === true);
  readList();
  on('hear', readList);
  stall.forEach(k => on('m-' + k, () => {
    const w = wanted.find(x => x.key === k);
    if (!w || w.got === w.need) { if (wanted.some(x => x.got < x.need)) { run.mistakes++; oops($('m-' + k), w ? 'Bundan yeter!' : 'Bu listede yok!'); } return; }
    w.got++; beep(500 + w.got * 150); fly(k, $('m-' + k), $('basket')); say(NUMBER_WORDS[w.got]);
    $('basket').insertAdjacentHTML('beforeend', art(k));
    $('w-' + k).querySelector('b').textContent = w.need - w.got || '✓';
    if (wanted.every(x => x.got === x.need)) later(marketDone, 800);
  }));
}
function marketDone() {
  if (!run) return;
  const stars = run.mistakes === 0 ? 3 : run.mistakes < 3 ? 2 : 1;
  snackBreak(stars);
}
function marketReward(stars) {
  save.stars += stars; store(); run = null;
  screen(`<h1>${art('star', 52).repeat(stars)}</h1>${chefs()}<div class="bubble">Alışveriş tamam. Hayırlı işler!</div>
    <button class="big" id="again">Yine pazara</button><button class="big" id="hub">Ana sayfa</button>`, 'party');
  confetti();
  say('Alışveriş tamam. Aferin!');
  on('again', market); on('hub', start);
}

// Each decoration opens once the player has collected `stars`; nothing is bought or spent.
const DECOR = [
  {slot: 'wall', id: 'peach', name: 'Şeftali duvar', stars: 0, color: '#ffdcc2'},
  {slot: 'wall', id: 'mint', name: 'Nane duvar', stars: 6, color: '#cdeedc'},
  {slot: 'wall', id: 'sky', name: 'Gök duvar', stars: 18, color: '#cfe4ff'},
  {slot: 'rug', id: 'rug', name: 'Kilim', stars: 3},
  {slot: 'plant', id: 'plant', name: 'Lale saksısı', stars: 9},
  {slot: 'lamp', id: 'lamp', name: 'Fener', stars: 12},
  {slot: 'picture', id: 'picture', name: 'Cami tablosu', stars: 15},
  {slot: 'cushion', id: 'cushion', name: 'Pamuk minderi', stars: 21},
  {slot: 'shelf', id: 'shelf', name: 'Çaydanlık rafı', stars: 27},
];
const place = (key, x, y, size) => `<g transform="translate(${x} ${y})">${art(key, size)}</g>`;

function room() {
  const has = save.kitchen || {};
  const wall = DECOR.find(d => d.slot === 'wall' && d.id === has.wall);
  return `<svg class="room" viewBox="0 0 360 250" role="img" aria-label="Mutfağım">
    <rect width="360" height="250" rx="20" fill="${wall ? wall.color : '#fff6e6'}"/><rect y="185" width="360" height="65" rx="12" fill="#d9a066"/>
    <g stroke="#5a3a2e" stroke-width="3"><rect x="135" y="25" width="90" height="70" rx="8" fill="#9fd0ff"/><path d="M180 25v70M135 60h90" fill="none"/></g>
    ${has.rug ? '<g stroke="#5a3a2e" stroke-width="3"><ellipse cx="180" cy="222" rx="125" ry="22" fill="#c0392b"/><ellipse cx="180" cy="222" rx="90" ry="13" fill="#f7c948"/></g>' : ''}
    ${has.picture ? '<rect x="28" y="28" width="72" height="66" rx="6" fill="#fff" stroke="#a9713f" stroke-width="6"/>' + place('mosque', 36, 33, 56) : ''}
    ${has.lamp ? place('lantern', 262, 0, 72) : ''}
    ${has.shelf ? '<rect x="245" y="120" width="100" height="10" rx="4" fill="#a9713f"/>' + place('teapot', 270, 76, 52) : ''}
    ${has.plant ? place('tulip', 6, 130, 70) + '<path d="M22 180h38l-6 32H28z" fill="#e07a4f" stroke="#5a3a2e" stroke-width="3"/>' : ''}
    ${has.cushion ? '<ellipse cx="262" cy="212" rx="46" ry="14" fill="#8e5ea2" stroke="#5a3a2e" stroke-width="3"/>' : ''}
    ${place('beyza', 100, 96, 122)}${place('cat', 222, 134, 82)}
  </svg>`;
}
function kitchen(message = 'Mutfağını süsle!') {
  run = null;
  const has = save.kitchen = save.kitchen || {};
  screen(`${room()}<div class="bubble" id="note">${message}</div><div class="choices">${DECOR.map((d, i) => {
    const open = save.stars >= d.stars, used = has[d.slot] === d.id;
    return `<button class="card decor${used ? ' used' : ''}${open ? '' : ' locked'}" id="k${i}">${d.name}<small>${open ? (used ? '✓' : '') : art('lock') + ' ' + d.stars + ' ' + art('star')}</small></button>`;
  }).join('')}</div>`);
  DECOR.forEach((d, i) => on('k' + i, () => {
    if (save.stars < d.stars) { const text = `${d.stars} yıldız toplayınca açılır`; $('note').textContent = text; oops($('k' + i), text, 'lock'); say(text); return; }
    has[d.slot] = has[d.slot] === d.id ? null : d.id;
    store(); beep(880); say(d.name);
    const y = scrollY; kitchen(has[d.slot] ? 'Çok güzel oldu!' : 'Kaldırdık.'); scrollTo(0, y);
  }));
}
