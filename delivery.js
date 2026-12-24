// Delivery: take orders to the neighbours to earn play coins, then spend them on food brought home.
// Coins exist only inside the game.
const coins = () => save.coins || 0;
// Rewards are rationed by the day, so there is a reason to come back tomorrow. A missed day loses nothing.
const DAILY_COINS = 20;
const earnedToday = () => save.piggy?.day === today() ? save.piggy.got : 0;
// Returns what really went in: earnings stop at the daily limit, spending does not count.
const earn = n => {
  const got = n > 0 ? Math.min(n, DAILY_COINS - earnedToday()) : n;
  if (n > 0) save.piggy = {day: today(), got: earnedToday() + got};
  save.coins = coins() + got; store(); return got;
};
const dailyStar = game => { if (save.starred?.[game] === today()) return 0; save.starred = {...save.starred, [game]: today()}; return 1; };
const PRICES = [['icecream', 5], ['toast', 5], ['baklava', 8], ['pide', 8], ['kofte', 10], ['manti', 10]];
const dishById = id => DISHES.find(d => d.id === id);
const purse = () => `<div class="bubble purse">${art('coin')} <b>${coins()}</b></div>`;
const road = rider => `<div class="road"><span class="scooter">${art('scooter', '100%')}<span class="rider">${rider}</span></span></div>`;

function delivery() {
  run = null;
  screen(`<h2>${art('scooter')} Paket Servis</h2>${chefs('wave', '', 'beyza')}${purse()}
    <button class="big" id="take">Sipariş götür</button><button class="big alt" id="order">Yemek söyle</button>`, 'bazaar');
  on('take', () => takeOrder()); on('order', orderFood);
}
function takeOrder() {
  run = null;
  const [face, name] = shuffle(neighbours())[0], [dish, ...others] = shuffle(DISHES).slice(0, 3);
  screen(`<div class="friends"><span class="buyer">${art(face, '100%')}</span></div>
    <div class="bubble">${name} bunu istiyor:</div><div class="wish">${art(dish.icon)}</div>
    <div class="choices">${shuffle([dish, ...others]).map(d => `<button class="card" id="t-${d.id}"><b>${art(d.icon)}</b>${d.name}</button>`).join('')}</div>`, 'bazaar');
  let done = false;
  [dish, ...others].forEach(d => on('t-' + d.id, () => {
    if (done) return;
    if (d !== dish) return oops($('t-' + d.id), 'Bu değil! Bunu arıyoruz:', dish.icon);
    done = true; sfx('plop');
    screen(`<h2>Yola çıktık!</h2>${road(figure('beyza', 'wave'))}<div class="wish">${art(dish.icon)} ${art(face)}</div>`, 'bazaar');
    later(() => {
      const paid = earn(5);
      screen(`<h2>Teslim edildi!</h2><div class="friends"><span class="buyer">${art(face, '100%')}</span></div>
        <div class="bubble">${paid === 5 ? `${name} teşekkür etti. 5 altın kazandın!` : 'Kumbara bugünlük doldu. Yarın yine altın var!'}</div>${purse()}
        <button class="big" id="more">Bir sipariş daha</button><button class="quiet" id="back">Geri</button>`, 'party');
      sfx('yay'); confetti(30); on('more', takeOrder); on('back', delivery);
    }, 2600);
  }));
}
function orderFood() {
  run = null;
  screen(`<h2>Ne söyleyelim?</h2>${purse()}<div class="choices">${PRICES.map(([id, price]) => {
    const d = dishById(id);
    return `<button class="card decor${coins() < price ? ' locked' : ''}" id="y-${id}"><b>${art(d.icon)}</b>${d.name}<small>${price} ${art('coin')}</small></button>`;
  }).join('')}</div><button class="quiet" id="back">Geri</button>`, 'bazaar');
  on('back', delivery);
  let bought = false;
  PRICES.forEach(([id, price]) => on('y-' + id, () => {
    if (bought) return;
    if (coins() < price) return oops($('y-' + id), `${price - coins()} altın daha lazım`, 'coin');
    bought = true; earn(-price); sfx('plop');
    screen(`<h2>Yemeğin yolda!</h2>${road(figure('yunus', 'wave'))}<div class="wish">${art(dishById(id).icon)}</div>`, 'bazaar');
    later(() => arrived(id), 2600);
  }));
}
function arrived(id) {
  screen(`<h2>Geldi!</h2><div class="friends eating"><span id="eater">${figure(helper(), 'eat')}</span><span class="food">${art(dishById(id).icon, '100%')}</span></div>
    <div class="bubble">Bismillah... Ham ham! Elhamdülillah.</div><button class="big" id="back">Geri</button>`, 'party');
  sfx('yay'); on('back', delivery);
}
