// People the family adds themselves. They help in the kitchen, can be dressed up and receive plates as
// neighbours. Their names stay on this device only.
const KINDS = {
  girl: {label: 'Kız çocuk', like: 'beyza'}, boy: {label: 'Erkek çocuk', like: 'yunus'},
  woman: {label: 'Kadın', like: 'anne'}, man: {label: 'Erkek', like: 'baba'},
};
const MAX_PEOPLE = 8;
// Names are typed by hand and placed into the page, so markup characters are dropped.
const cleanName = text => String(text).replace(/[<>&"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16);
const custom = () => save.people || [];
function register({id, name, kind}) { PEOPLE[id] = {...PEOPLE[KINDS[kind].like], name}; }
const loadPeople = () => custom().forEach(register);

// Everyone a plate can go to: the neighbours of the game and then the family's own people.
const neighbours = () => [...NEIGHBOURS, ...custom().map(p => {
  ART['person-' + p.id] = kid(p.id, 'wave');
  return ['person-' + p.id, p.name];
})];

function addPerson(name = '', kind = 'girl', message = 'Adını yaz, görünüşünü seç') {
  run = null;
  if (custom().length >= MAX_PEOPLE) return closet('Daha fazla kişi eklenemiyor');
  screen(`<h2>Yeni kişi</h2><div class="bubble" id="note">${message}</div>
    <input id="pname" class="name" maxlength="16" autocomplete="off" aria-label="İsim" value="${name}">
    <div class="helpers">${Object.entries(KINDS).map(([id, k]) => `<button class="helper${id === kind ? ' used' : ''}" id="kind-${id}">${figure(k.like, 'wave')}<span>${k.label}</span></button>`).join('')}</div>
    <button class="big" id="save">Ekle</button><button class="quiet" id="back">Geri</button>`, 'home');
  const typed = () => cleanName($('pname').value);
  Object.keys(KINDS).forEach(id => on('kind-' + id, () => addPerson(typed(), id, message)));
  on('back', () => closet());
  on('save', () => {
    if (!typed()) return addPerson('', kind, 'Önce bir isim yaz');
    const person = {id: 'p' + Date.now(), name: typed(), kind};
    save.people = [...custom(), person]; register(person); store(); sfx('yay');
    closet('Hoş geldin!', person.id);
  });
}
function removePerson(id) {
  save.people = custom().filter(p => p.id !== id);
  if (save.outfits) delete save.outfits[id];
  if (save.helper === id) delete save.helper;
  delete PEOPLE[id]; store();
  closet();
}
