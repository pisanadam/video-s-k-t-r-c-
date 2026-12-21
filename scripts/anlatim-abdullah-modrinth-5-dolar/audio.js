  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .2; x < 1.9; x += .11) noise(x, .03, .12, 3500, 'bandpass'); harp(76, 1.95); harp(84, 2.1); for (let k = 0; k < 7; k++) fartH(2.65 + k * .27, .22, 80 + hash(k) * 110, .3); tone('sawtooth', 150, 3.0, .5, .08, { fEnd: 120, lp: 700 }); tone('sawtooth', 130, 3.9, .5, .08, { fEnd: 100, lp: 700 });
  for (let k = 0; k < 20; k++) tone('square', 500 + k * 40, 4.75 + k * .06, .04, .03); kaching(6.0); kaching(7.6); harp(72, 7.7); harp(76, 7.85); harp(79, 8.0); riser(8.4, .7); boom(9.15, false); crowdS(10.2, 12, .03); thud(12.4); steps(12.75, 14.5, .15, .8); noise(12.7, .2, .2, 500);
  for (let k = 0; k < 5; k++) noise(14.55 + k * .12, .14, .22, 700, 'bandpass'); thud(15.1); harp(79, 15.2); for (const x of [16.5, 16.95, 17.4]) { tone('sine', 420, x, .18, .1, { fEnd: 520, vib: 30 }); tone('sine', 380, x + .18, .2, .08, { fEnd: 330, vib: 30 }); } for (let x = 17.2; x < 17.9; x += .08) noise(x, .05, .1, 900, 'bandpass');
  for (let k = 0; k < 8; k++) tone('sine', 1500 + (k % 3) * 250, 18.38 + k * .16, .18, .06); tone('sawtooth', 380, 19.1, .35, .07, { fEnd: 620, lp: 1700 }); motor(19.6, 21, 80, .06); for (let x = 19.7; x < 21; x += .16) tone('sine', 600 + hash(x) * 900, x, .07, .05, { fEnd: 1600 }); tone('square', 900, 20.2, .1, .04);
  harp(84, 21.1); harp(88, 21.25); harp(91, 21.4); for (let x = 21.8; x < 23.3; x += .28) noise(x, .1, .18, 1300, 'bandpass'); riser(23.3, .6); for (let x = 24.6; x < 26; x += .13) noise(x, .1, .08, 600, 'bandpass'); boom(26.15, true); noise(26.15, 1.5, .22, 700, 'bandpass'); tone('sine', 260, 26.2, 1.3, .1, { fEnd: 1200 }); for (let x = 26.3; x < 27.6; x += .09) noise(x, .05, .08, 1000, 'bandpass');
  noise(27.8, 1.9, .12, 1500, 'bandpass'); steps(27.8, 29.7, .17, .6); tone('triangle', 500, 28.1, .5, .07, { fEnd: 200 }); tone('triangle', 440, 28.8, .6, .07, { fEnd: 160 }); noise(29.95, .2, .14, 2200, 'bandpass'); noise(30.25, .25, .16, 2400, 'bandpass'); harp(79, 30.5); steps(30.75, 32.1, .12, .9); thud(32.15);
  kaching(37.81); boom(37.81 + 1.45, false);
}
