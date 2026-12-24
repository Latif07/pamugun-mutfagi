// The garden: plant a seed and water it; it ripens the next day. Nothing ever withers.
const CROPS = {tomato: 'Domates', pepper: 'Biber', strawberry: 'Çilek', carrot: 'Havuç', maize: 'Süt mısır', parsley: 'Maydanoz'};
const PLOTS = 6, RIPE = 4;
let seed = 'tomato';

const plots = () => Array.from({length: PLOTS}, (_, i) => save.garden?.[i] || null);
function plotPicture(plot) {
  if (!plot) return art('soil');
  return art('soil') + (plot.stage === RIPE ? art(plot.crop) : art(['seedmound', 'sprout', 'bush'][plot.stage - 1]));
}
const plotLabel = plot => !plot ? 'Boş saksı' : plot.stage === RIPE ? CROPS[plot.crop] : 'Sulamak için dokun';

function garden(message = 'Tohum seç, saksıya dokun') {
  run = null;
  screen(`<h2>Bahçe</h2><div class="bubble" id="note">${message}</div>
    <div class="plots">${plots().map((plot, i) => `<button class="plot${plot?.stage === RIPE ? ' ripe' : ''}" id="plot${i}" aria-label="${plotLabel(plot)}">${plotPicture(plot)}${plot && plot.stage < RIPE ? `<i>${art('water')}</i>` : ''}</button>`).join('')}</div>
    <div class="tray">${Object.entries(CROPS).map(([id, name]) => `<button class="piece${id === seed ? ' used' : ''}" id="seed-${id}" aria-label="${name}">${art(id)}</button>`).join('')}</div>
    <p class="basket-count">${art('basket')} <b>${save.harvest || 0}</b></p>`, 'bazaar');
  Object.keys(CROPS).forEach(id => on('seed-' + id, () => { seed = id; sfx('plop'); garden(message); }));
  for (let i = 0; i < PLOTS; i++) on('plot' + i, () => tend(i));
}
function tend(i) {
  const next = plots(), plot = next[i];
  let message, sound = 'plop', picked = false;
  if (!plot) { next[i] = {crop: seed, stage: 1}; message = 'Bismillah, ektik! Şimdi sula.'; }
  else if (plot.stage === RIPE - 1 && plot.day === today()) { message = 'Şimdi uyku zamanı. Yarın olgunlaşacak!'; sound = 'tap'; }
  else if (plot.stage < RIPE) {
    next[i] = {...plot, stage: plot.stage + 1, day: today()};
    message = next[i].stage === RIPE ? 'Olgunlaştı! Toplamak için dokun.' : next[i].stage === RIPE - 1 ? 'Yarın olgunlaşacak, yine gel!' : 'Büyüyor! Bir daha sula.';
    taskDone('harvest');
    if (next[i].stage === RIPE) sound = 'chime';
  } else {
    next[i] = null; picked = true; save.harvest = (save.harvest || 0) + 1; message = 'Elhamdülillah, topladık!'; sound = 'yay';
  }
  save.garden = next; store(); sfx(sound);
  if (picked) { earn(1); taskDone('harvest'); }
  garden(message);
  sparkle($('plot' + i), picked ? 10 : 4);
  say(message);
}
