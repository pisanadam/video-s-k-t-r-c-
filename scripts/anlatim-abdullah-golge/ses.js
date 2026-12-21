  harp(72, .9); harp(76, 1.05); harp(79, 1.2); tone('sine', 500, 2.0, .5, .06, { fEnd: 250 }); tone('sine', 300, 3.5, .35, .1, { fEnd: 1100 }); steps(4.25, 8.6, .16, .5); noise(4.3, .3, .1, 500);
  for (let x = 8.7; x < 10.6; x += .35) { kik(x); tone('triangle', [523, 659, 784, 659][Math.round((x - 8.7) / .35) % 4], x + .1, .2, .07); tone('triangle', [262, 330][Math.round((x - 8.7) / .35) % 2], x, .18, .06); }
  motor(10.65, 11.8, 60, .1); tone('square', 420, 10.75, .16, .06); tone('square', 420, 10.98, .16, .06); steps(10.7, 12.6, .16, .4);
  for (let x = 11.9; x < 13.1; x += .2) { noise(x, .08, .12, 1200, 'bandpass'); tone('sine', 350 + (x - 11.9) * 350, x, .1, .06); } for (let x = 13.4; x < 14.6; x += .45) noise(x, .25, .07, 800, 'bandpass'); riser(14.5, .95);
  noise(18.2, .2, .14, 2200, 'bandpass'); noise(18.55, .25, .16, 2400, 'bandpass'); tone('sine', 300, 19.5, 1.4, .08, { fEnd: 120, vib: 20 }); tone('sine', 1300, 21.05, .45, .08, { fEnd: 300 }); thud(21.5); boom(21.5, true);
  for (const x of [22.8, 23.3, 23.8, 24.2]) noise(x, .28, .16, 3000, 'bandpass'); tone('sine', 300, 24.8, .5, .1, { fEnd: 1000 }); tone('sawtooth', 220, 25.4, .5, .05, { fEnd: 150, lp: 800 }); steps(26.6, 29, .35, .5); for (let x = 26.7; x < 29; x += .35) tone('triangle', [392, 494, 587, 494][Math.round((x - 26.7) / .35) % 4], x, .15, .04);
  thud(29.2); kaching(ASH1); boom(ASH1 + 1.45, false);
