const GX = 24000;
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const jen = (g, W, H, f, sz) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = f % 2 ? '#ff5fb0' : '#ff7cc0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(hash(i + f * 31) * W, hash(i * 7 + f) * H, W / 26, W / 26); } g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = sz / 6; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.strokeText('JENNY MOD', W / 2, H / 2); g.fillText('JENNY MOD', W / 2, H / 2); };
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
// ===== JONNY BRO =====
const jonny = makeChar({ skin: '#f2cba8', hair: '#e8c34a', shirt: '#2f5d9e', sleeve: '#f2cba8', pants: '#2f5d9e', shoe: '#5a3a20', eye: '#2a6bd0', bangs: true }); all.push(jonny);
{ block(jonny.head, C('#d63a3a'), .54, .14, .54, 0, .55, 0); block(jonny.head, C('#d63a3a'), .44, .04, .26, 0, .5, -.36); block(jonny.body, C('#1f3f70'), .52, .04, .27, 0, 1.25, 0); block(jonny.body, C('#2a2a2a'), .12, .1, .02, -.12, 1.0, .13); }
// ===== TAMİRHANE =====
const gar = new THREE.Group(); gar.position.x = GX; scene.add(gar); hid(gar);
const conT = pixTex(16, 16, (g, w, h) => noisy(g, w, h, [150, 150, 152], 16)); conT.wrapS = conT.wrapT = THREE.RepeatWrapping; conT.repeat.set(12, 8);
const wallG = pixTex(16, 16, (g, w, h) => { noisy(g, w, h, [120, 136, 156], 10); g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(0, 7, 16, 1); }); wallG.wrapS = wallG.wrapT = THREE.RepeatWrapping; wallG.repeat.set(8, 3);
const signT2 = pixTex(512, 96, g => { g.fillStyle = '#1b2a4a'; g.fillRect(0, 0, 512, 96); g.fillStyle = '#ffd84a'; g.fillRect(6, 6, 500, 84); g.fillStyle = '#b22234'; g.font = '900 52px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BRO AUTO REPAIR', 256, 50); }, true);
const flagT = pixTex(76, 40, g => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#b22234'; g.fillRect(0, i * 40 / 13, 76, 40 / 13 + .5); } g.fillStyle = '#3c3b6e'; g.fillRect(0, 0, 30, 21.5); g.fillStyle = '#fff'; for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) g.fillRect(2 + x * 4.6 + (y % 2) * 2, 2 + y * 4, 1.5, 1.5); }, true);
const ceilHole = []; const debris = [];
{ block(gar, L(conT), 60, .2, 50, 0, -.1, 0); block(gar, C('#4a7a3a'), 80, .1, 60, 0, -.12, 20);
  const WM = L(wallG); block(gar, WM, 16, 4.6, .2, 0, 2.3, -5); block(gar, WM, .2, 4.6, 10, -8, 2.3, 0); block(gar, WM, .2, 4.6, 10, 8, 2.3, 0);
  block(gar, WM, 4.8, 4.6, .2, -5.6, 2.3, 5); block(gar, WM, 4.8, 4.6, .2, 5.6, 2.3, 5); block(gar, WM, 6.4, 1.2, .2, 0, 4.0, 5);
  plane(gar, L(signT2), 5, .9, 0, 4.0, 5.11);
  const CM = C('#6a7484'); [[-5, 6, 10], [5, 6, 10]].forEach(([x, w, d]) => block(gar, CM, w, .2, d, x, 4.6, 0)); block(gar, CM, 4, .2, 3.4, 0, 4.6, -3.3); block(gar, CM, 4, .2, 3.4, 0, 4.6, 3.3);
  ceilHole.push(block(gar, CM, 4, .2, 3.2, 0, 4.6, 0)); block(gar, C('#3a3f48'), 16.4, .3, 10.4, 0, 4.85, 0);
  for (let i = 0; i < 3; i++) { const l = block(gar, new THREE.MeshBasicMaterial({ color: '#fffbe0' }), 1.6, .06, .2, -4 + i * 4, 4.48, -2); }
  // alet duvarı
  block(gar, C('#c9a46a'), 5, 1.8, .06, -3, 2.2, -4.88); for (let i = 0; i < 9; i++) { block(gar, C(['#d63a3a', '#999', '#2e86de'][i % 3]), .08, .5 + hash(i) * .3, .04, -5.1 + i * .5, 2.2, -4.82); block(gar, C('#888'), .2, .08, .04, -5.1 + i * .5, 2.5, -4.82); }
  block(gar, C('#8a5a2b'), 3, .1, 1, -3, 1.0, -4.4); block(gar, C('#d63a3a'), .9, .6, .5, -3.8, 1.35, -4.4);
  for (let i = 0; i < 4; i++) { const tr = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .26, 16), C('#1a1a1a')); tr.position.set(-6.6, .13 + i * .27, -3.6); gar.add(tr); }
  const br = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, .95, 12), C('#2e7d32')); br.position.set(6.8, .48, -4.2); gar.add(br); const br2 = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, .95, 12), C('#c0392b')); br2.position.set(6.0, .48, -4.3); gar.add(br2);
  block(gar, C('#ffffff'), .06, 3.6, .06, 9.5, 1.8, 7); plane(gar, L(flagT), 1.6, .85, 10.3, 3.1, 7.0); plane(gar, L(flagT), 1.6, .85, 10.3, 3.1, 6.99, Math.PI);
  block(gar, C('#3b6f3b'), 1.4, 1.4, 1.4, -11, .7, 9); block(gar, C('#3b6f3b'), 1.4, 1.4, 1.4, 12, .7, 10); }
for (let i = 0; i < 16; i++) debris.push(hid(block(scene, C(i % 3 ? '#6a7484' : '#3a3f48'), .3 + hash(i) * .4, .12, .3 + hash(i * 3) * .4, 0, 0, 0)));
// araba
const carG = new THREE.Group(); scene.add(hid(carG)); const carM = new THREE.MeshLambertMaterial({ color: '#c62828', emissive: '#000000' }); const wsT = kCan(256, 160), winS = new THREE.MeshBasicMaterial({ color: '#223042' });
let hoodG, exhP;
{ block(carG, carM, 4.0, .75, 1.9, 0, .62, 0); block(carG, carM, 2.1, .7, 1.7, -.35, 1.35, 0); block(carG, C('#222'), 4.06, .14, 1.94, 0, .3, 0);
  const ws = plane(carG, winS, 1.5, .55, .72, 1.35, 0, Math.PI / 2); ws.userData.ws = 1; plane(carG, winS, 1.0, .5, -.35, 1.35, .86); plane(carG, winS, 1.0, .5, -.35, 1.35, -.86, Math.PI); plane(carG, winS, 1.4, .5, -1.41, 1.35, 0, -Math.PI / 2);
  [[1.3, .97], [-1.3, .97], [1.3, -.97], [-1.3, -.97]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(.38, .38, .28, 14), C('#151515')); w.rotation.x = Math.PI / 2; w.position.set(x, .38, z); carG.add(w); const h = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .3, 10), C('#bbb')); h.rotation.x = Math.PI / 2; h.position.set(x, .38, z); carG.add(h); });
  block(carG, new THREE.MeshBasicMaterial({ color: '#fff6b0' }), .04, .2, .4, 2.01, .75, .6); block(carG, new THREE.MeshBasicMaterial({ color: '#fff6b0' }), .04, .2, .4, 2.01, .75, -.6); block(carG, new THREE.MeshBasicMaterial({ color: '#ff3030' }), .04, .18, .35, -2.01, .78, .62); block(carG, new THREE.MeshBasicMaterial({ color: '#ff3030' }), .04, .18, .35, -2.01, .78, -.62);
  block(carG, C('#555'), 1.1, .3, 1.3, 1.35, 1.05, 0); hoodG = new THREE.Group(); hoodG.position.set(.8, 1.0, 0); carG.add(hoodG); block(hoodG, carM, 1.25, .06, 1.85, .62, 0, 0);
  exhP = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .4, 10), C('#8a8a8a')); exhP.rotation.z = Math.PI / 2; exhP.position.set(-2.1, .32, .55); carG.add(exhP); }
const carL = new THREE.PointLight('#ff4fa8', 0, 8, 1.4); scene.add(carL);
const CAR0 = V3(GX, 0, -.8);
// bilgisayar arabası + kablo
const cart = new THREE.Group(); cart.position.set(3.4, 0, .8); gar.add(cart); const monT = kCan(320, 200);
{ block(cart, C('#666'), .9, .08, .7, 0, .8, 0); block(cart, C('#666'), .9, .08, .7, 0, .25, 0); [[-.4, -.3], [.4, -.3], [-.4, .3], [.4, .3]].forEach(([a, b]) => block(cart, C('#444'), .05, .8, .05, a, .4, b)); block(cart, C('#222'), .3, .45, .5, -.25, .5, 0);
  block(cart, C('#111'), .85, .55, .06, .05, 1.2, -.05); plane(cart, new THREE.MeshBasicMaterial({ map: monT.t }), .78, .48, .05, 1.2, -.015); block(cart, C('#222'), .1, .3, .1, .05, .95, -.1); }
const monL = new THREE.PointLight('#ff4fa8', 0, 5, 1.4); monL.position.set(GX + 3.45, 1.3, 1.5); scene.add(monL);
const cableB = []; for (let i = 0; i < 24; i++) cableB.push(hid(block(scene, C('#111'), .06, .06, .06, 0, 0, 0)));
// kumanda
const remG = new THREE.Group(); scene.add(hid(remG)); block(remG, C('#1c1c1c'), .14, .22, .05, 0, 0, 0); block(remG, C('#999'), .015, .28, .015, .04, .24, 0); const remLED = new THREE.MeshBasicMaterial({ color: '#550000' }); block(remG, remLED, .05, .05, .02, 0, .05, .03); block(remG, new THREE.MeshBasicMaterial({ color: '#ff5fb0' }), .06, .03, .02, 0, -.05, .03);
// alev
const flame = []; for (let i = 0; i < 30; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ff8ac8' : '#9cff5a', transparent: true, depthWrite: false })); scene.add(m); flame.push(hid(m)); }
CAPS_PLACEHOLDER
const OPEN = 17.8, SHK = 19.1, PNK = 27.0, LIFT = 27.9, FART = 30.54, SUCK = 32.6, ROCKET = 35.3, REVEAL = 37.5, DAD = 40.7, POINT = 42.6, ENDC = 45.8, PRESS = 25.4;
const STAMPS2 = [[9.25, 'ŞÜPHELİ 🤨', '#ff3b3b'], [13.6, '❓❓❓', '#ffd84a'], [16.4, 'TAK 🔌', '#7fd0ff'], [OPEN + .05, 'JENNY MOD 💗', '#ff8ac8'], [SHK + .05, 'BRRRRR 🚗', '#ffd84a'], [PRESS + .02, 'BİP 🔴', '#ff3b3b'], [LIFT + .05, 'UÇAN ARABA 🚗💗', '#ff8ac8'],
  [FART + .05, 'OSSSSSSS 💨', '#9ccf5a'], [SUCK + .2, 'SLURP 🌀', '#9ccf5a'], [ROCKET + .05, 'ROKET 🚀', '#ff8a3a'], [36.1, 'TAVAN: YOK 🏚️', '#ffffff'], [REVEAL + .05, 'KUMANDA 🎮', '#ff3b3b'], [DAD + .9, 'BABA 😡', '#ff3b3b'], [POINT + .05, 'O YAPTI 👉', '#ffd84a']];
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
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.15) contrast(1.06)';
  const A = sen, J = jonny, D = usta; const f8 = Math.floor(t * 8);
  gar.visible = true; lights('#8fd0ff', null, .85, .7, V3(GX + 6, 14, 10), V3(GX, 0, 0));
  const jOn = t > OPEN;
  // ekranlar
  if (!jOn) monT.draw('d', (g, W, H) => { g.fillStyle = '#1d3fb3'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = '900 30px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t > 15.3 ? 'CAR LINK 🔌' : 'PC 💻', W / 2, H / 2); });
  else monT.draw('j' + (f8 % 2), (g, W, H) => jen(g, W, H, f8, 54));
  wsT.draw('j' + (f8 % 2), (g, W, H) => jen(g, W, H, f8, 40)); winS.map = jOn ? wsT.t : null; winS.color.set(jOn ? '#ffffff' : '#223042'); winS.needsUpdate = true;
  monL.intensity = jOn ? 1.6 : .5; monL.color.set(jOn ? '#ff4fa8' : '#6fa0ff');
  // ---- araba ----
  carG.visible = t < 37.4; const cp = CAR0.clone(); let crz = 0, crx = 0;
  if (t > SHK) { const a = t < LIFT ? .02 : .03; cp.x += Math.sin(t * 47) * a; cp.y += Math.abs(Math.sin(t * 53)) * a; crz = Math.sin(t * 31) * .01; }
  if (t > LIFT) { cp.y += .55 * eo(seg(t, LIFT, LIFT + .8)) + Math.sin(t * 3) * .05; }
  if (t > SUCK && t < ROCKET) { cp.x += Math.sin(t * 70) * .05; crz += Math.sin(t * 40) * .03; }
  if (t > ROCKET) { const e = t - ROCKET; cp.y += 9 * e * e; crz = .0; crx = Math.sin(t * 20) * .03; }
  carG.position.copy(cp); carG.rotation.set(crx, 0, crz);
  const pk = seg(t, PNK, PNK + .6); carM.color.set('#c62828').lerp(new THREE.Color('#ff6fb8'), pk); carM.emissive.set(t > SUCK && t < 37 ? '#2a5a10' : '#000000');
  hoodG.rotation.z = t > 14.6 && t < ROCKET ? 1.1 : 0; carL.intensity = jOn && carG.visible ? 1.5 : 0; carL.position.copy(cp).add(V3(0, 2.2, 1.5));
  const carTop = cp.y + 1.75; const holed = carTop > 4.45 || t > 36.2; ceilHole[0].visible = !holed;
  if (holed) { const t0 = ROCKET + Math.sqrt(Math.max(0, (4.45 - 1.75 - .55) / 9)); const e = t - t0; if (e > 0 && e < 3) debris.forEach((m, i) => { m.visible = true; const a = i * 2.4, sp = 1.5 + hash(i) * 2.5; m.position.set(GX + Math.cos(a) * sp * e, 4.7 + (5 + hash(i * 5) * 4) * e - 4.9 * e * e, CAR0.z + Math.sin(a) * sp * e); m.rotation.set(e * 6 + i, e * 4, e * 3); }); }
  const exW = () => { carG.updateMatrixWorld(true); return carG.localToWorld(V3(-2.32, .32, .55)); };
  if (t > ROCKET && t < 37.4) { const ex = exW(); flame.forEach((m, i) => { const ph = (t * 3 + hash(i)) % 1; m.visible = true; m.position.set(ex.x - .1 - ph * .4 + (hash(i * 3) - .5) * ph * .6, ex.y - ph * 2.2, ex.z + (hash(i * 7) - .5) * ph * .6); m.scale.setScalar(.12 + ph * .35); m.material.opacity = .9 * (1 - ph); }); shk = Math.max(shk, .04); }
  // kablo
  const cbK = seg(t, 15.4, 16.9); if (cbK > 0 && t < ROCKET) { const p0 = V3(GX + 3.15, .95, .7), p1 = V3(cp.x + 1.35, cp.y + 1.1, cp.z + .3); const n = Math.floor(cbK * cableB.length); for (let i = 0; i < n; i++) { const k = i / (cableB.length - 1); const m = cableB[i]; m.visible = true; m.position.lerpVectors(p0, p1, k); m.position.y -= Math.sin(k * Math.PI) * .45; } }
  // ---- karakterler ----
  A.root.visible = true; J.root.visible = t > 1.9 && t < ENDC + 5;
  let remMode = 'none';
  if (t < 1.95) { const k = seg(t, 0, 1.9); A.root.position.set(GX - .6, 0, lerp(13, 7.5, k)); A.root.rotation.y = Math.PI; A.walk(t, 9, .6); A.face('happy'); }
  else if (t < 9.0) { A.root.position.set(GX - 1.3, 0, 1.6); A.root.rotation.y = Math.PI / 2; A.face(t < 4.9 ? 'happy' : 'relaxed'); if (t < 3.5) { A.armR.rotation.x = -2.8; A.armR.rotation.z = Math.sin(t * 10) * .3; }
    J.root.position.set(GX + .4, 0, 1.6); J.root.rotation.y = -Math.PI / 2; J.face(t > 5.2 && t < 8.6 && Math.floor(t * 7) % 2 ? 'talk' : 'sneaky'); if (t < 4.9) { J.armL.rotation.x = -2.6; J.armL.rotation.z = -.3 + Math.sin(t * 9) * .3; } else { J.armR.rotation.x = .5; J.armL.rotation.x = .5; remMode = 'back'; } J.head.rotation.y = t > 7 ? Math.sin(t * 3) * .15 : 0; }
  else if (t < 15.2) { A.root.position.set(GX - 1.3, 0, 1.6); A.root.rotation.y = Math.PI / 2; A.face('relaxed');
    J.root.position.set(GX + .4, 0, 1.6); J.root.rotation.y = -Math.PI / 2; J.face('sneaky'); J.armL.rotation.x = J.armR.rotation.x = .55; J.armL.rotation.z = .15; J.armR.rotation.z = -.15; remMode = 'back';
    if (t > 11.1 && t < 13.2) J.head.rotation.y = (Math.floor(t * 2.8) % 2 ? .65 : -.65); if (t > 9.0 && t < 11.1) { J.head.rotation.y = Math.sin(t * 1.5) * .1; J.body.rotation.x = .05; } }
  else if (t < 29.0) { A.root.position.set(GX - 1.6, 0, 2.3); A.root.rotation.y = Math.PI; A.face(t < OPEN ? 'relaxed' : t < SHK ? 'happy' : 'shock'); if (t > OPEN && t < SHK) { A.armL.rotation.x = A.armR.rotation.x = -2.8; A.root.position.y = Math.abs(Math.sin(t * 8)) * .1; }
    if (t > 20.5 && t < 23.6) { A.face(Math.floor(t * 7) % 2 ? 'talk' : 'scared'); A.armL.rotation.x = A.armR.rotation.x = -1.1; A.armL.rotation.z = .5; A.armR.rotation.z = -.5; A.root.rotation.y = Math.PI * .85; }
    if (t > LIFT) { A.face('scared'); A.armL.rotation.x = A.armR.rotation.x = -2.6; }
    if (t < 17.4) { const k = seg(t, 15.2, 15.6); J.root.position.set(GX + lerp(.4, 3.4, k), 0, lerp(1.6, 1.75, k)); J.root.rotation.y = Math.PI; if (k < 1) J.walk(t, 12, .7); J.face('sneaky'); J.armL.rotation.x = -1.2 + Math.sin(t * 14) * .15; J.armR.rotation.x = .5; remMode = 'back'; }
    else { J.root.position.set(GX + .7, 0, 2.3); J.root.rotation.y = Math.PI; J.face('sneaky'); J.armL.rotation.x = J.armR.rotation.x = .55; remMode = 'back';
      if (t > 23.6 && t < 25.2) { J.root.rotation.y = Math.PI * 1.2; J.face(Math.floor(t * 7) % 2 ? 'talk' : 'sneaky'); J.armL.rotation.x = -.9; J.armL.rotation.z = .4; }
      if (t > 25.2) J.face('happy'); } }
  else if (t < ROCKET) { // egzozun önüne geri geri
    const k = seg(t, 29.0, 29.9); A.root.position.set(GX + lerp(-1.6, -2.95, k), 0, lerp(2.3, -.25, k)); A.root.rotation.y = -Math.PI / 2; if (k < 1) A.walk(t, 12, .5); A.face('scared'); A.armL.rotation.x = A.armR.rotation.x = -1.6; A.armL.rotation.z = .3; A.armR.rotation.z = -.3;
    if (t > 29.9 && t < FART) { shk = Math.max(shk, .01 + .02 * seg(t, 29.9, FART)); A.root.position.z += Math.sin(t * 60) * .02; A.body.rotation.x = .12; }
    if (t > FART) { A.face(t < FART + 1.4 ? 'shock' : 'relaxed'); }
    J.root.position.set(GX + .7, 0, 2.3); J.root.rotation.y = Math.PI; J.face('sneaky'); J.armL.rotation.x = J.armR.rotation.x = .55; remMode = 'back'; }
  else if (t < DAD) { A.root.position.set(GX - 2.95, 0, -.25); A.root.rotation.y = t < REVEAL ? Math.PI * .75 : Math.PI * .1; A.face('shock'); A.head.rotation.x = t < REVEAL ? -.5 : 0; A.armL.rotation.x = A.armR.rotation.x = -2.8;
    if (t > REVEAL) { A.root.position.set(GX - 1.6, 0, 2.3); A.root.rotation.y = Math.PI / 2; A.armL.rotation.x = A.armR.rotation.x = -1.0; A.armL.rotation.z = .6; A.armR.rotation.z = -.6; A.face(t < 39.3 ? 'shock' : 'angry'); A.head.rotation.x = 0; }
    J.root.position.set(GX + .7, 0, 2.3); J.root.rotation.y = t < REVEAL ? Math.PI : -Math.PI / 2; J.face(t < REVEAL ? 'shock' : 'sneaky'); J.head.rotation.x = t < REVEAL ? -.5 : 0;
    if (t < REVEAL) { J.armL.rotation.x = J.armR.rotation.x = .55; remMode = 'back'; } else { J.armR.rotation.x = -1.3; J.armR.rotation.z = .25; remMode = 'front'; if (t > 38.6) J.face(Math.floor(t * 3) % 2 ? 'happy' : 'sneaky'); } }
  else { A.root.position.set(GX - 1.6, 0, 2.3); A.root.rotation.y = 0; A.face(t < POINT ? 'scared' : 'shock'); if (t > POINT) { A.armL.rotation.x = A.armR.rotation.x = -2.8; A.armL.rotation.z = -.4; A.armR.rotation.z = .4; A.head.rotation.y = Math.sin(t * 8) * .3; }
    J.root.position.set(GX + .7, 0, 2.3); J.root.rotation.y = 0; J.face(t < POINT ? 'scared' : 'sneaky'); J.armR.rotation.x = .55; remMode = 'back';
    if (t > POINT) { J.armL.rotation.x = -1.5; J.armL.rotation.z = -1.35; J.head.rotation.y = -.3; } else J.armL.rotation.x = .55;
    D.root.visible = true; const k = seg(t, DAD, DAD + 1.1); D.root.position.set(GX + lerp(-.4, -1.9, k), 0, lerp(9, 4.6, k)); D.root.rotation.y = Math.PI; if (k < 1) D.walk(t, 15, 1.0); D.face('angry');
    if (k >= 1) { if (t < POINT) { D.head.rotation.x = -.6; D.armL.rotation.x = D.armR.rotation.x = -1.2; D.armL.rotation.z = .9; D.armR.rotation.z = -.9; } else { D.head.rotation.y = -.35; D.armR.rotation.x = -1.6; D.armR.rotation.z = Math.sin(t * 10) * .25; } } }
  // kumanda
  if (remMode !== 'none' && J.root.visible) { remG.visible = true; if (remMode === 'back') { remG.position.copy(held(J, 0, .7, -.36)); remG.quaternion.copy(J.root.quaternion); remG.rotateY(Math.PI); } else { remG.position.copy(held(J, .32, 1.32, .55)); remG.quaternion.copy(J.root.quaternion); } }
  remLED.color.set(t > PRESS && t < PRESS + .6 && Math.floor(t * 10) % 2 ? '#ff2020' : t > PRESS && t < 37.4 ? '#ff2020' : '#550000');
  // osuruk
  const ex = exW();
  if (t > FART && t < SUCK + 1.4) { const e = t - FART, src = held(A, 0, .8, -.35);
    for (let j = 0; j < 22; j++) { const m = fC[j]; const k1 = eo(e / .8); const sp = .4 + hash(j) * .5; let p = V3(src.x + (hash(j * 3) - .5) * k1 * 1.2 + k1 * sp * .3, src.y + (hash(j * 5) - .4) * k1 * .9, src.z + (hash(j * 7) - .5) * k1 * 1.2);
      const ks = seg(t, SUCK + j * .025, SUCK + .5 + j * .025); p.lerp(ex, eo(ks)); m.visible = ks < 1; m.position.copy(p); m.scale.setScalar((.14 + k1 * (.22 + hash(j) * .15)) * (1 - ks * .85)); m.material.opacity = .7; } if (e < .5) shk = .05;
    if (e > 0 && e < 1.4) rings.forEach((r, i) => { const ee = e * .9 + i * .12; if (ee > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, Math.PI / 2, 0); r.position.set(src.x - .2 + ee * 1.0, src.y, src.z); r.scale.setScalar(.3 + ee * 1.2); r.material.opacity = .8 * (1 - ee); }); }
  // ---- kameralar ----
  const hJ = () => J.headPos(), hA = () => A.headPos();
  if (t < 1.95) { cam.set(GX + 3.5, 2.4, 17); look.set(GX, 2.6, 5); fov = 55; }
  else if (t < 5.2) { cam.set(GX - .45, 1.7, 5.6); look.set(GX - .45, 1.3, 1.6); fov = 52; }
  else if (t < 9.05) { const h = hJ(); cam.set(h.x - 1.5, h.y - .15, h.z + 1.25); look.set(h.x, h.y - .35, h.z); fov = 52; }
  else if (t < 11.15) { const h = hJ(); const k = eo(seg(t, 9.1, 9.6)); cam.set(h.x - 1.5, h.y - .2, h.z + 1.2); look.set(h.x, h.y - .32, h.z); fov = lerp(52, 30, k); filt = 'saturate(1.3) contrast(1.25) sepia(.25) hue-rotate(-12deg)'; }
  else if (t < 13.25) { const h = hJ(); cam.set(h.x - 1.4, h.y - .2, h.z + 1.1); look.set(h.x, h.y - .32, h.z); fov = 32; }
  else if (t < 15.2) { const r = remG.position; cam.set(r.x + 1.1, r.y + .35, r.z + .7); look.copy(r); fov = 45; }
  else if (t < 17.6) { cam.set(GX + 4.6, 2.1, 4.4); look.set(GX + 2.0, .9, -.3); fov = 55; }
  else if (t < 20.45) { cam.set(GX + .3, 2.0, 6.8); look.set(GX + .2, 1.0, -.8); fov = 55; }
  else if (t < 23.7) { const h = hA(); cam.set(h.x + .1, h.y + .05, h.z - 1.4); look.set(h.x, h.y - .1, h.z); fov = 52; }
  else if (t < 25.2) { const h = hJ(); cam.set(h.x - .5, h.y + .05, h.z - 1.4); look.set(h.x, h.y - .1, h.z); fov = 52; }
  else if (t < 26.5) { const r = remG.position; cam.set(r.x + .6, r.y + .3, r.z + .9); look.copy(r); fov = 42; }
  else if (t < 29.0) { cam.set(GX + .2, 2.1, 7.2); look.set(GX, 1.4, -.8); fov = 56; }
  else if (t < 32.45) { cam.set(GX - 2.4, 1.3, 3.6); look.set(GX - 2.6, .9, -.3); fov = 52; }
  else if (t < 34.5) { cam.set(ex.x - 1.1, ex.y + .35, ex.z + 1.4); look.copy(ex); fov = 50; }
  else if (t < 35.85) { cam.set(GX + 3.6, 1.3, 4.2); look.set(GX, 2.6 + Math.max(0, t - ROCKET) * 2, -.8); fov = 62; }
  else if (t < 37.45) { cam.set(GX + 3, 3, 22); look.set(GX, Math.max(6, cp.y * .85), 0); fov = 64; }
  else if (t < 38.8) { const r = remG.position; cam.set(r.x - .9, r.y + .1, r.z + .35); look.copy(r); fov = 42; }
  else if (t < 40.65) { cam.set(GX - .45, 1.7, 5.4); look.set(GX - .45, 1.3, 2.0); fov = 52; }
  else if (t < 42.55) { cam.set(GX - .6, 2.2, -2.6); look.set(GX - .4, 1.4, 5); fov = 58; }
  else { cam.set(GX + 2.4, 1.85, 6.8); look.set(GX - .6, 1.25, 2.6); fov = 55; }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > ENDC) filt += ` brightness(${1 - .6 * seg(t, ENDC, ENDC + .4)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > ENDC ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /"/.test(cap) ? '#ff6b6b' : /JENNY/.test(cap) ? '#ff8ac8' : /ŞÜPHE/.test(cap) ? '#ffd84a' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 1.95) { setHTML(el.title, 'ABDULLAH VE JONNY BRO<br>JENNY MOD OYNADI 🇺🇸💗'); setHTML(el.small, ''); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '22%'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.65, 1.95)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'ŞÜPHELİ ARKADAŞIYLA JENNY MOD<br>OYNAYAN ARKADAŞINA GÖNDER 🤨💗'); setHTML(el.small, 'araba: uzayda · tavan: yok · jonny bro: "masum" 🤨'); el.title.style.fontSize = '4.2cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > OPEN && t < OPEN + .15) { fl = Math.max(fl, .5); fcol = '#ff4fa8'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > ROCKET && t < ROCKET + .2) { fl = Math.max(fl, .5); fcol = '#ffb070'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
