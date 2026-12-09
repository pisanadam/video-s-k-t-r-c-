  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = 0; x < 22.6; x += .8) noise(x, 1.4, .035 * (1 - x / 30), 500 + Math.sin(x) * 200, 'bandpass');
  for (let x = 4.0; x < 6.4; x += .06) noise(x, .025, .05, 3000, 'highpass');
  for (let x = 6.6; x < 9.4; x += .42) { noise(x, .05, .35, 1800, 'bandpass'); tone('square', 1400, x, .03, .04, { lp: 3000 }); }
  for (let x = 10.5; x < 12.9; x += .07) noise(x, .025, .04, 3000, 'highpass');
  riser(14.9, 1.1);
  zap(19.7); tone('sine', 2400, 19.7, .3, .06, { fEnd: 800 });
  tone('sine', 400, 21.2, .5, .05, { fEnd: 900 }); boom(22.6, true); for (let x = 22.6; x < 23.6; x += .1) noise(x, .3, .1, 900, 'bandpass');
  for (let x = 21.3; x < 40; x += .06 + hash(x) * .18) noise(x, .03, .06 * hash(x * 3), 2500, 'highpass');
  steps(24.5, 26.0, .35, .4);
  for (let x = 26.5; x < 28.0; x += .5) tone('sine', 60, x, .3, .25, { fEnd: 35 });
  tone('sawtooth', 300, 27.6, 1.2, .07, { fEnd: 700, lp: 2500, vib: 14 }); tone('sawtooth', 450, 27.6, 1.2, .04, { fEnd: 1000, lp: 2500, vib: 14 });
  kaching(35.72); harp(72, 35.82); harp(76, 35.97); harp(79, 36.12); harp(84, 36.27); boom(37.5, false);
}
