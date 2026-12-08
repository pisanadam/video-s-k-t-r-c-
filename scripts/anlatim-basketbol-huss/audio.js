  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  crowdS(0, 49, .025);
  for (let x = .5; x < 3.3; x += .33) { tone('sine', 160, x, .1, .25, { fEnd: 60 }); noise(x, .04, .08, 1200, 'bandpass'); }
  for (let x = 3.5; x < 5.8; x += .7) thud(x); tone('sawtooth', 70, 4.6, 1.0, .05, { fEnd: 50, lp: 300 });
  [10.45, 10.95, 11.45, 11.95, 12.45].forEach(b => { tone('sine', 400, b - .25, .2, .04, { fEnd: 900 }); noise(b + .05, .2, .12, 3000, 'bandpass'); thud(b + .05); }); crowdS(10.2, 13, .05);
  [[62, 13.3], [61, 13.75], [60, 14.2], [59, 14.65]].forEach(([m, s], i) => tone('sawtooth', 440 * Math.pow(2, (m - 69) / 12), s, i === 3 ? 1.1 : .42, .07, { lp: 1400, vib: i === 3 ? 6 : 0 }));
  for (let x = 15.8; x < 18.3; x += .5) tone('square', 1000, x, .08, .05); tone('sine', 700, 16.4, .8, .03, { fEnd: 500 }); thud(17.2);
  tone('sine', 300, 18.3, .25, .05, { fEnd: 500 }); for (let x = 19.3; x < 20.6; x += .1) tone('sine', 1200 + hash(x) * 50, x, .1, .01);
  riser(20.9, 1.0); boom(21.95, true); roarS(21.95, 4.5); for (let x = 21.95; x < 26.9; x += .12) noise(x, .2, .05, 800 + hash(x) * 700, 'bandpass');
  boom(26.9, true); thud(26.95); tone('sine', 200, 28.4, 1.0, .05, { fEnd: 80 });
  for (let x = 28.5; x < 31.9; x += .9) tone('square', 120, x, .25, .03, { lp: 400, fEnd: 90 });
  boom(31.9, true); for (let k = 0; k < 18; k++) noise(31.92 + k * .05, .08, .18 - k * .008, 4000 + hash(k) * 3000, 'highpass'); thud(32.3);
  for (let x = 33.58; x < 34.4; x += .08) tone('square', 300 + hash(x) * 2000, x, .06, .04, { lp: 5000 }); kaching(33.65);
  crowdS(26.9, 38.9, .07); roarS(35.4, 3.0);
  for (let k = 0; k < 6; k++) tone('square', 2900, 38.95 + k * .1, .08, .07, { vib: 40, lp: 6000 }); tone('square', 2900, 39.6, .5, .07, { vib: 40, lp: 6000 }); steps(38.9, 39.6, .3, .5);
  kaching(44.5); harp(72, 44.6); harp(76, 44.75); harp(79, 44.9); harp(84, 45.05); boom(46.3, false);
}
