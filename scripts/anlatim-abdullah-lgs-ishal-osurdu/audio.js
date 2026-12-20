  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .3; x < 14.4; x += 1.0) tone('square', 1800, x, .03, .03, { lp: 4000 }); whis(7.7, .6);
  for (let x = 5.9; x < 7.6; x += .25) tone('sine', 80, x, .2, .05);
  for (let x = 12.8; x < 14.4; x += .12) tone('sawtooth', 70 + hash(x) * 30, x, .14, .08, { lp: 300 });
  for (let x = 14.6; x < 17.0; x += .07) noise(x + hash(x) * .05, .06, .1 * (1 - (x - 14.6) / 2.6), 500 + hash(x * 3) * 500, 'bandpass');
  for (let k = 0; k < 6; k++) tone('sine', 300, 19.5 + k * .03, .1, .0); [19.6, 21.2, 23.3].forEach(s => { noise(s, .15, .25, 400, 'bandpass'); tone('sine', 200, s, .2, .1, { fEnd: 90 }); });
  tone('sine', 300, 25.5, .6, .05, { fEnd: 600 });
  for (let x = 27.3; x < 30.5; x += .18) { tone('square', 200 + hash(x) * 140, x, .12, .05, { lp: 900 }); noise(x, .1, .06, 800, 'bandpass'); } crowdS(27.3, 30.5, .07);
  [0, 1, 2].forEach(k => tone('sawtooth', 392 - k * 30, 30.7 + k * .45, .45, .06, { lp: 1200 })); tone('sawtooth', 300, 32.05, 1.0, .06, { lp: 1200, vib: 6 });
  kaching(37.95); harp(72, 38.05); harp(76, 38.2); harp(79, 38.35); harp(84, 38.5); boom(39.4, false);
}
