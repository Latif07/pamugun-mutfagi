// Chibi cooking friends: a big round head on a tiny body, built from parts so the arms can move.
// kid(who, pose), poses: hold, stir, eat, wave, tired.
const PEOPLE = {
  beyza: {style: 'girl', name: 'Beyza', skin: '#ffeadb', top: 'teal', apron: 'cream', legs: null, shoes: 'red'},
  yunus: {style: 'boy', name: 'Yunus', skin: '#e2ab7e', top: 'yellow', apron: 'red', legs: 'blue', shoes: 'brown'},
  baba: {style: 'man', name: 'Baba', skin: '#f2c49c', top: 'blue', apron: 'green', legs: 'dark', shoes: 'brown'},
  anne: {style: 'woman', name: 'Anne', skin: '#ffd9bd', top: 'purple', apron: 'pink', legs: null, shoes: 'brown'},
};
const SKINS = {light: '#ffe0c8', peach: '#f2c49c', tan: '#d79c6e', deep: '#9a6244'};
const CHEF_HAT = shape('M32 15q-13-1-9-11q6-8 15-3q9-10 22-1q11-6 16 3q4 11-9 12q-17-4-35 0z', g('white')) + line('M41 8v5M50 6v7M59 8v5', '#c9d5e6', 1.5);
// Animal and fruit hoods: the back is drawn behind the head, so only its rim and ears show.
const HOODS = {
  bunny: oval(33, 3, 9, 21, g('white'), -12) + oval(67, 3, 9, 21, g('white'), 12) + bare(oval(33, 2, 4, 15, '#ffb3cc', -12) + oval(67, 2, 4, 15, '#ffb3cc', 12)) + oval(50, 39, 38, 36, g('white')),
  chick: shape('M46 6q-4-14 4-12q2 3 0 8q6-10 11-6q1 6-7 11z', g('yellow')) + oval(50, 39, 38, 36, g('yellow')),
  berry: oval(50, 39, 38, 36, g('red')) + shape('M36 6l5-12 9 7 9-7 5 12q-14 6-28 0z', g('green')) + bare([[19, 30], [81, 30], [17, 50], [83, 50], [26, 14], [74, 14]].map(([x, y]) => oval(x, y, 1.6, 2.6, '#ffe08a')).join('')),
  kitten: shape('M14 30l2-34 28 18z', g('orange')) + shape('M86 30l-2-34-28 18z', g('orange')) + bare(shape('M19 20l1-17 14 10zM81 20l-1-17-14 10z', '#ffb3cc')) + oval(50, 39, 38, 36, g('orange')),
};
Object.assign(HOODS, {
  scarf: oval(50, 40, 37, 36, g('pink')) + shape('M18 52q-6 24 8 32q24 8 48 0q14-8 8-32z', g('pink')),
  dino: [[26, 8], [42, -2], [58, -2], [74, 8]].map(([x, y]) => shape(`M${x - 9} ${y + 8}l9-15 9 15z`, g('yellow'))).join('') + oval(50, 39, 38, 36, g('green')),
  space: line('M50 4V-10', INK, 3) + dot(50, -12, 5, g('red')) + oval(50, 40, 43, 41, g('glass')) + oval(9, 46, 7, 13, g('steel')) + oval(91, 46, 7, 13, g('steel')),
});
const HOOD_FRONT = {scarf: `<path fill-rule="evenodd" fill="${g('pink')}" d="M13 40a37 36 0 1 0 74 0a37 36 0 1 0-74 0zM23 47c0-13 12-21 27-21s27 8 27 21s-12 20-27 20s-27-7-27-20z"/>` + shine(32, 14, 8, 3.5, -25, .45) + line('M28 68q22 9 44 0', '#e8528a', 4), space: line('M20 70q30 12 60 0', '#93a3ba', 6), chick: shape('M45 11h10l-5 7z', g('orange')) + dot(40, 9, 1.8, INK) + dot(60, 9, 1.8, INK)};

// A small soft dot of an eye with one tiny highlight.
const kidEye = (x, y, rx, ry) => `<g stroke="none">${oval(x, y, rx, ry, '#4a2418')}${dot(x - rx * .3, y - ry * .38, rx * .34, '#fff')}</g>`;

function kid(who, pose = 'hold') {
  const {style} = PEOPLE[who];
  // Everyone wears what the player picked; wardrobes are only read once the game has started.
  const base = {hat: 'chef', dress: PEOPLE[who].top, apron: style === 'girl' ? 'tulip' : 'plain', clip: 'dot', hair: style === 'girl' ? 'hair' : 'dark', glasses: 'none'};
  const pick = slot => typeof wearingFor === 'function' && typeof save !== 'undefined' ? wearingFor(who, slot) : base[slot];
  const p = {...PEOPLE[who], top: pick('dress'), skin: SKINS[pick('skin')] || PEOPLE[who].skin};
  const tone = g(pick('hair'));
  const hood = HOODS[pick('hat')];
  const limb = (d, w = 6) => line(d, INK, w + 3.4) + line(d, p.skin, w);
  const hand = (x, y) => dot(x, y, 4.4, p.skin);
  const spoon = (x1, y1, x2, y2, rx, ry, turn) => line(`M${x1} ${y1}L${x2} ${y2}`, INK, 6) + line(`M${x1} ${y1}L${x2} ${y2}`, '#d08c48', 2.8) + oval(rx, ry, 5.5, 7.5, g('wood'), turn);
  const arm = (cls, body) => `<g class="${cls}">${body}</g>`;
  const restLeft = limb('M41 69q-9 3-10 13') + hand(31, 82);
  const restRight = limb('M59 69q9 3 10 13') + hand(69, 82);
  const arms = {
    hold: arm('arm-idle', spoon(25, 74, 15, 52, 13, 47, -24) + limb('M41 69q-13 5-16-4') + hand(25, 65)) + restRight,
    stir: restLeft + arm('arm-stir', spoon(78, 62, 92, 87, 93, 91, -28) + limb('M59 69q11 10 20-1') + hand(79, 68)),
    eat: restLeft + arm('arm-eat', spoon(69, 70, 59, 66, 55, 64, -60) + limb('M59 69q15 9 9 0') + hand(68, 69)),
    wave: restLeft + arm('arm-wave', limb('M59 69q16-1 19-16') + hand(78, 52)),
    tired: restLeft + restRight,
  };

  const clip = {
    dot: dot(75, 24, 4.5, g('pink')),
    bow: shape('M75 24l-11-8v15zM75 24l11-8v15z', g('red')) + dot(75, 24, 3.4, g('red')),
    flower: [0, 72, 144, 216, 288].map(a => oval(75 + 5.5 * Math.cos(a * Math.PI / 180), 23 + 5.5 * Math.sin(a * Math.PI / 180), 4, 4, g('pink'))).join('') + dot(75, 23, 3.2, g('yellow')),
    crown: shape('M64 19l-1-14 7 7 4-10 4 10 7-7-1 14z', g('gold')),
  }[pick('clip')];
  const emblem = {
    tulip: shape('M46 76l2 2 2-3 2 3 2-2q1 7-4 7t-4-7z', g('red')),
    heart: shape('M50 85q-9-5-5-10q3-3 5 1q2-4 5-1q4 5-5 10z', g('red')),
    strawberry: shape('M45 76q5-4 10 0q0 5-5 9q-5-4-5-9z', g('red')) + shape('M46 76l4-3 4 3z', g('green')),
    star: shape('M50 72l2.5 5 5 1-3.500 3.500 1 5-5-2.500-5 2.500 1-5-3.500-3.500 5-1z', g('gold')),
  }[pick('apron')];

  const pigtail = (x, turn) => oval(x, 56, 9, 14, tone, turn) + dot(x + (x < 50 ? 4 : -4), 46, 3.5, g('pink'));
  const hairBack = hood || (style === 'girl' ? pigtail(18, 24) + pigtail(82, -24) : style === 'woman' ? dot(50, 14, 17, tone) + oval(21, 52, 10, 22, tone, 8) + oval(79, 52, 10, 22, tone, -8) : '');
  const legs = p.legs
    ? shape('M40 82h20l1 11h-8l-3-6-3 6h-8z', g(p.legs))
    : line('M44 85v7', INK, 9) + line('M44 85v7', p.skin, 5.6) + line('M56 85v7', INK, 9) + line('M56 85v7', p.skin, 5.6);
  const body = shape(p.legs ? 'M40 63h20q7 3 6 10l-5 1 1 11q-12 4-24 0l1-11-5-1q-1-7 6-10z' : 'M40 63h20q5 3 6 9l-4 2 7 13q-19 7-38 0l7-13-4-2q1-6 6-9z', g(p.top)) +
    shape('M42 70q8-3 16 0l3 15q-11 4-22 0z', g(p.apron)) + (emblem || shape('M45 75h10v4q-5 4-10 0z', g('white')));

  // Fringes with scalloped edges, like soft little clouds of hair.
  const bangs = {
    girl: 'M16 47q-7-38 34-38t34 38q-8 3-11-6q-4 8-12 4q-4 7-12 3q-6 6-12 0q-8 5-13-2q-3 7-8 1z',
    boy: 'M18 40q-6-31 32-31t32 31q-7 2-10-6q-5 6-11 1q-6 6-12 0q-6 6-12 0q-6 5-10 0q-3 6-9 5z',
    woman: 'M17 49q-8-40 33-40t33 40q-9-2-12-16q-7 6-13 1q-9 10-20 7q-6 8-21 8z',
    man: 'M19 40q-5-30 31-30t31 30q-6-1-8-9q-7 4-12 0q-6 5-11 0q-7 5-12 0q-6 5-11 1q-2 7-8 8z',
  }[style];
  const hairFront = pick('hat') === 'scarf' ? '' : shape(bangs, tone) + shine(33, 20, 8, 3.5, -20, .4) + line('M57 16q9 2 14 10M62 14q8 3 12 9', '#ffffff55', 1.6);
  const beard = style === 'man' ? shape('M24 58q4 15 26 14t26-14q-7 9-17 4q-9-4-18 0q-11 5-17-4z', tone) : '';
  const girlish = style === 'girl' || style === 'woman';
  const [rx, ry] = style === 'man' ? [2.9, 3.6] : [3.6, 4.7];
  const eyes = pose === 'tired'
    ? line('M30 52q5 4 10 0M60 52q5 4 10 0', INK, 2.2)
    : `<g class="eyes">${kidEye(35, 52, rx, ry)}${kidEye(65, 52, rx, ry)}</g>` + (girlish ? line(`M${35 - rx} ${50}l-2.8-1.800M${65 + rx} ${50}l2.8-1.800`, INK, 1.5) : '');
  const glasses = pick('glasses') === 'round' ? `<g fill="none" stroke="#3b4a8c" stroke-width="2"><circle cx="35" cy="52" r="8.500"/><circle cx="65" cy="52" r="8.500"/><path d="M43.500 51q6.500-4 13 0M26.500 50l-8-3M73.500 50l8-3"/></g>` : '';
  const mouth = pose === 'tired' ? line('M47 63q3-2.500 6 0', '#b3303a', 1.8)
    : pose === 'hold' ? oval(50, 60.500, 2.3, 2.6, '#d9566a')
    : pose === 'eat' ? `<g class="chomp">${oval(50, 61, 4, 4.2, '#d9566a')}</g>`
    : shape('M46 59q4 1.200 8 0q-.500 5.500-4 5.500t-4-5.500z', '#d9566a');
  const blush = [27.5, 72.5].map(x => `<g stroke="none">${oval(x, 60.500, 7.5, 5, '#ff9fae')}</g>`).join('');
  const head = dot(17.500, 49, 4.5, p.skin) + dot(82.500, 49, 4.5, p.skin) +
    shape('M16 43q0-30 34-30t34 30q3 30-34 30t-34-30z', p.skin) + beard + hairFront + eyes + glasses + mouth + `<g opacity=".75">${blush}</g>`;
  const hat = hood ? HOOD_FRONT[pick('hat')] || '' : CHEF_HAT + (style === 'girl' ? clip : '');
  const sweat = pose === 'tired' ? `<g class="puff">${shape('M84 22q8 10 0 13t0-13z', g('blue'))}</g>` : '';

  // The head is drawn a little larger than the body, growing upwards from the neck.
  const big = part => `<g transform="translate(50 68) scale(1.14) translate(-50 -68)">${part}</g>`;
  return floor(96, 27) + big(hairBack) + legs + shape('M37 96q-1-6 7-6h4v6zM63 96q1-6-7-6h-4v6z', g(p.shoes)) + body + big(head + hat) + (style === 'girl' ? shape('M50 72l-10-4q-2 6 1 8zM50 72l10-4q2 6-1 8z', g('white')) + dot(50, 72, 2.6, g('white')) : '') + arms[pose] + sweat;
}
ART.beyza = kid('beyza');
ART['hat-chef'] = `<g transform="translate(-35 25) scale(1.7)">${CHEF_HAT}${shape('M30 16h40v12H30z', g('white'))}</g>`;
Object.entries(SKINS).forEach(([k, c]) => { ART['skin-' + k] = dot(50, 52, 34, c) + kidEye(39, 50, 4, 5.200) + kidEye(61, 50, 4, 5.200) + line('M42 66q8 7 16 0', INK, 3); });
['hair', 'dark', 'blonde', 'ginger'].forEach(k => { ART['hair-' + k] = oval(50, 54, 32, 32, '#ffe0c8') + shape('M16 54q-4-40 34-40t34 40q-7-2-10-13q-22 10-48 0q-2 9-10 13z', g(k)); });
ART['glasses-none'] = eye(34, 52, 9) + eye(66, 52, 9);
ART['glasses-round'] = `<g fill="none" stroke="#3b4a8c" stroke-width="6"><circle cx="30" cy="52" r="18"/><circle cx="70" cy="52" r="18"/><path d="M48 50q2-3 4 0"/></g>`;
Object.keys(HOODS).forEach(k => { ART['hat-' + k] = `<g transform="translate(-2 10) scale(1.04)">${HOODS[k]}${oval(50, 44, 24, 22, '#ffe0c8')}${kidEye(41, 46, 2.6, 3.4)}${kidEye(59, 46, 2.6, 3.4)}${HOOD_FRONT[k] || ''}</g>`; });

// A kid drawing sized by its container.
const figure = (who, pose) => `<svg class="art kid ${who}" viewBox="0 0 100 100" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${kid(who, pose)}</svg>`;
