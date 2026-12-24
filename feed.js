// Feeding Beyza from the home table: the latest cooked dishes wait there, to be tapped or dragged to her.
const STARTER_PLATES = ['soup', 'baklava', 'fruit', 'pide', 'icecream'];
const FULL_AFTER = 5;
let bites = 0, fullSince = 0;
const plates = () => [...new Set([...(save.plates || []), ...STARTER_PLATES])].slice(0, 5);
const servePlate = icon => { save.plates = [icon, ...(save.plates || []).filter(p => p !== icon)].slice(0, 5); };
const feast = () => `<div class="feast">${plates().map((icon, i) => `<button class="plate" id="f${i}" aria-label="${DISHES.find(d => d.icon === icon).name}">${art(icon)}</button>`).join('')}</div>`;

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
    eater.innerHTML = figure('beyza', 'eat'); sfx('yay'); sparkle(eater, 8);
    const full = ++bites >= FULL_AFTER;
    if (full) fullSince = Date.now();
    yum(full ? 'Doydum, Elhamdülillah!' : bites === 1 ? 'Bismillah... Ham ham!' : 'Ham ham! Çok güzel.');
    setTimeout(() => { eater.innerHTML = figure('beyza', 'wave'); eater.classList.remove('busy'); }, 1600);
    setTimeout(() => plate.classList.remove('eaten'), 5000);
  }, 500);
}
function bindFeast() {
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
