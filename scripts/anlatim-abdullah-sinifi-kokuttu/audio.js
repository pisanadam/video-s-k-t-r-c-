  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const sniff = s => { for (let i = 0; i < 3; i++) noise(s + i * .13, .1, .12, 1800 + i * 400, 'bandpass'); };
  // saat tik-tak + kalem
  for (let x = .2; x < 21; x += .5) tone('square', x % 1 < .5 ? 2400 : 1800, x, .025, .025, { lp: 5000 });
  for (let x = .3; x < 15; x += .19) if (hash(x * 9) > .35) noise(x, .06, .035, 4200, 'bandpass');
  fartH(4.7, 1.3, 48, .9); squeak(5.4, .9);
  tone('sine', 220, 8.5, 2, .04, { fEnd: 180, vib: 6 }); tone('sine', 233, 8.5, 2, .03, { vib: 5 });
  sniff(10.4); ohh(10.9); sniff(12.1); ohh(12.6); sniff(13.5); ohh(13.9);
  thud(15.05); tone('sawtooth', 90, 15.05, .5, .06, { lp: 500 }); mumble(15.1, 1.0, 150);
  for (let x = 16.5; x < 18; x += .35) noise(x, .15, .05, 1200, 'bandpass');
  for (let x = 18.3; x < 19.4; x += .35) noise(x, .15, .05, 1500, 'bandpass');
  choir([72, 76, 79, 84], 19.5, 1.6, .03); harp(84, 19.5); harp(88, 19.7);
  noise(21.3, .6, .15, 900, 'bandpass'); tone('sine', 600, 21.3, .5, .05, { fEnd: 300 }); tone('sawtooth', 180, 22.5, .5, .06, { fEnd: 90, lp: 800 });
  tone('sine', 520, 24.0, 1.0, .07, { fEnd: 120, vib: 8 }); for (let x = 25.8; x < 26.6; x += .1) tone('sine', 900 + hash(x) * 400, x, .08, .05); tone('sine', 300, 26.4, .7, .07, { fEnd: 80 });
  for (let x = 28.1; x < 30.0; x += .5) { tone('square', 880, x, .25, .05, { lp: 3000 }); tone('square', 660, x + .25, .25, .05, { lp: 3000 }); } steps(28.2, 29.9, .14, .1);
  for (let x = 29.9; x < 31.8; x += .7) { noise(x, .35, .07, 600, 'bandpass'); } steps(29.9, 31.5, .32, .14);
  for (let x = 31.9; x < 33.6; x += .1) tone('square', 1400 + (x - 31.9) * 900, x, .04, .03, { lp: 5000 }); tone('square', 2200, 32.9, .8, .04, { lp: 5000 });
  beat(33.85, 37.6, .35); riser(36.4, 1.4);
  fartH(37.8, 2.0, 42, 1.4); boom(37.8, true); thud(38.4); thud(38.55); thud(38.7);
  harp(72, 40.3); harp(76, 40.5); harp(79, 40.7); harp(84, 40.9); kaching(40.3);
}
