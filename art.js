// Original drawings for the game: art(key) returns an inline SVG in a 100x100 box.
const INK = '#5a3a2e';
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const oval = (x, y, rx, ry, fill, turn = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" transform="rotate(${turn} ${x} ${y})"/>`;
const line = (d, color = INK, width = 3) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
const face = (x, y) => `<g stroke="none">${dot(x - 9, y, 3, INK)}${dot(x + 9, y, 3, INK)}${dot(x - 16, y + 6, 4, '#f59a9a')}${dot(x + 16, y + 6, 4, '#f59a9a')}</g>${line(`M${x - 5} ${y + 6}q5 5 10 0`)}`;
const bowl = (food, side) => shape('M10 50h80q-2 38-40 38t-40-38z', side) + oval(50, 50, 40, 12, food);
const steam = line('M36 32q-8-9 0-18M52 30q-8-9 0-18M68 32q-8-9 0-18', '#b9a99f', 4);

// Clothes, hair and head shared by everyone who lives in the neighbourhood
const person = (skin, cloth, back, front) => back + shape('M18 96q3-28 32-28t32 28z', cloth) + dot(50, 48, 27, skin) + front + face(50, 50);
const elif = person('#ffd9b8', '#2a9d8f', oval(22, 52, 9, 17, '#6b3f2a', 20) + oval(78, 52, 9, 17, '#6b3f2a', -20),
  shape('M23 48q-2-30 27-30t27 30q-13-3-18-19q-13 18-36 19z', '#6b3f2a') + shape('M31 24q-14-3-8-16q7-9 17-2q10-13 21 0q13-7 17 4q3 11-9 14z', '#fff'));
const cat = shape('M22 45l2-33 24 18zM78 45l-2-33-24 18z', '#f4a259') + oval(50, 80, 28, 18, '#fff') + dot(50, 50, 30, '#fff')
  + shape('M50 20q22 2 27 20q-20 4-27-20z', '#f4a259') + face(50, 50) + line('M8 52l18 3M8 64l18-3M92 52l-18 3M92 64l-18-3', INK, 2);

const ART = {
  elif, cat,
  auntie: person('#f6cba6', '#8e5ea2', shape('M15 82q-6-70 35-70t35 70q-12 8-35 8t-35-8z', '#c86b98'), shape('M24 42q8-22 26-22t26 22q-26-10-52 0z', '#e8a0c0')),
  grandpa: person('#f0c29c', '#4a6fa5', '', shape('M26 36q4-20 24-20t24 20q-24-9-48 0z', '#f3f3f3') + shape('M30 62q8-6 20 2q12-8 20-2q-2 22-20 22t-20-22z', '#f3f3f3')),
  family: `<g transform="translate(-6 16) scale(.68)">${person('#f6cba6', '#c0392b', '', shape('M23 46q0-28 27-28t27 28q-27-18-54 0z', '#3d2b23'))}</g><g transform="translate(38 16) scale(.68)">${person('#ffd9b8', '#2a9d8f', oval(50, 56, 34, 36, '#a9582f'), shape('M24 44q6-22 26-22t26 22q-30-2-38-14q-4 10-14 14z', '#a9582f'))}</g>`,

  soup: steam + bowl('#f2a63b', '#2a9d8f') + line('M34 50q8 5 18 0', '#c0392b', 4) + dot(62, 47, 3, '#4e9a51') + face(50, 68),
  pide: oval(50, 55, 44, 30, '#e9ae5a') + oval(50, 52, 32, 20, '#f6cd7e') + line('M34 40l32 24M50 36l26 20M26 50l26 20M66 40l-32 24', '#c8853a') + [[38, 46], [56, 44], [62, 58], [46, 60], [50, 52]].map(([x, y]) => dot(x, y, 1.8, INK)).join(''),
  gullac: oval(50, 76, 44, 14, '#bfe3ff') + shape('M18 44l32-14 32 14v26l-32 12-32-12z', '#fffaf0') + line('M18 53l32 13 32-13M18 62l32 13 32-13M18 44l32 12 32-12', '#d9bd8e', 2) + [[40, 40], [52, 36], [62, 43], [49, 47]].map(([x, y]) => dot(x, y, 4.5, '#c8213f')).join('') + oval(66, 36, 9, 4, '#4e9a51', -30),
  borek: oval(50, 68, 45, 20, '#fff') + [[36, -28], [52, -28], [68, -28]].map(([x, a]) => oval(x, 56, 8, 27, '#e8a948', 40) + line(`M${x - 8} 62l12-14`, '#b9762a', 2)).join('') + oval(78, 74, 10, 5, '#4e9a51', -20),
  menemen: line('M78 62l20-8', INK, 9) + oval(44, 66, 40, 22, '#4a4a55') + oval(44, 60, 34, 17, '#e2553d') + dot(34, 60, 9, '#fff') + dot(34, 60, 4, '#f6b93b') + dot(58, 62, 8, '#fff') + dot(58, 62, 3.5, '#f6b93b') + line('M45 50q6-4 10 2M22 64l8 6M48 70h9', '#4e9a51', 4),

  onion: shape('M50 18q4 14 22 24q14 12 8 30q-8 18-30 18t-30-18q-6-18 8-30q18-10 22-24z', '#d98a5b') + line('M50 24q-26 30-6 66M50 24q26 30 6 66M50 20l-6-12M50 20l8-10', '#8d4f2c'),
  lentil: bowl('#f08a3c', '#f4e2c4') + [[30, 47], [42, 43], [55, 46], [68, 48], [48, 53], [61, 54], [36, 54]].map(([x, y]) => dot(x, y, 4, '#e2662b')).join(''),
  water: shape('M24 16h52l-7 74H31z', '#eaf6ff') + shape('M29 42h42l-4 44H33z', '#6cc3f0'),
  milk: shape('M24 16h52l-7 74H31z', '#eaf6ff') + shape('M28 30h44l-5 56H33z', '#fffdf6') + face(50, 56),
  salt: shape('M30 36h40l4 52H26z', '#eef3f7') + shape('M30 36q0-24 20-24t20 24z', '#9aa7b4') + [[43, 23], [50, 19], [57, 23]].map(([x, y]) => dot(x, y, 2, INK)).join('') + `<text x="50" y="70" font-size="17" font-weight="800" text-anchor="middle" fill="${INK}" stroke="none">TUZ</text>`,
  flour: shape('M26 26q24-10 48 0l10 62H16z', '#f2e3c2') + shape('M26 26q24 14 48 0l-6-14q-18 8-36 0z', '#e3cd9d') + `<text x="50" y="68" font-size="19" font-weight="800" text-anchor="middle" fill="${INK}" stroke="none">UN</text>`,
  yeast: shape('M28 30h44v58H28z', '#e7c58f') + shape('M26 18h48v14H26z', '#c0392b') + shape('M36 48h28v24H36z', '#fff') + [[44, 56], [55, 60], [48, 66], [58, 68]].map(([x, y]) => dot(x, y, 2.5, '#b98a4e')).join(''),
  egg: oval(50, 54, 28, 36, '#fbe6c8') + face(50, 56),
  nigella: oval(50, 72, 40, 16, '#f4e2c4') + [[34, 68, 30], [46, 62, -20], [58, 68, 45], [68, 72, -40], [42, 76, 10], [55, 78, -10], [50, 68, 70]].map(([x, y, a]) => oval(x, y, 3.5, 6, '#22201f', a)).join(''),
  sugar: [[18, 54], [50, 54], [34, 24]].map(([x, y]) => shape(`M${x} ${y}h30v30h-30z`, '#fff') + line(`M${x + 6} ${y + 8}h4M${x + 18} ${y + 20}h4`, '#b9c8d6', 3)).join(''),
  sheet: shape('M16 22l62-8 8 62-62 10z', '#fff3d6') + shape('M78 14l8 62-22-6z', '#efd9a6') + line('M28 36l38-5M30 50l38-5M32 64l24-3', '#d9bd8e', 2),
  walnut: oval(50, 54, 34, 32, '#b98250') + line('M50 22q-8 16 0 32t0 32M30 40q12 4 8 16t8 18M70 40q-12 4-8 16t-8 18', '#7a4f2a'),
  pomegranate: dot(50, 58, 32, '#c8213f') + shape('M36 30l3-18 11 10 11-10 3 18z', '#a51831') + face(50, 60),
  cheese: shape('M12 62l52-36 24 24v32H12z', '#fff8e0') + line('M12 62h76M64 26l24 24', '#d9bd8e') + [[30, 74], [56, 72], [72, 56]].map(([x, y]) => dot(x, y, 5, '#f1dfa8')).join(''),
  parsley: line('M50 92V50M50 70l-20-18M50 68l22-20', '#3c7d3f', 5) + [[50, 28], [34, 36], [66, 34], [24, 52], [76, 46], [42, 48], [60, 50]].map(([x, y]) => dot(x, y, 12, '#5cab5a')).join(''),
  oil: shape('M40 8h20v18l12 14v50H28V40l12-14z', '#f1c84b') + shape('M38 6h24v10H38z', '#3c7d3f') + oval(50, 64, 12, 16, '#8a9a3a'),
  olive: oval(36, 62, 18, 24, '#3f3a3f', -25) + oval(66, 64, 18, 23, '#6f8f3a', 25) + line('M44 40q6-22 24-28', '#3c7d3f', 4) + oval(70, 22, 15, 7, '#5cab5a', -25),
  pepper: shape('M24 40q10-12 26-2q16-10 26 2q10 20-4 44q-10 14-22 4q-12 10-22-4q-14-24-4-44z', '#4e9a51') + line('M50 38q-2-18 12-24', '#2f6b34', 6) + face(50, 60),
  tomato: dot(50, 56, 34, '#e2432f') + shape('M50 24l8-10 2 14 16 0-14 8 4 10-16-6-16 6 4-10-14-8 16 0 2-14z', '#4e9a51') + face(50, 62),
  strawberry: shape('M20 34q30-20 60 0q0 30-30 56q-30-26-30-56z', '#e63950') + shape('M28 30l10-14 12 8 12-8 10 14z', '#4e9a51') + [[36, 46], [52, 50], [66, 44], [44, 64], [58, 66], [50, 78]].map(([x, y]) => dot(x, y, 2, '#ffe08a')).join(''),
  banana: shape('M18 30q6 50 68 40q-6 24-40 20q-36-8-28-60z', '#f7d548') + line('M18 30l-2-12M86 70l8-4', '#7a5a1f', 6),
  sock: shape('M36 10h30v44L46 84q-14 12-24 0t2-24l12-14z', '#6aa9e9') + shape('M36 10h30v12H36z', '#c0392b') + line('M36 36h30M36 48h28', '#fff', 5),
  ball: dot(50, 52, 36, '#fff') + shape('M50 38l15 11-6 17H41l-6-17z', INK) + line('M50 38V17M65 49l19-8M59 66l12 17M41 66L29 83M35 49l-19-8'),
  corn: oval(50, 46, 20, 36, '#f7d548') + line('M40 18v54M50 10v70M60 18v54M32 32h36M30 46h40M32 60h36', '#d9a520', 2) + shape('M50 90q-36-6-30-48q22 10 30 48q8-38 30-48q6 42-30 48z', '#6dae4f'),
  grape: [[34, 38], [52, 36], [68, 40], [42, 54], [60, 56], [50, 72]].map(([x, y]) => dot(x, y, 12, '#8e5ea2')).join('') + line('M52 26l4-16', '#7a4f2a', 4) + oval(68, 20, 14, 7, '#5cab5a', -20),

  date: oval(38, 60, 17, 28, '#7a3f22', 28) + oval(64, 62, 16, 27, '#8f4b28', -22) + line('M30 50l8 22M66 48l-4 24', '#b9754a', 3),
  salad: bowl('#8fce6a', '#fff') + dot(36, 46, 8, '#e2432f') + dot(62, 44, 7, '#f08a3c') + oval(50, 44, 11, 6, '#5cab5a', -20) + dot(52, 54, 5, '#e2432f'),

  spoon: line('M62 44L22 90', '#a9713f', 11) + oval(68, 32, 20, 25, '#d9a066', 40),
  hands: oval(50, 66, 36, 20, '#f6dfae') + oval(28, 44, 13, 22, '#ffd9b8', -30) + oval(72, 44, 13, 22, '#ffd9b8', 30),
  clock: dot(50, 54, 34, '#fff') + line('M50 54V32M50 54l16 10', INK, 5) + shape('M36 14h28v8H36z', '#c0392b'),
  snow: line('M50 12v76M17 31l66 38M17 69l66-38M42 18l8 8 8-8M42 82l8-8 8 8', '#3aa0e0', 6),
  roll: oval(50, 52, 16, 40, '#f4d58d', 60) + line('M26 56l14 22M38 48l14 22', '#c8933f'),
  fire: shape('M50 8q4 22 22 36q14 16 4 32q-8 16-26 16t-26-16q-10-20 8-36q2 12 10 14q-4-26 8-46z', '#f26b2a') + shape('M50 50q18 16 12 28q-4 10-12 10t-12-10q-6-12 12-28z', '#f7d548'),

  moon: shape('M62 10q-34 10-34 42t34 40q-52 8-52-40t52-42z', '#f7c948') + dot(70, 40, 6, '#f7c948'),
  star: shape('M50 8l12 28 30 3-23 20 7 31-26-16-26 16 7-31-23-20 30-3z', '#f7c948'),
  lantern: line('M50 6v12', INK, 4) + shape('M32 32l18-16 18 16z', '#c0392b') + shape('M30 32h40l-6 46H36z', '#ffd86b') + shape('M32 78h36v12H32z', '#c0392b') + line('M42 34l2 42M58 34l-2 42'),
  mosque: shape('M20 88V58h60v30z', '#f4e2c4') + shape('M24 58q0-32 26-32t26 32z', '#2a9d8f') + shape('M8 88V28l6-14 6 14v60zM80 88V28l6-14 6 14v60z', '#f4e2c4') + shape('M42 88V72q8-12 16 0v16z', '#a9713f'),
  tulip: line('M50 56v36M50 82q-22-2-24-22M50 76q22-2 24-22', '#3c7d3f', 5) + shape('M28 20l12 12 10-20 10 20 12-12q6 40-22 40t-22-40z', '#e63950'),
  gift: shape('M18 40h64v48H18z', '#c0392b') + shape('M12 30h76v14H12z', '#e2553d') + shape('M44 30h12v58H44z', '#f7c948') + line('M50 30q-24-30-24-8t24 8q24-30 24-8t-24 8', '#f7c948', 5),
  teapot: line('M74 46q22 4 4 26', INK, 7) + shape('M28 44L6 30l8-4 20 14z', '#4a6fa5') + oval(52, 62, 30, 26, '#4a6fa5') + oval(52, 36, 18, 6, '#6c8fc4') + dot(52, 27, 6, '#c0392b') + face(52, 62),
  basket: line('M28 48q0-34 22-34t22 34', '#a9713f', 6) + shape('M12 46h76l-10 42H22z', '#d9a066') + line('M18 62h64M21 76h58M36 48l3 38M50 48v40M64 48l-3 38', '#a9713f', 2),
  ear: shape('M30 40q0-28 24-28t22 28q0 12-12 20t-8 20q-12 14-24 2l8-10q4 4 8-2q0-14 10-22q8-6 6-12q-2-10-12-10t-12 14z', '#ffd9b8'),
  lock: line('M32 46V32q0-20 18-20t18 20v14', INK, 8) + shape('M20 44h60v44H20z', '#c9ced6') + dot(50, 64, 7, INK),
};

function art(key, size = '1em') {
  return `<svg class="art" viewBox="0 0 100 100" width="${size}" height="${size}" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ART[key]}</svg>`;
}
