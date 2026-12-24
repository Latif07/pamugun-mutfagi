// The chosen pet and what it wears: one drawing used everywhere the pet appears.
const PETS = {
  cat: {name: 'Pamuk', art: 'cat', call: 'Miyav!', acc: "Pamuk'u", gen: "Pamuk'un", top: 18, eyes: [43, 37, 63], neck: 66},
  bunny: {name: 'Fındık', art: 'petbunny', coins: 60, call: 'Hop hop!', acc: "Fındık'ı", gen: "Fındık'ın", top: 30, eyes: [52, 41, 59], neck: 73},
  chick: {name: 'Limon', art: 'petchick', coins: 90, call: 'Cik cik!', acc: "Limon'u", gen: "Limon'un", top: 26, eyes: [50, 39, 61], neck: 72},
  lamb: {name: 'Bulut', art: 'petlamb', gems: 12, call: 'Mee!', acc: "Bulut'u", gen: "Bulut'un", top: 14, eyes: [50, 42, 58], neck: 73},
  bird: {name: 'Boncuk', art: 'petbird', gems: 15, call: 'Cik!', acc: "Boncuk'u", gen: "Boncuk'un", top: 14, eyes: [32, 42, 58], neck: 50},
  penguin: {name: 'Buz', art: 'petpenguin', coins: 80, call: 'Vak vak!', acc: "Buz'u", gen: "Buz'un", top: 20, eyes: [44, 40, 60], neck: 64},
  panda: {name: 'Bambu', art: 'petpanda', gems: 15, call: 'Mmm!', acc: "Bambu'yu", gen: "Bambu'nun", top: 24, eyes: [49, 37, 63], neck: 72},
  koala: {name: 'Pofuduk', art: 'petkoala', coins: 100, call: 'Hımm!', acc: "Pofuduk'u", gen: "Pofuduk'un", top: 28, eyes: [48, 38, 62], neck: 74},
  turtle: {name: 'Tosbik', art: 'petturtle', coins: 70, call: 'Tıp tıp!', acc: "Tosbik'i", gen: "Tosbik'in", top: 15, eyes: [37, 39, 61], neck: 62},
};
const myPet = () => PETS[save.pet] ? save.pet : 'cat';

// Clothes are drawn at the pet's own head, eyes and neck. One thing for the head and one for the body.
const petDress = (colour, spot) => p => shape(`M37 ${p.neck}h26l15 ${93 - p.neck}q-28 10-56 0z`, g(colour)) +
  dot(41, p.neck + 13, 3, g(spot)) + dot(58, p.neck + 9, 3, g(spot)) + dot(51, p.neck + 18, 3, g(spot));
const PET_WEAR = {
  bow: {slot: 'head', name: 'Pati kurdelesi', coins: 15, draw: p => oval(61, p.top + 6, 9, 6, g('pink'), -25) + oval(77, p.top + 6, 9, 6, g('pink'), 25) + dot(69, p.top + 7, 4.5, g('red'))},
  partyhat: {slot: 'head', name: 'Parti şapkası', coins: 30, draw: p => shape(`M37 ${p.top + 9}L50 ${p.top - 15}l13 24q-13 6-26 0z`, g('blue')) + dot(50, p.top - 14, 4.5, g('yellow'))},
  flowerpin: {slot: 'head', name: 'Pati çiçeği', coins: 25, draw: p => [[0, -7], [7, -2], [4, 6], [-4, 6], [-7, -2]].map(([x, y]) => dot(30 + x, p.top + 9 + y, 5, g('purple'))).join('') + dot(30, p.top + 9, 4, g('yellow'))},
  crown: {slot: 'head', name: 'Pati tacı', gems: 8, draw: p => shape(`M36 ${p.top + 8}l-2-18 10 9 6-13 6 13 10-9-2 18z`, g('gold')) + dot(50, p.top + 2, 3, g('red'))},
  specs: {slot: 'head', name: 'Pati gözlüğü', coins: 40, draw: p => p.eyes.slice(1).map(x => `<circle cx="${x}" cy="${p.eyes[0]}" r="9" fill="none" stroke="#3a5bd0" stroke-width="3.5"/>`).join('') + line(`M${p.eyes[1] + 9} ${p.eyes[0]}h${p.eyes[2] - p.eyes[1] - 18}`, '#3a5bd0', 3)},
  muffler: {slot: 'body', name: 'Pati atkısı', coins: 35, draw: p => line(`M30 ${p.neck}q20 11 40 0`, INK, 12) + line(`M30 ${p.neck}q20 11 40 0`, '#e5323d', 8) + shape(`M60 ${p.neck + 3}l10 20-10 3-8-19z`, g('red'))},
  pinkfrock: {slot: 'body', name: 'Pembe pati elbisesi', coins: 50, draw: petDress('pink', 'white')},
  bluefrock: {slot: 'body', name: 'Mavi pati elbisesi', coins: 50, draw: petDress('blue', 'yellow')},
  eidfrock: {slot: 'body', name: 'Bayramlık pati elbisesi', gems: 10, draw: petDress('purple', 'gold')},
};
const petWearing = slot => save.petWear?.[slot];
const petPicture = (size = '1em', pet = myPet(), wear = ['body', 'head'].map(petWearing)) =>
  art(PETS[pet].art, size).replace(/<\/svg>$/, () => wear.filter(id => PET_WEAR[id]).map(id => PET_WEAR[id].draw(PETS[pet])).join('') + '</svg>');
// Texts are written about Pamuk; another pet takes over the name. Things named after Pamuk keep it.
const petWords = text => myPet() === 'cat' ? text : text.replace(/Pamuk('un|'u)?(?! kapüşonu| minderi| hood| cushion)/g,
  (m, end) => end === "'u" ? PETS[myPet()].acc : end === "'un" ? PETS[myPet()].gen : PETS[myPet()].name);
function petVoice() {
  if (myPet() === 'cat') return sfx('meow');
  const high = {bunny: 700, chick: 1500, lamb: 380, bird: 1800, penguin: 520, panda: 300, koala: 340, turtle: 440}[myPet()];
  beep(high); setTimeout(() => beep(high * 1.15), 130);
}

// ---------- What each pet eats ----------
const PET_DISHES = {
  penguin: [{id: 'fishes', icon: 'fish', name: 'Balık tabağı', steps: [['fish', 'Kılçıksız balık koyalım'], ['water', 'Biraz su']]}],
  panda: [{id: 'shoots', icon: 'parsley', name: 'Yeşillik tabağı', steps: [['parsley', 'Taze yeşillik koyalım'], ['carrot', 'Azıcık havuç'], ['water', 'Biraz su']]}],
  koala: [{id: 'leaves', icon: 'parsley', name: 'Yaprak tabağı', steps: [['parsley', 'Taze yaprak koyalım'], ['water', 'Biraz su']]}],
  turtle: [{id: 'lettuce', icon: 'salad', name: 'Salata tabağı', steps: [['parsley', 'Taze yeşillik koyalım'], ['tomato', 'Biraz domates'], ['water', 'Biraz su']]}],
  bunny: [{id: 'salad', icon: 'carrot', name: 'Havuç tabağı', steps: [['carrot', 'Havuç koyalım'], ['parsley', 'Biraz maydanoz'], ['water', 'Biraz su']]},
    {id: 'greens', icon: 'parsley', name: 'Yeşillik tabağı', steps: [['parsley', 'Taze yeşillik koyalım'], ['appleslice', 'Azıcık elma'], ['water', 'Biraz su']]}],
  chick: [{id: 'corn', icon: 'maize', name: 'Mısır tabağı', steps: [['maize', 'Mısır koyalım'], ['rice', 'Biraz pirinç'], ['water', 'Biraz su']]}],
  lamb: [{id: 'grass', icon: 'parsley', name: 'Yeşillik tabağı', steps: [['parsley', 'Taze yeşillik koyalım'], ['carrot', 'Azıcık havuç'], ['water', 'Biraz su']]}],
  bird: [{id: 'seeds', icon: 'maize', name: 'Yem tabağı', steps: [['maize', 'Ufalanmış mısır koyalım'], ['appleslice', 'Azıcık elma'], ['water', 'Biraz su']]}],
};
