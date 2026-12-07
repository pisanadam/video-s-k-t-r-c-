  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const alarmS = (a, b) => { for (let x = a; x < b; x += .12) tone('square', 2200 + (Math.floor(x * 8) % 2) * 300, x, .06, .04, { lp: 6000 }); };
  const ding = s => { tone('sine', 1318, s, .25, .06); tone('sine', 1760, s + .1, .35, .05); };
  for (const s of [3.22, 8.98, 16.68, 23.76, 30.94, 47.48, 53.14]) { ding(s); noise(s - .15, .2, .06, 3000, 'highpass'); }
  for (let x = .2; x < 3; x += .5) tone('sine', 523 + (x * 7 % 3) * 131, x, .3, .03);
  for (let x = 0; x < 47.3; x += 4) { tone('sine', 392, x, .3, .015); tone('sine', 494, x + .5, .3, .015); tone('sine', 587, x + 1, .5, .015); }
  alarmS(4.6, 7.0); tone('square', 900, 7.2, .05, .04); boom(7.3, false); for (let x = 7.3; x < 8.9; x += .25) tone('sine', 660 + (x * 7 % 3) * 110, x, .2, .025);
  tone('sine', 300, 9.5, .1, .02); for (let x = 9.6; x < 11; x += .5) noise(x, .2, .02, 3000, 'bandpass');
  tone('sawtooth', 220, 15.3, .4, .04, { fEnd: 110, lp: 900 }); thud(15.75); thud(15.85);
  for (let x = 18.0; x < 19.0; x += .15) noise(x, .1, .03, 5000, 'highpass'); tone('sine', 660, 22.3, .2, .05); tone('sine', 990, 22.45, .3, .05); thud(22.9); crowdS(22.5, 23.7, .08);
  for (let x = 24; x < 29; x += 1.1) noise(x, .5, .02, 2500, 'bandpass'); thud(29.5); tone('sawtooth', 150, 29.6, .5, .03, { fEnd: 90, lp: 700 });
  steps(32.3, 33.0, .3, .05); tone('square', 300, 32.9, .05, .04); thud(33.55);
  steps(34.1, 35.8, .11, .14); noise(35.85, .5, .05, 600, 'bandpass'); tone('sine', 200, 35.9, .4, .03); tone('sawtooth', 110, 36.4, .3, .04, { lp: 500 });
  noise(37.4, .4, .08, 900); tone('sawtooth', 110, 37.7, .3, .04, { lp: 500 }); for (let x = 38.5; x < 39.6; x += .12) noise(x, .08, .05, 1200, 'bandpass'); tone('sawtooth', 110, 39.0, .3, .04, { lp: 500 });
  tone('sawtooth', 55, 39.8, 1.7, .05, { fEnd: 90, lp: 300 }); riser(40.3, 1.1); fartH(41.48, 1.4, 46, 1.25); boom(41.55, true);
  noise(43.4, 1.0, .05, 500, 'bandpass'); boom(44.5, false); thud(44.5); tone('square', 600, 44.55, .1, .06, { lp: 2000 });
  tone('sine', 900, 45.75, .5, .05, { fEnd: 400 }); pop(46.25, true); harp(72, 46.3); harp(76, 46.5); harp(79, 46.7);
  tone('sine', 110, 47.5, 5.5, .05); for (let x = 48.8; x < 50; x += .8) { tone('sine', 140, x, .5, .03, { fEnd: 90 }); }
  for (let x = 50.2; x < 53; x += .3) tone('square', 1000 + hash(x) * 600, x, .02, .012);
  alarmS(53.3, 55.5); tone('sawtooth', 70, 54.0, .6, .04, { lp: 400 });
  phonk(56.2, 60.0, { bpm: 140, root: 41, mel: MEL1 }); kaching(56.3);
}
