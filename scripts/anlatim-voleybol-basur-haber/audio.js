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
  fartH(7.56 + .05, .5, 95, .2); for (let x = 7.56 + .6; x < 12.44; x += .12) noise(x, .2, .05, 260 + hash(x) * 80, 'bandpass');
  tone('sine', 300, 9.82 + .6, 12.44 - 9.82 - .6, .05, { fEnd: 1400 }); riser(10.9, 1.5);
  boom(12.44, true); pop(12.44); tone('sawtooth', 600, 13.04, .9, .07, { fEnd: 1800, lp: 3000 }); thud(13.9); boom(13.9, false);
  crowdS(13.9, 15.9, .05);
  // hastane
  for (let x = 16.26; x < 20.2; x += 1.3) tone('square', 1100, x, .05, .015, { lp: 3000 }); boom(17.96, false);
  for (let x = 20.88; x < 24.5; x += .5) { noise(x, .3, .12, 900 + hash(x) * 400, 'bandpass'); kik(x); }
  // ev
  for (let k = 0; k < 11; k++) { const x = 25.9 + k * (31.5 - 25.9) / 11; noise(x, .08, .1, 3000, 'highpass'); }
  [60, 64, 67, 64, 62, 65, 69, 65].forEach((m, i) => harp(m, 25.5 + i * .75, .03));
  // dönüş
  crowdS(32.12, 42.7, .045); roarS(32.12, 2.5); for (let x = 34.52; x < 36.3; x += .25) kik(x);
  thud(37.84); boom(37.84, false); for (let x = 37.84; x < 39.3; x += .05) noise(x, .08, .06, 1500 + (x - 37.84) * 1500, 'bandpass');
  boom(39.3, true); noise(39.3, .6, .3, 2500, 'bandpass'); thud(41.26); thud(41.26 + .15); thud(41.26 + .3);
  // son
  kaching(46.38); harp(72, 46.38 + .1); harp(76, 46.38 + .25); harp(79, 46.38 + .4); harp(84, 46.38 + .55); boom(48.6, false);
}
