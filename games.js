// The games corner: matching pairs, colouring pictures and washing the dishes.
function games() {
  run = null;
  const card = (id, icon, name) => `<button class="card" id="${id}"><b>${art(icon)}</b>${name}</button>`;
  screen(`<h2>Oyunlar</h2><div class="grid">${card('g-pairs', 'cards', 'Eşini bul')}${card('g-color', 'palette', 'Boyama')}${card('g-wash', 'sponge', 'Bulaşık')}${card('g-count', 'strawberry', 'Kaç tane?')}</div>`, 'party');
  on('g-pairs', pairs); on('g-color', colouringPages); on('g-wash', () => washDishes(0)); on('g-count', () => countGame());
}

// ---------- Colouring: tap a colour, then tap a part of the picture ----------
const COLOURS = [['#ff5a4d', 'Kırmızı'], ['#ff9a2e', 'Turuncu'], ['#ffd42e', 'Sarı'], ['#6ccf55', 'Yeşil'], ['#4aa9ff', 'Mavi'], ['#a678ee', 'Mor'], ['#ff8fbd', 'Pembe'], ['#a9683f', 'Kahverengi'], ['#ffffff', 'Beyaz']];
const circle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
const rect = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
// Each page is a list of closed shapes, painted from back to front; lines on top are only drawn.
const PAGES = [
  {name: 'Pamuk', shapes: [rect(0, 0, 100, 70), rect(0, 70, 100, 30), 'M72 74q26-2 18-30q-3-7 6-4q10 34-22 44z', 'M30 92q-8-34 20-34t20 34z', 'M26 34L24 8l20 16z', 'M74 34L76 8L56 24z', circle(50, 42, 26), circle(40, 40, 5), circle(60, 40, 5), 'M46 49h8l-4 5z', 'M36 63q14 8 28 0v7q-14 8-28 0z', circle(50, 73, 5)],
    lines: 'M50 54q-4 6-9 2M50 54q4 6 9 2M28 48l-16-3M28 54l-15 3M72 48l16-3M72 54l15 3', ink: circle(40, 40.5, 2.6) + circle(60, 40.5, 2.6)},
  {name: 'Fener', shapes: [rect(0, 0, 100, 100), circle(16, 18, 7), circle(85, 30, 5), circle(14, 74, 5), circle(84, 80, 8), 'M46 4a7 7 0 1 0 8 0z', 'M50 14l22 20H28z', 'M30 34h40l6 34H24z', 'M40 40h20l3 22H37z', circle(50, 52, 6), 'M24 68h52l-12 14H36z', rect(34, 82, 32, 9)],
    lines: 'M50 14v-2M50 34v6M50 62v6'},
  {name: 'Cami', shapes: [rect(0, 0, 100, 76), rect(0, 76, 100, 24), 'M76 8a13 13 0 1 0 12 20a11 11 0 0 1-12-20z', rect(10, 34, 10, 46), rect(80, 34, 10, 46), 'M10 34l5-14l5 14z', 'M80 34l5-14l5 14z', rect(24, 54, 52, 26), 'M28 54q0-24 22-28q22 4 22 28z', 'M43 80V68q7-10 14 0v12z', circle(35, 66, 4), circle(65, 66, 4), circle(50, 22, 3)],
    lines: 'M50 26v-2'},
  {name: 'Meyve', shapes: [rect(0, 0, 100, 100), circle(34, 46, 17), circle(65, 44, 19), 'M36 32q14-14 28 0q4 22-14 30q-18-8-14-30z', 'M40 30q10-12 20 0q-10 8-20 0z', circle(50, 22, 5), 'M12 58h76q-4 30-38 30t-38-30z', rect(10, 54, 80, 8), circle(36, 74, 5), circle(64, 74, 5)],
    lines: 'M45 77q5 5 10 0'},
];
let colour = COLOURS[0][0];
const colouringSvg = (page, fills, pick = false) => `<svg class="colouring" viewBox="0 0 100 100" stroke="#6a3524" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">${
  PAGES[page].shapes.map((d, i) => `<path${pick ? ` id="part${i}"` : ''} d="${d}" fill="${fills[i] || '#fff'}"/>`).join('')}<path d="${PAGES[page].lines}" fill="none" pointer-events="none"/><path d="${PAGES[page].ink || ''}" fill="#4a2418" stroke="none" pointer-events="none"/></svg>`;

function colouringPages() {
  run = null;
  screen(`<h2>Boyama</h2><div class="pictures">${PAGES.map((p, i) => `<button class="thumb" id="page${i}" aria-label="${p.name}">${colouringSvg(i, {})}</button>`).join('')}</div>`, 'party');
  PAGES.forEach((p, i) => on('page' + i, () => paint(i, {})));
}
function paint(page, fills) {
  run = null;
  screen(`<h2>Boyama</h2><div class="easel">${colouringSvg(page, fills, true)}</div>
    <div class="tray">${COLOURS.map(([c, name], i) => `<button class="swatch${c === colour ? ' used' : ''}" id="colour${i}" style="background:${c}" aria-label="${name}"></button>`).join('')}</div>
    <div class="actions"><button class="quiet" id="clear">Temizle</button><button class="big" id="done">Bitti!</button></div>`, 'cook');
  COLOURS.forEach(([c], i) => on('colour' + i, () => {
    colour = c; beep(600);
    document.querySelectorAll('.swatch').forEach((b, n) => b.classList.toggle('used', n === i));
  }));
  PAGES[page].shapes.forEach((d, i) => $('part' + i).onclick = () => { fills[i] = colour; $('part' + i).setAttribute('fill', colour); sfx('plop'); });
  on('clear', () => paint(page, {}));
  on('done', () => {
    if (!Object.keys(fills).length) return oops($('done'), 'Önce boyayalım');
    keepColouring(page, fills);
    screen(`<h2>Harika boyadın!</h2><div class="easel">${colouringSvg(page, fills)}</div><button class="big" id="again">Yeni resim</button><button class="quiet" id="hub">Ana sayfa</button>`, 'party');
    sfx('yay'); confetti(30); on('again', colouringPages); on('hub', start);
  });
}

// ---------- Washing up: rub the stains away ----------
const DISHES_TO_WASH = 3, RUBS = 3;
function washDishes(done) {
  run = null;
  const stains = shuffle([[32, 32], [66, 34], [50, 52], [30, 66], [68, 68], [50, 24]]).slice(0, 4).map(([x, y]) => ({x, y, left: RUBS}));
  const colours = ['#a9683f', '#c8472e', '#8a9a3a', '#d9962a'];
  screen(`<h2>Bulaşık</h2><div class="bubble" id="note">Lekeleri ov, tabak pırıl pırıl olsun!</div>
    <div class="board sinkplate" id="board">${stains.map((s, i) => `<button class="stain" id="stain${i}" aria-label="Leke" style="left:${s.x}%;top:${s.y}%;background:${colours[i]}"></button>`).join('')}</div>
    <p class="basket-count">${art('sponge')} <b>${done + 1} / ${DISHES_TO_WASH}</b></p>`, 'cook');
  const board = $('board');
  let scrubbing = false, on_ = -1;
  function rub(i) {
    const stain = stains[i];
    if (!stain || !stain.left) return;
    stain.left--; $('stain' + i).style.opacity = stain.left / RUBS; beep(500 + 80 * (RUBS - stain.left));
    if (stain.left) return;
    $('stain' + i).hidden = true; sparkle(board, 4);
    if (stains.some(s => s.left)) return;
    $('note').textContent = 'Tertemiz oldu!'; board.classList.add('clean'); sfx('chime'); say('Tertemiz oldu!');
    later(() => {
      if (done + 1 < DISHES_TO_WASH) return washDishes(done + 1);
      count('washed'); earn(2); taskDone('wash'); reward(dailyStar('wash'), 'Mutfak tertemiz, eline sağlık!', () => washDishes(0));
    }, 1200);
  }
  // A rub counts each time the finger comes onto a stain, so both rubbing and tapping work.
  const under = e => { const hit = document.elementFromPoint(e.clientX, e.clientY); return hit?.classList.contains('stain') ? +hit.id.slice(5) : -1; };
  const touch = e => { const i = under(e); if (i !== on_) { on_ = i; if (i >= 0) rub(i); } };
  board.onpointerdown = e => { scrubbing = true; on_ = -1; try { board.setPointerCapture(e.pointerId); } catch (x) {} touch(e); };
  board.onpointermove = e => { if (scrubbing) touch(e); };
  board.onpointerup = board.onpointercancel = () => { scrubbing = false; };
}
