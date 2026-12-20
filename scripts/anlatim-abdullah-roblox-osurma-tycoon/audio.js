  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .4; x < 2.7; x += .3) tone('triangle', [523, 659, 784, 659][Math.round(x * 10 / 3) % 4], x, .25, .03);
  tone('sine', 900, 2.7, .1, .05);
  for (let x = 3.7; x < 17.9; x += (x < 6.2 ? .5 : .25)) { tone('sine', 1500 + hash(x) * 400, x, .05, .025); }
  for (let x = 6.2; x < 17.9; x += .5) { tone('sine', 140, x, .2, .1, { fEnd: 50 }); noise(x + .25, .04, .04, 6000, 'highpass'); }
  for (let x = 10.14; x < 13.4; x += .2) kaching(x);
  riser(12.3, 1.2); tone('square', 300, 13.5, .3, .05); tone('square', 450, 13.8, .4, .05);
  tone('sine', 1200, 16.28, .05, .06); thud(16.3);
  for (let x = 18.6; x < 21.3; x += .08) tone('sine', 1000 + (x - 18.6) * 900, x, .06, .03);
  boom(21.4, true); for (let k = 0; k < 10; k++) tone('square', 800 + hash(k) * 800, 21.5 + k * .06, .05, .03);
  riser(23.0, 1.0); for (let x = 23.1; x < 24.6; x += .15) noise(x, .15, .05, 2000, 'highpass');
  harp(72, 24.9); harp(76, 25.05); harp(79, 25.2); harp(84, 25.35); harp(88, 25.5); for (let x = 25.0; x < 27.4; x += .15) kaching(x);
  steps(27.4, 28.9, .25, .5);
  kaching(33.65); harp(72, 33.75); harp(76, 33.9); harp(79, 34.05); harp(84, 34.2); boom(35.1, false);
}
