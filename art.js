// Original drawings for the game: art(key, size) returns an inline SVG in a 100x100 box.
const INK = '#6a3524';

// Shared gradients live in one always-rendered SVG so every drawing can point at them.
const TONES = {
  honey: ['#ffe2a6', '#eeb458'], red: ['#ff8a70', '#d8262f'], orange: ['#ffc266', '#ee6c1c'], yellow: ['#fff27a', '#f5ad12'], green: ['#a5e66a', '#2f9140'],
  teal: ['#55e0cf', '#0b8f91'], blue: ['#8fd4ff', '#2f6fd0'], purple: ['#cf9cf5', '#6f3aa8'], pink: ['#ffb3cc', '#e8528a'],
  cream: ['#fffdf2', '#f4ddb0'], bread: ['#ffd584', '#d98a2b'], wood: ['#e8ac66', '#a4622c'], brown: ['#b9724a', '#6d3418'],
  white: ['#ffffff', '#dbe7f5'], skin: ['#ffe4cc', '#f7b98c'], tan: ['#f8d0a8', '#dc9a6c'], dark: ['#6d6a85', '#2c2a3f'],
  hair: ['#8a4b2c', '#4d2212'], blonde: ['#ffe69a', '#d9a030'], ginger: ['#ff9a54', '#b84a12'], glass: ['#f4fcff', '#b9e2f7'], steel: ['#f1f5fb', '#93a3ba'], gold: ['#fff3a0', '#e99a06'],
};
const g = name => `url(#g-${name})`;
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${
  Object.entries(TONES).map(([k, [a, b]]) => `<radialGradient id="g-${k}" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`).join('')
}</defs></svg>`);

const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const oval = (x, y, rx, ry, fill, turn = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" transform="rotate(${turn} ${x} ${y})"/>`;
const line = (d, color = INK, width = 3) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
const bare = body => `<g stroke="none">${body}</g>`;
const shine = (x, y, rx, ry, turn = -30, a = .6) => bare(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${a}" transform="rotate(${turn} ${x} ${y})"/>`);
const floor = (y = 92, rx = 34) => bare(`<ellipse cx="50" cy="${y}" rx="${rx}" ry="5" fill="#4a1d10" opacity=".18"/>`);
const word = (text, y, size) => `<text x="50" y="${y}" font-size="${size}" font-weight="800" text-anchor="middle" fill="${INK}" stroke="none">${text}</text>`;

// Big glossy eyes that blink, rosy cheeks and a smile.
const eye = (x, y, r) => bare(dot(x, y, r, '#3b1d16') + dot(x - r * .3, y - r * .35, r * .42, '#fff') + dot(x + r * .35, y + r * .35, r * .18, '#fff'));
const face = (x, y, s = 1) => `<g class="eyes">${eye(x - 10 * s, y, 4.2 * s)}${eye(x + 10 * s, y, 4.2 * s)}</g>` +
  bare(oval(x - 17 * s, y + 7 * s, 4.8 * s, 3.2 * s, '#ff6f7d', 0).replace('/>', ' opacity=".55"/>') + oval(x + 17 * s, y + 7 * s, 4.8 * s, 3.2 * s, '#ff6f7d').replace('/>', ' opacity=".55"/>')) +
  shape(`M${x - 6 * s} ${y + 6 * s}q${6 * s} ${11 * s} ${12 * s} 0q${-6 * s} ${2 * s} ${-12 * s} 0z`, '#b3303a');

const bowl = (food, side) => floor(91, 36) + shape('M8 48h84q-3 42-42 42T8 48z', g(side)) + oval(50, 48, 42, 13, g('white')) + oval(50, 49, 36, 9, g(food)) + shine(22, 66, 4, 11, 30);
const steam = `<g class="puff">${line('M36 30q-9-8 0-16M52 26q-9-9 0-19M68 30q-9-8 0-16', '#fff', 6)}</g>`;

// Pamuk the cat.
const cat = floor(94, 34) +
  `<g class="tail">${line('M70 84q24 4 20-26', INK, 13)}${line('M70 84q24 4 20-26', '#f9a14a', 9)}</g>` +
  oval(50, 76, 25, 19, g('white')) + oval(39, 91, 10, 6, g('white')) + oval(61, 91, 10, 6, g('white')) + line('M38 91v4M62 91v4', INK, 1.5) +
  shape('M20 40L19 6l27 17z', g('orange')) + shape('M80 40L81 6 54 23z', g('white')) + bare(shape('M25 30l-1-16 13 9zM75 30l1-16-13 9z', '#ff9db4')) +
  oval(50, 44, 33, 28, g('white')) + bare(shape('M50 17q27-1 31 24q-22 2-31-24z', g('orange'))) +
  line('M28 66q22 13 44 0', '#e5323d', 6) + dot(50, 74, 5.5, g('gold')) +
  `<g class="eyes">${eye(37, 43, 6.5)}${eye(63, 43, 6.5)}</g>` + bare(oval(27, 53, 6, 4, '#ff9db4') + oval(73, 53, 6, 4, '#ff9db4')) +
  shape('M46 51h8l-4 5z', '#ff6f8e') + line('M50 56q-3 7-9 3M50 56q3 7 9 3', INK, 2) + line('M22 51l-16-3M22 57l-15 4M78 51l16-3M78 57l15 4', INK, 1.5);

// Neighbours share one body and head.
const person = (skin, cloth, back, front) => floor(94) + back + shape('M16 94q3-30 34-30t34 30z', g(cloth)) + oval(50, 46, 27, 27, g(skin)) + front + face(50, 48);
const scarf = tone => shape('M14 82q-7-72 36-72t36 72q-13 8-36 8t-36-8z', g(tone));
const fringe = tone => shape('M24 40q7-23 26-23t26 23q-25-12-52 0z', g(tone));

const ART = {
  beyza: '', cat,
  auntie: person('skin', 'purple', scarf('pink'), fringe('purple') + dot(68, 22, 5, g('yellow'))),
  grandpa: person('tan', 'blue', '', shape('M25 36q2-24 25-24t25 24q-25-9-50 0z', g('white')) + line('M31 40h12M57 40h12', '#fff', 3) +
    shape('M28 60q10-7 22 2q12-9 22-2q-3 24-22 24t-22-24z', g('white'))),
  grandpa2: person('skin', 'green', '', shape('M24 36q2-24 26-24t26 24q-26-10-52 0z', g('brown')) + line('M27 28h46', '#f4ddb0', 4) +
    `<g fill="none" stroke="#3b4a8c" stroke-width="2.4"><circle cx="40" cy="48" r="8.5"/><circle cx="60" cy="48" r="8.5"/><path d="M48.5 47q1.5-2 3 0"/></g>` + shape('M34 62q8-7 16 0q8-7 16 0q-8 7-16 1q-8 6-16-1z', g('steel'))),
  abla: person('skin', 'orange', shape('M22 76q-12-62 28-62t28 62q-10 4-14-6l-28 0q-4 10-14 6z', g('hair')), shape('M24 42q6-24 26-24t26 24q-18-2-28-14q-8 12-24 14z', g('hair')) + dot(72, 30, 5, g('pink'))),

  soup: steam + bowl('orange', 'teal') + bare(line('M36 49q9 5 19 0', '#c9302c', 4) + dot(63, 47, 3, '#3f9a41') + dot(57, 52, 2.5, '#3f9a41')) + face(50, 67),
  pide: floor(84, 40) + oval(50, 58, 46, 29, g('bread')) + oval(50, 53, 34, 20, g('yellow')) + line('M32 42l34 23M48 35l30 19M23 52l27 18M68 40l-34 26', '#c9741f', 3) +
    bare([[38, 47], [56, 43], [63, 59], [45, 61], [50, 53], [30, 57]].map(([x, y]) => oval(x, y, 1.8, 2.6, '#2c2a3f', 30)).join('')) + shine(28, 45, 9, 3.5),
  gullac: floor(88, 42) + oval(50, 76, 46, 15, g('blue')) + oval(50, 73, 39, 11, g('white')) + shape('M16 42l34-15 34 15v27l-34 13-34-13z', g('cream')) +
    line('M16 51l34 13 34-13M16 60l34 13 34-13M16 42l34 13 34-13', '#dcae66', 2) +
    [[38, 40], [52, 34], [64, 42], [50, 46]].map(([x, y]) => dot(x, y, 5.5, g('red')) + shine(x - 1.6, y - 1.8, 1.6, 1.2)).join('') + oval(68, 32, 10, 4.5, g('green'), -30),
  borek: floor(88, 42) + oval(50, 70, 46, 19, g('white')) + oval(50, 68, 36, 13, g('glass')) +
    [30, 49, 68].map(x => oval(x, 54, 9, 29, g('bread'), 40) + line(`M${x - 10} 62l14-16M${x - 3} 68l10-12`, '#c9741f', 2) + shine(x + 4, 42, 2.5, 8, 40)).join('') +
    oval(79, 77, 11, 6, g('green'), -20),
  menemen: floor(90, 42) + line('M74 62l22-10', INK, 12) + line('M75 62l20-9', '#a4622c', 7) + shape('M4 62h84q-6 28-42 28T4 62z', g('dark')) + oval(46, 62, 42, 19, g('steel')) +
    oval(46, 61, 35, 15, g('red')) + oval(32, 60, 11, 8, g('white')) + dot(32, 59, 4.5, g('yellow')) + oval(60, 64, 11, 8, g('white')) + dot(60, 63, 4.5, g('yellow')) +
    bare(line('M44 52q7-4 12 3M22 68l9 5M42 71h11M68 54l5 6', '#3f9a41', 4)) + `<g class="puff">${line('M32 40q-8-8 0-16M50 36q-8-9 0-18M66 40q-8-8 0-16', '#fff', 5)}</g>`,

  onion: floor() + shape('M50 16q4 14 24 24q17 13 9 32q-9 18-33 18t-33-18q-8-19 9-32q20-10 24-24z', g('orange')) + line('M50 26q-28 30-7 62M50 26q28 30 7 62', '#b9581f', 2.5) + line('M50 19l-7-13M50 19l9-11', '#3f9a41', 5) + shine(29, 52, 5, 11, 30),
  lentil: bowl('orange', 'cream') + [[28, 46], [41, 43], [55, 45], [69, 47], [47, 51], [61, 52], [35, 52]].map(([x, y]) => dot(x, y, 4.5, g('red'))).join(''),
  water: floor(92, 26) + shape('M21 14h58l-8 76q-21 6-42 0z', g('glass')) + shape('M27 40q12-7 23 0t23 0l-5 46q-18 5-36 0z', g('blue')) + shine(33, 58, 3.5, 20, 6) + bare(dot(56, 56, 3, '#fff') + dot(62, 70, 2, '#fff')),
  milk: floor(92, 26) + shape('M21 14h58l-8 76q-21 6-42 0z', g('glass')) + shape('M26 28h48l-5 58q-19 5-38 0z', g('white')) + face(50, 55) + shine(31, 48, 3, 14, 6),
  salt: floor(92, 27) + shape('M28 36h44l5 50q-27 10-54 0z', g('white')) + shape('M28 37q0-28 22-28t22 28z', g('steel')) + bare([[42, 22], [50, 17], [58, 22], [50, 28]].map(([x, y]) => dot(x, y, 2.3, INK)).join('')) + word('TUZ', 70, 18) + shine(33, 60, 3, 15, 5),
  flour: floor(92, 38) + shape('M24 26q26-10 52 0q14 34 12 62q-38 9-76 0q-2-28 12-62z', g('cream')) + shape('M24 26q26 15 52 0l-7-15q-19 9-38 0z', g('bread')) + shape('M30 46h40v30H30z', g('white')) + word('UN', 69, 20),
  yeast: floor(92, 28) + shape('M26 30h48v54q0 6-6 6H32q-6 0-6-6z', g('bread')) + shape('M23 15h54v16H23z', g('red')) + shape('M34 46h32v28H34z', g('white')) + bare([[44, 55], [55, 59], [46, 66], [58, 68]].map(([x, y]) => dot(x, y, 3, '#c28c46')).join('')) + shine(31, 58, 2.5, 16, 0),
  egg: floor(92, 26) + shape('M50 12c22 0 31 34 31 50c0 20-14 28-31 28s-31-8-31-28c0-16 9-50 31-50z', g('cream')) + face(50, 55) + shine(35, 35, 5, 11, 28),
  nigella: floor(90, 40) + oval(50, 72, 42, 17, g('wood')) + oval(50, 69, 34, 11, g('cream')) + [[32, 66, 30], [45, 58, -20], [58, 63, 45], [69, 68, -40], [42, 72, 10], [56, 73, -10], [51, 51, 70], [63, 55, 20]].map(([x, y, a]) => oval(x, y, 3.8, 6.5, g('dark'), a)).join(''),
  sugar: floor(90, 40) + [[14, 52], [52, 52], [33, 20]].map(([x, y]) => shape(`M${x} ${y}h34v34h-34z`, g('white')) + line(`M${x + 7} ${y + 9}h5M${x + 22} ${y + 23}h5M${x + 22} ${y + 9}h2`, '#9cc4e6', 3.5)).join(''),
  sheet: floor(92, 36) + shape('M12 20l66-9 10 68-66 11z', g('cream')) + shape('M78 11l10 68-24-7z', g('bread')) + line('M26 36l42-6M29 50l42-6M32 64l26-4', '#dcae66', 2.5),
  walnut: floor(90, 30) + oval(50, 54, 36, 34, g('wood')) + line('M50 21q-9 17 0 33t0 33M29 40q13 4 8 17t9 19M71 40q-13 4-8 17t-9 19', '#7a4a20', 3) + shine(34, 36, 6, 9),
  pomegranate: floor(92, 30) + dot(50, 58, 33, g('red')) + shape('M34 30l4-20 12 11 12-11 4 20q-16 5-32 0z', g('red')) + face(50, 60) + shine(30, 46, 5, 9, 35),
  cheese: floor(90, 40) + shape('M8 62l54-38 30 24v36q-42 8-84 0z', g('cream')) + line('M8 62q42 6 84-14M62 24l2 34', '#e2c27a', 2.5) + bare([[28, 74, 6], [56, 72, 5], [76, 62, 6], [44, 80, 3]].map(([x, y, r]) => dot(x, y, r, '#f0d488')).join('')),
  parsley: floor() + line('M50 92V50M50 72l-20-19M50 70l22-21', '#2f7a36', 6) + [[50, 26], [33, 34], [67, 32], [22, 52], [78, 46], [41, 49], [62, 50]].map(([x, y]) => dot(x, y, 13, g('green'))).join(''),
  oil: floor(92, 30) + shape('M39 16h22v12l13 15v42q0 6-6 6H32q-6 0-6-6V43l13-15z', g('yellow')) + shape('M36 5h28v13H36z', g('green')) + oval(50, 65, 15, 18, g('cream')) + oval(46, 66, 4.5, 7, g('green'), -20) + oval(56, 66, 4.5, 7, g('dark'), 20) + shine(33, 62, 2.5, 20, 0, .75),
  olive: floor(91, 38) + oval(35, 62, 20, 27, g('dark'), -25) + oval(67, 64, 20, 25, g('green'), 25) + line('M42 38q8-24 28-28', '#2f7a36', 4) + oval(72, 20, 16, 8, g('green'), -25) + shine(27, 50, 4, 8) + shine(60, 52, 4, 8),
  pepper: floor() + shape('M21 40q11-14 29-3q18-11 29 3q11 22-4 46q-11 14-25 5q-14 9-25-5q-15-24-4-46z', g('green')) + line('M50 37q-2-18 13-27', '#2f7a36', 8) + face(50, 60) + shine(27, 52, 4, 11, 20),
  tomato: floor() + dot(50, 57, 35, g('red')) + shape('M50 26l6-14 4 14 18-1-15 10 5 12-18-8-18 8 5-12-15-10 18 1z', g('green')) + face(50, 62) + shine(27, 45, 5, 10, 35),
  strawberry: floor() + shape('M18 36q32-22 64 0q0 30-32 56q-32-26-32-56z', g('red')) + shape('M26 32l10-18 14 10 14-10 10 18q-24 10-48 0z', g('green')) + bare([[34, 48], [50, 52], [66, 46], [42, 64], [59, 66], [50, 79]].map(([x, y]) => oval(x, y, 2, 3, '#ffe08a')).join('')) + shine(29, 45, 4, 8, 35),
  banana: floor(88, 36) + shape('M20 24q8 46 66 40q6 2 2 8q-14 22-42 16q-34-10-36-62z', g('yellow')) + line('M26 46q14 32 52 26', '#e0a100', 2.5) + line('M20 25l-2-13M86 68l8-3', '#7a4a10', 7),
  sock: floor(92, 30) + shape('M36 8h32v46L46 84q-14 13-25 0t3-25l12-14z', g('blue')) + shape('M36 8h32v13H36z', g('red')) + line('M37 34h30M37 47h30', '#fff', 6),
  ball: floor() + dot(50, 52, 37, g('white')) + shape('M50 37l16 12-6 18H40l-6-18z', g('dark')) + line('M50 37V16M66 49l19-8M60 67l12 17M40 67L28 84M34 49l-19-8'),
  corn: floor() + oval(50, 45, 21, 37, g('yellow')) + line('M40 17v54M50 9v70M60 17v54M31 31h38M29 45h42M31 59h38', '#e09a0c', 2.5) + shape('M50 92q-38-6-32-50q24 10 32 50q8-40 32-50q6 44-32 50z', g('green')),
  grape: floor() + [[32, 38], [52, 34], [70, 40], [41, 55], [61, 56], [51, 73]].map(([x, y]) => dot(x, y, 13, g('purple')) + shine(x - 4, y - 5, 3.5, 2.5)).join('') + line('M52 22l5-15', '#7a4a20', 5) + oval(70, 17, 15, 8, g('green'), -20),

  date: floor(91, 36) + oval(37, 60, 18, 29, g('brown'), 28) + oval(65, 62, 17, 28, g('brown'), -22) + line('M28 50l9 23M68 49l-4 24', '#d99864', 3) + shine(30, 45, 3.5, 8, 28) + shine(62, 47, 3, 8, -22),
  salad: bowl('green', 'white') + dot(34, 45, 9, g('red')) + dot(63, 43, 8, g('orange')) + oval(49, 41, 13, 7, g('green'), -20) + dot(52, 52, 6, g('red')),

  spoon: line('M60 46L20 92', INK, 14) + line('M60 46L20 92', '#d08c48', 9) + oval(68, 32, 21, 27, g('wood'), 40) + oval(70, 30, 12, 17, g('brown'), 40) + shine(58, 22, 3, 8, 40),
  hands: floor(86, 40) + oval(50, 68, 38, 20, g('cream')) + [[27, -30], [73, 30]].map(([x, a]) => oval(x, 44, 14, 23, g('skin'), a)).join('') + line('M22 30l6 12M30 27l4 12M78 30l-6 12M70 27l-4 12', '#d99a70', 2),
  clock: floor() + dot(50, 54, 36, g('red')) + dot(50, 54, 28, g('white')) + line('M50 54V34M50 54l15 9', INK, 5.5) + shape('M36 9h28v10H36z', g('gold')),
  snow: line('M50 10v80M15 30l70 40M15 70l70-40M41 17l9 9 9-9M41 83l9-9 9 9M16 43l12-3-3-12M84 57l-12 3 3 12M84 43l-12-3 3-12M16 57l12 3-3 12', '#2d9be8', 6) + dot(50, 50, 9, g('white')),
  roll: floor(86, 40) + oval(50, 52, 18, 42, g('bread'), 60) + line('M24 55l15 23M38 46l15 23M52 37l14 22', '#c9741f', 3) + shine(56, 30, 4, 10, 60),
  fire: shape('M50 6q4 22 23 37q15 17 4 34q-9 17-27 17t-27-17q-11-21 8-37q2 12 10 15q-4-27 9-49z', g('orange')) + shape('M50 48q19 17 12 30q-4 11-12 11t-12-11q-6-13 12-30z', g('yellow')),

  moon: shape('M62 8q-34 10-34 43t34 42q-54 8-54-42t54-43z', g('gold')) + dot(72, 38, 7, g('gold')),
  star: shape('M50 7l13 27 30 4-22 21 6 31-27-15-27 15 6-31L7 38l30-4z', g('gold')) + shine(38, 37, 4, 9, 35),
  starOff: bare(shape('M50 7l13 27 30 4-22 21 6 31-27-15-27 15 6-31L7 38l30-4z', 'rgba(120,70,40,.18)')),
  lantern: line('M50 4v12', INK, 4) + shape('M30 33l20-19 20 19z', g('red')) + shape('M28 32h44l-6 46H34z', g('yellow')) + shape('M29 77h42v12H29z', g('red')) + line('M41 34l2 43M59 34l-2 43', '#a4622c', 2.5) + dot(50, 92, 4, g('gold')) + shine(36, 50, 2.5, 12, 8, .8),
  mosque: shape('M20 90V56h60v34z', g('cream')) + shape('M24 57q0-33 26-33t26 33z', g('teal')) + line('M50 24V14', INK, 3) + dot(50, 12, 3.5, g('gold')) +
    shape('M6 90V30l7-18 7 18v60zM80 90V30l7-18 7 18v60z', g('cream')) + line('M6 44h14M80 44h14') + shape('M41 90V73q9-14 18 0v17z', g('wood')) + bare(dot(31, 70, 4, '#4aa9d8') + dot(69, 70, 4, '#4aa9d8')),
  tulip: line('M50 56v36M50 84q-23-2-25-24M50 77q23-2 25-24', '#2f7a36', 6) + shape('M26 18l13 13 11-22 11 22 13-13q6 43-24 43T26 18z', g('red')) + shine(35, 38, 3, 10, -10),
  gift: floor() + shape('M17 40h66v49H17z', g('red')) + shape('M11 28h78v17H11z', g('pink')) + shape('M43 28h14v61H43z', g('gold')) + line('M50 28q-27-30-27-8t27 8q27-30 27-8t-27 8', '#f5ad12', 6),
  teapot: line('M74 46q24 4 4 28', INK, 10) + line('M74 46q24 4 4 28', '#2f6fd0', 5) + shape('M28 44L5 28l9-5 20 15z', g('blue')) + oval(52, 62, 31, 27, g('blue')) + oval(52, 36, 19, 7, g('steel')) + dot(52, 26, 7, g('red')) + face(52, 62),
  basket: line('M26 48q0-36 24-36t24 36', INK, 10) + line('M26 48q0-36 24-36t24 36', '#c9853f', 6) + shape('M9 46h82l-10 40q-3 6-10 6H29q-7 0-10-6z', g('wood')) + line('M15 62h70M19 76h62M34 50l3 39M50 50v40M66 50l-3 39', '#8a4f1e', 2.5) + shape('M7 43h86v9H7z', g('bread')),
  plate: oval(50, 62, 46, 22, g('white')) + oval(50, 60, 33, 14, g('glass')),
  ear: shape('M29 40q0-30 25-30t23 29q0 12-13 21t-8 20q-12 15-25 2l9-10q4 4 8-2q0-14 10-22q8-6 6-12q-2-10-12-10t-12 14z', g('skin')),
  lock: line('M33 46V32q0-20 17-20t17 20v14', '#93a3ba', 9) + shape('M20 43h60v46q0 3-3 3H23q-3 0-3-3z', g('gold')) + dot(50, 63, 7, INK) + line('M50 66v12', INK, 6),
  speaker: shape('M14 38h18l24-22v68L32 62H14z', g('orange')) + line('M67 35q12 15 0 30M77 24q22 26 0 52', INK, 7),
  muted: shape('M14 38h18l24-22v68L32 62H14z', g('steel')) + line('M66 38l24 24M90 38L66 62', '#d8262f', 8),
  home: shape('M20 46h60v42q0 3-3 3H23q-3 0-3-3z', g('cream')) + shape('M8 50L50 11l42 39-6 7-36-32-36 32z', g('red')) + shape('M41 91V65q9-10 18 0v26z', g('wood')),
  manti: floor(88, 42) + bowl('white', 'blue') + [[30, 48], [44, 42], [58, 48], [70, 43], [46, 54]].map(([x, y]) => shape(`M${x - 8} ${y + 4}q0-12 8-12t8 12q-8 5-16 0z`, g('bread'))).join('') + bare(line('M34 46q10 6 20 0t18 2', '#d8262f', 3)),
  kofte: floor(88, 42) + oval(50, 68, 46, 20, g('white')) + [[30, 62], [52, 56], [70, 64], [46, 72]].map(([x, y]) => oval(x, y, 14, 9, g('brown'), -15) + shine(x - 4, y - 3, 4, 2)).join('') + oval(78, 76, 10, 5, g('green'), -20),
  sutlac: floor(90, 38) + shape('M14 48h72l-8 34q-28 12-56 0z', g('brown')) + oval(50, 48, 36, 12, g('cream')) + bare(oval(42, 47, 11, 4, '#c9741f') + oval(62, 50, 8, 3, '#c9741f')),
  couscous: steam + bowl('yellow', 'red') + oval(50, 46, 28, 10, g('yellow')) + oval(36, 44, 12, 4, g('orange'), -25) + oval(62, 43, 12, 4, g('green'), 20) + [[46, 40], [54, 47], [42, 50]].map(([x, y]) => dot(x, y, 4, g('bread'))).join(''),
  koshari: bowl('cream', 'purple') + oval(50, 46, 30, 11, g('bread')) + bare(line('M30 46q8-8 14 0t14 0t12 0', '#f4ddb0', 3)) + oval(50, 42, 17, 7, g('red')) + [[40, 40], [56, 38], [50, 45]].map(([x, y]) => dot(x, y, 3.5, g('brown'))).join(''),
  nasi: floor(88, 42) + oval(50, 70, 46, 20, g('green')) + shape('M16 70q6-40 34-40t34 40q-34 14-68 0z', g('bread')) + oval(50, 40, 22, 13, g('white')) + dot(50, 39, 8, g('yellow')) + dot(32, 62, 4, g('red')) + dot(66, 58, 4, g('green')),
  hummus: floor(88, 42) + bowl('cream', 'wood') + line('M28 48q22-12 44 0q-22 10-32 0q10-6 20 0', '#d9a648', 3) + [[40, 45], [58, 44], [50, 52]].map(([x, y]) => dot(x, y, 4, g('bread'))).join('') + oval(70, 40, 9, 4, g('green'), -25),
  plov: steam + floor(88, 42) + oval(50, 72, 46, 18, g('blue')) + shape('M12 70q8-38 38-38t38 38q-38 14-76 0z', g('yellow')) + [[32, 58, 30], [52, 46, -40], [68, 60, 20], [44, 66, -10]].map(([x, y, a]) => oval(x, y, 9, 3, g('orange'), a)).join('') + [[52, 62], [40, 48], [62, 50]].map(([x, y]) => dot(x, y, 5.5, g('brown'))).join(''),

  wheat: floor(90, 36) + [[34, -18], [50, 0], [66, 18]].map(([x, a]) => line(`M50 90L${x} 34`, '#c28c46', 5) + [0, 1, 2].map(i => oval(x - 6, 26 + i * 13, 6, 10, g('yellow'), a - 25) + oval(x + 6, 26 + i * 13, 6, 10, g('yellow'), a + 25)).join('') + oval(x, 15, 5.5, 10, g('yellow'), a)).join(''),
  asure: floor(90, 40) + shape('M12 46h76q-4 42-38 42T12 46z', g('glass')) + oval(50, 46, 38, 13, g('bread')) + [[34, 44], [50, 40], [66, 46], [45, 51]].map(([x, y]) => dot(x, y, 4, g('red'))).join('') + [[42, 45], [59, 50], [63, 40]].map(([x, y]) => dot(x, y, 4.500, g('brown'))).join('') + face(50, 68, .8),
  lahmacun: floor(86, 44) + oval(50, 60, 46, 29, g('bread')) + oval(50, 60, 37, 22, g('red')) + bare([[34, 54], [50, 48], [66, 56], [42, 68], [60, 69], [52, 60]].map(([x, y]) => oval(x, y, 4, 2.500, '#6e3320', 30)).join('') + [[40, 60], [58, 54], [68, 65], [33, 66]].map(([x, y]) => dot(x, y, 2.500, '#3f9a41')).join('')),
  gozleme: floor(88, 44) + oval(50, 74, 46, 15, g('white')) + shape('M12 68q2-40 38-40t38 40q-38 12-76 0z', g('bread')) + line('M20 64q30 8 60 0', '#c9741f', 2.500) + bare([[34, 46], [56, 40], [68, 54], [45, 57]].map(([x, y]) => oval(x, y, 6, 4, '#c9741f', 25)).join('')),
  sesame: floor(90, 40) + oval(50, 72, 42, 17, g('wood')) + oval(50, 69, 34, 11, g('wood')) + [[30, 66, 30], [40, 60, -20], [52, 56, 45], [64, 62, -40], [72, 68, 10], [45, 70, -10], [57, 70, 70], [50, 63, 20], [36, 73, 40], [63, 74, -30]].map(([x, y, a]) => oval(x, y, 3, 5, g('cream'), a)).join(''),
  butter: floor(90, 42) + shape('M14 70h72v10q0 6-36 6T14 80z', g('white')) + shape('M24 46l14-12h38v26l-14 12H24z', g('yellow')) + line('M24 46h38v26M62 46l14-12', '#e0a100', 2.500) + shine(33, 56, 7, 4, 0),
  cornflour: floor(92, 38) + shape('M24 26q26-10 52 0q14 34 12 62q-38 9-76 0q-2-28 12-62z', g('cream')) + shape('M24 26q26 15 52 0l-7-15q-19 9-38 0z', g('yellow')) + oval(50, 60, 10, 18, g('yellow')) + line('M45 48v24M55 48v24M41 56h18M41 66h18', '#e09a0c', 2),
  kadayif: floor(90, 42) + oval(50, 68, 44, 20, g('bread')) + line('M14 66q18-16 30-2t30-6M20 76q14-14 28 0t34-8M26 58q14-10 26 2t26-4M30 82q12-8 24 0t20-6', '#e0a13a', 3),
  spice: floor(92, 28) + shape('M28 34h44l4 52q-26 10-52 0z', g('glass')) + shape('M29 52h42l3 33q-24 9-48 0z', g('orange')) + shape('M27 16h46v18H27z', g('red')) + bare([[40, 62], [52, 72], [61, 60], [45, 80]].map(([x, y]) => dot(x, y, 2.500, '#8a3d12')).join('')) + shine(34, 60, 2.500, 18, 4),
  simit: floor(88, 44) + shape('M50 20c27 0 44 16 44 34S77 88 50 88S6 72 6 54s17-34 44-34zM50 42c-10 0-17 5-17 12s7 12 17 12s17-5 17-12s-7-12-17-12z', g('brown')) + bare([[24, 46], [34, 32], [52, 28], [70, 34], [80, 50], [72, 70], [56, 78], [38, 76], [22, 64], [44, 34], [66, 76]].map(([x, y], i) => oval(x, y, 1.800, 3, '#fff0c4', i * 37)).join('')),
  pisi: floor(88, 44) + oval(50, 74, 46, 15, g('white')) + oval(36, 60, 24, 17, g('bread'), -15) + oval(64, 64, 24, 17, g('bread'), 20) + oval(50, 46, 24, 17, g('bread')) + shine(42, 40, 8, 4, -15),
  mihlama: floor(90, 42) + line('M74 62l22-10', INK, 12) + line('M75 62l20-9', '#a4622c', 7) + shape('M4 62h84q-6 28-42 28T4 62z', g('dark')) + oval(46, 62, 42, 19, g('steel')) + oval(46, 61, 35, 15, g('yellow')) + line('M46 58q-4-18 10-30', '#ffd42e', 7) + line('M57 28l10 26', '#a4622c', 6) + bare(dot(36, 62, 4, '#f5ad12') + dot(58, 66, 3, '#f5ad12')),
  cigborek: floor(88, 44) + oval(50, 74, 46, 15, g('white')) + shape('M8 68q4-44 42-44t42 44q-42 10-84 0z', g('bread')) + line('M16 66q6-32 34-34t34 34', '#c9741f', 2.500) + bare([[36, 48], [58, 44], [50, 58], [70, 56]].map(([x, y]) => dot(x, y, 3.500, '#c9741f')).join('')),
  kunefe: floor(88, 44) + oval(50, 70, 46, 19, g('steel')) + oval(50, 62, 40, 20, g('orange')) + line('M20 58q14-10 28 0t30-4M24 70q14-8 26 0t28-6', '#c9741f', 2.500) + oval(50, 54, 15, 7, g('green')) + shine(28, 56, 8, 3.500, -20),
  lokma: floor(88, 44) + oval(50, 74, 46, 15, g('blue')) + [[30, 66], [50, 70], [70, 66], [40, 52], [60, 52], [50, 36]].map(([x, y]) => dot(x, y, 13, g('bread')) + shine(x - 4, y - 5, 4, 2.500)).join(''),
  falafel: floor(88, 44) + oval(50, 72, 46, 18, g('white')) + oval(50, 68, 30, 9, g('green')) + [[31, 62], [52, 66], [70, 60], [46, 48]].map(([x, y]) => dot(x, y, 14, g('brown')) + bare(dot(x - 4, y - 2, 2, '#3f9a41') + dot(x + 5, y + 4, 2, '#3f9a41'))).join(''),
  biryani: floor(88, 44) + bowl('white', 'red') + shape('M14 48q10-30 36-30t36 30q-36 12-72 0z', g('yellow')) + [[34, 38], [62, 34], [50, 46]].map(([x, y]) => dot(x, y, 6.500, g('brown'))).join('') + [[46, 28], [66, 46], [28, 46]].map(([x, y]) => oval(x, y, 7, 3, g('green'), 30)).join('') + bare([[40, 46], [56, 26], [70, 40]].map(([x, y]) => oval(x, y, 2, 5, '#fff', 40)).join('')),
  tajin: floor(92, 44) + shape('M8 66h84q-6 24-42 24T8 66z', g('brown')) + shape('M16 66q18-12 24-44q2-10 10-10t10 10q6 32 24 44q-34 10-68 0z', g('orange')) + dot(50, 12, 6, g('brown')) + line('M26 58q24 10 48 0', '#ffd45c', 3.500) + shine(38, 40, 3, 12, 22),
  meat: floor(90, 38) + oval(50, 70, 42, 17, g('white')) + shape('M20 66q0-30 30-30t30 30q-30 14-60 0z', g('red')) + line('M30 62q8-10 16 0t16 0t10-2M36 50q8-8 14 0t14-2', '#ffb3b3', 3),
  rice: bowl('white', 'red') + shape('M18 48q10-24 32-24t32 24q-32 10-64 0z', g('white')) + bare([[34, 42], [46, 34], [58, 40], [68, 46], [50, 46], [40, 49]].map(([x, y]) => oval(x, y, 2, 4, '#c9b78f', 40)).join('')),
  carrot: floor() + shape('M30 34q18-14 38 2q-6 30-44 56q-10 2-8-10q2-30 14-48z', g('orange')) + line('M36 52l12 6M30 68l10 5', '#c2560f', 3) + shape('M50 30q-6-24 6-22q4 8-2 22q10-20 22-14q-2 14-22 18q20-4 22 6q-10 8-26-6z', g('green')),
  chickpea: bowl('cream', 'teal') + [[30, 46], [43, 42], [57, 44], [70, 47], [50, 50], [37, 53], [62, 53]].map(([x, y]) => dot(x, y, 6, g('bread'))).join(''),
  lemon: floor() + oval(50, 52, 38, 29, g('yellow'), -18) + oval(86, 38, 6, 4, g('yellow'), -30) + oval(36, 20, 15, 7, g('green'), -30) + face(50, 54),
  garlic: floor() + shape('M50 10q2 18 22 28q20 14 10 36q-8 16-32 16t-32-16q-10-22 10-36q20-10 22-28z', g('white')) + line('M50 34q-20 22-8 54M50 34q20 22 8 54', '#c7b4d6', 3),
  yogurt: bowl('white', 'blue') + shape('M22 47q14-18 28-8q14-12 28 8q-28 12-56 0z', g('white')) + line('M50 39q10 0 8 8', '#b9c8e0', 3),
  tahini: floor(92, 30) + shape('M26 28h48v56q0 6-6 6H32q-6 0-6-6z', g('cream')) + shape('M22 13h56v17H22z', g('wood')) + shape('M31 46h38v30H31z', g('bread')) + word('TAHİN', 66, 12),
  pasta: bowl('bread', 'red') + [[28, 44], [42, 40], [56, 43], [68, 47], [46, 50], [60, 52], [34, 52]].map(([x, y], i) => line(`M${x - 7} ${y}q7-9 14 0`, '#f2b52c', 6)).join(''),
  semolina: floor(92, 36) + shape('M24 26q26-10 52 0q14 34 12 62q-38 9-76 0q-2-28 12-62z', g('yellow')) + shape('M24 26q26 15 52 0l-7-15q-19 9-38 0z', g('orange')) + shape('M24 48h52v26H24z', g('white')) + word('KUSKUS', 66, 11),
  bread: floor(88, 40) + shape('M10 60q0-34 40-34t40 34q0 22-40 22T10 60z', g('bread')) + line('M32 36l10 18M50 31l10 20M68 36l6 14', '#c9741f', 4) + shine(26, 48, 6, 10),
  globe: floor() + dot(50, 52, 38, g('blue')) + shape('M24 34q14-16 30-10q6 10-8 14q2 14-10 14q-4-14-12-18zM58 52q16-6 24 4q-4 20-20 26q-10-8 0-16q-12-4-4-14z', g('green')) + face(50, 54),
  fish: oval(46, 54, 34, 21, g('blue')) + shape('M76 54l20-18v36z', g('blue')) + shape('M38 35q12-16 22 2z', g('teal')) + eye(28, 49, 4.5) + line('M16 60q8 5 14 0', INK, 2) + line('M50 44q6 10 0 20M62 45q5 9 0 18', '#2f6fd0', 2),
  chicken: floor(90, 36) + oval(42, 46, 30, 26, g('bread'), -30) + line('M60 62l20 18', INK, 15) + line('M60 62l20 18', '#fffdf2', 9) + dot(84, 78, 7, g('white')) + dot(77, 85, 7, g('white')) + shine(30, 34, 6, 11, 30),
  chocolate: floor(92, 30) + shape('M24 14h52v72H24z', g('brown')) + line('M50 14v72M24 38h52M24 62h52', '#4d2212', 3) + shape('M20 62h60v28H20z', g('red')),
  replay: dot(50, 52, 38, g('gold')) + line('M68 36a22 22 0 1 0 4 22', INK, 9) + shape('M76 22v24H52z', INK),
  gem: shape('M26 22h48l18 22-42 48L8 44z', g('blue')) + line('M8 44h84M26 22l12 22 12 48 12-48 12-22', '#fff', 2.5) + shine(30, 34, 4, 7),
  clip: dot(50, 52, 28, g('pink')) + shine(38, 40, 6, 10),
  bow: shape('M50 52L10 26v52zM50 52l40-26v52z', g('red')) + dot(50, 52, 12, g('red')),
  flower: [0, 72, 144, 216, 288].map(a => dot(50 + 24 * Math.cos(a * Math.PI / 180), 52 + 24 * Math.sin(a * Math.PI / 180), 18, g('pink'))).join('') + dot(50, 52, 15, g('yellow')),
  crown: shape('M16 76L10 26l22 22 18-32 18 32 22-22-6 50z', g('gold')) + dot(50, 62, 7, g('red')),
  heart: shape('M50 86Q2 56 16 30q16-20 34 4q18-24 34-4q14 26-34 56z', g('red')),
  ...Object.fromEntries(['teal', 'pink', 'purple', 'yellow', 'blue', 'green', 'red', 'honey'].map(c => ['dress-' + c, shape('M34 14h32l18 16-12 14-6-6 16 50q-32 12-64 0l16-50-6 6-12-14z', g(c)) + line('M36 46h28', '#fff', 4)])),
  stall: floor(92, 40) + shape('M16 52h68v38H16z', g('wood')) + line('M22 52V30M78 52V30', INK, 5) + shape('M8 34l10-24h64l10 24q-10 10-21 0q-10 10-21 0q-10 10-21 0q-11 10-21 0z', g('red')) + dot(34, 66, 8, g('orange')) + dot(52, 66, 8, g('green')) + dot(69, 66, 8, g('yellow')),
  cards: shape('M14 24l36-8 12 62-36 8z', g('purple')) + shape('M44 18h40v64H44z', g('white')) + shape('M64 34l5 11 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2z', g('gold')),
  sandwich: floor(90, 42) + shape('M14 66h72v8q0 12-36 12T14 74z', g('bread')) + shape('M10 60q10 10 20 3q10 9 20 2q10 9 20 0q10 6 20-5v8H10z', g('green')) + shape('M14 52h72v9H14z', g('red')) + shape('M12 46h76l-10 12-9-8-12 4z', g('yellow')) + shape('M14 48q-4-34 36-34t36 34z', g('bread')) + face(50, 30, .7),
  fruit: bowl('cream', 'pink') + dot(32, 42, 11, g('red')) + dot(52, 36, 10, g('purple')) + dot(70, 43, 11, g('yellow')) + oval(48, 48, 12, 7, g('green'), -20),
  maize: floor(92, 36) + line('M14 90l24-22', INK, 10) + line('M14 90l24-22', '#d08c48', 5) + oval(58, 46, 22, 38, g('yellow'), 45) + line('M42 36l32 34M52 26l30 32M36 48l28 28M38 66l36-42M50 72l34-36', '#d98a0c', 2) + face(58, 46, .7),
  toast: floor(90, 40) + shape('M12 40q0-20 20-20h36q20 0 20 20q0 8-6 10v32H18V50q-6-2-6-10z', g('bread')) + line('M20 60q10 12 18 0q8 14 18 0q10 12 26 0', '#ffd45c', 7) + face(50, 42, .8),
  icecream: floor(94, 24) + shape('M32 54h36L50 94z', g('bread')) + line('M38 62l18 18M62 62L44 80', '#c9741f', 2) + dot(36, 46, 17, g('pink')) + dot(64, 46, 17, g('cream')) + dot(50, 28, 19, g('white')) + face(50, 29, .7) + dot(52, 9, 6, g('red')),
  parfait: floor(94, 26) + shape('M22 24h56L66 72q-16 8-32 0z', g('glass')) + shape('M26 40h48l-4 16q-20 8-40 0z', g('pink')) + shape('M30 58q20 8 40 0l-4 14q-16 7-32 0z', g('yellow')) + line('M50 78v14M34 92h32', INK, 5) + dot(38, 22, 10, g('red')) + dot(56, 18, 11, g('white')) + dot(68, 24, 8, g('purple')),
  baklava: floor(88, 42) + oval(50, 72, 46, 17, g('white')) + [[30, 54], [58, 48], [46, 66]].map(([x, y]) => shape(`M${x} ${y - 14}l22 12-22 12-22-12z`, g('bread')) + shape(`M${x - 22} ${y - 2}l22 12 22-12v7l-22 12-22-12z`, g('wood')) + dot(x, y - 3, 4.5, g('green'))).join(''),
  cookie: floor(90, 40) + dot(36, 58, 26, g('bread')) + shape('M70 24l8 18 19 2-14 13 4 19-17-10-17 10 4-19-14-13 19-2z', g('gold')) + bare([[28, 50], [44, 62], [30, 70], [46, 46]].map(([x, y]) => dot(x, y, 4, '#6d3418')).join('')),
  apron: shape('M34 18h32v18l12 6-6 48H28l-6-48 12-6z', g('cream')) + line('M26 50h48', '#e5323d', 5),
  coin: dot(50, 52, 38, g('gold')) + dot(50, 52, 27, g('yellow')) + shape('M50 34l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z', g('gold')) + shine(34, 36, 5, 10, 40),
  scooter: shape('M14 62q4-18 26-16h14l8 16h12q2-20 8-30h8l-4 34q-2 8-12 8H24q-10 0-10-12z', g('red')) + shape('M4 30h30v22H4z', g('yellow')) + line('M4 40h30', '#c9741f', 2) + line('M80 32l-10-6', INK, 6) + dot(26, 78, 13, g('dark')) + dot(26, 78, 5, g('steel')) + dot(78, 78, 13, g('dark')) + dot(78, 78, 5, g('steel')),
  pancake: floor(90, 42) + oval(50, 74, 46, 16, g('white')) + [66, 54, 42].map(y => oval(50, y, 32, 12, g('bread'))).join('') + shape('M32 40q18-12 36 0q-2 8-8 4q-2 14-8 4q-12 6-20-8z', g('wood')) + shape('M44 28h13v9H44z', g('yellow')),
  crepe: floor(90, 42) + oval(50, 72, 46, 18, g('white')) + shape('M14 66q14-50 72-36q-6 36-44 44q-22 2-28-8z', g('bread')) + line('M30 62q18-20 44-24', '#c9741f', 3) + dot(64, 62, 9, g('red')) + oval(52, 70, 9, 5, g('yellow')),
  bananaslice: dot(50, 50, 40, g('yellow')) + dot(50, 50, 30, g('cream')) + bare([[50, 38], [39, 56], [61, 56]].map(([x, y]) => dot(x, y, 4, '#b98a3a')).join('')),
  blueberry: dot(50, 52, 34, g('blue')) + shape('M40 30l5 8 5-10 5 10 5-8-2 14H42z', g('dark')) + shine(36, 46, 6, 9, 30),
  orangeslice: dot(50, 50, 42, g('orange')) + dot(50, 50, 33, g('yellow')) + line('M50 18v64M18 50h64M27 27l46 46M73 27L27 73', '#fff', 4) + dot(50, 50, 6, g('white')),
  appleslice: shape('M8 38q42 66 84 0q-42 16-84 0z', g('cream')) + line('M8 38q42 66 84 0', '#d8262f', 9) + oval(42, 56, 3, 6, g('brown'), 25) + oval(58, 56, 3, 6, g('brown'), -25),
  kiwislice: dot(50, 50, 42, g('brown')) + dot(50, 50, 35, g('green')) + oval(50, 50, 12, 10, g('cream')) + bare(Array.from({length: 10}, (_, i) => dot(50 + 21 * Math.cos(i * .628), 50 + 21 * Math.sin(i * .628), 2.8, '#2c2a3f')).join('')),
  chocchip: [[34, 62], [62, 66], [52, 34]].map(([x, y]) => shape(`M${x - 13} ${y + 8}q2-14 13-24q11 10 13 24q-13 8-26 0z`, g('brown'))).join(''),
  honeyswirl: line('M16 62q10-34 26-10t24-6q10-16 18 2', INK, 16) + line('M16 62q10-34 26-10t24-6q10-16 18 2', '#ffc22e', 11),
  chocswirl: line('M16 40q10 34 26 10t24 6q10 16 18-2', INK, 16) + line('M16 40q10 34 26 10t24 6q10 16 18-2', '#8a4a26', 11),
  sprinkles: [[24, 40, 30, '#ff6f9d'], [48, 26, -40, '#4aa9ff'], [70, 42, 15, '#ffd42e'], [34, 64, -15, '#7ed957'], [60, 62, 55, '#b47cf0'], [52, 46, -70, '#ff8a3d'], [74, 68, -30, '#ff6f9d']].map(([x, y, a, c]) => `<rect x="${x - 9}" y="${y - 3.5}" width="18" height="7" rx="3.5" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join(''),
  ...Object.fromEntries([['icingpink', 'pink'], ['icingblue', 'blue']].map(([k, c]) => [k, shape('M22 50q-6-22 18-22q10-14 24 0q22 0 16 22q10 22-18 22q-12 14-24 0q-24 2-16-22z', g(c)) + shine(38, 40, 7, 4)])),
  ...Object.fromEntries(Object.entries({
    cutstar: 'M50 6l13 27 30 4-22 21 6 31-27-15-27 15 6-31L7 37l30-4z', cutheart: 'M50 90Q2 58 14 28q16-24 36 4q20-28 36-4q12 30-36 62z',
    cutmoon: 'M64 8q-30 8-30 42t30 42q-52 8-52-42t52-42z', cutflower: 'M50 30q4-30 22-16t2 26q30 4 16 22t-26 2q4 30-14 28t-14-28q-22 16-28-4t20-24q-18-24 2-30t20 24z',
    cutround: 'M50 10a40 40 0 1 1-.1 0z',
  }).flatMap(([k, d]) => [[k, shape(d, g('cream'))], ['baked-' + k, shape(d, g('bread'))]])),
  soil: shape('M16 62h68l-8 30H24z', g('orange')) + shape('M11 52h78v13H11z', g('orange')) + oval(50, 53, 33, 6, g('brown')),
  seedmound: oval(50, 50, 18, 9, g('brown')) + oval(50, 46, 6, 4, g('cream')),
  sprout: line('M50 54V34', '#3f9d3a', 5) + oval(39, 32, 12, 7, g('green'), 28) + oval(61, 32, 12, 7, g('green'), -28),
  bush: line('M50 54V20', '#3f9d3a', 5) + [[36, 42, 30], [64, 42, -30], [35, 26, 30], [65, 26, -30]].map(([x, y, a]) => oval(x, y, 14, 8, g('green'), a)).join('') + oval(50, 16, 9, 11, g('green')),
  album: shape('M16 12h60q8 0 8 8v60q0 8-8 8H16z', g('pink')) + line('M28 12v76', '#c23a6e', 4) + shape('M38 28h36v36H38z', g('white')) + dot(56, 47, 10, g('yellow')) + dot(52, 45, 1.8, INK) + dot(60, 45, 1.8, INK) + line('M51 50q5 5 10 0', INK, 2),
  palette: shape('M50 12c-26 0-42 17-42 38s18 38 40 38q14 0 9-12q-3-10 10-10h10q15 0 15-18c0-22-18-36-42-36z', g('bread')) + dot(30, 36, 8, g('red')) + dot(52, 28, 8, g('yellow')) + dot(72, 40, 8, g('blue')) + dot(28, 60, 8, g('green')),
  sponge: shape('M16 38q34-10 68 0v34q-34 10-68 0z', g('yellow')) + shape('M16 38q34-10 68 0v11q-34 10-68 0z', g('green')) + dot(34, 66, 3, '#e0a100') + dot(58, 64, 4, '#e0a100') + dot(72, 70, 2.5, '#e0a100') + dot(80, 20, 7, g('white')) + dot(68, 12, 4, g('white')),
  soap: shape('M18 56q0-14 20-14h28q18 0 18 14v10q0 14-18 14H38q-20 0-20-14z', g('pink')) + shine(36, 52, 10, 4) + dot(30, 28, 10, g('white')) + dot(52, 20, 7, g('white')) + dot(68, 32, 5, g('white')),
  shower: line('M84 84V34q0-20-22-20', '#93a3ba', 8) + shape('M28 30q4-18 24-18t24 18z', g('steel')) + [[36, 44], [52, 48], [68, 44], [40, 62], [56, 68], [68, 60]].map(([x, y]) => oval(x, y, 3.5, 6, g('blue'))).join(''),
  towel: shape('M22 16h56v68H22z', g('teal')) + line('M22 66h56M22 74h56', '#fff', 4) + line('M14 16h72', '#a9683f', 7),
  'apron-none': shape('M28 24q22-9 44 0q18 10 15 40q-4 10-13 4q-24 9-48 0q-9 6-13-4q-3-30 15-40z', g('honey')) + line('M37 56h26', '#7a4a34', 7) + dot(37, 56, 5, '#7a4a34') + dot(63, 56, 5, '#7a4a34'),
  boxred: floor() + shape('M17 44h66v45H17z', g('red')) + shape('M11 30h78v17H11z', g('red')) + shape('M43 30h14v59H43z', g('gold')) + line('M50 30q-30-28-29-6t29 6q30-28 29-6t-29 6', INK, 9) + line('M50 30q-30-28-29-6t29 6q30-28 29-6t-29 6', '#f5ad12', 5),
  treatbear: floor() + shape('M24 50h52l-5 40q-21 7-42 0z', g('glass')) + dot(34, 70, 8, g('pink')) + dot(52, 78, 8, g('yellow')) + dot(65, 66, 8, g('blue')) + dot(30, 20, 9, g('wood')) + dot(70, 20, 9, g('wood')) + dot(50, 34, 24, g('wood')) + oval(50, 43, 10, 8, g('cream')) + eye(41, 32, 3.500) + eye(59, 32, 3.500) + dot(50, 40, 2.500, INK) + line('M22 52h56', '#e8528a', 7),
  treatbun: floor() + oval(50, 62, 40, 30, g('yellow')) + shape('M46 32q-4-14 4-12q2 3 0 8q6-9 10-5q0 6-7 10z', g('yellow')) + eye(38, 56, 4) + eye(62, 56, 4) + shape('M45 62h10l-5 8z', g('orange')) + bare(oval(28, 68, 7, 4, '#ff9fae') + oval(72, 68, 7, 4, '#ff9fae')),
  treatcake: floor() + [['purple', 70], ['blue', 60], ['green', 50], ['yellow', 40], ['pink', 30]].map(([c, y]) => shape(`M18 ${y}h64v12q-32 9-64 0z`, g(c))).join('') + shape('M18 30q32-12 64 0q-4 14-12 6q-8 10-18 2q-10 8-18 0q-10 8-16-8z', g('white')) + dot(50, 18, 10, g('red')),
  treatjelly: floor() + oval(50, 82, 42, 10, g('white')) + shape('M22 80q0-48 28-52q28 4 28 52q-28 10-56 0z', g('pink')) + shine(36, 48, 6, 14, 20) + shape('M50 16l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z', g('gold')) + eye(40, 60, 3.500) + eye(60, 60, 3.500) + line('M45 68q5 5 10 0', INK, 2.500),
  treatpudding: floor() + shape('M20 46h60l-7 42q-23 7-46 0z', g('teal')) + oval(50, 46, 30, 16, g('cream')) + shape('M32 38l2-20 14 12zM68 38l-2-20-14 12z', g('cream')) + eye(40, 44, 3) + eye(60, 44, 3) + line('M46 50q2 3 4 0q2 3 4 0', INK, 2) + shape('M38 66q6-7 12 2q6-9 12-2q1 8-12 15q-13-7-12-15z', g('pink')),
  treatsticks: floor() + [[24, 'pink', -12], [38, 'green', -5], [52, 'yellow', 3], [66, 'blue', 11]].map(([x, c, a]) => `<g transform="rotate(${a} ${x + 5} 70)">${shape(`M${x} 20q6-8 12 0v48h-12z`, g(c))}${line(`M${x} 32l12 6M${x} 46l12 6`, '#fff', 3)}</g>`).join('') + shape('M18 58h64l-8 32H26z', g('red')) + shape('M50 66l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z', g('gold')),
  petbunny: floor() + oval(36, 26, 9, 24, g('white'), -8) + oval(64, 26, 9, 24, g('white'), 8) + bare(oval(36, 26, 4, 16, '#ffb3cc', -8) + oval(64, 26, 4, 16, '#ffb3cc', 8)) + oval(50, 78, 24, 16, g('white')) + dot(50, 54, 26, g('white')) + eye(41, 52, 4) + eye(59, 52, 4) + dot(50, 60, 2.500, '#ff6f9d') + line('M45 65q2.500 3 5 0q2.500 3 5 0', INK, 2) + bare(oval(32, 62, 6, 4, '#ffb3c4') + oval(68, 62, 6, 4, '#ffb3c4')),
  petchick: floor() + shape('M46 22q-6-16 4-12q2 3 0 8q8-10 11-4q-1 7-11 10z', g('yellow')) + dot(50, 58, 34, g('yellow')) + eye(39, 50, 4.500) + eye(61, 50, 4.500) + shape('M44 58h12l-6 9z', g('orange')) + bare(oval(28, 62, 6, 4, '#ffa3ab') + oval(72, 62, 6, 4, '#ffa3ab')) + line('M40 92v6M60 92v6', '#ee8a3c', 4),
  petlamb: floor() + [[30, 68], [50, 76], [70, 68], [28, 46], [72, 46], [38, 28], [62, 28], [50, 22]].map(([x, y]) => dot(x, y, 16, g('white'))).join('') + oval(50, 54, 22, 24, g('cream')) + oval(24, 48, 11, 6, g('cream'), 24) + oval(76, 48, 11, 6, g('cream'), -24) + eye(42, 50, 3.800) + eye(58, 50, 3.800) + line('M45 64q5 4 10 0', INK, 2.200),
  petbird: floor() + line('M30 86h40', '#a9683f', 6) + shape('M50 10q28 0 28 40q0 34-22 36l10 12-16-8-16 8 10-12q-22-2-22-36q0-40 28-40z', g('blue')) + oval(50, 34, 18, 16, g('yellow')) + eye(42, 32, 3.500) + eye(58, 32, 3.500) + shape('M45 39h10l-5 9z', g('orange')) + oval(30, 60, 7, 18, g('teal'), 14) + oval(70, 60, 7, 18, g('teal'), -14),
  paw: oval(50, 66, 24, 20, g('brown')) + dot(22, 46, 11, g('brown')) + dot(39, 27, 11, g('brown')) + dot(61, 27, 11, g('brown')) + dot(78, 46, 11, g('brown')),
  wallpaper: shape('M14 14h72v72H14z', g('cream')) + [26, 50, 74].map(x => line(`M${x} 14v72`, '#ff8ab0', 9)).join('') + [30, 56].map(y => dot(38, y, 5, g('yellow')) + dot(62, y + 13, 5, g('yellow'))).join(''),
  tableicon: oval(50, 44, 42, 18, g('yellow')) + line('M24 56l-8 34M76 56l8 34M50 62v30', '#a9683f', 9),
  token: dot(50, 50, 40, g('purple')) + dot(50, 50, 29, g('pink')) + shape('M50 28l6 14 15 2-11 10 3 15-13-8-13 8 3-15-11-10 15-2z', g('gold')),
  petpenguin: floor() + oval(22, 62, 8, 20, g('dark'), 24) + oval(78, 62, 8, 20, g('dark'), -24) + oval(50, 54, 30, 38, g('dark')) + bare(oval(38, 44, 15, 16, '#fff') + oval(62, 44, 15, 16, '#fff') + oval(50, 68, 22, 23, '#fff')) + eye(40, 44, 4.200) + eye(60, 44, 4.200) + shape('M43 52h14l-7 9z', g('orange')) + bare(oval(30, 55, 5, 3.500, '#ffa3ab') + oval(70, 55, 5, 3.500, '#ffa3ab')) + oval(38, 92, 10, 5, g('orange')) + oval(62, 92, 10, 5, g('orange')),
  petpanda: floor() + dot(26, 26, 11, g('dark')) + dot(74, 26, 11, g('dark')) + oval(50, 78, 25, 17, g('white')) + oval(27, 80, 9, 13, g('dark'), 30) + oval(73, 80, 9, 13, g('dark'), -30) + oval(50, 50, 31, 28, g('white')) + oval(37, 49, 9, 11, g('dark'), 35) + oval(63, 49, 9, 11, g('dark'), -35) + bare(dot(38, 48, 4, '#fff') + dot(62, 48, 4, '#fff') + dot(39, 49, 2.400, '#222') + dot(61, 49, 2.400, '#222')) + oval(50, 61, 5, 3.500, g('dark')) + line('M45 68q2.500 3 5 0q2.500 3 5 0', INK, 2) + bare(oval(27, 64, 5, 3.500, '#ffa3ab') + oval(73, 64, 5, 3.500, '#ffa3ab')),
  petkoala: floor() + dot(21, 38, 17, g('glass')) + dot(79, 38, 17, g('glass')) + bare(dot(21, 38, 9, '#ffb3cc') + dot(79, 38, 9, '#ffb3cc')) + oval(50, 79, 24, 16, g('glass')) + bare(oval(50, 82, 13, 10, '#fff')) + oval(50, 52, 29, 27, g('glass')) + eye(38, 48, 4) + eye(62, 48, 4) + oval(50, 58, 7, 10, g('dark')) + line('M44 71q6 4 12 0', INK, 2) + bare(oval(31, 60, 5, 3.500, '#ffa3ab') + oval(69, 60, 5, 3.500, '#ffa3ab')),
  petturtle: floor() + oval(22, 86, 10, 7, g('green')) + oval(78, 86, 10, 7, g('green')) + shape('M12 80q2-30 38-30t38 30q-38 10-76 0z', g('teal')) + line('M28 76l8-20M72 76l-8-20M42 78q8 4 16 0', INK, 2) + dot(50, 40, 27, g('green')) + eye(39, 37, 5) + eye(61, 37, 5) + line('M42 49q8 7 16 0', INK, 2.200) + bare(oval(29, 47, 5.500, 4, '#ffa3ab') + oval(71, 47, 5.500, 4, '#ffa3ab')),
};

function art(key, size = '1em') {
  return `<svg class="art art-${key}" viewBox="0 0 100 100" width="${size}" height="${size}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ART[key]}</svg>`;
}
