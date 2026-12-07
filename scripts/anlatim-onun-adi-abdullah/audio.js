  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const crowdS = (a, b, v) => { for (let x = a; x < b; x += .4) noise(x, .6, v, 700 + hash(x) * 300, 'bandpass'); };
  const roarS = (s, d) => { for (let x = 0; x < d; x += .2) noise(s + x, .5, .25 * (1 - x / d * .6), 900 + hash(s + x) * 600, 'bandpass'); };
  const whis = (s, d = .5) => tone('square', 2900, s, d, .05, { vib: 30, lp: 6000 });
  const kik = s => { tone('sine', 180, s, .12, .5, { fEnd: 60 }); noise(s, .05, .3, 2000); };
  const drumL = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 120, x, .35, .5 * v, { fEnd: 40 }); if ((x * 2) % 2 === 1) noise(x, .12, .25 * v, 1800, 'bandpass'); noise(x + .25, .03, .05 * v, 8000, 'highpass'); } };
  const horn = (s, f, d, v = .05) => { tone('sawtooth', f, s, d, v, { lp: 1600 }); tone('sawtooth', f * 1.5, s, d, v * .6, { lp: 1600 }); };
  // giriş
  tone('sine', 55, 0, 2.6, .12, { fEnd: 70 }); for (let x = .3; x < 2.5; x += .5) noise(x, .3, .05, 400, 'bandpass'); tone('sine', 880, .4, .2, .03); tone('sine', 880, 1.4, .2, .03);
  riser(1.6, 1.0); boom(2.6, true); horn(2.6, 196, .7, .06); horn(3.0, 262, .9, .06); crowdS(2.6, 3.9, .16);
  drumL(3.9, 26.9, 1);
  for (let x = 3.9; x < 26.9; x += 2) { horn(x, [196, 220, 175, 196][Math.floor(x / 2) % 4], .45, .03); horn(x + 1, [262, 247, 233, 262][Math.floor(x / 2) % 4], .45, .03); }
  harp(72, 5.9); harp(76, 6.1); harp(79, 6.3); kaching(5.95); crowdS(6.0, 7.4, .1);
  harp(74, 8.85); harp(78, 9.05); harp(81, 9.25); for (let x = 8.9; x < 10.5; x += .25) tone('sine', 660 + (x * 7 % 3) * 110, x, .2, .025);
  steps(10.7, 11.35, .12, .12); tone('sawtooth', 55, 11.1, .4, .05, { lp: 300 }); fartH(11.46, 1.3, 48, 1.2); boom(11.5, true); thud(11.75); whis(12.0, .3);
  boom(12.95, true); crowdS(12.95, 14.9, .2); roarS(12.95, 1.8); horn(13.0, 262, .8, .07); horn(13.4, 330, .9, .07); whis(13.2, .6);
  for (let x = 14.9; x < 16.0; x += 1 / 3) thud(x); fartH(16.1, 1.3, 44, 1.2); boom(16.15, true); tone('sine', 300, 16.2, 1.4, .06, { fEnd: 1200 });
  boom(17.7, true); tone('square', 180, 17.7, .3, .08, { lp: 800 }); crowdS(17.7, 19.7, .2); roarS(17.75, 1.6); horn(17.8, 294, .8, .07); horn(18.2, 392, .9, .07);
  choir([60, 64, 67, 72], 19.7, 6.5, .05); crowdS(19.7, 26.9, .12); boom(19.7, true); boom(21.0, false); for (let x = 20.0; x < 26.5; x += 1.3) { tone('sine', 400, x, .5, .03, { fEnd: 1600 }); pop(x + .5, true); }
  crowdS(22.7, 23.8, .22); boom(24.1, true); roarS(24.1, 1.8); kaching(25.3);
  phonk(26.9, 31.0, { bpm: 140, root: 43, mel: MEL1 }); kaching(27.0);
}
