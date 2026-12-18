  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  [72, 76, 79, 84].forEach((m, i) => harp(m, .1 + i * .12, .06)); for (let x = .6; x < 2.2; x += .63) for (let k = 0; k < 4; k++) noise(x + k * .04, .03, .08, 2500, 'bandpass');
  fartH(3.18, .3, 120, .12); thud(3.75); thud(3.9); for (let x = 4.3; x < 6.4; x += .7) tone('sine', 300, x, .3, .03, { fEnd: 280 });
  harp(84, 8.95); harp(88, 9.05); harp(84, 10.57); harp(88, 10.67); harp(84, 12.19); harp(88, 12.29);
  boom(14.18, false); for (let x = 16.0; x < 18.0; x += .11) noise(x + hash(x) * .05, .04, .12, 2200 + hash(x * 3) * 800, 'bandpass'); crowdS(16.0, 18.0, .05);
  kaching(18.75); harp(72, 24.36); harp(76, 24.51); harp(79, 24.66); harp(84, 24.81); kaching(24.26); boom(26.1, false);
}
