  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  [72, 76, 79, 84].forEach((m, i) => harp(m, .1 + i * .12, .06)); steps(.1, 1.5, .25, .5);
  motor(2.9, 5.2, 120, .025); for (let x = 2.9; x < 5.2; x += .3) noise(x, .1, .03, 3000, 'highpass');
  fartH(5.32, .9, 70, .32); for (let x = 6.2; x < 8.4; x += .5) noise(x, .6, .03, 300, 'lowpass');
  riser(8.8, 1.4); for (let x = 8.8; x < 11.6; x += .12) noise(x, .1, .06 * Math.sin((x - 8.8) / 2.8 * Math.PI) + .01, 500 + (x - 8.8) * 300, 'bandpass'); motor(8.8, 11.6, 60, .03);
  motor(12.3, 13.0, 130, .04); zap(12.8);
  boom(15.34, true); for (let k = 0; k < 10; k++) tone('triangle', 2500 + hash(k) * 3000, 15.34 + k * .05, .15, .05); noise(15.34, .6, .3, 4000, 'highpass');
  for (let k = 0; k < 8; k++) pop(17.16 + k * .09);
  kaching(23.2); harp(72, 23.3); harp(76, 23.45); harp(79, 23.6); harp(84, 23.75); motor(24.1, 25.2, 45, .04); boom(25.0, false);
}
