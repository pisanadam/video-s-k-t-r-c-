  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .85; x < 2; x += .14) noise(x, .06, .1, 4500, 'highpass'); noise(1.4, .3, .1, 1500, 'bandpass'); noise(1.75, .3, .12, 1700, 'bandpass'); for (let x = 2.3; x < 2.95; x += .1) tone('triangle', 700 + hash(x) * 200, x, .06, .05); tone('sawtooth', 200, 2.95, 1.05, .1, { fEnd: 620, lp: 1200 }); riser(3.0, 1.0);
  noise(4.03, .9, .5, 1400, 'bandpass'); boom(4.05, true); tone('sawtooth', 500, 4.03, .5, .16, { fEnd: 90, lp: 1500 }); tone('sine', 250, 5.0, .9, .12, { fEnd: 900 }); thud(5.85); for (let i = 0; i < 5; i++) tone('sine', 1300 - i * 80, 6.6 + i * .15, 1.0, .035, { fEnd: 250 }); crowdS(6.6, 8.4, .06);
  [8.85, 9.25, 9.65].forEach(x => { thud(x); tone('square', 380, x + .1, .12, .05); }); for (let x = 10.4; x < 12; x += .09) noise(x, .04, .05, 3500 + hash(x) * 2000, 'bandpass'); for (let x = 10.6; x < 12; x += .28) tone('sine', 500, x, .1, .07, { fEnd: 1000 }); for (let k = 0; k < 7; k++) tone('square', 700 + hash(k) * 900, 12.3 + k * .14, .06, .035); tone('sawtooth', 300, 13.25, .5, .06, { fEnd: 130, lp: 900 });
  motor(14.2, 15.2, 40, .03); riser(14.4, .8); tone('sine', 200, 17.9, .95, .14, { fEnd: 1200 }); noise(17.9, 1, .16, 900, 'bandpass'); harp(76, 18.9); harp(84, 19.05); for (let i = 0; i < 5; i++) thud(19.75 + i * .06); boom(19.8, false); harp(72, 20.5); harp(77, 20.65); harp(81, 20.8);
  const miyS = (x, f) => { tone('sawtooth', f, x, .22, .1, { fEnd: f * 1.7, lp: 1800 }); tone('sawtooth', f * 1.7, x + .2, .4, .1, { fEnd: f * .9, lp: 1600 }); }; miyS(21.7, 190); miyS(22.65, 330); miyS(23.0, 260); miyS(23.35, 400); steps(23.95, 24.7, .15, .6); kaching(29.74); boom(29.74 + 1.45, false); miyS(29.74 + 2.6, 300);
}
