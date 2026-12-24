// Today's tasks (three small things to do around the game) and Pamuk's bath.
const TASKS = [
  {id: 'cook', icon: 'soup', name: 'Bir yemek pişir', go: () => cuisines()},
  {id: 'cat', icon: 'cat', name: "Pamuk'u besle", go: () => catKitchen()},
  {id: 'beyza', icon: 'baklava', name: "Beyza'yı doyur", go: () => start()},
  {id: 'harvest', icon: 'carrot', name: 'Bahçeyle ilgilen', go: () => garden()},
  {id: 'art', icon: 'palette', name: 'Bir resim yap', go: () => games()},
  {id: 'wash', icon: 'sponge', name: 'Bulaşıkları yıka', go: () => washDishes(0)},
  {id: 'bath', icon: 'soap', name: "Pamuk'u yıka", go: () => bathCat()},
];
const TASK_GEMS = 2;
// The same three tasks all day, a different set on other days.
function todaysTasks() {
  let n = [...today()].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) >>> 0, 7);
  const pool = [...TASKS], picked = [];
  while (picked.length < 3) { n = (n * 1103515245 + 12345) >>> 0; picked.push(pool.splice((n >>> 16) % pool.length, 1)[0]); }
  return picked;
}
const tasksDone = () => save.tasks?.day === today() ? save.tasks.done : [];
function taskDone(id) {
  const done = tasksDone();
  if (done.includes(id) || !todaysTasks().some(t => t.id === id)) return;
  save.tasks = {day: today(), done: [...done, id]};
  if (save.tasks.done.length === 3) { save.gems = (save.gems || 0) + TASK_GEMS; confetti(40); sfx('yay'); }
  store();
}
function tasks() {
  run = null;
  const done = tasksDone(), all = done.length === 3;
  screen(`<h2>Günün görevleri</h2><div class="bubble">${all ? 'Hepsi tamam! 2 elmas kazandın.' : 'Üçünü de yap, 2 elmas kazan!'}</div>
    <div class="tasks">${todaysTasks().map(t => `<button class="card task${done.includes(t.id) ? ' complete' : ''}" id="task-${t.id}"><b>${t.icon === 'cat' ? petPicture() : art(t.icon)}</b><span>${t.name}</span><i>${done.includes(t.id) ? '✓' : '›'}</i></button>`).join('')}</div>
    <button class="quiet" id="hub">Ana sayfa</button>`, 'party');
  todaysTasks().forEach(t => on('task-' + t.id, () => done.includes(t.id) ? oops($('task-' + t.id), 'Bunu yaptın, aferin!') : t.go()));
  on('hub', start);
}

// ---------- Pamuk's bath: soap, rinse, dry ----------
const BATH = [
  {tool: 'soap', text: "Sabunla Pamuk'u köpürt", taps: 5},
  {tool: 'shower', text: 'Şimdi ılık suyla durula', taps: 5},
  {tool: 'towel', text: 'Havluyla güzelce kurula', taps: 3},
];
const BUBBLE_SPOTS = [[30, 30], [66, 26], [48, 52], [28, 66], [70, 64]];
function bathCat(stage = 0) {
  run = null;
  const step = BATH[stage];
  let taps = 0;
  const foam = stage === 1 ? BUBBLE_SPOTS : [];
  const foamHtml = ([x, y]) => `<i class="foam" style="left:${x}%;top:${y}%"></i>`;
  screen(`<h2>Pamuk'un banyosu</h2><div class="bubble">${art(step.tool)} ${step.text}</div>
    <div class="tub${stage === 2 ? ' wet' : ''}" id="tub">${petPicture('100%')}${foam.map(foamHtml).join('')}</div>
    <button class="big tool" id="tool" aria-label="${step.text}">${art(step.tool)}</button>`, 'cook');
  const use = () => {
    if (taps >= step.taps) return;
    taps++; const tub = $('tub');
    if (stage === 0) { tub.insertAdjacentHTML('beforeend', foamHtml(BUBBLE_SPOTS[taps - 1])); sfx('plop'); }
    else if (stage === 1) { tub.querySelector('.foam')?.remove(); beep(500 + taps * 90); }
    else { beep(600 + taps * 100); }
    sparkle(tub, 4);
    if (taps < step.taps) return;
    if (stage < 2) return later(() => bathCat(stage + 1), 700);
    later(bathed, 700);
  };
  on('tool', use); $('tub').onclick = use;
}
function bathed() {
  const first = save.bathed !== today();
  if (first) { save.bathed = today(); save.stars += 1; store(); }
  count('baths'); taskDone('bath');
  screen(`<h2>Pamuk mis gibi oldu!</h2><div class="friends"><span class="pet bob">${petPicture('100%')}</span></div>
    <div class="bubble">Mmm... Temizlik ne güzel!</div><button class="big" id="hub">Ana sayfa</button>`, 'party');
  petVoice(); confetti(30); on('hub', start);
}
