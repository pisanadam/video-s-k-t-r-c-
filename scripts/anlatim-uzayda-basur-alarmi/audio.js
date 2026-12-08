  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const bounce = (a, b, v) => { const N = [262, 330, 392, 330, 294, 349, 440, 349]; for (let x = a, i = 0; x < b; x += .25, i++) { tone('triangle', N[i % 8], x, .18, v); if (i % 2 === 0) tone('sine', N[i % 8] / 2, x, .2, v * .8); if (i % 4 === 2) noise(x, .04, v * .6, 6000, 'highpass'); } };
  const chomp = s => { noise(s, .07, .18, 1200, 'bandpass'); tone('sine', 180, s, .06, .1, { fEnd: 90 }); };
  bounce(.2, 6.3, .03); harp(72, 3.52 + .9); harp(76, 3.52 + 1.05); for (let x = 3.6; x < 5.4; x += .3) tone('square', 300, x, .05, .03, { lp: 1200 });
  [6.70, 7.60, 8.50].forEach(s => tone('sine', 880, s, .2, .09)); tone('sawtooth', 50, 7.4, 1.8, .06, { lp: 300 }); noise(7.4, 1.8, .05, 300);
  boom(9.2, true); roarS(9.2, 3.4); for (let x = 9.2; x < 12.5; x += .1) noise(x, .15, .08 * (1 - (x - 9.2) / 3.5), 250, 'lowpass'); noise(11.1, .6, .12, 1500, 'bandpass');
  choir([60, 64, 67, 71], 13.6 - .9, 2.4, .035); for (let x = 13.6; x < 28.72; x += 1.0) { tone('sine', [392, 330, 440, 349][Math.floor(x) % 4], x, .9, .025, { vib: 3 }); }
  harp(79, 15.12 + .3); harp(84, 15.12 + .45); kaching(15.12 + .6);
  tone('sawtooth', 70, 18.2, 1.0, .07, { vib: 10, lp: 400 }); harp(72, 20.58 + .9); harp(67, 20.58 + 1.05); tone('sawtooth', 300, 24.6, .5, .05, { fEnd: 200, lp: 1200 });
  chomp(26.5 + .1); chomp(26.5 + .4); chomp(26.5 + .7); riser(27.4, 1.3); boom(28.72, true); roarS(28.72, 1.6);
  for (let x = 28.72 + .2; x < 33.82; x += .5) { tone('square', 700, x, .25, .04, { lp: 2500 }); tone('square', 950, x + .25, .25, .04, { lp: 2500 }); }
  tone('sine', 1000, 32.86, .2, .12); pop(32.86 + .05, false); for (let x = 32.86 + .3; x < 34.5; x += .25) tone('sine', 1500, x, .06, .05);
  tone('sawtooth', 110, 34.6, 1.2, .08, { lp: 800 }); tone('sawtooth', 104, 35.9, 1.2, .07, { lp: 800 });
  [[38.56, 392], [38.56 + .5, 370], [38.56 + 1.0, 349], [38.56 + 1.5, 330]].forEach(([s, f], i) => tone('sawtooth', f, s, i === 3 ? 1.0 : .45, .06, { lp: 900, vib: i === 3 ? 6 : 0 }));
  for (let x = 40.68; x < 45.0; x += .5) tone('sine', [55, 55, 65.4, 49][Math.floor((x - 40.68) / .5) % 4] * 2, x, .4, .06, { lp: 600 }); harp(67, 40.68 + .1); harp(71, 40.68 + .3);
  noise(45.04 + .1, 1.2, .05, 800, 'bandpass'); riser(46.6, 1.1); fartH(47.75, 1.6, 44, 1.3); boom(47.75 + .02, true);
  riser(49.88 - .6, .7); for (let x = 49.88; x < 52.5; x += .1) noise(x, .2, .07, 2000 + (x - 49.88) * 1500, 'bandpass'); tone('sawtooth', 200, 49.88, 2.6, .05, { fEnd: 1600, lp: 3000 });
  tone('sine', 1200, 52.5, .5, .05, { fEnd: 200 }); boom(53.0, true); thud(53.0 + .1); pop(53.0 + .5, false);
  for (let x = 53.6; x < 56; x += .9) tone('sawtooth', 600, x, .35, .02, { lp: 2000 }); tone('sawtooth', 220, 55.95, .5, .05, { fEnd: 160, lp: 900 });
  phonk(56.9, 61.0, { bpm: 140, root: 41, mel: MEL1 });
}
