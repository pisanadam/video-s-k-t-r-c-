  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = 0; x < 42; x += 1.3) noise(x, 1.2, .012, 500, 'lowpass');
  for (let x = .3; x < 8.5; x += .9 + hash(x) * .8) { tone('sine', 2400 + hash(x) * 800, x, .08, .025, { fEnd: 3200 }); tone('sine', 2800, x + .12, .06, .02, { fEnd: 2200 }); }
  steps(.2, 2.8, .3, .5); for (let k = 0; k < 4; k++) noise(3.2 + k * .12, .1, .08, 1500, 'bandpass'); pop(3.8);
  for (let x = 4.3; x < 23.0; x += .07 + hash(x) * .2) noise(x, .03, .05 * hash(x * 3), 2500, 'highpass');
  for (let x = 8.9; x < 28.3; x += .5) { tone('square', 4200, x, .03, .012, { lp: 6000 }); tone('square', 4200, x + .06, .03, .012, { lp: 6000 }); }
  for (let x = 9.6; x < 10.6; x += .12) noise(x, .14, .07, 900, 'bandpass');
  tone('sawtooth', 90, 11.1, 1.1, .16, { fEnd: 60, lp: 500, vib: 12 }); noise(11.1, 1.0, .12, 300, 'lowpass');
  steps(12.5, 15.1, .45, .9); for (let x = 13.2; x < 15.0; x += .6) tone('sawtooth', 70, x, .3, .05, { fEnd: 55, lp: 300 });
  for (let x = 15.5; x < 17.2; x += .09) tone('square', 90 + hash(x) * 20, x, .05, .03, { lp: 600 }); riser(21.9, 1.2);
  boom(23.1, true); thud(23.1); for (let x = 23.1; x < 24.9; x += .1) noise(x, .3, .1 * (1 - (x - 23.1) / 2), 500 + hash(x) * 800, 'bandpass');
  tone('sawtooth', 300, 24.7, .8, .08, { fEnd: 900, lp: 2000, vib: 20 }); steps(24.7, 25.7, .15, .8); for (let x = 25.7; x < 26.8; x += .18) noise(x, .1, .08, 1200, 'bandpass');
  for (let x = 28.6; x < 34; x += .7 + hash(x) * .6) { tone('sine', 2600 + hash(x) * 900, x, .1, .03, { fEnd: 3600 }); tone('sine', 3400, x + .15, .08, .025, { fEnd: 2600 }); }
  steps(28.7, 30.6, .32, .5);
  kaching(37.3); harp(72, 37.4); harp(76, 37.55); harp(79, 37.7); harp(84, 37.85); boom(39.4, false);
}
