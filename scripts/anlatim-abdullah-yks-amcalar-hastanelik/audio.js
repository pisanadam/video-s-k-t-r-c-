  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  steps(.3, 3.6, .25, .5); crowdS(.2, 4.0, .02);
  for (let x = 16.9; x < 21.0; x += 1.0) tone('square', 1800, x, .03, .03, { lp: 4000 }); whis(16.8, .6);
  tone('sine', 900, 11.0, .08, .05); tone('sine', 1100, 11.2, .08, .05); tone('sine', 700, 11.4, .08, .05);
  for (let x = 19.8; x < 21.1; x += .12) tone('sawtooth', 70 + hash(x) * 30, x, .14, .08, { lp: 300 });
  zap(24.9); for (let k = 0; k < 8; k++) tone('square', 1400 + hash(k) * 900, 26.85 + k * .1, .05, .04);
  for (let k = 0; k < 8; k++) { tone('sine', 520, 28.6 + k * .15, .3, .04, { fEnd: 180 }); } for (let k = 0; k < 4; k++) thud(28.9 + k * .3);
  for (let x = 30.4; x < 35.3; x += .7) { tone('square', 960, x, .35, .05, { lp: 3000 }); tone('square', 770, x + .35, .35, .05, { lp: 3000 }); } motor(30.4, 33.0, 70, .04);
  for (let x = 35.4; x < 41.4; x += .9) tone('sine', 1000, x, .08, .04);
  kaching(41.45); harp(72, 41.55); harp(76, 41.7); harp(79, 41.85); harp(84, 42.0); boom(42.9, false);
}
