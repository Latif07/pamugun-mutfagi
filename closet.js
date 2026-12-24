// Wardrobes for all three friends and the daily wheel. Stars unlock by total; diamonds are only won in the game and spent here.
const TABS = [['hat', 'Başlık'], ['top', 'Kıyafet'], ['apron', 'Önlük'], ['clip', 'Toka'], ['look', 'Görünüş']];
const WARDROBE = [
  {slot: 'hat', id: 'plush', name: 'Pamuk kapüşonu'},
  {slot: 'hat', id: 'chef', name: 'Aşçı şapkası'},
  {slot: 'hat', id: 'scarf', name: 'Başörtüsü', only: ['girl', 'woman']},
  {slot: 'hat', id: 'bunny', name: 'Tavşan başlığı', stars: 10},
  {slot: 'hat', id: 'dino', name: 'Dinozor başlığı', stars: 25},
  {slot: 'hat', id: 'chick', name: 'Civciv başlığı', stars: 40},
  {slot: 'hat', id: 'space', name: 'Uzay başlığı', stars: 60},
  {slot: 'hat', id: 'berry', name: 'Çilek başlığı', gems: 8},
  {slot: 'hat', id: 'kitten', name: 'Kedi başlığı', gems: 12},
  {slot: 'dress', id: 'honey', name: 'Bal rengi'},
  {slot: 'dress', id: 'teal', name: 'Turkuaz'},
  {slot: 'dress', id: 'blue', name: 'Mavi'},
  {slot: 'dress', id: 'yellow', name: 'Sarı'},
  {slot: 'dress', id: 'pink', name: 'Pembe', stars: 30},
  {slot: 'dress', id: 'green', name: 'Yeşil', stars: 45},
  {slot: 'dress', id: 'purple', name: 'Mor', stars: 75},
  {slot: 'dress', id: 'red', name: 'Kırmızı', gems: 8},
  {slot: 'apron', id: 'none', name: 'Önlüksüz'},
  {slot: 'apron', id: 'plain', name: 'Düz önlük'},
  {slot: 'apron', id: 'tulip', name: 'Lale önlük'},
  {slot: 'apron', id: 'heart', name: 'Kalpli önlük', stars: 40},
  {slot: 'apron', id: 'strawberry', name: 'Çilekli önlük', gems: 8},
  {slot: 'apron', id: 'star', name: 'Yıldızlı önlük', gems: 12},
  {slot: 'clip', id: 'dot', name: 'Boncuk toka', only: 'girl'},
  {slot: 'clip', id: 'bow', name: 'Kurdele', stars: 20, only: 'girl'},
  {slot: 'clip', id: 'flower', name: 'Çiçek toka', stars: 50, only: 'girl'},
  {slot: 'clip', id: 'crown', name: 'Taç', gems: 15, only: 'girl'},
  // How someone looks is always free.
  {slot: 'skin', id: 'light', name: 'Açık ten', tab: 'look'},
  {slot: 'skin', id: 'peach', name: 'Buğday ten', tab: 'look'},
  {slot: 'skin', id: 'tan', name: 'Esmer ten', tab: 'look'},
  {slot: 'skin', id: 'deep', name: 'Koyu ten', tab: 'look'},
  {slot: 'hair', id: 'hair', name: 'Kahverengi saç', tab: 'look'},
  {slot: 'hair', id: 'dark', name: 'Siyah saç', tab: 'look'},
  {slot: 'hair', id: 'blonde', name: 'Sarı saç', tab: 'look'},
  {slot: 'hair', id: 'ginger', name: 'Kızıl saç', tab: 'look'},
  {slot: 'glasses', id: 'none', name: 'Gözlüksüz', tab: 'look'},
  {slot: 'glasses', id: 'round', name: 'Gözlüklü', tab: 'look'},
];
const DEFAULTS = {
  beyza: {hat: 'plush', dress: 'honey', apron: 'none', clip: 'dot', skin: 'light', hair: 'hair', glasses: 'none'},
  yunus: {hat: 'chef', dress: 'yellow', apron: 'plain', skin: 'tan', hair: 'dark', glasses: 'none'},
  anne: {hat: 'chef', dress: 'purple', apron: 'plain', skin: 'light', hair: 'dark', glasses: 'none'},
  baba: {hat: 'chef', dress: 'blue', apron: 'plain', skin: 'peach', hair: 'dark', glasses: 'none'},
};
const outfitOf = who => (who === 'beyza' ? save.outfit : save.outfits?.[who]) || {};
const wearingFor = (who, slot) => outfitOf(who)[slot] || (DEFAULTS[who] || DEFAULTS[KINDS[custom().find(p => p.id === who).kind].like])[slot];
const wearing = slot => wearingFor('beyza', slot);
function putOn(who, slot, id) {
  const next = {...outfitOf(who), [slot]: id};
  if (who === 'beyza') save.outfit = next; else save.outfits = {...save.outfits, [who]: next};
}
const locked = item => !!(item.stars || item.gems);
const owns = item => !locked(item) || (item.stars && save.stars >= item.stars) || (save.owned || []).includes(item.slot + ':' + item.id);
const price = item => item.gems ? `${item.gems} ${art('gem')}` : `${item.stars} ${art('star')}`;
function iconFor(item) {
  if (item.slot === 'hat' || item.slot === 'dress') return art(item.slot + '-' + item.id);
  if (item.slot === 'skin') return art('skin-' + item.id);
  if (item.slot === 'hair') return art('hair-' + item.id);
  if (item.slot === 'glasses') return art('glasses-' + item.id);
  return art(item.id === 'dot' ? 'clip' : item.id === 'plain' ? 'apron' : item.id);
}

let trying = null;
function closet(message = 'Ne giyeyim?', who = 'beyza', tab = 'hat') {
  run = null; trying = null;
  const items = WARDROBE.filter(item => (item.tab || item.slot) === tab && (!item.only || [].concat(item.only).includes(PEOPLE[who].style)));
  const tabs = TABS.filter(([id]) => PEOPLE[who].style === 'girl' || id !== 'clip');
  screen(`<h2>Dolabım</h2><div class="chips">${Object.entries(PEOPLE).map(([id, p]) => `<button class="chip${id === who ? ' used' : ''}" id="who-${id}">${p.name}</button>`).join('')}<button class="chip add" id="addperson">+ Kişi ekle</button></div>
    <div class="friends"><span class="mirror" id="mirror">${figure(who, 'wave')}</span></div><div class="bubble" id="note">${message}</div>
    <div class="chips">${tabs.map(([id, name]) => `<button class="chip${id === tab ? ' used' : ''}" id="tab-${id}">${name}</button>`).join('')}</div>
    <div class="choices">${items.map((item, i) => `<button class="card decor${wearingFor(who, item.slot) === item.id ? ' used' : ''}${owns(item) ? '' : ' locked'}" id="o${i}"><b>${iconFor(item)}</b>${item.name}<small>${owns(item) ? (wearingFor(who, item.slot) === item.id ? '✓' : '') : price(item)}</small></button>`).join('')}</div>${DEFAULTS[who] ? '' : '<button class="quiet" id="remove">Bu kişiyi sil</button>'}`, 'home');
  on('addperson', () => addPerson());
  // Deleting takes two presses.
  if ($('remove')) on('remove', () => {
    if ($('remove').classList.contains('sure')) return removePerson(who);
    $('remove').classList.add('sure'); $('remove').textContent = tr('Silmek için bir daha bas');
  });
  Object.keys(PEOPLE).forEach(id => on('who-' + id, () => closet('Ne giyeyim?', id)));
  tabs.forEach(([id]) => on('tab-' + id, () => closet('Ne giyeyim?', who, id)));
  items.forEach((item, i) => on('o' + i, () => {
    if (!owns(item)) {
      if (item.gems && (save.gems || 0) >= item.gems) {
        save.gems -= item.gems; save.owned = [...(save.owned || []), item.slot + ':' + item.id]; confetti(30);
      } else return tryOn(who, item);
    }
    putOn(who, item.slot, item.id); store(); sfx('yay');
    const y = scrollY; closet('Çok yakıştı!', who, tab); scrollTo(0, y);
  }));
}
// A locked piece can be worn for a few seconds, with a bar showing how close it is.
function tryOn(who, item) {
  const have = item.gems ? save.gems || 0 : save.stars, need = item.gems || item.stars;
  const text = item.gems ? `Deneme! ${need - have} elmas daha lazım.` : `Deneme! ${need - have} yıldız kaldı.`;
  const before = outfitOf(who)[item.slot];
  putOn(who, item.slot, item.id); $('mirror').innerHTML = figure(who, 'wave'); putOn(who, item.slot, before);
  $('note').innerHTML = `<span>${text}</span><span class="progress"><i style="width:${Math.round(100 * have / need)}%"></i></span>`;
  sfx('plop'); sparkle($('mirror'), 10); say(text); scrollTo({top: 0, behavior: 'smooth'});
  const token = trying = {};
  setTimeout(() => {
    if (trying !== token || !$('mirror')) return;
    $('mirror').innerHTML = figure(who, 'wave'); $('note').textContent = 'Ne giyeyim?';
  }, 4000);
}

// One free spin a day. Every slice gives something and a missed day costs nothing.
const PRIZES = [{stars: 1}, {gems: 1}, {stars: 2}, {gift: true}, {stars: 1}, {gems: 1}, {stars: 3}, {stars: 2}];
// A stamp for each day the wheel is turned; every seventh brings a big gift. Days need not be in a row.
const WEEK = 7;
const stampsShown = () => (save.stamps || 0) % WEEK || (canSpin() || !save.stamps ? 0 : WEEK);
const calendar = () => `<div class="calendar" aria-label="Yedi günde büyük hediye">${Array.from({length: WEEK}, (_, i) => `<i class="${i < stampsShown() ? 'got' : ''}">${i === WEEK - 1 ? art('gift') : i < stampsShown() ? '✓' : i + 1}</i>`).join('')}</div>`;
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
    ${calendar()}<div class="bubble" id="note">${canSpin() ? 'Çevir bakalım!' : 'Bugünkü hediyeni aldın. Yarın yine gel.'}</div>
    ${canSpin() ? '<button class="big" id="spin">Çevir!</button>' : '<button class="big" id="hub">Ana sayfa</button>'}<button class="quiet" id="tasks">Günün görevleri</button>`, 'party');
  on('tasks', tasks);
  if ($('hub')) return on('hub', start);
  on('spin', () => {
    if (!canSpin()) return;
    const n = Math.floor(Math.random() * PRIZES.length), prize = PRIZES[n];
    let text;
    if (prize.gift) {
      const closed = WARDROBE.filter(item => !owns(item));
      const item = closed[Math.floor(Math.random() * closed.length)];
      if (item) { save.owned = [...(save.owned || []), item.slot + ':' + item.id]; text = `Sürpriz hediye: ${item.name}!`; }
      else { save.gems = (save.gems || 0) + 3; text = 'Sürpriz: 3 elmas!'; }
    } else if (prize.gems) { save.gems = (save.gems || 0) + prize.gems; text = `${prize.gems} elmas kazandın!`; }
    else { save.stars += prize.stars; text = `${prize.stars} yıldız kazandın!`; }
    save.spunOn = today(); save.stamps = (save.stamps || 0) + 1;
    if (save.stamps % WEEK === 0) {
      const big = drawPrize(Math.random() * .23); big.give(); save.gems = (save.gems || 0) + 3;
      text = `Yedinci gün hediyesi: ${tr(big.name)}!`;
    }
    store();
    $('spin').remove();
    $('wheel').style.transform = `rotate(${1800 - n * 45}deg)`;
    for (let i = 0; i < 18; i++) setTimeout(() => sfx('tap'), i * i * 9);
    later(() => {
      screen(`<h2>Tebrikler!</h2>${chefs('wave')}<div class="bubble">${text}</div><button class="big" id="hub">Ana sayfa</button>`, 'party');
      sfx('yay'); confetti(); on('hub', start);
    }, calm() ? 300 : 3300);
  });
}
