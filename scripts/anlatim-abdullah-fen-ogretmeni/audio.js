  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const pmp = (a, b, rate) => { for (let x = a; x < b; x += 1 / rate) { noise(x, .18, .12, 1300, 'bandpass'); tone('sine', 500, x, .15, .03, { fEnd: 900 }); } };
  const bubbles = (a, b, v = .05) => { for (let x = a; x < b; x += .09) tone('sine', 300 + hash(x * 7) * 700, x, .06, v, { fEnd: 900 + hash(x) * 600 }); };
  bubbles(.2, 3.6, .025); harp(72, .4); harp(76, .6); harp(79, .8); kaching(1.0);
  riser(3.9, 1.2); boom(5.2, false); pmp(5.3, 6.4, 2);
  pmp(6.6, 7.75, 3); pop(7.75, true); pmp(7.9, 9.4, 3); tone('sine', 300, 8.0, 1.4, .06, { fEnd: 900 });
  pmp(11.25, 12.8, 3); tone('sine', 200, 11.3, 1.5, .05, { fEnd: 500 });
  fartH(16.1, 1.0, 55, 1.0); tone('sine', 250, 16.15, .9, .08, { fEnd: 600 });
  for (let x = 18.2; x < 20.5; x += .05) tone('sawtooth', 600 + Math.sin(x * 30) * 300, x, .06, .03, { lp: 2500 });
  phonk(22.6, 24.9, { bpm: 130, root: 41, mel: MEL1 }); bubbles(22.6, 24.9, .03);
  pmp(26.7, 27.8, 3); fartH(29.0, 1.1, 50, 1.05); riser(30.4, 1.3); choir([60, 64, 67, 72], 30.6, 1.6, .035);
  pmp(34.5, 36.3, 4); pmp(36.3, 39.6, 6); squeak(37.8, 1.8); tone('sine', 150, 34.5, 5, .04, { fEnd: 600 });
  fartH(40.05, 2.0, 42, 1.4); boom(40.05 + .05, true); for (let x = 40.1; x < 42.1; x += .05) tone('sawtooth', 500 + Math.sin(x * 25) * 250, x, .06, .03, { lp: 2000 });
  thud(42.1); boom(42.2, true); noise(42.2, 1.5, .4, 1500, 'bandpass'); bubbles(42.3, 46, .05); noise(44.2, 1.6, .15, 300, 'lowpass');
  pop(45.95, false); harp(72, 46.0); harp(76, 46.2); harp(79, 46.4); kaching(46.0);
  harp(72, 47.5); harp(76, 47.7); harp(79, 47.9); harp(84, 48.1); kaching(47.5);
}
