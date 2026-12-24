// The child's own table: its shape, its cloth and which of the cooked dishes stand on it.
const TABLE_SHAPES = {
  round: {name: 'Yuvarlak', d: 'M50 2C78 2 98 13 98 25S78 48 50 48S2 37 2 25S22 2 50 2z'},
  square: {name: 'Köşeli', d: 'M12 3h76q10 0 10 10v24q0 10-10 10H12Q2 47 2 37V13Q2 3 12 3z'},
  flower: {name: 'Çiçek', d: 'M14 10Q22-2 32 6Q41-3 50 5Q59-3 68 6Q78-2 86 10Q101 13 94 25Q101 37 86 40Q78 52 68 44Q59 53 50 45Q41 53 32 44Q22 52 14 40Q-1 37 6 25Q-1 13 14 10z'},
  star: {name: 'Yıldızlı', d: 'M50 1L63 8L84 5L87 16L99 25L87 34L84 45L63 42L50 49L37 42L16 45L13 34L1 25L13 16L16 5L37 8z'},
};
const CLOTHS = {
  sun: {name: 'Sarı', base: '#ffe27a', extra: ''},
  check: {name: 'Kırmızı kareli', base: '#fff', extra: '<path d="M0 0h5v10H0zM0 0h10v5H0z" fill="#ff5a4d" opacity=".45"/>'},
  dots: {name: 'Pembe puantiyeli', base: '#ffb9d2', extra: '<circle cx="3" cy="3" r="1.8" fill="#fff"/><circle cx="8" cy="8" r="1.8" fill="#fff"/>'},
  stripes: {name: 'Mavi çizgili', base: '#bfe3ff', extra: '<path d="M0 0h4v10H0z" fill="#4aa9ff" opacity=".55"/>'},
  mint: {name: 'Yeşil', base: '#b8edc4', extra: '<path d="M5 2l1 2.500 2.500.500-2 1.700.500 2.600L5 8 3 9.300l.500-2.600-2-1.700L4 4.500z" fill="#fff"/>'},
  gold: {name: 'Yaldızlı', gems: 8, base: '#f6c445', extra: '<path d="M5 1l1.2 3 3 .3-2.3 2 .7 3L5 7.700 2.400 9.300l.7-3-2.300-2 3-.3z" fill="#fff3b0"/>'},
  wood: {name: 'Ahşap', base: '#d9a066', extra: '<path d="M0 3q5-2 10 0M0 8q5 2 10 0" stroke="#a9683f" fill="none" stroke-width=".7"/>'},
};
const BACKDROPS = {sky: 'Gökyüzü', pink: 'Pembe', mint: 'Nane', lilac: 'Lila', night: 'Yıldızlı gece', garden: 'Çimenlik', kitchen: 'Mutfak', eid: 'Bayram odası', snow: 'Karlı pencere'};
const WALL_PRICES = {eid: {coins: 60}, snow: {gems: 10}};
const myBackdrop = () => BACKDROPS[save.backdrop] ? save.backdrop : 'sky';
// The colour only shows on the home screen; the style sheet reads this mark.
const paintBackdrop = () => { document.getElementById('bg').dataset.backdrop = myBackdrop(); };
const myTable = () => ({shape: TABLE_SHAPES[save.table?.shape] ? save.table.shape : 'round', cloth: CLOTHS[save.table?.cloth] ? save.table.cloth : 'sun'});
// Drawn stretched behind the plates, so the pattern is kept small in the drawing's own units.
function tabletop({shape, cloth} = myTable()) {
  const c = CLOTHS[cloth], id = 'pattern-' + cloth;
  return `<svg class="tabletop" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="${id}" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="${c.base}"/>${c.extra}</pattern></defs>
    <path d="${TABLE_SHAPES[shape].d}" fill="url(#${id})" stroke="#8a4a26" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`;
}

function setTable() {
  run = null;
  const now = myTable(), food = waiting();
  const choice = (kind, id, part, name) => `<button class="tablepick${now[kind] === id ? ' used' : ''}" id="${kind}-${id}" aria-label="${name}">${tabletop(part)}</button>`;
  screen(`<h2>Süsle</h2><div class="feast preview">${tabletop()}${plates().map(icon => `<span class="plate">${art(icon)}</span>`).join('')}</div>
    <p><b>Arka plan</b></p><div class="tablepicks">${Object.entries(BACKDROPS).filter(([id]) => !WALL_PRICES[id] || hasBought('wall:' + id)).map(([id, name]) => `<button class="backpick bd-${id}${myBackdrop() === id ? ' used' : ''}" id="back-${id}" aria-label="${name}"></button>`).join('')}</div>
    <p><b>Sofra</b></p><div class="tablepicks">${Object.entries(TABLE_SHAPES).map(([id, s]) => choice('shape', id, {shape: id, cloth: now.cloth}, s.name)).join('')}</div>
    <div class="tablepicks">${Object.entries(CLOTHS).filter(([id, c]) => !c.gems || hasBought('cloth:' + id)).map(([id, c]) => choice('cloth', id, {shape: now.shape, cloth: id}, c.name)).join('')}</div>
    ${food.length ? `<p><b>Yemeklerim</b></p><div class="tray">${food.map((icon, i) => `<button class="piece${plates().includes(icon) ? ' used' : ''}" id="food${i}" aria-label="${dishOf(icon).name}">${art(icon)}</button>`).join('')}</div>` : ''}
    <button class="big" id="hub">Tamam</button>`, 'cook');
  const redraw = () => { store(); sfx('plop'); const y = scrollY; setTable(); scrollTo(0, y); };
  Object.keys(TABLE_SHAPES).forEach(id => on('shape-' + id, () => { save.table = {...myTable(), shape: id}; redraw(); }));
  Object.keys(BACKDROPS).filter(id => $('back-' + id)).forEach(id => on('back-' + id, () => { save.backdrop = id; paintBackdrop(); redraw(); }));
  Object.keys(CLOTHS).filter(id => $('cloth-' + id)).forEach(id => on('cloth-' + id, () => { save.table = {...myTable(), cloth: id}; redraw(); }));
  food.forEach((icon, i) => on('food' + i, () => {
    if (plates().includes(icon)) save.off = [...hiddenPlates(), icon];
    else if (plates().length >= ON_TABLE) return oops($('food' + i), 'Sofra doldu!');
    else {
      // Brought to the front, so that it really appears among the plates on the table.
      save.off = hiddenPlates().filter(p => p !== icon);
      save.plates = [icon, ...waiting().filter(p => p !== icon)];
    }
    redraw();
  }));
  on('hub', start);
}

// The pictured wallpapers are drawings made here and handed to the style sheet.
function roomPicture(kind) {
  const flags = Array.from({length: 9}, (_, i) => `<path d="M${i * 45} 34l22 34 22-34z" fill="${['#ff6f9d', '#ffd42e', '#4aa9ff', '#6ccf55'][i % 4]}"/>`).join('');
  const lamp = x => `<path d="M${x} 0v70" stroke="#a9683f" stroke-width="3"/><path d="M${x - 16} 90l16-22 16 22-6 36h-20z" fill="#ffd45c" stroke="#a9683f" stroke-width="4"/>`;
  const flakes = Array.from({length: 40}, (_, i) => `<circle cx="${60 + (i * 67) % 280}" cy="${110 + (i * 43) % 190}" r="${2 + i % 3}" fill="#fff"/>`).join('');
  const body = kind === 'eid'
    ? `<rect width="400" height="700" fill="#ffe9d6"/>${Array.from({length: 10}, (_, i) => `<rect x="${i * 40}" width="20" height="520" fill="#ffdcc0"/>`).join('')}<path d="M110 340V220q0-90 90-90t90 90v120z" fill="#7cc6f2" stroke="#c9784a" stroke-width="10"/><circle cx="232" cy="190" r="26" fill="#ffe27a"/><circle cx="244" cy="182" r="22" fill="#7cc6f2"/>${lamp(50)}${lamp(350)}<path d="M0 34h400" stroke="#a9683f" stroke-width="3"/>${flags}<rect y="520" width="400" height="180" fill="#d9975c"/>`
    : `<rect width="400" height="700" fill="#f8e6ee"/><rect x="50" y="90" width="300" height="230" rx="18" fill="#5a67b8" stroke="#c9784a" stroke-width="12"/><path d="M56 270q70-50 140 0t148-10v54H56z" fill="#eef6ff"/><path d="M100 270l26-60 26 60zM270 260l24-54 24 54z" fill="#3f8a6a"/>${flakes}<path d="M200 90v230M50 200h300" stroke="#c9784a" stroke-width="7"/><path d="M50 84q60 70 10 250H34V84zM350 84q-60 70-10 250h26V84z" fill="#ff8ab0"/><rect y="520" width="400" height="180" fill="#e7c7a0"/>`;
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 700' preserveAspectRatio='xMidYMid slice'>${body.replace(/"/g, "'")}</svg>`)}")`;
}
document.head.insertAdjacentHTML('beforeend', `<style>${['eid', 'snow'].map(k => `#bg.bg-home[data-backdrop=${k}]{background:${roomPicture(k)} center/cover}.bd-${k}{--back:${roomPicture(k)} center top/cover}`).join('')}</style>`);
