  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  [72, 76, 79, 84].forEach((m, i) => harp(m, .1 + i * .12, .06)); [76, 79, 83, 81, 79, 76].forEach((m, i) => harp(m, 2.8 + i * .5, .05));
  for (let k = 0; k < 2; k++) { noise(6.6 + k * .25, .15, .1, 3000, 'highpass'); tone('sine', 900, 6.65 + k * .25, .2, .03); } pop(8.5);
  [84, 88, 91].forEach((m, i) => harp(m, 10.6 + i * .15, .07));
  tone('sine', 880, 12.92, .5, .08, { fEnd: 110 }); tone('square', 220, 13.0, .3, .03, { lp: 800 }); for (let x = 13.8; x < 16.3; x += .8) tone('sine', 330, x, .6, .03, { fEnd: 300 });
  fartH(16.52, .9, 70, .3); for (let x = 19.0; x < 19.66; x += .1) noise(x, .1, .04, 500, 'lowpass');
  zap(19.66); boom(19.66, false); for (let x = 19.7; x < 21.3; x += .05) tone('square', 1200 + hash(x) * 1400, x, .03, .025, { lp: 5000 }); riser(20.3, 1.1);
  [72, 76, 79, 84, 88].forEach((m, i) => harp(m, 21.5 + i * .08, .07)); steps(22.0, 23.4, .14, .5);
  kaching(26.1); harp(72, 26.2); harp(76, 26.35); harp(79, 26.5); harp(84, 26.65); boom(27.9, false);
}
