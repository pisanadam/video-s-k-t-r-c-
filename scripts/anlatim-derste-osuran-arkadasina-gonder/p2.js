// ===== SINIF =====
const CRX = GX + 6000;
const clsG = new THREE.Group(); clsG.position.set(CRX, 0, 0); scene.add(hid(clsG));
const wdT = pixTex(16, 16, (g, w, h) => { noisy(g, w, h, [176, 128, 82], 14); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 7, 16, 1); g.fillRect(0, 15, 16, 1); }); wdT.wrapS = wdT.wrapT = THREE.RepeatWrapping; wdT.repeat.set(14, 12);
const wlT = pixTex(16, 16, (g, w, h) => noisy(g, w, h, [236, 226, 196], 8)); wlT.wrapS = wlT.wrapT = THREE.RepeatWrapping; wlT.repeat.set(8, 3);
const boardC = kCan(512, 200);
{ const WM = L(wlT); block(clsG, L(wdT), 14.4, .2, 12.4, 0, -.1, 0); block(clsG, WM, 14.4, 4.4, .2, 0, 2.2, -6.1); block(clsG, WM, .2, 4.4, 12.4, -7.1, 2.2, 0);
  block(clsG, WM, .2, 4.4, 8.3, 7.1, 2.2, -2.05); block(clsG, WM, .2, 4.4, 2.0, 7.1, 2.2, 5.2); block(clsG, WM, .2, 1.4, 2.1, 7.1, 3.7, 3.15); block(clsG, C('#8b5a2b'), .26, .12, 2.2, 7.1, 3.0, 3.15);
  block(clsG, C('#c9b48a'), 14.4, .35, .25, 0, .17, -5.95); // süpürgelik
  block(clsG, C('#5a3a1a'), 6.6, 2.7, .1, 0, 2.3, -5.98); block(clsG, new THREE.MeshBasicMaterial({ map: boardC.t }), 6.2, 2.4, .1, 0, 2.3, -5.92); block(clsG, C('#8b5a2b'), 6.6, .1, .3, 0, .95, -5.85);
  [-4.5, 0, 4.5].forEach(z => block(clsG, new THREE.MeshBasicMaterial({ color: '#bfe6ff' }), .05, 1.8, 2.0, -6.98, 2.4, z));
  block(clsG, C('#7a4a22'), 2.4, .1, 1.1, 2.6, .85, -3.9); block(clsG, C('#7a4a22'), 2.4, .8, .08, 2.6, .45, -4.4);
  const clk = new THREE.Mesh(new THREE.CylinderGeometry(.4, .4, .06, 20), C('#ffffff')); clk.rotation.x = Math.PI / 2; clk.position.set(-4.5, 3.7, -5.98); clsG.add(clk); block(clsG, C('#111'), .04, .3, .02, -4.5, 3.8, -5.93);
  const fl2 = pixTex(256, 64, g => { g.fillStyle = '#e74c3c'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#fff'; g.font = '900 34px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SESSİZ OL! 🤫', 128, 34); }, true); plane(clsG, new THREE.MeshBasicMaterial({ map: fl2 }), 1.8, .45, 4.5, 3.8, -5.98);
  for (let c = -1; c <= 1; c++) for (let r = 0; r < 3; r++) { const x = c * 3.2, z = -2.2 + r * 2.2, DM = C('#c8925a'); block(clsG, DM, 1.9, .08, .75, x, .78, z); block(clsG, C('#a8723a'), 1.9, .6, .05, x, .45, z - .36); block(clsG, C('#555'), .06, .75, .06, x - .9, .37, z + .3); block(clsG, C('#555'), .06, .75, .06, x + .9, .37, z + .3);
    [-.55, .55].forEach(sx => { block(clsG, C('#2e86de'), .45, .06, .45, x + sx, .48, z + .7); block(clsG, C('#2e86de'), .45, .5, .05, x + sx, .75, z + .93); block(clsG, C('#555'), .05, .45, .05, x + sx, .23, z + .7); }); } }
// hoca tebeşir, zil, sinek
const chalk = hid(block(scene, C('#ffffff'), .05, .05, .16, 0, 0, 0));
const zil = new THREE.Group(); scene.add(hid(zil)); { const d = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), C('#d63a3a')); d.rotation.x = -Math.PI / 2; zil.add(d); block(zil, C('#888'), .1, .1, .1, 0, 0, .05); }
const snk = new THREE.Group(); scene.add(hid(snk)); block(snk, C('#111'), .07, .06, .1, 0, 0, 0); const snW = [block(snk, bM('#dfefff'), .1, .01, .06, -.07, .03, 0), block(snk, bM('#dfefff'), .1, .01, .06, .07, .03, 0)]; snW.forEach(m => m.material.opacity = .7);
// öğrenciler
const ppl = []; const PC = ['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71', '#ff8ac8', '#e67e22', '#1abc9c'], PS = ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'];
const SEATZ = []; for (let c = -1; c <= 1; c++) for (let r = 0; r < 3; r++) [-.55, .55].forEach(sx => { if (c === 0 && r === 1) return; SEATZ.push([CRX + c * 3.2 + sx, -2.2 + r * 2.2 + .7]); });
for (let i = 0; i < 14; i++) { const g = new THREE.Group(); scene.add(hid(g)); const sh = C(PC[i % 8]);
  block(g, C('#2c3e50'), .44, .5, .26, 0, .25, 0); block(g, sh, .5, .6, .3, 0, .8, 0); block(g, C(PS[i % 4]), .42, .42, .42, 0, 1.32, 0); block(g, C(['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i % 4]), .44, .12, .44, 0, 1.54, 0); block(g, C('#111'), .06, .06, .02, -.1, 1.36, .22); block(g, C('#111'), .06, .06, .02, .1, 1.36, .22);
  const mo = block(g, C('#5a1a1a'), .14, .04, .02, 0, 1.22, .22);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, sh, .16, .55, .16, 0, -.25, 0); block(aR, sh, .16, .55, .16, 0, -.25, 0); g.userData = { aL, aR, mo, ms: mo.scale.clone() }; ppl.push(g); }
// efekt havuzları
const puf = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), bM('#ffffff')); scene.add(m); puf.push(hid(m)); }
const swd = []; for (let i = 0; i < 10; i++) swd.push(hid(block(scene, new THREE.MeshBasicMaterial({ color: '#7fd0ff' }), .07, .11, .07, 0, 0, 0)));
const sparkS = []; for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#ffe08a' })); scene.add(s); sparkS.push(hid(s)); }
