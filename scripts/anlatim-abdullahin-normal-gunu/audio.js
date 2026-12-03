  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const alarmS = (a, b) => { for (let x = a; x < b; x += .25) tone('square', 2400, x, .12, .07, { lp: 6000 }); };
  const snore = (a, b) => { for (let x = a; x < b; x += 1.6) { noise(x, .7, .12, 220, 'lowpass'); tone('sawtooth', 70, x, .7, .05, { lp: 300 }); noise(x + .8, .5, .05, 1800, 'bandpass'); } };
  const tick = (a, b, g) => { for (let x = a; x < b; x += g) noise(x, .02, .1, 4000, 'bandpass'); };
  const beep = (s) => { tone('square', 1500, s, .09, .07, { lp: 5000 }); tone('square', 2000, s + .12, .09, .07, { lp: 5000 }); };
  // 1 uyanış
  harp(72, .2); harp(76, .4); harp(79, .6); alarmS(3.3, 5.0); fartH(5.0, .9, 70, 1.0); thud(5.8); beat(5.8, 9.5, .5);
  // 2 tuvalet
  tick(9.5, 17, .5); tick(10.6, 15.5, .09); for (let x = 10.0; x < 16.8; x += .9) tone('sine', 1500 + hash(x) * 800, x, .08, .04); riser(10.6, 4.9); kaching(14.0);
  // 3 merdiven
  steps(17, 19.6, .14, .16); for (let x = 19.6; x < 21.2; x += .23) thud(x); thud(21.2); ohh(21.25); for (let x = 21.3; x < 22.8; x += .3) tone('sine', 2600, x, .15, .03); steps(22.8, 24.5, .14, .14);
  // 4 sınıf
  snore(24.7, 29.4); mumble(27.4, 1.6, 180); tone('sine', 300, 29.3, .25, .1, { fEnd: 900 }); boom(29.6, false); phonk(29.6, 33, { bpm: 130, root: 41, mel: MEL1 });
  // 5 creeper
  beat(33, 36.3, .4); hiss(35.6, 1.1); fartH(36.8, 1.1, 62, 1.1); thud(38.5); for (let x = 38.6; x < 40.5; x += .3) tone('sine', 2600 + hash(x) * 500, x, .15, .03); phonk(38.8, 41.5, { bpm: 130, root: 41, mel: MEL2 });
  // 6 öğle
  beat(41.5, 49.5, .35); for (let x = 42.6; x < 46.4; x += .22) noise(x, .05, .1, 1500, 'bandpass'); [43.6, 44.6, 45.6].forEach(x => { tone('sine', 1200, x, .15, .06); noise(x, .05, .15, 3000, 'bandpass'); }); riser(45.0, 1.6); kaching(46.6); for (let x = 46.8; x < 49.3; x += .5) tone('sawtooth', 90 + hash(x) * 30, x, .3, .05, { lp: 300 });
  // 7 basur + helikopter
  boom(50.5, false); noise(50.5, .5, .35, 2500, 'bandpass'); beep(51.9); for (let x = 52.2; x < 58.5; x += .09) noise(x, .06, x < 54.2 ? .06 + seg(x, 52.2, 54.2) * .18 : .22 * (1 - seg(x, 56.5, 58.5)), 320); tone('sine', 300, 54.2, 1.3, .05, { fEnd: 900 }); squeak(56.2, .5); harp(72, 56.6); harp(79, 56.9);
  // 8 otobüs
  for (let x = 58.5; x < 68; x += .3) noise(x, .5, .05, 5000, 'highpass'); tone('sawtooth', 55, 58.9, 2.5, .12, { fEnd: 90, lp: 400 }); tone('square', 330, 59.0, .4, .08, { lp: 1500 }); tone('square', 415, 59.0, .4, .08, { lp: 1500 });
  steps(59.6, 62.0, .14, .14); fartH(62.0, 1.8, 60, 1.1); noise(62.0, 2, .25, 900, 'bandpass'); tone('sine', 200, 62.0, 2, .08, { fEnd: 1400 }); beat(64.0, 68, .6);
  // 9 balon masajı
  spa(68, 72.1); squeak(68.6, 3.4); fartH(72.1, 1.0, 68, 1.0); pop(72.3, true); ohh(72.5); for (let i = 0; i < 36; i++) pop(73.9 + i * .045, false); phonk(75.6, 77.5, { bpm: 130, root: 41, mel: MEL1 });
  // 10 trambolin
  for (let x = 77.6; x < 81.9; x += Math.PI / 3.2) { tone('sine', 220, x, .25, .12, { fEnd: 420 }); tone('sine', 200, x + .3, .25, .1, { fEnd: 380 }); } beat(77.5, 81.9, .5);
  fartH(81.9, 2.2, 55, 1.2); noise(81.9, 2.3, .25, 900, 'bandpass'); tone('sine', 200, 81.9, 2.3, .09, { fEnd: 1800 }); choir([60, 64, 67, 72], 84.2, 3.6, .04); harp(84, 84.3);
  // 11 minecraft
  keys(88.4, 90.7); for (let x = 88.2; x < 90.5; x += .45) tone('square', mtof(60 + [0, 4, 7, 12][Math.round(x / .45) % 4]), x, .15, .03, { lp: 2500 }); hiss(90.7, .8); boom(91.5, true); ohh(91.8); noise(91.7, .6, .3, 1200, 'bandpass'); noise(92.5, .5, .4, 3000, 'bandpass'); thud(93.1); keys(93.0, 93.6);
  // 12 diş
  for (let x = 96.2; x < 98.6; x += .1) noise(x, .06, .08, 3500, 'bandpass'); fartH(98.0, 1.0, 66, 1.0); noise(98.4, .4, .5, 5000, 'highpass'); tone('sine', 3000, 98.4, .5, .05, { fEnd: 1200 });
  // 13 gece + 14 kapanış
  tone('sine', mtof(64), 103.2, 2, .04); tone('sine', mtof(67), 103.2, 2, .03); fartH(105.4, 1.0, 65, 1.0); thud(106.0); snore(107.6, 111);
  alarmS(111.4, 113.9); harp(72, 114.2); harp(76, 114.4); harp(79, 114.6); harp(84, 114.8); kaching(114.2);
}
