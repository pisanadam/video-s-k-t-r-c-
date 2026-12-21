  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .3; x < 3.0; x += .3) tone('square', [330, 392, 440, 392][Math.round(x * 10 / 3) % 4], x, .2, .025);
  boom(3.3, false); riser(5.0, .5); for (let x = 5.6; x < 8.2; x += .6) harp(84 + (x * 3 | 0) % 5, x);
  tone('sine', 200, 9.6, .4, .06, { fEnd: 120 });
  for (let x = 11.75; x < 15.4; x += .48) { noise(x, .08, .12, 3000, 'highpass'); thud(x + .05); tone('square', 180, x + .05, .08, .04, { fEnd: 90 }); }
  for (let x = 14.4; x < 17.9; x += .25) tone('sine', 880, x, .1, .04);
  riser(16.2, 1.8);
  for (let x = 20.9; x < 22.0; x += .15) tone('sine', 600 - (x - 20.9) * 300, x, .12, .04); thud(22.1);
  for (let x = 22.8; x < 27.2; x += .1) tone('sine', 200 + (x - 22.8) * 140, x, .1, .03); riser(25.0, 2.2); boom(27.2, true);
  for (let x = 30.4; x < 35.6; x += .12) tone('sine', 500 + hash(x) * 300, x, .05, .015);
  for (let x = 32.8; x < 35.5; x += .2) noise(x, .05, .06, 1500, 'bandpass');
  for (let k = 0; k < 40; k++) noise(35.9 + k * .05, .04, .1, 2500, 'highpass');
  boom(40.3, true); for (let x = 40.8; x < 43.0; x += .2) kaching(x); harp(72, 41.0); harp(76, 41.15); harp(79, 41.3); harp(84, 41.45);
  steps(44.2, 45.7, .25, .5);
  kaching(49.75); boom(51.2, false);
}
