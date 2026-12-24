// Badges show what the child has done so far; the counting game is one more thing in the games corner.
const BADGES = [
  {icon: 'soup', name: 'İlk yemek', goal: 1, value: () => mealCount()},
  {icon: 'crown', name: 'Usta aşçı', goal: 10, value: () => mealCount()},
  {icon: 'carrot', name: 'Bahçıvan', goal: 10, value: () => save.harvest || 0},
  {icon: 'palette', name: 'Ressam', goal: 5, value: () => album().length},
  {icon: 'sponge', name: 'Tertemiz', goal: 3, value: () => save.washed || 0},
  {icon: 'soap', name: "Pamuk'un dostu", goal: 3, value: () => save.baths || 0},
  {icon: 'plate', name: 'Cömert', goal: 5, value: () => save.shared || 0},
  {icon: 'star', name: 'Sayı ustası', goal: 3, value: () => save.counted || 0},
];
const count = key => { save[key] = (save[key] || 0) + 1; store(); };

function badges() {
  run = null;
  screen(`<h2>Rozetlerim</h2><div class="badges">${BADGES.map((b, i) => {
    const have = Math.min(b.value(), b.goal);
    return `<button class="card medal${have === b.goal ? ' won' : ''}" id="badge${i}"><b>${art(b.icon)}</b><span>${b.name}</span><small>${have === b.goal ? '✓' : `${have} / ${b.goal}`}</small></button>`;
  }).join('')}</div><button class="big" id="to-album">Geri</button>`, 'party');
  BADGES.forEach((b, i) => on('badge' + i, () => { sfx(b.value() >= b.goal ? 'yay' : 'plop'); say(b.name); }));
  on('to-album', openAlbum);
}

// ---------- How many? ----------
const COUNT_THINGS = ['strawberry', 'carrot', 'tomato', 'banana', 'date', 'cat', 'cookie'];
const COUNT_ROUNDS = 5;
function countGame(round = 0, last = 0) {
  run = null;
  const max = save.hard ? 10 : 6;
  let n = last;
  while (n === last) n = 1 + Math.floor(Math.random() * max);
  const thing = shuffle(COUNT_THINGS)[0];
  const others = shuffle(Array.from({length: max}, (_, i) => i + 1).filter(x => x !== n)).slice(0, 2);
  const options = [n, ...others].sort((a, b) => a - b);
  screen(`<h2>Kaç tane?</h2><div class="bubble" id="note">Say bakalım, kaç tane var?</div>
    <div class="countbox">${Array.from({length: n}, (_, i) => `<button class="thing" id="thing${i}" aria-label="Say">${art(thing)}</button>`).join('')}</div>
    <div class="numbers">${options.map(x => `<button class="card number" id="n${x}">${x}</button>`).join('')}</div>
    <p class="basket-count">${art('star')} <b>${round + 1} / ${COUNT_ROUNDS}</b></p>`, 'bazaar');
  // Touching the things numbers them one by one, to help with counting.
  let counted = 0, answered = false;
  for (let i = 0; i < n; i++) on('thing' + i, () => {
    const el = $('thing' + i);
    if (el.dataset.n) return;
    el.dataset.n = ++counted; beep(450 + counted * 60); say(String(counted));
  });
  options.forEach(x => on('n' + x, () => {
    if (answered) return;
    if (x !== n) return oops($('n' + x), 'Bir daha sayalım!');
    answered = true; sfx('chime'); sparkle($('n' + x), 8); $('note').textContent = 'Aferin, doğru!'; say('Aferin, doğru!');
    later(() => {
      if (round + 1 < COUNT_ROUNDS) return countGame(round + 1, n);
      count('counted'); earn(2); reward(dailyStar('count'), 'Ne güzel saydın!', () => countGame());
    }, 1100);
  }));
}
