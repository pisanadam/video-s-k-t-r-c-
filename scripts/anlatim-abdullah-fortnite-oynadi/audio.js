  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .3; x < 2.5; x += .3) tone('triangle', [523, 659, 784, 1046][Math.round(x * 10 / 3) % 4], x, .2, .03);
  riser(1.6, 1.0); boom(2.6, true);
  for (let x = 2.7; x < 5.0; x += .05) tone('square', 90 + 10 * Math.sin(x * 40), x, .05, .02);
  boom(5.0, true); for (let k = 0; k < 8; k++) noise(5.0 + k * .05, .08, .06, 1500, 'bandpass');
  tone('sine', 300, 6.3, .2, .05, { fEnd: 600 }); harp(72, 6.8); harp(76, 6.95); harp(79, 7.1); harp(84, 7.25); harp(88, 7.6); harp(91, 7.75);
  steps(9.9, 11.4, .18, .4);
  for (let k = 0; k < 4; k++) thud(12.4 + k * .2); tone('sine', 900, 14.6, .5, .06, { fEnd: 200 }); boom(14.7, false);
  riser(16.4, 1.6);
  for (let x = 20.0; x < 23.0; x += .4) noise(x, .4, .04, 600, 'lowpass'); for (let x = 23.0; x < 24.6; x += .1) tone('sine', 900 - (x - 23) * 400, x, .1, .03);
  for (let x = 24.7; x < 25.8; x += .25) { kik(x); tone('square', [440, 554, 659, 554][Math.round(x * 4) % 4], x, .12, .03); }
  for (let k = 0; k < 5; k++) thud(25.8 + k * .12);
  for (let x = 26.8; x < 28.0; x += .2) noise(x, .3, .05, 1200, 'bandpass');
  tone('sine', 400, 28.6, .6, .05, { fEnd: 900 });
  harp(72, 29.95); harp(76, 30.1); harp(79, 30.25); harp(84, 30.4); for (let x = 30.5; x < 32.8; x += .25) kaching(x);
  boom(33.1, false); tone('sine', 220, 34.4, .6, .08, { fEnd: 140 }); tone('sine', 180, 34.9, .7, .08, { fEnd: 110 });
  boom(37.4, true); steps(38.0, 39.5, .25, .5);
  kaching(43.4); boom(44.9, false);
}
