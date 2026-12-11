  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  // 1 asansör
  [64, 67, 71, 72, 71, 67, 64, 67, 69, 72, 76, 74].forEach((m, i) => harp(m, .3 + i * .6, .035));
  tone('sawtooth', 300, 11.62, .6, .05, { fEnd: 90, lp: 1500 }); boom(11.62, false); thud(11.7);
  tone('square', 400, 15.46, .1, .05, { lp: 2000 }); noise(15.46, .3, .1, 900, 'bandpass'); thud(16.75); boom(16.75, false);
  // 2 balon
  for (let x = 18.7; x < 31; x += .5) noise(x, .7, .025, 400, 'lowpass');
  tone('sine', 220, 21.2, .25, .2, { fEnd: 70 }); tone('sine', 1300, 22.62, 1.7, .05, { fEnd: 260 });
  thud(24.32); noise(24.32, .3, .25, 900, 'bandpass'); tone('sawtooth', 190, 24.6, 1.0, .08, { fEnd: 140, lp: 700, vib: 6 });
  for (let x = 27.56; x < 28.3; x += .05) noise(x, .06, .05, 2500 + (x - 27.56) * 2000, 'bandpass'); pop(28.66);
  // 3 buzdolabı
  for (let x = 31.0; x < 44.3; x += .5) tone('sine', 62, x, .55, .03);
  fartH(34.2, .4, 110, .25); for (let x = 36.32; x < 36.9; x += .05) noise(x, .04, .12, 4500 + hash(x) * 3000, 'highpass');
  thud(41.2); noise(41.2, .5, .1, 700, 'bandpass'); for (let x = 42.06; x < 43.4; x += .1) noise(x, .14, .06, 1600, 'bandpass');
  for (let x = 42.6; x < 43.6; x += .25) tone('sine', 1400, x, .06, .05, { fEnd: 700 });
  // 4 denizaltı
  for (let x = 46.6; x < 47.5; x += .13) tone('sine', 300 + hash(x) * 300, x, .1, .08, { fEnd: 900 + hash(x) * 500 });
  for (let x = 47.5; x < 48.8; x += .15) noise(x, .25, .1, 300, 'lowpass'); noise(48.8, .9, .35, 1500, 'bandpass'); boom(48.8, true); noise(50.0, .8, .3, 1200, 'bandpass'); thud(50.0);
  for (let x = 52.14; x < 53.9; x += .22) noise(x, .14, .08, 1800, 'bandpass');
  // 5 hayvanat bahçesi
  [54.8, 55.6, 56.3, 57.2].forEach(x => { tone('sine', 2600, x, .08, .03, { fEnd: 3400 }); tone('sine', 2900, x + .12, .08, .03, { fEnd: 2400 }); });
  riser(58.2, 1.1); boom(59.3, true); noise(59.3, .4, .3, 2000, 'bandpass');
  tone('sawtooth', 480, 59.7, .9, .07, { fEnd: 950, lp: 2500, vib: 12 }); boom(61.4, true); thud(61.4);
  boom(64.34, false); for (let k = 0; k < 6; k++) tone('square', 1200, 64.34 + k * .1, .08, .06, { lp: 4000 });
  for (let x = 64.7; x < 68; x += .6) { const v = x < 65.26 ? .04 : .022; tone('square', 960, x, .3, v, { lp: 3000 }); tone('square', 720, x + .3, .3, v, { lp: 3000 }); }
  boom(65.26, true); thud(65.26); for (let x = 65.26; x < 66.4; x += .06) tone('square', 1800 + hash(x) * 2000, x, .05, .03, { lp: 6000 });
  steps(66.1, 67.4, .16, .5);
  [14.54, 26.64, 40.44, 51.32].forEach(x => { for (let k = 0; k < 3; k++) tone('square', 1200, x + k * .12, .08, .05, { lp: 4000 }); });
  kaching(73.7); harp(72, 73.8); harp(76, 73.95); harp(79, 74.1); harp(84, 74.25); boom(76.0, false);
}
