// Treat boxes: treats come in a fixed order and can be seen before the box is opened, then go to Beyza or onto the table.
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
// The treat `k` places ahead in the line.
const treatAt = k => TREATS[((save.treatNo || 0) + k) % TREATS.length];
const takeTreat = () => { const treat = treatAt(0); save.treatNo = (save.treatNo || 0) + 1; return treat; };

function surpriseBoxes() {
  run = null;
  const free = freeBoxes(), done = boxesOpened() >= MAX_BOXES, treat = treatAt(0);
  screen(`<h2>Tatlı kutusu</h2><div class="bubble">${done ? 'Kutular bitti. Yarın yenileri gelecek!' : free ? 'Kutuda bu var. Aç bakalım!' : 'Bir kutu 10 altın.'}</div>
    <button class="giftbox" id="box" aria-label="${tr(treat.name)}"><span class="peek">${art(treat.icon)}</span>${art('boxred')}</button>
    <div class="bubble">${treat.name}</div>${nextRow('Sonra:', [1, 2, 3].map(k => ({name: treatAt(k).name, pic: art(treatAt(k).icon)})))}
    <p class="basket-count">${free ? `${art('gift')} <b>${free}</b>` : `${art('coin')} <b>${coins()}</b>`}</p>
    <button class="big" id="open">Aç</button><button class="quiet" id="hub">Ana sayfa</button>`, 'party');
  on('hub', start);
  let picked = false;
  const open = () => {
    if (picked) return;
    if (boxesOpened() >= MAX_BOXES) return oops($('box'), 'Kutular bitti. Yarın yenileri gelecek!', 'gift');
    if (!freeBoxes()) {
      if (coins() < BOX_PRICE) return oops($('box'), 'Altın lazım: yemek yap ya da sipariş götür!', 'coin');
      save.coins = coins() - BOX_PRICE;
    }
    picked = true; save.boxes = {day: today(), opened: boxesOpened() + 1};
    const got = takeTreat(); store(); sfx('plop'); openedBox(got); settle();
  };
  on('box', open); on('open', open);
}
function openedBox(treat) {
  run = null;
  screen(`<h2>İşte tatlın!</h2><button class="prize" id="prize" aria-label="${tr(treat.name)}">${art(treat.icon)}</button><div class="bubble" id="note">${treat.name}</div>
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
