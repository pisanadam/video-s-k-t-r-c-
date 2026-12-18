CAPS_PLACEHOLDER
const GLS = 4.4, SWG = 5.8, CPS = 7.2, SAY = 10.44, START = 17.06, JUMP = 18.58, FLIP = 19.78, COMBO = 20.98, KILL = 23.7, NOOB = 26.02, AURA = 28.24, ROSE = 30.36, ENDC = 32.3, ASH = 999;
const FARTS = []; const SB = [];
const STAMPS2 = [[GLS + .1, 'AURA +1000 😎', '#c070ff'], [SWG + .1, 'SWOOSH ⚔️', '#bfe8ff'], [CPS + .3, '20 CPS 🖱️🖱️', '#ffffff'], [11.44, 'HT5 🏆', '#ffd84a'], [13.24, 'DÜNYANIN EN İYİSİ 👑', '#ffd84a'], [15.14, 'KİMSE YENEMEZ 💪', '#ff5a5a'], [START + .1, 'MAÇ BAŞLADI ⚔️', '#ff5a5a'], [FLIP + .1, 'TAKLA x3 🤸', '#ffd84a'], [COMBO + .2, 'EFSANE KOMBO...', '#c070ff'], [KILL + .02, 'TEK VURUŞ ☝️', '#ff3b3b'], [NOOB + .9, 'İLK GÜNÜ 🐣', '#ffd23a'], [AURA + .5, 'AURA: 0 📉', '#9ab'], [ROSE + .4, '🥀', '#ffffff']];
const efe = makeChar({ skin: '#e0b08c', hair: '#111111', shirt: '#1a1a1a', sleeve: '#1a1a1a', pants: '#2a2a2a', shoe: '#d0001a', eye: '#2a1a10' }); all.push(efe);
const noob = makeChar({ skin: '#f2cba8', hair: '#e87a2a', shirt: '#ffd23a', sleeve: '#ffd23a', pants: '#777777', shoe: '#444444', eye: '#2a6bd0', bangs: true }); all.push(noob);
block(efe.head, C('#d0001a'), .53, .08, .53, 0, .4, 0); block(efe.body, C('#d0001a'), .52, .1, .27, 0, 1.0, 0);
const eSh = hid(new THREE.Group()); efe.head.add(eSh); block(eSh, new THREE.MeshLambertMaterial({ color: '#050505' }), .54, .11, .04, 0, .25, .27); block(eSh, new THREE.MeshBasicMaterial({ color: '#ffffff' }), .07, .03, .01, -.15, .28, .295); block(eSh, new THREE.MeshBasicMaterial({ color: '#ffffff' }), .07, .03, .01, .13, .28, .295);
const eShF = hid(new THREE.Group()); scene.add(eShF); block(eShF, new THREE.MeshLambertMaterial({ color: '#050505' }), .54, .11, .04, 0, 0, 0);
const swd = hid(new THREE.Group()); efe.armR.add(swd); swd.position.set(0, -.72, .05); { block(swd, C('#5a3a1a'), .06, .2, .06, 0, .02, 0); block(swd, C('#ffd23a'), .3, .06, .08, 0, -.1, 0); block(swd, new THREE.MeshLambertMaterial({ color: '#cfe8ff', emissive: '#2a5a9a' }), .1, .95, .04, 0, -.6, 0); block(swd, new THREE.MeshLambertMaterial({ color: '#cfe8ff', emissive: '#2a5a9a' }), .05, .1, .04, 0, -1.12, 0); }
const stk = hid(new THREE.Group()); noob.armR.add(stk); stk.position.set(0, -.72, .05); block(stk, C('#8a5a2a'), .06, .6, .06, 0, -.2, 0);
const wros = hid(new THREE.Group()); scene.add(wros); { block(wros, C('#4a5a2a'), .03, .5, .03, 0, 0, 0); const b = new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), C('#5a1020')); b.position.set(.05, .26, 0); wros.add(b); block(wros, C('#4a5a2a'), .1, .02, .05, .04, .05, 0); }
// ===== GÖKADA PVP =====
const isl = mkSet(16);
{ const GT = pixTex(32, 32, g => { for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { const v = hash(x * 31 + y * 7); g.fillStyle = v < .33 ? '#4fa83a' : v < .66 ? '#5cb846' : '#47993a'; g.fillRect(x, y, 1, 1); } });
  const DT = pixTex(16, 16, g => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const v = hash(x * 13 + y * 29); g.fillStyle = v < .4 ? '#8a5a35' : v < .8 ? '#7a4e2e' : '#6a7070'; g.fillRect(x, y, 1, 1); } });
  GT.wrapS = GT.wrapT = DT.wrapS = DT.wrapT = THREE.RepeatWrapping; GT.repeat.set(4, 6); DT.repeat.set(4, 2);
  const top = new THREE.Mesh(new THREE.BoxGeometry(9, .5, 14), [L(DT), L(DT), L(GT), L(DT), L(DT), L(DT)]); top.position.y = -.25; isl.add(top);
  [[7, 1.4, 11, -1.2], [5, 1.6, 8, -2.7], [3, 2, 4.5, -4.5], [1.2, 2, 2, -6.4]].forEach(([w, h, d, y]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), L(DT)); m.position.y = y; isl.add(m); });
  [[-3.2, 4.5], [3.0, -4.8], [-3.0, -5.2]].forEach(([x, z]) => { block(isl, C('#6b4423'), .4, 2.0, .4, x, 1.0, z); block(isl, C('#2f8f2a'), 1.8, 1.4, 1.8, x, 2.4, z); block(isl, C('#3fa03a'), 1.0, .7, 1.0, x, 3.4, z); });
  for (let k = 0; k < 14; k++) { const c = new THREE.Mesh(new THREE.BoxGeometry(3 + hash(k) * 5, .8, 2 + hash(k * 3) * 3), new THREE.MeshLambertMaterial({ color: '#ffffff', transparent: true, opacity: .85 })); c.position.set((hash(k * 5) - .5) * 60, -8 - hash(k * 7) * 18, (hash(k * 9) - .5) * 60); isl.add(c); }
  block(isl, C('#8a5a2a'), 1.4, .12, 1.4, 0, .06, 2.5); block(isl, C('#ffd23a'), .4, .14, .4, 0, .07, 2.5); }
