  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const plop = s => { tone('sine', 520, s, .18, .25, { fEnd: 110 }); noise(s + .02, .1, .2, 600, 'lowpass'); };
  const strain = (a, b) => { for (let x = a; x < b; x += .35) tone('sawtooth', 95 + hash(x) * 20, x, .28, .04, { lp: 500 }); };
  const tiptoe = (a, b) => { const N = [0, 3, 7, 3, 0, 3, 7, 10]; let i = 0; for (let x = a; x < b; x += .25, i++) tone('triangle', mtof(57 + N[i % 8]), x, .09, .09, { lp: 2500 }); };
  const sneakM = (a, b) => { let i = 0; for (let x = a; x < b; x += .5, i++) { tone('triangle', mtof([45, 48, 45, 50][i % 4]), x, .14, .08, { lp: 1500 }); if (i % 2) tone('triangle', mtof(57), x + .25, .08, .04); } };
  const sting = s => { tone('sawtooth', 220, s, .5, .1, { fEnd: 110, lp: 1200 }); noise(s, .3, .2, 1800, 'bandpass'); };
  const SC = [[9.8, 11.52, 13.5, 14.74, 16.66, 23.52], [23.52, 25.54, 27.35, 28.56, 30.58, 37.54], [37.54, 39.26, 40.68, 41.88, 43.9, 52.28], [52.28, 54.0, 55.72, 56.92, 58.94, 68.02], [68.02, 70.24, 72.26, 73.46, 75.38, 82.66], [82.66, 85.3, 87.6, 88.1, 90.02, 96.28], [96.28, 97.9, 100.12, 101.32, 103.24, 111.1]];
  SC.forEach(([s0, tS, tP, tF, tB, end], i) => { tone('sine', 300, s0 + .1, .3, .08, { fEnd: 900 }); harp(72 + i % 3, s0 + .25); sneakM(s0 + .6, tS); strain(tS + .3, tP); plop(tP); fartH(tF, 1.0, 58 + i * 3, 1.05); tiptoe(tB, tB + 2.2); });
  // giriş
  sneakM(0, 1.2); strain(1.4, 2.3); plop(2.3); fartH(3.1, 1.0, 60, 1.0); tiptoe(4.9, 6.1); sting(6.2); for (let x = 6.3; x < 7.7; x += .3) tone('square', x % .6 < .3 ? 900 : 700, x, .25, .05, { lp: 3000 }); boom(7.9, false); phonk(7.9, 9.8, { bpm: 130, root: 41, mel: MEL1 });
  // 1 sınıf
  steps(17.0, 19.1, .3, .1); thud(19.2); fartH(19.95, .25, 120, .4); ohh(20.0); sting(20.6); kaching(20.9); for (let x = 20.5; x < 23; x += .4) noise(x, .15, .06, 2500, 'bandpass');
  // 2 masaj
  spa(23.6, 25.4); steps(32.0, 33.0, .3, .1); sting(33.0); ohh(33.3); tone('sine', 80, 34.92, 1.3, .5, { fEnd: 40 }); riser(34.92, 1.2); boom(36.1, false); steps(35.3, 37, .15, .14);
  // 3 sokak
  for (let x = 37.6; x < 52.2; x += .3) noise(x, .5, .05, 5000, 'highpass'); steps(45.2, 46.8, .3, .12); noise(46.8, .25, .3, 700, 'bandpass'); tone('sine', 900, 46.85, .4, .1, { fEnd: 200 }); thud(47.3); sting(48.14); boom(48.2, false); kaching(50.3);
  // 4 çayır
  hiss(59.5, 1.6); thud(61.6); for (let x = 61.8; x < 63; x += .3) tone('sine', 2600 + hash(x) * 500, x, .15, .03); sneakM(63.1, 65.6); sting(65.7); phonk(65.9, 68.0, { bpm: 130, root: 41, mel: MEL2 });
  // 5 trambolin
  for (let x = 77.7; x < 82.6; x += Math.PI / 3.4) tone('sine', 220, x, .25, .12, { fEnd: 420 }); tone('sine', 300, 79.52, 1.3, .12, { fEnd: 1200 }); tone('sine', 1200, 80.2, .64, .1, { fEnd: 300 }); plop(80.84); sting(80.9); ohh(81.0);
  // 6 oda
  keys(82.8, 83.6); for (let x = 82.8; x < 85.2; x += .3) tone('square', mtof(72 + [0, 4, 7, 12][Math.round(x / .3) % 4]), x, .12, .025, { lp: 3000 }); sting(92.34); kaching(93.0); steps(93.0, 93.7, .25, .12); mumble(93.8, 1.6, 260);
  // 7 plaj
  for (let x = 96.3; x < 111; x += .9) noise(x, .8, .04, 900, 'lowpass'); mumble(105.6, 1.8, 200); harp(79, 105.7); harp(84, 106); sting(108.1); for (let x = 108.4; x < 110.5; x += .25) noise(x, .1, .06, 1200, 'bandpass');
  // kapanış
  harp(72, 111.3); harp(76, 111.5); boom(114.2, true); ohh(114.4); for (let x = 114.3; x < 115.8; x += .1) tone('sawtooth', 160 + hash(x) * 120, x, .12, .02, { lp: 900 });
  harp(72, 116.0); harp(76, 116.2); harp(79, 116.4); harp(84, 116.6); kaching(116.0);
}
