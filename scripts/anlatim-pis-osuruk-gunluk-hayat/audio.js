  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  [72, 76, 79, 84].forEach((m, i) => harp(m, .1 + i * .12, .06));
  [64, 67, 71, 72, 71, 67, 64, 67].forEach((m, i) => harp(m, 2.2 + i * .35, .035));
  // 1 sınıf
  for (let x = 4.9; x < 17.6; x += 1.0) tone('square', 1300, x, .03, .01, { lp: 3000 }); for (let x = 6.62; x < 8.9; x += .3) noise(x, .08, .04, 3000, 'highpass');
  fartH(10.67, .6, 90, .25); for (let x = 14.18; x < 15.2; x += .16) noise(x, .05, .2, 600, 'bandpass'); for (let x = 15.88; x < 17.4; x += .7) noise(x, .5, .08, 1200, 'bandpass');
  // 2 asansör
  [60, 64, 67, 72, 67, 64].forEach((m, i) => harp(m, 17.9 + i * .9, .03)); for (let x = 20.82; x < 22.0; x += .1) noise(x, .1, .03, 500, 'bandpass');
  fartH(22.29, .9, 70, .12); tone('sine', 1500, 24.34, .15, .05); tone('sine', 1200, 24.5, .2, .05); for (let x = 24.6; x < 25.3; x += .07) noise(x, .07, .04, 2500, 'highpass'); thud(25.9); thud(26.1);
  // 3 market
  for (let x = 29.4; x < 31.0; x += .4) tone('square', 2400, x, .06, .03, { lp: 5000 }); fartH(31.55, .6, 100, .25); thud(33.92); boom(33.92, false);
  for (let x = 35.12; x < 35.7; x += .06) tone('sine', 900 - (x - 35.12) * 900, x, .06, .04);
  // 4 yemek
  for (let x = 39.4; x < 41.0; x += .25) noise(x, .2, .03, 300, 'lowpass'); for (let x = 41.7; x < 43.0; x += .18) noise(x, .06, .08, 1500, 'bandpass');
  fartH(43.29, .7, 80, .3); tone('sine', 700, 45.7, .8, .05, { fEnd: 200 }); tone('square', 900, 46.5, .4, .04, { fEnd: 1600, lp: 3000 }); for (let x = 46.5; x < 47.8; x += .1) noise(x, .04, .06, 3000, 'highpass');
  // 5 sinema
  for (let x = 48.7; x < 52.5; x += 1.2) tone('sine', 220, x, 1.1, .025); fartH(52.69, .8, 75, .3); roarS(55.26, 1.8); for (let x = 55.26; x < 57; x += .13) kik(x);
  boom(56.56, true); thud(56.6); steps(57.5, 58.9, .3, .4);
  kaching(61.5); harp(72, 61.6); harp(76, 61.75); harp(79, 61.9); harp(84, 62.05); boom(63.7, false);
}
