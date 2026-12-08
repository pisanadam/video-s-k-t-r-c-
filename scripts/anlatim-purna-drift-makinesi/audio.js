  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = 0; x < 42; x += 1.3) noise(x, 1.2, .012, 500, 'lowpass');
  steps(.2, 2.8, .3, .5);
  motor(3.3, 8.0, 45, .025); for (let x = 8.0; x < 10.3; x += .08) tone('sawtooth', 50 + (x - 8) * 70, x, .1, .04, { lp: 900 });
  motor(10.3, 25.0, 85, .03); for (let x = 9.6; x < 24.5; x += .3) noise(x, .35, .05, 2600 + hash(x) * 600, 'bandpass');
  for (let x = 14.2; x < 16.9; x += .45) tone('sine', 500, x, .4, .03, { fEnd: 300, vib: 8 }); riser(16.2, 1.0);
  for (let x = 19.6; x < 30.4; x += .3) noise(x, .5, .06 * Math.min(1, (x - 19.6) / 3), 500 + hash(x) * 400, 'bandpass');
  boom(22.2, true); boom(30.3, true); thud(30.3);
  for (let x = 30.4; x < 34.4; x += .8) { tone('square', 950, x, .4, .035, { lp: 3000 }); tone('square', 700, x + .4, .4, .035, { lp: 3000 }); }
  steps(31.5, 32.6, .3, .5);
  kaching(37.42); harp(72, 37.5); harp(76, 37.65); harp(79, 37.8); harp(84, 37.95); boom(39.6, false);
}
