// Gentle background tune written for this game and played by the tablet itself, so there is no audio file.
// Each bar is eight short beats: a melody note (or a rest) and one soft bass note.
const TUNE = [
  [[72, 0, 76, 79, 76, 0, 74, 72], 48], [[74, 0, 77, 81, 77, 0, 76, 74], 53],
  [[76, 0, 79, 84, 79, 76, 74, 76], 45], [[74, 72, 71, 74, 72, 0, 0, 0], 55],
  [[79, 0, 76, 72, 74, 0, 76, 79], 48], [[81, 0, 77, 74, 76, 0, 77, 81], 53],
  [[79, 76, 79, 84, 83, 79, 76, 74], 43], [[72, 0, 76, 0, 72, 0, 0, 0], 48],
];
const BEAT = .27;
let band = null, volume = null, nextBeat = 0, beatNo = 0;
const musicOn = () => save.music !== false && !save.mute;

function note(midi, at, long, loud, shape) {
  const osc = band.createOscillator(), env = band.createGain();
  osc.type = shape; osc.frequency.value = 440 * 2 ** ((midi - 69) / 12);
  env.gain.setValueAtTime(0, at);
  env.gain.linearRampToValueAtTime(loud, at + .02);
  env.gain.exponentialRampToValueAtTime(.001, at + long);
  osc.connect(env).connect(volume); osc.start(at); osc.stop(at + long + .05);
}
function playAhead() {
  if (!band || band.state !== 'running') return;
  if (nextBeat < band.currentTime) nextBeat = band.currentTime + .1;
  // Quieter while the game is talking, silent when switched off.
  let talking = false;
  try { talking = speechSynthesis.speaking; } catch (e) {}
  volume.gain.setTargetAtTime(!musicOn() ? 0 : talking ? .1 : .35, band.currentTime, .15);
  while (nextBeat < band.currentTime + .5) {
    const [melody, bass] = TUNE[Math.floor(beatNo / 8) % TUNE.length], i = beatNo % 8;
    if (musicOn()) {
      if (melody[i]) note(melody[i], nextBeat, .5, .045, 'triangle');
      if (i === 0 || i === 4) note(bass, nextBeat, .9, .05, 'sine');
    }
    nextBeat += BEAT; beatNo++;
  }
}
// Browsers only allow sound after the first touch.
document.addEventListener('pointerdown', () => {
  try {
    if (!band) {
      band = new (window.AudioContext || window.webkitAudioContext)();
      volume = band.createGain(); volume.gain.value = .35; volume.connect(band.destination);
      setInterval(playAhead, 150);
    }
    if (!document.hidden) band.resume();
  } catch (e) { band = null; }
}, true);
document.addEventListener('visibilitychange', () => { if (band) document.hidden ? band.suspend() : band.resume(); });
