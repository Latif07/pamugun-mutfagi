// The shop: everything that can be changed or bought, behind small picture tabs, with Beyza shown on top.
const SHOP_TABS = [['popular', 'star', 'Popüler'], ['gems', 'gem', 'Elmaslık'], ['clothes', 'dress-honey', 'Kıyafetler'], ['pets', 'paw', 'Evcil hayvanlar'],
  ['wall', 'wallpaper', 'Duvar kâğıdı'], ['table', 'tableicon', 'Sofra'], ['food', 'fruit', 'Yiyecekler']];
const TREAT_PRICE = 8;
const POPULAR = ['hat:plush', 'dress:honey', 'hat:berry', 'dress:pink', 'pet:bunny', 'pet:lamb', 'wall:eid', 'wall:snow', 'food:treatcake', 'food:treatbear'];

const hasBought = key => (save.bought || []).includes(key);
// Every thing on a shelf: what it looks like, what it costs, and what pressing it does.
function goods() {
  const clothes = WARDROBE.filter(w => ['hat', 'dress', 'apron', 'clip'].includes(w.slot)).map(w => ({
    key: w.slot + ':' + w.id, group: 'clothes', name: w.name, pic: iconFor(w),
    price: w.gems ? {gems: w.gems} : w.stars ? {coins: w.stars * 2} : null,
    owned: () => !!owns(w), active: () => wearing(w.slot) === w.id, use: () => putOn('beyza', w.slot, w.id),
    give: () => { save.owned = [...(save.owned || []), w.slot + ':' + w.id]; },
  }));
  const own = (key, price) => ({key, price, owned: () => !price || hasBought(key), give: () => { save.bought = [...(save.bought || []), key]; }});
  const pets = Object.entries(PETS).map(([id, p]) => ({...own('pet:' + id, p.coins ? {coins: p.coins} : p.gems ? {gems: p.gems} : null), group: 'pets', name: p.name, pic: petPicture('1em', id),
    active: () => myPet() === id, use: () => { save.pet = id; }}));
  const walls = Object.entries(BACKDROPS).map(([id, name]) => ({...own('wall:' + id, WALL_PRICES[id]), group: 'wall', name, pic: `<i class="swatchbox bd-${id}"></i>`,
    active: () => myBackdrop() === id, use: () => { save.backdrop = id; paintBackdrop(); }}));
  const shapes = Object.entries(TABLE_SHAPES).map(([id, s]) => ({...own('shape:' + id, null), group: 'table', name: s.name, pic: `<i class="tablebox">${tabletop({shape: id, cloth: myTable().cloth})}</i>`,
    active: () => myTable().shape === id, use: () => { save.table = {...myTable(), shape: id}; }}));
  const cloths = Object.entries(CLOTHS).map(([id, c]) => ({...own('cloth:' + id, c.gems ? {gems: c.gems} : null), group: 'table', name: c.name, pic: `<i class="tablebox">${tabletop({shape: myTable().shape, cloth: id})}</i>`,
    active: () => myTable().cloth === id, use: () => { save.table = {...myTable(), cloth: id}; }}));
  // Food is used up when eaten, so it is bought each time.
  const food = TREATS.map(t => ({key: 'food:' + t.icon, group: 'food', name: t.name, pic: art(t.icon), price: {coins: TREAT_PRICE}, each: true,
    owned: () => false, active: () => false, give: () => {}, use: () => servePlate(t.icon)}));
  const petClothes = Object.entries(PET_WEAR).map(([id, w]) => ({...own('petwear:' + id, w.gems ? {gems: w.gems} : {coins: w.coins}), group: 'pets', name: w.name,
    pic: petPicture('1em', myPet(), [id]), active: () => petWearing(w.slot) === id,
    // A second press takes it off again.
    use: () => { save.petWear = {...save.petWear, [w.slot]: petWearing(w.slot) === id ? null : id}; }}));
  return [...clothes, ...pets, ...petClothes, ...walls, ...shapes, ...cloths, ...food];
}
const onShelf = tab => goods().filter(g => tab === 'popular' ? POPULAR.includes(g.key) : tab === 'gems' ? !!g.price?.gems : g.group === tab);
const priceTag = price => price.gems ? `${price.gems} ${art('gem')}` : `${price.coins} ${art('coin')}`;
const enough = price => price.gems ? (save.gems || 0) >= price.gems : coins() >= price.coins;
const pay = price => { if (price.gems) save.gems -= price.gems; else save.coins = coins() - price.coins; };

function shop(tab = 'popular', message = 'Ne alalım?') {
  run = null;
  const shelf = onShelf(tab);
  screen(`<div class="shoptop"><span class="mirror" id="mirror">${figure('beyza', 'wave')}</span><span class="shoppet">${petPicture('100%')}</span></div>
    <div class="bubble purse">${art('coin')} <b>${coins()}</b> ${art('gem')} <b>${save.gems || 0}</b></div>
    <div class="shoptabs">${SHOP_TABS.map(([id, icon, name]) => `<button class="shoptab${id === tab ? ' used' : ''}" id="tab-${id}" aria-label="${name}">${art(icon)}</button>`).join('')}</div>
    <div class="bubble" id="note">${message}</div>
    <button class="codedoor" id="codes">${art('lock')} Şifre makinesi</button>
    <div class="shelf">${shelf.map((g, i) => `<button class="card ware${!g.each && g.active() ? ' used' : ''}" id="g${i}" aria-label="${g.name}"><b>${g.pic}</b><small>${g.owned() ? (g.active() ? '✓' : '') : priceTag(g.price)}</small></button>`).join('')}</div>
    <div class="actions"><button class="quiet" id="people">Kişiler ve görünüş</button><button class="quiet" id="kitchenlook">Mutfak süsü</button><button class="quiet" id="rename">İsimleri değiştir</button></div>`, 'home');
  SHOP_TABS.forEach(([id]) => on('tab-' + id, () => shop(id)));
  on('people', () => closet()); on('rename', namesScreen); on('codes', () => codeMachine()); on('kitchenlook', () => kitchen());
  let asked = -1;
  shelf.forEach((g, i) => on('g' + i, () => {
    if (!g.owned()) {
      if (!enough(g.price)) return oops($('g' + i), g.price.gems ? 'Elmas yetmiyor. Çarkı ve görevleri dene!' : 'Altın yetmiyor. Yemek yap, sipariş götür!', g.price.gems ? 'gem' : 'coin');
      // Spending takes a second press, so that nothing is bought by a stray finger.
      if (asked !== i) { asked = i; $('note').textContent = tr('Almak için bir daha bas'); return beep(600); }
      pay(g.price); g.give(); confetti(20); sfx('yay');
    } else sfx('plop');
    g.use(); store();
    const y = scrollY; shop(tab, g.group === 'food' ? 'Sofraya kondu!' : 'Çok güzel oldu!'); scrollTo(0, y);
  }));
}

// ---------- The gift machine: special tokens, won by feeding others, give a surprise ----------
const SPIN_COST = 5, TOKENS_A_DAY = 3;
const pulledToday = () => save.pulledOn === today();
const tokens = () => save.tokens || 0;
function addToken(n = 1) {
  const got = save.tokenDay?.day === today() ? save.tokenDay.got : 0, give = Math.min(n, TOKENS_A_DAY - got);
  save.tokenDay = {day: today(), got: got + give}; save.tokens = tokens() + give; store();
}
function drawPrize(roll = Math.random()) {
  const shut = goods().filter(g => !g.each && !g.owned());
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const dresses = shut.filter(g => g.group === 'clothes'), friends = shut.filter(g => g.group === 'pets');
  if (roll < .15 && dresses.length) return pick(dresses);
  if (roll < .23 && friends.length) return pick(friends);
  if (roll < .85) return {name: '5 altın', pic: art('coin'), give: () => { save.coins = coins() + 5; }};
  return {name: '1 elmas', pic: art('gem'), give: () => { save.gems = (save.gems || 0) + 1; }};
}
function machine(message = pulledToday() ? 'Makine uyuyor. Yarın yine çevir!' : 'Beş jetonla çevir!') {
  run = null;
  screen(`<h2>Hediye makinesi</h2><div class="gacha" id="gacha">${art('gachamachine', '100%')}</div>
    <div class="bubble purse">${art('token')} <b>${tokens()}</b></div><div class="bubble" id="note">${message}</div>
    <button class="big" id="pull">Çevir ${SPIN_COST} ${art('token')}</button>
    <button class="quiet" id="hub">Ana sayfa</button>`, 'party');
  on('hub', start);
  let busy = false;
  on('pull', () => {
    if (busy) return;
    if (pulledToday()) return oops($('pull'), 'Makine uyuyor. Yarın yine çevir!', 'token');
    if (tokens() < SPIN_COST) return oops($('pull'), 'Jeton için Beyza’yı ya da komşuyu doyur!', 'token');
    busy = true; save.tokens = tokens() - SPIN_COST; save.pulledOn = today(); count('pulls');
    const prize = drawPrize(); prize.give(); store();
    $('gacha').classList.add('shaking'); sfx('chime');
    later(() => {
      screen(`<h2>Hediyen!</h2><div class="prize">${prize.pic}</div><div class="bubble">${prize.name}</div>
        <button class="big" id="wear">Dükkana git</button><button class="quiet" id="hub">Ana sayfa</button>`, 'party');
      sfx('yay'); confetti(50);
      on('wear', () => shop(prize.group === 'pets' ? 'pets' : 'clothes')); on('hub', start);
    }, 1200);
  });
}
