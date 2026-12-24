// Surprise boxes: pick one of three, a cute treat jumps out, then it goes to Beyza or onto the table.
const TREATS = [
  {icon: 'treatbear', name: 'Ayıcık şekerliği'},
  {icon: 'treatbun', name: 'Civciv çöreği'},
  {icon: 'treatcake', name: 'Gökkuşağı pastası'},
  {icon: 'treatjelly', name: 'Yıldızlı jöle'},
  {icon: 'treatpudding', name: 'Kedili puding'},
  {icon: 'treatsticks', name: 'Renkli çubuklar'},
];
const FREE_BOXES = 1, BOX_PRICE = 10, MAX_BOXES = 3;
const boxesOpened = () => save.boxes?.day === today() ? save.boxes.opened : 0;
const freeBoxes = () => Math.max(0, FREE_BOXES - boxesOpened());

function surpriseBoxes() {
  run = null;
  const free = freeBoxes();
  screen(`<h2>Sürpriz kutular</h2><div class="bubble">${boxesOpened() >= MAX_BOXES ? 'Kutular bitti. Yarın yenileri gelecek!' : free ? 'Bir kutu seç bakalım!' : 'Bir kutu 10 altın. Hangisi?'}</div>
    <div class="boxes">${['boxred', 'boxblue', 'boxmint'].map((box, i) => `<button class="giftbox" id="box${i}" aria-label="Kutu">${art(box)}</button>`).join('')}</div>
    <p class="basket-count">${free ? `${art('gift')} <b>${free}</b>` : `${art('coin')} <b>${coins()}</b>`}</p>
    <button class="quiet" id="hub">Ana sayfa</button>`, 'party');
  on('hub', start);
  let picked = false;
  [0, 1, 2].forEach(i => on('box' + i, () => {
    if (picked) return;
    if (boxesOpened() >= MAX_BOXES) return oops($('box' + i), 'Kutular bitti. Yarın yenileri gelecek!', 'gift');
    if (!freeBoxes()) {
      if (coins() < BOX_PRICE) return oops($('box' + i), 'Altın lazım: yemek yap ya da sipariş götür!', 'coin');
      save.coins = coins() - BOX_PRICE;
    }
    picked = true; save.boxes = {day: today(), opened: boxesOpened() + 1}; store();
    $('box' + i).classList.add('shaking'); sfx('plop');
    later(() => openedBox(TREATS[Math.floor(Math.random() * TREATS.length)]), 800);
  }));
}
function openedBox(treat) {
  run = null;
  screen(`<h2>Sürpriz!</h2><button class="prize" id="prize" aria-label="${treat.name}">${art(treat.icon)}</button><div class="bubble" id="note">${treat.name}</div>
    <div class="friends"><span id="eater">${figure('beyza', 'wave')}</span></div>
    <button class="big" id="give">Beyza'ya ver</button><button class="quiet" id="keep">Sofraya koy</button>
    <button class="quiet" id="more">Bir kutu daha</button>`, 'party');
  sfx('yay'); confetti(30);
  on('more', surpriseBoxes);
  on('keep', () => { servePlate(treat.icon); store(); sfx('plop'); start(); });
  let eaten = false;
  const give = () => {
    if (eaten) return;
    eaten = true; fly(treat.icon, $('prize'), $('eater'));
    $('prize').classList.add('gone'); $('give').hidden = true; $('keep').hidden = true;
    taskDone('beyza'); addToken();
    later(() => { $('eater').innerHTML = figure('beyza', 'eat'); $('note').textContent = tr('Ham ham! Çok güzel.'); sfx('yay'); sparkle($('eater'), 10); say('Ham ham! Çok güzel.'); }, 500);
  };
  on('give', give); on('prize', give);
}
