CAPS_PLACEHOLDER
const FART = 5.25, SPIN = 8.8, STOP = 11.6, KAZ = 12.8, CRK = 15.34, FOAM = 17.16, SAY = 21.1, ASH = 23.2, ENDC = 25.0;
const FARTS = [FART]; const SB = [];
const STAMPS2 = [[3.1, 'VIZZZZ ✂️', '#ffffff'], [FART + .3, 'OSSSSS 💨🤢', '#9ccf5a'], [SPIN + .3, 'KOLTUK DÖNÜYOR 🌀', '#3bd1ff'], [KAZ + .1, 'ORTASI KAZINDI 😱', '#ff8ac8'], [CRK + .05, 'AYNA ÇATLADI 💥', '#ffffff'], [FOAM + .2, 'KÖPÜK YAĞMURU 🫧', '#bfe8ff'], [ASH + .85, 'HELİKOPTER 🚁😎', '#ffd84a']];
// ===== BERBER =====
const brb = mkSet(15); const mirM = []; let mirP, pole;
{ const CK = pixTex(64, 64, g => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { g.fillStyle = (x + y) % 2 ? '#1a1a1a' : '#f2f2f2'; g.fillRect(x * 4, y * 4, 4, 4); } });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshLambertMaterial({ map: CK })); fl.rotation.x = -Math.PI / 2; brb.add(fl);
  const WM = C('#8fd8cc'); block(brb, WM, 12, 4, .1, 0, 2, -3.2); block(brb, WM, .1, 4, 12, -5, 2, 0); block(brb, WM, .1, 4, 12, 5, 2, 0); block(brb, C('#f4f0e8'), 12, .1, 12, 0, 4, 0);
  block(brb, C('#ffffff'), 12, .6, .12, 0, .3, -3.12);
  block(brb, C('#f4f4f4'), 4.4, .9, .6, 0, .45, -2.85); block(brb, C('#c8a060'), 4.5, .06, .65, 0, .92, -2.85);
  for (let k = 0; k < 7; k++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.06, .07, .3, 10), C(['#3bd1ff', '#ff5a7a', '#7dff5a', '#ffd84a', '#c070ff', '#ff8a2a', '#3a6ad0'][k])); b.position.set(-1.9 + k * .22, 1.1, -2.85); brb.add(b); }
  const bw = new THREE.Mesh(new THREE.CylinderGeometry(.2, .15, .14, 16), C('#eeeeee')); bw.position.set(1.3, 1.02, -2.8); brb.add(bw); const fm = new THREE.Mesh(new THREE.SphereGeometry(.18, 12, 8), C('#ffffff')); fm.scale.y = .6; fm.position.set(1.3, 1.1, -2.8); brb.add(fm);
  block(brb, C('#222'), .5, .08, .2, .4, .98, -2.8); block(brb, C('#999'), .08, .08, .3, -.3, .98, -2.75);
  const MT = (crk) => pixTex(160, 100, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#dff4ff'); gr.addColorStop(1, '#9fc4d8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.55)'; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(20 + k * 22, 0); g.lineTo(36 + k * 22, 0); g.lineTo(6 + k * 22, h); g.lineTo(-10 + k * 22, h); g.fill(); }
    if (crk) { g.strokeStyle = '#33414a'; g.lineWidth = 2; const cx = 90, cy = 45; for (let k = 0; k < 11; k++) { const a = k / 11 * 6.28 + hash(k) * .4; g.beginPath(); g.moveTo(cx, cy); let x = cx, y = cy; for (let s = 0; s < 4; s++) { x += Math.cos(a + (hash(k * 7 + s) - .5) * .7) * 18; y += Math.sin(a + (hash(k * 5 + s) - .5) * .7) * 18; g.lineTo(x, y); } g.stroke(); } for (let r = 12; r < 40; r += 13) { g.beginPath(); for (let k = 0; k <= 11; k++) { const a = k / 11 * 6.28; g.lineTo(cx + Math.cos(a) * r * (1 + hash(k + r) * .3), cy + Math.sin(a) * r * (1 + hash(k + r) * .3)); } g.stroke(); } } }, true);
  mirM.push(new THREE.MeshBasicMaterial({ map: MT(false) }), new THREE.MeshBasicMaterial({ map: MT(true) }));
  block(brb, C('#c8a040'), 3.4, 1.9, .06, 0, 2.05, -3.14); mirP = plane(brb, mirM[0], 3.2, 1.7, 0, 2.05, -3.1);
  plane(brb, lbl('BERBER', 512, 128, '#d0001a', '#ffffff', '900 92px "DejaVu Sans",sans-serif'), 2.2, .55, 0, 3.45, -3.13);
  const PT = pixTex(32, 32, g => { for (let y = -32; y < 64; y++) { g.fillStyle = ['#d0001a', '#ffffff', '#2a5ad0', '#ffffff'][((Math.floor((y + 64) / 4)) % 4)]; g.save(); g.translate(0, y); g.transform(1, -.5, 0, 1, 0, 0); g.fillRect(0, 0, 32, 1.2); g.restore(); } });
  pole = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, 1.3, 20), new THREE.MeshLambertMaterial({ map: PT })); pole.position.set(-3.4, 2.0, -3.0); brb.add(pole); block(brb, C('#c8c8c8'), .4, .14, .4, -3.4, 2.72, -3.0); block(brb, C('#c8c8c8'), .4, .14, .4, -3.4, 1.28, -3.0);
  [3.0, 3.8].forEach(x => { block(brb, C('#2a2a2a'), .7, .1, .6, x, .5, 1.0); block(brb, C('#2a2a2a'), .7, .7, .1, x, .85, 1.3); block(brb, C('#555'), .06, .5, .06, x, .25, 1.0); });
  block(brb, C('#6b4a2a'), .5, .6, .5, -4.2, .3, 1.8); block(brb, C('#3f9a3a'), .8, 1.0, .8, -4.2, 1.1, 1.8);
  for (let k = 0; k < 30; k++) block(brb, C(k % 2 ? '#2a1a0e' : '#3a2410'), .08 + hash(k) * .1, .01, .03, (hash(k * 3) - .5) * 2.2, .01, -1.2 + (hash(k * 5) - .5) * 1.6).rotation.y = hash(k * 7) * 3; }
const bch = hid(new THREE.Group()); scene.add(bch);
{ const R = C('#d0001a'), M = C('#cfd6dd'); const ped = new THREE.Mesh(new THREE.CylinderGeometry(.08, .35, .3, 16), M); ped.position.y = .15; bch.add(ped);
  block(bch, M, .1, .2, .1, 0, .35, 0); block(bch, R, .72, .14, .62, 0, .42, .05); block(bch, R, .72, .85, .14, 0, .9, -.25); block(bch, R, .5, .22, .14, 0, 1.42, -.25);
  block(bch, M, .08, .06, .5, -.4, .7, .05); block(bch, M, .08, .06, .5, .4, .7, .05); block(bch, R, .1, .06, .5, -.4, .76, .05); block(bch, R, .1, .06, .5, .4, .76, .05); block(bch, M, .5, .05, .2, 0, .18, .45); }
const cape = hid(block(sen.body, C('#3a6ad0'), .64, .72, .36, 0, 1.12, 0)); const stripe = hid(block(sen.head, C('#c98e6a'), .15, .03, .52, 0, .505, 0));
const clip = hid(new THREE.Group()); osman.armR.add(clip); clip.position.set(0, -.74, .05); { block(clip, C('#222'), .12, .3, .1, 0, 0, 0); block(clip, C('#cfd6dd'), .14, .04, .11, 0, -.16, 0); }
const foamH = hid(new THREE.Group()); osman.head.add(foamH); { for (let k = 0; k < 5; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.16, 10, 8), C('#ffffff')); m.position.set((k - 2) * .1, .66 + (k % 2) * .06, (hash(k) - .5) * .2); foamH.add(m); } }
