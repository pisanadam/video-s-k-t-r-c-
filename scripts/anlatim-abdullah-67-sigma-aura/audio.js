  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .3; x < 2.9; x += 1.0) noise(x, .4, .03, 3000, 'highpass');
  boom(3.13, true); beat(3.13, 5.3, .6);
  noise(5.25, .3, .2, 1500, 'bandpass'); tone('sine', 300, 7.3, .3, .05, { fEnd: 380 });
  boom(10.26, true); beat(10.26, 11.9, .5); kaching(12.0); beat(13.4, 15.2, .7);
  noise(15.15, .3, .2, 1500, 'bandpass'); kaching(16.85); boom(19.22, false); beat(19.22, 20.8, .6);
  riser(21.0, 2.1); boom(23.14, true); for (let x = 23.2; x < 25.0; x += .13) thud(x + hash(x) * .1);
  fartH(26.61, 1.4, 55, .3);
  [28.2, 28.7, 29.2].forEach(s => { noise(s - .12, .14, .15, 2500, 'highpass'); tone('sawtooth', 98, s, .45, .14, { fEnd: 70, lp: 900 }); tone('sine', 65, s, .45, .35, { fEnd: 40 }); });
  kaching(34.7); harp(72, 34.8); harp(76, 34.95); harp(79, 35.1); harp(84, 35.25); beat(36.2, 41.2, .4); boom(41.4, false);
}
