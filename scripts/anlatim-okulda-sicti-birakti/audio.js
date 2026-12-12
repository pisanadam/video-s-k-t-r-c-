  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  [72, 76, 79, 84].forEach((m, i) => harp(m, .1 + i * .12, .06)); [64, 67, 71, 72, 71, 67].forEach((m, i) => harp(m, 2.0 + i * .4, .035));
  // 1 tahta
  for (let x = 4.6; x < 17.1; x += 1.0) tone('square', 1300, x, .03, .01, { lp: 3000 }); steps(6.9, 8.6, .3, .35); fartH(11.07, .6, 90, .25);
  tone('sine', 300, 13.06, .3, .12, { fEnd: 80 }); for (let x = 14.98; x < 16.8; x += .25) { noise(x, .2, .08, 1100 + hash(x) * 500, 'bandpass'); thud(x); }
  // 2 beden
  whis(19.62, .7); for (let x = 20.2; x < 22.7; x += .5) thud(x); fartH(22.51, .6, 85, .28); tone('sine', 400, 25.06, 1.2, .06, { fEnd: 900 }); thud(26.3); crowdS(26.3, 28.0, .05);
  // 3 kantin
  for (let x = 30.0; x < 31.8; x += .2) noise(x, .06, .08, 1800, 'bandpass'); fartH(32.01, .6, 95, .25); tone('sine', 280, 34.42, .3, .12, { fEnd: 70 });
  thud(37.5); for (let k = 0; k < 4; k++) tone('square', 2200 + k * 300, 37.55 + k * .08, .05, .05, { lp: 6000 });
  // 4 servis
  motor(39.1, 48.4, 70, .025); boom(41.78, false); thud(41.8); thud(44.0); fartH(44.42, .6, 80, .3); tone('sine', 300, 46.22, .3, .1, { fEnd: 80 });
  for (let x = 48.34; x < 48.9; x += .05) noise(x, .06, .08, 3000, 'highpass'); steps(49.14, 50.3, .15, .5);
  // 5 müdür
  for (let x = 50.8; x < 53.5; x += 1.0) tone('square', 1000, x, .03, .012, { lp: 3000 }); steps(53.4, 55.0, .3, .4); for (let x = 55.18; x < 56.7; x += .3) noise(x, .2, .04, 500, 'bandpass');
  fartH(56.88, .7, 75, .3); tone('sine', 300, 59.3, .3, .12, { fEnd: 70 }); thud(61.6); boom(61.6, false); for (let x = 62.42; x < 64.4; x += .25) tone('sine', 1500 + Math.sin(x * 6) * 300, x, .1, .03);
  kaching(66.66); harp(72, 66.76); harp(76, 66.91); harp(79, 67.06); harp(84, 67.21); boom(68.5, false);
}
