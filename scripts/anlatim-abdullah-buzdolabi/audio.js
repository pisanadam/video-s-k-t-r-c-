  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .3; x < 2; x += .25) tone('triangle', 500 - x * 60, x, .15, .03); tone('sine', 220, 2.4, .4, .06, { fEnd: 330 }); steps(2.6, 3.6, .2, .4); thud(4.4); harp(76, 4.6); harp(81, 4.75);
  tone('square', 520, 6.0, .12, .03); tone('square', 620, 6.2, .12, .03); for (let k = 0; k < 4; k++) kaching(8.4 + k * .25); for (let x = 9.5; x < 11.4; x += .25) noise(x, .06, .12, 1800, 'bandpass');
  for (let x = 11.7; x < 14.4; x += .5) { kik(x); noise(x + .25, .05, .1, 7000, 'highpass'); tone('sawtooth', [110, 131, 147, 98][Math.round(x * 2) % 4], x + .12, .2, .06, { lp: 900 }); tone('square', [440, 523, 587, 659][Math.round(x * 2) % 4], x + .25, .15, .03); }
  for (let x = 14.7; x < 16.1; x += .3) noise(x, .1, .06, 900, 'bandpass'); tone('sawtooth', 70, 16.3, 1.6, .12, { fEnd: 50, lp: 300 }); riser(17.0, 1.1);
  for (let k = 0; k < 14; k++) tone('sine', 1800 + hash(k) * 1400, 20.95 + k * .05, .12, .04); riser(22.6, 1.2); boom(24.5, true); noise(24.6, .5, .2, 700); for (let x = 25.8; x < 27; x += .08) noise(x, .06, .1, 300, 'lowpass'); boom(27.2, false); steps(27.4, 30.6, .19, .7); thud(30.7); kaching(36.06); boom(36.06 + 1.45, false);
}
