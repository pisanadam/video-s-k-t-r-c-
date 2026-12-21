  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  steps(.2, .9, .2, .4); tone('sine', 300, 1.0, .5, .08, { fEnd: 700 }); thud(1.65); tone('square', 1100, 3.2, .12, .05); const fotoS = x => { motor(x, x + .65, 90, .05); tone('sine', 400, x, .6, .06, { fEnd: 1300 }); noise(x + .6, .5, .12, 2600, 'bandpass'); }; fotoS(3.5); fotoS(6.1); fotoS(7.1); fotoS(7.6); [5.2, 7.35, 8.05].forEach(x => { tone('sine', 400, x, .15, .09, { fEnd: 900 }); });
  for (let k = 0; k < 14; k++) tone('triangle', 400 + k * 60, 8.35 + k * .07, .08, .05); crowdS(8.6, 10.1, .06); steps(10.2, 12.5, .09, .7); steps(10.24, 12.5, .13, .5); crowdS(12.6, 14.3, .07); for (let x = 12.7; x < 14.2; x += .11) noise(x, .06, .12, 1200 + hash(x) * 900, 'bandpass');
  tone('sine', 900, 15.0, .6, .07, { fEnd: 180 }); thud(15.6); for (let k = 0; k < 5; k++) tone('sine', 1500 + (k % 2) * 400, 15.75 + k * .14, .12, .03); riser(16.95, 1.6); for (let k = 0; k < 10; k++) fartH(FART + k * .13, .5, 60 + hash(k) * 90, .28); boom(FART + .1, true); noise(FART, 2.2, .2, 220, 'lowpass');
  for (let x = 21.0; x < 22.9; x += .12) noise(x, .16, .16, 250, 'lowpass'); boom(21.3, true); tone('sawtooth', 50, 21.2, 1.8, .12, { fEnd: 120, lp: 400 }); motor(22.95, 28.4, 75, .035); harp(72, 23.7); harp(76, 23.9); harp(79, 24.1); harp(84, 24.4); tone('sawtooth', 146, 26.1, .9, .09, { lp: 600 }); tone('sawtooth', 220, 26.1, .9, .07, { lp: 600 });
  crowdS(23.2, 26, .035); kaching(32.91); boom(32.91 + 1.45, false);
}
