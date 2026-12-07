  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  for (let x = .2; x < 4.5; x += .11) noise(x, .02, .04, 3500, 'highpass'); for (let x = .3; x < 4.5; x += .6) tone('square', 300 + hash(x) * 200, x, .06, .03);
  tone('sine', 900, 2.6, .3, .05); tone('sine', 700, 2.9, .4, .05);
  tone('sawtooth', 70, 5.0, .4, .07, { lp: 400 }); tone('sine', 1320, 7.2, .3, .04); harp(84, 7.3);
  for (let x = 9.2; x < 12.0; x += .11) noise(x, .02, .05, 3500, 'highpass'); for (let x = 9.3; x < 12; x += .45) { tone('square', 200, x, .08, .05, { fEnd: 80 }); noise(x, .06, .1, 900); }
  riser(12.2, 1.1); tone('sine', 200, 12.3, 1.0, .06, { fEnd: 900 });
  boom(13.35, true); thud(13.4); for (let i = 0; i < 4; i++) { thud(13.6 + i * .12); tone('square', 500, 13.6 + i * .12, .08, .04, { fEnd: 150 }); } kaching(14.2);
  for (let x = 15.5; x < 17.4; x += .25) tone('sine', 660 + (x * 7 % 3) * 110, x, .2, .03); choir([62, 66, 69, 74], 15.6, 1.6, .035);
  for (let x = 17.5; x < 19.4; x += .9) tone('sine', 180, x, .5, .02, { fEnd: 150 }); hiss(18.0, .6);
  for (let i = 0; i < 3; i++) tone('sine', 880, 19.6 + i * .35, .25, .05); for (let x = 20.0; x < 26.9; x += 1) tone('sine', 2400, x, .03, .02);
  noise(23.4, .3, .08, 2500, 'bandpass'); tone('sine', 300, 25.2, .5, .05, { fEnd: 200 }); tone('sine', 250, 25.6, .6, .05, { fEnd: 150 });
  tone('sawtooth', 55, 26.94, 2.6, .05, { fEnd: 100, lp: 300 }); riser(28.3, 1.3); for (let x = 27; x < 29.6; x += .5) tone('sine', 1900, x, .12, .02);
  fartH(29.62, 1.3, 46, 1.3); boom(29.67, true);
  for (let x = 31.0; x < 32.3; x += .3) tone('sine', 300, x, .1, .02); fartH(32.4, .5, 38, 1.0); noise(32.4, .3, .3, 300); tone('sine', 1000, 32.45, .9, .07); thud(32.45);
  tone('sine', 1000, 33.5, .6, .05); tone('sine', 1000, 34.85, .6, .05); for (let i = 0; i < 5; i++) noise(35.3 + i * .12, .1, .15, 400);
  ohh(37.0); thud(37.4); for (let x = 37.4; x < 38.3; x += .25) tone('sine', 1500 + hash(x) * 500, x, .12, .03);
  for (let x = 38.4; x < 39.1; x += .07) noise(x, .05, .06, 2000, 'bandpass'); for (let x = 38.9; x < 39.5; x += .05) tone('square', 120, x, .04, .05);
  boom(39.5, true); boom(39.55, false); for (let i = 0; i < 6; i++) thud(39.7 + i * .2);
  for (let x = 40.6; x < 43.6; x += .4) tone('sine', 700, x, .1, .03); riser(42.3, 1.3); boom(43.6, false); fartH(43.62, .6, 60, .8); tone('sawtooth', 200, 43.7, .8, .05, { fEnd: 60, lp: 800 });
  phonk(44.5, 48.5, { bpm: 140, root: 41, mel: MEL1 });
}
