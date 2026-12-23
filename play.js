// The extra places on the home screen: the corner shop, the matching game and their dishes.
const EXTRA_DISHES = [
  {id: 'sandwich', name: 'Peynirli Sandviç', icon: 'sandwich', ware: 'board', steps: [['add', 'bread', 'Ekmeği koyalım'], ['add', 'cheese', 'Peynir koyalım'], ['add', 'tomato', 'Domates ekle'], ['add', 'parsley', 'Maydanoz'], ['tap', 'hands', 'Sandviçi kapat!', 4]]},
  {id: 'fruit', name: 'Meyve Salatası', icon: 'fruit', ware: 'bowl', steps: [['add', 'banana', 'Muz dilimleyelim'], ['add', 'strawberry', 'Çilek ekle'], ['add', 'grape', 'Üzüm ekle'], ['add', 'lemon', 'Limon sıkalım'], ['tap', 'spoon', 'Yavaşça karıştır', 6]]},
  {id: 'maize', name: 'Közde Mısır', icon: 'maize', ware: 'pan', steps: [['add', 'corn', 'Mısırı koyalım'], ['add', 'salt', 'Bir tutam tuz'], ['tap', 'hands', 'Büyüğünle çevir!', 6], ['cook', 'fire', 'Kızarınca al']]},
  {id: 'toast', name: 'Kaşarlı Tost', icon: 'toast', ware: 'pan', steps: [['add', 'bread', 'Ekmeği koyalım'], ['add', 'cheese', 'Peynir koyalım'], ['add', 'oil', 'Biraz zeytinyağı'], ['cook', 'fire', 'Altın sarısı olunca al']]},
  {id: 'icecream', name: 'Maraş Dondurması', icon: 'icecream', ware: 'bowl', steps: [['add', 'milk', 'Şimdi süt'], ['add', 'sugar', 'Şeker ekle'], ['tap', 'spoon', 'Döv ve karıştır!', 10], ['tap', 'snow', 'Soğutmak için dokun!', 6], ['add', 'walnut', 'Üstüne ceviz']]},
  {id: 'parfait', name: 'Meyveli Parfe', icon: 'parfait', ware: 'bowl', steps: [['add', 'yogurt', 'Yoğurt koyalım'], ['add', 'strawberry', 'Çilek ekle'], ['add', 'banana', 'Muz dilimleyelim'], ['add', 'walnut', 'Üstüne ceviz']]},
  {id: 'baklava', name: 'Baklava', icon: 'baklava', ware: 'tray', steps: [['add', 'sheet', 'Yufkayı serelim'], ['add', 'walnut', 'Arasına ceviz'], ['add', 'oil', 'Biraz zeytinyağı'], ['cook', 'fire', 'Fırından tam zamanında al'], ['add', 'sugar', 'Şerbetini dök']]},
  {id: 'cookie', name: 'Bayram Kurabiyesi', icon: 'cookie', ware: 'bowl', decorate: 'cookie', steps: [['add', 'flour', 'Un koyalım'], ['add', 'sugar', 'Şeker ekle'], ['add', 'egg', 'Bir yumurta'], ['tap', 'hands', 'Hamuru yoğur!', 8]]},
  {id: 'pancake', name: 'Pankek', icon: 'pancake', ware: 'pan', decorate: 'pancake', steps: [['add', 'flour', 'Un koyalım'], ['add', 'egg', 'Bir yumurta'], ['add', 'milk', 'Şimdi süt'], ['tap', 'spoon', 'Karıştır!', 6], ['cook', 'fire', 'Kızarınca al']]},
  {id: 'crepe', name: 'Krep', icon: 'crepe', ware: 'pan', decorate: 'crepe', steps: [['add', 'flour', 'Un koyalım'], ['add', 'milk', 'Şimdi süt'], ['add', 'egg', 'Bir yumurta'], ['tap', 'spoon', 'Karıştır!', 6], ['cook', 'fire', 'Altın sarısı olunca al']]},
];
const PLACES = [
  {id: 'picnic', name: 'Piknik', icon: 'sandwich', dishes: ['sandwich', 'fruit']},
  {id: 'camp', name: 'Kamp', icon: 'maize', dishes: ['maize', 'toast']},
  {id: 'sweets', name: 'Tatlıcı', icon: 'icecream', dishes: ['icecream', 'parfait']},
  {id: 'eid', name: 'Bayram', icon: 'baklava', dishes: ['baklava', 'cookie']},
];

// ---------- Corner shop: Beyza is the shopkeeper ----------
const SHELF = ['bread', 'milk', 'egg', 'cheese', 'banana', 'tomato', 'date', 'olive', 'lemon'];
const SHELF_NAMES = {bread: 'Ekmek', milk: 'Süt', egg: 'Yumurta', cheese: 'Peynir', banana: 'Muz', tomato: 'Domates', date: 'Hurma', olive: 'Zeytin', lemon: 'Limon'};
const ROUNDS = 3;
let buyers = [];
function grocer(turn = 0) {
  run = {shop: true};
  if (!turn) buyers = shuffle(neighbours()).slice(0, ROUNDS);
  const [face, name] = buyers[turn], want = shuffle(SHELF).slice(0, turn ? 3 : 2), got = new Set();
  screen(`<h2>${art('stall')} Bakkal</h2><div class="friends"><span class="buyer">${art(face, '100%')}</span><span class="clerk">${figure('beyza', 'wave')}</span></div><div class="counter"></div>
    <div class="bubble">${name} bunları istiyor:</div><div class="list">${want.map(k => `<span class="item" id="w-${k}">${art(k)}</span>`).join('')}</div>
    <div class="choices">${SHELF.map(k => `<button class="card" id="sh-${k}"><b>${art(k)}</b>${SHELF_NAMES[k]}</button>`).join('')}</div>`, 'bazaar');
  SHELF.forEach(k => on('sh-' + k, () => {
    if (got.has(k) || got.size === want.length) return;
    if (!want.includes(k)) return oops($('sh-' + k), 'Bunu istemedi!');
    got.add(k); sfx('plop'); $('w-' + k).classList.add('done'); sparkle($('w-' + k), 8);
    if (got.size === want.length) later(() => turn < ROUNDS - 1 ? grocer(turn + 1) : reward(3, 'Dükkân çok güzel çalıştı!', () => grocer()), 800);
  }));
}

// ---------- Matching pairs ----------
function pairs() {
  run = null;
  const faces = shuffle(['soup', 'pide', 'baklava', 'icecream', 'cat', 'strawberry', 'manti', 'fruit']).slice(0, 6);
  const deck = shuffle([...faces, ...faces]);
  let open = [], found = 0, busy = false;
  screen(`<h2>Eşini bul!</h2><div class="pairs">${deck.map((k, i) => `<button class="card flip" id="p${i}" data-key="${k}"><b>${art('star')}</b></button>`).join('')}</div>`, 'party');
  deck.forEach((k, i) => on('p' + i, () => {
    const card = $('p' + i);
    if (busy || open.includes(i) || card.classList.contains('matched')) return;
    card.innerHTML = `<b>${art(k)}</b>`; card.classList.add('up'); beep(600); open.push(i);
    if (open.length < 2) return;
    const [a, b] = open.map(n => $('p' + n));
    if (deck[open[0]] === deck[open[1]]) {
      open = []; found++; a.classList.add('matched'); b.classList.add('matched'); sfx('plop'); sparkle(b, 8);
      if (found === faces.length) later(() => reward(2, 'Hepsini buldun!', pairs), 900);
    } else {
      busy = true;
      later(() => { [a, b].forEach(c => { c.innerHTML = `<b>${art('star')}</b>`; c.classList.remove('up'); }); open = []; busy = false; }, 1100);
    }
  }));
}
function reward(stars, text, again) {
  save.stars += stars; store(); run = null;
  screen(`<h1>${art('star', 52).repeat(stars)}</h1>${chefs()}<div class="bubble">${text}</div><button class="big" id="again">Bir daha</button><button class="quiet" id="hub">Ana sayfa</button>`, 'party');
  sfx('yay'); confetti(); on('again', again); on('hub', start);
}
