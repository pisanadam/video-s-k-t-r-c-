  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = 0; x < 3.4; x += .9 + hash(x) * .6) { tone('sine', 2400 + hash(x) * 800, x, .08, .02, { fEnd: 3200 }); }
  for (let k = 0; k < 4; k++) { noise(.5 + k * .45, .05, .15, 2500, 'bandpass'); tone('square', 900, .5 + k * .45, .03, .03, { lp: 3000 }); }
  [6.44, 7.31, 8.18].forEach((x, i) => tone('square', 660 + i * 110, x, .25, .05, { lp: 4000 }));
  tone('sine', 120, 9.0, .2, .3, { fEnd: 60 }); noise(9.0, .15, .12, 600, 'bandpass');
  [0, .45, .9].forEach((d, i) => tone('sawtooth', 300 - i * 30, 10.5 + d, .4, .05, { fEnd: 280 - i * 30, lp: 1500 })); tone('sawtooth', 210, 11.85, 1.0, .05, { fEnd: 160, lp: 1500, vib: 6 });
  for (let x = 12.9; x < 15.1; x += .25) tone('sine', 700 + hash(x) * 500, x, .08, .025);
  for (let x = 15.4; x < 16.4; x += .1) tone('sawtooth', 50 + (x - 15.4) * 40, x, .14, .06, { lp: 450 }); riser(15.5, .9);
  boom(16.4, true); roarS(16.4, 5.4);
  for (let x = 21.9; x < 24.3; x += .6) tone('sine', 220 + hash(x) * 60, x, .8, .02, { vib: 4 });
  for (let x = 24.3; x < 25.6; x += .12) noise(x, .2, .05, 700, 'bandpass'); thud(25.6);
  thud(27.3); steps(26.4, 28.4, .5, .3);
  for (let x = 28.7; x < 30.6; x += .05) tone('sine', 800 + Math.sin(x * 12) * 200, x, .06, .025);
  zap(29.5); steps(30.4, 31.2, .3, .4);
  kaching(36.86); harp(72, 36.86 + .1); harp(76, 36.86 + .25); harp(79, 36.86 + .4); harp(84, 36.86 + .55); boom(38.9, false);
}
