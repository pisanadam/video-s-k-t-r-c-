  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .2; x < 6.9; x += .12 + hash(x) * .2) noise(x, .06, .02, 3500, 'highpass');
  for (let x = 3.4; x < 6.9; x += .5) { tone('square', 2200, x, .02, .03, { lp: 5000 }); }
  crowdS(9.2, 10.4, .05);
  for (let x = 16.9; x < 20.3; x += .5) { tone('square', 950, x, .22, .03, { lp: 3000 }); tone('square', 700, x + .25, .22, .03, { lp: 3000 }); }
  riser(19.2, 1.0);
  for (let x = 23.1; x < 25.5; x += .5) tone('square', 2200, x, .02, .02, { lp: 5000 });
  thud(26.35); tone('sine', 1800, 26.4, 1.2, .03, { fEnd: 600 });
  tone('sawtooth', 160, 27.3, .5, .04, { fEnd: 240, lp: 900 }); steps(27.6, 28.9, .3, .5);
  kaching(35.04); harp(72, 35.14); harp(76, 35.29); harp(79, 35.44); harp(84, 35.59); boom(36.9, false);
}
