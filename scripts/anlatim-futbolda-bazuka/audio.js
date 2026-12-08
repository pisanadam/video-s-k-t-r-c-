  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  crowdS(0, 43, .03); for (let k = 0; k < 3; k++) tone('square', 2900, .3 + k * .12, .09, .06, { vib: 40, lp: 6000 });
  for (let x = 3.3; x < 6.5; x += .8) thud(x); tone('sawtooth', 65, 4.2, 1.2, .05, { fEnd: 45, lp: 300 });
  for (let x = 12.3; x < 14.8; x += .19) { tone('sine', 140, x, .08, .12, { fEnd: 70 }); noise(x, .05, .05, 1500, 'bandpass'); }
  tone('sine', 900, 14.84, .5, .06, { fEnd: 2200 }); thud(15.35); boom(15.4, false);
  for (let x = 18.5; x < 19.5; x += .1) tone('sawtooth', 60 + (x - 18.5) * 60, x, .14, .06, { lp: 500 }); riser(18.6, .9);
  boom(19.5, true); roarS(19.5, 3.7); for (let x = 19.5; x < 23.2; x += .12) noise(x, .2, .06, 900 + hash(x) * 900, 'bandpass');
  boom(23.2, true); thud(23.25); for (let k = 0; k < 10; k++) noise(25.75 + k * .06, .08, .15, 3000 + hash(k) * 2000, 'highpass'); tone('sine', 300, 26.0, 2.0, .05, { fEnd: 1500 }); tone('sine', 1600, 28.0, .5, .05); tone('sine', 2400, 28.15, .4, .04);
  crowdS(28.4, 33.2, .08); roarS(28.4, 3.5);
  for (let k = 0; k < 6; k++) tone('square', 2900, 33.25 + k * .1, .08, .07, { vib: 40, lp: 6000 }); tone('square', 2900, 33.9, .5, .07, { vib: 40, lp: 6000 }); steps(33.2, 33.8, .3, .5);
  kaching(38.55); harp(72, 38.65); harp(76, 38.8); harp(79, 38.95); harp(84, 39.1); boom(40.3, false);
}
