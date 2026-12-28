// The good-deed tree: one small kindness to do at home each day. Every "I did it" grows a leaf; there are no prizes.
const DEEDS = [
  {icon: 'plate', text: 'Sofrayı kurmaya yardım et'},
  {icon: 'heart', text: 'Annene ya da babana teşekkür et'},
  {icon: 'water', text: 'Ellerini yıkarken suyu boşa akıtma'},
  {icon: 'bread', text: 'Ekmeği israf etme'},
  {icon: 'soup', text: 'Komşuya ya da aileden birine bir şey ikram et'},
  {icon: 'cat', text: 'Bir hayvana su ya da mama ver (büyüğünle)'},
  {icon: 'star', text: 'Birine selam ver ve gülümse'},
  {icon: 'sponge', text: 'Kendi oyuncaklarını topla'},
  {icon: 'moon', text: 'Yemekten sonra Elhamdülillah de'},
  {icon: 'gift', text: 'Bir büyüğünü arayıp halini sor'},
];
const LEAF_SPOTS = [[100, 34], [72, 46], [128, 46], [52, 66], [100, 58], [148, 66], [78, 72], [122, 72], [40, 92], [160, 92], [66, 96], [134, 96],
  [100, 84], [86, 40], [114, 40], [60, 82], [140, 82], [92, 100], [110, 102], [52, 104], [148, 104], [88, 62], [114, 62], [72, 60], [128, 60], [100, 46], [46, 80], [154, 80], [80, 88], [120, 88]];
const leaves = () => save.deeds?.count || 0;
const deedDoneToday = () => save.deeds?.day === today();
// Deeds come in a fixed order, the next one after each deed done; today's stays on screen once done.
const todaysDeed = () => DEEDS[(leaves() - (deedDoneToday() ? 1 : 0)) % DEEDS.length];
const deedTree = () => svg('0 0 200 170',
  shape('M88 166q10-30 6-64h12q-4 34 6 64z', g('brown')) + oval(100, 72, 82, 58, '#cdeeb0') +
  LEAF_SPOTS.slice(0, leaves()).map(([x, y], i) => i % 7 === 6 ? dot(x, y, 10, g('pink')) + dot(x, y, 3.5, g('yellow')) : oval(x, y, 12, 8, g('green'), i * 47 % 90 - 45)).join(''), 'deedtree');
function deeds() {
  run = null;
  const deed = todaysDeed(), done = deedDoneToday();
  screen(`<h2>İyilik Ağacı</h2>${deedTree()}<p class="leafcount">${leaves()} <span>iyilik</span></p>
    <div class="deed">${art(deed.icon)}<b>${deed.text}</b></div>
    ${done ? '<div class="bubble">Allah razı olsun! Yarın yeni bir iyilik var.</div>' : '<p>Gerçekten yapınca dokun.</p><button class="big" id="did">Yaptım! 🤲</button>'}
    <button class="quiet" id="back">Geri</button>`, 'party');
  if ($('did')) on('did', () => { save.deeds = {day: today(), count: leaves() + 1}; store(); sfx('yay'); confetti(25); deeds(); });
  on('back', explore);
}
