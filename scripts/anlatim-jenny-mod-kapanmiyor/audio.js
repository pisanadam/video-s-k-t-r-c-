  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const click = s => { noise(s, .02, .3, 4000, 'highpass'); };
  const errB = s => { tone('square', 330, s, .12, .05, { lp: 2000 }); tone('square', 220, s + .12, .2, .05, { lp: 2000 }); };
  phonk(.2, 4.9, { bpm: 128, root: 41, mel: MEL2 });
  click(6.9); for (let i = 0; i < 10; i++) { tone('sine', 700 + i * 80, 7.7 + i * .15, .1, .06); click(7.7 + i * .15); }
  keys(11.3, 12.4); click(13.4); click(14.0); click(14.6); errB(14.8);
  steps(16.6, 17.6, .3, .12); noise(18.3, .2, .3, 3000, 'highpass'); tone('sine', 120, 18.3, .5, .1, { fEnd: 40 }); tone('sine', 880, 19.4, .2, .05); tone('sine', 1320, 19.6, .3, .05);
  steps(22.7, 23.3, .2, .12); noise(23.4, .5, .15, 1200, 'bandpass'); noise(23.7, .5, .4, 6000, 'highpass'); for (let i = 0; i < 6; i++) tone('sine', 3000 + hash(i) * 2000, 23.7 + i * .05, .1, .04); thud(24.6);
  for (let x = 25.2; x < 26.6; x += .5) { tone('square', 1046, x, .15, .05, { lp: 4000 }); tone('square', 1318, x + .15, .15, .05, { lp: 4000 }); noise(x, .3, .06, 150, 'lowpass'); }
  tone('sine', 400, 29.9, .1, .1); noise(29.9, .3, .1, 5000, 'highpass'); for (let x = 30.0; x < 31.4; x += .25) tone('triangle', 520 + (Math.floor(x * 4) % 3) * 60, x, .2, .03);
  tone('square', 880, 31.5, .3, .06, { lp: 3000 }); tone('square', 660, 31.8, .3, .06, { lp: 3000 });
  steps(35.0, 36.6, .14, .12); phonk(35.0, 41.8, { bpm: 140, root: 41, mel: MEL1 }); choir([65, 69, 72, 76], 36.6, 2.6, .03);
  for (let x = 39.9; x < 42.4; x += .8) { tone('sine', 60, x, .15, .35, { fEnd: 40 }); tone('sine', 55, x + .22, .15, .25, { fEnd: 38 }); }
  fartH(42.65, 1.8, 42, 1.4); boom(42.65 + .05, true); tone('sawtooth', 200, 44.4, 1.4, .1, { fEnd: 30, lp: 1200 }); noise(44.4, .3, .3, 300);
  for (let i = 0; i < 6; i++) noise(44.5 + i * .18, .05, .2, 2000, 'highpass');
  harp(72, 46.8); harp(76, 47.0); harp(79, 47.2); kaching(46.9);
  tone('sine', 900, 48.8, .4, .05, { fEnd: 1400 }); harp(81, 49.0); harp(84, 49.3);
  harp(69, 51.4); harp(72, 51.6); harp(76, 51.8); harp(81, 52.0); kaching(51.4);
}
