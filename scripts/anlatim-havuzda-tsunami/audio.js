  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  crowdS(0, 25.7, .02); for (let x = 0; x < 25; x += 1.3) noise(x, 1.2, .015, 500, 'lowpass');
  tone('sawtooth', 70, 3.0, 1.2, .05, { fEnd: 50, lp: 300 });
  for (let x = 9.2; x < 11.2; x += .22) tone('square', 300 + hash(x) * 60, x, .04, .04, { lp: 1200 });
  tone('sine', 600, 11.9, .9, .04, { fEnd: 200 });
  for (let x = 13.8; x < 16.1; x += .09) tone('square', 90 + hash(x) * 20, x, .05, .03, { lp: 600 });
  for (let x = 16.5; x < 17.6; x += .1) tone('sawtooth', 50 + (x - 16.5) * 50, x, .14, .06, { lp: 450 }); riser(16.6, 1.0); boom(17.6, true); roarS(17.6, 2.6);
  for (let k = 0; k < 3; k++) { noise(20.4 + k * .85, .5, .1, 1200, 'bandpass'); tone('sine', 500, 20.4 + k * .85, .4, .04, { fEnd: 1400 }); }
  tone('sine', 1800, 23.0, 2.6, .04, { fEnd: 300 }); tone('square', 2900, 23.4, .4, .05, { vib: 40, lp: 6000 });
  boom(25.7, true); thud(25.7); for (let x = 25.7; x < 28.6; x += .1) noise(x, .3, .12 * (1 - (x - 25.7) / 3), 700 + hash(x) * 1500, 'bandpass');
  for (let x = 27.0; x < 29.0; x += .2) noise(x, .3, .05, 400, 'lowpass');
  for (let x = 28.0; x < 33.5; x += .32) tone('sine', 900, x, .05, .03, { fEnd: 300 });
  steps(33.9, 34.6, .3, .5);
  kaching(39.9); harp(72, 40.0); harp(76, 40.15); harp(79, 40.3); harp(84, 40.45); boom(41.7, false);
}
