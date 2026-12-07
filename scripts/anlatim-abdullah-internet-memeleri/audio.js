  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const vboom = s => { tone('sine', 90, s, 1.1, .9, { fEnd: 38 }); tone('sine', 180, s, .5, .3, { fEnd: 60 }); noise(s, .3, .3, 300); };
  const crowdY = (a, b) => { for (let x = a; x < b; x += .09) tone('sawtooth', 240 + hash(x * 13) * 260, x, .12, .025, { lp: 1500 }); };
  phonk(.2, 4.3, { bpm: 130, root: 43, mel: MEL2 }); keys(.6, 2.6);
  for (let x = 6.3; x < 12.2; x += .45) { tone('square', 523, x, .08, .03, { lp: 3000 }); tone('square', 587, x + .22, .08, .03, { lp: 3000 }); }
  crowdY(8.6, 10.7); vboom(8.6); tone('sine', 196, 11.0, .6, .1);
  phonk(12.4, 19.6, { bpm: 100, root: 38, mel: MEL1 }); noise(12.4, 7.2, .03, 600, 'lowpass'); choir([62, 66, 69], 16.94, 2.6, .03); kaching(17.0);
  tone('sine', 55, 19.7, 6.5, .06, { vib: 2 }); for (let x = 21.4; x < 23.3; x += .25) noise(x, .05, .1, 2500, 'bandpass'); vboom(23.2); vboom(24.75);
  for (let x = 26.6; x < 31.2; x += .5) noise(x, .04, .1, 650, 'bandpass'); [31.28, 32.5].forEach(s => { for (let k = 0; k < 10; k++) tone('square', 880, s + k * .07, .04, .03, { lp: 3000 }); }); tone('sine', 1320, 32.5, .3, .05);
  tone('sine', 220, 34.2, 1.6, .05, { vib: 6 }); [36.14, 37.76, 39.08].forEach((s, i) => { vboom(s); tone('sawtooth', 300 + i * 120, s, .9, .06, { lp: 1800, vib: 7 }); }); noise(39.1, 1.0, .15, 900, 'bandpass');
  phonk(41.2, 47.4, { bpm: 75, root: 36, mel: MEL1 }); noise(41.2, 6.0, .05, 500, 'bandpass'); boom(44.0, true);
  phonk(47.5, 51.85, { bpm: 150, root: 41, mel: MEL2 }); vboom(48.7); vboom(49.65);
  fartH(51.88, 1.4, 38, 1.6); boom(51.9, true); for (let i = 0; i < 9; i++) tone('square', 200 + hash(i) * 1800, 52.95 + i * .05, .05, .05, { lp: 4000 }); noise(52.95, .45, .2, 4000, 'highpass'); tone('sine', 440, 53.4, .5, .05, { fEnd: 110 });
  harp(69, 55.6); harp(72, 55.8); harp(76, 56.0); harp(81, 56.2); kaching(55.6); phonk(55.6, 60.5, { bpm: 130, root: 43, mel: MEL2 });
}
