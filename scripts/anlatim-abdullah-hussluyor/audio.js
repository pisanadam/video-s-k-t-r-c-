  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const clank = s => { tone('square', 620, s, .15, .05, { lp: 4000 }); tone('square', 930, s, .12, .04, { lp: 5000 }); };
  const HU = [6.4, 7.2, 8.0, 11.37, 12.27, 13.07, 19.06, 19.96, 20.96, 26.75, 27.75, 28.85, 34.32, 35.12, 36.22, 40.29, 40.99, 41.59, 46.88, 47.58, 48.08, 52.05, 52.65, 53.35];
  HU.forEach(h => { tone('sine', 80, h, .25, .35, { fEnd: 45 }); clank(h + .02); });
  // giriş: gece
  for (let x = .3; x < 3.6; x += .9) tone('sine', 4200, x, .05, .02); steps(.4, 3.6, .19, .12);
  phonk(3.64, 54.5, { bpm: 130, root: 41, mel: MEL1 });
  noise(9.45, 1.2, .2, 900, 'lowpass');
  mumble(14.84, 1.4, 180); ohh(16.6);
  for (let x = 22.4; x < 30.2; x += .3) noise(x, .5, .05, 5000, 'highpass'); steps(24.85, 30.2, .1, .1); noise(28.6, 1.4, .2, 300, 'lowpass');
  squeak(30.6, 3.5); for (let x = 36.4; x < 37.4; x += .15) noise(x, .05, .12, 2500, 'bandpass');
  hiss(38.2, .8);
  for (let x = 43.1; x < 49.4; x += 1.1) noise(x, 1.0, .05, 800, 'lowpass');
  for (let x = 49.6; x < 54.5; x += .5) tone('sine', 4200 + hash(x) * 300, x, .05, .02);
  for (let x = 54.6; x < 57; x += .5 - (x - 54.6) * .14) { tone('sine', 80, x, .2, .3, { fEnd: 45 }); clank(x); }
  riser(55.5, 1.5); fartH(57.05, 1.8, 50, 1.3); boom(57.1, true); ohh(57.8);
  phonk(59.4, 62.6, { bpm: 130, root: 41, mel: MEL2 }); harp(72, 62.7); harp(76, 62.9); harp(79, 63.1); harp(84, 63.3); kaching(62.7);
}
