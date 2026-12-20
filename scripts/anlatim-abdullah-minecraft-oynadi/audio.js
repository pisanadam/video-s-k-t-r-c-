  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .5; x < 2.8; x += .6) tone('triangle', [392, 440, 523, 440][Math.round(x * 10) % 4], x, .5, .03);
  for (let k = 0; k < 40; k++) { const x = 2.9 + k * 2.6 / 40; noise(x, .03, .06, 1200 + hash(k) * 800, 'bandpass'); }
  for (let x = 6.1; x < 7.4; x += .5) tone('sine', 880, x, .08, .03);
  for (let x = 7.5; x < 8.6; x += .12) tone('sawtooth', 70 + hash(x) * 30, x, .14, .08, { lp: 300 });
  for (let x = 11.5; x < 13.6; x += .15) noise(x, .2, .04, 300 + (x - 11.5) * 250, 'bandpass'); zap(13.5);
  boom(13.74, true); for (let k = 0; k < 14; k++) noise(13.8 + k * .08, .05, .08, 900 + hash(k) * 900, 'bandpass');
  [15.7, 15.9].forEach(s => tone('sawtooth', 160, s, .5, .05, { fEnd: 110, lp: 800 })); riser(15.7, 1.0); tone('sine', 300, 17.0, .8, .05, { fEnd: 120 });
  for (let k = 0; k < 40; k++) { const x = 19.1 + k * 3.2 / 40; tone('sine', 400 + k * 18, x, .05, .025); }
  kaching(22.85); harp(72, 23.0); harp(76, 23.15); harp(79, 23.3); harp(84, 23.45); noise(23.6, .8, .1, 600, 'bandpass');
  steps(24.4, 25.8, .25, .5);
  kaching(30.55); harp(72, 30.65); harp(76, 30.8); harp(79, 30.95); harp(84, 31.1); boom(32.0, false);
}
