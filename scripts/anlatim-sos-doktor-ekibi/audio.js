  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .2; x < 3.2; x += .12 + hash(x) * .2) noise(x, .06, .02, 3500, 'highpass');
  for (let x = 3.3; x < 16.8; x += .7) tone('sine', 300 + (x - 3.3) * 25, x, .5, .025, { fEnd: 340 + (x - 3.3) * 25, vib: 10 });
  for (let x = 13.9; x < 16.8; x += .08) tone('square', 120 + hash(x) * 40, x, .05, .025, { lp: 800 });
  boom(16.88, true); noise(16.88, .4, .3, 2000, 'bandpass'); thud(17.33);
  tone('sine', 900, 20.7, .15, .04, { fEnd: 1300 }); for (let k = 0; k < 3; k++) tone('square', 1200, 23.94 + k * .12, .08, .05, { lp: 4000 });
  for (let x = 24.5; x < 27.3; x += .6) { const v = .02 + .05 * (x - 24.5) / 2.8; tone('square', 960, x, .3, v, { lp: 3000 }); tone('square', 720, x + .3, .3, v, { lp: 3000 }); }
  boom(27.3, true); thud(27.3); for (let x = 27.3; x < 28.6; x += .07) noise(x, .1, .12 * (1 - (x - 27.3) / 1.3), 600 + hash(x) * 1500, 'bandpass');
  for (let x = 27.4; x < 31; x += .6) { tone('square', 960, x, .3, .025, { lp: 3000 }); tone('square', 720, x + .3, .3, .025, { lp: 3000 }); }
  steps(27.7, 31.6, .18, .6); [30.6, 30.75, 31.3, 31.45].forEach(x => { thud(x); noise(x, .25, .15, 1200, 'bandpass'); });
  kaching(37.84); harp(72, 37.94); harp(76, 38.09); harp(79, 38.24); harp(84, 38.39); boom(39.8, false);
}
