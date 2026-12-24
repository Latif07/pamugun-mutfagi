// Own names for Beyza, the family and the pets. Texts are written about Beyza and Pamuk; chosen names take their place.
const DEFAULT_NAMES = {
  person: Object.fromEntries(['beyza', 'yunus', 'baba', 'anne'].map(id => [id, PEOPLE[id].name])),
  pet: Object.fromEntries(Object.entries(PETS).map(([id, p]) => [id, p.name])),
};
// Turkish endings follow the last vowel of the name: Elif'i, Ada'yı, Tosbik'in, Lulu'ya.
function ending(name, kind) {
  const lower = name.toLocaleLowerCase('tr'), vowels = lower.match(/[aeıioöuüâîû]/g) || ['e'];
  const last = vowels[vowels.length - 1], open = /[aeıioöuüâîû]$/.test(lower);
  const i = 'aıâ'.includes(last) ? 'ı' : 'eiî'.includes(last) ? 'i' : 'ouû'.includes(last) ? 'u' : 'ü';
  if (kind === 'to') return `${name}'${open ? 'y' : ''}${'aıouâû'.includes(last) ? 'a' : 'e'}`;
  if (kind === 'of') return `${name}'${open ? 'n' : ''}${i}n`;
  return `${name}'${open ? 'y' : ''}${i}`;
}
const chosenName = (kind, id) => cleanName(save.names?.[kind + ':' + id] || '') || DEFAULT_NAMES[kind][id];

function applyNames() {
  Object.keys(DEFAULT_NAMES.person).forEach(id => { PEOPLE[id].name = chosenName('person', id); });
  Object.entries(PETS).forEach(([id, p]) => {
    const name = chosenName('pet', id);
    Object.assign(p, {name, acc: ending(name, 'obj'), gen: ending(name, 'of')});
  });
}
const renamed = () => myPet() !== 'cat' || PETS.cat.name !== DEFAULT_NAMES.pet.cat || PEOPLE.beyza.name !== DEFAULT_NAMES.person.beyza;
// Things named after Pamuk keep their name. One pass, so a new name is never renamed again.
const nameWords = text => !renamed() ? text : text.replace(/(?<!\p{L})(Pamuk|Beyza)(?!\p{L})(?! kapüşonu| minderi| hood| cushion)(?:(['’])(yı|ya|un|u|s)(?!\p{L}))?/gu, (match, who, mark, end) => {
  const name = who === 'Pamuk' ? PETS[myPet()].name : PEOPLE.beyza.name;
  if (!end) return name;
  if (end === 's') return name + mark + 's';
  return ending(name, end === 'ya' ? 'to' : end === 'un' ? 'of' : 'obj').replace("'", mark);
});

function namesScreen() {
  run = null;
  const pets = Object.keys(PETS).filter(id => id === 'cat' || id === myPet() || hasBought('pet:' + id));
  const row = (kind, id, picture) => `<label class="namerow"><span>${picture}</span><input id="nm-${kind}-${id}" class="name" maxlength="16" autocomplete="off" aria-label="İsim" placeholder="${DEFAULT_NAMES[kind][id]}" value="${chosenName(kind, id)}"></label>`;
  screen(`<h2>İsimler</h2><div class="bubble">İstediğin ismi yaz, sonra kaydet.</div>
    <div class="namelist">${Object.keys(DEFAULT_NAMES.person).map(id => row('person', id, figure(id, 'wave'))).join('')}${pets.map(id => row('pet', id, petPicture('100%', id))).join('')}</div>
    <button class="big" id="keepnames">Kaydet</button><button class="quiet" id="hub">Ana sayfa</button>`, 'party');
  on('hub', start);
  on('keepnames', () => {
    const names = {...save.names};
    [['person', Object.keys(DEFAULT_NAMES.person)], ['pet', pets]].forEach(([kind, ids]) => ids.forEach(id => {
      const name = cleanName($(`nm-${kind}-${id}`).value);
      if (name && name !== DEFAULT_NAMES[kind][id]) names[kind + ':' + id] = name; else delete names[kind + ':' + id];
    }));
    save.names = names; store(); applyNames(); sfx('yay'); start();
  });
}
