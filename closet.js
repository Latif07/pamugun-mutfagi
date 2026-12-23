// Elif's wardrobe and the daily wheel. Stars unlock by total; diamonds are only won in the game and spent here.
const WARDROBE = [
  {slot: 'hat', id: 'chef', name: 'Aşçı şapkası'},
  {slot: 'hat', id: 'bunny', name: 'Tavşan başlığı', stars: 3},
  {slot: 'hat', id: 'chick', name: 'Civciv başlığı', stars: 10},
  {slot: 'hat', id: 'berry', name: 'Çilek başlığı', gems: 4},
  {slot: 'hat', id: 'kitten', name: 'Kedi başlığı', gems: 6},
  {slot: 'dress', id: 'teal', name: 'Turkuaz elbise'},
  {slot: 'dress', id: 'pink', name: 'Pembe elbise', stars: 8},
  {slot: 'dress', id: 'purple', name: 'Mor elbise', stars: 20},
  {slot: 'dress', id: 'yellow', name: 'Sarı elbise', gems: 4},
  {slot: 'clip', id: 'dot', name: 'Boncuk toka'},
  {slot: 'clip', id: 'bow', name: 'Kurdele', stars: 5},
  {slot: 'clip', id: 'flower', name: 'Çiçek toka', stars: 14},
  {slot: 'clip', id: 'crown', name: 'Taç', gems: 8},
  {slot: 'apron', id: 'tulip', name: 'Lale önlük'},
  {slot: 'apron', id: 'heart', name: 'Kalpli önlük', stars: 11},
  {slot: 'apron', id: 'strawberry', name: 'Çilekli önlük', gems: 3},
  {slot: 'apron', id: 'star', name: 'Yıldızlı önlük', gems: 5},
];
const SLOT_DEFAULT = {hat: 'chef', dress: 'teal', clip: 'dot', apron: 'tulip'};
const wearing = slot => save.outfit?.[slot] || SLOT_DEFAULT[slot];
const owns = item => (!item.stars && !item.gems) || (item.stars && save.stars >= item.stars) || (save.owned || []).includes(item.slot + ':' + item.id);
const price = item => item.gems ? `${item.gems} ${art('gem')}` : `${item.stars} ${art('star')}`;

function closet(message = 'Ne giyeyim?') {
  run = null;
  ART.elif = kid('elif');
  screen(`<h2>Dolabım</h2><div class="friends"><span class="mirror">${figure('elif', 'wave')}</span></div><div class="bubble" id="note">${message}</div>
    <div class="choices">${WARDROBE.map((item, i) => `<button class="card decor${wearing(item.slot) === item.id ? ' used' : ''}${owns(item) ? '' : ' locked'}" id="o${i}"><b>${art(item.slot === 'dress' || item.slot === 'hat' ? item.slot + '-' + item.id : item.id === 'dot' ? 'clip' : item.slot === 'apron' && item.id === 'tulip' ? 'tulip' : item.id)}</b>${item.name}<small>${owns(item) ? (wearing(item.slot) === item.id ? '✓' : '') : price(item)}</small></button>`).join('')}</div>`, 'home');
  WARDROBE.forEach((item, i) => on('o' + i, () => {
    if (!owns(item)) {
      if (item.gems && (save.gems || 0) >= item.gems) {
        save.gems -= item.gems; save.owned = [...(save.owned || []), item.slot + ':' + item.id]; confetti(30);
      } else {
        const text = item.gems ? `${item.gems} elmas lazım. Elmas çarktan çıkar.` : `${item.stars} yıldız toplayınca açılır`;
        $('note').textContent = text; oops($('o' + i), text, 'lock'); say(text); return;
      }
    }
    save.outfit = {...save.outfit, [item.slot]: item.id}; store(); sfx('yay');
    const y = scrollY; closet('Çok yakıştı!'); scrollTo(0, y);
  }));
}

// One free spin a day. Every slice gives something and a missed day costs nothing.
const PRIZES = [{stars: 2}, {gems: 1}, {stars: 3}, {gift: true}, {stars: 2}, {gems: 2}, {stars: 5}, {gems: 1}];
const canSpin = () => save.spunOn !== today();
function wheelDrawing() {
  const colors = ['#ff8a70', '#8fd4ff', '#ffd45c', '#cf9cf5', '#a5e66a', '#ffb3cc', '#55e0cf', '#ffc266'];
  const at = (angle, r) => [100 + r * Math.sin(angle), 100 - r * Math.cos(angle)].map(v => v.toFixed(1)).join(' ');
  const slices = PRIZES.map((p, i) => {
    const a = (i - .5) * Math.PI / 4, b = (i + .5) * Math.PI / 4;
    const label = p.gift ? art('gift', 34) : p.gems ? art('gem', 26) : art('star', 28);
    return `<path d="M100 100L${at(a, 94)}A94 94 0 0 1 ${at(b, 94)}z" fill="${colors[i]}"/>` +
      `<g transform="rotate(${i * 45} 100 100)"><g transform="translate(${p.gift ? 83 : 87} 14)">${label}</g>${p.gift ? '' : `<text x="100" y="58" text-anchor="middle" font-size="17" font-weight="800" fill="${INK}" stroke="none">${p.gems || p.stars}</text>`}</g>`;
  }).join('');
  return `<svg class="wheel" id="wheel" viewBox="0 0 200 200" stroke="${INK}" stroke-width="2.5">${slices}<circle cx="100" cy="100" r="16" fill="#fff"/></svg>`;
}
function wheel() {
  run = null;
  screen(`<h2>Günlük Çark</h2><div class="wheelbox"><i class="pointer"></i>${wheelDrawing()}</div>
    <div class="bubble" id="note">${canSpin() ? 'Çevir bakalım!' : 'Bugünkü hediyeni aldın. Yarın yine gel.'}</div>
    ${canSpin() ? '<button class="big" id="spin">Çevir!</button>' : '<button class="big" id="hub">Ana sayfa</button>'}`, 'party');
  if ($('hub')) return on('hub', start);
  on('spin', () => {
    if (!canSpin()) return;
    const n = Math.floor(Math.random() * PRIZES.length), prize = PRIZES[n];
    let text;
    if (prize.gift) {
      const locked = WARDROBE.filter(item => !owns(item));
      const item = locked[Math.floor(Math.random() * locked.length)];
      if (item) { save.owned = [...(save.owned || []), item.slot + ':' + item.id]; text = `Sürpriz hediye: ${item.name}!`; }
      else { save.gems = (save.gems || 0) + 3; text = 'Sürpriz: 3 elmas!'; }
    } else if (prize.gems) { save.gems = (save.gems || 0) + prize.gems; text = `${prize.gems} elmas kazandın!`; }
    else { save.stars += prize.stars; text = `${prize.stars} yıldız kazandın!`; }
    save.spunOn = today(); store();
    $('spin').remove();
    $('wheel').style.transform = `rotate(${1800 - n * 45}deg)`;
    for (let i = 0; i < 18; i++) setTimeout(() => sfx('tap'), i * i * 9);
    later(() => {
      screen(`<h2>Tebrikler!</h2>${chefs('wave')}<div class="bubble">${text}</div><button class="big" id="hub">Ana sayfa</button>`, 'party');
      sfx('yay'); confetti(); on('hub', start);
    }, calm() ? 300 : 3300);
  });
}
