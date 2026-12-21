CAPS_PLACEHOLDER
const KFIND = 2.9, KWEAR = 4.28, KCAPE = 6.4, MIRR = 7.9, KSHOUT = 9.44, STRT = 10.8, CATS = 12.28, JUMP = 15.7, FLOP = 16.52, LAUGH = 18.24, FART = 20.56, ROCK = 23.28, CATG = 26.72, CIRC = 28.14, CLAP = 30.46, MOMK = 32.48, SAY = 33.7, ASH = 38.35, ENDC = 39.8;
const FARTS = [FART]; const SB = [STRT];
const STAMPS2 = [[.8, 'KIRMIZI KİLOT 🩲', '#ff4a4a'], [4.8, 'PANTOLONUN ÜSTÜNE 👖', '#ffffff'], [6.9, 'HAVLU PELERİN 🦸', '#3bd1ff'], [9.6, 'KİLOT ADAM 🩲🦸', '#ff4a4a'], [13.5, 'MİYAV 🐈😿', '#ffd84a'], [16.9, 'KAPAKLANDI 🤕', '#ffffff'], [18.5, 'BOHOHOHO 😂', '#ffd84a'], [FART + .3, 'OSSSSS 💨', '#9ccf5a'], [23.6, 'OSURUK ROKETİ 🚀💨', '#9ccf5a'], [27.0, 'KEDİ KURTULDU 🐈✅', '#ffffff'], [30.8, 'ALKIŞ 👏👏👏', '#ffd84a'], [ASH + 1.0, 'KİLOT ADAM 😎🩲', '#ff4a4a']];
// kilot + pelerin (Abdullah'ın üstünde)
const klRed = C('#e01a2a'), klW = C('#ffffff');
const klBand = block(sen.body, klRed, .54, .2, .29, 0, .84, 0); const klStr = block(sen.body, klW, .55, .04, .3, 0, .95, 0);
const klLL = block(sen.legL, klRed, .29, .18, .29, 0, -.08, 0), klLR = block(sen.legR, klRed, .29, .18, .29, 0, -.08, 0);
const klCape = new THREE.Group(); sen.body.add(klCape); klCape.position.set(0, 1.47, -.15); block(klCape, C('#4aa8ff'), .62, 1.05, .03, 0, -.52, 0); block(klCape, klW, .62, .08, .035, 0, -.85, 0); block(klCape, klW, .62, .08, .035, 0, -.2, 0);
const klParts = [klBand, klStr, klLL, klLR];
// ev eşyaları
const klBas = new THREE.Group(); hom.add(klBas); klBas.position.set(-1.0, 0, 2.0); block(klBas, C('#c8a060'), .8, .55, .6, 0, .28, 0); block(klBas, C('#a8803a'), .84, .06, .64, 0, .55, 0); [['#3a7ad0', -.2], ['#f0d040', .15], ['#2ac080', 0]].forEach(([c, x]) => block(klBas, C(c), .3, .12, .3, x, .58, (x * 3) % .2));
const klHeld = new THREE.Group(); scene.add(hid(klHeld)); block(klHeld, klRed, .6, .26, .1, 0, 0, 0); block(klHeld, klW, .62, .05, .11, 0, .12, 0); block(klHeld, klRed, .22, .2, .1, -.2, -.2, 0); block(klHeld, klRed, .22, .2, .1, .2, -.2, 0);
const klTow = new THREE.Group(); scene.add(hid(klTow)); block(klTow, C('#4aa8ff'), .62, .9, .03, 0, 0, 0); block(klTow, klW, .62, .08, .035, 0, -.3, 0);
const klMir = new THREE.Group(); hom.add(klMir); klMir.position.set(-2.0, 0, 3.5); block(klMir, C('#8a5a2a'), 1.0, 2.0, .1, 0, 1.1, 0); block(klMir, new THREE.MeshBasicMaterial({ color: '#cfe6f0' }), .84, 1.84, .02, 0, 1.1, -.06); block(klMir, C('#6a4a1a'), .6, .1, .4, 0, .05, 0);
// sokak (orijinal mahalle)
const st = (x, y, z) => LQ(22, x, y, z);
const klSt = hid(new THREE.Group()); scene.add(klSt); klSt.position.copy(st(0, 0, 0));
block(klSt, C('#5cbf3a'), 60, .1, 60, 0, -.05, 0); block(klSt, C('#555a60'), 60, .02, 3.2, 0, .01, 4.6); block(klSt, C('#ddd'), 60, .03, .12, 0, .02, 4.6);
[[-6, '#e8a060', '#a03a2a'], [-1, '#8ab0e0', '#5a3a2a'], [4.5, '#f0d080', '#2a6a3a'], [10, '#d08ab0', '#5a2a6a']].forEach(([x, w, r]) => { block(klSt, C(w), 4, 3, 3, x, 1.5, 8.5); const rf = block(klSt, C(r), 3.2, 3.2, 3.2, x, 3.2, 8.5); rf.rotation.z = Math.PI / 4; rf.scale.set(2.6, 2.6, 3.2); block(klSt, C('#6a3a1a'), .9, 1.6, .05, x, .8, 6.98); [-1.2, 1.2].forEach(dx => block(klSt, new THREE.MeshBasicMaterial({ color: '#bfe6ff' }), .7, .6, .05, x + dx, 1.9, 6.98)); });
block(klSt, C('#6b4a2a'), .45, 4.4, .45, 4, 2.2, -3); block(klSt, C('#6b4a2a'), 1.6, .22, .22, 3.0, 4.0, -3);
[[4.6, 5.6, -3, 2.6], [3.6, 6.3, -3.2, 1.8], [5.4, 5.2, -2.6, 1.8]].forEach(([x, y, z, s]) => block(klSt, C('#3aa040'), s, s * .8, s, x, y, z));
block(klSt, C('#2f8a2a'), 1.4, 1.0, 1.4, -8, .5, -2); block(klSt, C('#2f8a2a'), 1.2, .9, 1.2, 9, .45, -1);
// uçuş rotası
const klBz = (a, b, c, k) => a.clone().multiplyScalar((1 - k) * (1 - k)).add(b.clone().multiplyScalar(2 * k * (1 - k))).add(c.clone().multiplyScalar(k * k));
const KP0 = new THREE.Vector3(1.5, 0, -.5), KCAT = new THREE.Vector3(2.75, 3.25, -2.3), KLAND = new THREE.Vector3(1.4, 0, .6);
function klPath(tt) { const sm = x => x * x * (3 - 2 * x);
  if (tt < 21.0) return KP0.clone();
  if (tt < ROCK) return KP0.clone().add(new THREE.Vector3(0, .7 * sm(seg(tt, 21.0, ROCK)) + .05 * Math.sin(tt * 30), 0));
  if (tt < 25.9) return klBz(new THREE.Vector3(1.5, .7, -.5), new THREE.Vector3(-3, 11, -6), KCAT, sm(seg(tt, ROCK, 25.9)));
  if (tt < CIRC) return KCAT.clone().add(new THREE.Vector3(0, .05 * Math.sin(tt * 4), 0));
  if (tt < 30.3) { const k = seg(tt, CIRC, 30.3); const a0 = Math.atan2(KCAT.z + 3, KCAT.x - 4); const a = a0 - k * 6.283; const r = 1.85 + 2.4 * Math.sin(k * Math.PI); return new THREE.Vector3(4 + Math.cos(a) * r, 3.25 + 1.5 * Math.sin(k * Math.PI), -3 + Math.sin(a) * r); }
  if (tt < 31.4) return KCAT.clone().lerp(KLAND, sm(seg(tt, 30.3, 31.4)));
  return KLAND.clone(); }
