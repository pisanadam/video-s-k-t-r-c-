CAPS_PLACEHOLDER
const INSIDE = 3.6, CD3 = 6.44, CD2 = 7.31, CD1 = 8.18, FIZZ = 9.0, EXC = 12.9, FART = 15.23, LAUNCH = 16.4, CHASE = 18.4, SPACE = 21.9, MOON = 24.3, LANDM = 25.6, OUT = 26.4, FLAGT = 27.3, UFOT = 28.7, ASAY = 31.45, JSAY = 33.7, ASH = 36.86, ENDC = 38.9;
const STAMPS2 = [[CD3, '3', '#ffd84a'], [CD2, '2', '#ff9a3a'], [CD1, '1', '#ff4a4a'], [10.5, 'YAKIT YOK ⛽', '#ff6b6b'], [FART + .35, 'OSSSSS 💨', '#9ccf5a'], [LAUNCH + .15, 'FIRLADIII 🚀💨', '#9ccf5a'], [FLAGT + .3, 'AY BİZİM 🌕', '#ffd84a']];
const rktY = tt => tt < LAUNCH ? 0 : 3 * Math.pow(tt - LAUNCH, 2) + 2 * (tt - LAUNCH);
