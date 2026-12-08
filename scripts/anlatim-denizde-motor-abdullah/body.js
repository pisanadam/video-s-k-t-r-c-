const GX = 24000, SEX = GX + 6000, BHX = GX - 6000;
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const bM = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false });
const txtS = (g, W, H, bg, lines, col = '#fff') => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; const n = lines.length; lines.forEach(([s, sz], i) => { g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; while (sz > 8 && g.measureText(s).width > W * .92) { sz -= 2; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; } g.lineWidth = sz / 7; g.strokeStyle = 'rgba(0,0,0,.6)'; g.strokeText(s, W / 2, H * (i + .5) / n); g.fillStyle = col; g.fillText(s, W / 2, H * (i + .5) / n); }); };
// ===== KARAKTERLER =====
const jonny = makeChar({ skin: '#f2cba8', hair: '#e8c34a', shirt: '#2f5d9e', sleeve: '#f2cba8', pants: '#2f5d9e', shoe: '#5a3a20', eye: '#2a6bd0', bangs: true }); all.push(jonny);
{ block(jonny.head, C('#d63a3a'), .54, .14, .54, 0, .55, 0); block(jonny.head, C('#d63a3a'), .44, .04, .26, 0, .5, -.36); block(jonny.body, C('#1f3f70'), .52, .04, .27, 0, 1.25, 0); }
const wrn = new THREE.Group(); scene.add(hid(wrn)); block(wrn, C('#9a9a9a'), .06, .45, .04, 0, 0, 0); block(wrn, C('#9a9a9a'), .16, .08, .04, 0, .24, 0);
// ===== TAMİRHANE + BAHÇE =====
const gar = new THREE.Group(); gar.position.x = GX; scene.add(gar); hid(gar);
const conT = pixTex(16, 16, (g, w, h) => noisy(g, w, h, [150, 150, 152], 16)); conT.wrapS = conT.wrapT = THREE.RepeatWrapping; conT.repeat.set(12, 8);
const wallG = pixTex(16, 16, (g, w, h) => { noisy(g, w, h, [120, 136, 156], 10); g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(0, 7, 16, 1); }); wallG.wrapS = wallG.wrapT = THREE.RepeatWrapping; wallG.repeat.set(8, 3);
const signT2 = pixTex(512, 96, g => { g.fillStyle = '#1b2a4a'; g.fillRect(0, 0, 512, 96); g.fillStyle = '#ffd84a'; g.fillRect(6, 6, 500, 84); g.fillStyle = '#b22234'; g.font = '900 52px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BRO AUTO REPAIR', 256, 50); }, true);
const flagT = pixTex(76, 40, g => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#b22234'; g.fillRect(0, i * 40 / 13, 76, 40 / 13 + .5); } g.fillStyle = '#3c3b6e'; g.fillRect(0, 0, 30, 21.5); g.fillStyle = '#fff'; for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) g.fillRect(2 + x * 4.6 + (y % 2) * 2, 2 + y * 4, 1.5, 1.5); }, true);
{ block(gar, L(conT), 60, .2, 50, 0, -.1, 0); const GR = C('#5f9e3f'); block(gar, GR, 30, .04, 14, -8, .01, 19); block(gar, GR, 14, .04, 6, -12, .01, 9);
  const WM = L(wallG); block(gar, WM, 16, 4.6, .2, 0, 2.3, -5); block(gar, WM, .2, 4.6, 10, -8, 2.3, 0); block(gar, WM, .2, 4.6, 10, 8, 2.3, 0);
  block(gar, WM, 4.8, 4.6, .2, -5.6, 2.3, 5); block(gar, WM, 4.8, 4.6, .2, 5.6, 2.3, 5); block(gar, WM, 6.4, 1.2, .2, 0, 4.0, 5);
  plane(gar, L(signT2), 5, .9, 0, 4.0, 5.11); block(gar, C('#3a3f48'), 16.4, .3, 10.4, 0, 4.75, 0);
  block(gar, C('#c9a46a'), 5, 1.8, .06, -3, 2.2, -4.88); for (let i = 0; i < 9; i++) block(gar, C(['#d63a3a', '#999', '#2e86de'][i % 3]), .08, .5 + hash(i) * .3, .04, -5.1 + i * .5, 2.2, -4.82);
  for (let i = 0; i < 4; i++) { const tr = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .26, 16), C('#1a1a1a')); tr.position.set(-6.6, .13 + i * .27, -3.6); gar.add(tr); }
  block(gar, C('#ffffff'), .06, 3.6, .06, -9.5, 1.8, 7); plane(gar, L(flagT), 1.6, .85, -8.7, 3.1, 7.0); plane(gar, L(flagT), 1.6, .85, -8.7, 3.1, 6.99, Math.PI);
  [[-11, 9], [12, 10], [-14, 16], [14, 20], [-6, 22]].forEach(([x, z], i) => { block(gar, C('#6b4a2b'), .4, 1.6, .4, x, .8, z); block(gar, C(i % 2 ? '#3b8f3b' : '#2f7a33'), 2.2, 1.8, 2.2, x, 2.4, z); });
}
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
CAPS_PLACEHOLDER
const GAR = 3.02, WAVE = 6.74, STOP = 9.4, CAST = 12.8, BITE = 14.22, JUMP = 14.9, TOW = 16.64, SNAP = 19.62, AWAY = 20.38, DRIFT = 22.0, FUEL = 24.52, MAHS = 26.44, WORSE = 29.68, TABL = 32.12, BACK = 35.36, FART = 38.05, ZOOM = 40.3, FLY = 42.32, BEACH = 43.4, IMPB = 44.88, NOSE = 45.84, JSAY = 48.26, ENDC = 53.0;
const STAMPS2 = [[GAR + .9, '🔧🚤', '#ffd84a'], [WAVE + .3, 'VIIIIN 🌊', '#7fd0ff'], [CAST + .4, 'FIIIŞ 🎣', '#ffffff'], [JUMP + .1, '🦈😱', '#ff3b3b'], [TOW + .5, 'ÇEKİYOR! 🦈💨', '#7fd0ff'], [SNAP + .02, 'ÇAT! 💥', '#ffd84a'], [AWAY + .7, 'BAY BAY 👋🦈', '#7fd0ff'], [DRIFT + .6, '🌊🌊🌊', '#7fd0ff'], [FUEL + 1.0, 'E ⛽❌', '#ff3b3b'], [FART + .3, 'OSSSSSS 💨', '#9ccf5a'], [ZOOM + .1, '🚀🚤🚀', '#ff8a3a'], [IMPB + .02, 'GÜM! 🏖️', '#ffd84a'], [NOSE + .4, '🤢🤢🤢', '#9ccf5a']];
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-4);
  if (CARD !== null) return renderCard(t);
  el.title.style.top = ''; el.small.style.top = ''; el.title.style.fontSize = ''; el.title.style.transform = ''; el.title.style.color = ''; el.small.style.fontSize = '';
  all.concat([usta]).forEach(c => { c.reset(); c.root.rotation.order = 'YXZ'; c.root.quaternion.identity(); c.root.scale.setScalar(c === osman ? 1.1 : c === usta ? 1.15 : c === hoca ? 1.13 : c === doc ? 1.05 : c === yusuf ? 1.08 : 1); c.head.rotation.set(0, 0, 0); c.root.visible = false; c.body.rotation.set(0, 0, 0); }); parts.forEach(m => m.visible = false);
  sen.body.children[0].scale.set(1, 1, 1);
  big.visible = false; heli.forEach(m => m.visible = false); heliStr.visible = false; pool.visible = false;
  G.forEach(g => g.visible = false); room.visible = false; gM.visible = false; gO.visible = false; G2.visible = false; G2.position.set(OX, 0, 0); bus.visible = false;
  drops.forEach(m => m.visible = false); splats2.forEach(m => m.visible = false); geyser.forEach(m => m.visible = false); pipeSegs.forEach(([m, j]) => { m.visible = false; j.visible = false; }); tipCap.visible = false; flood.visible = false; vPipe.forEach(m => m.visible = false); tramp.visible = false; clouds.forEach(m => m.visible = false);
  amb.visible = false; heliG.visible = false; rope.visible = false; kit.visible = false; simit.visible = false; tube.visible = false; ambGlow.intensity = 0; pink.intensity = 0; glow.visible = false; auraP.forEach(m => m.visible = false);
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false; shades.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.2) contrast(1.06)';
  const A = sen, J = jonny, U = usta; const f8 = Math.floor(t * 8);
  const sc = t < GAR ? 's' : t < WAVE - .1 ? 'g' : t < BEACH ? 's' : 'b';
  boat.visible = true; A.root.visible = J.root.visible = true;
  const onB = (c, lx, lz, yaw) => { boat.updateMatrixWorld(true); c.root.position.copy(boat.localToWorld(V3(lx, .42, lz))); c.root.rotation.y = boat.rotation.y + yaw; };
  const BL = (x, y, z) => { boat.updateMatrixWorld(true); return boat.localToWorld(V3(x, y, z)); };
  let speed = 0;
  // ================= GARAJ =================
  if (sc === 'g') { gar.visible = true; trl.visible = true; lights('#8fd0ff', null, .85, .75, V3(GX + 6, 14, 18), V3(GX, 0, 10)); trl.position.set(GX, 0, 12.5); boat.position.set(GX, .71, 12.5); boat.rotation.set(0, 0, 0);
    A.root.position.set(GX - 2.8, 0, 15.0); J.root.position.set(GX - 1.8, 0, 15.3); A.root.rotation.y = .4; J.root.rotation.y = .2; A.face('happy'); J.face('happy'); if (t > 4.6) { A.armL.rotation.x = A.armR.rotation.x = -1.3 + Math.abs(Math.sin(t * 9)) * .3; J.armL.rotation.x = J.armR.rotation.x = -2.8; J.armL.rotation.z = Math.sin(t * 10) * .3; }
    U.root.visible = true; U.root.position.set(GX + 1.4, 0, 14.0); U.root.rotation.y = t < 4.6 ? Math.PI * .85 : -.2; U.face(t < 4.6 ? 'relaxed' : 'happy'); U.armR.rotation.x = t < 4.6 ? -1.3 + Math.sin(t * 20) * .2 : -2.6; wrn.visible = true; wrn.position.copy(handPos(U, true)); wrn.quaternion.copy(U.root.quaternion);
    if (t < 4.6) sparkS.forEach((s, i) => { const ph = (t * 4 + hash(i)) % 1; s.visible = true; s.position.set(GX + 1.0 + (hash(i * 3) - .5) * ph, .9 + ph * .6, 13.3 + (hash(i * 7) - .3) * ph * .6); s.scale.setScalar(.15 * (1 - ph) + .05); });
    cam.set(GX + 2.8, 2.0, 20.0); look.set(GX - .3, 1.2, 12.8); fov = 54; }
  // ================= DENİZ =================
  if (sc === 's') { seaG.visible = true; lights('#9fd8ff', new THREE.Fog('#c8ecff', 70, 420), .9, .8, V3(SEX + 30, 40, 40), V3(SEX, 0, 0));
    const bx = SEX - 150 + bxAt(t), sp = Math.abs(bxAt(t + .05) - bxAt(t - .05)) / .1; speed = sp; let by = Math.sin(t * 2.3) * .08 + (sp > 5 ? Math.abs(Math.sin(t * 7)) * .12 : 0), pz = sp > 5 ? .08 : 0, rl = Math.sin(t * 1.7) * .04;
    if (t > ZOOM && t < BEACH) { by += Math.abs(Math.sin(t * 3.2)) * 1.3 + (t > FLY ? 2.2 * seg(t, FLY, FLY + .6) : 0); pz = .18; }
    if (t > TOW && t < SNAP) { pz = -.06; rl = Math.sin(t * 9) * .05; }
    boat.position.set(bx, by, 0); boat.rotation.set(rl, 0, pz); const b = boat.position.clone();
    foamT.forEach((m, i) => { m.visible = true; const rx = ((hash(i) * 90 - (bx - SEX)) % 90 + 90) % 90 - 45; m.position.set(bx + rx, .02, (hash(i * 5) - .5) * 70); m.rotation.y = hash(i * 9) * .4; });
    if (sp > 4) spray.forEach((m, i) => { const ph = (t * 2.5 + hash(i)) % 1; const s = i % 2 ? 1 : -1; m.visible = true; const st = i % 4 < 2; const p0 = st ? BL(-2.1, -.1, 0) : BL(1.6, 0, s * .8); m.position.copy(p0).add(st ? V3(-ph * 3 * Math.min(1, sp / 10), ph * .9 - ph * ph * 1.2, s * ph * 1.2) : V3(-ph * 1.5, ph * 1.0 - ph * ph * 1.4, s * ph * 1.4)); m.scale.setScalar(.08 + ph * .18); m.material.opacity = .8 * (1 - ph); });
    // karakterler
    A.face('happy'); J.face('happy');
    if (t < STOP) { onB(A, -.6, -.35, Math.PI / 2); onB(J, .2, .4, Math.PI / 2); if (t < 2.7 || t > WAVE + .6) { A.armR.rotation.x = -2.8; A.armR.rotation.z = Math.sin(t * 10) * .3; J.armL.rotation.x = -2.8; } A.head.rotation.y = .3; }
    else if (t < TOW) { onB(A, -.6, -.35, Math.PI / 2 + .4); onB(J, 1.2, .25, Math.PI / 2); J.face(t > 11.0 && t < 12.4 && Math.floor(t * 7) % 2 ? 'talk' : 'happy'); if (t > JUMP) { J.face('shock'); A.face('shock'); A.armL.rotation.x = A.armR.rotation.x = -2.7; }
      J.armL.rotation.x = J.armR.rotation.x = t > CAST && t < CAST + .4 ? -2.6 : -1.3; J.armL.rotation.z = .25; J.armR.rotation.z = -.15; }
    else if (t < SNAP) { onB(J, 1.2, .25, Math.PI / 2); onB(A, .55, .2, Math.PI / 2); J.root.rotation.x = -.35; A.root.rotation.x = -.25; J.face('scared'); A.face('scared'); J.armL.rotation.x = J.armR.rotation.x = -1.5; A.armL.rotation.x = A.armR.rotation.x = -1.4; A.armL.rotation.z = .3; }
    else if (t < DRIFT) { const k = eo(seg(t, SNAP, SNAP + .4)); onB(J, lerp(1.2, .8, k), .25, Math.PI / 2); onB(A, lerp(.55, .1, k), .2, Math.PI / 2); J.root.rotation.x = -1.35 * k; A.root.rotation.x = -1.35 * k; J.root.position.y += .15 * k; A.root.position.y += .15 * k; J.face(t < AWAY ? 'shock' : 'scared'); A.face('shock'); J.armL.rotation.x = J.armR.rotation.x = -2.6; A.armL.rotation.x = A.armR.rotation.x = -2.6; }
    else if (t < WORSE) { onB(A, -.6, -.35, Math.PI / 2 + .6); onB(J, .9, .3, t > MAHS ? 0 : Math.PI / 2); A.face('relaxed'); J.face(t > MAHS ? (t < 29.2 && Math.floor(t * 7) % 2 ? 'talk' : 'scared') : 'relaxed'); A.head.rotation.y = Math.sin(t * .8) * .4; J.head.rotation.y = t > MAHS ? 0 : -Math.sin(t * .8) * .4; }
    else if (t < BACK) { onB(A, -.2, .1, 0); onB(J, 1.0, .3, -.5); J.face('scared'); A.face(t < 31.9 ? (Math.floor(t * 7) % 2 ? 'talk' : 'relaxed') : t < 33.6 ? 'shock' : (Math.floor(t * 7) % 2 ? 'talk' : 'scared')); if (t > 33.6) A.head.rotation.y = Math.sin(t * 12) * .25;
      if (t > TABL - .4) { A.armL.rotation.x = A.armR.rotation.x = -1.25; A.armL.rotation.z = .25; A.armR.rotation.z = -.25; tab.visible = true; A.root.updateMatrixWorld(true); tab.position.copy(held(A, 0, 1.62, .55)); tab.scale.setScalar(1.6); tab.quaternion.copy(A.root.quaternion); tab.rotateX(.25); } }
    else if (t < BEACH) { const k = eo(seg(t, BACK, BACK + 1.2)); onB(A, lerp(-.2, -1.55, k), lerp(.1, 0, k), Math.PI / 2); onB(J, 1.0, .3, Math.PI / 2); if (k > 0 && k < 1) A.walk(t, 9, .5); A.face(t < FART ? 'angry' : t < FART + 1 ? 'shock' : 'happy'); J.face(t < FART ? 'scared' : 'shock');
      if (t > FART) { J.armL.rotation.x = J.armR.rotation.x = -2.6; A.armL.rotation.x = A.armR.rotation.x = -1.6; J.root.rotation.x = -.25; shades.visible = true; } if (t > ZOOM) { A.face('happy'); A.armR.rotation.x = -2.8; } }
    // olta + köpekbalığı
    const rodOn = t > STOP + .5 && t < DRIFT; let tip = null;
    if (rodOn) { rod.visible = true; const hb = handPos(J, true); const fwd = V3(1, 0, 0); const dr = fwd.clone().multiplyScalar(t > TOW && t < SNAP ? .85 : .55).add(V3(0, t > TOW && t < SNAP ? .5 : .85, 0)).normalize(); if (t > SNAP) dr.set(.2, .98, 0).normalize(); tip = hb.clone().addScaledVector(dr, 1.6); rod.position.copy(hb).addScaledVector(dr, .8); rod.quaternion.setFromUnitVectors(V3(0, 1, 0), dr); }
    const bow = BL(2.2, 0, 0); let tgt = null; shk2.visible = false; shJaw.rotation.z = 0;
    if (t > BITE && t < 22.0) { shk2.visible = true; let sp2 = bow.clone().add(V3(8 - 2 * seg(t, BITE, JUMP), -.62, .3)), pr = 0;
      if (t > JUMP && t < 15.9) { const k = seg(t, JUMP, 15.9); sp2 = bow.clone().add(V3(6 - 1.5 * k, -.62 + 3.4 * Math.sin(k * Math.PI), .3)); pr = (.5 - k) * 1.6; shJaw.rotation.z = k < .45 ? -.6 : 0; if (k > .9) shk = Math.max(shk, .04); }
      else if (t > 15.9 && t < TOW) { sp2 = bow.clone().add(V3(4.5, -.62, .3 + Math.sin(t * 8) * .3)); }
      else if (t >= TOW && t < SNAP) { sp2 = bow.clone().add(V3(8, -.62, Math.sin(t * 6) * .6)); }
      else if (t >= SNAP && t < AWAY) { sp2 = bow.clone().add(V3(8 + (t - SNAP) * 3, -.62, 0)); }
      else if (t >= AWAY) { const k = seg(t, AWAY, AWAY + 1.0); sp2 = bow.clone().add(V3(11 + k * 5, -.62 + 2.6 * Math.sin(Math.min(1, k) * Math.PI), -k * 2)); pr = (.5 - k) * 1.6; shk2.rotation.set(0, .3, 0); if (t > 21.4) shk2.visible = false; }
      shk2.position.copy(sp2); shk2.rotation.set(Math.sin(t * 8) * .1, t >= AWAY ? .4 : 0, pr); tgt = held2 => 0; shk2.updateMatrixWorld(true); tgt = shk2.localToWorld(V3(1.9, -.15, 0)); }
    if (rodOn && tip && t > CAST && t < SNAP) { let end; if (t < JUMP) { const k = seg(t, CAST, CAST + .7); end = V3().lerpVectors(tip, bow.clone().add(V3(5.5, 0, .3)), eo(k)); end.y += Math.sin(k * Math.PI) * 2.0 * (k < 1 ? 1 : 0); } else end = tgt;
      const taut = t > JUMP; lineB.forEach((m, i) => { const k = i / (lineB.length - 1); m.visible = true; m.position.lerpVectors(tip, end, k); if (!taut) m.position.y -= Math.sin(k * Math.PI) * .5; }); }
    if (t > TOW && t < SNAP + .4 && shk2.visible) spray.forEach((m, i) => { if (i > 19) return; const ph = (t * 2.5 + hash(i)) % 1; m.visible = true; m.position.copy(shk2.position).add(V3(-1.5 - ph * 2, .3 + ph - ph * ph * 1.2, (hash(i * 3) - .5) * 1.6 * ph)); m.scale.setScalar(.1 + ph * .2); m.material.opacity = .8 * (1 - ph); });
    gaugeC.draw('g' + (t > 25.3 ? f8 % 2 : 9) + Math.round(seg(t, 24.6, 25.3) * 10), (g, W, H) => { g.fillStyle = '#111'; g.fillRect(0, 0, W, H); g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.arc(W / 2, H * .85, 48, Math.PI, 0); g.stroke(); g.font = '900 18px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.fillStyle = t > 25.3 && f8 % 2 ? '#ff3030' : '#fff'; g.fillText('E', 16, H * .8); g.fillStyle = '#fff'; g.fillText('F', W - 16, H * .8); g.font = '900 13px "DejaVu Sans",sans-serif'; g.fillText('⛽ BENZİN', W / 2, 16); const a = Math.PI + Math.PI * (t < FUEL ? .85 : .85 * (1 - seg(t, 24.6, 25.3))); g.strokeStyle = '#ff3030'; g.lineWidth = 5; g.beginPath(); g.moveTo(W / 2, H * .85); g.lineTo(W / 2 + Math.cos(a) * 42, H * .85 + Math.sin(a) * 42); g.stroke(); });
    tabC.draw('t' + (f8 % 2), (g, W, H) => txtS(g, W, H, '#000', [['🪫', 40], ['%0 ŞARJ', 22]], f8 % 2 ? '#ff3030' : '#aa2020'));
    // osuruk
    if (t > FART) { const src = held(A, 0, .82, -.3); const bk = held(A, 0, .82, -1.3).sub(src).normalize(); const ee = t - FART; fC.forEach((m, j) => { if (j > 44) return; const ph = (ee * (ee < 1.5 ? .9 : 2.4) + hash(j)) % 1; m.visible = true; m.position.copy(src).addScaledVector(bk, ph * (ee < 1.5 ? 3.5 : 8)).add(V3(0, (hash(j * 3) - .5) * ph * 1.4, (hash(j * 7) - .5) * ph * 1.8)); m.scale.setScalar(.15 + ph * .6); m.material.opacity = .7 * (1 - ph); });
      if (ee < 1.3) rings.forEach((r, i) => { const q2 = ee * .9 + i * .12; if (q2 > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, 0, Math.PI / 2); r.position.copy(src).addScaledVector(bk, q2 * 1.6); r.scale.setScalar(.3 + q2 * 1.6); r.material.opacity = .8 * (1 - q2); }); if (ee < .6) shk = Math.max(shk, .06); }
    // kamera
    if (t < GAR) { cam.set(b.x - 6, 2.2, 7.5); look.set(b.x + 1, .8, 0); fov = 55; }
    else if (t < STOP) { cam.set(b.x + 7.5, 1.0, 5.0); look.set(b.x, .9, 0); fov = 54; }
    else if (t < CAST) { const h = J.headPos(); cam.set(h.x + 1.5, h.y - .1, h.z + .35); look.set(h.x, h.y - .35, h.z); fov = 48; }
    else if (t < BITE) { cam.set(b.x + 2.2, 2.3, 8.5); look.set(b.x + 3.5, 1.0, 0); fov = 56; }
    else if (t < TOW) { cam.set(b.x + 2.5, 1.8, 9.5); look.set(b.x + 6.5, 1.6, 0); fov = 60; }
    else if (t < SNAP) { cam.set(b.x - 4.5, 2.6, 6.5); look.set(b.x + 4.5, .8, 0); fov = 58; }
    else if (t < AWAY) { cam.set(b.x + .5, 2.2, 6.5); look.set(b.x + .5, .9, 0); fov = 54; }
    else if (t < DRIFT) { cam.set(b.x - 2.5, 2.6, 8); look.set(b.x + 9, .8, -2); fov = 58; }
    else if (t < FUEL) { cam.set(b.x - 4, 32 - 8 * seg(t, DRIFT, FUEL), 26); look.set(b.x, 0, 0); fov = 50; }
    else if (t < MAHS) { const gp = BL(.32, .78, -.45), cp = BL(-.45, .95, -.45); cam.copy(cp); look.copy(gp); fov = 50; }
    else if (t < WORSE) { const h = J.headPos(); cam.set(h.x + .1, h.y - .05, h.z + 1.5); look.set(h.x, h.y - .35, h.z); fov = 48; }
    else if (t < BACK) { const tp = tab.position; if (t < TABL - .4) { const h = A.headPos(); cam.set(h.x + .1, h.y - .05, h.z + 1.5); look.set(h.x, h.y - .35, h.z); } else { cam.set(tp.x + .1, tp.y + .1, tp.z + 1.45); look.set(tp.x, tp.y + .22, tp.z); } fov = 48; }
    else if (t < FART - .3) { cam.set(b.x - .6, 2.1, 6.5); look.set(b.x - .8, .9, 0); fov = 54; }
    else if (t < FART + .45) { const b0x = SEX - 150 + bxAt(FART); cam.set(b0x - 2.2, 1.7, 7.0); look.set(b0x - 1.2, .9, 0); fov = 56; }
    else { cam.set(b.x - 7.5, b.y + 2.0, 5.5); look.set(b.x + 2, b.y + .6, 0); fov = 58; } }
  // ================= PLAJ =================
  if (sc === 'b') { bch.visible = true; lights('#9fd8ff', null, .9, .8, V3(BHX + 10, 30, 30), V3(BHX, 0, 0));
    const k = seg(t, BEACH, IMPB); let bp, rz = .15; if (t < IMPB) { bp = V3(BHX, .2 + 5 * Math.sin(k * Math.PI) * (1 - k * .2), lerp(-48, 3.2, k)); rz = .25 - .4 * k; } else { const s2 = eo(seg(t, IMPB, IMPB + .6)); bp = V3(BHX, .2, 3.2 + 2.2 * s2); rz = .12; }
    boat.position.copy(bp); boat.rotation.set(0, -Math.PI / 2, rz);
    onB(A, -1.55, 0, Math.PI / 2); onB(J, 1.0, .3, Math.PI / 2); shades.visible = true; A.face('happy'); J.face(t < NOSE ? 'shock' : 'happy');
    if (t < IMPB) { J.armL.rotation.x = J.armR.rotation.x = -2.6; A.armR.rotation.x = -2.8; }
    if (t > NOSE) { A.root.rotation.y = boat.rotation.y + Math.PI / 2 - .9; J.root.rotation.y = boat.rotation.y + .2; }
    if (t > JSAY) { J.root.rotation.y = boat.rotation.y + Math.PI / 2 - Math.PI / 2 - .3 + Math.PI / 2 - Math.PI / 2; J.root.rotation.y = -.5; J.face(t < 52.3 && Math.floor(t * 7) % 2 ? 'talk' : 'happy'); J.armR.rotation.x = -1.6; J.armR.rotation.z = .4; A.root.rotation.y = .3; A.face('relaxed'); if (t > 51.2) { A.armR.rotation.x = -1.6; A.armR.rotation.z = .2; } }
    if (t > IMPB) { const e = t - IMPB; if (e < .5) shk = Math.max(shk, .08 * (1 - e / .5)); spray.forEach((m, i) => { const ph = clamp(e * 1.2 + hash(i) * .2); m.visible = ph < 1; const a = hash(i * 3) * Math.PI; m.position.set(bp.x + Math.cos(a) * (1.2 + ph * 2.5), .2 + Math.sin(ph * Math.PI) * 1.4 * hash(i * 5), bp.z + 1.5 + Math.sin(a) * ph * 2.2); m.scale.setScalar(.1 + ph * .15); m.material.color.set('#e6cc90'); m.material.opacity = .9 * (1 - ph); }); }
    // insanlar
    ppl.forEach((g, i) => { g.visible = true; const u = g.userData; u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0); g.rotation.set(0, Math.atan2(bp.x - g.position.x, bp.z - g.position.z), 0);
      if (t > IMPB && t < NOSE) { u.aL.rotation.x = u.aR.rotation.x = -2.8; }
      if (t > NOSE) { const k2 = seg(t, NOSE + hash(i) * .5, NOSE + .3 + hash(i) * .5); u.aL.rotation.x = u.aR.rotation.x = -2.5 * k2; u.aL.rotation.z = -.55 * k2; u.aR.rotation.z = .55 * k2; if (i % 3 === 0 && t > 46.8) { g.rotation.x = -1.4 * eo(seg(t, 46.8 + hash(i) * .4, 47.3 + hash(i) * .4)); } } });
    if (t > NOSE - .5) fC.forEach((m, j) => { const e = t - NOSE + .5; const a = hash(j * 3) * Math.PI * 2, r = 1 + e * 2.2 * (.5 + hash(j)); m.visible = true; m.position.set(bp.x + Math.cos(a) * r, .6 + hash(j * 5) * 1.6, bp.z + 2 + Math.sin(a) * r * .8); m.scale.setScalar(.35 + hash(j) * .3); m.material.opacity = .45; });
    if (t < NOSE) { cam.set(BHX + 7, 2.4, 15); look.set(BHX, 1.6, 0); fov = 56; }
    else if (t < JSAY) { cam.set(BHX - 2, 2.6, 14.5); look.set(BHX + .5, 1.2, 6); fov = 58; }
    else if (t < 51.0) { const h = J.headPos(); cam.set(h.x - .5, h.y - .05, h.z + 1.4); look.set(h.x, h.y - .35, h.z); fov = 48; }
    else { const h = A.headPos(); cam.set(h.x + .3, h.y - .05, h.z + 1.45); look.set(h.x, h.y - .35, h.z); fov = 48; } }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > ENDC) filt += ` brightness(${1 - .6 * seg(t, ENDC, ENDC + .4)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > ENDC ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /"/.test(cap) ? '#ff6b6b' : /KÖPEKBALIĞI/.test(cap) ? '#7fd0ff' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>DENİZDE 🚤🌊'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#7fd0ff'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'DENİZDE BİLE OSURAN<br>ARKADAŞINA GÖNDER 🚤💨'); setHTML(el.small, 'köpekbalığı: kaçtı · benzin: 0 · motor: abdullah'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#7fd0ff'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > SNAP && t < SNAP + .15) { fl = Math.max(fl, .4); fcol = '#ffffff'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > IMPB && t < IMPB + .2) { fl = Math.max(fl, .5); fcol = '#ffe0a0'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
