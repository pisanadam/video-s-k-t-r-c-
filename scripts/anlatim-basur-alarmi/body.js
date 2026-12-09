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
// ===== SINIF =====
const SNX = GX + 48000; const C3 = (x, y, z) => V3(SNX + x, y, z);
const clG = new THREE.Group(); clG.position.set(SNX, 0, 0); scene.add(hid(clG));
let clkH, door;
{ const WD = L(pixTex(16, 16, (g, w, h) => { g.fillStyle = '#b8864e'; g.fillRect(0, 0, w, h); g.fillStyle = '#a0743e'; for (let y = 0; y < 16; y += 4) g.fillRect(0, y, 16, 1); })); WD.map.wrapS = WD.map.wrapT = THREE.RepeatWrapping; WD.map.repeat.set(8, 8);
  const WL = C('#e8e0c8'), WL2 = C('#9fc4a8');
  block(clG, WD, 15, .2, 13.5, 0, -.1, .75); block(clG, WL, 15, 4.5, .3, 0, 2.25, -5.6); block(clG, WL, 15, 4.5, .3, 0, 2.25, 7.6); block(clG, WL, .3, 4.5, 13.5, -7.5, 2.25, .75); block(clG, WL, .3, 4.5, 13.5, 7.5, 2.25, .75);
  block(clG, WL2, 14.9, 1.1, .32, 0, .55, -5.58); block(clG, WL2, .32, 1.1, 13.4, -7.48, .55, .75); block(clG, WL2, .32, 1.1, 13.4, 7.48, .55, .75); block(clG, C('#f4f4f4'), 15, .2, 13.5, 0, 4.5, .75);
  for (let i = 0; i < 3; i++) { block(clG, new THREE.MeshBasicMaterial({ color: '#fffbe8' }), 2.4, .06, .4, -4 + i * 4, 4.37, .5); block(clG, new THREE.MeshBasicMaterial({ color: '#bfe6ff' }), .05, 1.8, 2.2, -7.33, 2.4, -3 + i * 3.5); }
  // tahta
  block(clG, C('#6b4423'), 6.4, 2.4, .1, 0, 2.2, -5.42); const bt = pixTex(320, 112, g => { g.fillStyle = '#24463a'; g.fillRect(0, 0, 320, 112); g.fillStyle = '#f4f4f4'; g.font = '900 44px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.fillText('SINAV 📝', 160, 50); g.font = '700 24px "DejaVu Sans",sans-serif'; g.fillText('SESSİZ OLUN! 🤫', 160, 92); }, true);
  plane(clG, new THREE.MeshBasicMaterial({ map: bt }), 6.1, 2.15, 0, 2.2, -5.36);
  block(clG, C('#8a5a2a'), 2.2, .9, 1.0, -4.5, .45, -4); block(clG, C('#6b4423'), 2.3, .08, 1.1, -4.5, .92, -4);
  // saat
  const ck = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .08, 20), C('#ffffff')); ck.rotation.x = Math.PI / 2; ck.position.set(4.5, 3.5, -5.4); clG.add(ck); clkH = block(clG, C('#111'), .04, .36, .02, 4.5, 3.5, -5.34); block(clG, C('#111'), .04, .25, .02, 4.5, 3.6, -5.34);
  // kapı
  block(clG, C('#4a2a14'), .1, 3.0, 1.8, 7.32, 1.5, -3.6); door = new THREE.Group(); door.position.set(7.3, 0, -4.5); clG.add(door); block(door, C('#8a5a2a'), .08, 2.8, 1.6, 0, 1.4, .8); block(door, C('#ffd84a'), .1, .1, .1, -.08, 1.4, 1.4); }
// sıralar
const DROWS = [-1.6, 1.0, 3.6], DCOLS = [-4.5, -1.5, 1.5, 4.5];
DROWS.forEach(z => DCOLS.forEach(x => { block(clG, C('#c89a5a'), 2.4, .08, .8, x, .78, z - .55); block(clG, C('#6b4423'), .08, .78, .7, x - 1.1, .39, z - .55); block(clG, C('#6b4423'), .08, .78, .7, x + 1.1, .39, z - .55);
  [-.6, .6].forEach(dx => { block(clG, C('#2e6b9e'), .6, .06, .55, x + dx, .45, z); block(clG, C('#2e6b9e'), .6, .6, .06, x + dx, .78, z + .28); block(clG, C('#888'), .05, .45, .05, x + dx, .22, z); block(clG, new THREE.MeshBasicMaterial({ color: '#ffffff' }), .45, .01, .55, x + dx, .83, z - .55); }); }));
// öğrenciler
const mkS = (shirt, skin, hair) => { const g = new THREE.Group(); scene.add(hid(g)); const sh = C(shirt);
  const lL = new THREE.Group(), lR = new THREE.Group(); lL.position.set(-.11, .5, 0); lR.position.set(.11, .5, 0); g.add(lL); g.add(lR); block(lL, C('#2c3e50'), .2, .5, .24, 0, -.25, 0); block(lR, C('#2c3e50'), .2, .5, .24, 0, -.25, 0);
  block(g, sh, .5, .6, .3, 0, .8, 0); const hd = new THREE.Group(); hd.position.y = 1.1; g.add(hd); block(hd, C(skin), .42, .42, .42, 0, .22, 0); block(hd, C(hair), .44, .12, .44, 0, .44, 0); block(hd, C('#111'), .06, .06, .02, -.1, .26, .22); block(hd, C('#111'), .06, .06, .02, .1, .26, .22);
  const mo = block(hd, C('#5a1a1a'), .14, .04, .02, 0, .12, .22);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, sh, .16, .55, .16, 0, -.25, 0); block(aR, sh, .16, .55, .16, 0, -.25, 0);
  g.userData = { aL, aR, lL, lR, hd, mo, ms: mo.scale.clone() }; return g; };
const SPOS = []; DROWS.forEach((z, r) => DCOLS.forEach((x, c) => [-.6, .6].forEach(dx => { if (r === 1 && (c === 1 || c === 2) && ((c === 1 && dx > 0) || (c === 2 && dx < 0))) return; if (hash(x * 7 + z * 3 + dx) < .35) return; SPOS.push([x + dx, z]); })));
const stud = SPOS.map((p, i) => mkS(['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71', '#ff8ac8', '#e67e22', '#1abc9c'][i % 8], ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'][i % 4], ['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i % 4]));
// alarmlar
const mkB = (col) => { const g = new THREE.Group(); hid(g); block(g, C('#333'), .22, .06, .22, 0, 0, 0); const d = new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .9 })); d.position.y = .03; g.add(d);
  const bm = new THREE.Mesh(new THREE.ConeGeometry(.5, 1.6, 12, 1, true), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .25, side: THREE.DoubleSide, depthWrite: false })); bm.rotation.z = Math.PI / 2; bm.position.set(.8, .1, 0); const piv = new THREE.Group(); piv.position.y = .1; g.add(piv); piv.add(bm); g.userData = { d, piv }; return g; };
const bcn1 = mkB('#ff2020'); sen.body.add(bcn1); bcn1.position.set(0, 1.3, -.14); bcn1.rotation.x = -Math.PI / 2;
const bcn2 = mkB('#2060ff'); sen.head.add(bcn2); bcn2.position.set(0, .52, 0);
const bLt = new THREE.PointLight('#ff2020', 0, 14, 1.3); scene.add(bLt);
// müdür kravat + gözlük
const tie = hid(block(usta.body, C('#1b3f8a'), .09, .45, .02, 0, 1.25, .14)); const gls = new THREE.Group(); usta.head.add(gls); hid(gls); block(gls, C('#111'), .42, .05, .02, 0, .3, .26); block(gls, C('#111'), .14, .1, .02, -.11, .28, .265); block(gls, C('#111'), .14, .1, .02, .11, .28, .265);
CAPS_PLACEHOLDER
const QUIET0 = 3.4, AL1 = 6.9, TURN = 9.2, JSAY1 = 11.4, MORE = 14.4, AL2 = 16.9, SHAME = 18.4, FART = 20.33, HUSH = 23.1, FAINT = 25.7, PRIN = 27.3, PSAY = 29.35, JSAY = 31.45, ASH = 35.04, ENDC = 36.9;
const STAMPS2 = [[4.0, 'TIK TAK 🤫', '#ffffff'], [AL1 + .3, 'BASUR ALARMI 🚨', '#ff3030'], [AL2 + .1, 'ALARM 2 🚨🚨', '#3b8bff'], [FART + .35, 'OSSSSS 💨', '#9ccf5a'], [HUSH + .9, 'SESSİZ 🤐', '#ffffff'], [FAINT + .25, 'BAYILDI 😵', '#ffd84a']];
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
  clG.visible = true; lights('#e8e0c8', null, 1.0, .7, C3(-10, 12, 6), C3(0, 0, 0));
  clkH.rotation.z = -Math.floor(t) * .3;
  const on1 = t > AL1 && t < FART + .15, on2 = t > AL2 && t < FART + .15, dead = t > FART + .15;
  // ===== A & J =====
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy');
  stand(A, SNX - .9, 1.0, Math.PI); A.sit(); stand(J, SNX + .9, 1.0, Math.PI); J.sit();
  const write = (c, o) => { c.armR.rotation.x = -.9 + Math.sin(t * 9 + o) * .08; c.armL.rotation.x = -.7; c.head.rotation.x = .35; };
  if (t < AL1) { write(A, 0); write(J, 1); }
  else if (t < SHAME) { A.face(t < TURN ? 'shock' : 'scared'); A.root.position.x += on1 ? Math.sin(t * 50) * .015 : 0; J.face('shock'); J.head.rotation.y = .9;
    if (t > JSAY1 && t < MORE) { talk(J, JSAY1 + .05, 13.8, 'angry'); J.armR.rotation.x = -1.6; J.armR.rotation.z = .5; }
    if (t > AL2) { A.face('shock'); A.head.rotation.x = -.4; } }
  else if (t < FART) { A.face('scared'); A.head.rotation.x = .5; A.armL.rotation.x = A.armR.rotation.x = -2.0; A.armL.rotation.z = .4; A.armR.rotation.z = -.4; J.face('shock'); J.head.rotation.y = .9; }
  else if (t < PRIN) { A.face(t < FART + .6 ? 'shock' : 'sneaky'); A.root.position.y += Math.abs(Math.sin(t * 30)) * .04 * (1 - seg(t, FART, FART + 1)); J.face(t < HUSH ? 'shock' : 'sneaky'); J.head.rotation.y = .9; if (t > FART + 1) { J.armR.rotation.x = -2.2; J.armR.rotation.z = .45; } }
  else if (t < JSAY) { A.face('scared'); J.face('shock'); A.head.rotation.y = J.head.rotation.y = -.7; }
  else { talk(J, JSAY + .05, 36.0); J.head.rotation.y = .9; J.armR.rotation.x = -1.5; J.armR.rotation.z = .5; A.face(t < ASH ? 'sneaky' : 'happy'); A.head.rotation.y = -.4;
    if (t > ASH) { shades.visible = true; A.armL.rotation.x = -2.7; } }
  // ===== alarmlar =====
  bcn1.visible = t > AL1 - .3; bcn1.scale.setScalar(1.6 * easeOutBack(clamp(seg(t, AL1 - .3, AL1)))); bcn2.visible = t > AL2 - .2; bcn2.scale.setScalar(easeOutBack(clamp(seg(t, AL2 - .2, AL2 + .1))));
  [[bcn1, on1, '#ff2020'], [bcn2, on2, '#2060ff']].forEach(([b, on, col], i) => { const u = b.userData; u.piv.rotation.y = t * 12 + i; u.piv.visible = on; u.d.material.color.set(on ? (Math.floor(t * 8 + i) % 2 ? col : '#ffffff') : '#444'); });
  bLt.position.copy(A.root.position).add(V3(0, 1.8, -1)); bLt.color.set(on2 && Math.floor(t * 4) % 2 ? '#2060ff' : '#ff2020'); bLt.intensity = on1 ? 8 * (.5 + .5 * Math.abs(Math.sin(t * 12))) : 0;
  // ===== öğrenciler =====
  const ap = C3(-.9, 1.2, 1.0);
  stud.forEach((g, i) => { const [x, z] = SPOS[i]; const u = g.userData; g.visible = true; g.position.set(SNX + x, -.3, z); g.rotation.set(0, Math.PI, 0); u.lL.rotation.set(-Math.PI / 2, 0, 0); u.lR.rotation.set(-Math.PI / 2, 0, 0); u.aL.rotation.set(-.7, 0, 0); u.aR.rotation.set(-.9 + Math.sin(t * 9 + i) * .08, 0, 0); u.hd.rotation.set(.35, 0, 0); u.mo.scale.copy(u.ms);
    if (t > TURN + hash(i) * .5) { const dx = ap.x - g.position.x, dz = ap.z - g.position.z; let hy = Math.atan2(dx, dz) - Math.PI; while (hy < -Math.PI) hy += 2 * Math.PI; while (hy > Math.PI) hy -= 2 * Math.PI; u.hd.rotation.set(0, clamp(hy, -1.5, 1.5), 0); if (Math.abs(hy) > 1.5) { g.rotation.y = Math.PI + (hy - clamp(hy, -1.5, 1.5)); } u.aR.rotation.x = -.3; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); }
    if (t > FART + .8 + hash(i * 3) * .6) { u.aR.rotation.set(-2.3, 0, .55); u.aL.rotation.set(-.3, 0, 0); u.mo.scale.copy(u.ms); if (t > HUSH && hash(i * 5) > .6) { u.hd.rotation.x = .7; } } });
  // ===== öğretmen =====
  const TC = hoca; TC.root.visible = true; TC.face('relaxed');
  if (t < FAINT) { const w = Math.sin(t * .6); stand(TC, SNX - 2.5 + w * .8, -4.1, 0); if (t > AL1) { TC.face(t < TURN ? 'shock' : 'angry'); TC.root.rotation.y = .25; } if (t > FART + .6) { TC.face('shock'); TC.armR.rotation.x = -2.2; TC.armR.rotation.z = .5; } }
  else { const k = sm(seg(t, FAINT, FAINT + .7)); stand(TC, SNX - 2.5 + Math.sin(FAINT * .6) * .8, -4.1, .25); TC.root.rotation.order = 'YXZ'; TC.root.rotation.z = k * Math.PI / 2; TC.face('shock'); TC.armL.rotation.x = TC.armR.rotation.x = -2.8 * k;
    if (t > FAINT + .7) { const hp = TC.headPos(); stars.forEach((s, i) => { const a = t * 5 + i * 1.57; s.visible = true; s.position.set(hp.x + Math.cos(a) * .4, hp.y + .4, hp.z + Math.sin(a) * .4); s.scale.setScalar(.2); }); } }
  // ===== müdür =====
  door.rotation.y = t > PRIN ? -1.4 * sm(seg(t, PRIN, PRIN + .5)) : 0;
  if (t > PRIN) { U.root.visible = true; tie.visible = gls.visible = true; const k = seg(t, PRIN + .3, 28.9); stand(U, SNX + lerp(6.8, 3.4, k), -3.7 + k * .4, k < 1 ? -Math.PI / 2 : Math.atan2(-4.3, 4.7)); if (k < 1) U.walk(t, 8, .55);
    U.face('angry'); if (k >= 1) { talk(U, PSAY + .05, 30.7, 'angry'); U.armL.rotation.z = .7; U.armR.rotation.z = -.7; U.armL.rotation.x = U.armR.rotation.x = -.3; } if (t > ASH) { U.face('shock'); U.armL.rotation.set(0, 0, 0); U.armR.rotation.set(0, 0, 0); } }
  // ===== osuruk =====
  if (t > FART && t < PRIN) { const src = C3(-.9, .5, 1.3); const ee = t - FART; fC.forEach((m, j) => { const q = (t / 2.2 + hash(j)) % 1; const sp = Math.min(1, ee * .25); m.visible = true; const a = hash(j * 3) * Math.PI * 2, r = q * (1 + hash(j * 5) * 5) * sp + q * .5;
      m.position.set(src.x + Math.cos(a) * r, src.y + q * 1.5 * (.5 + hash(j * 7)), src.z + Math.sin(a) * r); m.scale.setScalar(.2 + q * .8); m.material.opacity = .55 * (1 - q) * (1 - seg(t, 26.2, PRIN)); });
    if (ee < .9) rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.4 + qq * 4); r.material.opacity = .8 * (1 - qq); }); }
  if (on1) shk = Math.max(shk, .012);
  // ===== kamera =====
  if (t < QUIET0) { cam.copy(C3(5, 3.3, -4.6)); look.copy(C3(-.5, .8, 1.8)); fov = 58; }
  else if (t < 5.3) { cam.copy(C3(-2.8, 1.5, -.9)); look.copy(C3(-.6, 1.0, 1.2)); fov = 52; }
  else if (t < AL1 + .3) { const h = H2(A); cam.copy(h).add(V3(.3, -.05, -1.5)); look.copy(h).add(V3(0, -.2, 0)); fov = 50; }
  else if (t < TURN) { cam.copy(C3(-2.2, 1.9, 3.0)); look.copy(C3(-.9, 1.1, 1.0)); fov = 50; }
  else if (t < JSAY1) { cam.copy(C3(0, 2.6, -4.6)); look.copy(C3(0, .9, 1.4)); fov = 62; }
  else if (t < MORE) { const h = H2(J); cam.copy(h).add(V3(-.5, -.05, -1.5)); look.copy(h).add(V3(-.1, -.2, 0)); fov = 50; }
  else if (t < AL2) { cam.copy(C3(-2.2, 2.0, -2.8)); look.copy(C3(-.6, .9, 1.0)); fov = 55; }
  else if (t < SHAME) { const h = H2(A); cam.copy(h).add(V3(.2, .3, -1.8)); look.copy(h).add(V3(0, .1, 0)); fov = 52; }
  else if (t < FART) { const h = H2(A); cam.copy(h).add(V3(.3, -.1, -1.4)); look.copy(h).add(V3(0, -.25, 0)); fov = 50; }
  else if (t < HUSH) { cam.copy(C3(-4.6, 2.8, 4.6)); look.copy(C3(-.9, .8, 1.0)); fov = 50; }
  else if (t < FAINT) { cam.copy(C3(0, 3.2, -4.8)); look.copy(C3(0, .7, 1.5)); fov = 62; }
  else if (t < PRIN) { cam.copy(C3(-3, 1.7, -1.5)); look.copy(C3(-3.2, .3, -4.1)); fov = 56; }
  else if (t < PSAY) { cam.copy(C3(-2.5, 2.0, .2)); look.copy(C3(5.2, 1.5, -3.6)); fov = 56; }
  else if (t < JSAY) { const h = H2(U); const yw = U.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.9, -.1, Math.cos(yw) * 1.9)); look.copy(h).add(V3(0, -.2, 0)); fov = 52; }
  else if (t < ASH) { const h = H2(J); cam.copy(h).add(V3(-.5, -.05, -1.5)); look.copy(h).add(V3(-.1, -.2, 0)); fov = 50; }
  else { const h = H2(A); cam.copy(h).add(V3(.3, -.05, -1.5)); look.copy(h).add(V3(0, -.15, 0)); fov = 50; }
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
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>SINAVDA 📝🚨'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#ff6b6b'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'BASUR ALARMI ÖTEN<br>ARKADAŞINA GÖNDER 🚨💨'); setHTML(el.small, 'sınav: iptal · öğretmen: baygın · abdullah: alarm saati'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ffd84a'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > AL1 && t < FART + .15) { fl = Math.max(fl, .13 * Math.abs(Math.sin(t * 6))); fcol = t > AL2 && Math.floor(t * 3) % 2 ? '#2060ff' : '#ff2020'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > ASH && t < ASH + .2) { fl = Math.max(fl, .35); fcol = '#ffd84a'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
