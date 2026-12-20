  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .2; x < 2.4; x += .5) tone('sine', 600, x, .05, .02);
  harp(72, 2.6); harp(76, 2.75); harp(79, 2.9); harp(84, 3.05); crowdS(2.6, 4.4, .02);
  for (let x = 4.8; x < 6.9; x += .5) tone('triangle', 220 + (x * 2 % 3) * 40, x, .4, .04);
  motor(7.0, 8.2, 60, .03); motor(8.24, 15.5, 95, .05); for (let x = 8.24; x < 15.5; x += .5) { tone('sine', 140, x, .2, .12, { fEnd: 50 }); noise(x + .25, .04, .04, 6000, 'highpass'); }
  for (let x = 10.56; x < 15.5; x += .7) { tone('square', 960, x, .35, .035, { lp: 3000 }); tone('square', 770, x + .35, .35, .035, { lp: 3000 }); }
  for (let x = 18.6; x < 21.6; x += .15) noise(x, .2, .04, 300 + (x - 18.6) * 200, 'bandpass'); zap(21.4);
  [22.6, 23.0].forEach(s => tone('sine', 520, s, .35, .05, { fEnd: 180 })); for (let k = 0; k < 5; k++) tone('square', 300 + k * 120, 24.5 + k * .12, .1, .04); riser(24.5, 1.0); tone('sine', 300, 25.7, .8, .05, { fEnd: 120 });
  kaching(27.75); harp(72, 27.9); harp(76, 28.05); harp(79, 28.2); harp(84, 28.35); harp(88, 28.5); crowdS(27.8, 30.8, .05);
  steps(31.4, 32.8, .25, .5);
  kaching(37.25); harp(72, 37.35); harp(76, 37.5); harp(79, 37.65); harp(84, 37.8); boom(38.7, false);
}
