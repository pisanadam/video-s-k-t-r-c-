  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const drone = (a, b, v = .05) => { tone('sine', 55, a, b - a, v, { vib: 2 }); tone('sine', 58.3, a, b - a, v * .8, { vib: 3 }); };
  const sting = s => { [440, 466, 494, 523].forEach((f, i) => tone('sawtooth', f, s, 1.0, .03, { lp: 3000, vib: 6 + i })); noise(s, .4, .15, 3000, 'highpass'); };
  const creak = s => tone('sawtooth', 110, s, .7, .06, { fEnd: 190, vib: 25, lp: 900 });
  const heart = (a, b) => { for (let x = a; x < b; x += .85) { tone('sine', 60, x, .15, .4, { fEnd: 40 }); tone('sine', 55, x + .22, .15, .3, { fEnd: 38 }); } };
  drone(0, 5.8, .04); keys(.3, 3.2); [69, 72, 76, 75].forEach((m, i) => harp(m, .4 + i * .6, .04));
  boom(3.32, false); noise(3.32, 1.6, .25, 300); sting(3.4);
  drone(5.84, 14, .05); creak(6.9); sting(7.3); keys(8.7, 10.1); keys(8.75, 10.1); noise(10.5, .3, .25, 5000, 'highpass'); tone('sine', 2400, 10.5, .4, .05, { fEnd: 800 });
  noise(12.15, .6, .12, 1200, 'bandpass'); thud(12.8); for (let x = 12.9; x < 13.8; x += .25) tone('sine', 2600 + hash(x) * 500, x, .12, .03);
  tone('sine', 880, 15.4, .15, .06); tone('sine', 1320, 15.55, .2, .06); tone('square', 600, 17.0, .5, .04, { lp: 2000, vib: 8 }); sting(17.3);
  mumble(19.1, 1.4, 220); ohh(19.3); ohh(19.9); thud(21.4); for (let x = 21.6; x < 22.6; x += .25) tone('sine', 2600 + hash(x) * 500, x, .12, .03);
  for (let x = 23.9; x < 25.7; x += .06) tone('square', 200 + hash(x * 13) * 1600, x, .05, .03, { lp: 4000 });
  for (let x = 25.78; x < 29.9; x += .25) { tone('sawtooth', 220 + (Math.floor(x * 4) % 2) * 110, x, .25, .09, { lp: 2200 }); noise(x, .2, .12, 900, 'bandpass'); }
  drone(30.12, 38.0, .07); heart(31.3, 34.6); tone('sine', 1760, 31.4, .1, .02); noise(34.68, 1.4, .12, 5000, 'highpass'); noise(35.5, 1.0, .16, 5500, 'highpass'); noise(36.6, 1.4, .2, 6000, 'highpass');
  tone('sawtooth', 620, 36.65, 1.1, .08, { fEnd: 900, vib: 12, lp: 3000 }); boom(38.0, true); noise(38.0, 1.2, .5, 800);
  steps(40.6, 41.8, .3, .14); creak(40.3); for (let x = 41.9; x < 44.7; x += 1) tone('square', 1800, x, .03, .03, { lp: 5000 }); heart(43.4, 44.7);
  fartH(44.75, 1.6, 44, 1.4); boom(44.75 + .05, true); noise(46.55, .8, .15, 1500, 'bandpass'); noise(47.05, .5, .35, 6000, 'highpass'); for (let i = 0; i < 6; i++) tone('sine', 3000 + hash(i) * 2000, 47.05 + i * .05, .1, .04); thud(47.0);
  harp(72, 48.7); harp(76, 48.9); for (let x = 48.8; x < 50.2; x += .2) tone('square', 900, x, .04, .02, { lp: 4000 }); tone('sine', 520, 50.2, .3, .06);
  for (let x = 50.8; x < 51.9; x += .1) tone('square', 1200, x, .03, .02, { lp: 4000 }); kaching(51.95);
  harp(69, 52.5); harp(72, 52.7); harp(76, 52.9); harp(81, 53.1); kaching(52.5);
}
