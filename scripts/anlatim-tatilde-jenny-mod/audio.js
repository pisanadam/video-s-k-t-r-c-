  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const wave = (a, b, v) => { for (let x = a; x < b; x += 2.2) { noise(x, 2.4, v, 500 + hash(x) * 300, 'lowpass'); noise(x + 1.1, 1.2, v * .5, 1800, 'bandpass'); } };
  const gullC = (s, v = .07) => { for (let i = 0; i < 3; i++) tone('sawtooth', 1500 - i * 80, s + i * .16, .13, v, { fEnd: 900, lp: 3500 }); };
  const blub = (s, n, v) => { for (let i = 0; i < n; i++) { const x = s + hash(s * 7 + i) * 1.4; tone('sine', 300 + hash(i * 3 + s) * 500, x, .08, v, { fEnd: 900 + hash(i) * 700 }); } };
  const splash = (s, v) => { noise(s, .7, v, 2500, 'highpass'); noise(s, .4, v * .8, 600); tone('sine', 120, s, .3, v * .6, { fEnd: 50 }); };
  wave(0, 52, .05); for (let x = .4; x < 23; x += 4.3) gullC(x + hash(x) * 1.5, .025);
  for (let x = .3; x < 2; x += .5) tone('sine', 880 + (x * 7 % 3) * 110, x, .3, .03);
  steps(1.9, 4.2, .38, .06); steps(4.25, 5.6, .14, .08); splash(5.0, .2); splash(5.3, .15); squeak(6.6);
  tone('square', 900, 8.8, .05, .04); boom(9.62, false); for (let x = 9.62; x < 23; x += .25) tone('sine', 660 + (x * 7 % 3) * 110, x, .2, .025);
  ohh(11.0); tone('sawtooth', 220, 12.4, .4, .03, { lp: 1200 });
  pop(16.2, true); harp(72, 19.0); harp(76, 19.3); harp(79, 19.6); pop(21.0, true); kaching(21.8);
  for (const [s, f] of [[23.42, 523], [24.84, 659], [26.26, 784]]) { tone('sine', f, s, .5, .07); tone('sine', f * 1.5, s + .12, .5, .05); riser(s - .6, .6); }
  for (let x = 23.4; x < 28; x += .12) tone('square', 1200 + hash(x) * 300, x, .02, .012);
  gullC(28.3, .09); tone('sine', 400, 28.4, 1.4, .05, { fEnd: 1400 }); whis(29.84 - .1, .2); pop(29.84, true); gullC(29.84 + .3, .1);
  tone('sawtooth', 70, 30.9, .4, .1, { fEnd: 50, lp: 400 }); steps(30.9, 32.3, .12, .14); splash(32.5, .45);
  tone('sawtooth', 55, 33.5, 1.4, .05, { fEnd: 90, lp: 300 }); riser(33.9, 1.0);
  fartH(34.88, 1.4, 44, 1.2); blub(34.9, 26, .06); boom(34.95, true);
  for (let x = 36.94; x < 40.6; x += .3) blub(x, 6, .035); noise(36.94, 3.6, .07, 900, 'bandpass'); tone('sine', 523, 37.0, .3, .05); tone('sine', 784, 37.15, .4, .05);
  crowdS(39.2, 41.0, .12); steps(39.2, 40.8, .09, .12); for (let x = 39.3; x < 40.5; x += .35) splash(x, .1);
  gullC(40.9, .12); gullC(41.4, .12); for (let x = 40.9; x < 42.4; x += .1) noise(x, .06, .05, 3000, 'highpass');
  tone('sine', 1200, 42.44, 1.9, .05, { fEnd: 300 }); thud(44.42); harp(84, 44.42 + .05); choir([62, 66, 69, 74], 44.42 + .1, 1.6, .045);
  phonk(45.0, 52.0, { bpm: 120, root: 43, mel: MEL1 }); kaching(48.4);
}
