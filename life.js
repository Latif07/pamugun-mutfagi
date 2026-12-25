// Everyday life around the kitchen: who is helping, the hungry cat, snack breaks, rest time and the parents' corner.
let mealsThisSession = 0;
const today = () => new Date().toDateString();
const helper = () => PEOPLE[save.helper] ? save.helper : 'beyza';
const catIsHungry = () => save.catFed !== today();

const helperPicker = () => `<div class="helpers">${Object.entries(PEOPLE).map(([id, p]) =>
  `<button class="helper${helper() === id ? ' used' : ''}" id="who-${id}">${figure(id, 'wave')}<span>${p.name}</span></button>`).join('')}</div>`;
function bindHelpers(redraw) {
  Object.keys(PEOPLE).forEach(id => on('who-' + id, () => { save.helper = id; store(); sfx('plop'); redraw(); say(PEOPLE[id].name + ' yardım ediyor'); }));
}

// ---------- Cat food: cooked, unsalted, no onion ----------
const CAT_DISHES = [
  {id: 'fish', name: 'Balık tabağı', steps: [['fish', 'Kılçıksız balık koyalım'], ['water', 'Biraz su'], ['carrot', 'Azıcık havuç']]},
  {id: 'chicken', name: 'Tavuklu mama', steps: [['chicken', 'Pişmiş tavuk koyalım'], ['rice', 'Biraz pirinç'], ['water', 'Biraz su']]},
];
const BAD_FOR_CATS = {onion: 'Soğan kedilere zarar verir!', chocolate: 'Çikolata kedilere zarar verir!', salt: 'Tuz kediye iyi gelmez!'};
const CAT_NAMES = {fish: 'Balık', chicken: 'Tavuk', water: 'Su', carrot: 'Havuç', rice: 'Pirinç', parsley: 'Yeşillik', tomato: 'Domates', maize: 'Mısır', appleslice: 'Elma', onion: 'Soğan', chocolate: 'Çikolata', salt: 'Tuz'};

const petMenu = () => PET_DISHES[myPet()] || CAT_DISHES;

function catKitchen() {
  run = null;
  screen(`<h2>Pamuk ne yesin?</h2><div class="friends"><button class="pet bob" aria-label="${PETS[myPet()].acc} sev">${petPicture('100%')}</button></div>
    <div class="grid">${petMenu().map(d => `<button class="card" id="cat-${d.id}"><b>${art(d.icon || d.id)}</b>${d.name}</button>`).join('')}</div><button class="big alt" id="bath">${art('soap')} Pamuk'u yıka</button><button class="quiet" id="swap">Hayvanımı değiştir</button><button class="quiet" id="rename">İsim değiştir</button>`, 'cook');
  on('bath', () => bathCat()); on('swap', () => shop('pets')); on('rename', namesScreen);
  petMenu().forEach(d => on('cat-' + d.id, () => catStep(d, 0)));
}
function catStep(dish, i) {
  if (i === dish.steps.length) return catEats(dish);
  run = {cat: true};
  const [icon, text] = dish.steps[i];
  const options = shuffle([icon, ...shuffle(Object.keys(BAD_FOR_CATS)).slice(0, 2)]);
  screen(`<p>${petPicture()} ${dish.name} · ${i + 1}/${dish.steps.length}</p><div class="bubble">${art(icon)} ${text}</div>
    <div class="stage"><span class="cook">${figure(helper(), 'stir')}</span><div class="catbowl" id="bowl">${art('plate', '100%')}<span class="added">${dish.steps.slice(0, i).map(s => art(s[0])).join('')}</span></div></div>
    <div class="choices">${options.map((o, n) => `<button class="card" id="c${n}"><b>${art(o)}</b>${CAT_NAMES[o]}</button>`).join('')}</div>`, 'cook');
  let picked = false;
  options.forEach((o, n) => on('c' + n, () => {
    if (picked) return;
    if (o !== icon) return oops($('c' + n), myPet() === 'cat' ? BAD_FOR_CATS[o] : 'Bu ona zarar verir!', icon);
    picked = true; sfx('plop'); fly(icon, $('c' + n), $('bowl'));
    later(() => catStep(dish, i + 1), 700);
  }));
}
function catEats(dish) {
  run = null; save.catFed = today(); save.stars += 1; store(); count('fed'); taskDone('cat');
  screen(`<h2>Afiyet olsun Pamuk!</h2><div class="friends eating"><span class="pet">${petPicture('100%')}</span><span class="food">${art(dish.icon || dish.id, '100%')}</span></div>
    <div class="bubble">Mmm... Çok güzelmiş! Yarın yine acıkırım.</div><button class="big" id="hub">Ana sayfa</button>`, 'party');
  petVoice(); setTimeout(petVoice, 900); confetti(40);
  on('hub', start);
}

// ---------- Snack break after the market ----------
const SNACKS = [['banana', 'Muz'], ['date', 'Hurma'], ['bread', 'Ekmek'], ['yogurt', 'Yoğurt']];
function snackBreak(stars) {
  run = null;
  screen(`<h2>Mola zamanı!</h2><div class="friends"><span id="eater">${figure(helper(), 'tired')}</span></div>
    <div class="bubble" id="note">Pazar yorucuydu, acıktım! Bana ne verirsin?</div>
    <div class="grid">${SNACKS.map(([k, n]) => `<button class="card" id="eat-${k}"><b>${art(k)}</b>${n}</button>`).join('')}</div>`, 'cook');
  let fed = false;
  SNACKS.forEach(([k]) => on('eat-' + k, () => {
    if (fed) return;
    fed = true; sfx('plop'); fly(k, $('eat-' + k), $('eater'));
    later(() => {
      $('eater').innerHTML = figure(helper(), 'eat');
      $('note').textContent = 'Bismillah... Ham ham!';
      say('Ham ham! Çok güzel.');
      later(() => marketReward(stars), 2000);
    }, 500);
  }));
}

// ---------- A calm place to stop ----------
function restTime() {
  run = null; mealsThisSession = 0;
  screen(`<h2>Mutfak toplandı!</h2><div class="friends"><span>${figure(helper(), 'wave')}</span><span class="pet">${petPicture('100%')}</span></div>
    <div class="bubble">Elhamdülillah, bugünlük bu kadar. Şimdi gerçek sofraya yardım edelim.</div><button class="big" id="hub">Tamam</button>`, 'sahur');
  on('hub', start);
}

// ---------- Parents' corner ----------
function parents() {
  run = null;
  screen(`<h2>Anne-Baba Köşesi</h2><div class="note">
    <p><b>Gerçek mutfakta:</b> Ocak, fırın ve bıçak yalnız bir büyükle.</p>
    <p><b>Alerji:</b> Tariflerde ceviz, susam (tahin), süt ürünleri, yumurta, buğday ve balık geçiyor.</p>
    <p><b>Oruç:</b> Çocuklar oruçla yükümlü değildir; oyun oruç tutmaya yönlendirmez.</p>
    <p><b>Gizlilik:</b> Reklam ve satın alma yok. İlerleme yalnız bu cihazda saklanır.</p></div>
    <p><b>Zorluk:</b></p><div class="levels"><button class="quiet${save.hard ? '' : ' used'}" id="easy">Kolay</button><button class="quiet${save.hard ? ' used' : ''}" id="hard">Zor</button></div>
    <p><b>Seslendirme:</b></p><div class="levels"><button class="quiet${save.voice ? '' : ' used'}" id="voiceoff">Kapalı</button><button class="quiet${save.voice ? ' used' : ''}" id="voiceon">Açık</button></div>
    <button class="big" id="hub">Geri</button>`, 'cook');
  on('voiceoff', () => { save.voice = false; store(); say(''); parents(); });
  on('voiceon', () => { save.voice = true; store(); parents(); });
  on('easy', () => { save.hard = false; store(); parents(); });
  on('hard', () => { save.hard = true; store(); parents(); });
  on('hub', start);
}
