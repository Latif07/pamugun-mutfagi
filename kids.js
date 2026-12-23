// Cooking friends drawn from shared parts so their arms can move: kid(who, pose).
// Poses: hold, stir, eat, wave, tired.
const PEOPLE = {
  elif: {name: 'Elif', skin: '#fbcba4', top: 'teal', apron: 'cream', legs: null, shoes: 'red'},
  ali: {name: 'Ali', skin: '#d69a6b', top: 'yellow', apron: 'red', legs: 'blue', shoes: 'brown'},
  baba: {name: 'Baba', skin: '#e9b387', top: 'blue', apron: 'green', legs: 'dark', shoes: 'brown'},
};

function kid(who, pose = 'hold') {
  let p = PEOPLE[who];
  // Elif wears what the player picked; the wardrobe is only read once the game has started.
  const pick = slot => who === 'elif' && typeof wearing === 'function' && typeof save !== 'undefined' ? wearing(slot) : {dress: 'teal', clip: 'dot', apron: 'tulip'}[slot];
  if (who === 'elif') p = {...p, top: pick('dress')};
  const clip = {
    dot: dot(68, 23, 4, g('pink')),
    bow: shape('M68 23l-10-7v13zM68 23l10-7v13z', g('red')) + dot(68, 23, 3, g('red')),
    flower: [0, 72, 144, 216, 288].map(a => oval(68 + 5 * Math.cos(a * Math.PI / 180), 22 + 5 * Math.sin(a * Math.PI / 180), 3.6, 3.6, g('pink'))).join('') + dot(68, 22, 3, g('yellow')),
    crown: shape('M60 22l-1-13 6 6 4-9 4 9 6-6-1 13z', g('gold')),
  }[pick('clip')];
  const emblem = {
    tulip: shape('M45.5 68l2.5 2 2-3 2 3 2.5-2q1 8-4.5 8t-4.5-8z', g('red')),
    heart: shape('M50 78q-10-6-6-11q3-3 6 1q3-4 6-1q4 5-6 11z', g('red')),
    strawberry: shape('M44 68q6-4 12 0q0 6-6 11q-6-5-6-11z', g('red')) + shape('M45 68l5-4 5 4z', g('green')),
    star: shape('M50 64l3 5 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z', g('gold')),
  }[pick('apron')];
  const limb = (d, w = 5) => line(d, INK, w + 3.6) + line(d, p.skin, w);
  const hand = (x, y) => dot(x, y, 3.8, p.skin);
  const spoon = (x1, y1, x2, y2, rx, ry, turn) => line(`M${x1} ${y1}L${x2} ${y2}`, INK, 6) + line(`M${x1} ${y1}L${x2} ${y2}`, '#d08c48', 2.8) + oval(rx, ry, 5.5, 8, g('wood'), turn);
  const arm = (cls, body) => `<g class="${cls}">${body}</g>`;
  const restLeft = limb('M39 56q-11 7-12 21') + hand(27, 78);
  const restRight = limb('M61 56q11 7 12 21') + hand(73, 78);
  const arms = {
    hold: arm('arm-idle', spoon(21, 56, 14, 31, 12.5, 26, -16) + limb('M39 56Q27 66 21 53') + hand(21, 53)) + restRight,
    stir: restLeft + arm('arm-stir', spoon(80, 52, 93, 84, 94, 89, -24) + limb('M61 56Q72 68 82 58') + hand(82, 58)),
    eat: restLeft + arm('arm-eat', spoon(70, 60, 58, 47, 56, 45, -50) + limb('M61 56Q80 72 69 58') + hand(69, 58)),
    wave: restLeft + arm('arm-wave', limb('M61 56Q78 54 80 35') + hand(80, 33)),
    tired: restLeft + restRight,
  };

  const hairBack = who === 'elif' ? shape('M65 23q21-3 20 17q0 11 8 17q-17 3-21-12q-2-9-10-12z', g('hair')) : '';
  const legs = p.legs
    ? shape('M39 72h22l2 20h-10l-3-12-3 12H37z', g(p.legs))
    : line('M43 76v15', INK, 9) + line('M43 76v15', p.skin, 5.5) + line('M57 76v15', INK, 9) + line('M57 76v15', p.skin, 5.5);
  const body = shape(p.legs ? 'M41 49h18q7 2 8 10l-7 3 1 16q-11 4-22 0l1-16-7-3q1-8 8-10z' : 'M41 49h18q6 2 7 8l-5 3 6 21q-17 6-34 0l6-21-5-3q1-6 7-8z', g(p.top)) +
    shape('M44 51v10h-5l-3 19q14 5 28 0l-3-19h-5V51', g(p.apron)) + line('M39 62q11 3 22 0', '#e5323d', 2.6) +
    (who === 'elif' ? emblem : shape('M44 67h12v6q-6 5-12 0z', g('white')));

  const hairFront = {
    elif: shape('M32 36q-4-22 18-22t18 22q-4-4-5-12q-13 1-20-5q-3 8-11 17z', g('hair')) + clip,
    ali: shape('M32 30q-5-18 18-18t18 18q-5-2-6-8q-4 4-9 0q-5 5-10 0q-3 4-5 0q-2 5-6 8z', g('dark')),
    baba: shape('M32 33q-4-21 18-21t18 21q-3-3-4-10q-14 4-28 0q-1 7-4 10z', g('dark')),
  }[who];
  const beard = who === 'baba' ? shape('M34 36q1 17 16 17t16-17q-3 9-10 7q-6-4-12 0q-7 2-10-7z', g('dark')) : '';
  const eyes = pose === 'tired'
    ? line('M40 34q3.5 3 7 0M53 34q3.5 3 7 0', INK, 2.2)
    : `<g class="eyes">${eye(43, 34.5, who === 'baba' ? 2.9 : 3.9)}${eye(57, 34.5, who === 'baba' ? 2.9 : 3.9)}</g>` +
      (who === 'elif' ? line('M39 32l-3-2M61 32l3-2', INK, 1.4) : '');
  const mouth = pose === 'tired' ? line('M45 45q5-3 10 0', '#b3303a', 2.4)
    : `<g class="${pose === 'eat' ? 'chomp' : ''}">${shape('M44.5 42q5.5 2 11 0q-1 5-5.5 5t-5.5-5z', '#b3303a')}</g>`;
  const head = `<g transform="translate(50 52.2) scale(1.14) translate(-50 -50)">` +
    dot(32.5, 35, 3.6, p.skin) + dot(67.5, 35, 3.6, p.skin) +
    shape('M33 29q0-13 17-13t17 13q1 21-17 21t-17-21z', p.skin) + beard + hairFront +
    shape('M37 17q-11-2-7-10q5-6 12-2q7-7 16 0q8-4 12 2q4 8-7 10q-13-3-26 0z', g('white')) + line('M43 10v5M50 8v6M57 10v5', '#c9d5e6', 1.5) +
    eyes + line('M40 29.5q3-2 6.5-.5M53.5 29q3.5-1.5 6.5.5', INK, 1.5) + line('M49 39q1 1 2 0', '#c9795a', 1.4) + mouth +
    `<g stroke="none" opacity=".6">${oval(38.5, 41, 4, 2.6, '#ff6f7d')}${oval(61.5, 41, 4, 2.6, '#ff6f7d')}</g></g>`;
  const sweat = pose === 'tired' ? `<g class="puff">${shape('M72 20q8 10 0 13t0-13z', g('blue'))}</g>` : '';

  return floor(96, 25) + hairBack + legs + shape(p.legs ? 'M35 96q-1-7 7-7h5v7zM65 96q1-7-7-7h-5v7z' : 'M36 96q-1-7 7-7h4v7zM64 96q1-7-7-7h-4v7z', g(p.shoes)) +
    body + head + arms[pose] + sweat;
}
ART.elif = kid('elif', 'hold');

// A kid drawing sized by its container.
const figure = (who, pose) => `<svg class="art kid ${who}" viewBox="0 0 100 100" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${kid(who, pose)}</svg>`;
