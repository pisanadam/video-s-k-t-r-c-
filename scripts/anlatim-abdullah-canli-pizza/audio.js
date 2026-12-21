  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .3; x < 2.3; x += .3) noise(x, .1, .1, 700, 'bandpass'); harp(76, 2.4); for (let x = 2.9; x < 4.4; x += .12) noise(x, .1, .05, 500 + hash(x) * 700, 'bandpass'); tone('sine', 330, 3.3, .5, .07, { fEnd: 520 });
  tone('square', 700, 4.55, .08, .05); tone('square', 900, 4.7, .08, .05); boom(5.9, true); roarS(5.95, .8); for (let x = 7.0; x < 8.6; x += .35) thud(x);
  for (let k = 0; k < 5; k++) { tone('sine', 900, 8.7 + k * .2, .28, .08, { fEnd: 400 }); noise(9.02 + k * .2, .08, .2, 1500, 'bandpass'); } tone('sine', 250, 10.05, .55, .12, { fEnd: 700, vib: 20 }); tone('sine', 180, 10.6, .4, .1, { fEnd: 90, vib: 25 }); crowdS(10.6, 12, .05);
  steps(12.0, 13, .17, .6); thud(13.0); riser(14.0, 1.35); tone('sine', 300, 15.5, 1.6, .1, { fEnd: 1500 }); noise(18.0, 1.1, .16, 900, 'bandpass'); noise(19.15, 1.3, .16, 1300, 'bandpass'); tone('sine', 500, 18, 2.5, .05, { fEnd: 1400 });
  for (let k = 0; k < 5; k++) tone('sine', 700 + k * 130, 20.5 + k * .2, .5, .03); tone('sine', 1200, 20.9, .75, .06, { fEnd: 300 }); thud(21.68); noise(21.68, .5, .3, 700, 'bandpass'); boom(21.7, true); tone('sine', 200, 22.1, .5, .07, { fEnd: 120 });
  harp(72, 23.2); harp(76, 23.4); harp(79, 23.6); harp(84, 23.8); harp(88, 24.6); harp(84, 25.2); crowdS(23.6, 25.8, .04); for (let x = 26.6; x < 27.1; x += .1) noise(x, .07, .12, 2500, 'bandpass'); for (let x = 27.4; x < 28.4; x += .25) noise(x, .1, .2, 1100, 'bandpass'); steps(28.5, 29.1, .16, .6);
  kaching(34.14); boom(34.14 + 1.45, false);
}
