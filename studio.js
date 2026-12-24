// The workshop: cut and decorate cookies, top pancakes and crepes, and make pictures out of fruit.
// The child places the pieces freely: tap a piece to add it, drag to move, tap to turn, drag off to remove.
const FRUIT = ['strawberry', 'bananaslice', 'blueberry', 'orangeslice', 'appleslice', 'kiwislice', 'grape'];
const TOPPINGS = ['strawberry', 'bananaslice', 'blueberry', 'chocchip', 'walnut', 'honeyswirl', 'chocswirl'];
const COOKIE_TOPPINGS = ['sprinkles', 'chocchip', 'icingpink', 'icingblue', 'strawberry', 'walnut'];
const SHAPES = ['cutstar', 'cutheart', 'cutmoon', 'cutflower', 'cutround'];
const PIECE_NAMES = {strawberry: 'Çilek', bananaslice: 'Muz', blueberry: 'Yaban mersini', orangeslice: 'Portakal', appleslice: 'Elma', kiwislice: 'Kivi', grape: 'Üzüm',
  chocchip: 'Damla çikolata', walnut: 'Ceviz', honeyswirl: 'Bal', chocswirl: 'Çikolata sosu', sprinkles: 'Renkli şeker', icingpink: 'Pembe krema', icingblue: 'Mavi krema',
  cutstar: 'Yıldız', cutheart: 'Kalp', cutmoon: 'Ay', cutflower: 'Çiçek', cutround: 'Yuvarlak'};
const MAX_PIECES = 30;
// Where new pieces land, spiralling out from the middle so they never hide each other.
const spot = n => { const a = n * 2.4, r = Math.min(36, 13 * Math.sqrt(n)); return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]; };

function canvas({title, base, tray, pieces, done, doneText}) {
  screen(`<h2>${title}</h2><div class="board ${base}" id="board"></div>
    <div class="tray">${tray.map(k => `<button class="piece" id="add-${k}" aria-label="${PIECE_NAMES[k]}">${art(k)}</button>`).join('')}</div>
    <div class="actions"><button class="quiet" id="clear">Temizle</button><button class="big" id="done">${doneText}</button></div>`, 'cook');
  const board = $('board');
  function place(piece) {
    const el = document.createElement('button');
    el.className = 'placed' + (piece.kind.startsWith('cut') ? ' cutter' : '');
    el.setAttribute('aria-label', PIECE_NAMES[piece.kind]);
    const draw = () => { el.style.left = piece.x + '%'; el.style.top = piece.y + '%'; el.style.setProperty('--turn', piece.turn + 'deg'); };
    el.innerHTML = art(piece.baked ? 'baked-' + piece.kind : piece.kind); draw();
    let from = null, dragged = false;
    el.onpointerdown = e => { from = [e.clientX, e.clientY, piece.x, piece.y]; dragged = false; board.appendChild(el); try { el.setPointerCapture(e.pointerId); } catch (x) {} };
    el.onpointermove = e => {
      if (!from) return;
      const r = board.getBoundingClientRect(), dx = e.clientX - from[0], dy = e.clientY - from[1];
      if (Math.hypot(dx, dy) > 8) dragged = true;
      if (dragged) { piece.x = from[2] + 100 * dx / r.width; piece.y = from[3] + 100 * dy / r.height; draw(); }
    };
    el.onpointerup = () => {
      if (!from) return;
      from = null;
      if (!dragged) { piece.turn = (piece.turn + 45) % 360; draw(); beep(700); }
      else if (piece.x < 0 || piece.x > 100 || piece.y < 0 || piece.y > 100) { pieces.splice(pieces.indexOf(piece), 1); el.remove(); sfx('plop'); }
      // Moving a piece also brings it to the top.
      else { pieces.splice(pieces.indexOf(piece), 1); pieces.push(piece); }
    };
    el.onpointercancel = () => { from = null; };
    board.appendChild(el);
  }
  pieces.forEach(place);
  tray.forEach(kind => on('add-' + kind, () => {
    if (pieces.length >= MAX_PIECES) return oops($('add-' + kind), 'Tabak doldu!');
    const [x, y] = spot(pieces.length), piece = {kind, x, y, turn: 0};
    pieces.push(piece); place(piece); sfx('plop');
  }));
  on('clear', () => { pieces.length = 0; board.innerHTML = ''; sfx('plop'); });
  on('done', () => {
    if (!pieces.length) return oops($('done'), 'Önce bir şeyler koyalım');
    done(board.innerHTML);
  });
}
const showMade = (base, html) => `<div class="board ${base} finished">${html}</div>`;

// Cooking recipes with a workshop step call this once the steps are done.
function decorate(kind) {
  const finish = () => { run.decorated = true; served(); };
  const admire = (base, html) => {
    screen(`<h2>Çok güzel olmuş!</h2>${showMade(base, html)}<button class="big" id="go-table">Sofraya götür</button>`, 'party');
    sfx('yay'); confetti(30); on('go-table', finish);
  };
  const pieces = [];
  if (kind !== 'cookie') return canvas({title: 'Üstünü süsle', base: kind, tray: TOPPINGS, pieces, doneText: 'Bitti!', done: html => { keepPicture(kind, pieces); admire(kind, html); }});
  canvas({title: 'Hamurdan şekil kes', base: 'dough', tray: SHAPES, pieces, doneText: 'Fırına ver', done: html => {
    screen(`<h2>Fırında pişiyor...</h2><div class="oven">${showMade('dough', html)}</div>`, 'cook');
    sfx('chime');
    later(() => {
      pieces.forEach(p => { p.baked = true; });
      canvas({title: 'Kurabiyeleri süsle', base: 'oventray', tray: COOKIE_TOPPINGS, pieces, doneText: 'Bitti!', done: end => { keepPicture('oventray', pieces); admire('oventray', end); }});
    }, 2500);
  }});
}

function workshop() {
  run = null;
  const card = (id, icon, name) => `<button class="card" id="${id}"><b>${art(icon)}</b>${name}</button>`;
  screen(`<h2>Atölye</h2><div class="grid">${card('w-fruit', 'fruit', 'Meyve tabağı')}${card('w-cookie', 'cookie', 'Kurabiye')}${card('w-pancake', 'pancake', 'Pankek')}${card('w-crepe', 'crepe', 'Krep')}</div>`, 'party');
  on('w-fruit', () => fruitPlate());
  ['cookie', 'pancake', 'crepe'].forEach(id => on('w-' + id, () => { menu({id: 'workshop', dishes: ['cookie', 'pancake', 'crepe']}); $('d-' + id).click(); }));
}
function fruitPlate() {
  run = null;
  const pieces = [];
  canvas({title: 'Meyvelerle resim yap', base: 'fruitplate', tray: FRUIT, pieces, doneText: 'Bitti!', done: html => {
    keepPicture('fruitplate', pieces);
    screen(`<h2>Ne güzel bir tabak!</h2>${showMade('fruitplate', html)}<div class="friends"><span id="eater">${figure('beyza', 'wave')}</span></div>
      <button class="big" id="eat-plate">Beyza'ya ver</button><button class="quiet" id="to-table">Sofraya koy</button><button class="quiet" id="again">Yeni tabak</button>`, 'party');
    on('to-table', () => { servePlate('fruit'); store(); sfx('plop'); start(); });
    sfx('yay'); confetti(30);
    on('again', fruitPlate);
    on('eat-plate', () => {
      $('eat-plate').disabled = true; $('eater').innerHTML = figure('beyza', 'eat'); save.stars += 1; earn(3);
      sfx('plop'); say('Bismillah... Ham ham!'); later(workshop, 2200);
    });
  }});
}
