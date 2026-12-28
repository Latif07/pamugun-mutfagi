// Touch comforts: every button says its name, the friends react when tapped, and pots are stirred by circling a finger.
let tapped = '', tappedAt = 0;
function nameOf(button) {
  const copy = button.cloneNode(true);
  copy.querySelectorAll('small,em,.country,svg').forEach(el => el.remove());
  return copy.textContent.trim() || button.getAttribute('aria-label') || '';
}
document.addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button || button.id === 'replay' || button.id === 'mute') return;
  tapped = nameOf(button); tappedAt = Date.now();
  if (tapped) say(tapped);
}, true);
// The next screen's narration starts with the name, so changing screens does not cut it off.
const justTapped = () => Date.now() - tappedAt < 300 ? tapped : '';

document.addEventListener('pointerdown', e => {
  const friend = e.target.closest('.friends .kid, .stage .kid');
  if (!friend) return;
  friend.classList.remove('giggle'); void friend.getBoundingClientRect(); friend.classList.add('giggle');
  setTimeout(() => friend.classList.remove('giggle'), 800);
  sfx('yay'); sparkle(friend, 8); say('Hi hi!');
});

// Each half circle drawn around the middle of the pot counts as one stir.
function circleToStir(pot, onStir) {
  let last = null, turned = 0;
  const angle = e => {
    const r = pot.querySelector('.vessel').getBoundingClientRect();
    return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
  };
  pot.classList.add('stirrable');
  pot.addEventListener('pointerdown', e => { last = angle(e); turned = 0; try { pot.setPointerCapture(e.pointerId); } catch (x) {} });
  pot.addEventListener('pointermove', e => {
    if (last === null) return;
    const now = angle(e);
    let step = now - last;
    if (step > Math.PI) step -= 2 * Math.PI;
    if (step < -Math.PI) step += 2 * Math.PI;
    turned += step; last = now;
    if (Math.abs(turned) >= Math.PI) { turned = 0; onStir(); }
  });
  ['pointerup', 'pointercancel'].forEach(type => pot.addEventListener(type, () => { last = null; }));
}

// Kneading and rolling: every stroke back or forth across the bowl counts as one.
const STROKE = 40;
function rubToWork(pot, axis, onStroke) {
  const at = e => axis === 'x' ? e.clientX : e.clientY;
  let from = null, way = 0;
  pot.classList.add('stirrable');
  pot.addEventListener('pointerdown', e => { from = at(e); way = 0; try { pot.setPointerCapture(e.pointerId); } catch (x) {} });
  pot.addEventListener('pointermove', e => {
    if (from === null) return;
    const moved = at(e) - from, to = Math.sign(moved);
    // Going on the same way only moves the turning point along.
    if (to === way) { from = at(e); return; }
    if (Math.abs(moved) < STROKE) return;
    way = to; from = at(e); onStroke();
  });
  ['pointerup', 'pointercancel'].forEach(type => pot.addEventListener(type, () => { from = null; }));
}
