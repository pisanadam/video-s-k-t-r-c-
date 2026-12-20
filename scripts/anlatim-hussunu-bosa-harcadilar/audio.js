  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .3; x < 5.0; x += .5) noise(x, .15, .05, 3500, 'highpass'); crowdS(.2, 5.0, .03);
  for (let x = 5.6; x < 7.8; x += .5) noise(x, .2, .12, 3200, 'highpass');
  for (let x = 8.22; x < 10.9; x += .5) { noise(x, .3, .2, 2800, 'highpass'); tone('sine', 110, x, .25, .15, { fEnd: 45 }); }
  for (let k = 0; k < 3; k++) tone('square', 700 + k * 100, 11.6 + k * .2, .12, .04); crowdS(11.6, 13.0, .05); steps(13.36, 15.0, .25, .5);
  tone('sine', 300, 16.1, .5, .05, { fEnd: 200 });
  fartH(17.97, 1.1, 60, .35);
  boom(20.9, true); for (let x = 20.9; x < 22.6; x += .1) noise(x, .15, .12, 150 + hash(x) * 100, 'lowpass');
  kaching(22.85); roarS(22.9, 2.0); [0, 1, 2].forEach(k => tone('sawtooth', 392 - k * 30, 24.5 + k * .45, .45, .06, { lp: 1200 })); tone('sawtooth', 300, 25.85, 1.0, .06, { lp: 1200, vib: 6 });
  kaching(29.88); harp(72, 29.98); harp(76, 30.13); harp(79, 30.28); harp(84, 30.43); boom(31.2, false);
}
