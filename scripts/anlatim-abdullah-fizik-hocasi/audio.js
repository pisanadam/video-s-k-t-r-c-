  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  // zil + sıkıcı ders
  for (let x = .2; x < 2.2; x += .12) tone('square', x % .24 < .12 ? 1200 : 900, x, .1, .03, { lp: 4000 }); harp(72, 2.4); harp(76, 2.6);
  for (let x = 4.5; x < 10; x += 1.6) { noise(x, .7, .08, 220, 'lowpass'); tone('sawtooth', 70, x, .7, .035, { lp: 300 }); }
  for (let x = 7.0; x < 8.6; x += .14) noise(x, .1, .06, 5200, 'bandpass');
  fartH(10.45, 1.2, 56, 1.15); boom(10.45 + .05, false);
  beat(14.9, 22.4, .35); for (let x = 17.6; x < 20.6; x += .3) tone('sine', 700 - (x - 17.6) * 60, x, .2, .03);
  tone('sine', 100, 24.0, 3.4, .25); tone('sine', 101.5, 24.0, 3.4, .2); for (let x = 25.6; x < 27.4; x += .07) noise(x, .05, .1, 300, 'bandpass');
  noise(29.2, 1.4, .18, 3000, 'highpass'); riser(29.3, 1.4); tone('sine', 300, 30.4, 1.4, .06, { fEnd: 700 }); squeak(30.6, 1.2);
  beat(33.0, 36.2, .4); riser(34.6, 1.6); fartH(36.24, 1.0, 50, 1.3); boom(36.24, true); thud(36.8); noise(36.8, .4, .4, 1500, 'bandpass'); for (let x = 37.0; x < 38.6; x += .3) tone('sine', 2600 + hash(x) * 500, x, .15, .03);
  for (let x = 38.9; x < 41.4; x += .06) noise(x + hash(x) * .03, .03, .08 + hash(x * 3) * .08, 2500, 'bandpass'); kaching(39.2);
  tone('sawtooth', 120, 42.0, .7, .05, { fEnd: 240, lp: 900 }); mumble(42.4, 1.2, 200); thud(44.1); ohh(44.2);
  harp(72, 45.5); harp(79, 45.8); phonk(45.5, 47.3, { bpm: 130, root: 41, mel: MEL1 });
  harp(72, 47.5); harp(76, 47.7); harp(79, 47.9); harp(84, 48.1); kaching(47.5);
}
