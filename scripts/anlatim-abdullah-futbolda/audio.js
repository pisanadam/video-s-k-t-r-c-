  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  crowdS(0, 45.8, .05); ohh(.6); ohh(1.4);
  riser(2.6, 1.2); choir([60, 64, 67, 72], 3.4, 2.0, .035); boom(3.4, false);
  whis(6.0, .7); tone('sawtooth', 60, 9.5, 1.8, .04, { fEnd: 90, lp: 300 });
  fartH(11.35, 1.3, 50, 1.2); boom(11.35 + .05, true); for (let x = 11.5; x < 15.1; x += .1) noise(x, .15, .07, 1400 + Math.sin(x * 2) * 600, 'bandpass'); tone('sine', 300, 11.5, 2, .05, { fEnd: 1400 }); tone('sine', 1400, 13.5, 1.6, .05, { fEnd: 300 });
  noise(15.2, .4, .5, 1200, 'bandpass'); roarS(15.2, 2.2); kaching(15.3);
  whis(17.3, .6); kik(18.9); thud(19.4); ohh(19.6);
  steps(20.5, 22.2, .45, .1); squeak(20.6, 1.4); fartH(22.75, 1.5, 44, 1.25); boom(22.75 + .05, false); ohh(24.9); thud(25.3);
  kik(25.9); noise(26.36, .35, .45, 1200, 'bandpass'); roarS(26.36, 2.0); kaching(26.4);
  whis(28.3, .9); phonk(28.3, 40.3, { bpm: 140, root: 41, mel: MEL1 });
  for (let x = 30.9; x < 32.8; x += .25) tone('sine', 1200 + hash(x) * 300, x, .1, .03);
  tone('sine', 1000, 33.0, .95, .12); tone('sine', 300, 33.4, .3, .15, { fEnd: 70 }); noise(33.4, .3, .2, 300); ohh(34.0);
  for (let i = 0; i < 5; i++) { const s = 35.0 + i * .28; tone('sine', 900, s, .35, .07, { fEnd: 1800 }); noise(s, .3, .12, 3000, 'highpass'); thud(s + .45); }
  for (let x = 36.6; x < 38.3; x += .3) tone('sine', 2600 + hash(x) * 500, x, .15, .03);
  steps(38.5, 40.1, .12, .12); kik(40.1); noise(40.4, .4, .5, 1200, 'bandpass'); boom(40.4, true); roarS(40.4, 3.2); for (let i = 0; i < 5; i++) { const s = 40.6 + i * .3; noise(s, .25, .35, 2500, 'highpass'); tone('sine', 800, s, .2, .1, { fEnd: 200 }); }
  whis(41.6, .4); whis(42.05, .4); whis(42.5, 1.0);
  choir([60, 64, 67, 72], 42.1, 1.8, .04); harp(72, 42.1); harp(76, 42.3); harp(79, 42.5); harp(84, 42.7); roarS(42.1, 3);
  hiss(43.9, 1.6); ohh(44.3);
  harp(72, 45.9); harp(76, 46.1); harp(79, 46.3); harp(84, 46.5); kaching(45.9);
}
