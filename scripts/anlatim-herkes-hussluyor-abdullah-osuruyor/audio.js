  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .25; x < 6.4; x += .5) { noise(x, .18, .08, 3500, 'highpass'); tone('sine', 120, x, .2, .12, { fEnd: 50 }); }
  harp(84, 4.55, .06); tone('sine', 200, 6.42, 1.5, .03, { fEnd: 500 });
  fartH(8.03, 1.0, 70, .32);
  for (let x = 10.3; x < 13.6; x += .55) for (let k = 0; k < 3; k++) tone('sine', 4200, x + k * .05, .03, .025);
  for (let x = 13.76; x < 21.2; x += .5) { tone('sine', 150, x, .3, .25, { fEnd: 45 }); fartH(x + .02, .12, 90, .1); if (x > 16) noise(x + .25, .05, .08, 7000, 'highpass'); }
  kaching(23.42); harp(72, 23.52); harp(76, 23.67); harp(79, 23.82); harp(84, 23.97); boom(24.9, false);
}
