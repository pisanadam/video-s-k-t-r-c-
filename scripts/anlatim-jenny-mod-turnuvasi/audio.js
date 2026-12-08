  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const crowdW = (a, b, v) => { for (let x = a; x < b; x += .15) noise(x, .5, v * (.6 + hash(x) * .6), 900 + hash(x * 3) * 900, 'bandpass'); };
  const beep = (s, f = 1200) => tone('square', f, s, .1, .05, { lp: 5000 });
  const edm = (a, b, v) => { const N = [220, 262, 330, 262, 220, 196, 247, 196]; for (let x = a, i = 0; x < b; x += .25, i++) { if (i % 2 === 0) tone('sine', 120, x, .2, v * 2, { fEnd: 45 }); tone('sawtooth', N[Math.floor(i / 2) % 8], x, .2, v * .7, { lp: 1800 }); if (i % 2) noise(x, .04, v * .7, 7000, 'highpass'); } };
  crowdW(.0, 4.5, .025); edm(.2, 8.3, .03); harp(72, 4.82 + .1); harp(76, 4.82 + .3); harp(79, 4.82 + .5); kaching(4.82 + .2);
  boom(8.44, false); [11.2, 11.7, 12.2].forEach(s => tone('sine', 880, s, .15, .08)); tone('sine', 1760, 12.7, .4, .08);
  for (let x = 10.0; x < 13.6; x += .07) tone('square', 1300 + hash(x) * 600, x, .025, .02, { lp: 6000 }); tone('sine', 660, 13.6, .3, .06); tone('sine', 990, 13.6 + .1, .3, .05);
  tone('sawtooth', 300, 15.45 - .1, .2, .06, { fEnd: 1800, lp: 5000 }); boom(15.45, true); kaching(15.45 + .05);
  crowdW(15.45 + .2, 18.6, .06); edm(17.02, 18.94, .03);
  tone('sawtooth', 55, 18.94, 3.0, .07, { lp: 300 }); noise(18.94, 2.5, .06, 400, 'bandpass'); for (let x = 18.94; x < 21.9; x += .45) { tone('square', 90, x, .1, .06, { lp: 600 }); noise(x, .08, .1, 300); }
  beep(22.6, 1400); beep(22.6 + .3, 1000); for (let x = 22.8; x < 24.7; x += .06) tone('square', 1800 + hash(x) * 900, x, .02, .02, { lp: 7000 }); tone('sawtooth', 200, 24.7, .6, .07, { fEnd: 90, lp: 900 }); crowdW(24.7, 24.7 + 1.3, .04);
  for (let x = 26.62; x < 33.7; x += .5) tone('sine', [55, 52, 49, 46][Math.floor((x - 26.62) / .5) % 4] * 2, x, .45, .06, { lp: 500 });
  riser(36.2, 1.3); fartH(37.55, 1.4, 46, 1.25); boom(37.55 + .02, true); crowdW(37.55 + .3, 39.76, .05);
  for (let x = 39.76; x < 41.58 + 1.2; x += .09) noise(x, .05, .1 * hash(x * 7), 4500, 'highpass'); tone('sawtooth', 120, 39.76, 1.6, .05, { vib: 25, lp: 900 }); tone('sine', 900, 41.58 + .2, .9, .07, { fEnd: 60 }); thud(41.58 + .55); thud(41.58 + .7);
  tone('sine', 1500, 43.6, .3, .05); boom(44.52, false); kaching(44.52 + .1); crowdW(44.52, 58, .05); choir([60, 64, 67], 46.84, 1.5);
  edm(44.52, 52.1, .025); kaching(46.84 + .1); phonk(52.1, 58.0, { bpm: 140, root: 41, mel: MEL1 });
}
