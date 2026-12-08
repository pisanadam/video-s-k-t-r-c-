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
// ===== HAVUZ =====
const HVX = GX + 18000; const B3 = (x, y, z) => V3(HVX + x, y, z);
const hvG = new THREE.Group(); hvG.position.set(HVX, 0, 0); scene.add(hid(hvG));
const sgT2 = (w, h, bg, txt, col, sz) => pixTex(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = col; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 2); }, true);
const PW = 16, PD = 9, PDEP = 2.2;
{ const TL = L(pixTex(16, 16, (g, w, h) => { g.fillStyle = '#e8e4dc'; g.fillRect(0, 0, w, h); g.fillStyle = '#cfc9bd'; g.fillRect(0, 7, 16, 1); g.fillRect(7, 0, 1, 16); }));
  TL.map.wrapS = TL.map.wrapT = THREE.RepeatWrapping; TL.map.repeat.set(8, 8);
  block(hvG, C('#5f9e3f'), 3000, .2, 1500, 0, -.25, 754.5); block(hvG, C('#5f9e3f'), 3000, .2, 1500, 0, -.25, -754.5); block(hvG, C('#5f9e3f'), 1500, .2, 9, 758, -.25, 0); block(hvG, C('#5f9e3f'), 1500, .2, 9, -758, -.25, 0);
  block(hvG, TL, 40, .3, 13, 0, -.15, PD / 2 + 6.5); block(hvG, TL, 40, .3, 10, 0, -.15, -PD / 2 - 5); block(hvG, TL, 12, .3, PD, -PW / 2 - 6, -.15, 0); block(hvG, TL, 12, .3, PD, PW / 2 + 6, -.15, 0);
  const PT = C('#5ec0e8'); block(hvG, PT, PW, .1, PD, 0, -PDEP, 0); block(hvG, PT, PW, PDEP, .1, 0, -PDEP / 2, PD / 2); block(hvG, PT, PW, PDEP, .1, 0, -PDEP / 2, -PD / 2); block(hvG, PT, .1, PDEP, PD, PW / 2, -PDEP / 2, 0); block(hvG, PT, .1, PDEP, PD, -PW / 2, -PDEP / 2, 0);
  for (let k = 0; k < 4; k++) block(hvG, C('#2a6fa8'), PW - .4, .02, .25, 0, -PDEP + .06, -3 + k * 2);
  block(hvG, C('#f4f4f4'), PW + .6, .12, .3, 0, .02, PD / 2 + .15); block(hvG, C('#f4f4f4'), PW + .6, .12, .3, 0, .02, -PD / 2 - .15); block(hvG, C('#f4f4f4'), .3, .12, PD, PW / 2 + .15, .02, 0); block(hvG, C('#f4f4f4'), .3, .12, PD, -PW / 2 - .15, .02, 0);
  // şezlong + şemsiye
  for (let i = 0; i < 5; i++) { const x = -6 + i * 3.6; block(hvG, C(['#ff8ac8', '#3bd1ff', '#ffd84a', '#7dff5a', '#ff9f1a'][i]), 1, .15, 2.2, x, .35, 8.5); block(hvG, C('#ddd'), .9, .5, .15, x, .55, 7.5); block(hvG, C('#ddd'), .08, 2.6, .08, x + 1.1, 1.3, 8.3);
    const um = new THREE.Mesh(new THREE.ConeGeometry(1.4, .6, 8), C(['#ff3b3b', '#ffffff', '#3b8bff', '#ffd84a', '#ff8ac8'][i])); um.position.set(x + 1.1, 2.8, 8.3); hvG.add(um); }
  // ağaçlar, duvar
  for (let i = 0; i < 12; i++) { const x = -24 + i * 4.4, z = -12 - hash(i) * 2; block(hvG, C('#8a6a3a'), .4, 4, .4, x, 2, z); for (let k = 0; k < 4; k++) { const f = block(hvG, C('#3f9a3a'), 2.4, .2, .6, x + Math.cos(k * 1.57) * 1, 4.0, z + Math.sin(k * 1.57) * 1); f.rotation.y = k * 1.57; f.rotation.z = -.3; } }
  block(hvG, C('#f0e6d0'), 50, 3, .5, 0, 1.5, -16); plane(hvG, new THREE.MeshBasicMaterial({ map: sgT2(512, 80, '#2f6fb0', '🏊 YAZ HAVUZU 🌴', '#fff', 54) }), 8, 1.25, 4, 2.0, -15.7);
  for (let i = 0; i < 12; i++) { const x = -55 + i * 10, h = 10 + hash(i * 3) * 14; block(hvG, C(['#c8b8a0', '#a8b8c8', '#d0c0e0'][i % 3]), 7, h, 6, x, h / 2, -40); } }
// su
const wtr = block(hvG, new THREE.MeshLambertMaterial({ color: '#3fb6f0', transparent: true, opacity: .72, emissive: '#0a3a5a' }), PW - .1, 1, PD - .1, 0, 0, 0);
// atlama kulesi
const TWX = -PW / 2 - 1.6, TWH = 12;
{ const W = C('#f4f4f4'), R = C('#d63a3a'); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => block(hvG, W, .25, TWH, .25, TWX + a * 1.0, TWH / 2, b * 1.0));
  for (let y = 2; y < TWH; y += 2.5) { block(hvG, R, 2.2, .15, .15, TWX, y, 1.0); block(hvG, R, 2.2, .15, .15, TWX, y, -1.0); }
  for (let y = .4; y < TWH; y += .45) block(hvG, C('#bbb'), .9, .07, .07, TWX, y, 1.35); block(hvG, C('#bbb'), .07, TWH, .07, TWX - .45, TWH / 2, 1.35); block(hvG, C('#bbb'), .07, TWH, .07, TWX + .45, TWH / 2, 1.35);
  block(hvG, C('#2f6fb0'), 2.6, .3, 2.6, TWX, TWH, 0); block(hvG, C('#4aa3ff'), 3.6, .14, .9, TWX + 2.9, TWH + .05, 0); block(hvG, W, 2.6, .9, .08, TWX, TWH + .6, -1.3);
  plane(hvG, new THREE.MeshBasicMaterial({ map: sgT2(256, 64, '#d63a3a', '12 METRE ⚠️', '#fff', 40) }), 2.2, .55, TWX, TWH - .6, 1.06); }
const TIP = B3(TWX + 4.4, TWH + .12, 0);
// cankurtaran sandalyesi
const LGP = B3(3, 0, -PD / 2 - 1.2);
{ [[-.6, -.4], [.6, -.4], [-.6, .4], [.6, .4]].forEach(([a, b]) => block(hvG, C('#f4f4f4'), .12, 2.6, .12, 3 + a, 1.3, -PD / 2 - 1.2 + b)); block(hvG, C('#d63a3a'), 1.4, .15, 1.0, 3, 2.6, -PD / 2 - 1.2); block(hvG, C('#d63a3a'), 1.4, 1.0, .12, 3, 3.1, -PD / 2 - 1.7);
  plane(hvG, new THREE.MeshBasicMaterial({ map: sgT2(256, 64, '#d63a3a', 'CANKURTARAN', '#fff', 36) }), 1.4, .35, 3, 1.6, -PD / 2 - .78); }
block(usta.body, C('#d63a3a'), .54, .62, .29, 0, 1.15, 0); block(usta.body, C('#ffffff'), .2, .2, .3, 0, 1.2, 0);
const dud = new THREE.Group(); scene.add(hid(dud)); block(dud, C('#c0c0c0'), .08, .06, .14, 0, 0, 0);
// yüzücüler
const mkP = (shirt, skin, hair) => { const g = new THREE.Group(); scene.add(hid(g)); const sh = C(shirt);
  const lL = new THREE.Group(), lR = new THREE.Group(); lL.position.set(-.11, .5, 0); lR.position.set(.11, .5, 0); g.add(lL); g.add(lR); block(lL, C(skin), .2, .5, .24, 0, -.25, 0); block(lR, C(skin), .2, .5, .24, 0, -.25, 0);
  block(g, sh, .5, .6, .3, 0, .8, 0); block(g, C(skin), .42, .42, .42, 0, 1.32, 0); block(g, C(hair), .44, .12, .44, 0, 1.54, 0); block(g, C('#111'), .06, .06, .02, -.1, 1.36, .22); block(g, C('#111'), .06, .06, .02, .1, 1.36, .22);
  const mo = block(g, C('#5a1a1a'), .14, .04, .02, 0, 1.22, .22);
  const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(-.33, 1.05, 0); aR.position.set(.33, 1.05, 0); g.add(aL); g.add(aR); block(aL, C(skin), .16, .55, .16, 0, -.25, 0); block(aR, C(skin), .16, .55, .16, 0, -.25, 0);
  g.userData = { aL, aR, lL, lR, mo, ms: mo.scale.clone() }; return g; };
const swm = []; for (let i = 0; i < 6; i++) swm.push(mkP(['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#2ecc71', '#ff8ac8'][i], ['#f2cba8', '#c98e6a', '#e0b08c', '#8d5a3b'][i % 4], ['#2a1a0e', '#e8c34a', '#111', '#6b3a1a'][i % 4]));
const SWP = [[-4, -2.5], [-1, 2.2], [2.5, -1.5], [5, 2.5], [-5.5, 2], [4.5, -3]];
const ring2 = new THREE.Mesh(new THREE.TorusGeometry(.5, .18, 8, 20), C('#ff6a1a')); scene.add(hid(ring2)); ring2.rotation.x = Math.PI / 2;
const duck = new THREE.Group(); scene.add(hid(duck)); block(duck, C('#ffd84a'), .5, .35, .7, 0, .17, 0); block(duck, C('#ffd84a'), .3, .3, .3, 0, .5, .2); block(duck, C('#ff8a1a'), .14, .06, .16, 0, .45, .42);
const fish = new THREE.Group(); scene.add(hid(fish)); block(fish, C('#ff8a1a'), .16, .3, .5, 0, 0, 0); { const tl = block(fish, C('#ff6a1a'), .06, .3, .2, 0, 0, -.32); tl.rotation.x = .785; block(fish, C('#111'), .17, .05, .05, 0, .06, .16); }
// efektler
const wp = []; for (let i = 0; i < 90; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshLambertMaterial({ color: i % 3 ? '#7fd3ff' : '#e8f8ff', transparent: true, opacity: .8, depthWrite: false })); scene.add(m); wp.push(hid(m)); }
const sprk = []; for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#ffe08a' })); scene.add(s); sprk.push(hid(s)); }
CAPS_PLACEHOLDER
const TOWER = 2.8, JL = 5.4, CLIMB = 9.1, LOOK = 11.4, SHAKE = 13.8, FART = 16.17, LAUNCH = 17.6, APEX = 20.3, FALL = 23.0, SPL = 25.7, WAVE = 29.2, EMPTY = 31.4, GUARD = 33.9, JSAY = 37.05, ASH = 39.9, ENDC = 41.7;
const STAMPS2 = [[4.3, '12 METRE 😨', '#ff6b6b'], [10.2, 'TIRMAN 🧗', '#ffffff'], [12.5, 'YÜKSEKMİŞ 😰', '#3bd1ff'], [14.6, 'TİR TİR 🥶', '#7fd3ff'], [FART + .3, 'OSSSSS 💨', '#9ccf5a'], [LAUNCH + .05, '🚀💨', '#9ccf5a'], [22.4, '🤸🤸🤸', '#ffd84a'], [SPL + .05, 'BOMBAAA 💣💦', '#3bd1ff'], [WAVE + 1.1, 'BAY BAY 👋', '#ffffff'], [32.4, 'BOMBOŞ 🫗', '#ffd84a']];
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
  const pS = (g, x, y, z, yaw) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, yaw, 0); const u = g.userData; u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0); u.lL.rotation.set(0, 0, 0); u.lR.rotation.set(0, 0, 0); u.mo.scale.copy(u.ms); };
  hvG.visible = true; lights('#8fd0ff', new THREE.Fog('#cfe8ff', 80, 300), 1.0, .9, B3(20, 40, 30), B3(0, 0, 0));
  // su seviyesi
  const lvl = t < SPL ? 2.05 : 2.05 * (1 - sm(seg(t, SPL + .3, 28.6))) + (t > SPL && t < SPL + .8 ? .25 * Math.sin(seg(t, SPL, SPL + .8) * Math.PI) : 0);
  wtr.visible = lvl > .02; wtr.scale.y = Math.max(.01, lvl); wtr.position.y = -PDEP + lvl / 2; const wy = -PDEP + lvl;
  const bob = (i) => Math.sin(t * 2 + i) * .05;
  // ===== yüzücüler =====
  swm.forEach((g, i) => { const [x, z] = SWP[i]; const u = g.userData;
    if (t < SPL + .15) { pS(g, HVX + x, wy - 1.25 + bob(i), z, i * 1.1); u.aL.rotation.z = -.8; u.aR.rotation.z = .8; if (t > LAUNCH) { g.rotation.y = Math.atan2(-5 - x, -z) * 0 + 1.57 * (x > 0 ? -1 : 1) * .5; u.aL.rotation.x = -2.6; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); } }
    else { const e = t - SPL - .15; const d = V3(x, 0, z).normalize(); const fly = Math.min(e, 2.2); const px = x + d.x * 7 * fly, pz = z + d.z * 7 * fly, py = Math.max(0, -1.0 + 9 * fly - 4.5 * fly * fly);
      pS(g, HVX + px, py, pz, i); if (e < 2.2) { g.rotation.x = e * 5; u.aL.rotation.x = u.aR.rotation.x = -2.8; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); } else { g.rotation.x = -1.5; g.position.y = .12; } } });
  if (t < SPL + .15) { ring2.visible = true; ring2.position.set(HVX + 1.5, wy + .05 + bob(7), .8); duck.visible = true; duck.position.set(HVX - 2, wy - .05 + bob(3), -1); duck.rotation.set(0, t * .3, 0); }
  else { const e = Math.min(t - SPL - .15, 2.0); ring2.visible = duck.visible = true; ring2.position.set(HVX + 1.5 + 6 * e, Math.max(.1, 10 * e - 5 * e * e), .8 + 3 * e); ring2.rotation.set(Math.PI / 2 + e * 5, 0, 0); duck.position.set(HVX - 2 - 5 * e, Math.max(0, 12 * e - 6 * e * e), -1 - 4 * e); duck.rotation.set(e * 6, e * 4, 0); }
  // ===== karakterler =====
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy');
  if (t < TOWER) { const k = seg(t, 0, TOWER - .2); stand(A, lerp(HVX + 2, HVX - 6.5, k), lerp(9.5, 6.0, k), -2.3); stand(J, lerp(HVX + 3, HVX - 5.5, k), lerp(10.5, 7.0, k), -2.3); if (k < 1) { A.walk(t, 8, .6); J.walk(t + .2, 8, .6); } }
  else if (t < CLIMB) { stand(A, HVX + TWX + .4, 3.4, Math.PI); stand(J, HVX + TWX + 1.6, 3.7, Math.PI + .3); A.head.rotation.x = -.6; J.head.rotation.x = -.6; A.face(t > 4.0 ? 'scared' : 'shock');
    if (t > JL) { talk(J, 5.5, 8.4); J.root.rotation.y = Math.PI - 2.4; J.head.rotation.x = 0; J.armR.rotation.x = -2.9; A.head.rotation.x = -.3; A.head.rotation.y = .6; } }
  else { stand(J, HVX + TWX + 1.6, 3.7, Math.PI + .3); J.head.rotation.x = -.6; J.face(t > FART ? 'shock' : 'happy');
    if (t > SPL) { stand(J, HVX - 4, PD / 2 + 1.2, Math.PI); J.head.rotation.x = .5; J.face(t > WAVE ? 'shock' : 'happy'); J.root.position.z += t < SPL + 1.5 ? 0 : 0; if (t > SPL && t < SPL + 1.2) { J.armL.rotation.x = J.armR.rotation.x = -2.6; } }
    if (t > GUARD) { stand(J, HVX - .8, PD / 2 + .8, Math.PI + .3); J.head.rotation.x = .45; J.face('relaxed'); }
    if (t > JSAY) { talk(J, 37.1, 40.9); J.armR.rotation.x = -1.4; J.armR.rotation.z = .3; }
    if (t < LOOK) { const k = seg(t, CLIMB, LOOK - .2); stand(A, HVX + TWX, 1.55, Math.PI); A.root.position.y = k * (TWH + .15); if (k < 1) { const s = Math.sin(t * 12); A.armL.rotation.x = -2.4 + s * .5; A.armR.rotation.x = -2.4 - s * .5; A.legL.rotation.x = -s * .6; A.legR.rotation.x = s * .6; } else { A.root.position.set(HVX + TWX + .5, TWH + .15, 0); A.root.rotation.y = Math.PI / 2; } A.face('happy'); }
    else if (t < LAUNCH) { const k = seg(t, LOOK, LOOK + .6); stand(A, lerp(HVX + TWX + .5, TIP.x - .3, k), 0, Math.PI / 2); A.root.position.y = TWH + .12; if (k < 1) A.walk(t, 8, .4);
      A.head.rotation.x = .55; A.face(t < 12.0 ? 'happy' : 'scared'); if (t > SHAKE) { A.legL.rotation.z = Math.sin(t * 40) * .15; A.legR.rotation.z = -Math.sin(t * 40) * .15; A.root.position.x += Math.sin(t * 35) * .02; A.armL.rotation.x = A.armR.rotation.x = -.4; A.head.rotation.x = .3; }
      if (t > FART) { A.face(t < 16.9 ? 'shock' : 'sneaky'); A.root.position.y += Math.abs(Math.sin(t * 30)) * .05 * seg(t, FART, LAUNCH); } }
    else if (t < SPL) { let x, y, rx = 0; if (t < APEX) { const k = eo(seg(t, LAUNCH, APEX)); x = lerp(TIP.x - .3, HVX - 2, k); y = lerp(TWH + .12, 30, k); }
      else if (t < FALL) { const k = seg(t, APEX, FALL); x = lerp(HVX - 2, HVX - .5, k); y = 30 + .8 * Math.sin(k * Math.PI); rx = sm(k) * Math.PI * 6; }
      else { const k = seg(t, FALL, SPL); x = HVX - .5 + .5 * k; y = 30 - 30 * k * k + (wy - 1) * k * k; }
      // gövde merkezi etrafında döndür
      const ctr = V3(x, y + .9, 0); poseQ(A, ctr, -rx, Math.PI / 2, 0, .9); A.face(t < APEX ? 'shock' : t < FALL ? 'happy' : 'angry');
      if (t > FALL - 1.5 || (t > APEX && t < FALL)) { A.legL.rotation.x = A.legR.rotation.x = -2.0; A.armL.rotation.x = A.armR.rotation.x = -1.1; A.armL.rotation.z = .3; A.armR.rotation.z = -.3; } else { A.armL.rotation.x = A.armR.rotation.x = -2.8; A.legL.rotation.x = .3; A.legR.rotation.x = -.3; } }
    else { // boş havuz dibi
      stand(A, HVX, 1.0, 0); A.sit(); A.root.position.y = -PDEP - .65; A.face(t < EMPTY ? 'shock' : t < ASH ? 'sneaky' : 'happy'); A.head.rotation.x = t > GUARD ? -.45 : 0;
      if (t > EMPTY && t < GUARD) { const hp = A.headPos(); sprk.forEach((s, i) => { const a = t * 5 + i * 1.05; s.visible = true; s.position.set(hp.x + Math.cos(a) * .45, hp.y + .1, hp.z + Math.sin(a) * .45); s.scale.setScalar(.2); }); }
      if (t > ASH) { shades.visible = true; A.armR.rotation.x = -2.7; } } }
  // ===== cankurtaran =====
  U.root.visible = true;
  if (t < WAVE) { U.root.position.set(LGP.x, 2.68 - .5, LGP.z); U.root.rotation.y = 0; U.sit(); U.face(t > SPL ? 'shock' : 'relaxed'); if (t < SPL) { U.armR.rotation.x = -1.2; dud.visible = t > 23.4; } }
  else if (t < GUARD) { const e = t - WAVE; U.root.position.set(LGP.x + 3 * e, 2.4 + 9 * e - 1.2 * e * e, LGP.z - 7 * e); U.root.rotation.set(-e * 4, 0, e * 2); U.face('shock'); U.armL.rotation.x = U.armR.rotation.x = -2.8; if (e > 2.0) U.root.visible = false; }
  else { const k = seg(t, GUARD, GUARD + .7); stand(U, lerp(HVX + 6, HVX + 1.2, k), PD / 2 + .9, k < 1 ? -Math.PI / 2 : Math.PI - .3); if (k < 1) U.walk(t, 9, .6); U.head.rotation.x = .45; U.face('angry'); if (t > GUARD + .7 && t < 36.4) { talk(U, 34.6, 36.1, 'angry'); U.armL.rotation.z = .7; U.armR.rotation.z = -.7; U.armL.rotation.x = U.armR.rotation.x = -.3; } if (t > ASH) U.face('shock'); }
  if (dud.visible) { const hp = U.headPos(); dud.position.copy(hp).add(V3(0, -.48, .3)); }
  // ===== balık =====
  if (t > 27.8) { fish.visible = true; const f = Math.abs(Math.sin(t * 7)); fish.position.set(HVX + 2.2, -PDEP + .15 + f * .4, 2.0); fish.rotation.set(0, t, Math.sin(t * 14) * .8); }
  // ===== osuruk + iz =====
  if (t > FART && t < LAUNCH + .6) { const src = held(A, 0, .55, -.15); const ee = t - FART; fC.forEach((m, j) => { if (j > 30) return; const q = (ee * .9 + hash(j)) % 1; m.visible = true; m.position.copy(src).add(V3((hash(j * 3) - .5) * q * 1.5, -q * 3, (hash(j * 5) - .5) * q * 1.5)); m.scale.setScalar(.12 + q * .5); m.material.opacity = .6 * (1 - q); });
    if (ee < .9) rings.forEach((r, i) => { const q = ee / .9 + i * .1; if (q > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src).add(V3(0, -q * 2, 0)); r.scale.setScalar(.4 + q * 3); r.material.opacity = .8 * (1 - q); }); }
  if (t > LAUNCH && t < APEX + .5) { const p = A.root.position; fC.forEach((m, j) => { if (j < 31) return; const q = (t * 1.3 + hash(j)) % 1; m.visible = true; m.position.set(p.x - q * 3 + (hash(j * 3) - .5) * q, p.y - q * 4, p.z + (hash(j * 7) - .5) * q); m.scale.setScalar(.2 + q * .6); m.material.opacity = .5 * (1 - q); }); }
  // ===== sıçrama =====
  if (t > SPL && t < SPL + 3.5) { const e = t - SPL; wp.forEach((m, i) => { const a = hash(i) * Math.PI * 2, sp = 2 + hash(i * 3) * 9, up = 8 + hash(i * 5) * 14; const ee = Math.max(0, e - hash(i * 7) * .3);
      m.visible = ee > 0; m.position.set(HVX + Math.cos(a) * sp * ee * .9, Math.max(-1, wy + up * ee - 6 * ee * ee), Math.sin(a) * sp * ee * .6); m.scale.setScalar(.25 + hash(i * 11) * .3 + ee * .2); m.material.opacity = .85 * (1 - seg(e, 2.6, 3.5)); });
    if (e < 1.2) rings.forEach((r, i) => { const q = e / 1.2 + i * .1; if (q > 1) return; r.visible = true; r.material.color.set('#e8f8ff'); r.rotation.set(Math.PI / 2, 0, 0); r.position.set(HVX, wy + .05, 0); r.scale.setScalar(.6 + q * 8); r.material.opacity = .9 * (1 - q); });
    if (e < .6) shk = Math.max(shk, .12 * (1 - e / .6)); }
  // dalga cankurtarana
  if (t > 28.4 && t < WAVE + .6) { const e = t - 28.4; wp.forEach((m, i) => { if (i > 40) return; m.visible = true; const q = (e * 1.2 + hash(i)) % 1; m.position.set(LGP.x + (hash(i * 3) - .5) * 4, .5 + q * 3.5 * (1 - q) * 2, LGP.z + 3 - q * 4); m.scale.setScalar(.4 + hash(i) * .3); m.material.opacity = .8; }); }
  // ===== kamera =====
  if (t < TOWER) { cam.copy(B3(6, 4.5, 16)); look.copy(B3(-3, 2, 2)); fov = 58; }
  else if (t < JL) { cam.copy(B3(TWX + 3.5, 1.2, 7.5)); look.copy(B3(TWX + .8, 8, 0)); fov = 64; }
  else if (t < CLIMB) { const h = J.headPos(); const yw = J.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.5, -.1, Math.cos(yw) * 1.5)); look.copy(h).add(V3(0, -.3, 0)); fov = 50; }
  else if (t < LOOK) { cam.copy(B3(TWX + 3.5, A.root.position.y + 1.2, 6.5)); look.copy(A.root.position).add(V3(0, 1, 0)); fov = 56; }
  else if (t < 12.4) { const p = A.root.position; cam.set(p.x + .25, p.y + 1.6, p.z + .15); look.set(p.x + 4, wy, 0); fov = 70; }
  else if (t < FART) { const h = A.headPos(); cam.set(h.x + 1.5, h.y - .1, h.z + .9); look.set(h.x, h.y - .35, h.z); fov = 52; }
  else if (t < LAUNCH) { cam.copy(B3(TWX + 6.5, TWH - .5, 5)); look.copy(A.root.position).add(V3(0, .8, 0)); fov = 56; }
  else if (t < APEX) { const p = A.root.position; cam.set(p.x + 2, p.y - 1, p.z + 7); look.set(p.x, p.y + .8, p.z); fov = 60; }
  else if (t < FALL) { const p = A.root.position; cam.set(p.x + .5, p.y + .5, p.z + 6); look.set(p.x, p.y + .2, p.z); fov = 58; }
  else if (t < SPL) { cam.copy(B3(-1, 1.5, 5.6)); look.copy(A.root.position).add(V3(0, .4, 0)); fov = 46; }
  else if (t < 28.4) { cam.copy(B3(0, 4.5, 16)); look.copy(B3(0, 2.5, 0)); fov = 64; }
  else if (t < EMPTY) { cam.copy(B3(-4, 3, 8)); look.copy(B3(3, 3.5, -6)); fov = 60; }
  else if (t < GUARD) { cam.copy(B3(-2, 5.5, 9)); look.copy(B3(0, -1.6, 0)); fov = 56; }
  else if (t < JSAY) { cam.copy(B3(-1, 6, 7.2)); look.copy(B3(.3, -1, 2.4)); fov = 60; }
  else if (t < ASH) { const h = J.headPos(); const yw = J.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.5, -.2, Math.cos(yw) * 1.5)); look.copy(h).add(V3(0, -.4, 0)); fov = 50; }
  else { const h = A.headPos(); cam.set(h.x + .3, h.y + .9, h.z + 1.6); look.set(h.x, h.y - .2, h.z); fov = 52; }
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
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>HAVUZDA 🏊💦'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#3bd1ff'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'HAVUZDA OSURAN<br>ARKADAŞINA GÖNDER 🏊💨'); setHTML(el.small, 'su: yok · cankurtaran: ıslak · abdullah: tsunami'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ffd84a'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > SPL && t < SPL + .2) { fl = Math.max(fl, .5); fcol = '#e8f8ff'; }
  if (t > LAUNCH && t < LAUNCH + .2) { fl = Math.max(fl, .35); fcol = '#c8ffb0'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
