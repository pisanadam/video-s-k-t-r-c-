const LX = 9000, HX = LX, BX = LX + 40, YX = LX + 80;
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const signM = (txt, bg, fg, w = 512, h = 128, sz = 70) => { const o = kCan(w, h); o.draw('s', (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = fg; g.font = `900 ${sz}px "DejaVu Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, W / 2, H / 2 + 4); }); return new THREE.MeshBasicMaterial({ map: o.t }); };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const cheer = (c, t, i = 0) => { c.face('happy'); c.root.position.y = Math.abs(Math.sin(t * 9 + i)) * .35; c.armL.rotation.x = c.armR.rotation.x = -2.9; c.armL.rotation.z = -.3; c.armR.rotation.z = .3; };
const sets = [];
// EV
const home = new THREE.Group(); home.position.x = HX; scene.add(home); sets.push(hid(home));
{ const wood = pixTex(32, 32, g => { for (let i = 0; i < 4; i++) { g.fillStyle = ['#b07a45', '#a06d3c', '#b8844f', '#9a673a'][i]; g.fillRect(0, i * 8, 32, 8); } }); wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(6, 5);
  block(home, L(wood), 14, .1, 10, 0, -.05, 0); block(home, C('#f3d9b1'), 14, 4, .2, 0, 2, -3.2); block(home, C('#f3d9b1'), .2, 4, 10, -7, 2, 0); block(home, C('#c94f6d'), 5, .05, 3, 0, .01, .5);
  block(home, C('#3f6fb3'), 3, .5, 1, -3.5, .45, -2.4); block(home, C('#3f6fb3'), 3, .8, .3, -3.5, .9, -2.85); block(home, C('#3f6fb3'), .3, .7, 1, -5, .55, -2.4); block(home, C('#3f6fb3'), .3, .7, 1, -2, .55, -2.4);
  block(home, C('#ffffff'), 1.8, 1.3, .06, 2.6, 2.2, -3.08); block(home, C('#9fd8ff'), 1.6, 1.1, .07, 2.6, 2.2, -3.07); block(home, C('#6b4a2a'), 1, .7, .06, -3.5, 2.4, -3.08); block(home, C('#2e7d32'), .8, .5, .07, -3.5, 2.4, -3.07);
  block(home, C('#8b5a2b'), .5, .6, .5, 5.5, .3, -2.5); block(home, C('#2e9d4f'), .7, .7, .7, 5.5, .95, -2.5); }
// BAKKAL
const shop = new THREE.Group(); shop.position.x = BX; scene.add(shop); sets.push(hid(shop));
{ block(shop, C('#d9d2c3'), 14, .1, 10, 0, -.05, 0); block(shop, C('#e6f0d8'), 10, 4, .2, 0, 2, -3.2); block(shop, C('#e6f0d8'), .2, 4, 7, -5, 2, .3); block(shop, C('#e6f0d8'), .2, 4, 7, 5, 2, .3);
  plane(shop, signM('BAKKAL', '#c0392b', '#ffffff'), 3.2, .8, 0, 3.45, -3.05);
  const cols = ['#e74c3c', '#f1c40f', '#3498db', '#2ecc71', '#ff7cc8', '#e67e22', '#9b59b6'];
  for (let r = 0; r < 3; r++) { block(shop, C('#8b5a2b'), 8, .08, .55, 0, .9 + r * .75, -2.8); for (let i = 0; i < 16; i++) block(shop, C(cols[(i * 3 + r) % 7]), .32, .45, .35, -3.7 + i * .5, 1.17 + r * .75, -2.8); }
  block(shop, C('#a8743f'), 4, 1.0, .8, 0, .5, -.4); block(shop, C('#7a4f28'), 4.1, .08, .9, 0, 1.02, -.4); block(shop, C('#333'), .5, .3, .4, -1.4, 1.2, -.5); }
// OKUL BAHÇESİ
const yard = new THREE.Group(); yard.position.x = YX; scene.add(yard); sets.push(hid(yard));
{ const tiles = pixTex(32, 32, g => { g.fillStyle = '#b9b9b9'; g.fillRect(0, 0, 32, 32); g.fillStyle = '#a8a8a8'; g.fillRect(0, 0, 16, 16); g.fillRect(16, 16, 16, 16); }); tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(12, 10);
  block(yard, L(tiles), 30, .1, 24, 0, -.05, 0); block(yard, C('#e8c07a'), 22, 6, .4, 0, 3, -6.5); plane(yard, signM('OKUL', '#1d3fb3', '#ffffff'), 3.2, .8, 0, 5.2, -6.28);
  for (let i = -4; i <= 4; i++) { if (i === 0) continue; block(yard, C('#9fd8ff'), 1.3, 1.2, .1, i * 2.3, 3.6, -6.28); } block(yard, C('#7a4f28'), 1.6, 2.6, .1, 0, 1.3, -6.28);
  [-9, 9].forEach(x => { block(yard, C('#6b4a2a'), .4, 2.2, .4, x, 1.1, -4); block(yard, C('#2e9d4f'), 2.2, 2.2, 2.2, x, 3, -4); }); }
// MONT
const mkMont = par => { const g = new THREE.Group(); par.add(g); const P = C('#ff7cc8'); block(g, P, .6, .72, .32, 0, 0, 0); block(g, P, .22, .62, .24, -.42, -.02, 0); block(g, P, .22, .62, .24, .42, -.02, 0); block(g, C('#ffffff'), .12, .12, .02, -.14, .14, .17); block(g, C('#ffd0e8'), .62, .14, .34, 0, .38, 0); return g; };
const mont = mkMont(scene); hid(mont);
const worn = []; { const P = C('#ff7cc8'); const tg = new THREE.Group(); sen.body.add(tg); worn.push(hid(tg)); block(tg, P, .58, .7, .33, 0, 1.16, 0); block(tg, C('#ffd0e8'), .6, .12, .35, 0, 1.5, 0); block(tg, C('#ffffff'), .12, .12, .02, -.14, 1.3, .17);
  [sen.armL, sen.armR].forEach(a => { const g = new THREE.Group(); a.add(g); worn.push(hid(g)); block(g, P, .3, .62, .3, 0, -.25, 0); }); }
// BONBON
const CANDY = ['#ff4f9a', '#ffd84a', '#5fd3ff', '#7cff6a', '#ff8a3d', '#b26bff'];
const bnBox = new THREE.Group(); scene.add(bnBox); hid(bnBox); block(bnBox, C('#ffffff'), .5, .18, .34, 0, .09, 0); block(bnBox, C('#ff7cc8'), .52, .05, .36, 0, .2, 0); for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), C(CANDY[i])); m.position.set(-.18 + (i % 3) * .18, .27, i < 3 ? -.08 : .08); bnBox.add(m); }
const candies = []; for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), new THREE.MeshLambertMaterial({ color: CANDY[i % 6], emissive: CANDY[i % 6], emissiveIntensity: .25 })); scene.add(m); candies.push(hid(m)); }
// MOTOR
const moto = new THREE.Group(); scene.add(moto); hid(moto);
{ const R = C('#d32f2f'), K = C('#222'); block(moto, R, .34, .36, 1.1, 0, .6, 0); block(moto, K, .34, .1, .5, 0, .83, -.2); block(moto, R, .1, .6, .1, 0, .75, .55); block(moto, K, .8, .07, .07, 0, 1.08, .58); block(moto, C('#bbb'), .1, .1, .5, .2, .38, -.45);
  [.58, -.52].forEach(z => { const w = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .14, 16), K); w.rotation.z = Math.PI / 2; w.position.set(0, .3, z); moto.add(w); const h = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .16, 10), C('#999')); h.rotation.z = Math.PI / 2; h.position.set(0, .3, z); moto.add(h); }); }
const headL = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), new THREE.MeshBasicMaterial({ color: '#555' })); headL.position.set(0, .82, .62); moto.add(headL);
CAPS_PLACEHOLDER
const FART = 31.89;
const STAMPS2 = [[5.65, 'MONT? 🧥', '#ff8ac8'], [7.2, 'PEMBE MONT 🧥💗', '#ff8ac8'], [11.5, 'MOD!!! 😤', '#ff3b3b'], [16.65, 'BON? 🍬', '#ffd84a'], [18.4, 'BONBON 🍬🍬', '#ffd84a'], [21.6, 'MOD!!! 😤😤', '#ff3b3b'], [24.75, 'MOT? 🏍️', '#7fd0ff'], [27.2, 'MOTOR 🏍️', '#7fd0ff'],
  [FART + .05, 'OSSSSSSS 💨', '#9ccf5a'], [34.0, 'MONT UÇTU 🧥🚀', '#ff8ac8'], [35.25, 'BONBON YAĞMURU 🍬', '#ffd84a'], [36.75, 'VRIIIN 🏍️💨', '#7fd0ff'], [44.9, 'BU DA OLUR 😎', '#ffffff']];
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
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
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.15) contrast(1.06)';
  const A = sen; shades.visible = false; const f8 = Math.floor(t * 8);
  const S = t < 12.7 ? 0 : t < 22.8 ? 1 : 2; sets[S].visible = true; const SX = [HX, BX, YX][S];
  if (S === 2) lights('#8fd3ff', null, 1.0, .9, V3(YX + 10, 30, 15), V3(YX, 0, 0)); else lights('#20222a', null, 1.0, .6, V3(SX + 4, 12, 8), V3(SX, 0, 0));
  A.root.visible = true; const hA = () => A.headPos();
  let carryM = false, carryB = false;
  // ===== EV =====
  if (S === 0) { const W = wife; W.root.visible = true;
    A.root.position.set(HX - 1.1, 0, .3); A.root.rotation.y = Math.PI / 2; W.root.position.set(HX + 1.1, 0, .3); W.root.rotation.y = -Math.PI / 2; W.face('relaxed');
    if (t < 1.72) A.face('happy'); else if (t < 4.0) { A.face('talk'); A.armL.rotation.x = A.armR.rotation.x = -1.3; A.armL.rotation.z = .4; A.armR.rotation.z = -.4; A.root.position.y = Math.abs(Math.sin(t * 6)) * .06; }
    else if (t < 8.9) { A.face(t < 7.06 ? 'happy' : 'shock'); if (t > 4.4 && t < 6.7) { W.face('talk'); W.head.rotation.z = Math.sin(t * 3) * .12; } }
    else { A.face('angry'); A.armL.rotation.x = A.armR.rotation.x = -2.6 + Math.sin(t * 12) * .3; A.armL.rotation.z = -.3; A.armR.rotation.z = .3; A.root.position.y = Math.abs(Math.sin(t * 7)) * .15; shk = .01; W.face('shock'); }
    if (t > 7.0) { mont.visible = true; const up = t < 8.9 ? eo(seg(t, 7.0, 7.5)) : 0; W.armL.rotation.x = W.armR.rotation.x = -1.4 - up * .6; mont.position.copy(held(W, 0, 1.2 + up * .45, .8)); mont.rotation.set(0, W.root.rotation.y, 0); if (t < 8.48) { stars.forEach((s, i) => { const a = t * 4 + i * 1.57; s.visible = true; s.position.copy(mont.position).add(V3(Math.cos(a) * .5, Math.sin(a) * .5, .2)); s.scale.setScalar(.18); }); } }
  }
  // ===== BAKKAL =====
  else if (S === 1) { const U = usta; U.root.visible = true; U.root.position.set(BX, 0, -1.4); U.root.rotation.y = 0; U.face('relaxed'); carryM = true;
    if (t < 14.0) { const k = seg(t, 12.7, 13.9); A.root.position.set(BX + lerp(2.6, .1, k), 0, lerp(5.5, .6, k)); A.root.rotation.y = Math.atan2(-2.5, -4.9); if (k < 1) A.walk(t, 13, .9); A.face('relaxed'); }
    else { A.root.position.set(BX + .1, 0, .6); A.root.rotation.y = Math.PI;
      if (t < 15.7) { A.face('talk'); A.armR.rotation.x = -1.3; }
      else if (t < 20.1) { A.face(t < 18.1 ? 'relaxed' : 'shock'); if (t < 17.8) { U.face('talk'); U.head.rotation.z = Math.sin(t * 3) * .12; } }
      else { A.face('angry'); A.armL.rotation.x = A.armR.rotation.x = -2.6 + Math.sin(t * 12) * .3; A.armL.rotation.z = -.3; A.armR.rotation.z = .3; A.root.position.y = Math.abs(Math.sin(t * 7)) * .15; shk = .01; U.face('shock'); } }
    if (t > 18.1) { bnBox.visible = true; if (t < 19.0) { const k = eo(seg(t, 18.1, 18.8)); U.armL.rotation.x = U.armR.rotation.x = -1.3; bnBox.position.set(BX + .05, 1.06 + Math.sin(k * Math.PI) * .25, lerp(-.75, -.2, k)); bnBox.rotation.set(0, 0, 0); } else carryB = true; } }
  // ===== OKUL BAHÇESİ =====
  else { const H = hoca; H.root.visible = true; carryM = t < 28.7; carryB = t < 28.7;
    if (t < 27.0) { H.root.position.set(YX + 1.2, 0, .2); H.root.rotation.y = -Math.PI / 2; H.face(t > 24.1 && t < 26.7 ? 'talk' : 'relaxed'); if (t > 24.1 && t < 26.7) { H.armR.rotation.x = -2.2; H.armR.rotation.z = .3 + Math.sin(t * 6) * .2; } }
    else { const k = seg(t, 27.0, 28.1); H.root.position.set(YX + lerp(4.5, 2.0, k), 0, lerp(2.2, 2.1, k)); H.root.rotation.y = k < 1 ? -Math.PI / 2 : -.7; if (k < 1) H.walk(t, 10, .6); H.armL.rotation.x = H.armR.rotation.x = k < 1 ? -1.2 : 0; H.face(t > 31.9 ? 'shock' : 'happy'); if (t > 28.7) { H.root.position.set(YX + 3.6, 0, -2.0); H.root.rotation.y = -1.0; H.face(t > 31.9 ? 'shock' : 'relaxed'); } }
    // Abdullah
    if (t < 41.65) { const k = seg(t, 22.8, 23.9); A.root.position.set(YX + lerp(-5.5, -1.2, k), 0, .2); A.root.rotation.y = Math.PI / 2; if (k < 1) A.walk(t, 13, .9);
      if (t < 24.1) A.face('relaxed'); else if (t < 28.7) A.face(t < 27.0 ? 'relaxed' : 'shock');
      else if (t < 33.9) { A.face('angry'); A.armL.rotation.x = A.armR.rotation.x = -.3; A.armL.rotation.z = -.4; A.armR.rotation.z = .4; A.body.rotation.x = .12; shk = Math.max(shk, .012 + .03 * seg(t, 28.7, FART)); A.root.position.x += Math.sin(t * 60) * .02;
        puffs(t, held(A, 0, .8, -.35), V3(-1, .2, 0), FART, 2.2, 24, 0, 2.2); const e = t - FART; if (e > 0 && e < 1.5) { rings.forEach((r, i) => { const ee = e * .9 + i * .12; if (ee > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, Math.PI / 2, 0); r.position.set(YX - 1.5 - ee * 4, 1.0, .2); r.scale.setScalar(.3 + ee * 3.2); r.material.opacity = .8 * (1 - ee); }); if (e < .5) shk = .06; } }
      else { A.face(t < 38.4 ? 'shock' : 'happy'); A.head.rotation.x = t < 38.1 ? -.5 : 0; if (t > 39.9 && t < 41.0) { const k2 = seg(t, 40.3, 40.6); A.head.rotation.x = -.2; if (k2 > 0 && k2 < 1) { A.face('shock'); } if (t > 40.6) { A.face('happy'); A.root.position.y = Math.abs(Math.sin(t * 9)) * .15; } } } }
    else { A.face('relaxed'); }
    // eşyalar yerde
    if (t >= 28.7) { const mp0 = V3(YX - .2, .16, 1.1);
      // mont
      mont.visible = true; if (t < 33.95) { mont.position.copy(mp0); mont.rotation.set(-Math.PI / 2, 0, .3); } else if (t < 38.11) { const e = t - 33.95; mont.position.set(mp0.x - e * .3, mp0.y + Math.min(6, e * 4 - e * e * .2), mp0.z - e * .2); mont.rotation.set(e * 5, e * 3, e * 2); }
      else if (t < 38.55) { const k = seg(t, 38.11, 38.55); const tgt = held(A, 0, 1.16, 0); mont.position.set(lerp(YX - 1.2, tgt.x, k), lerp(5, tgt.y, k), lerp(.2, tgt.z, k)); mont.rotation.set(0, Math.PI / 2, 0); }
      else mont.visible = false;
      // kutu + bonbonlar
      const bp0 = V3(YX - .3, 0, -1.0); if (t < 35.17) { bnBox.visible = true; bnBox.position.copy(bp0); bnBox.rotation.set(0, .4, 0); if (t > FART + .3) bnBox.position.y = Math.abs(Math.sin(t * 25)) * .05; }
      else { const e = t - 35.17; candies.forEach((m, i) => { const a = i * 2.4, sp = 1.4 + hash(i) * 2.2, vy = 5 + hash(i * 3) * 3; const y = .3 + vy * e - 4.9 * e * e; if (i === 0 && t > 39.93) return; m.visible = true; m.position.set(bp0.x + Math.cos(a) * sp * Math.min(e, 1.6), Math.max(.09, y), bp0.z + Math.sin(a) * sp * Math.min(e, 1.6)); });
        if (e < .6) puffs(t, V3(bp0.x, .4, bp0.z), V3(0, 1, 0), 35.17, .8, 12, 30, 1.2);
        if (t > 39.93 && t < 40.6) { const k = seg(t, 39.93, 40.6), h = hA(); const m = candies[0]; m.visible = true; m.position.set(lerp(YX + .8, h.x + .2, k), lerp(.5, h.y - .1, k) + Math.sin(k * Math.PI) * 1.6, lerp(1.2, h.z, k)); } } }
    // motor
    if (t >= 27.0) { moto.visible = true; const run = t > 36.69; let mp = V3(YX + lerp(4.0, 1.2, eo(seg(t, 27.0, 28.1))), 0, 2.2), ry = -Math.PI / 2;
      if (t > 41.65) { const a = Math.max(0, t - 42.0) * .85; mp = V3(YX + Math.sin(a) * 2.6 - 0, 0, Math.cos(a) * 2.6 - .4); ry = Math.atan2(Math.cos(a), -Math.sin(a)); }
      moto.position.copy(mp); moto.rotation.set(0, ry, 0); if (run) { moto.position.y = Math.abs(Math.sin(t * 40)) * .025; headL.material.color.set('#fff7b0'); puffs(t, moto.localToWorld(V3(.2, .4, -.75)), V3(0, .3, 0).add(V3(0, 0, -1).applyAxisAngle(V3(0, 1, 0), ry)), t - ((t - 36.69) % .9), .9, 6, 44 + Math.floor((t - 36.69) / .9) % 2 * 6, .6); } else headL.material.color.set('#555');
      if (t > 41.65) { A.root.position.copy(moto.localToWorld(V3(0, .36, -.2))); A.root.rotation.y = ry; A.sit(); A.armL.rotation.x = A.armR.rotation.x = -1.35; A.face(t < 43.0 ? 'happy' : 'relaxed'); if (t > 43.0) shades.visible = true; } } }
  if (t > 38.5) worn.forEach(m => m.visible = true);
  if (carryM && t > 12.7) { mont.visible = true; mont.position.copy(held(A, .5, .95, .1)); mont.rotation.set(0, A.root.rotation.y, 0); A.armR.rotation.x = Math.min(A.armR.rotation.x, -.4); }
  if (carryB) { bnBox.visible = true; bnBox.position.copy(held(A, -.45, .75, .25)); bnBox.rotation.set(0, A.root.rotation.y, 0); A.armL.rotation.x = Math.min(A.armL.rotation.x, -.7); }
  // kameralar
  const mp = moto.position;
  if (t < 2.02) { cam.set(HX + .5, 2.4, 6.2); look.set(HX, 1.2, 0); fov = 55; }
  else if (t < 4.44) { const h = hA(); cam.set(h.x + 1.7, h.y - .05, h.z + 1.1); look.set(h.x, h.y - .1, h.z); fov = 50; }
  else if (t < 7.06) { const h = wife.headPos(); cam.set(h.x - 1.7, h.y - .05, h.z + 1.1); look.set(h.x, h.y - .1, h.z); fov = 50; }
  else if (t < 8.98) { cam.set(HX, 1.9, 4.0); look.set(HX, 1.5, .2); fov = 55; }
  else if (t < 12.7) { const h = hA(); const z = lerp(1.9, 1.4, seg(t, 9, 12.6)); cam.set(h.x + z, h.y - .1, h.z + z * .6); look.set(h.x, h.y - .05, h.z); fov = 52; }
  else if (t < 14.02) { cam.set(BX + 3.2, 2.0, 7.5); look.set(BX, 1.3, 0); fov = 55; }
  else if (t < 15.94) { const h = hA(); cam.set(BX + .7, 2.15, -2.2); look.set(h.x, h.y - .2, h.z); fov = 50; }
  else if (t < 18.16) { const h = usta.headPos(); cam.set(h.x + 1.0, h.y - .05, h.z + 1.75); look.set(h.x, h.y - .1, h.z); fov = 50; }
  else if (t < 20.18) { cam.set(BX + 3.6, 1.8, .3); look.set(BX, 1.15, -.3); fov = 55; }
  else if (t < 22.8) { const h = hA(); cam.set(h.x + .9, h.y + .05, h.z - 1.5); look.set(h.x, h.y - .05, h.z); fov = 52; }
  else if (t < 24.12) { cam.set(YX - 1, 3, 8); look.set(YX - 1, 1, 0); fov = 55; }
  else if (t < 27.04) { const h = hoca.headPos(); cam.set(h.x - 1.7, h.y - .05, h.z + 1.2); look.set(h.x, h.y - .1, h.z); fov = 50; }
  else if (t < 28.76) { cam.set(YX + .5, 2.0, 7.0); look.set(YX + .8, .8, 1.2); fov = 55; }
  else if (t < 30.58) { const h = hA(); const z = lerp(2.0, 1.3, seg(t, 28.8, 30.5)); cam.set(h.x + z, h.y - .1, h.z + z * .6); look.set(h.x, h.y - .05, h.z); fov = 52; }
  else if (t < 33.95) { cam.set(YX - .6, 2.2, 6.0); look.set(YX - 2.2, 1.1, 0); fov = 58; }
  else if (t < 35.17) { cam.set(YX + 1.0, 1.3, 6.0); look.copy(mont.position); fov = 60; }
  else if (t < 36.69) { cam.set(YX + 1.6, 2.2, 4.6); look.set(YX - .3, 1.2, -1.0); fov = 58; }
  else if (t < 38.11) { cam.set(mp.x + 2.0, 1.0, mp.z + 2.6); look.set(mp.x, .6, mp.z); fov = 52; }
  else if (t < 39.93) { const h = hA(); cam.set(h.x + 2.6, h.y - .2, h.z + 1.5); look.set(h.x, h.y - .5, h.z); fov = 55; }
  else if (t < 41.65) { const h = hA(); cam.set(h.x + 2.1, h.y + .1, h.z + 1.4); look.set(h.x, h.y - .35, h.z); fov = 52; }
  else if (t < 43.07) { cam.set(YX, 3.6, 7.8); look.set(YX, .6, 0); fov = 55; }
  else if (t < 46.21) { const h = hA(); cam.set(h.x + 2.2, h.y + .2, h.z + 2.2); look.set(h.x, h.y - .3, h.z); fov = 55; }
  else { const a = (t - 46.21) * .2; cam.set(YX + Math.sin(a) * 7, 3.2, Math.cos(a) * 7); look.set(YX, 1, 0); fov = 58; }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .05; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > 46.1) filt += ` brightness(${1 - .6 * seg(t, 46.1, 46.5)})`;
  if (t > 28.76 && t < FART) filt += ` sepia(${.5 * seg(t, 28.76, 30.5)}) hue-rotate(-30deg) saturate(${1 + seg(t, 28.76, 30.5)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > 46.1 ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.opacity = cap ? 1 : 0; el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /MONT|BON|MOT/.test(cap) && /"/.test(cap) ? '#ffd84a' : /MOD!/.test(cap) ? '#ff6b6b' : '#fff';
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 1.6) { setHTML(el.title, 'JENNY MOD MU? MONT MU? BON MU? 😭<br>HEPSİ AYNI OKUNUYOR'); setHTML(el.small, ''); el.title.style.fontSize = '3.7cqw'; el.title.style.top = '22%'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.35, 1.6)); el.small.style.opacity = 0; }
  else if (t < 46.1) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'JENNY MODU BAŞKA DUYAN<br>ARKADAŞINA GÖNDER 🧥🍬🏍️'); setHTML(el.small, 'istenen: mod · gelen: mont + bonbon + motor'); el.title.style.fontSize = '5.0cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.6cqw'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, 46.2, 46.6); el.small.style.opacity = seg(t, 46.7, 47.1); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > 35.17 && t < 35.4) { fl = Math.max(fl, .35); fcol = '#ffd0ec'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
