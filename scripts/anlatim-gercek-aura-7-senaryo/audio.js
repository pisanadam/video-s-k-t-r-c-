  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const applause = (a, b) => { for (let x = a; x < b; x += .06) noise(x + hash(x * 7) * .05, .05, .07, 1800 + hash(x) * 1200, 'bandpass'); };
  const gain = s => { kaching(s); harp(76, s + .1); harp(79, s + .2); harp(84, s + .3); };
  tone('triangle', 330, .4, .9, .06, { fEnd: 220 }); tone('triangle', 247, 1.3, 1.0, .06, { fEnd: 165 });
  riser(2.5, 2.2); phonk(2.6, 4.8, { bpm: 140, root: 41, mel: MEL1 });
  steps(5.2, 7.4, .3, .1); tone('sine', 70, 8.0, 2.4, .12); fartH(10.46, 1.0, 48, 1.1); tone('sine', 1320, 11.35, .4, .06); tone('sine', 1760, 11.5, .5, .06);
  ohh(10.7); gain(13.7); applause(13.7, 15.4);
  mumble(15.6, 3.4, 220); fartH(19.56, .9, 44, 1.2); ohh(19.9); choir([60, 64, 67, 72], 21.0, 1.8, .035); noise(21.0, 1.2, .15, 700, 'bandpass'); steps(21.2, 22.7, .12, .12); gain(22.6);
  steps(24.4, 26.9, .35, .08); hiss(25.9, 1.5); fartH(27.46, .9, 46, 1.2); squeak(28.9, 1.0); steps(29.9, 31.2, .1, .1); gain(30.9);
  phonk(32.8, 40.3, { bpm: 150, root: 43, mel: MEL2 }); tone('sawtooth', 55, 33.9, 5.4, .05, { fEnd: 110, lp: 380 }); steps(34.1, 35.6, .14, .12);
  fartH(35.96, 1.0, 52, 1.3); noise(36.0, 1.5, .25, 1400, 'bandpass'); tone('sine', 300, 36.0, 1.2, .08, { fEnd: 1200 }); gain(38.5);
  riser(41.7, 1.0); fartH(42.62, .9, 40, 1.4); boom(42.65, true); noise(42.7, 1.2, .3, 900, 'lowpass'); choir([62, 66, 69, 74], 43.8, 3.0, .035); gain(45.05);
  for (let x = 47.0; x < 50.6; x += .5) { tone('sawtooth', 620, x, .25, .03, { fEnd: 920, lp: 2500 }); } tone('sine', 300, 47.2, 3.2, .05, { fEnd: 520, vib: 9 }); phonk(47.0, 50.6, { bpm: 150, root: 41, mel: MEL1 });
  fartH(51.3, .95, 38, 1.5); boom(51.35, true); tone('sine', 1100, 52.8, 1.8, .06, { fEnd: 180, vib: 12 }); squeak(52.9, 1.4); gain(55.3);
  tone('sawtooth', 40, 58.5, 4.5, .07, { lp: 300 }); for (let x = 58.7; x < 61.5; x += .75) { tone('sine', 60, x, .15, .3, { fEnd: 40 }); tone('sine', 55, x + .22, .15, .22, { fEnd: 38 }); }
  fartH(61.55, 1.4, 34, 1.8); boom(61.6, true); riser(61.9, 1.2); boom(63.1, true); noise(63.1, 1.5, .4, 2500, 'lowpass');
  choir([60, 64, 67, 71, 74], 63.4, 5.5, .045); [72, 76, 79, 84, 88].forEach((m, i) => harp(m, 64.1 + i * .22)); gain(66.0);
  phonk(65.9, 72.8, { bpm: 140, root: 41, mel: MEL2 }); [69, 72, 76, 81].forEach((m, i) => harp(m, 69.4 + i * .2)); kaching(69.4);
}
