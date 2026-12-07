  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  crowdS(0, 11.8, .05); whis(.3, .4); for (let x = .5; x < 3.5; x += .9) kik(x);
  tone('sine', 1000, 2.45, .25, .08); tone('sine', 1000, 2.85, .25, .08); tone('sine', 1000, 3.25, .25, .08);
  for (let x = 4.1; x < 6.4; x += .9) tone('sine', 220, x, .5, .02, { fEnd: 180 }); hiss(5.6, .8);
  tone('square', 880, 6.7, .12, .06); tone('square', 880, 6.9, .12, .06); riser(7.0, 1.0); boom(7.98, false);
  for (let x = 8.0; x < 11.6; x += .45) { tone('sine', 1320, x, .2, .05); tone('sine', 1760, x + .2, .2, .04); }
  choir([62, 66, 69, 74], 9.2, 2.2, .04); harp(74, 9.3); harp(78, 9.5); harp(81, 9.7); harp(86, 9.9);
  whis(11.85, .3); whis(12.1, .3); steps(11.9, 14.6, .12, .15); roarS(12.0, 2.5);
  steps(14.9, 16.6, .14, .14); squeak(14.95, .5);
  whis(17.0, 1.2); steps(17.0, 18.2, .13, .12);
  for (let i = 0; i < 12; i++) { const s = 18.4 + i * .06; tone('sine', 300, s, .25, .05, { fEnd: 900 }); thud(s + .8); } roarS(18.4, 3.5);
  for (let x = 20.2; x < 22.6; x += .3) noise(x, .4, .08, 1800 + hash(x) * 800, 'bandpass'); ohh(21.0);
  for (let x = 22.8; x < 27.3; x += .6) tone('sine', 110, x, .3, .03); steps(23.0, 25.0, .35, .1);
  tone('sawtooth', 60, 26.0, 1.4, .04, { fEnd: 100, lp: 300 }); riser(26.3, 1.6);
  fartH(27.94, 1.3, 48, 1.3); boom(27.99, true); kik(28.0); for (let x = 28.0; x < 29.3; x += .1) noise(x, .15, .06, 1500 + (x - 28) * 900, 'bandpass'); tone('sine', 400, 28.0, 1.3, .05, { fEnd: 1600 });
  noise(29.3, .35, .45, 1200, 'bandpass'); kaching(29.4);
  whis(32.1, .5); whis(32.6, .5); whis(33.1, 1.0); harp(72, 33.2); harp(76, 33.4); harp(79, 33.6); harp(84, 33.8); kaching(33.3);
  for (let x = 35.3; x < 39.3; x += .55) tone('sine', 4200 + hash(x) * 300, x, .08, .03); for (let x = 35.4; x < 39.3; x += 1.1) tone('sine', 4400, x + .2, .08, .025);
  choir([62, 66, 69, 74], 36.9, 2.4, .03);
  steps(39.5, 41.2, .12, .14); phonk(39.5, 44.2, { bpm: 140, root: 41, mel: MEL1 });
  harp(72, 41.6); harp(76, 41.8); harp(79, 42.0); harp(84, 42.2); kaching(41.6); hiss(43.0, 1.0);
}
