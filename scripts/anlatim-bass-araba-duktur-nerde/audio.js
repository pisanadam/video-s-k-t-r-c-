  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .3; x < 4.6; x += .3) tone('square', 300, x, .05, .03, { lp: 1200 }); steps(6.32, 7.8, .3, .4); tone('sine', 600, 9.8, .15, .06, { fEnd: 1200 });
  whis(11.3 + .1, .6); thud(12.15); boom(12.15, false);
  motor(18.26, 20.4, 60, .05); boom(21.9, true); riser(21.9 - .5, .5); tone('sawtooth', 120, 21.9 + .2, 1.0, .06, { fEnd: 40, lp: 600 });
  motor(26.1, 27.9, 110, .05); for (let x = 26.1; x < 27.9; x += .1) noise(x, .15, .04, 1500 + (x - 26.1) * 800, 'bandpass');
  steps(28.75 + .3, 28.75 + 2.2, .12, .5); crowdS(28.75 + .5, 37.98, .04); steps(34.14, 35.7, .35, .6);
  tone('sawtooth', 600, 37.98, .25, .1, { fEnd: 60, lp: 3000 }); noise(37.98, .25, .1, 2000, 'bandpass');
  boom(43.02 + .3, true); crowdS(43.02 + .3, 46.54, .06); thud(46.54 + .5); for (let k = 0; k < 6; k++) tone('sine', 1500 + k * 120, 54.4 + .2 + k * .15, .1, .04);
  for (let x = 49.2; x < 51.0; x += .5) { tone('square', 700, x, .25, .02, { lp: 2500 }); tone('square', 950, x + .25, .25, .02, { lp: 2500 }); } steps(51.0, 51.9, .12, .5);
  zap(52.4); zap(53.4); harp(72, 54.4 + .1); harp(76, 54.4 + .25); kaching(54.4 + .5); boom(60.1, false); harp(72, 59.7); harp(79, 59.85);
}
