// Feeding Beyza from the home table: only cooked dishes wait there, and an eaten one is gone until it is cooked again.
const FULL_AFTER = 5, ON_TABLE = 5, WAITING = 12;
let bites = 0, fullSince = 0;
const dishOf = icon => DISHES.find(d => d.icon === icon) || TREATS.find(t => t.icon === icon);
const FIRST_PLATES = ['soup', 'baklava', 'fruit'];
const waiting = () => (save.plates || FIRST_PLATES).filter(dishOf);
const hiddenPlates = () => save.off || [];
const plates = () => waiting().filter(icon => !hiddenPlates().includes(icon)).slice(0, ON_TABLE);
function servePlate(icon) {
  save.plates = [icon, ...waiting().filter(p => p !== icon)].slice(0, WAITING);
  save.off = hiddenPlates().filter(p => p !== icon);
}
const emptyTable = () => `<button class="quiet empty" id="cookfirst">Sofra boş. Yemek yap!</button>`;
const feast = () => `<div class="feast">${tabletop()}${plates().map((icon, i) => `<button class="plate" id="f${i}" aria-label="${dishOf(icon).name}">${art(icon)}</button>`).join('') || emptyTable()}<button class="surprise" id="surprise" aria-label="Sürpriz kutular">${art('boxred')}${freeBoxes() ? `<i>${freeBoxes()}</i>` : ''}</button><button class="settable" id="settable" aria-label="Süsle">${art('palette')}</button></div>`;

function yum(text) {
  const bubble = $('yum');
  bubble.textContent = text; bubble.hidden = false; say(text);
  clearTimeout(bubble.hide); bubble.hide = setTimeout(() => { bubble.hidden = true; }, 2200);
}
function giveFood(plate, icon) {
  const eater = $('eater');
  if (plate.classList.contains('eaten') || eater.classList.contains('busy')) return;
  if (bites >= FULL_AFTER) {
    if (Date.now() - fullSince < 60000) return yum('Doydum, Elhamdülillah!');
    bites = 0;
  }
  eater.classList.add('busy');
  fly(icon, plate, eater); plate.classList.add('eaten'); sfx('plop');
  setTimeout(() => {
    if (!eater.isConnected) return;
    taskDone('beyza');
    save.plates = waiting().filter(p => p !== icon); store();
    eater.innerHTML = figure('beyza', 'eat'); sfx('yay'); sparkle(eater, 8);
    const full = ++bites >= FULL_AFTER;
    if (full) fullSince = Date.now();
    yum(full ? 'Doydum, Elhamdülillah!' : bites === 1 ? 'Bismillah... Ham ham!' : 'Ham ham! Çok güzel.');
    setTimeout(() => { eater.innerHTML = figure('beyza', 'wave'); eater.classList.remove('busy'); }, 1600);
    plate.remove();
    // The next waiting dish then moves onto the table; with none left it says to cook.
    setTimeout(() => { if (eater.isConnected) { $('settable').parentNode.outerHTML = feast(); bindFeast(); } }, 1700);
  }, 500);
}
function bindFeast() {
  on('settable', setTable);
  on('surprise', surpriseBoxes);
  if ($('cookfirst')) on('cookfirst', cuisines);
  plates().forEach((icon, i) => {
    const plate = $('f' + i);
    let from = null, dragged = false;
    plate.onpointerdown = e => { from = [e.clientX, e.clientY]; dragged = false; try { plate.setPointerCapture(e.pointerId); } catch (x) {} };
    plate.onpointermove = e => {
      if (!from) return;
      const dx = e.clientX - from[0], dy = e.clientY - from[1];
      if (Math.hypot(dx, dy) > 12) dragged = true;
      if (dragged) plate.style.transform = `translate(${dx}px,${dy}px) scale(1.2)`;
    };
    plate.onpointerup = e => {
      from = null; plate.style.transform = '';
      if (!dragged) return;
      const r = $('eater').getBoundingClientRect();
      if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) giveFood(plate, icon);
    };
    plate.onpointercancel = () => { from = null; plate.style.transform = ''; };
    plate.onclick = () => { if (!dragged) giveFood(plate, icon); };
  });
}
