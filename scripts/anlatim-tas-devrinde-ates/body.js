const GX = 24000, DSX = GX + 6000;
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const bM = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false });
const txtS = (g, W, H, bg, lines, col = '#fff') => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; const n = lines.length; lines.forEach(([s, sz], i) => { g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; while (sz > 8 && g.measureText(s).width > W * .92) { sz -= 2; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; } g.lineWidth = sz / 7; g.strokeStyle = 'rgba(0,0,0,.6)'; g.strokeText(s, W / 2, H * (i + .5) / n); g.fillStyle = col; g.fillText(s, W / 2, H * (i + .5) / n); }); };
// ===== KARAKTERLER =====
const jonny = makeChar({ skin: '#f2cba8', hair: '#e8c34a', shirt: '#2f5d9e', sleeve: '#f2cba8', pants: '#2f5d9e', shoe: '#5a3a20', eye: '#2a6bd0', bangs: true }); all.push(jonny);
{ block(jonny.head, C('#d63a3a'), .54, .14, .54, 0, .55, 0); block(jonny.head, C('#d63a3a'), .44, .04, .26, 0, .5, -.36); block(jonny.body, C('#1f3f70'), .52, .04, .27, 0, 1.25, 0); }
const wrn = new THREE.Group(); scene.add(hid(wrn)); block(wrn, C('#9a9a9a'), .06, .45, .04, 0, 0, 0); block(wrn, C('#9a9a9a'), .16, .08, .04, 0, .24, 0);
// ===== TAŞ DEVRİ =====
const TDX = GX + 42000; const T3 = (x, y, z) => V3(TDX + x, y, z);
const tdG = new THREE.Group(); tdG.position.set(TDX, 0, 0); scene.add(hid(tdG));
const furTx = pixTex(16, 16, (g, w, h) => { g.fillStyle = '#b8783a'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a3414'; for (let i = 0; i < 9; i++) g.fillRect(Math.floor(hash(i * 3) * 14), Math.floor(hash(i * 7) * 14), 2, 2); });
const FUR = L(furTx);
{ const SN = L(pixTex(16, 16, (g, w, h) => noisy(g, w, h, [236, 242, 250], 8))); SN.map.wrapS = SN.map.wrapT = THREE.RepeatWrapping; SN.map.repeat.set(150, 150);
  const RK = L(pixTex(16, 16, (g, w, h) => noisy(g, w, h, [120, 112, 104], 20)));
  block(tdG, SN, 3000, .2, 3000, 0, -.1, 0); block(tdG, C('#7a6a5a'), 10, .05, 8.5, 0, .02, -.2);
  // mağara
  block(tdG, RK, 12, 6, 1.5, 0, 3, -5); block(tdG, RK, 1.5, 6, 9, -5.8, 3, -.5); block(tdG, RK, 1.5, 6, 9, 5.8, 3, -.5); block(tdG, RK, 13, 1.4, 10, 0, 5.4, -.5);
  block(tdG, SN, 13.2, .3, 10.2, 0, 6.2, -.5); for (let i = 0; i < 7; i++) block(tdG, C('#cfe8ff'), .15, .5 + hash(i) * .4, .15, -5 + i * 1.6, 4.5, 3.9);
  // mağara resimleri
  const art = pixTex(128, 64, g => { g.fillStyle = '#7a6a5a'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#8a2a14'; g.fillRect(10, 30, 30, 14); g.fillRect(12, 44, 4, 10); g.fillRect(34, 44, 4, 10); g.fillRect(38, 26, 10, 8); g.fillRect(46, 30, 3, 16); g.fillStyle = '#3a2010'; for (let k = 0; k < 4; k++) { g.fillRect(70 + k * 12, 30, 2, 14); g.fillRect(68 + k * 12, 26, 6, 5); } });
  plane(tdG, new THREE.MeshBasicMaterial({ map: art }), 3.6, 1.8, -1.5, 2.6, -4.22);
  // çam ağaçları (karlı)
  for (let i = 0; i < 40; i++) { const a = hash(i * 7) * Math.PI * 2, r = 14 + hash(i * 3) * 30; const x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > 4 && Math.abs(x) < 10) continue; const h = 5 + hash(i) * 4;
    block(tdG, C('#6b4423'), .4, h * .4, .4, x, h * .2, z); for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(1.6 - k * .4, h * .35, 7), C(k === 2 ? '#e8f0f8' : '#2f6a3a')); c.position.set(x, h * (.4 + k * .2), z); tdG.add(c); } }
  for (let i = 0; i < 14; i++) block(tdG, RK, .6 + hash(i) * .8, .4 + hash(i * 3) * .6, .6 + hash(i * 5) * .7, (hash(i * 7) - .5) * 30, .2, 6 + hash(i * 11) * 12); }
// odunlar + taşlar
const logs = new THREE.Group(); logs.position.set(TDX, 0, .2); scene.add(hid(logs));
{ for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; block(logs, C('#888'), .35, .25, .3, Math.cos(a) * .75, .12, Math.sin(a) * .75).rotation.y = a; } for (let i = 0; i < 4; i++) block(logs, C('#5a3a1a'), 1.0, .18, .18, 0, .14 + (i > 1 ? .12 : 0), 0).rotation.y = i * .8 + .3; }
const stoneH = [jonny.armL, jonny.armR].map(a => hid(block(a, C('#777'), .26, .22, .26, 0, -.75, 0)));
const stoneG = [hid(block(scene, C('#777'), .26, .22, .26, 0, 0, 0)), hid(block(scene, C('#777'), .26, .22, .26, 0, 0, 0))];
// ateş
const fireT = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(.2, .7, 6), new THREE.MeshBasicMaterial({ color: ['#ffd84a', '#ff8a1a', '#ff4a1a'][i % 3], transparent: true, opacity: .92, depthWrite: false })); scene.add(m); fireT.push(hid(m)); }
const tLt = new THREE.PointLight('#ff9a3a', 0, 18, 1.4); scene.add(tLt);
const sprT = []; for (let i = 0; i < 10; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#fff2a0' })); scene.add(s); sprT.push(hid(s)); }
const snowP = []; for (let i = 0; i < 90; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.07, .07, .07), new THREE.MeshBasicMaterial({ color: '#ffffff' })); scene.add(m); snowP.push(hid(m)); }
// kürkler
const furA = hid(block(sen.body, FUR, .54, .6, .29, 0, 1.05, 0)), furJ = hid(block(jonny.body, FUR, .54, .6, .29, 0, 1.05, 0)), furU = hid(block(usta.body, FUR, .54, .78, .29, 0, 1.125, 0));
const bone = new THREE.Group(); usta.head.add(bone); hid(bone); block(bone, C('#f4f0e0'), .54, .08, .54, 0, .42, 0); block(bone, C('#e04a2a'), .06, .45, .04, .12, .72, -.2); block(bone, C('#ffd84a'), .06, .38, .04, -.05, .68, -.22);
// kabile
const mkC = (skin, hair) => { const g = new THREE.Group(); scene.add(hid(g));
  const lL = new THREE.Group(), lR = new THREE.Group(); lL.position.set(-.11, .5, 0); lR.position.set(.11, .5, 0); g.add(lL); g.add(lR); block(lL, C(skin), .2, .5, .24, 0, -.25, 0); block(lR, C(skin), .2, .5, .24, 0, -.25, 0);
  block(g, FUR, .5, .6, .3, 0, .8, 0); block(g, C(skin), .42, .42, .42, 0, 1.32, 0); block(g, C(hair), .46, .18, .46, 0, 1.55, 0); block(g, C(hair), .44, .2, .1, 0, 1.18, .2); block(g, C('#111'), .06, .06, .02, -.1, 1.38, .22); block(g, C('#111'), .06, .06, .02, .1, 1.38, .22);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, C(skin), .16, .55, .16, 0, -.25, 0); block(aR, C(skin), .16, .55, .16, 0, -.25, 0);
  g.userData = { aL, aR, lL, lR }; return g; };
const tribe = [['#e0b08c', '#3a2010'], ['#c98e6a', '#1a1a1a'], ['#f2cba8', '#8a4a1a'], ['#8d5a3b', '#2a1a0e']].map(([s, h]) => mkC(s, h));
// mamut
const mam = new THREE.Group(); scene.add(hid(mam)); const mamL = [], mamT = [];
{ const F2 = L(pixTex(16, 16, (g, w, h) => noisy(g, w, h, [120, 66, 34], 22))), D = C('#4a2810');
  block(mam, F2, 2.6, 2.4, 4.0, 0, 3.0, 0); block(mam, F2, 2.0, 2.0, 1.6, 0, 3.7, 2.4); block(mam, F2, 2.2, .8, 1.2, 0, 4.6, 2.2);
  block(mam, D, .8, 1.3, .2, -1.15, 3.6, 2.2); block(mam, D, .8, 1.3, .2, 1.15, 3.6, 2.2);
  block(mam, C('#111'), .14, .14, .05, -.55, 4.0, 3.21); block(mam, C('#111'), .14, .14, .05, .55, 4.0, 3.21);
  [-.6, .6].forEach(x => { const tk = new THREE.Group(); tk.position.set(x, 2.9, 3.0); mam.add(tk); for (let k = 0; k < 4; k++) { const b = block(tk, C('#f4f0e0'), .18, .18, .5, 0, -k * .12, k * .4); b.rotation.x = -k * .35; } });
  let p = mam; for (let k = 0; k < 5; k++) { const s = new THREE.Group(); s.position.set(0, k === 0 ? 3.1 : -.55, k === 0 ? 3.2 : 0); p.add(s); block(s, F2, .5 - k * .05, .6, .5 - k * .05, 0, -.3, 0); mamT.push(s); p = s; }
  [[-.8, 1.3], [.8, 1.3], [-.8, -1.3], [.8, -1.3]].forEach(([x, z]) => { const g = new THREE.Group(); g.position.set(x, 1.9, z); mam.add(g); block(g, F2, .8, 1.9, .8, 0, -.95, 0); block(g, C('#d8c8a8'), .82, .15, .82, 0, -1.85, 0); mamL.push(g); }); }
CAPS_PLACEHOLDER
const COLD = 3.9, BANG = 6.5, JSAY1 = 10.4, BEND = 13.5, FART = 16.16, HIT = 18.9, SPARK = 19.7, FIRE1 = 21.2, BIG = 22.6, WARM = 24.5, MAMT = 26.5, CHIEF = 28.9, CSAY = 30.55, JSAY = 32.4, ASH = 35.72, ENDC = 37.5;
const STAMPS2 = [[4.4, 'BRRRR 🥶', '#9fdcff'], [7.8, 'TAK TAK TAK ✊', '#ffffff'], [FART + .35, 'OSSSSS 💨', '#9ccf5a'], [SPARK + .05, 'ÇAT ⚡', '#ffd84a'], [BIG + .05, 'ATEŞŞŞ 🔥', '#ff8a1a']];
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
  const sm = x => x * x * (3 - 2 * x);
  const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const H2 = c => c.headPos();
  tdG.visible = true; logs.visible = true; lights('#c8d8e8', new THREE.Fog('#dfe8f0', 25, 140), .85, .7, T3(15, 30, 25), T3(0, 0, 0));
  furA.visible = furJ.visible = true;
  // kar
  const SC = T3(0, 0, 4); snowP.forEach((m, i) => { m.visible = true; const q = (t * .25 + hash(i)) % 1; m.position.set(SC.x + (hash(i * 3) - .5) * 22 + Math.sin(t + i) * .3, 9 * (1 - q), SC.z + 1 + hash(i * 7) * 9); });
  // ateş
  const f1 = seg(t, FIRE1, FIRE1 + .6), fb = sm(seg(t, BIG - .1, BIG + .3)), burst = t > BIG && t < BIG + 1.2 ? Math.sin(seg(t, BIG, BIG + 1.2) * Math.PI) : 0;
  const fs = f1 * (.35 + .65 * fb) * (1 + burst * 1.5);
  if (fs > 0) fireT.forEach((m, i) => { const a = i * 2.1 + t * 3, r = (.12 + hash(i) * .3) * (1 + burst), fl = .7 + .3 * Math.sin(t * 17 + i * 3); m.visible = true; m.position.set(TDX + Math.cos(a) * r, .25 + .35 * fl * fs, .2 + Math.sin(a) * r); m.scale.set(fs * 1.2, fl * fs * (1.6 + hash(i * 5)), fs * 1.2); m.rotation.z = Math.sin(t * 9 + i) * .15; });
  tLt.position.copy(T3(0, 1.4, .4)); tLt.intensity = fs * 14 * (.85 + .15 * Math.sin(t * 23));
  const cold = 1 - seg(t, BIG, WARM);
  if (cold > .5) filt = 'saturate(.85) contrast(1.05) hue-rotate(-8deg) brightness(.97)';
  // ===== karakterler =====
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy');
  const shiver = c => { c.root.position.x += Math.sin(t * 45 + c.root.position.z) * .02; c.armL.rotation.x = c.armR.rotation.x = -.6; c.armL.rotation.z = .9; c.armR.rotation.z = -.9; };
  if (t < BEND) { stand(A, TDX - 1.3, 1.0, .6); stand(J, TDX + 1.3, 1.0, -.6);
    if (t > COLD) { shiver(A); A.face('scared'); J.face('scared'); }
    if (t > COLD && t < BANG) shiver(J);
    if (t > BANG) { stoneH.forEach(s => s.visible = true); const hit = Math.abs(Math.sin(t * 7.5)); J.armL.rotation.x = J.armR.rotation.x = -1.4; J.armL.rotation.z = -.35 * hit; J.armR.rotation.z = .35 * hit; J.face(t < 9.3 ? 'angry' : 'shock'); J.head.rotation.x = .3; }
    if (t > JSAY1) { talk(J, JSAY1 + .05, 12.9, 'scared'); J.head.rotation.x = 0; J.armL.rotation.x = J.armR.rotation.x = -.6; J.armL.rotation.z = .9; J.armR.rotation.z = -.9; J.root.position.x += Math.sin(t * 45) * .02; } }
  else { stoneG.forEach((s, i) => { s.visible = true; s.position.copy(T3(.55 + i * .3, .11, .95 - i * .2)); });
    // abdullah eğilir
    if (t < BIG + .6) { stand(A, TDX - .75, .55, -Math.PI / 2 - .2); const b = .95 * sm(seg(t, BEND, BEND + .6)) * (1 - sm(seg(t, BIG, BIG + .6))); A.body.rotation.x = b; A.body.position.set(0, .75 - .75 * Math.cos(b), -.75 * Math.sin(b)); A.armL.rotation.x = A.armR.rotation.x = -b * 1.2; A.head.rotation.x = -b * .6;
      A.face(t < FART ? 'sneaky' : t < FART + .6 ? 'shock' : t < BIG ? 'sneaky' : 'shock'); }
    else stand(A, TDX - 1.3, 1.2, .6);
    if (t < BIG + .6) { stand(J, TDX + 1.4, 1.1, -.6); J.face(t < FART ? 'scared' : 'shock'); if (t < FART) shiver(J); }
    else stand(J, TDX + 1.3, 1.2, -.6);
    if (t > BIG + .6) { if (t < CHIEF) { A.face('relaxed'); J.face('happy'); A.armL.rotation.x = A.armR.rotation.x = J.armL.rotation.x = J.armR.rotation.x = -1.3; } else { A.face('happy'); J.face('happy'); }
      if (t > JSAY) { talk(J, JSAY + .05, 36.3); J.root.rotation.y = -1.4; J.armR.rotation.x = -1.5; J.armR.rotation.z = -.3; A.face(t < ASH ? 'sneaky' : 'happy'); A.root.rotation.y = 1.0; if (t > ASH) { shades.visible = true; A.armL.rotation.x = -2.7; } } } }
  // ===== kabile =====
  if (t > BIG + .4) { const ps = [[-1.6, -1.2], [1.7, -1.1], [-.6, -1.9], [.8, -1.9]]; tribe.forEach((g, i) => { const [x, z] = ps[i]; const k = seg(t, BIG + .4 + i * .25, BIG + 1.6 + i * .25); g.visible = true; const sx = x * 3, sz = -3.6;
      g.position.set(TDX + lerp(sx, x, k), 0, lerp(sz, z, k)); g.rotation.set(0, Math.atan2(-x, -(z - .2)), 0); const u = g.userData; u.lL.rotation.set(0, 0, 0); u.lR.rotation.set(0, 0, 0); u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0);
      if (k < 1) { const s = Math.sin(t * 10 + i); u.lL.rotation.x = s * .6; u.lR.rotation.x = -s * .6; } else { u.aL.rotation.x = u.aR.rotation.x = -1.3 + Math.sin(t * 2 + i) * .1; if (t > ASH) { u.aL.rotation.x = u.aR.rotation.x = -2.8; } } }); }
  // ===== mamut =====
  if (t > MAMT) { mam.visible = true; const k = seg(t, MAMT, 28.0); mam.position.set(TDX + lerp(14, 6.2, k), 0, lerp(9, 4.6, k)); mam.rotation.set(0, lerp(-2.2, -1.9, k), 0); mamL.forEach((g, i) => g.rotation.x = k < 1 ? Math.sin(t * 6 + (i % 3 ? 0 : Math.PI)) * .4 : 0);
    mamT.forEach((s, i) => s.rotation.x = (k < 1 ? .1 : -.45) + Math.sin(t * 2 + i) * .06); }
  // ===== şef =====
  if (t > WARM) { U.root.visible = true; furU.visible = bone.visible = true; const k = seg(t, WARM, 26.0); stand(U, TDX + lerp(-3.5, .2, k), lerp(-3.6, -2.6, k), lerp(.8, 0, k)); if (k < 1) U.walk(t, 7, .5);
    U.face('relaxed'); if (t > CHIEF) { talk(U, CSAY + .05, 31.7, 'shock'); U.armR.rotation.x = -1.6; U.armR.rotation.z = -.2; if (t < CSAY) U.face('shock'); } if (t > ASH) { U.face('shock'); U.armR.rotation.x = 0; } }
  // ===== osuruk + kıvılcım =====
  if (t > FART && t < SPARK + .5) { const src = held(A, 0, .75, -.25); const ee = t - FART; const tg = T3(.7, .2, .85), drift = seg(t, HIT - .3, SPARK);
    fC.forEach((m, j) => { if (j > 40) return; const q = (t / 1.4 + hash(j)) % 1; m.visible = true; const bx = src.x + .3 + q * .8 + (hash(j * 3) - .5) * q, by = src.y - q * .3 + (hash(j * 5) - .5) * q * .6, bz = src.z + (hash(j * 7) - .5) * q * 1.2;
      m.position.set(lerp(bx, tg.x + (hash(j * 3) - .5) * .5, drift), lerp(by, tg.y + q * .4, drift), lerp(bz, tg.z + (hash(j * 7) - .5) * .5, drift)); m.scale.setScalar(.12 + q * .5); m.material.opacity = .65 * (1 - q * .6) * (1 - seg(t, SPARK, SPARK + .5)); });
    if (ee < .9) rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, Math.PI / 2, 0); r.position.copy(src); r.scale.setScalar(.3 + qq * 2); r.material.opacity = .8 * (1 - qq); }); }
  if (t > SPARK && t < FIRE1 + .8) { const e = t - SPARK; sprT.forEach((s, i) => { const a = hash(i) * Math.PI * 2, sp = 1 + hash(i * 3) * 2; const ee = (e * 1.5 + hash(i * 5)) % 1.2; s.visible = true; s.position.copy(T3(.65 + Math.cos(a) * sp * ee * .4, .25 + ee * 1.2 - ee * ee, .8 + Math.sin(a) * sp * ee * .4)); s.scale.setScalar(.25 * (1.2 - ee)); }); }
  if (t > BIG && t < BIG + .5) shk = Math.max(shk, .1 * (1 - (t - BIG) / .5));
  // ===== kamera =====
  if (t < COLD) { cam.copy(T3(4, 3, 14)); look.copy(T3(0, 2.2, 0)); fov = 56; }
  else if (t < BANG) { cam.copy(T3(.3, 1.8, 5.2)); look.copy(T3(0, 1.1, .6)); fov = 54; }
  else if (t < JSAY1) { const h = H2(J); cam.copy(h).add(V3(-1.2, -.3, 1.8)); look.copy(h).add(V3(0, -.6, 0)); fov = 52; }
  else if (t < BEND) { const h = H2(J); cam.copy(h).add(V3(-.9, -.1, 1.3)); look.copy(h).add(V3(0, -.25, 0)); fov = 50; }
  else if (t < FART) { cam.copy(T3(-.4, 1.4, 4.2)); look.copy(T3(-.3, .8, .4)); fov = 52; }
  else if (t < HIT) { cam.copy(T3(.2, 1.3, 4.0)); look.copy(T3(-.1, .7, .5)); fov = 56; }
  else if (t < 20.5) { cam.copy(T3(1.4, .8, 2.6)); look.copy(T3(.6, .2, .8)); fov = 50; }
  else if (t < WARM) { cam.copy(T3(0, 2.0, 5.8)); look.copy(T3(0, 1.0, 0)); fov = 56; }
  else if (t < MAMT) { cam.copy(T3(0, 3.4, 8.5)); look.copy(T3(0, 1.0, -.5)); fov = 56; }
  else if (t < CHIEF) { cam.copy(T3(-2, 3, 14)); look.copy(T3(3.8, 2.2, 3.6)); fov = 60; }
  else if (t < JSAY) { const h = H2(U); cam.copy(h).add(V3(0, -.1, 1.9)); look.copy(h).add(V3(0, -.2, 0)); fov = 52; }
  else if (t < ASH) { const h = H2(J); const yw = J.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.5 + .4, -.1, Math.cos(yw) * 1.5 + .5)); look.copy(h).add(V3(0, -.25, 0)); fov = 50; }
  else { const h = H2(A); const yw = A.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.5, -.05, Math.cos(yw) * 1.5)); look.copy(h).add(V3(0, -.15, 0)); fov = 50; }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > ENDC) filt += ` brightness(${1 - .6 * seg(t, ENDC, ENDC + .4)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > ENDC ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /"/.test(cap) ? '#ff6b6b' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>TAŞ DEVRİNDE 🪵🔥'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#ffb04a'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'OSURUKLA ATEŞ YAKAN<br>ARKADAŞINA GÖNDER 🔥💨'); setHTML(el.small, 'taş: işe yaramadı · mamut: ısındı · abdullah: çakmak'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ffd84a'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > SPARK && t < SPARK + .2) { fl = Math.max(fl, .45 * (1 - (t - SPARK) / .2)); fcol = '#fff2a0'; }
  if (t > BIG && t < BIG + .35) { fl = Math.max(fl, .5 * (1 - (t - BIG) / .35)); fcol = '#ffb04a'; }
  if (t > ASH && t < ASH + .2) { fl = Math.max(fl, .35); fcol = '#ffd84a'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
