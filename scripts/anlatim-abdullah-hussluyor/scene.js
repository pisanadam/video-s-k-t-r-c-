// --- ABDULLAH HER YERDE HUSSLUYOR ---
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const eo = x => easeOut(clamp(x));
const HIDE = []; const hid = m => { m.visible = false; HIDE.push(m); return m; };
const fC = []; for (let i = 0; i < 60; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshLambertMaterial({ color: i % 3 ? '#9ccf5a' : '#7fb848', transparent: true, opacity: .65, depthWrite: false, emissive: '#2a4a10' })); scene.add(m); fC.push(hid(m)); }
const sweat = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshLambertMaterial({ color: '#8fd8ff', emissive: '#1a4a66' })); scene.add(m); sweat.push(hid(m)); }
const q = new THREE.Quaternion(), eu = new THREE.Euler();
function poseQ(c, center, ex, ey, ez = 0, h = .9) { eu.set(ex, ey, ez, 'YXZ'); q.setFromEuler(eu); c.root.quaternion.copy(q); c.root.position.copy(center).sub(V3(0, h, 0).applyQuaternion(q)); }
function puffs(t, src, back, t0, life, n, base, bigF) { const e = t - t0; if (e < 0 || e > life) return; for (let j = 0; j < n; j++) { const m = fC[(base + j) % fC.length]; m.visible = true; const k = 1 - Math.pow(1 - clamp(e / .9), 3), sp = .5 + hash(j + base) * 1.2; m.position.set(src.x + back.x * k * sp * bigF + (hash(j * 3 + base) - .5) * k * bigF, src.y + back.y * k * sp * bigF + (hash(j * 5) - .3) * k * bigF * .8 + e * .2, src.z + back.z * k * sp * bigF + (hash(j * 7 + base) - .5) * k * bigF); m.scale.setScalar((.12 + k * (.3 + hash(j) * .22)) * bigF); m.material.opacity = .65 * (1 - clamp((e - life * .5) / (life * .5))); } }
const lights = (bg, fog, h, d, dp, dt) => { scene.background = new THREE.Color(bg); scene.fog = fog; hemi.intensity = h; dir.intensity = d; dir.position.copy(dp); dir.target.position.copy(dt); if (!dir.target.parent) scene.add(dir.target); };
const BAS = m => new THREE.MeshBasicMaterial({ color: m });
// plaj
const BX = 2000, gB = new THREE.Group(); gB.position.x = BX; scene.add(gB); hid(gB);
block(gB, C('#f1d9a0'), 120, .2, 44, 0, -.1, 14); block(gB, new THREE.MeshLambertMaterial({ color: '#2aa7d6', transparent: true, opacity: .88 }), 400, .2, 200, 0, .1, -106);
{ const sun = new THREE.Mesh(SPH, BAS('#fff27a')); sun.scale.setScalar(9); sun.position.set(30, 45, -170); gB.add(sun); }
const umb = new THREE.Group(); umb.position.set(4, 0, 7); gB.add(umb); block(umb, C('#eee'), .1, 2.4, .1, 0, 1.2, 0); { const m = new THREE.Mesh(new THREE.ConeGeometry(1.6, .7, 8), C('#ff4f6a')); m.position.y = 2.5; umb.add(m); }
[[-4, 6, '#3bb4ff'], [-1, 8, '#ffd23a'], [2, 6.5, '#ff7cc8'], [5, 9, '#6fe36a']].forEach(([x, z, c]) => block(gB, C(c), 1.0, .03, 2.0, x, .02, z));
// ay + yıldızlar
const moonT = pixTex(64, 64, (g) => { g.fillStyle = '#e8e8dc'; g.fillRect(0, 0, 64, 64); const r = rng(5); for (let i = 0; i < 26; i++) { g.fillStyle = r() > .5 ? '#c4c4b4' : '#b0b0a2'; const x = r() * 64, y = r() * 64, s = 2 + r() * 7; g.beginPath(); g.arc(x, y, s, 0, 6.3); g.fill(); } });
const moon = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ map: moonT, fog: false })); scene.add(moon); hid(moon);
const starPts = (() => { const n = 500, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const th = hash(i) * 6.283, ph = .05 + hash(i + 1000) * 1.4, r = 900; a[i * 3] = OX + Math.cos(th) * Math.cos(ph) * r; a[i * 3 + 1] = Math.sin(ph) * r; a[i * 3 + 2] = Math.sin(th) * Math.cos(ph) * r; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); return new THREE.Points(g, new THREE.PointsMaterial({ color: '#ffffff', size: 2, sizeAttenuation: false, fog: false })); })(); scene.add(starPts); hid(starPts);
const ROOF = V3(OX, 3.7, 0);
const CAPS2 = [[0.46, 1.51, "HERKES UYUYOR."], [1.88, 3.13, "ABDULLAH HUSSLUYOR. 💪"], [4.0, 5.05, "SABAH ALTI."], [5.1, 6.25, "YATAKTA MEKİK."], [6.4, 8.7, "HUSS · HUSS · HUSS 💪"], [9.77, 11.12, "TUVALETTE BİLE SQUAT."], [11.37, 13.77, "HUSS · HUSS · HUSS 💪"], [14.84, 16.09, "DERSTE HOCA ANLATIYOR."], [16.36, 18.61, "ABDULLAH SIRALARIN ARASINDA ŞINAV ÇEKİYOR."], [19.06, 21.66, "HUSS · HUSS · HUSS 💪"], [22.73, 24.58, "OTOBÜS DURAĞINDA YAĞMUR YAĞIYOR."], [24.85, 26.3, "ABDULLAH YERİNDE KOŞUYOR."], [26.75, 29.55, "HUSS · HUSS · HUSS 💪"], [30.62, 34.17, "USTA'NIN MASAJ SALONUNDA DEV BALONLA AĞIRLIK KALDIRIYOR."], [34.32, 36.92, "HUSS · HUSS · HUSS 💪"], [37.99, 40.2, "ÇAYIRDA CREEPER'I HALTER GİBİ KALDIRIYOR."], [40.29, 42.29, "HUSS · HUSS · HUSS 💪"], [43.36, 45.11, "PLAJDA HERKES GÜNEŞLENİYOR."], [45.38, 46.83, "ABDULLAH KUMDA SÜRÜNÜYOR."], [46.88, 48.78, "HUSS · HUSS · HUSS 💪"], [49.85, 51.9, "GECE ÇATIDA AY'A KARŞI ŞINAV."], [52.05, 54.05, "HUSS · HUSS · HUSS 💪"], [54.92, 58.47, "SONRA ÇOK FAZLA HUSSLUYOR... VE OSSSSURDU. 💨"], [59.74, 60.99, "HERKES DİNLENİYOR."], [60.94, 62.19, "ABDULLAH HUSSLUYOR. 💪"], [62.66, 64.01, "ÇOK HUSSLAYAN ARKADAŞINA GÖNDER. 💪"]];
const HUSS = [6.4, 7.2, 8.0, 11.37, 12.27, 13.07, 19.06, 19.96, 20.96, 26.75, 27.75, 28.85, 34.32, 35.12, 36.22, 40.29, 40.99, 41.59, 46.88, 47.58, 48.08, 52.05, 52.65, 53.35];
const SC0 = [0.1, 3.64, 9.41, 14.48, 22.37, 30.26, 37.63, 43.0, 49.49, 54.56, 59.38];
const STAMPS2 = HUSS.map(h => [h, 'HUSS 💨', '#ffffff']); STAMPS2.push([57.05, 'OSSSSS 💨', '#9ccf5a'], [58.0, 'FAZLA HUSS 😵', '#ff4f4f']); STAMPS2.sort((a, b) => a[0] - b[0]);
const SAYS = [[17.0, 18.6, 'HOCA', 'ABDULLAH?! 😳'], [36.4, 37.5, 'USTA', 'MAŞALLAH! 👏'], [61.0, 62.4, 'ABDULLAH', 'Dinlenmek yok. 😤']];
// tekrar: huss anında zirve
function repK(t) { let k = 0; for (const h of HUSS) { const d = Math.abs(t - h); if (d < .45) k = Math.max(k, Math.cos(d / .45 * Math.PI / 2)); } return Math.max(k, .25 * (.5 - .5 * Math.cos(t * 5.5))); }
function sweatAt(t, h) { sweat.forEach((m, i) => { const e = (t * 1.3 + i / 6) % 1; m.visible = true; m.position.set(h.x + Math.cos(i * 2.1) * (.25 + e * .3), h.y + .25 - e * .6 + Math.sin(e * 3.1) * .3, h.z + Math.sin(i * 2.1) * (.25 + e * .3)); m.scale.setScalar(.05 * (1 - e * .5)); }); }
// egzersizler
function situp(A, hip, ey, k) { const ex = lerp(-Math.PI / 2, -.2, k); poseQ(A, hip, ex, ey, 0, .75); A.legL.rotation.x = A.legR.rotation.x = -Math.PI / 2 - ex; A.armL.rotation.x = A.armR.rotation.x = -2.4; A.armL.rotation.z = -.5; A.armR.rotation.z = .5; }
function pushup(A, pos, ey, k, base = 0) { poseQ(A, V3(pos.x, base + .32 + .26 * k, pos.z), Math.PI / 2 - .08 - .1 * k, ey, 0, .9); A.armL.rotation.x = A.armR.rotation.x = -1.57 + (1 - k) * .55; A.armL.rotation.z = -.15; A.armR.rotation.z = .15; }
function squat(A, k) { const d = 1 - k; A.root.position.y -= .5 * d; A.legL.rotation.x = A.legR.rotation.x = -1.45 * d; A.body.rotation.x = .35 * d; A.armL.rotation.x = A.armR.rotation.x = -1.57; }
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
  HIDE.forEach(m => m.visible = false); creeper.visible = true; creeper.rotation.set(0, 0, 0); creeper.scale.set(1, 1, 1); creeper.position.set(1.5, 0, -1.2); cobble.visible = false; crLegs.forEach(l => l.rotation.x = 0);
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', sayAt = null, filt = 'saturate(1.15) contrast(1.06)';
  const A = sen; A.root.visible = true; A.face('happy'); shades.visible = false;
  const k = repK(t); const grit = k > .6 ? 'angry' : 'sneaky';
  let si = 0; for (let i = 0; i < SC0.length; i++) if (t >= SC0[i]) si = i;
  const night = () => { G2.visible = true; lights('#070b22', new THREE.Fog('#070b22', 80, 400), .35, .35, V3(OX - 20, 40, -60), V3(OX, 0, 0)); starPts.visible = true; };
  if (si === 0) {
    // ===== GİRİŞ: gece şehirde koşu =====
    night(); A.root.position.set(OX + 14 + t * 3.2, 0, 6.5); A.root.rotation.y = Math.PI / 2; A.walk(t, 16, 1.3); A.face('angry'); A.armL.rotation.x = -1.2 + Math.sin(t * 16) * .9; A.armR.rotation.x = -1.2 - Math.sin(t * 16) * .9;
    cam.set(OX + 14 + t * 3.2 + 2.0, 1.3, 9.5); look.set(OX + 14 + t * 3.2 + .5, 1.9, 6.5); fov = 55; hemi.intensity = .6;
  } else if (si === 1) {
    // ===== 1) YATAKTA MEKİK =====
    room.visible = true; lights('#bfe3ff', null, 1.0, .8, V3(-6, 8, 2), V3(0, 0, 0)); room.children.forEach(m => { if (m.material && m.material.color && m.material.color.getHexString() === '0d1640') m.material.color.set('#9fd8ff'); });
    situp(A, V3(2.8, .78, 1.5), -Math.PI / 2, k); A.face(k > .6 ? 'angry' : 'relaxed'); if (t > 6.2) sweatAt(t, A.headPos());
    if (t < 5.0) { cam.set(.4, 2.2, 4.4); look.set(2.8, .8, 1.5); fov = 55; } else { cam.set(1.4, 1.4, 3.6); look.set(2.9, 1.0, 1.5); fov = 52; }
  } else if (si === 2) {
    // ===== 2) TUVALETTE SQUAT =====
    gO.visible = true; lights('#cfe8f2', null, 1.0, .7, V3(OX, 10, 5), V3(OX - 2, 0, -2));
    A.root.position.set(OX - 2, 0, -1.45); squat(A, k); A.face(grit); if (t > 11.3) sweatAt(t, A.headPos());
    if (t < 11.2) { cam.set(OX + .6, 1.8, 1.4); look.set(OX - 1.8, 1.0, -1.6); fov = 55; } else { cam.set(OX - .4, 1.3, .6); look.set(OX - 2, .9, -1.6); fov = 52; }
  } else if (si === 3) {
    // ===== 3) SINIFTA ŞINAV =====
    G[0].visible = true; drawProj('desk', t); lights('#e8e4da', null, 1.0, .8, V3(CX + 3, 10, 6), V3(CX, 0, 0)); wallHole.visible = false;
    const mates = [extras[3], extras[0], extras[1], extras[2]]; [[1.6, 1.8], [-1.6, -.6], [1.6, -.6], [-1.6, 1.8]].forEach(([x, z], i) => { const c = mates[i]; c.root.visible = true; c.root.position.set(CX + x, .03, z); c.root.rotation.y = Math.PI; c.sit(); c.armL.rotation.x = c.armR.rotation.x = -1.2; if (t > 16.4) { c.head.rotation.y = x > 0 ? -.8 : .8; c.face('shock'); } });
    hoca.root.visible = true; hoca.root.position.set(CX - .5, 0, -3.9); hoca.face(t > 16.4 ? 'shock' : 'talk'); hoca.armR.rotation.x = t > 16.4 ? -2.6 : -1.4 + Math.sin(t * 3) * .3; if (t > 17 && t < 18.6) sayAt = hoca.headPos();
    if (t < 16.3) { A.root.position.set(CX - 1.6, .03, 1.8); A.root.rotation.y = Math.PI; A.sit(); A.face('sneaky'); A.armL.rotation.x = A.armR.rotation.x = -1.2; }
    else { pushup(A, V3(CX, 0, .8), Math.PI, k); A.face(grit); if (t > 19) sweatAt(t, A.headPos()); }
    if (t < 16.3) { cam.set(CX + 3, 2.6, 3.8); look.set(CX - .5, 1.3, -2); fov = 58; }
    else if (t < 19) { cam.set(CX, 2.0, 4.2); look.set(CX, .5, .4); fov = 56; }
    else { cam.set(CX + .9, 1.1, 2.8); look.set(CX, .5, .5); fov = 56; }
  } else if (si === 4) {
    // ===== 4) YAĞMURDA YERİNDE KOŞU =====
    G[2].visible = true; lights('#6f7d8c', new THREE.Fog('#7a8898', 14, 70), .8, .5, V3(RX + 5, 10, 5), V3(RX, 0, -3));
    const rp = rainGeo.attributes.position.array; for (let i = 0; i < RN; i++) { const x = -4 + hash(i) * 11, z = -40 + hash(i + 500) * 50, y = (((hash(i + 900) * 8 - t * 12) % 8) + 8) % 8; rp[i * 6] = x; rp[i * 6 + 1] = y; rp[i * 6 + 2] = z; rp[i * 6 + 3] = x + .02; rp[i * 6 + 4] = y + .35; rp[i * 6 + 5] = z; } rainGeo.attributes.position.needsUpdate = true;
    bus.visible = true; bus.position.set(3.2, 0, t < 28.6 ? 30 : 12 - (t - 28.6) * 22);
    A.root.position.set(RX - .8, .15 + Math.abs(Math.sin(t * 10)) * .12, -3); A.root.rotation.y = Math.PI / 2; const s = Math.sin(t * 10); A.legL.rotation.x = -1.5 * Math.max(0, s); A.legR.rotation.x = -1.5 * Math.max(0, -s); A.armL.rotation.x = -1.2 - s * .8; A.armR.rotation.x = -1.2 + s * .8; A.face(grit);
    if (t < 24.8) { cam.set(RX - .3, 1.9, 2.4); look.set(RX + 1, 1.2, -6); fov = 56; } else { cam.set(RX + 2.2, 1.5, -1.0); look.set(RX - .8, 1.1, -3); fov = 54; }
  } else if (si === 5) {
    // ===== 5) DEV BALONLA AĞIRLIK =====
    gM.visible = true; lights('#ffd9e8', null, 1.05, .7, V3(MX + 3, 8, 5), V3(MX, 0, 0));
    A.root.position.set(MX - 1.2, 0, 1.2); A.root.rotation.y = .4; A.armL.rotation.x = A.armR.rotation.x = lerp(-2.2, -3.05, k); A.armL.rotation.z = -.25; A.armR.rotation.z = .25; A.face(grit); A.legL.rotation.z = -.15; A.legR.rotation.z = .15;
    const h = A.headPos(); big.visible = true; big.scale.set(.75, .7, .75); big.position.set(h.x, h.y + .55 + .45 * k + .35, h.z); big.rotation.set(0, t, 0); if (t > 34.3) sweatAt(t, h);
    usta.root.visible = true; usta.root.position.set(MX + 1.4, 0, .2); faceTo(usta, MX - 1.2, 1.2); usta.face('happy'); const cl = Math.sin(t * 14); usta.armL.rotation.x = usta.armR.rotation.x = -1.4; usta.armL.rotation.z = -.4 * cl; usta.armR.rotation.z = .4 * cl; if (t > 36.4) sayAt = usta.headPos();
    if (t < 34.2) { cam.set(MX + 1.2, 2.0, 4.6); look.set(MX - .6, 1.8, .6); fov = 58; } else { cam.set(MX - .2, 1.6, 3.4); look.set(MX - 1.1, 2.1, 1.1); fov = 56; }
  } else if (si === 6) {
    // ===== 6) CREEPER HALTER =====
    G[3].visible = true; lights('#87c8ff', new THREE.Fog('#a8d8ff', 30, 110), 1.0, 1.1, V3(FX + 8, 14, 8), V3(FX, 0, 0));
    A.root.position.set(FX - 1, 0, 1); A.armL.rotation.x = A.armR.rotation.x = lerp(-2.3, -3.05, k); A.armL.rotation.z = -.3; A.armR.rotation.z = .3; A.face(grit); A.legL.rotation.z = -.15; A.legR.rotation.z = .15;
    const h = A.headPos(); creeper.position.set(h.x - FX, h.y + .35 + .4 * k, h.z - .1); creeper.rotation.set(0, 0, Math.PI / 2); creeper.position.x += .85; crLegs.forEach((l, i) => l.rotation.x = Math.sin(t * 18 + i) * .7); if (t > 40.2) sweatAt(t, h);
    if (t < 40.2) { cam.set(FX + 1.5, 1.8, 5.2); look.set(FX - .8, 2.0, .8); fov = 58; } else { cam.set(FX - .2, 1.4, 3.6); look.set(FX - 1, 2.2, 1); fov = 58; }
  } else if (si === 7 || si === 10) {
    // ===== 7) PLAJDA SÜRÜNME / KAPANIŞ =====
    gB.visible = true; lights('#8fd3ff', new THREE.Fog('#bfe8ff', 60, 260), 1.05, 1.1, V3(BX + 20, 30, 10), V3(BX, 0, 0));
    const tan = si === 7 ? [extras[0], extras[1], extras[2], yusuf] : [extras[0], extras[1], extras[2], yusuf, hoca, usta, osman, vefa, doc];
    const TP = [[-4, 6], [-1, 8], [2, 6.5], [5, 9], [-6.5, 10], [7.5, 6], [-3, 11.5], [3.5, 11], [0, 4]];
    tan.forEach((c, i) => { c.root.visible = true; const [x, z] = TP[i]; if (i < 4 || i % 2) { poseQ(c, V3(BX + x, .2, z), -Math.PI / 2, 0, 0, .9); c.face(si === 10 ? 'relaxed' : 'relaxed'); c.armL.rotation.x = c.armR.rotation.x = -2.9; } else { c.root.position.set(BX + x, .02, z); faceTo(c, BX, -20); c.sit(); c.root.position.y -= .2; c.face('relaxed'); } });
    if (si === 7) { const px = BX - 6 + (t - 45.2) * .9 * (t > 45.2); const lur = k; poseQ(A, V3(px + lur * .15, .2, 3.2), Math.PI / 2, Math.PI / 2, 0, .9); const s = Math.sin(t * 7); A.armL.rotation.x = -2.6 + s * .6; A.armR.rotation.x = -2.6 - s * .6; A.legL.rotation.x = s * .4; A.legR.rotation.x = -s * .4; A.face(grit); if (t > 46.8) sweatAt(t, A.headPos());
      if (t < 45.3) { cam.set(BX + 3, 3, 16); look.set(BX, .6, 6); fov = 58; } else { const p = A.root.position; cam.set(px + 1.6, 1.1, 5.6); look.set(px + .8, .4, 3.2); fov = 54; } }
    else { pushup(A, V3(BX + .5, 0, 5.8), Math.PI / 2, k); A.face(grit); shades.visible = true; sweatAt(t, A.headPos()); if (t > 61 && t < 62.4) sayAt = A.headPos();
      cam.set(BX + 2.6, 2.4, 11); look.set(BX + .3, .6, 6.3); fov = 58; }
  } else {
    // ===== 8) ÇATIDA AY'A KARŞI ŞINAV + 9) OSSSSURUK =====
    night(); moon.visible = true; moon.position.set(OX - 25, 50, -130); moon.scale.setScalar(14);
    if (si === 9 && t > 57.05) { const e = t - 57.05; const up = Math.max(0, Math.sin(clamp(e / 1.1) * Math.PI)) * 2.8; A.root.position.set(ROOF.x, ROOF.y + up, ROOF.z); A.root.rotation.y = Math.PI; A.face(e < 1.2 ? 'shock' : 'relaxed'); A.armL.rotation.x = A.armR.rotation.x = -2.8; if (e < 1.2) A.root.rotation.x = -e * 2; puffs(t, V3(ROOF.x, ROOF.y + .4, ROOF.z + .3), V3(0, -.2, 2.2), 57.05, 2.2, 30, 0, 2.0); if (e < .5) { shk = .08; fl = .4 * (1 - e / .5); fcol = '#c8ffb0'; } }
    else { const kk = si === 9 ? .5 - .5 * Math.cos((t - 54.56) * (10 + (t - 54.56) * 6)) : k; pushup(A, ROOF, Math.PI, kk, ROOF.y); A.face(si === 9 ? 'angry' : grit); if (t > 51.9) sweatAt(t, A.headPos()); }
    if (si === 8) { cam.set(OX + 3.4, 4.6, 3.0); look.set(OX - 8, 14, -40); fov = 60; }
    else if (t < 57.05) { cam.set(OX + 2.2, 4.4, 1.2); look.set(OX, 3.9, -.4); fov = 54; }
    else { cam.set(OX + 4.5, 5, 6); look.set(OX, 5, 0); fov = 60; }
  }
  if (sayAt) sayAt = sayAt.clone().add(V3(0, .45, 0));
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .05; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0;
  const nH = HUSS.filter(h => t >= h).length; el.aura.style.opacity = t > 3.6 && t < 62.5 ? 1 : 0; el.aura.querySelector('small').textContent = 'HUSS'; setHTML(el.auraV, '💪 ' + nH); el.aura.style.transform = `scale(${1 + .25 * Math.max(0, 1 - Math.min(...HUSS.map(h => t >= h ? (t - h) / .3 : 9)))})`;
  const sy = SAYS.find(([a, b]) => t >= a && t < b); const say = $('say');
  if (sy && sayAt) { const p = sayAt.clone().project(camera); const x = (p.x * .5 + .5) * 100, y = (-p.y * .5 + .5) * 100; setHTML($('sayN'), sy[2]); setHTML($('sayT'), sy[3]); say.style.opacity = 1; say.style.left = clamp(x, PORT ? 35 : 25, PORT ? 65 : 70) + '%'; say.style.top = clamp(y, 20, 68) + '%'; say.style.transform = `translate(-50%,-100%) scale(${.6 + .4 * easeOutBack(seg(t, sy[0], sy[0] + .25))})`; } else say.style.opacity = 0;
  const cap = timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.opacity = cap ? 1 : 0; el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /HUSS ·/.test(cap) ? '#ffd84a' : '#fff';
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .7) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .2) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .45, stA[0] + .7) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 3.5) { setHTML(el.title, 'ABDULLAH<br>HER YERDE<br>HUSSLUYOR 💪'); setHTML(el.small, ''); el.title.style.fontSize = '7.5cqw'; el.title.style.opacity = seg(t, .1, .4) * (1 - seg(t, 3.2, 3.5)); el.small.style.opacity = 0; }
  else if (t < 62.6) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'ÇOK HUSSLAYAN<br>ARKADAŞINA<br>GÖNDER 💪'); setHTML(el.small, 'huss: 24 · dinlenme: 0 · osuruk: 1'); el.title.style.fontSize = '7.5cqw'; el.title.style.top = '42%'; el.small.style.top = '78%'; el.title.style.opacity = seg(t, 62.7, 63.1); el.small.style.opacity = seg(t, 63.2, 63.6); }
  if (t > 62.5) { fl = Math.max(fl, .62 * seg(t, 62.5, 62.9)); fcol = '#000'; }
  if (t < .3) { fl = 1 - t / .3; fcol = '#000'; }
  for (const s of SC0) if (s > 1 && t > s - .12 && t < s + .12) { fl = Math.max(fl, 1 - Math.abs(t - s) / .12); fcol = '#000'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
