  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  // stüdyo jingle
  [72, 76, 79, 84].forEach((m, i) => harp(m, .1 + i * .12, .06)); tone('square', 880, .05, .12, .04, { lp: 3000 }); tone('square', 1320, .2, .2, .04, { lp: 3000 });
  // salon
  crowdS(2.3, 7.4, .03); for (let x = 2.8; x < 4.6; x += .33) kik(x); whis(4.4, .35); tone('sine', 300, 5.78, .5, .08, { fEnd: 900 });
  fartH(7.56 + .05, .5, 95, .2); for (let x = 7.56 + .6; x < 19; x += .12) noise(x, .2, .05, 260 + hash(x) * 80, 'bandpass');
  tone('sine', 300, 16.38 + .6, 19 - 16.38 - .6, .05, { fEnd: 1400 }); riser(17.46, 1.5);
  boom(19, true); pop(19); tone('sawtooth', 600, 19.6, .9, .07, { fEnd: 1800, lp: 3000 }); thud(20.46); boom(20.46, false);
  crowdS(20.46, 22.46, .05);
  fartH(10.13, .7, 75, .3); for (let x = 11.8; x < 16.3; x += .09) tone('sawtooth', 210 + Math.sin(x * 9) * 40, x, .1, .012, { lp: 1200 });
  for (let x = 13.9; x < 15.4; x += .45) tone('sawtooth', 160, x, .3, .03, { fEnd: 120, lp: 900 });
  // hastane
  for (let x = 22.82; x < 26.76; x += 1.3) tone('square', 1100, x, .05, .015, { lp: 3000 }); boom(24.52, false);
  for (let x = 27.44; x < 31.06; x += .5) { noise(x, .3, .12, 900 + hash(x) * 400, 'bandpass'); kik(x); }
  // ev
  for (let k = 0; k < 11; k++) { const x = 32.46 + k * (38.06 - 32.46) / 11; noise(x, .08, .1, 3000, 'highpass'); }
  [60, 64, 67, 64, 62, 65, 69, 65].forEach((m, i) => harp(m, 32.06 + i * .75, .03));
  // dönüş
  crowdS(38.68, 49.26, .045); roarS(38.68, 2.5); for (let x = 41.08; x < 42.86; x += .25) kik(x);
  thud(44.4); boom(44.4, false); for (let x = 44.4; x < 45.86; x += .05) noise(x, .08, .06, 1500 + (x - 44.4) * 1500, 'bandpass');
  boom(45.86, true); noise(45.86, .6, .3, 2500, 'bandpass'); thud(47.82); thud(47.82 + .15); thud(47.82 + .3);
  // son
  kaching(52.94); harp(72, 52.94 + .1); harp(76, 52.94 + .25); harp(79, 52.94 + .4); harp(84, 52.94 + .55); boom(55.16, false);
}
