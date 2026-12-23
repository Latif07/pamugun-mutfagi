// Home screen life: cats strolling along the floor and food ideas floating above Beyza's head.
const COATS = [['#f9a14a', '#fffdf6'], ['#6d6a85', '#dbe0ee'], ['#8a5a3a', '#f4ddb0']];
function walkingCat([coat, belly]) {
  const leg = (x, cls) => `<g class="leg ${cls}">${line(`M${x} 66v18`, INK, 12)}${line(`M${x} 66v17`, coat, 8)}</g>`;
  return `<svg viewBox="0 0 120 90" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` +
    `<g class="tail">${line('M22 56Q2 48 10 24', INK, 12)}${line('M22 56Q2 48 10 24', coat, 8)}</g>` +
    leg(32, 'a') + leg(68, 'a') + oval(52, 60, 34, 19, coat) + bare(oval(54, 68, 22, 9, belly)) + leg(44, 'b') + leg(80, 'b') +
    shape('M68 30l2-24 18 14z', coat) + shape('M110 30l-1-24-19 14z', coat) + oval(89, 40, 25, 22, coat) + bare(oval(90, 49, 15, 10, belly)) +
    eye(80, 38, 4.2) + eye(99, 38, 4.2) + shape('M87 45h6l-3 4z', '#ff6f8e') + line('M90 49q-3 5-7 2M90 49q3 5 7 2', INK, 1.8) + '</svg>';
}
const strollers = document.createElement('div');
strollers.id = 'strollers';
strollers.innerHTML = COATS.map((coat, i) => `<button class="stroller s${i}" aria-label="Kedi"><span>${walkingCat(coat)}</span></button>`).join('');
document.body.appendChild(strollers);
strollers.addEventListener('click', e => {
  const cat = e.target.closest('.stroller');
  if (!cat) return;
  sfx('meow'); sparkle(cat, 8);
  cat.classList.add('hop'); setTimeout(() => cat.classList.remove('hop'), 600);
});
const showStrollers = on => { strollers.hidden = !on; };

const IDEAS = ['soup', 'baklava', 'pide', 'icecream', 'manti', 'fruit', 'sutlac', 'toast', 'kofte', 'cookie'];
let ideaNo = Math.floor(Math.random() * IDEAS.length);
const ideaDish = () => DISHES.find(d => d.id === IDEAS[ideaNo % IDEAS.length]);
const thought = () => `<button class="thought" id="idea" aria-label="${ideaDish().name}">${art(ideaDish().icon)}</button>`;
function cycleIdeas() {
  timer = setInterval(() => {
    const bubble = $('idea');
    if (!bubble) return;
    ideaNo++;
    bubble.innerHTML = art(ideaDish().icon); bubble.setAttribute('aria-label', ideaDish().name);
    bubble.classList.remove('pop'); void bubble.offsetWidth; bubble.classList.add('pop');
  }, 3500);
}
// Tapping the idea goes straight to cooking that dish.
function cookIdea() {
  const dish = ideaDish();
  menu([...CUISINES, ...PLACES].find(c => c.dishes.includes(dish.id)));
  $('d-' + dish.id).click();
}
