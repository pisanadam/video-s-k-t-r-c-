  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  for (let x = .2; x < 6; x += 1.3) tone('sine', 2400 + hash(x) * 300, x, .08, .015); steps(.4, 2.8, .45, .05);
  tone('square', 900, 4.0, .05, .04); noise(4.0, .3, .06, 3000, 'highpass');
  boom(6.0, false); for (let x = 6.0; x < 9.2; x += .25) { tone('sine', 660 + (x * 7 % 3) * 110, x, .2, .03 + (x > 7.2 ? .05 : 0)); } for (let x = 7.3; x < 9.2; x += .5) boom(x, false);
  for (let i = 0; i < 5; i++) tone('sine', 1500, 9.4 + i * .18, .08, .04); ohh(9.6);
  steps(10.75, 11.9, .13, .15); tone('sawtooth', 70, 11.95, .3, .05, { lp: 400 });
  for (let x = 12.6; x < 23; x += .33) { tone('square', 1100, x, .03, .03); noise(x, .05, .04, 4000, 'highpass'); }
  for (let x = 14.7; x < 23; x += .5) tone('sine', 520 + hash(x) * 300, x, .15, .02);
  tone('sine', 880, 17.6, .2, .05); tone('sine', 660, 17.8, .3, .05);
  steps(23.05, 24.0, .13, .16); tone('sawtooth', 70, 24.2, .5, .08, { fEnd: 50, lp: 400 }); boom(24.25, false);
  tone('sine', 400, 27.3, .5, .04, { fEnd: 300 }); for (let i = 0; i < 4; i++) tone('sine', 3000, 28.5 + i * .25, .05, .03);
  tone('sawtooth', 55, 29.72, 2.6, .05, { fEnd: 90, lp: 300 }); riser(31.0, 1.4);
  fartH(32.4, 1.3, 46, 1.3); boom(32.45, true);
  tone('sine', 300, 33.9, .6, .06, { fEnd: 900 }); thud(34.55); tone('square', 1000, 34.6, .06, .07); for (let x = 34.6; x < 35.5; x += .08) noise(x, .05, .12 * hash(x * 7), 5000, 'highpass');
  tone('sine', 600, 36.8, .7, .12, { fEnd: 40 }); noise(36.8, .3, .3, 300);
  noise(38.0, 1.2, .06, 600, 'bandpass'); harp(72, 38.3); harp(76, 38.5); harp(79, 38.7);
  tone('sine', 1046, 40.8, .15, .06); tone('sine', 1318, 40.95, .2, .06); harp(84, 41.0);
  tone('sine', 1046, 42.5, .15, .06); tone('sine', 1318, 42.65, .2, .06); for (let x = 42.6; x < 43.8; x += .1) tone('sine', 90, x, .1, .03);
  tone('sine', 1046, 44.1, .15, .06); tone('sine', 1568, 44.25, .25, .06); tone('sine', 2093, 44.5, .3, .05);
  choir([62, 66, 69, 74], 45.1, 2.0, .045); phonk(45.1, 49.7, { bpm: 140, root: 41, mel: MEL1 }); kaching(47.1);
}
