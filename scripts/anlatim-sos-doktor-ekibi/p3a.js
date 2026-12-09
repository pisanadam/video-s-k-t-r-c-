CAPS_PLACEHOLDER
const SWELL = 3.2, JSAY1 = 6.7, SCARED = 9.5, FART = 11.36, BIG = 13.9, POP = 16.88, CEIL = 18.4, SOSO = 20.66, BTN = 23.94, SIREN = 24.5, WALL = 27.3, RUN = 29.4, DSAY = 32.1, JSAY = 34.96, ASH = 37.84, ENDC = 39.8;
const STAMPS2 = [[4.7, 'ŞİŞİYOR 🎈', '#ff5a7a'], [FART + .35, 'OSSSSS 💨', '#9ccf5a'], [POP + .05, 'PATLADIII 💥', '#ff5a7a'], [19.4, 'YAPIŞTI 🕷️', '#ffffff'], [WALL + .05, 'GÜÜM 🧱💥', '#ffd84a']];
const blS = tt => tt < SWELL ? 0 : tt < POP ? .18 + .35 * seg(tt, SWELL, 6.2) + .3 * seg(tt, FART, BIG) + .35 * seg(tt, BIG, POP) : 0;
