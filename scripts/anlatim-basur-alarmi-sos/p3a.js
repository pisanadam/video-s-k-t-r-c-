CAPS_PLACEHOLDER
const AL1 = 6.7, TURN = 9.0, JSAY1 = 10.64, JSAY1E = 12.8, AL2 = 15.06, SWELL = 16.6, JSAY2 = 19.4, SCARED = 22.2, FART = 24.22, BIG = 26.76, POP = 29.8, CEIL = 31.6, SOSO = 33.4, BTN = 36.1, SIREN = 36.6, WALL = 39.34, RUN = 41.4, DSAY = 45.28, JSAY = 46.8, ASH = 49.6, ENDC = 51.6;
const STAMPS2 = [[3.6, 'TIK TAK 🤫', '#ffffff'], [AL1 + .1, 'BASUR ALARMI 🚨', '#ff3030'], [AL2 + .1, 'ALARM 2 🚨🚨', '#3b8bff'], [SWELL + 1.2, 'ŞİŞİYOR 🎈', '#ff5a7a'], [FART + .35, 'OSSSSS 💨', '#9ccf5a'], [POP + .05, 'PATLADIII 💥', '#ff5a7a'], [CEIL + 1.0, 'YAPIŞTI 🕷️', '#ffffff'], [WALL + .05, 'GÜÜM 🧱💥', '#ffd84a']];
const blS = tt => tt < SWELL ? 0 : tt < POP ? .18 + .35 * seg(tt, SWELL, SWELL + 3) + .3 * seg(tt, FART, BIG) + .35 * seg(tt, BIG, POP) : 0;
