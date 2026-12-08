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
// ===== KAMP ALANI =====
const KX = GX + 30000; const K3 = (x, y, z) => V3(KX + x, y, z);
const kpG = new THREE.Group(); kpG.position.set(KX, 0, 0); scene.add(hid(kpG));
const pine = (p, x, z, h, s = 1) => { block(p, C('#6b4423'), .45 * s, h * .45, .45 * s, x, h * .22, z); for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry((1.8 - k * .45) * s, h * .38, 7), C(['#2f7d32', '#357f38', '#3f9a3a'][k])); c.position.set(x, h * (.42 + k * .2), z); p.add(c); } };
const TRX = -7, TRZ = -6;
{ const GR = L(pixTex(16, 16, (g, w, h) => noisy(g, w, h, [95, 158, 63], 16))); GR.map.wrapS = GR.map.wrapT = THREE.RepeatWrapping; GR.map.repeat.set(200, 200);
  block(kpG, GR, 3000, .2, 3000, 0, -.1, 0); block(kpG, C('#8a6a3a'), 5, .02, 5, 0, .01, 0);
  for (let i = 0; i < 70; i++) { const a = hash(i * 7) * Math.PI * 2, r = 12 + hash(i * 3) * 30; const x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > 6 && Math.abs(x) < 9) continue; pine(kpG, x, z, 6 + hash(i) * 5, .9 + hash(i * 5) * .4); }
  // tırmanılan ağaç
  block(kpG, C('#6b4423'), .7, 10, .7, TRX, 5, TRZ); block(kpG, C('#6b4423'), 2.2, .3, .35, TRX + .9, 6.3, TRZ); for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(2.6 - k * .6, 3, 7), C(['#2f7d32', '#357f38', '#3f9a3a'][k])); c.position.set(TRX, 8.4 + k * 1.4, TRZ); kpG.add(c); }
  // ateş taşları + kütük
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; block(kpG, C('#888'), .35, .25, .3, Math.cos(a) * .7, .12, Math.sin(a) * .7).rotation.y = a; }
  for (let i = 0; i < 4; i++) { const g = block(kpG, C('#5a3a1a'), .9, .16, .16, 0, .12, 0); g.rotation.y = i * .8; }
  block(kpG, C('#7a5230'), 3.2, .45, .5, 0, .22, 2.3); block(kpG, C('#c8a070'), .05, .42, .47, 1.6, .22, 2.3); block(kpG, C('#c8a070'), .05, .42, .47, -1.6, .22, 2.3);
  // çalılar
  [[4.5, -6.4], [6, -6.8], [5.2, -7.6], [3.4, -7.4]].forEach(([x, z], i) => block(kpG, C(i % 2 ? '#3a8a2c' : '#2f7a24'), 1.8, 1.4 + i * .1, 1.4, x, .7, z));
  // tabela
  block(kpG, C('#6b4423'), .15, 1.6, .15, 6, .8, 3); const st = pixTex(256, 80, g => { g.fillStyle = '#6b4423'; g.fillRect(0, 0, 256, 80); g.fillStyle = '#ffe9b0'; g.font = '900 40px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('⛺ KAMP ALANI', 128, 42); }, true); plane(kpG, new THREE.MeshBasicMaterial({ map: st }), 1.8, .56, 6, 1.6, 3.08); }
const bush = kpG.children.filter(m => m.isMesh && m.material.color && (m.material.color.getHexString() === '3a8a2c' || m.material.color.getHexString() === '2f7a24'));
// çadır
const tent = new THREE.Group(); tent.position.set(KX - 3.6, 0, -2.8); tent.rotation.y = .5; scene.add(hid(tent));
{ const O = C('#ff7a1a'); const a = block(tent, O, .08, 2.3, 2.6, -.8, 1.0, 0); a.rotation.z = -.62; const b = block(tent, O, .08, 2.3, 2.6, .8, 1.0, 0); b.rotation.z = .62; block(tent, C('#ffd84a'), .1, .1, 2.7, 0, 1.92, 0);
  const tr = new THREE.Mesh(new THREE.ConeGeometry(1.35, 1.95, 3), C('#e8641a')); tr.rotation.y = Math.PI / 2; tr.scale.z = .06; tr.position.set(0, .97, -1.3); tent.add(tr); const fr = tr.clone(); fr.position.z = 1.3; tent.add(fr);
  block(tent, C('#3a2a14'), .7, 1.0, .02, 0, .5, 1.33); }
// ateş
const fire = []; for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(.18, .6, 6), new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? '#ffd84a' : i % 3 === 1 ? '#ff8a1a' : '#ff4a1a', transparent: true, opacity: .9, depthWrite: false })); scene.add(m); fire.push(hid(m)); }
const fLt = new THREE.PointLight('#ff9a3a', 0, 16, 1.5); scene.add(fLt);
const moon = hid(new THREE.Mesh(new THREE.SphereGeometry(4, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff8d8', fog: false }))); scene.add(moon);
const starsK = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.35, 4, 3), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false })); scene.add(m); starsK.push(hid(m)); m.position.set(KX - 120 + hash(i * 3) * 240, 30 + hash(i * 5) * 50, -90 - hash(i) * 30); }
// ayı
const bear = new THREE.Group(); scene.add(hid(bear)); const bLeg = []; let bMo, bHead;
{ const B = C('#6b4226'), D2 = C('#4a2c16'), S = C('#c89a6a');
  block(bear, B, 1.5, 1.3, 2.2, 0, 1.25, 0); block(bear, S, 1.0, .9, .05, 0, 1.15, 1.11);
  bHead = new THREE.Group(); bHead.position.set(0, 1.7, 1.2); bear.add(bHead);
  block(bHead, B, 1.0, .9, .85, 0, .1, .2); block(bHead, S, .5, .35, .35, 0, -.05, .75); block(bHead, C('#111'), .2, .12, .06, 0, .06, .93);
  block(bHead, D2, .25, .25, .15, -.4, .62, .1); block(bHead, D2, .25, .25, .15, .4, .62, .1);
  block(bHead, C('#fff'), .16, .16, .04, -.25, .3, .63); block(bHead, C('#fff'), .16, .16, .04, .25, .3, .63); block(bHead, C('#111'), .08, .08, .05, -.25, .3, .64); block(bHead, C('#111'), .08, .08, .05, .25, .3, .64);
  bMo = block(bHead, C('#5a1010'), .3, .06, .05, 0, -.2, .93);
  [[-.5, .75], [.5, .75], [-.5, -.75], [.5, -.75]].forEach(([x, z]) => { const g = new THREE.Group(); g.position.set(x, .8, z); bear.add(g); block(g, D2, .45, .85, .5, 0, -.4, 0); block(g, C('#d8c8a8'), .46, .06, .16, 0, -.8, .2); bLeg.push(g); }); }
bear.userData.ms = bMo.scale.clone();
// şiş + marshmallow
const stk = [], msh = [];
[sen, jonny].forEach(c => { const g = new THREE.Group(); c.armR.add(g); hid(g); block(g, C('#8a6a3a'), .04, 1.3, .04, 0, -1.1, 0); const m = block(g, C('#ffffff'), .16, .2, .16, 0, -1.8, 0); m.material = new THREE.MeshLambertMaterial({ color: '#ffffff' }); stk.push(g); msh.push(m); });
// bekçi şapkası + gömlek
const rHat = new THREE.Group(); usta.head.add(rHat); hid(rHat); block(rHat, C('#8a6a3a'), .9, .05, .9, 0, .52, 0); block(rHat, C('#8a6a3a'), .52, .25, .52, 0, .65, 0); block(rHat, C('#4a3018'), .53, .06, .53, 0, .56, 0);
const rShirt = hid(block(usta.body, C('#4a6b2a'), .54, .78, .29, 0, 1.125, 0)); const rBadge = hid(block(usta.body, C('#ffd84a'), .1, .12, .02, .13, 1.3, .15));
CAPS_PLACEHOLDER
const TENT = 3.1, JSAY1 = 5.7, NIGHT = 8.7, BUSH = 9.3, BEARW = 12.5, SCARE = 15.5, FART = 17.4, DRIFT = 18.7, BOOM = 23.1, CLIMB = 24.7, TOP = 26.8, MORN = 28.4, RSAY = 31.7, JSAY = 33.85, ASH = 37.3, ENDC = 39.4;
const STAMPS2 = [[4.5, 'ÇITIR ÇITIR 🔥', '#ffb04a'], [11.3, 'AYIII 🐻', '#ff6b6b'], [FART + .35, 'OSSSSS 💨', '#9ccf5a'], [BOOM + .1, 'BÜUUM 💚🔥', '#9ccf5a'], [27.2, 'İNMİYOR 🐻🌲', '#ffd84a']];
const BEND = [2.6, -1.9];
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
  kpG.visible = true;
  const nk = sm(seg(t, NIGHT, NIGHT + .9)) * (1 - sm(seg(t, MORN - .4, MORN + .5)));
  const bgc = new THREE.Color('#8fd0ff').lerp(new THREE.Color('#0b1030'), nk), fgc = new THREE.Color('#cfe8ff').lerp(new THREE.Color('#0b1030'), nk);
  lights('#' + bgc.getHexString(), new THREE.Fog(fgc, lerp(60, 18, nk), lerp(260, 70, nk)), lerp(1.0, .45, nk), lerp(.9, .3, nk), K3(20, 40, 30), K3(0, 0, 0));
  moon.visible = nk > .3; moon.position.copy(K3(-30, 38, -85)); starsK.forEach(m => m.visible = nk > .5);
  // ===== çadır + ateş =====
  tent.visible = t > TENT; tent.scale.set(1, Math.max(.01, easeOutBack(clamp(seg(t, TENT + .1, TENT + .7)))), 1);
  const fOn = seg(t, 4.3, 4.9), boomK = t > BOOM ? 1 - seg(t, BOOM + .8, BOOM + 1.8) : 0, green = t > 21.0 && t < BOOM + 1.8;
  if (fOn > 0) fire.forEach((m, i) => { const a = i * 2.1 + t * 3, r = .12 + hash(i) * .25, fl = .7 + .3 * Math.sin(t * 17 + i * 3); const big = 1 + boomK * (4 + hash(i * 3) * 4);
    m.visible = true; m.position.set(KX + Math.cos(a) * r * (1 + boomK * 1.5), .3 * fl * fOn * big, Math.sin(a) * r * (1 + boomK * 1.5)); m.scale.set(fOn * (1 + boomK * 2), fl * fOn * big, fOn * (1 + boomK * 2)); m.rotation.set(0, 0, Math.sin(t * 9 + i) * .15);
    m.material.color.set(green ? ['#b8ff6a', '#7dff3a', '#3fdc2a'][i % 3] : ['#ffd84a', '#ff8a1a', '#ff4a1a'][i % 3]); });
  fLt.position.copy(K3(0, 1.2, 0)); fLt.color.set(green ? '#7dff3a' : '#ff9a3a'); fLt.intensity = fOn * (6 + 14 * nk) * (.85 + .15 * Math.sin(t * 23)) * (1 + boomK * 3);
  // ===== karakterler =====
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy');
  const SIT = (c, x) => { stand(c, KX + x, 2.25, Math.PI); c.sit(); c.root.position.y = .15; };
  if (t < TENT) { const k = seg(t, 0, TENT - .3); stand(A, lerp(KX + 5, KX - .6, k), lerp(10, 3.3, k), Math.PI + .7 * (1 - k)); stand(J, lerp(KX + 6.2, KX + .6, k), lerp(10.6, 3.6, k), Math.PI + .7 * (1 - k)); if (k < 1) { A.walk(t, 8, .6); J.walk(t + .2, 8, .6); } }
  else { SIT(A, -.6); SIT(J, .6);
    if (t > 5.4) { stk[0].visible = stk[1].visible = true; A.armR.rotation.x = J.armR.rotation.x = -1.0; A.armR.rotation.z = J.armR.rotation.z = -.2; }
    msh.forEach(m => m.material.color.set(t > BOOM + .2 ? '#1a1a1a' : t > 8 ? '#f0d8a8' : '#ffffff'));
    if (t < NIGHT) { talk(J, JSAY1 + .1, 8.6); if (t > JSAY1) J.head.rotation.y = .5; if (t < 5.4) { A.armR.rotation.x = -.3; } }
    else if (t < SCARE) { const look = t > 10.4; A.head.rotation.y = J.head.rotation.y = look ? -.7 : 0; A.face(t > 11.2 ? 'scared' : 'happy'); J.face(t > 11.2 ? 'shock' : 'happy'); if (t > BEARW) { A.head.rotation.y = J.head.rotation.y = -.35; } }
    else if (t < FART) { A.face('scared'); J.face('scared'); A.root.position.x += Math.sin(t * 40) * .02; A.armL.rotation.x = -1.2; A.armL.rotation.z = .4; }
    else if (t < BOOM) { A.face(t < FART + .6 ? 'shock' : 'sneaky'); J.face('shock'); J.head.rotation.y = .6; A.root.position.y += Math.abs(Math.sin(t * 30)) * .04 * (1 - seg(t, FART, DRIFT)); }
    else if (t < MORN) { A.face('shock'); J.face('shock'); A.head.rotation.x = J.head.rotation.x = t < CLIMB ? -.2 : -.5; A.head.rotation.y = J.head.rotation.y = t < CLIMB ? 0 : .5; if (t < BOOM + .7) { A.root.position.z += .3 * Math.sin(seg(t, BOOM, BOOM + .7) * Math.PI); J.root.position.z += .3 * Math.sin(seg(t, BOOM, BOOM + .7) * Math.PI); } }
    else if (t < JSAY) { A.face('relaxed'); J.face('happy'); A.head.rotation.y = J.head.rotation.y = .4; }
    else { talk(J, JSAY + .05, 38.2); J.head.rotation.y = .8; J.armL.rotation.x = -1.3; J.armL.rotation.z = .5; A.face(t < ASH ? 'sneaky' : 'happy'); A.head.rotation.y = -.3;
      if (t > ASH) { shades.visible = true; A.armL.rotation.x = -2.7; } } }
  // ===== ayı =====
  const bw = (sp) => bLeg.forEach((g, i) => g.rotation.x = Math.sin(t * sp + (i === 0 || i === 3 ? 0 : Math.PI)) * .6);
  if (t > 10.3) { bear.visible = true; bMo.scale.copy(bear.userData.ms); bHead.rotation.set(0, 0, 0); bear.rotation.set(0, 0, 0); bLeg.forEach(g => g.rotation.set(0, 0, 0));
    if (t < BEARW) { const k = sm(seg(t, 10.3, 11.1)); bear.position.set(KX + 5, 0, lerp(-8.6, -5.6, k)); bear.rotation.y = -.5; if (k < 1) bw(10);
      if (t > 11.1) { const r = sm(seg(t, 11.1, 11.5)) * (1 - seg(t, 12.2, 12.5)); bear.rotation.x = -r * .9; bear.position.y = r * .4; bMo.scale.y = bear.userData.ms.y * (1 + 5 * r); bLeg[0].rotation.x = bLeg[1].rotation.x = -r * 1.6; } }
    else if (t < BOOM) { const k = seg(t, BEARW, 15.1); bear.position.set(lerp(KX + 4.7, KX + BEND[0], k), 0, lerp(-5.4, BEND[1], k)); bear.rotation.y = Math.atan2(-2.4, 3.5); if (k < 1) bw(7); bMo.scale.y = bear.userData.ms.y * (1.8 + Math.sin(t * 8)); if (t > FART) bHead.rotation.y = -.4; }
    else if (t < CLIMB + 1.0) { const k = sm(seg(t, CLIMB, CLIMB + 1.0)); if (t < CLIMB) { bear.position.set(KX + BEND[0] + seg(t, BOOM, BOOM + .4) * .8, Math.sin(seg(t, BOOM, BOOM + .6) * Math.PI) * 1.2, BEND[1] - seg(t, BOOM, BOOM + .4) * .5); bear.rotation.y = Math.atan2(-2.4, 3.5); bear.rotation.x = -.5 * Math.sin(seg(t, BOOM, BOOM + .6) * Math.PI); bMo.scale.y = bear.userData.ms.y * 5; }
      else { bear.position.set(lerp(KX + BEND[0] + .8, KX + TRX + 1.9, k), 0, lerp(BEND[1] - .5, TRZ, k)); bear.rotation.y = -Math.PI / 2 - .3 * (1 - k); bw(16); bMo.scale.y = bear.userData.ms.y * 5; } }
    else { const k = sm(seg(t, CLIMB + 1.0, TOP)); bear.rotation.set(0, -Math.PI / 2, 0); bear.rotation.order = 'YXZ'; bear.rotation.x = -Math.PI / 2 * Math.min(1, k * 3) * (t < TOP ? 1 : 1); bear.position.set(KX + TRX + 1.15 + .3, lerp(0, 5.6, k) + .9, TRZ); bMo.scale.y = bear.userData.ms.y * 3;
      if (k < 1) bLeg.forEach((g, i) => g.rotation.x = Math.sin(t * 14 + i * 1.6) * .6); else { bLeg[0].rotation.x = bLeg[1].rotation.x = -.6; bHead.rotation.x = .9; bHead.rotation.y = Math.sin(t * 2) * .3; if (t > 33.1 && t < 33.8) { bLeg[1].rotation.x = -1.6 + Math.sin(t * 20) * .4; } } } }
  // ===== bekçi =====
  if (t > MORN) { U.root.visible = true; rHat.visible = rShirt.visible = rBadge.visible = true; const k = seg(t, MORN + .3, 30.6); const px = lerp(KX + 9, KX + 1.8, k), pz = lerp(6, -1.0, k);
    stand(U, px, pz, k < 1 ? Math.atan2(-7.2, -7) : Math.atan2(TRX - 1.8, TRZ + 1.0)); if (k < 1) U.walk(t, 8, .6); U.face('relaxed');
    if (k >= 1) { U.head.rotation.x = -.4; U.face('shock'); talk(U, RSAY + .05, 33.1, 'shock'); if (t > 32.3) { U.armR.rotation.x = -2.6; } } if (t > ASH) { U.face('shock'); U.head.rotation.x = 0; U.root.rotation.y = Math.atan2(-1.6, 3.4); } }
  // ===== osuruk =====
  if (t > FART && t < BOOM + .3) { const src = held(A, 0, .5, .25); const ee = t - FART;
    fC.forEach((m, j) => { const life = 1.8, q = (t / life + hash(j + 4)) % 1, tb = t - q * life; if (tb < FART) return; const drift = seg(t, DRIFT, 21.4); const tx = KX, tz = 0;
      const bx = src.x + (hash(j * 3) - .5) * q * 1.2, bz = src.z + q * .6 + (hash(j * 7) - .5) * q, by = src.y + q * .8;
      m.visible = true; m.position.set(lerp(bx, tx + (hash(j * 3) - .5) * .8, drift * (.5 + .5 * q)), lerp(by, .5 + q * .6, drift), lerp(bz, tz + (hash(j * 7) - .5) * .8, drift * (.5 + .5 * q))); m.scale.setScalar(.15 + q * .6); m.material.opacity = .65 * (1 - q * .7); });
    if (ee < .9) rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.4 + qq * 3); r.material.opacity = .8 * (1 - qq); }); }
  // ===== patlama =====
  if (t > BOOM && t < BOOM + 2.0) { const e = t - BOOM; fC.forEach((m, j) => { const a = hash(j) * Math.PI * 2, sp = 1 + hash(j * 3) * 4, up = 4 + hash(j * 5) * 8; m.visible = true; const ee = Math.min(e, 2.5);
      m.position.set(KX + Math.cos(a) * sp * ee * .8, Math.max(.2, up * ee - 2.5 * ee * ee), Math.sin(a) * sp * ee * .8); m.scale.setScalar(.4 + ee * .9); m.material.opacity = .7 * (1 - seg(e, .9, 2.0)); });
    if (e < 1.2) rings.forEach((r, i) => { const qq = e / 1.2 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#b8ff6a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(K3(0, .4 + i * .8, 0)); r.scale.setScalar(.6 + qq * 9); r.material.opacity = .9 * (1 - qq); });
    if (e < .8) shk = Math.max(shk, .14 * (1 - e / .8)); }
  // ===== kamera =====
  const H2 = c => c.headPos();
  if (t < TENT) { cam.copy(K3(7, 2.8, 13)); look.copy(K3(0, 1.2, 2)); fov = 54; }
  else if (t < JSAY1) { cam.copy(K3(.6, 2.6, 7.4)); look.copy(K3(-1.6, .9, -1.2)); fov = 56; }
  else if (t < NIGHT) { const h = H2(J); cam.copy(h).add(V3(-.5, -.15, -1.5)); look.copy(h).add(V3(0, -.3, 0)); fov = 50; }
  else if (t < BUSH) { cam.copy(K3(1.5, 2.4, 9)); look.copy(K3(-1, 4, -6)); fov = 58; }
  else if (t < BEARW) { cam.copy(K3(1.2, 1.6, 1.5)); look.copy(K3(4.8, 1.2, -6.2)); fov = 52; if (t > 11.1 && t < 12.2) shk = Math.max(shk, .04); }
  else if (t < SCARE) { cam.copy(K3(-5.5, 2.6, 6.5)); look.copy(K3(1.5, 1.1, -1)); fov = 54; }
  else if (t < FART) { const h = H2(A); cam.copy(h).add(V3(.5, -.1, -1.4)); look.copy(h).add(V3(0, -.25, 0)); fov = 50; }
  else if (t < DRIFT) { cam.copy(K3(-3.4, 1.3, 4.6)); look.copy(K3(-.6, .8, 2.2)); fov = 54; }
  else if (t < 21.7) { cam.copy(K3(-3.2, 2.2, 5.4)); look.copy(K3(-.2, .7, .8)); fov = 56; }
  else if (t < CLIMB) { cam.copy(K3(0, 3.2, 12)); look.copy(K3(0, 2.8, 0)); fov = 60; }
  else if (t < TOP) { cam.copy(K3(3, 3.5, -13)); look.copy(bear.position).add(V3(0, 1, 0)); fov = 58; }
  else if (t < MORN) { cam.copy(K3(-2.6, 5.6, 0)); look.copy(bear.position).add(V3(0, .3, 0)); fov = 56; }
  else if (t < RSAY) { cam.copy(K3(7, 3, 10)); look.copy(K3(-1.5, 2.2, -2)); fov = 58; }
  else if (t < 33.1) { const h = H2(U); const yw = U.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.9, -.1, Math.cos(yw) * 1.9)); look.copy(h).add(V3(0, -.2, 0)); fov = 52; }
  else if (t < JSAY) { cam.copy(K3(-1.5, 5.4, 2.5)); look.copy(bear.position).add(V3(0, .3, 0)); fov = 54; }
  else if (t < ASH) { const h = H2(J); cam.copy(h).add(V3(-1.0, -.1, -1.5)); look.copy(h).add(V3(-.2, -.25, 0)); fov = 50; }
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
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>KAMPTA ⛺🔥'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#7dff5a'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'KAMPTA OSURAN<br>ARKADAŞINA GÖNDER ⛺💨'); setHTML(el.small, 'marshmallow: kömür · ayı: ağaçta · abdullah: kamp ateşi'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ffd84a'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > BOOM && t < BOOM + .35) { fl = Math.max(fl, .6 * (1 - (t - BOOM) / .35)); fcol = '#b8ff6a'; }
  if (t > MORN - .3 && t < MORN + .2) { fl = Math.max(fl, .3); fcol = '#fff4c8'; }
  if (t > ASH && t < ASH + .2) { fl = Math.max(fl, .35); fcol = '#ffd84a'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
