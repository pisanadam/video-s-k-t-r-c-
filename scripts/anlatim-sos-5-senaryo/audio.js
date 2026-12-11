  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const motor = (a, b, f, v) => { for (let x = a; x < b; x += .1) tone('sawtooth', f + hash(x) * 6, x, .12, v, { lp: 500 }); };
  const zap = s => { for (let x = 0; x < .25; x += .03) tone('square', 900 + hash(s + x) * 1500, s + x, .03, .06, { lp: 5000 }); noise(s, .25, .12, 3000, 'highpass'); };
  for (let x = .2; x < 2.0; x += .12 + hash(x) * .2) noise(x, .06, .02, 3500, 'highpass');
  // 1: sakız balonu
  for (let x = 6.4; x < 8.6; x += .35) tone('sine', 260 + (x - 6.4) * 90, x, .3, .03, { fEnd: 300 + (x - 6.4) * 90, vib: 8 });
  riser(8.7, .8, .05); [14.24].forEach(x => { boom(x, true); noise(x, .3, .3, 2500, 'bandpass'); }); thud(14.64);
  // 2: kalem
  pop(17.58); for (let x = 22.12; x < 24.9; x += .09) tone('square', 300 + (x - 22.12) * 120, x, .06, .02, { lp: 1400 });
  // 3: biber ateşi
  pop(26.86); for (let x = 27.86; x < 32.6; x += .1) noise(x, .14, .07 * (x < 32 ? 1 : 1 - (x - 32) / .6), 700 + hash(x) * 900, 'bandpass');
  for (let x = 32.0; x < 33.4; x += .08) noise(x, .12, .06, 5000, 'highpass');
  // 4: sandalye
  steps(35.6, 36.4, .2, .4); for (let x = 40.28; x < 41.28; x += .12) tone('sawtooth', 160 + hash(x) * 60, x, .1, .03, { lp: 900 }); pop(41.28); thud(41.78); thud(41.86);
  // kapı + doktor koşusu
  [13.24, 21.72, 31.6, 39.88].forEach(x => { noise(x - .2, .2, .08, 600, 'bandpass'); thud(x - .15); for (let k = 0; k < 6; k++) noise(x + k * .11, .06, .1, 1500, 'bandpass'); });
  // SOS düğmeleri
  [12.22, 20.8, 30.68, 38.96].forEach(x => { for (let k = 0; k < 3; k++) tone('square', 1200, x + k * .12, .08, .05, { lp: 4000 }); });
  boom(49.86, false); for (let k = 0; k < 6; k++) tone('square', 1200, 49.86 + k * .1, .08, .06, { lp: 4000 });
  // 5: siren, duvar
  for (let x = 50.2; x < 51.48; x += .6) { const v = .03 + .04 * (x - 50.2) / 1.28; tone('square', 960, x, .3, v, { lp: 3000 }); tone('square', 720, x + .3, .3, v, { lp: 3000 }); }
  boom(51.48, true); thud(51.48); for (let x = 51.48; x < 52.78; x += .07) noise(x, .1, .12 * (1 - (x - 51.48) / 1.3), 600 + hash(x) * 1500, 'bandpass');
  for (let x = 51.58; x < 55.6; x += .6) { tone('square', 960, x, .3, .022, { lp: 3000 }); tone('square', 720, x + .3, .3, .022, { lp: 3000 }); }
  steps(51.9, 54.0, .18, .6); [53.1, 53.25].forEach(x => { thud(x); noise(x, .25, .15, 1200, 'bandpass'); });
  kaching(58.92); harp(72, 59.02); harp(76, 59.17); harp(79, 59.32); harp(84, 59.47); boom(61.0, false);
}
