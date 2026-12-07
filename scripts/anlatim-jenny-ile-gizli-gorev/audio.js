  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const spyB = (a, b, v) => { const N = [55, 58.27, 61.74, 58.27, 55, 51.91, 55, 0]; for (let x = a, i = 0; x < b; x += .25, i++) { const n = N[i % 8]; if (n) tone('sawtooth', n * 2, x, .2, v, { lp: 500 }); if (i % 4 === 0) noise(x, .05, v * .5, 7000, 'highpass'); } };
  const sneak = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 196, x, .12, v); tone('sine', 185, x + .25, .12, v * .8); } };
  const zap = (s, v = .04) => tone('sawtooth', 1800, s, .15, v, { fEnd: 600, lp: 4000 });
  for (let x = .2; x < 1.8; x += .6) tone('sine', 110, x, .5, .03);
  for (let x = 1.9; x < 2.5; x += .1) tone('square', 120, x, .06, .05, { lp: 400 }); tone('sine', 880, 3.9, .15, .05); tone('sine', 1320, 4.05, .2, .05);
  for (let x = 5.9; x < 8.6; x += .12) tone('square', 1500 + hash(x) * 400, x, .03, .02, { lp: 5000 });
  boom(9.95, false); spyB(9.95, 12.85, .05); tone('sine', 660, 11.2, .2, .04); tone('sine', 990, 11.35, .4, .04);
  sneak(12.9, 20.5, .03); steps(12.9, 14.4, .3, .04); for (let x = 14.5; x < 24; x += 1.6) { tone('sawtooth', 70, x, .5, .02, { lp: 300 }); }
  for (let x = 16; x < 17.8; x += .43) tone('sine', 1200, x, .03, .02);
  for (let x = 18.0; x < 24.3; x += .5) zap(x + hash(x) * .2, .02);
  spyB(20.5, 24.3, .045); noise(20.6, .8, .05, 600, 'bandpass'); tone('sine', 400, 22.0, .6, .03, { fEnd: 250 }); noise(23.22, .7, .06, 1500, 'bandpass');
  tone('sawtooth', 55, 25.0, 1.4, .05, { fEnd: 90, lp: 300 }); riser(25.5, .9); fartH(26.4, 1.4, 46, 1.25); boom(26.45, true);
  tone('sine', 300, 28.5, .4, .05, { fEnd: 900 }); zap(28.6, .05);
  for (let x = 30.0; x < 36.0; x += .5) { tone('square', 880, x, .25, .05, { lp: 3000 }); tone('square', 660, x + .25, .25, .05, { lp: 3000 }); }
  tone('sawtooth', 220, 31.3, .4, .06, { fEnd: 330, lp: 1500 }); noise(33.0, .6, .05, 800, 'bandpass'); tone('sine', 500, 34.0, .8, .06, { fEnd: 80 }); thud(34.4);
  for (let x = 35.3; x < 36.0; x += .08) tone('square', 2400, x, .02, .03, { lp: 6000 }); tone('square', 600, 36.0, .08, .08); thud(36.1);
  for (let x = 37.3; x < 38.9; x += .05) tone('square', 1500 + hash(x) * 1500, x, .03, .03, { lp: 6000 }); crowdS(37.3, 38.8, .04);
  boom(39.95, false); harp(72, 40.0); harp(76, 40.2); harp(79, 40.4); kaching(41.6); spyB(41.6, 43.3, .05);
  phonk(43.3, 47.0, { bpm: 140, root: 41, mel: MEL1 }); kaching(43.4);
}
