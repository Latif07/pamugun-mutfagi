// Secret codes: tiny writing hidden around the game, typed into the code machine in the shop for a present.
// Each code works once. `spot` is the part of a screen the tiny writing sits on.
const CODES = {
  HURMA7: {spot: '.plots', gift: 'wall'},
  SIMIT3: {spot: '.tub.wet', gift: 'clothes'},
  NANE2: {spot: '.wheelbox', gift: 'table'},
  LALE9: {spot: '.road', gift: 'money'},
  FENER4: {spot: '.easel', gift: 'food'},
  BULUT8: {spot: '.friends.eating', gift: 'gems'},
  YILDIZ5: {spot: 'main:has(#eat) .table', gift: 'pet'},
  ZEYTIN6: {spot: null, gift: 'mystery'}, // told by a strolling cat that is tapped five times
};
const tidyCode = text => String(text).toLocaleUpperCase('tr').replace(/İ/g, 'I').replace(/[^A-Z0-9]/g, '');
const usedCodes = () => save.codes || [];
const tinyCode = code => `<small class="secret" translate="no">${code}</small>`;

new MutationObserver(() => {
  Object.entries(CODES).forEach(([code, {spot}]) => {
    const place = spot && document.querySelector(spot);
    if (place && !place.querySelector('.secret')) { place.classList.add('hides'); place.insertAdjacentHTML('beforeend', tinyCode(code)); }
  });
}).observe(document.querySelector('main'), {childList: true, subtree: true});

let strollerTaps = 0;
document.addEventListener('click', e => {
  const cat = e.target.closest('.stroller');
  if (!cat || ++strollerTaps % 5) return;
  cat.querySelector('.secret')?.remove();
  cat.insertAdjacentHTML('beforeend', tinyCode('ZEYTIN6'));
  setTimeout(() => cat.querySelector('.secret')?.remove(), 4000);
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
  const extra = from(shut.filter(g => g.group === 'clothes' || g.group === 'pets'), 'clothes');
  return {name: `${extra.name} + 20 altın`, pic: art('gift'), give: () => { extra.give(); save.coins = coins() + 20; }, tab: extra.tab};
}

function codeMachine(message = 'Gizli şifreyi yaz, onayla!') {
  run = null;
  const total = Object.keys(CODES).length;
  screen(`<h2>Şifre makinesi</h2>
    <div class="codebox">${art('lock')}<input id="code" class="name" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Şifre"></div>
    <div class="bubble" id="note">${message}</div>
    <button class="big" id="apply">Onayla</button>
    <p class="basket-count">${art('lock')} <b translate="no">${usedCodes().length}/${total}</b></p>
    <button class="quiet" id="back">Dükkana dön</button>`, 'party');
  on('back', () => shop());
  const apply = () => {
    const code = tidyCode($('code').value);
    if (!CODES[code]) return oops($('apply'), 'Bu şifre yanlış. İyi ara!', 'lock');
    if (usedCodes().includes(code)) return oops($('apply'), 'Bu şifreyi kullandın.', 'lock');
    const gift = codeGift(CODES[code].gift);
    gift.give(); save.codes = [...usedCodes(), code]; store();
    screen(`<h2>Şifre doğru!</h2><div class="prize">${gift.pic}</div><div class="bubble">${gift.name}</div>
      <button class="big" id="see">Dükkanda bak</button><button class="quiet" id="more">Başka şifre</button><button class="quiet" id="hub">Ana sayfa</button>`, 'party');
    sfx('yay'); confetti(50);
    on('see', () => shop(gift.tab)); on('more', () => codeMachine()); on('hub', start);
  };
  on('apply', apply);
  $('code').onkeydown = e => { if (e.key === 'Enter') apply(); };
}
