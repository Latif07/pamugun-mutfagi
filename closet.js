// Wardrobes for all three friends and the daily present. Stars unlock by total; diamonds are only won in the game and spent here.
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

// One free present a day, in a fixed order of seven that goes round. A missed day costs nothing.
// The seventh brings a big present too. Days need not be in a row.
const DAILY_PLAN = [{stars: 1}, {gems: 1}, {stars: 2}, {gems: 1}, {item: true}, {stars: 3}, {stars: 2, big: true}];
const WEEK = DAILY_PLAN.length, ITEM_DAY = DAILY_PLAN.findIndex(d => d.item);
// `spunOn` and `stamps` keep their old names so that saved progress carries over.
const canClaim = () => save.spunOn !== today();
const starGift = n => ({name: `${n} yıldız`, text: `${n} yıldız kazandın!`, pic: art('star'), amount: n, give: () => { save.stars += n; }});
// What day `i` of the week brings, seen from the next unclaimed day `pos`.
function dailyPrize(i, pos, week) {
  const day = DAILY_PLAN[i];
  if (day.item) {
    const item = shutIn('clothes')[0];
    return item ? {...item, text: `Hediyen: ${item.name}!`} : gemGift(3);
  }
  if (day.big) {
    // Pet things one week, clothes the next. The clothes of the fifth day, still to come, are skipped over.
    const skip = pos <= ITEM_DAY ? 1 : 0;
    const order = week % 2 ? ['clothes', 'pets'] : ['pets', 'clothes'];
    const big = order.map(group => shutIn(group)[group === 'clothes' ? skip : 0]).find(Boolean) || coinGift(5);
    const extra = [starGift(day.stars), gemGift(3)];
    return {name: big.name, text: `Yedinci gün hediyesi: ${tr(big.name)}!`, pic: big.pic, extra,
      give: () => { big.give(); extra.forEach(g => g.give()); }};
  }
  return day.gems ? gemGift(day.gems) : starGift(day.stars);
}
const extras = prize => prize.extra ? `<span class="extras">${prize.extra.map(g => `<span>${g.pic}${g.amount}</span>`).join('')}</span>` : '';
function giftPath() {
  // A week finished today stays ticked until tomorrow.
  const full = !canClaim() && save.stamps && save.stamps % WEEK === 0;
  const pos = full ? WEEK : (save.stamps || 0) % WEEK, week = Math.floor((save.stamps || 0) / WEEK);
  return `<div class="giftpath">${DAILY_PLAN.map((day, i) => {
    const got = i < pos, prize = got ? null : dailyPrize(i, pos, week);
    const state = got ? ' got' : i === pos ? (canClaim() ? ' now' : ' next') : '';
    return `<div class="gifttile${state}${day.big ? ' big7' : ''}"><em>${got ? '✓' : i + 1}</em><b role="img" aria-label="${tr(got ? 'Hediye' : prize.name || 'Hediye')}">${got ? art('gift') : prize.pic}</b><small>${got ? '' : prize.amount || extras(prize)}</small></div>`;
  }).join('')}</div>`;
}
function dailyGift() {
  run = null;
  screen(`<h2>Günlük Hediye</h2>${giftPath()}<div class="bubble" id="note">${canClaim() ? 'Bugünkü hediyen hazır!' : 'Bugünkü hediyeni aldın. Yarın yine gel.'}</div>
    ${canClaim() ? '<button class="big" id="claim">Hediyeni al</button>' : '<button class="big" id="hub">Ana sayfa</button>'}<button class="quiet" id="tasks">Günün görevleri</button>`, 'party');
  on('tasks', tasks);
  if ($('hub')) return on('hub', start);
  on('claim', () => {
    if (!canClaim()) return;
    const pos = (save.stamps || 0) % WEEK, week = Math.floor((save.stamps || 0) / WEEK);
    const prize = dailyPrize(pos, pos, week);
    prize.give();
    save.spunOn = today(); save.stamps = (save.stamps || 0) + 1; store();
    const after = save.stamps % WEEK, tomorrow = dailyPrize(after, after, Math.floor(save.stamps / WEEK));
    screen(`<h2>Tebrikler!</h2><div class="prize">${prize.pic}</div><div class="bubble">${prize.text}</div>${extras(prize)}${chefs('wave')}${nextRow('Yarın:', [tomorrow])}<button class="big" id="hub">Ana sayfa</button>`, 'party');
    settle(); sfx('yay'); confetti(); on('hub', start);
  });
}
