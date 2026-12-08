// ===== TEKNE =====
const boat = new THREE.Group(); scene.add(hid(boat)); const gaugeC = kCan(128, 96);
{ const HW = C('#f4f4f4'), HR = C('#d63a3a');
  block(boat, HW, 3.6, .6, 1.8, -.2, .1, 0); const bw = block(boat, HW, 1.27, .6, 1.27, 1.6, .1, 0); bw.rotation.y = Math.PI / 4; block(boat, HR, 3.62, .12, 1.82, -.2, .28, 0); const bw2 = block(boat, HR, 1.29, .12, 1.29, 1.6, .28, 0); bw2.rotation.y = Math.PI / 4;
  block(boat, C('#c8b08a'), 3.4, .05, 1.5, -.3, .42, 0); block(boat, HW, 3.6, .28, .1, -.2, .58, .86); block(boat, HW, 3.6, .28, .1, -.2, .58, -.86); block(boat, HW, .1, .28, 1.8, -1.98, .58, 0);
  const ws = block(boat, new THREE.MeshLambertMaterial({ color: '#9fdcff', transparent: true, opacity: .5 }), .05, .45, 1.5, .95, .85, 0); ws.rotation.z = .35;
  block(boat, C('#333'), .45, .5, .5, .55, .67, -.45); plane(boat, new THREE.MeshBasicMaterial({ map: gaugeC.t }), .4, .3, .32, .78, -.45, -Math.PI / 2);
  block(boat, C('#2e86de'), .6, .35, 1.3, -1.3, .6, 0); block(boat, C('#555'), .4, .9, .4, -2.25, .45, 0); block(boat, C('#222'), .5, .35, .5, -2.25, .95, 0); block(boat, C('#888'), .1, .5, .1, -2.25, -.2, 0);
  const lb = pixTex(128, 40, g => { g.fillStyle = '#d63a3a'; g.fillRect(0, 0, 128, 40); g.fillStyle = '#fff'; g.font = '900 28px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BRO 🚤', 64, 22); }, true); plane(boat, new THREE.MeshBasicMaterial({ map: lb }), 1.2, .38, 0, .1, .91); }
const trl = new THREE.Group(); scene.add(hid(trl)); block(trl, C('#444'), 4.2, .12, 1.4, 0, .45, 0); [[-1.2, .8], [-1.2, -.8], [1.0, .8], [1.0, -.8]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, .2, 12), C('#151515')); w.rotation.x = Math.PI / 2; w.position.set(x, .35, z); trl.add(w); });
// olta
const rod = hid(block(scene, C('#5a3a1a'), .04, 1.7, .04, 0, 0, 0)); const lineB = []; for (let i = 0; i < 30; i++) lineB.push(hid(block(scene, new THREE.MeshBasicMaterial({ color: '#f4f4f4' }), .025, .025, .025, 0, 0, 0)));
// köpekbalığı
const shk2 = new THREE.Group(); scene.add(hid(shk2)); let shJaw;
{ const SG = C('#7f8c99'), SW = C('#eef2f5'); block(shk2, SG, 3.0, .9, 1.0, 0, 0, 0); block(shk2, SW, 2.8, .3, .9, .1, -.33, 0); block(shk2, SG, .8, .7, .8, 1.8, .05, 0); const df = block(shk2, SG, .7, .9, .12, -.1, .75, 0); df.rotation.z = -.4;
  const tf = block(shk2, SG, .5, 1.3, .12, -1.75, .2, 0); tf.rotation.z = .5; [-1, 1].forEach(s => { const pf = block(shk2, SG, .6, .1, .5, .5, -.35, s * .6); pf.rotation.x = s * .4; block(shk2, C('#111'), .02, .12, .12, 1.95, .2, s * .41); });
  shJaw = new THREE.Group(); shJaw.position.set(1.4, -.15, 0); shk2.add(shJaw); block(shJaw, SG, .9, .2, .7, .5, -.1, 0); for (let i = 0; i < 5; i++) { block(shk2, SW, .08, .12, .08, 1.55 + i * .12, -.25, .3); block(shk2, SW, .08, .12, .08, 1.55 + i * .12, -.25, -.3); } }
// deniz
const seaG = new THREE.Group(); seaG.position.set(SEX, 0, 0); scene.add(hid(seaG)); const seaM2 = new THREE.MeshLambertMaterial({ color: '#2f8fd8' });
block(seaG, seaM2, 3000, .3, 3000, 0, -.15, 0); block(seaG, C('#5a8a5a'), 40, 5, 10, 300, 0, -260); block(seaG, C('#6a9a6a'), 18, 9, 10, 290, 0, -262);
const foamT = []; for (let i = 0; i < 90; i++) foamT.push(hid(block(scene, new THREE.MeshBasicMaterial({ color: '#e8f6ff', transparent: true, opacity: .75 }), 1.2 + hash(i) * 2.4, .04, .18, 0, .02, 0)));
const spray = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), bM('#ffffff')); scene.add(m); spray.push(hid(m)); }
const sparkS = []; for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#ffe08a' })); scene.add(s); sparkS.push(hid(s)); }
// ===== PLAJ =====
const bch = new THREE.Group(); bch.position.set(BHX, 0, 0); scene.add(hid(bch));
const sandT2 = pixTex(16, 16, (g, w, h) => noisy(g, w, h, [236, 210, 150], 26)); sandT2.wrapS = sandT2.wrapT = THREE.RepeatWrapping; sandT2.repeat.set(30, 8);
{ block(bch, L(sandT2), 120, .4, 30, 0, -.2, 15); block(bch, seaM2, 600, .3, 300, 0, -.13, -150); for (let i = 0; i < 3; i++) block(bch, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .8 }), 120, .04, .25, 0, .04, -.2 - i * .9);
  [[-5, 7, '#e74c3c'], [5.5, 8, '#2e86de'], [-9, 10, '#f1c40f'], [9, 4.5, '#9b59b6']].forEach(([x, z, c]) => { block(bch, C('#eeeeee'), .07, 2.6, .07, x, 1.3, z); const cn = new THREE.Mesh(new THREE.ConeGeometry(1.5, .6, 8), C(c)); cn.position.set(x, 2.65, z); bch.add(cn); block(bch, C(c), 1.0, .02, 1.8, x + 1.2, .01, z + .3); });
  [[-12, 12], [12, 13], [-16, 7]].forEach(([x, z]) => { for (let k = 0; k < 6; k++) block(bch, C('#8b5a2b'), .25, .55, .25, x + k * .06, .27 + k * .52, z); for (let k = 0; k < 5; k++) { const lf = block(bch, C(k % 2 ? '#2e9d4f' : '#3cb85a'), 1.6, .08, .4, x + .3 + Math.cos(k * 1.26) * .7, 3.25, z + Math.sin(k * 1.26) * .7); lf.rotation.y = -k * 1.26; lf.rotation.z = .25; } }); }
const ppl = []; const PC = ['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71', '#ff8ac8', '#e67e22', '#1abc9c'], PS = ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'];
for (let i = 0; i < 14; i++) { const g = new THREE.Group(); const a = i / 14 * Math.PI * 1.1 + Math.PI * -.05; const r = 6 + hash(i * 3) * 4; g.position.set(BHX + Math.cos(a) * r * 1.3 - 1, 0, 4 + Math.sin(a) * r * .7 + 1.5); scene.add(hid(g)); const sh = C(PC[i % 8]);
  block(g, C(PS[i % 4]), .44, .5, .26, 0, .25, 0); block(g, sh, .5, .6, .3, 0, .8, 0); block(g, C(PS[(i + 1) % 4]), .42, .42, .42, 0, 1.32, 0); block(g, C(['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i % 4]), .44, .12, .44, 0, 1.54, 0); block(g, C('#111'), .3, .06, .02, 0, 1.35, .22);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, C(PS[i % 4]), .16, .55, .16, 0, -.25, 0); block(aR, C(PS[i % 4]), .16, .55, .16, 0, -.25, 0); g.userData = { aL, aR }; ppl.push(g); }
// tablet
const tab = new THREE.Group(); scene.add(hid(tab)); const tabC = kCan(160, 100); block(tab, C('#222'), .5, .34, .03, 0, 0, 0); { const m = new THREE.MeshBasicMaterial({ map: tabC.t, side: THREE.DoubleSide }); plane(tab, m, .46, .3, 0, 0, .017); plane(tab, m, .46, .3, 0, 0, -.017, Math.PI); }
// tekne hareketi (önceden hesap)
const BXT = []; { const sp = t => t < 2.7 ? 12 : t < 6.6 ? 0 : t < 9.4 ? 14 * (1 - seg(t, 8.6, 9.4)) : t < 16.64 ? 0 : t < 19.62 ? 9 : t < 38.05 ? .35 : 6 + Math.min(34, (t - 38.05) * 22); let x = 0; for (let i = 0; i <= 3000; i++) { BXT.push(x); x += sp(i * .02) * .02; } }
const bxAt = t => { const i = clamp(t / .02, 0, 2999); const i0 = Math.floor(i); return lerp(BXT[i0], BXT[i0 + 1], i - i0); };
