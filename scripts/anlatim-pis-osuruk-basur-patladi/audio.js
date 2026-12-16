  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  [72, 76, 79, 84].forEach((m, i) => harp(m, .1 + i * .12, .06));
  for (let x = .3; x < 2.6; x += .2) noise(x, .06, .07, 1500, 'bandpass');
  fartH(3.81, .9, 70, .32); for (let x = 4.8; x < 7.2; x += .5) noise(x, .6, .03, 300, 'lowpass');
  tone('sine', 200, 8.0, 4.2, .07, { fEnd: 1300 }); riser(10.6, 1.6); for (let x = 10.1; x < 12.2; x += .16) tone('sine', 600 + (x - 10) * 300, x, .1, .03);
  boom(12.24, true); pop(12.24); noise(12.24, .5, .3, 2000, 'bandpass');
  thud(16.6); for (let k = 0; k < 3; k++) tone('square', 1600 - k * 300, 17.78 + k * .12, .1, .04, { lp: 4000 });
  steps(19.9, 21.3, .14, .5);
  kaching(24.32); harp(72, 24.42); harp(76, 24.57); harp(79, 24.72); harp(84, 24.87); boom(25.8, false);
}
