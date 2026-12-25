  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  const pat = (s, v = .3) => { noise(s, .045, v, 1800 + hash(s) * 1800, 'bandpass'); tone('sine', 520 + hash(s * 3) * 300, s, .06, v * .7, { fEnd: 120 }); }, gic = (s, d, f, v = .05) => tone('sawtooth', f, s, d, v, { fEnd: f * 1.7, lp: 2600 }), hop = (s, v = .12) => tone('sine', 260 + hash(s) * 240, s, .09, v, { fEnd: 130 });
  steps(.2, 2.0, .26, .6); harp(72, .35); harp(76, .5); harp(79, .65); for (const x of [2.85, 3.2, 3.55, 3.9]) { hop(x, .2); gic(x + .05, .12, 500, .04); } tone('square', 1200, 4.42, .07, .06); thud(4.6); riser(4.3, .5);
  for (let x = 4.75; x < 8.9; x += .055) hop(x + hash(x) * .04, .09 * (x < 8.3 ? 1 : .5)); noise(4.7, 3.8, .09, 600, 'bandpass'); for (let x = 5.2; x < 8.6; x += .37) gic(x, .15, 380 + hash(x) * 400, .035); tone('sine', 700, 8.15, .8, .09, { fEnd: 120 });
  steps(9.4, 9.95, .11, .7); boom(9.95, false); gic(9.97, .3, 300, .1); hop(10.1, .25); steps(10.66, 11.3, .11, .7); boom(11.3, false); gic(11.32, .3, 260, .1); hop(11.45, .25); riser(12.3, .9); for (let x = 12.3; x < 13.4; x += .16) gic(x, .12, 420 + hash(x) * 300, .03);
  for (const [x, m] of [[13.65, 60], [14.05, 62], [14.5, 64]]) { harp(m, x); tone('square', 900, x, .05, .05); } harp(76, 15.3); harp(79, 15.45); harp(84, 15.6); for (const x of [15.9, 16.2, 16.5]) gic(x, .1, 700, .045);
  for (const x of [17.4, 17.9, 18.8, 19.3]) gic(x, .18, 330 + hash(x) * 200, .04); tone('sine', 500, 17.5, .5, .06, { fEnd: 900 }); tone('sine', 500, 18.7, .5, .06, { fEnd: 850 }); for (const x of [18.4, 18.75, 19.1, 19.45]) tone('square', 1500, x, .09, .04);
  tone('sawtooth', 90, 20.3, 1.4, .1, { fEnd: 300, lp: 800 }); for (let x = 20.3; x < 21.7; x += .22) gic(x, .1, 480 + hash(x) * 200, .04); riser(20.8, 1.0); boom(FART + .1, true); noise(FART + .3, 2.2, .22, 460, 'bandpass'); for (let x = FART + .4; x < 24.5; x += .09) gic(x, .1, 300 + (x - FART) * 260, .04);
  for (let i = 0; i < 120; i++) pat(24.62 + Math.pow(hash(i * 3.3), .8) * 2.2, .16 + .14 * hash(i)); boom(24.65, true); crowdS(24.7, 26.8, .05); boom(26.95, true); tone('sawtooth', 120, 26.95, 1.6, .13, { fEnd: 900, lp: 1600 }); noise(26.95, 1.7, .22, 700, 'bandpass'); for (let x = 27.0; x < 28.4; x += .13) hop(x, .12); tone('sine', 500, 27.1, 1.5, .06, { fEnd: 1900 });
  for (const x of [28.9, 29.2, 29.5]) tone('triangle', 420, x, .08, .06); thud(30.0); tone('sawtooth', 311, 30.3, .22, .08, { lp: 1500 }); tone('sawtooth', 233, 30.55, .7, .09, { fEnd: 200, lp: 1300 }); kaching(36.22); boom(36.22 + 1.45, false);
}
