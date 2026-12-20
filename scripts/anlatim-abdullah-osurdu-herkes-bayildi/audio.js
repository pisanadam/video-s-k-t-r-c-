  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .2; x < 6.8; x += 1.0) tone('square', 1800, x, .03, .03, { lp: 4000 });
  for (let x = 4.2; x < 6.0; x += .12) tone('sawtooth', 70 + hash(x) * 30, x, .14, .07 * (1 + (x - 4.2)), { lp: 300 });
  const flp2 = s => { tone('sine', 520, s, .35, .06, { fEnd: 180 }); thud(s + .35); };
  flp2(11.04); flp2(12.96); for (let k = 0; k < 6; k++) thud(14.6 + k * .26); for (let k = 0; k < 8; k++) tone('square', 900 + hash(k) * 600, 14.6 + k * .18, .06, .03);
  steps(17.5, 18.9, .2, .4); flp2(19.6); tone('sine', 300, 20.9, .5, .04, { fEnd: 220 }); flp2(22.22);
  tone('sine', 220, 23.5, 1.5, .03, { vib: 4 }); harp(67, 26.4); harp(71, 26.55);
  kaching(31.95); harp(72, 32.05); harp(76, 32.2); harp(79, 32.35); harp(84, 32.5); boom(33.4, false);
}
