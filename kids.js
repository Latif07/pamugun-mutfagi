// Chibi cooking friends: a big round head on a tiny body, built from parts so the arms can move.
// kid(who, pose), poses: hold, stir, eat, wave, tired.
const PEOPLE = {
  beyza: {style: 'girl', name: 'Beyza', skin: '#fff2e8', top: 'yellow', apron: 'cream', legs: null, shoes: 'brown'},
  yunus: {style: 'boy', name: 'Yunus', skin: '#e2ab7e', top: 'yellow', apron: 'red', legs: 'blue', shoes: 'brown'},
  baba: {style: 'man', name: 'Baba', skin: '#f2c49c', top: 'blue', apron: 'green', legs: 'dark', shoes: 'brown'},
  anne: {style: 'woman', name: 'Anne', skin: '#ffd9bd', top: 'purple', apron: 'pink', legs: null, shoes: 'brown'},
};
const SKINS = {light: '#ffeee3', peach: '#f2c49c', tan: '#d79c6e', deep: '#9a6244'};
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

// Soft storybook drawing: warm thin outlines, flat pastel hair, small dot eyes set wide apart.
const KID_INK = '#9a5f48';
const HAIR = {hair: ['#b7805a', '#8a553a'], dark: ['#6d5a72', '#4c3c52'], blonde: ['#f8d27c', '#cf9a3c'], ginger: ['#f09a64', '#c0663a']};
const kidEye = (x, y, rx, ry) => `<g stroke="none">${oval(x, y, rx, ry, '#66302a')}${dot(x - rx * .3, y - ry * .45, rx * .22, '#fff')}</g>`;

// Beyza's fluffy cat-eared hood: a soft ring around the face and fringe, drawn at the size of the big head.
const PLUSH_RING = 'M50-4C86-4 98 20 98 45C98 68 82 80 50 80S2 68 2 45C2 20 14-4 50-4zM50 9C27 9 16 27 16 46C16 65 29 75 50 75S84 65 84 46C84 27 73 9 50 9z';
const plushEar = (x, side) => `<path d="M${x - 14 * side} 4Q${x - 12 * side}-22 ${x - 2 * side}-20Q${x + 12 * side}-14 ${x + 15 * side} 12z" fill="#fff8ee"/><path d="M${x - 8 * side} 1Q${x - 7 * side}-14 ${x - side}-12Q${x + 7 * side}-8 ${x + 9 * side} 7z" fill="#ffc4cc" stroke="none"/>`;
HOODS.plush = plushEar(22, 1) + plushEar(78, -1) + `<path d="M50-4C86-4 98 20 98 45C98 68 82 80 50 80S2 68 2 45C2 20 14-4 50-4z" fill="#fff8ee"/>`;
HOOD_FRONT.plush = `<path fill-rule="evenodd" fill="#fff8ee" d="${PLUSH_RING}"/>` + shine(24, 12, 9, 4.500, -38, .9) +
  `<g stroke="none">${oval(12, 62, 3.500, 3, '#ffdfc2')}${oval(88, 62, 3.500, 3, '#ffdfc2')}</g>` + shape('M76 14q8-7 13 0q-2 9-13 0zM76 14q-8 5-2 12q9 0 2-12z', '#ffb3c4') + dot(76, 14, 2.800, '#ff8fa8');

function kid(who, pose = 'hold') {
  const {style} = PEOPLE[who];
  // Everyone wears what the player picked; wardrobes are only read once the game has started.
  const base = {hat: 'chef', dress: PEOPLE[who].top, apron: style === 'girl' ? 'tulip' : 'plain', clip: 'dot', hair: style === 'girl' ? 'hair' : 'dark', glasses: 'none'};
  const pick = slot => typeof wearingFor === 'function' && typeof save !== 'undefined' ? wearingFor(who, slot) : base[slot];
  const p = {...PEOPLE[who], top: pick('dress'), skin: SKINS[pick('skin')] || PEOPLE[who].skin};
  const [tone, toneLine] = HAIR[pick('hair')] || HAIR.hair;
  const locks = body => `<g stroke="${toneLine}">${body}</g>`;
  // Hoods are drawn around the wider head.
  const roomy = part => part && (pick('hat') === 'plush' ? part : `<g transform="translate(50 46) scale(1.11 1.08) translate(-50 -44)">${part}</g>`);
  const hood = roomy(HOODS[pick('hat')]);
  const limb = (d, w = 6.5) => line(d, KID_INK, w + 3) + line(d, g(p.top), w);
  const hand = (x, y) => dot(x, y, 4.4, p.skin);
  const spoon = (x1, y1, x2, y2, rx, ry, turn) => line(`M${x1} ${y1}L${x2} ${y2}`, INK, 6) + line(`M${x1} ${y1}L${x2} ${y2}`, '#d08c48', 2.8) + oval(rx, ry, 5.5, 7.5, g('wood'), turn);
  const arm = (cls, body) => `<g class="${cls}">${body}</g>`;
  const restLeft = limb('M35 71q-7 3-8 10') + hand(27, 83);
  const restRight = limb('M65 71q7 3 8 10') + hand(73, 83);
  const arms = {
    hold: arm('arm-idle', spoon(25, 74, 15, 52, 13, 47, -24) + limb('M35 71q-9 4-10-5') + hand(25, 65)) + restRight,
    stir: restLeft + arm('arm-stir', spoon(80, 62, 93, 87, 94, 91, -28) + limb('M65 71q9 7 15-2') + hand(80, 68)),
    eat: restLeft + arm('arm-eat', spoon(69, 70, 59, 63, 55, 61, -60) + limb('M65 71q9 7 4 0') + hand(68, 69)),
    wave: restLeft + arm('arm-wave', limb('M65 71q13 0 15-17') + hand(80, 53)),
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

  const pigtail = (x, turn) => locks(oval(x, 60, 9.5, 13, tone, turn)) + dot(x + (x < 50 ? 4 : -4), 50, 3.5, g('pink'));
  const hairBack = hood || (style === 'girl' ? pigtail(15, 24) + pigtail(85, -24) : style === 'woman' ? locks(dot(50, 10, 15, tone) + oval(17, 56, 10, 21, tone, 8) + oval(83, 56, 10, 21, tone, -8)) : '');
  const legs = p.legs
    ? shape('M40 82h20l1 11h-8l-3-6-3 6h-8z', g(p.legs))
    : line('M44 85v7', INK, 9) + line('M44 85v7', p.skin, 5.6) + line('M56 85v7', INK, 9) + line('M56 85v7', p.skin, 5.6);
  const coat = g(p.top);
  const bare_coat = pick('apron') === 'none';
  const toggle = line('M43 80h14', '#7a4a34', 3.6) + dot(43, 80, 2, '#7a4a34') + dot(57, 80, 2, '#7a4a34');
  const pocket = shape('M33.500 80q4-2 8 0l-1 5q-3 2-6 0z', coat);
  const skirt = p.legs ? '' : shape('M36 81q14 5 28 0l5 9q-19 6-38 0z', '#8d4f45') + line('M33 87q17 5 34 0', '#f3c9a0', 1.2) + line('M41 84l-2 8M50 85v8M59 84l2 8', '#f3c9a0', 1.2);
  const body = skirt +
    shape('M38 66q12-5 24 0q11 5 9 16q-2 5-7 2q-14 5-28 0q-5 3-7-2q-2-11 9-16z', coat) + shine(39, 73, 3, 5, 30, .45) +
    (bare_coat ? line('M50 76v11', KID_INK, 1.2) + pocket + toggle : shape('M43 72q7-2 14 0l2 12q-9 3-18 0z', g(p.apron)) + (emblem || ''));

  // Thick fringes with a wavy edge.
  const bangs = {
    girl: 'M17 62c-7 2-11-4-7-9c-6-3-6-11 1-13c-4-9 3-17 11-17c1-11 13-18 23-14c8-8 24-7 30 2c11 1 18 12 15 22c3 9 1 18-2 24c-5 1-8-3-8-9c-4 3-10 1-11-4c-3 6-12 7-16 2c-4 7-15 7-18 0c-4 5-11 5-13 0c1 6-1 10-5 9c3 3 2 7 0 7z',
    boy: 'M15 45q-7-39 35-39t35 39q-7 2-10-5q-4 6-11 2q-5 6-12 1q-5 6-12 1q-5 5-11 0q-4 6-14 1z',
    woman: 'M14 52q-9-46 36-46t36 46q-9 0-12-15q-5 7-12 4q-8 9-20 6q-6 9-28 5z',
    man: 'M17 43q-5-34 33-34t33 34q-6-1-8-9q-6 5-12 1q-6 5-12 0q-6 5-12 0q-6 4-12 1q-2 6-10 7z',
  }[style];
  const hairFront = pick('hat') === 'scarf' ? '' : locks(shape(bangs, tone) + line('M21 33q2-8 10-10M36 16q7-6 15-3M62 13q10 1 15 10M45 40q6-2 8-9M68 37q4-3 4-8M26 42q4-1 6-5M14 51q3 3 7 1', toneLine, 1.4)) +
    shine(29, 20, 8, 4.500, -32, .38) + shine(56, 11, 7, 3, 8, .3);
  // With the plush hood on, a tumble of curls spills out over its edge.
  const curls = pick('hat') === 'plush' && style === 'girl'
    ? locks(shape('M22 40c-9-1-15 6-12 13c-7 3-7 13 1 15c-2 8 8 13 13 8c6 2 10-4 7-9c-5 1-8-3-6-7c-6 0-8-6-3-9c2-3 3-8 0-11z', tone) + line('M13 52q3 3 7 1M12 67q4 2 7-1', toneLine, 1.4)) + shine(15, 47, 3, 4.500, 30, .4)
    : '';
  const beard = style === 'man' ? locks(shape('M24 61q5 13 26 12t26-12q-8 8-17 3q-9-3-18 0q-10 5-17-3z', tone)) : '';
  const [rx, ry] = style === 'man' ? [2.8, 3.5] : [3.4, 4.3];
  const eyes = pose === 'tired'
    ? line('M29 55q5 3.500 10 0M61 55q5 3.500 10 0', KID_INK, 2)
    : pose === 'happy' ? line('M28.500 56q5.500-7 11 0M60.500 56q5.500-7 11 0', KID_INK, 2.4)
    : `<g class="eyes">${kidEye(34, 54, rx, ry)}${kidEye(66, 54, rx, ry)}</g>`;
  const glasses = pick('glasses') === 'round' ? `<g fill="none" stroke="#6b78b4" stroke-width="1.8"><circle cx="34" cy="54" r="8"/><circle cx="66" cy="54" r="8"/><path d="M42 53q8-4 16 0M26 52l-9-3M74 52l9-3"/></g>` : '';
  const mouth = pose === 'tired' ? line('M47.500 64q2.500-2 5 0', '#c4525a', 1.6)
    : pose === 'hold' ? bare(oval(50, 59.500, 1.800, 1.900, '#c8656a'))
    : pose === 'happy' ? shape('M43 58q7 2 14 0q-1 9-7 9t-7-9z', '#e0707a')
    : pose === 'eat' ? `<g class="chomp">${oval(50, 62, 3.400, 3.600, '#e0707a')}</g>`
    : shape('M47.500 59q2.500 .800 5 0q-.400 3.600-2.500 3.600t-2.500-3.600z', '#e0707a');
  const blush = [26.500, 73.500].map(x => `<g stroke="none">${oval(x, 63, 4.800, 4.200, '#f99ca2')}</g>`).join('');
  const head = dot(16, 52, 4.2, p.skin) + dot(84, 52, 4.2, p.skin) +
    shape('M16 45c1-20 15-30 34-30s33 10 34 30c0 6 4 11 3 17c-2 10-19 13-37 13s-35-3-37-13c-1-6 3-11 3-17z', p.skin) + beard + hairFront + eyes + glasses + mouth + `<g opacity=".8">${blush}</g>`;
  const hat = hood ? roomy(HOOD_FRONT[pick('hat')]) || '' : `<g transform="translate(50 12) scale(.84) translate(-50 -12)">${CHEF_HAT}</g>` + (style === 'girl' ? clip : '');
  const sweat = pose === 'tired' ? `<g class="puff">${shape('M84 22q8 10 0 13t0-13z', g('blue'))}</g>` : '';

  // The head is drawn a little larger than the body, growing upwards from the neck.
  const big = part => `<g transform="translate(50 68) translate(0 -6) scale(1.1) translate(-50 -68)">${part}</g>`;
  return floor(96, 27) + big(hairBack) + legs + (p.legs ? '' : line('M44 90v3M56 90v3', '#fff', 6)) + shape('M36 97q-1-6 7-6h6v6zM64 97q1-6-7-6h-6v6z', g(p.shoes)) + body + big(head + hat + curls) + (style === 'girl' ? `<g transform="translate(50 71) scale(.66) translate(-50 -73)">${shape('M49 72C42 63 33 66 36 73S46 76 49 73zM51 72C58 63 67 66 64 73S54 76 51 73zM48 74q-7 4-6 9q5 1 8-7zM52 74q7 4 6 9q-5 1-8-7z', '#fff') + oval(50, 73, 3, 2.600, '#fff')}</g>` : '') + arms[pose] + sweat;
}
ART.beyza = kid('beyza');
ART['hat-chef'] = `<g transform="translate(-35 25) scale(1.7)">${CHEF_HAT}${shape('M30 16h40v12H30z', g('white'))}</g>`;
Object.entries(SKINS).forEach(([k, c]) => { ART['skin-' + k] = dot(50, 52, 34, c) + kidEye(39, 50, 4, 5.200) + kidEye(61, 50, 4, 5.200) + line('M42 66q8 7 16 0', INK, 3); });
['hair', 'dark', 'blonde', 'ginger'].forEach(k => { ART['hair-' + k] = oval(50, 54, 32, 32, '#ffe0c8') + shape('M16 54q-4-40 34-40t34 40q-7-2-10-13q-22 10-48 0q-2 9-10 13z', g(k)); });
ART['glasses-none'] = eye(34, 52, 9) + eye(66, 52, 9);
ART['glasses-round'] = `<g fill="none" stroke="#3b4a8c" stroke-width="6"><circle cx="30" cy="52" r="18"/><circle cx="70" cy="52" r="18"/><path d="M48 50q2-3 4 0"/></g>`;
Object.keys(HOODS).forEach(k => { ART['hat-' + k] = `<g transform="${k === 'plush' ? 'translate(10 20) scale(.8)' : 'translate(-2 10) scale(1.04)'}">${HOODS[k]}${oval(50, 44, 24, 22, '#ffe0c8')}${kidEye(41, 46, 2.6, 3.4)}${kidEye(59, 46, 2.6, 3.4)}${HOOD_FRONT[k] || ''}</g>`; });

// Its wardrobe picture needs a face that fills the wider opening.
ART['hat-plush'] = `<g transform="translate(10 18) scale(.8)">${HOODS.plush}${oval(50, 46, 34, 29, '#ffe0c8')}${kidEye(37, 50, 3.500, 4.500)}${kidEye(63, 50, 3.500, 4.500)}${HOOD_FRONT.plush}</g>`;

// A kid drawing sized by its container.
const figure = (who, pose) => `<svg class="art kid ${who}" viewBox="0 0 100 100" stroke="${KID_INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${kid(who, pose)}</svg>`;
