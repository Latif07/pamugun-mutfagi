// "My album": the pictures made in the workshop are kept on this device and can be looked at again.
const ALBUM_MAX = 24;
const album = () => save.album || [];
const addToAlbum = picture => { save.album = [picture, ...album()].slice(0, ALBUM_MAX); store(); taskDone('art'); };
const keepPicture = (base, pieces) => addToAlbum({base, pieces: pieces.map(({kind, x, y, turn, baked}) => ({kind, x: Math.round(x), y: Math.round(y), turn, baked}))});
const keepColouring = (page, fills) => addToAlbum({page, fills: {...fills}});
const pictureHtml = ({base, pieces, page, fills}) => page !== undefined ? colouringSvg(page, fills) : `<div class="board ${base} finished">${pieces.map(p =>
  `<span class="placed${p.kind.startsWith('cut') ? ' cutter' : ''}" style="left:${p.x}%;top:${p.y}%;--turn:${p.turn}deg">${art(p.baked ? 'baked-' + p.kind : p.kind)}</span>`).join('')}</div>`;

function openAlbum() {
  run = null;
  if (!album().length) {
    screen(`<h2>Albümüm</h2><div class="bubble">Albümün boş. Atölyede ya da boyamada bir şey yap!</div><button class="big" id="to-workshop">Atölyeye git</button><button class="big alt" id="badges">${art('crown')} Rozetlerim</button>`, 'party');
    on('badges', badges);
    return on('to-workshop', workshop);
  }
  screen(`<h2>Albümüm</h2><button class="big alt" id="badges">${art('crown')} Rozetlerim</button><div class="pictures">${album().map((p, i) => `<button class="thumb" id="pic${i}" aria-label="Resim">${pictureHtml(p)}</button>`).join('')}</div>`, 'party');
  album().forEach((p, i) => on('pic' + i, () => showPicture(i)));
  on('badges', badges);
}
function showPicture(i) {
  screen(`<h2>Albümüm</h2><div class="bigpicture">${pictureHtml(album()[i])}</div>
    <button class="big" id="to-album">Geri</button><button class="quiet" id="remove">Sil</button>`, 'party');
  sfx('plop');
  on('to-album', openAlbum);
  // Deleting takes two presses.
  on('remove', () => {
    if ($('remove').classList.contains('sure')) { save.album = album().filter((_, n) => n !== i); store(); return openAlbum(); }
    $('remove').classList.add('sure'); $('remove').textContent = tr('Silmek için bir daha bas');
  });
}
