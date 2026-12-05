// --- ABDULLAH SINIFI KOKUTTU ---
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const eo = x => easeOut(clamp(x));
const HIDE = []; const hid = m => { m.visible = false; HIDE.push(m); return m; };
const fC = []; for (let i = 0; i < 60; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshLambertMaterial({ color: i % 3 ? '#9ccf5a' : '#7fb848', transparent: true, opacity: .4, depthWrite: false, emissive: '#2a4a10' })); scene.add(m); fC.push(hid(m)); }
const stars = []; for (let i = 0; i < 4; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false })); scene.add(s); stars.push(hid(s)); }
const zTex = pixTex(32, 32, (g) => { g.fillStyle = '#ffffff'; g.font = '900 30px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Z', 16, 17); }, true);
const zz = []; for (let i = 0; i < 8; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: zTex, transparent: true, depthWrite: false })); scene.add(s); zz.push(hid(s)); }
const rings = []; for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.TorusGeometry(1, .04, 6, 48), new THREE.MeshBasicMaterial({ color: '#b8ff6a', transparent: true, depthWrite: false })); m.rotation.x = Math.PI / 2; scene.add(m); rings.push(hid(m)); }
const q = new THREE.Quaternion(), eu = new THREE.Euler();
function poseQ(c, center, ex, ey, ez = 0, h = .9) { eu.set(ex, ey, ez, 'YXZ'); q.setFromEuler(eu); c.root.quaternion.copy(q); c.root.position.copy(center).sub(V3(0, h, 0).applyQuaternion(q)); }
function puffs(t, src, back, t0, life, n, base, bigF) { const e = t - t0; if (e < 0 || e > life) return; for (let j = 0; j < n; j++) { const m = fC[(base + j) % fC.length]; m.visible = true; const k = 1 - Math.pow(1 - clamp(e / .9), 3), sp = .5 + hash(j + base) * 1.2; m.position.set(src.x + back.x * k * sp * bigF + (hash(j * 3 + base) - .5) * k * bigF, src.y + back.y * k * sp * bigF + (hash(j * 5) - .3) * k * bigF * .8 + e * .2, src.z + back.z * k * sp * bigF + (hash(j * 7 + base) - .5) * k * bigF); m.scale.setScalar((.12 + k * (.3 + hash(j) * .22)) * bigF); m.material.opacity = .65 * (1 - clamp((e - life * .5) / (life * .5))); } }
function starRing(t, c, y, r = .35) { stars.forEach((s, i) => { const a = t * 5 + i * 1.57; s.visible = true; s.position.set(c.x + Math.cos(a) * r, y, c.z + Math.sin(a) * r); s.scale.setScalar(.22); }); }
const lights = (bg, fog, h, d, dp, dt) => { scene.background = new THREE.Color(bg); scene.fog = fog; hemi.intensity = h; dir.intensity = d; dir.position.copy(dp); dir.target.position.copy(dt); if (!dir.target.parent) scene.add(dir.target); };
// kapı
const door = new THREE.Group(); door.position.set(CX + 5.93, 0, 2.4); scene.add(door); hid(door); block(door, L(planks([130, 90, 55])), .08, 2.3, 1.2, 0, 1.15, .6); block(door, C('#d4af37'), .1, .08, .08, -.06, 1.1, 1.05);
block(G[0], C('#3a2a1a'), .06, 2.45, 1.4, 5.97, 1.2, 3.0);
// pencereler (sol duvar)
const WZ = [-1.6, 1.0], sashes = [];
WZ.forEach(z => { block(G[0], new THREE.MeshBasicMaterial({ color: '#8fd3ff' }), .02, 1.3, 1.5, -5.93, 1.95, z); block(G[0], C('#ffffff'), .06, 1.42, .08, -5.9, 1.95, z - .78); block(G[0], C('#ffffff'), .06, 1.42, .08, -5.9, 1.95, z + .78); block(G[0], C('#ffffff'), .06, .08, 1.64, -5.9, 2.64, z); block(G[0], C('#ffffff'), .25, .08, 1.7, -5.83, 1.27, z);
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(CX - 5.9, 0, z + s * .74); scene.add(g); hid(g); g.userData.s = s; block(g, new THREE.MeshLambertMaterial({ color: '#d8f0ff', transparent: true, opacity: .55 }), .03, 1.26, .72, 0, 1.95, -s * .37); block(g, C('#f4f4f4'), .05, 1.3, .05, 0, 1.95, -s * .72); sashes.push(g); } });
// saksı + çiçekler (pencere önü)
const pot = new THREE.Group(); pot.position.set(CX - 5.62, 1.31, -1.6); scene.add(pot); hid(pot); block(pot, C('#b5562b'), .3, .28, .3, 0, .14, 0); block(pot, C('#3a2414'), .26, .04, .26, 0, .27, 0);
const flw = []; [[-.07, '#ff4f8a'], [.07, '#ffd84a'], [0, '#b26bff']].forEach(([dz, col], i) => { const f = new THREE.Group(); f.position.set(0, .28, dz); pot.add(f); const st = block(f, C('#3f9a3a'), .04, .5, .04, 0, .25, 0); const hd = block(f, C(col), .16, .16, .16, 0, .52, 0); f.userData = { st, hd, col }; flw.push(f); });
// akvaryum
const aq = new THREE.Group(); aq.position.set(CX - 4.8, 0, -4.3); scene.add(aq); hid(aq); block(aq, L(planks([120, 85, 55])), 1.0, .9, .6, 0, .45, 0);
block(aq, new THREE.MeshLambertMaterial({ color: '#7fd0ff', transparent: true, opacity: .35, depthWrite: false }), .8, .5, .45, 0, 1.16, 0); block(aq, C('#e8d29a'), .78, .06, .43, 0, .94, 0);
const fish = new THREE.Group(); aq.add(fish); block(fish, C('#ff8a1a'), .16, .1, .06, 0, 0, 0); block(fish, C('#ff8a1a'), .06, .1, .04, -.1, 0, 0); block(fish, C('#111'), .02, .02, .07, .05, .02, 0);
// halo
const halo = new THREE.Mesh(new THREE.TorusGeometry(.22, .035, 8, 32), new THREE.MeshBasicMaterial({ color: '#ffe066' })); halo.rotation.x = Math.PI / 2; scene.add(halo); hid(halo);
// gaz maskeleri
const masks = [medic, doc].map(c => { const g = new THREE.Group(); c.head.add(g); hid(g); block(g, C('#1d1d1d'), .52, .3, .08, 0, .22, .27); block(g, new THREE.MeshBasicMaterial({ color: '#9fe8ff' }), .14, .12, .02, -.12, .32, .315); block(g, new THREE.MeshBasicMaterial({ color: '#9fe8ff' }), .14, .12, .02, .12, .32, .315); block(g, C('#444'), .16, .16, .16, 0, .08, .36); block(g, C('#888'), .18, .04, .04, 0, .08, .45); return g; });
// ölçüm cihazı
const mC = document.createElement('canvas'); mC.width = 256; mC.height = 192; const mG = mC.getContext('2d'); const mT = new THREE.CanvasTexture(mC); mT.colorSpace = THREE.SRGBColorSpace; let mKey = '';
const meter = new THREE.Group(); scene.add(meter); hid(meter); block(meter, C('#f2c200'), .5, .4, .08, 0, 0, 0); const mS = new THREE.Mesh(new THREE.PlaneGeometry(.42, .315), new THREE.MeshBasicMaterial({ map: mT })); mS.position.z = .045; meter.add(mS);
function drawMeter(v) { const k = Math.round(v * 40); if (k + '' === mKey) return; mKey = k + ''; const g = mG; g.fillStyle = '#10161e'; g.fillRect(0, 0, 256, 192); g.lineWidth = 18;
  [['#3fd16b', 0, .5], ['#ffd84a', .5, .8], ['#ff3b3b', .8, 1]].forEach(([c, a, b]) => { g.strokeStyle = c; g.beginPath(); g.arc(128, 130, 86, Math.PI + a * Math.PI, Math.PI + b * Math.PI); g.stroke(); });
  const an = Math.PI + Math.min(1.05, k / 40) * Math.PI; g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.moveTo(128, 130); g.lineTo(128 + Math.cos(an) * 78, 130 + Math.sin(an) * 78); g.stroke();
  g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = '900 15px "DejaVu Sans",sans-serif'; g.fillText('KOKU SEVİYESİ', 128, 24); g.fillStyle = k >= 40 ? '#ff3b3b' : '#fff'; g.font = '900 40px Impact,"DejaVu Sans",sans-serif'; g.fillText(Math.round(k / 4) + '/10', 128, 176); mT.needsUpdate = true; }
// projeksiyon
let slideKey = '';
function slide(key, draw) { if (key === slideKey) return; slideKey = key; scrKey = 'x'; const g = scrG; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#f7f7f2'; g.fillRect(0, 0, 512, 288); draw(g); scrT.needsUpdate = true; }
function drawSlides(t) { const sinav = g => { g.fillStyle = '#c62828'; g.fillRect(0, 0, 512, 60); g.fillStyle = '#fff'; g.font = '900 34px Impact,"DejaVu Sans",sans-serif'; g.fillText('MATEMATİK SINAVI', 256, 32); g.fillStyle = '#222'; g.font = '700 30px "DejaVu Sans",sans-serif'; g.fillText('1)  2x + 3 = 11', 256, 120); g.fillText('2)  √144 = ?', 256, 175); g.font = '700 20px "DejaVu Sans",sans-serif'; g.fillStyle = '#c62828'; g.fillText('Kopya çeken sıfır alır!', 256, 245); };
  if (t < 28.1) slide('s', sinav); else slide('t', g => { const f = Math.floor(t * 4) % 2; g.fillStyle = f ? '#c62828' : '#ffd84a'; g.fillRect(0, 0, 512, 288); g.fillStyle = f ? '#fff' : '#111'; g.font = '900 64px Impact,"DejaVu Sans",sans-serif'; g.fillText('TAHLİYE!', 256, 120); g.font = '700 26px "DejaVu Sans",sans-serif'; g.fillText('sebep: koku', 256, 200); }); }
const CAPS2 = [[0.4, 1.52, "MATEMATİK SINAVI."], [1.72, 2.94, "SINIF SESSİZ."], [3.24, 6.16, "ABDULLAH SESSİZCE... OSSSSURDU. 💨"], [7.16, 8.18, "KİMSE DUYMADI."], [8.58, 9.8, "AMA KOKU GELİYORDU."], [10.4, 11.82, "ÖNCE OSMAN KOKLADI."], [12.12, 13.24, "SONRA YUSUF."], [13.54, 14.66, "SONRA ÖĞRETMEN."], [15.06, 16.08, "KİM YAPTI BUNU?!"], [16.48, 17.9, "HERKES BİRBİRİNE BAKTI."], [18.2, 19.42, "ABDULLAH DA BAKTI."], [19.52, 20.54, "ÇOK MASUM."], [21.24, 22.26, "CAMLAR AÇILDI."], [22.46, 23.38, "YETMEDİ."], [23.98, 25.2, "ÇİÇEKLER SOLDU."], [25.7, 27.42, "AKVARYUMDAKİ BALIK BAYILDI."], [28.12, 29.44, "OKUL TAHLİYE EDİLDİ."], [29.94, 31.56, "GAZ MASKELİ EKİP GELDİ."], [31.96, 33.18, "ÖLÇÜM: SEVİYE 10."], [33.88, 35.7, "SONUNDA HERKES ABDULLAH'A DÖNDÜ."], [35.9, 36.82, "BEN DEĞİLİM."], [37.12, 39.24, "VE TEKRAR OSSSSURDU. 💨"], [40.34, 42.36, "SINIFI KOKUTAN ARKADAŞINA GÖNDER."]];
const SAYS = [[15.0, 16.4, 'HOCA', 'Kim yaptı bunu?! 😡'], [35.9, 37.4, 'ABDULLAH', 'Ben değilim. 🙂']];
const F1 = 4.75, F2 = 37.8;
const STAMPS2 = [[F1, 'OSSSSS 💨', '#9ccf5a'], [10.5, 'İĞĞ 🤢', '#9ccf5a'], [12.2, 'İĞĞĞĞ 🤢', '#9ccf5a'], [13.7, 'HOCA DA 🤢', '#9ccf5a'], [19.6, 'MASUM 😇', '#ffe066'], [22.5, 'YETMEDİ ❌', '#ff4f4f'], [24.2, 'SOLDU 🥀', '#ff9f1a'], [26.4, 'BALIK BAYILDI 🐟', '#7fd0ff'], [28.3, 'TAHLİYE 🚨', '#ff4f4f'], [32.4, 'SEVİYE 10 💀', '#ff4f4f'], [F2, 'OSSSSSSSS 💨💨', '#9ccf5a']];
const LV = [[8.5, 1], [10.4, 3], [12.1, 4], [13.5, 5], [21.2, 6], [22.5, 7], [24.0, 8], [25.7, 9], [31.96, 10]];
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-4);
  if (CARD !== null) return renderCard(t);
  el.title.style.top = ''; el.small.style.top = ''; el.title.style.fontSize = ''; el.title.style.transform = '';
  all.forEach(c => { c.reset(); c.root.rotation.order = 'YXZ'; c.root.quaternion.identity(); c.root.scale.setScalar(c === osman ? 1.1 : c === usta ? 1.15 : c === hoca ? 1.13 : c === doc ? 1.05 : 1); c.head.rotation.set(0, 0, 0); c.root.visible = false; c.body.rotation.set(0, 0, 0); }); parts.forEach(m => m.visible = false);
  sen.body.children[0].scale.set(1, 1, 1);
  big.visible = false; heli.forEach(m => m.visible = false); heliStr.visible = false; pool.visible = false;
  G.forEach(g => g.visible = false); room.visible = false; gM.visible = false; gO.visible = false; G2.visible = false; G2.position.set(OX, 0, 0); bus.visible = false;
  drops.forEach(m => m.visible = false); splats2.forEach(m => m.visible = false); geyser.forEach(m => m.visible = false); pipeSegs.forEach(([m, j]) => { m.visible = false; j.visible = false; }); tipCap.visible = false; flood.visible = false; vPipe.forEach(m => m.visible = false); tramp.visible = false; clouds.forEach(m => m.visible = false);
  amb.visible = false; heliG.visible = false; rope.visible = false; kit.visible = false; simit.visible = false; tube.visible = false; ambGlow.intensity = 0; pink.intensity = 0; glow.visible = false; auraP.forEach(m => m.visible = false);
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', sayAt = null, filt = 'saturate(1.15) contrast(1.06)';
  const A = sen; shades.visible = false; door.visible = true; pot.visible = true; aq.visible = true; sashes.forEach(s => s.visible = true);
  G[0].visible = true; G[0].position.set(CX, 0, 0); lights('#e8e4da', null, 1.0, .8, V3(CX + 3, 10, 6), V3(CX, 0, 0)); drawSlides(t);
  const AP = V3(CX + 1.6, .03, -.6);
  // pencere
  const wo = eo(seg(t, 21.3, 22.0)); sashes.forEach(g => g.rotation.y = g.userData.s * wo * 1.4);
  // çiçek
  const wl = eo(seg(t, 24.0, 25.0)); flw.forEach((f, i) => { f.rotation.x = wl * (1.3 + i * .2) * (i % 2 ? 1 : -1) * .9; f.rotation.z = wl * (i - 1) * .6; f.userData.hd.material.color.set(wl > .5 ? '#6b4a2a' : f.userData.col); f.userData.st.material.color.set(wl > .5 ? '#7a6a2a' : '#3f9a3a'); });
  // balık
  const fd = eo(seg(t, 25.8, 26.6)); const fa = t * 1.6; fish.position.set(Math.cos(fa) * .25 * (1 - fd), 1.1 + fd * .2 + Math.sin(t * 2) * .02, Math.sin(fa) * .12 * (1 - fd)); fish.rotation.set(fd * Math.PI, -fa * (1 - fd) - Math.PI / 2 * (1 - fd), 0);
  if (t > 26.4 && t < 28.1) starRing(t, V3(CX - 4.8, 0, -4.3), 1.55, .25);
  // kapı
  const da = Math.max(eo(seg(t, 27.9, 28.3)) * (1 - eo(seg(t, 33.6, 33.9))), 0); door.rotation.y = da * 1.5; wallHole.visible = da > .05;
  // öğrenciler
  const studs = [osman, extras[0], yusuf], SP = [[-1.6, -.6], [-1.6, 1.8], [1.6, 1.8]], HIT = [10.4, 12.1, 12.1];
  const crowd = [osman, extras[0], yusuf, hoca, medic, doc], CA = [-1.15, -.65, -.2, .25, .7, 1.15];
  const crowdPos = i => { const a = CA[i]; return V3(AP.x + Math.sin(a) * 2.3, 0, AP.z - Math.cos(a) * 2.3); };
  const F2e = t - F2;
  const blast = (c, i) => { const p = crowdPos(i), d = V3(p.x - AP.x, 0, p.z - AP.z).normalize(), k = eo(clamp(F2e / .7)), ey = Math.atan2(AP.x - p.x, AP.z - p.z);
    c.root.visible = true; poseQ(c, V3(p.x + d.x * k * 1.6, .9 - k * .62 + Math.sin(Math.PI * k) * 1.1, p.z + d.z * k * 1.6), -k * 1.5, ey, 0, .9); c.face('shock'); c.armL.rotation.x = c.armR.rotation.x = -2.8 * k; c.legL.rotation.x = .4 * k; if (F2e > .8 && i % 2 === 0) starRing(t + i, c.headPos(), c.headPos().y + .15, .3); };
  studs.forEach((c, i) => { const [x, z] = SP[i]; c.root.visible = true;
    if (t < 28.1) { c.root.position.set(CX + x, .03, z); c.root.rotation.y = Math.PI; c.sit();
      if (t < HIT[i]) { c.face(t > 7 && t < 8.5 ? 'relaxed' : 'happy'); c.type(t + i); c.head.rotation.x = .35; }
      else { c.face(t < 18.2 && t > 16.4 ? 'sneaky' : 'scared'); c.armR.rotation.x = -2.6; c.armR.rotation.z = .55; c.armL.rotation.x = -1.2; c.head.rotation.y = t > 16.4 && t < 21.2 ? Math.sin((t - 16.4) * 4 + i) * .7 : 0; c.body.rotation.z = Math.sin(t * 9 + i) * .03; } }
    else if (t < 29.95) { const e = clamp((t - 28.1 - i * .2) / 1.6), s0 = V3(CX + x, 0, z), d0 = V3(CX + 5.6, 0, 3.0); c.root.position.lerpVectors(s0, d0, e); faceTo(c, d0.x, d0.z); c.walk(t * 1.6, 14, .9); c.face('scared'); c.armL.rotation.x = c.armR.rotation.x = -3.0; c.root.visible = e < .97; }
    else if (t > 33.85 && t < F2) { const p = crowdPos(i); c.root.position.copy(p); faceTo(c, AP.x, AP.z); c.face('angry'); c.armR.rotation.x = -1.5; }
    else if (t >= F2) blast(c, i); else c.root.visible = false; });
  // hoca
  { const c = hoca; c.root.visible = true;
    if (t < 28.1) { c.root.position.set(CX - .5, 0, -3.6); c.face(t < 13.5 ? 'happy' : t < 16.4 ? 'angry' : 'sneaky'); if (t < 13.5) { c.armL.rotation.x = c.armR.rotation.x = -.4; c.armL.rotation.z = .5; c.armR.rotation.z = -.5; }
      else if (t < 15.0) { c.armR.rotation.x = -2.6; c.armR.rotation.z = .55; c.face('scared'); } else if (t < 16.4) { c.armR.rotation.x = -2.0 + Math.sin(t * 14) * .3; c.root.position.y = Math.abs(Math.sin(t * 7)) * .05; } else c.head.rotation.y = Math.sin((t - 16.4) * 3) * .8; }
    else if (t < 29.95) { const e = clamp((t - 28.4) / 1.5), s0 = V3(CX - .5, 0, -3.6), d0 = V3(CX + 5.6, 0, 3.0); c.root.position.lerpVectors(s0, d0, e); faceTo(c, d0.x, d0.z); c.walk(t * 1.6, 14, .9); c.face('scared'); c.root.visible = e < .97; }
    else if (t > 33.85 && t < F2) { c.root.position.copy(crowdPos(3)); faceTo(c, AP.x, AP.z); c.face('angry'); c.armR.rotation.x = -1.6; c.armR.rotation.z = Math.sin(t * 10) * .2; }
    else if (t >= F2) blast(c, 3); else c.root.visible = false; }
  // gaz ekibi
  [medic, doc].forEach((c, i) => { masks[i].visible = true; const tgt = i ? V3(CX + 3.9, 0, -1.4) : V3(CX + 3.1, 0, .2);
    if (t > 29.9 && t < 33.85) { c.root.visible = true; const e = clamp((t - 29.9 - i * .3) / 1.5), d0 = V3(CX + 5.6, 0, 3.0); c.root.position.lerpVectors(d0, tgt, eo(e)); if (e < 1) { faceTo(c, tgt.x, tgt.z); c.walk(t, 9, .6); } else faceTo(c, AP.x, AP.z); c.face('angry'); if (!i) { c.armR.rotation.x = -1.3; c.armL.rotation.x = -1.3; } }
    else if (t > 33.85 && t < F2) { c.root.visible = true; c.root.position.copy(crowdPos(4 + i)); faceTo(c, AP.x, AP.z); c.face('angry'); }
    else if (t >= F2) blast(c, 4 + i); });
  if (t > 29.9 && t < 33.85) { meter.visible = true; medic.root.updateMatrixWorld(true); meter.position.copy(medic.root.localToWorld(V3(0, 1.15, .62))); meter.rotation.set(-.2, medic.root.rotation.y, 0); drawMeter(clamp((t - 31.9) / 1.0) + Math.sin(t * 30) * .01 * (t > 32.9)); }
  // Abdullah
  A.root.visible = true; A.root.position.copy(AP); A.root.rotation.y = Math.PI; A.sit();
  if (t < 3.2) { A.face('happy'); A.type(t); A.head.rotation.x = .35; }
  else if (t < 7.0) { A.face(t < F1 - .1 ? 'sneaky' : t < F1 + 1.2 ? 'relaxed' : 'sneaky'); A.type(t); A.head.rotation.y = t > F1 + 1.2 ? Math.sin(t * 4) * .5 : 0; A.body.rotation.z = t > F1 - .3 && t < F1 + .9 ? .12 : 0; }
  else if (t < 16.4) { A.face('happy'); A.type(t); A.head.rotation.x = .3; }
  else if (t < 21.2) { A.face(t < 18.2 ? 'happy' : t < 19.5 ? 'sneaky' : 'happy'); A.head.rotation.y = t > 18.2 && t < 19.5 ? Math.sin((t - 18.2) * 6) * .7 : 0; A.armL.rotation.x = A.armR.rotation.x = -1.1; A.armL.rotation.z = .4; A.armR.rotation.z = -.4;
    if (t > 19.45) { halo.visible = true; const h = A.headPos(); halo.position.set(h.x, h.y + .12 + Math.sin(t * 4) * .03, h.z); } }
  else if (t < 33.85) { A.face('relaxed'); A.type(t); A.head.rotation.x = .3; }
  else if (t < F2) { A.face(t > 35.9 ? 'happy' : 'sneaky'); if (t > 35.9) { A.armR.rotation.x = -1.7; A.armR.rotation.z = Math.sin(t * 8) * .3; } }
  else { A.face(F2e < 1.2 ? 'relaxed' : 'happy'); A.body.rotation.z = F2e < 1.0 ? .15 : 0; A.root.position.y = AP.y + (F2e < 1.0 ? Math.abs(Math.sin(F2e * 30)) * .08 : 0); }
  // gaz bulutu
  A.root.updateMatrixWorld(true); const src = A.root.localToWorld(V3(0, .5, -.35));
  puffs(t, src, V3(0, .1, 1), F1, 1.6, 8, 0, .7);
  if (t > 7.0) { const e = t - 7.0, P = t > F2 ? 1.6 : 1; fC.forEach((m, j) => { if (j < 8 && t < 9) return; const tx = CX + (hash(j) - .5) * 11, ty = .3 + hash(j + 7) * 2.8, tz = (hash(j + 3) - .5) * 9.4; const d = Math.hypot(tx - src.x, tz - src.z); const k = eo(clamp((e - d * .9) / 3.0)); if (e - d * .9 < 0) return;
    m.visible = true; m.position.set(lerp(src.x, tx, k) + Math.sin(t * .9 + j) * .15, lerp(src.y, ty, k) + Math.sin(t * 1.3 + j) * .1, lerp(src.z, tz, k)); m.scale.setScalar((.15 + k * (.4 + hash(j + 9) * .3)) * P); m.material.opacity = (.26 - k * .08) * (t > 40.2 ? .5 : 1); }); }
  if (t > F2) puffs(t, src, V3(0, .3, 1), F2, 2.2, 22, 30, 1.5);
  // kamera
  if (t < 3.2) { cam.set(CX + 4.6, 2.8, 4.4); look.set(CX, .9, -2); fov = 58; }
  else if (t < 7.0) { cam.set(CX + 3.2, 1.35, .9); look.set(CX + 1.6, .95, -.5); fov = 52; if (t > F1 && t < F1 + .4) shk = .03; }
  else if (t < 8.5) { cam.set(CX + 4.6, 2.8, -4.4); look.set(CX - .5, .8, 1.2); fov = 60; }
  else if (t < 10.3) { cam.set(CX - .1, 1.2, 1.1); look.set(CX + 1.3, .9, -.8); fov = 58; }
  else if (t < 12.0) { cam.set(CX - 1.2, 1.5, -2.6); look.set(CX - 1.6, 1.25, -.6); fov = 52; }
  else if (t < 13.45) { cam.set(CX + .9, 1.6, .4); look.set(CX + 1.6, 1.25, 1.8); fov = 54; }
  else if (t < 16.4) { const h = hoca.headPos(); cam.set(h.x + .3, 1.85, h.z + (t < 15 ? 2.2 : 1.7)); look.set(h.x, h.y - .25, h.z); fov = 54; if (t >= 15) sayAt = h; }
  else if (t < 18.15) { cam.set(CX + 4.6, 2.8, -4.4); look.set(CX - .5, .8, 1.2); fov = 60; }
  else if (t < 21.2) { const h = A.headPos(); cam.set(h.x - .2, 1.45, h.z - 1.5); look.set(h.x, h.y - .15, h.z); fov = 52; }
  else if (t < 23.9) { cam.set(CX - 2.4, 1.8, 1.8); look.set(CX - 5.9, 1.7, -.5); fov = 60; }
  else if (t < 25.6) { cam.set(CX - 4.5, 1.75, -.9); look.set(CX - 5.6, 1.55, -1.6); fov = 52; }
  else if (t < 28.05) { cam.set(CX - 3.85, 1.45, -3.2); look.set(CX - 4.8, 1.15, -4.3); fov = 52; }
  else if (t < 29.9) { cam.set(CX - 1.8, 2.5, -3.2); look.set(CX + 4.6, .9, 2.6); fov = 62; }
  else if (t < 31.9) { cam.set(CX + .4, 1.7, -1.8); look.set(CX + 4.6, 1.1, 1.6); fov = 60; }
  else if (t < 33.85) { const m = meter.position, d = V3(Math.sin(meter.rotation.y), .15, Math.cos(meter.rotation.y)); cam.copy(m).addScaledVector(d, .75); look.copy(m); fov = 50; }
  else if (t < 35.85) { const h = A.headPos(); cam.set(h.x + .35, h.y + .15, h.z + .75); look.set(AP.x, 1.3, AP.z - 2.4); fov = 64; }
  else if (t < F2 - .05) { const h = A.headPos(); cam.set(h.x - .15, h.y - .05, h.z - 1.3); look.set(h.x, h.y - .2, h.z); fov = 54; sayAt = h; }
  else { cam.set(CX + 4.9, 3.1, 3.6); look.set(CX + 1.4, .5, -1.4); fov = 62; if (F2e < .9) shk = .1 * (1 - F2e / .9); }
  if (sayAt) sayAt = sayAt.clone().add(V3(0, .45, 0));
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .05; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0;
  let lv = 0; LV.forEach(([a, v]) => { if (t >= a) lv = v; }); const lvS = t >= F2 ? '∞' : lv + '/10';
  el.aura.style.opacity = t > 8.5 && t < 40.2 ? 1 : 0; el.aura.querySelector('small').textContent = 'KOKU SEVİYESİ'; setHTML(el.auraV, '🤢 ' + lvS); el.aura.style.transform = '';
  const sy = SAYS.find(([a, b]) => t >= a && t < b); const say = $('say');
  if (sy && sayAt) { const p = sayAt.clone().project(camera); const x = (p.x * .5 + .5) * 100, y = (-p.y * .5 + .5) * 100; setHTML($('sayN'), sy[2]); setHTML($('sayT'), sy[3]); say.style.opacity = 1; say.style.left = clamp(x, PORT ? 35 : 25, PORT ? 65 : 70) + '%'; say.style.top = clamp(y, 20, 68) + '%'; say.style.transform = `translate(-50%,-100%) scale(${.6 + .4 * easeOutBack(seg(t, sy[0], sy[0] + .25))})`; } else say.style.opacity = 0;
  const cap = timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.opacity = cap ? 1 : 0; el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : '#fff';
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 3.0) { setHTML(el.title, 'ABDULLAH<br>SINIFI KOKUTTU 🤢'); setHTML(el.small, ''); el.title.style.fontSize = '7.5cqw'; el.title.style.top = '30%'; el.title.style.opacity = seg(t, .1, .4) * (1 - seg(t, 2.7, 3.0)); el.small.style.opacity = 0; }
  else if (t < 40.2) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'SINIFI KOKUTAN<br>ARKADAŞINA<br>GÖNDER 🤢'); setHTML(el.small, 'koku seviyesi: ∞ · balık: bayıldı · Abdullah: masum'); el.title.style.fontSize = '7.5cqw'; el.title.style.top = '42%'; el.small.style.top = '78%'; el.title.style.opacity = seg(t, 40.3, 40.7); el.small.style.opacity = seg(t, 40.8, 41.2); }
  if (t > 40.1) { fl = Math.max(fl, .62 * seg(t, 40.1, 40.5)); fcol = '#000'; }
  if (t < .3) { fl = 1 - t / .3; fcol = '#000'; }
  if (t > 28.1 && t < 29.9) { fl = Math.max(fl, .22 * (Math.sin(t * 16) > 0)); fcol = '#ff2020'; }
  if (t > F2 && t < F2 + .35) { fl = Math.max(fl, .5 * (1 - (t - F2) / .35)); fcol = '#c8ffb0'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
