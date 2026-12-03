  const beat = (a, b, v) => { for (let x = a; x < b; x += .5) { tone('sine', 150, x, .3, .3 * v, { fEnd: 45 }); noise(x + .25, .04, .06 * v, 7000, 'highpass'); } };
  const fartH = (s, d, f, v) => { tone('sawtooth', f, s, d, v * .6, { fEnd: f * .7, lp: 700 }); noise(s, d, v * .4, 260, 'bandpass'); for (let x = 0; x < d; x += .07) tone('square', f * (1 + hash(s + x) * .3), s + x, .06, v * .12, { lp: 400 }); };
  const tick = (a, b, g) => { for (let x = a; x < b; x += g) noise(x, .02, .1, 4000, 'bandpass'); };
  const thud = s => { tone('sine', 110, s, .3, .6, { fEnd: 40 }); noise(s, .12, .35, 400); };
  const rumble = (a, b, v) => { for (let x = a; x < b; x += .25) { noise(x, .5, v * (.6 + hash(x) * .4), 140, 'lowpass'); } tone('sine', 38, a, b - a, v * .5, { fEnd: 30 }); };
  const wind = (a, b, v) => { for (let x = a; x < b; x += .3) noise(x, .6, v * (.5 + .5 * Math.sin(x * 2)), 500 + 400 * Math.sin(x * 1.3), 'bandpass'); };
  const moo = s => { tone('sawtooth', 150, s, .9, .12, { fEnd: 115, lp: 600 }); tone('sawtooth', 152, s, .9, .08, { fEnd: 118, lp: 500 }); };
  const blub = s => tone('sine', 300 + hash(s) * 400, s, .08, .08, { fEnd: 900 + hash(s) * 600 });
  // giriş
  boom(.3, false); fartH(1.35, 1.2, 58, 1.2); boom(1.4, false); choir([48, 55, 60, 63], 2.7, 2.3, .05); tone('sine', 300, 4.4, .6, .1, { fEnd: 60 });
  // 1 deprem
  beat(5.2, 8.3, .4); fartH(8.35, 1.5, 54, 1.2); rumble(8.5, 18.6, .5); [9.0, 10.7, 11.4, 12.4, 12.9, 13.3, 13.8].forEach(thud); for (let x = 12.5; x < 18; x += .5) { tone('square', 1100, x, .24, .035, { lp: 3000 }); tone('square', 1400, x + .25, .24, .035, { lp: 3000 }); } boom(15.4, true); kaching(15.4);
  // 2 kasırga
  beat(19.2, 21.9, .4); fartH(21.95, 1.2, 62, 1.1); wind(22.6, 33, .3); riser(22.6, 2.2); moo(27.2); moo(28.1); hiss(29.2, .9); phonk(26.4, 33, { bpm: 130, root: 41, mel: MEL1 });
  // 3 tsunami
  for (let x = 33.2; x < 36; x += .9) noise(x, .8, .05, 900, 'lowpass'); harp(76, 33.4); harp(79, 33.6); fartH(36.15, 1.1, 50, .9); for (let x = 36.2; x < 38.4; x += .09) blub(x);
  for (let x = 38.4; x < 45.3; x += .2) noise(x, .5, .12 + seg(x, 38.4, 40) * .15, 700, 'lowpass'); phonk(39.8, 45.2, { bpm: 130, root: 41, mel: MEL2 }); ohh(42.4); noise(45.1, 1.2, .4, 1500, 'bandpass');
  // 4 kanalizasyon
  tick(47.2, 50, .5); fartH(50.05, 1.2, 66, 1.1); noise(50.1, .8, .3, 2000, 'bandpass'); for (let i = 0; i < 8; i++) { boom(52.3 + i * .13, false); noise(52.3 + i * .13, .6, .15, 2500, 'bandpass'); }
  for (let x = 52.4; x < 55.6; x += .25) noise(x, .4, .08, 3000, 'highpass'); for (let x = 55.8; x < 61; x += .2) noise(x, .45, .1, 2500, 'bandpass'); beat(55.8, 61, .45); ohh(56.4);
  // 5 ay
  for (let x = 61.2; x < 65; x += 1.2) tone('sine', mtof(72 + [0, 3, 7, 10][Math.round(x) % 4]), x, 1.0, .025); fartH(65.15, 2.0, 50, 1.2); tone('sine', 200, 65.2, 2.0, .1, { fEnd: 2200 }); noise(65.2, 2, .2, 900, 'bandpass');
  tone('sine', 90, 67.2, 1.2, .9, { fEnd: 60 }); tone('square', 180, 67.2, .4, .2, { fEnd: 120, lp: 800 }); boom(67.25, true); choir([60, 63, 67, 70], 67.8, 2.4, .05); tone('sine', 900, 68.2, 1.6, .06, { fEnd: 200 }); mumble(70.6, 1.8, 220); ohh(71.4);
  // kapanış
  tone('sine', mtof(64), 74.2, 1.5, .04); squeak(76.4, .5); harp(72, 79.2); harp(76, 79.4); harp(79, 79.6); harp(84, 79.8); kaching(79.2);
}
