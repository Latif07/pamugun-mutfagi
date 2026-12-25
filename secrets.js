// Secret codes: tiny writing hidden around the game, typed into the code machine in the shop for a present.
// Lasting codes work once and only show up after enough play; three more come new every day.
// `spot` is the part of a screen the tiny writing sits on, `ready` says when it may appear.
const stampsSoFar = () => save.stamps || 0;
const CODES = {
  HURMA7: {en: 'DATE7', spot: '.plots', gift: 'wall', ready: () => (save.harvest || 0) >= 3},
  SIMIT3: {en: 'BAGEL3', spot: '.tub.wet', gift: 'clothes', ready: () => (save.baths || 0) >= 1},
  NANE2: {en: 'MINT2', spot: '.wheelbox', gift: 'table', ready: () => stampsSoFar() >= 3},
  LALE9: {en: 'TULIP9', spot: '.road', gift: 'money', ready: () => save.day >= 3},
  FENER4: {en: 'LANTERN4', spot: '.easel', gift: 'food', ready: () => save.day >= 4},
  BULUT8: {en: 'CLOUD8', spot: '.friends.eating', gift: 'gems', ready: () => (save.fed || 0) >= 3},
  YILDIZ5: {en: 'STAR5', spot: 'main:has(#eat) .table', gift: 'pet', ready: () => save.day >= 6},
  ZEYTIN6: {en: 'OLIVE6', spot: null, gift: 'mystery', ready: () => stampsSoFar() >= 2}, // a strolling cat, tapped nine times
  FINDIK2: {en: 'HAZEL2', spot: '#prize', gift: 'clothes', ready: () => stampsSoFar() >= 4},
  LIMON8: {en: 'LEMON8', spot: '.gacha', gift: 'money', ready: () => (save.pulls || 0) >= 1},
  INCIR3: {en: 'FIG3', spot: '.namelist', gift: 'table', ready: () => save.day >= 5},
  GUL4: {en: 'ROSE4', spot: '.pictures', gift: 'wall', ready: () => album().length >= 3},
  CEVIZ9: {en: 'WALNUT9', spot: '#board', gift: 'gems', ready: () => (save.washed || 0) >= 2},
  KIRAZ6: {en: 'CHERRY6', spot: 'main:has(#hear) .list', gift: 'food', ready: () => save.day >= 7},
  PETEK1: {en: 'HONEY1', spot: '.badges', gift: 'clothes', ready: () => save.day >= 8},
  HILAL7: {en: 'MOON7', spot: null, gift: 'pet', ready: () => stampsSoFar() >= 5}, // the moon at the top, tapped seven times
};

// ---------- Today's three codes: a new word, number and place each day ----------
const DAILY_WORDS = [['ARMUT', 'PEAR'], ['KAVUN', 'MELON'], ['ERIK', 'PLUM'], ['SEFTALI', 'PEACH'], ['ELMA', 'APPLE'], ['MANGO', 'MANGO'], ['KIVI', 'KIWI'], ['UZUM', 'GRAPE'], ['DUT', 'BERRY'], ['KAYISI', 'APRICOT']];
// Only places that take some doing to reach.
const DAILY_SPOTS = ['.tub.wet', '.friends.eating', '.road', 'main:has(#eat) .table', '.easel', '#board', '#prize', 'main:has(#hear) .list'];
const DAILY_GIFTS = ['coins', 'jewels', 'treat'];
function dailyCodes() {
  let n = [...today()].reduce((sum, c) => (sum * 33 + c.charCodeAt(0)) >>> 0, 11);
  const next = limit => { n = (n * 1103515245 + 12345) >>> 0; return (n >>> 16) % limit; };
  const words = [...DAILY_WORDS], spots = [...DAILY_SPOTS];
  return DAILY_GIFTS.map((gift, i) => {
    const [word, en] = words.splice(next(words.length), 1)[0], number = 10 + next(90);
    return {id: word + number, en: en + number, spot: spots.splice(next(spots.length), 1)[0], gift, i};
  });
}
const dailyUsed = () => save.daily?.day === today() ? save.daily.used : [];

const tidyCode = text => String(text).toLocaleUpperCase('tr').replace(/İ/g, 'I').replace(/[^A-Z0-9]/g, '');
const usedCodes = () => save.codes || [];
// Written in the language of the game; either spelling is accepted by the machine.
const shownCode = (id, en) => isEnglish() ? en : id;
const tinyCode = (text, daily) => `<small class="secret${daily ? ' daily' : ''}" translate="no">${text}</small>`;
const open_ = id => !usedCodes().includes(id) && CODES[id].ready();

function hideCodes() {
  const hide = (spot, text, daily) => {
    const place = spot && document.querySelector(spot);
    if (!place || place.querySelector(daily ? '.secret.daily' : '.secret:not(.daily)')) return;
    place.classList.add('hides'); place.insertAdjacentHTML('beforeend', tinyCode(text, daily));
  };
  Object.entries(CODES).forEach(([id, c]) => { if (c.spot && open_(id)) hide(c.spot, shownCode(id, c.en)); });
  dailyCodes().forEach(c => { if (!dailyUsed().includes(c.i)) hide(c.spot, shownCode(c.id, c.en), true); });
}
new MutationObserver(hideCodes).observe(document.querySelector('main'), {childList: true, subtree: true});

// Two codes answer to tapping: a strolling cat and the moon at the top.
function peek(on, id) {
  if (!open_(id)) return;
  on.querySelector('.secret')?.remove();
  on.insertAdjacentHTML('beforeend', tinyCode(shownCode(id, CODES[id].en)));
  setTimeout(() => on.querySelector('.secret')?.remove(), 2500);
}
let strollerTaps = 0, moonTaps = 0;
document.addEventListener('click', e => {
  const cat = e.target.closest('.stroller'), moon = e.target.closest('#day');
  if (cat && ++strollerTaps % 9 === 0) peek(cat, 'ZEYTIN6');
  if (moon && ++moonTaps % 7 === 0) peek(moon, 'HILAL7');
});

// What a code gives. When the present is already owned, money is given in its place.
function codeGift(kind) {
  const shut = goods().filter(g => !g.each && !g.owned());
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const money = n => ({name: `${n} altın`, pic: art('coin'), give: () => { save.coins = coins() + n; }, tab: 'popular'});
  const from = (list, tab) => list.length ? {...pick(list), tab} : money(40);
  if (kind === 'wall') return from(shut.filter(g => g.group === 'wall'), 'wall');
  if (kind === 'clothes') return from(shut.filter(g => g.group === 'clothes'), 'clothes');
  if (kind === 'table') return from(shut.filter(g => g.group === 'table'), 'table');
  if (kind === 'pet') return from(shut.filter(g => g.key.startsWith('pet:')), 'pets');
  if (kind === 'money') return money(50);
  if (kind === 'gems') return {name: '10 elmas', pic: art('gem'), give: () => { save.gems = (save.gems || 0) + 10; }, tab: 'gems'};
  if (kind === 'food') return {name: 'İki sürpriz yiyecek', pic: art(TREATS[0].icon), give: () => shuffle(TREATS).slice(0, 2).forEach(t => servePlate(t.icon)), tab: 'food'};
  if (kind === 'coins') return money(8);
  if (kind === 'jewels') return {name: '2 elmas', pic: art('gem'), give: () => { save.gems = (save.gems || 0) + 2; }, tab: 'gems'};
  if (kind === 'treat') { const treat = pick(TREATS); return {name: treat.name, pic: art(treat.icon), give: () => servePlate(treat.icon), tab: 'food'}; }
  const extra = from(shut.filter(g => g.group === 'clothes' || g.group === 'pets'), 'clothes');
  return {name: `${extra.name} + 20 altın`, pic: art('gift'), give: () => { extra.give(); save.coins = coins() + 20; }, tab: extra.tab};
}

function codeMachine(message = 'Oynadıkça yeni şifreler açılır. Her gün 3 şifre daha!') {
  run = null;
  const total = Object.keys(CODES).length;
  screen(`<h2>Şifre makinesi</h2>
    <div class="codebox">${art('lock')}<input id="code" class="name" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Şifre"></div>
    <div class="bubble" id="note">${message}</div>
    <button class="big" id="apply">Onayla</button>
    <p class="basket-count">${art('lock')} <b translate="no">${usedCodes().length}/${total}</b> ${art('wheel')} <b translate="no">${dailyUsed().length}/${DAILY_GIFTS.length}</b></p>
    <button class="quiet" id="back">Dükkana dön</button>`, 'party');
  on('back', () => shop());
  const apply = () => {
    const code = tidyCode($('code').value);
    const lasting = Object.keys(CODES).find(id => id === code || CODES[id].en === code);
    const fresh = dailyCodes().find(c => c.id === code || c.en === code);
    if (!lasting && !fresh) return oops($('apply'), 'Bu şifre yanlış. İyi ara!', 'lock');
    if (lasting ? usedCodes().includes(lasting) : dailyUsed().includes(fresh.i)) return oops($('apply'), 'Bu şifreyi kullandın.', 'lock');
    const gift = codeGift(lasting ? CODES[lasting].gift : fresh.gift);
    gift.give();
    if (lasting) save.codes = [...usedCodes(), lasting];
    else save.daily = {day: today(), used: [...dailyUsed(), fresh.i]};
    store();
    screen(`<h2>Şifre doğru!</h2><div class="prize">${gift.pic}</div><div class="bubble">${gift.name}</div>
      <button class="big" id="see">Dükkanda bak</button><button class="quiet" id="more">Başka şifre</button><button class="quiet" id="hub">Ana sayfa</button>`, 'party');
    sfx('yay'); confetti(50);
    on('see', () => shop(gift.tab)); on('more', () => codeMachine()); on('hub', start);
  };
  on('apply', apply);
  $('code').onkeydown = e => { if (e.key === 'Enter') apply(); };
}
