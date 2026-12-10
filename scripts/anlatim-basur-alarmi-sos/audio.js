  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  const KO = [0, 3.2, 6.7, 9.5, 11.36, 13.9, 16.88, 18.4, 20.66, 23.94, 24.5, 27.3, 29.4, 32.1, 34.96, 37.84, 39.8], KN = [13.4, 16.6, 19.4, 22.2, 24.22, 26.76, 29.8, 31.6, 33.4, 36.1, 36.6, 39.34, 41.4, 45.28, 46.8, 49.6, 51.6];
  const M = x => { for (let i = 0; i < KO.length - 1; i++) if (x <= KO[i + 1]) return KN[i] + (x - KO[i]) * (KN[i + 1] - KN[i]) / (KO[i + 1] - KO[i]); return x + 11.8; };
  for (let x = .2; x < 6.7; x += .12 + hash(x) * .2) noise(x, .06, .02, 3500, 'highpass');
  for (let x = .5; x < 6.7; x += 1) tone('square', 2200, x, .03, .015, { lp: 5000 });
  for (let x = 3.3; x < 16.8; x += .7) tone('sine', 300 + (x - 3.3) * 25, M(x), .5, .025, { fEnd: 340 + (x - 3.3) * 25, vib: 10 });
  for (let x = 26.76; x < 29.7; x += .08) tone('square', 120 + hash(x) * 40, x, .05, .025, { lp: 800 });
  boom(29.8, true); noise(29.8, .4, .3, 2000, 'bandpass'); thud(M(17.33));
  tone('sine', 900, M(20.7), .15, .04, { fEnd: 1300 }); for (let k = 0; k < 3; k++) tone('square', 1200, 36.1 + k * .12, .08, .05, { lp: 4000 });
  for (let x = 36.6; x < 39.34; x += .6) { const v = .02 + .05 * (x - 36.6) / 2.74; tone('square', 960, x, .3, v, { lp: 3000 }); tone('square', 720, x + .3, .3, v, { lp: 3000 }); }
  boom(39.34, true); thud(39.34); for (let x = 39.34; x < 40.64; x += .07) noise(x, .1, .12 * (1 - (x - 39.34) / 1.3), 600 + hash(x) * 1500, 'bandpass');
  for (let x = 39.44; x < 43.6; x += .6) { tone('square', 960, x, .3, .025, { lp: 3000 }); tone('square', 720, x + .3, .3, .025, { lp: 3000 }); }
  steps(39.74, 43.6, .18, .6); [42.6, 42.75, 43.3, 43.45].forEach(x => { thud(x); noise(x, .25, .15, 1200, 'bandpass'); });
  kaching(49.6); harp(72, 49.7); harp(76, 49.85); harp(79, 50.0); harp(84, 50.15); boom(51.6, false);
}
