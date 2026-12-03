// --- ABDULLAH'IN 3 GİZLİ HAMLESİ: 7 SENARYO ---
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const eo = x => easeOut(clamp(x));
const HIDE = []; const hid = m => { m.visible = false; HIDE.push(m); return m; };
const fC = []; for (let i = 0; i < 60; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshLambertMaterial({ color: i % 3 ? '#9ccf5a' : '#7fb848', transparent: true, opacity: .65, depthWrite: false, emissive: '#2a4a10' })); scene.add(m); fC.push(hid(m)); }
const stars = []; for (let i = 0; i < 4; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false })); scene.add(s); stars.push(hid(s)); }
const q = new THREE.Quaternion(), eu = new THREE.Euler();
function poseQ(c, center, ex, ey, ez = 0, h = .9) { eu.set(ex, ey, ez, 'YXZ'); q.setFromEuler(eu); c.root.quaternion.copy(q); c.root.position.copy(center).sub(V3(0, h, 0).applyQuaternion(q)); }
function puffs(t, src, back, t0, life, n, base, bigF) { const e = t - t0; if (e < 0 || e > life) return; for (let j = 0; j < n; j++) { const m = fC[(base + j) % fC.length]; m.visible = true; const k = 1 - Math.pow(1 - clamp(e / .9), 3), sp = .5 + hash(j + base) * 1.2; m.position.set(src.x + back.x * k * sp * bigF + (hash(j * 3 + base) - .5) * k * bigF, src.y + back.y * k * sp * bigF + (hash(j * 5) - .3) * k * bigF * .8 + e * .2, src.z + back.z * k * sp * bigF + (hash(j * 7 + base) - .5) * k * bigF); m.scale.setScalar((.12 + k * (.3 + hash(j) * .22)) * bigF); m.material.opacity = .65 * (1 - clamp((e - life * .5) / (life * .5))); } }
function fartOf(c, t, t0, life = 1.8, n = 14, base = 0, bigF = 1.2) { c.root.updateMatrixWorld(true); const src = c.root.localToWorld(V3(0, .6, -.3)); const back = c.root.localToWorld(V3(0, .6, -1.3)).sub(src); puffs(t, src, back, t0, life, n, base, bigF); }
function starRing(t, c, y, r = .35) { stars.forEach((s, i) => { const a = t * 5 + i * 1.57; s.visible = true; s.position.set(c.x + Math.cos(a) * r, y, c.z + Math.sin(a) * r); s.scale.setScalar(.22); }); }
const lights = (bg, fog, h, d, dp, dt) => { scene.background = new THREE.Color(bg); scene.fog = fog; hemi.intensity = h; dir.intensity = d; dir.position.copy(dp); dir.target.position.copy(dt); if (!dir.target.parent) scene.add(dir.target); };
const grpH = () => { const g = new THREE.Group(); scene.add(g); return hid(g); };
const BAS = m => new THREE.MeshBasicMaterial({ color: m });
const textPlane = (w, h, pw, ph, draw) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: pixTex(pw, ph, draw, true), side: THREE.DoubleSide, transparent: true }));
// kaka
const poopM = new THREE.MeshLambertMaterial({ color: '#7a4520' }), poopD = new THREE.MeshLambertMaterial({ color: '#5e3216' });
const poop = grpH(); [[.24, .13, 0], [.18, .12, .11], [.12, .11, .21]].forEach(([r, h, y], i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.08, h, 14), i % 2 ? poopD : poopM); m.position.y = y + h / 2; poop.add(m); }); { const m = new THREE.Mesh(new THREE.ConeGeometry(.08, .12, 12), poopM); m.position.y = .38; poop.add(m); }
// imza kağıdı + bayrak + tabela
const imza = textPlane(.42, .22, 128, 64, g => { g.fillStyle = '#fffbe8'; g.fillRect(0, 0, 128, 64); g.strokeStyle = '#888'; g.strokeRect(1, 1, 126, 62); g.fillStyle = '#1a3fbf'; g.font = 'italic 700 22px "DejaVu Serif",serif'; g.textAlign = 'center'; g.fillText('Abdullah', 64, 34); g.fillStyle = '#777'; g.font = '700 10px "DejaVu Sans",sans-serif'; g.fillText('İMZA', 64, 54); });
const imzaP = block(poop, C('#ddd'), .015, .35, .015, .06, .5, 0); poop.add(imza); imza.position.set(.06, .72, 0);
const flagT = textPlane(.75, .4, 160, 84, g => { g.fillStyle = '#d32f2f'; g.fillRect(0, 0, 160, 84); g.fillStyle = '#fff'; g.font = '900 26px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.fillText('ABDULLAH', 80, 52); });
const flagG = new THREE.Group(); poop.add(flagG); block(flagG, C('#eee'), .025, .9, .025, 0, .78, 0); flagG.add(flagT); flagT.position.set(.39, 1.02, 0);
const bigSign = grpH(); { const p = textPlane(4.2, 1.6, 420, 160, g => { g.fillStyle = '#ffd23a'; g.fillRect(0, 0, 420, 160); g.strokeStyle = '#d32f2f'; g.lineWidth = 10; g.strokeRect(5, 5, 410, 150); g.fillStyle = '#d32f2f'; g.font = '900 64px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.fillText('ABDULLAH', 210, 72); g.font = '900 44px Impact,"DejaVu Sans",sans-serif'; g.fillText('YAPTI', 210, 130); }); p.position.y = 3.6; bigSign.add(p); block(bigSign, C('#555'), .12, 3, .12, 0, 1.5, 0);
  const ar = new THREE.Mesh(new THREE.ConeGeometry(.5, .9, 4), BAS('#ff2a2a')); ar.rotation.x = Math.PI; ar.position.y = 2.3; ar.name = 'ar'; bigSign.add(ar); }
// öğretmen sandalyesi, ince ağaç
const tChair = grpH(); block(tChair, L(planks([120, 82, 50])), .6, .08, .6, 0, .5, 0); block(tChair, L(planks([120, 82, 50])), .6, .7, .08, 0, .85, -.28); [[-.25, -.25], [.25, -.25], [-.25, .25], [.25, .25]].forEach(([x, z]) => block(tChair, C('#5a3a20'), .06, .5, .06, x, .25, z));
const roomLamp2 = new THREE.PointLight('#ff7cc8', 0, 6, 1.5); roomLamp2.position.set(0, 1.4, -2.4); scene.add(roomLamp2);
const thinTree = grpH(); block(thinTree, L(planks([110, 80, 50])), .13, 3.2, .13, 0, 1.6, 0); block(thinTree, C('#2f7d32'), .9, .7, .9, 0, 3.4, 0);
// plaj
const BX = 2000, gB = new THREE.Group(); gB.position.x = BX; scene.add(gB); hid(gB);
block(gB, C('#f1d9a0'), 120, .2, 44, 0, -.1, 14); block(gB, new THREE.MeshLambertMaterial({ color: '#2aa7d6', transparent: true, opacity: .88 }), 400, .2, 200, 0, .1, -106);
{ const sun = new THREE.Mesh(SPH, BAS('#fff27a')); sun.scale.setScalar(9); sun.position.set(30, 45, -170); gB.add(sun); }
const umb = new THREE.Group(); umb.position.set(4, 0, 7); gB.add(umb); block(umb, C('#eee'), .1, 2.4, .1, 0, 1.2, 0); { const m = new THREE.Mesh(new THREE.ConeGeometry(1.6, .7, 8), C('#ff4f6a')); m.position.y = 2.5; umb.add(m); }
block(gB, C('#3bb4ff'), 1.0, .03, 2.0, 5.4, .02, 8); block(gB, C('#ffd23a'), 1.0, .03, 2.0, -5, .02, 9);
const castle = new THREE.Group(); castle.position.set(-2, 0, 3); gB.add(castle); [[0, 0, 1.2, .6], [-.5, -.4, .35, 1.0], [.5, -.4, .35, 1.0], [-.5, .4, .35, 1.0], [.5, .4, .35, 1.0]].forEach(([x, z, w, h]) => block(castle, C('#d9b878'), w, h, w, x, h / 2, z));
// zaman çizelgesi
const SCN = [
  { s0: 9.8, tS: 11.52, tP: 13.5, tF: 14.74, tB: 16.66, R: [19.08, 20.6], end: 23.52, name: '1 · SINIF 🏫' },
  { s0: 23.52, tS: 25.54, tP: 27.35, tF: 28.56, tB: 30.58, R: [33.0, 34.92], end: 37.54, name: '2 · MASAJ SALONU 🎈' },
  { s0: 37.54, tS: 39.26, tP: 40.68, tF: 41.88, tB: 43.9, R: [46.32, 48.14], end: 52.28, name: '3 · SOKAK 🌧️' },
  { s0: 52.28, tS: 54.0, tP: 55.72, tF: 56.92, tB: 58.94, R: [61.36, 63.08, 65.7], end: 68.02, name: '4 · ÇAYIR 🌳' },
  { s0: 68.02, tS: 70.24, tP: 72.26, tF: 73.46, tB: 75.38, R: [77.7, 79.52, 80.84], end: 82.66, name: '5 · MAHALLE ŞENLİĞİ 🤸' },
  { s0: 82.66, ap: 84.3, tS: 85.3, tP: 87.6, tF: 88.1, tB: 90.02, R: [92.34, 93.66], end: 96.28, name: '6 · JENNY MOD ODASI 🎮💗' },
  { s0: 96.28, tS: 97.9, tP: 100.12, tF: 101.32, tB: 103.24, R: [105.56, 108.08], end: 111.1, name: '7 · PLAJ 🏖️' }];
const CAPS2 = [[0.3, 2.77, "ABDULLAH'IN ÜÇ GİZLİ HAMLESİ: SIÇTI. 💩"], [3.02, 4.69, "OSSSSURDU. 💨"], [4.94, 5.91, "BIRAKTI."], [6.16, 7.63, "AMA PEK GİZLİ DEĞİL."], [7.88, 9.25, "YEDİ SENARYO"], [11.52, 13.89, "ABDULLAH HOCA'NIN SANDALYESİNE SIÇTI. 💩"], [14.64, 16.01, "OSSSSURDU. 💨"], [16.66, 18.03, "GİZLİCE BIRAKTI. 🤫"], [19.08, 20.15, "HOCA OTURDU."], [20.6, 22.87, "AMA ÜSTÜNDE ABDULLAH'IN İMZASI VARDI."], [25.54, 27.71, "ABDULLAH MASAJ MASASINA SIÇTI. 💩"], [28.46, 29.93, "OSSSSURDU. 💨"], [30.58, 31.95, "GİZLİCE BIRAKTI. 🤫"], [33.0, 34.57, "USTA HEMEN FARK ETTİ."], [34.92, 36.89, "ÇÜNKÜ KAKA ABDULLAH'TAN BÜYÜKTÜ."], [39.26, 41.03, "ABDULLAH KALDIRIMA SIÇTI. 💩"], [41.78, 43.25, "OSSSSURDU. 💨"], [43.9, 45.27, "GİZLİCE BIRAKTI. 🤫"], [46.32, 47.69, "OSMANTUŞ BASTI."], [48.14, 50.2, "ÜSTÜNDE DEV BİR TABELA VARDI."], [50.26, 51.63, "ABDULLAH YAPTI."], [54.0, 56.07, "ABDULLAH CREEPER'IN ÖNÜNE SIÇTI. 💩"], [56.82, 58.29, "OSSSSURDU. 💨"], [58.94, 60.31, "GİZLİCE BIRAKTI. 🤫"], [61.36, 62.63, "CREEPER BAYILDI."], [63.08, 65.35, "ABDULLAH AĞACIN ARKASINA SAKLANDI."], [65.7, 67.37, "AMA AĞAÇ ÇOK İNCEYDİ."], [70.24, 72.61, "ABDULLAH TRAMBOLİNİN ORTASINA SIÇTI. 💩"], [73.36, 74.73, "OSSSSURDU. 💨"], [75.38, 76.65, "GİZLİCE BIRAKTI. 🤫"], [77.7, 79.17, "OSMANTUŞ ZIPLADI."], [79.52, 80.59, "KAKA UÇTU."], [80.84, 82.01, "KAFASINA KONDU."], [85.3, 87.95, "ABDULLAH, VEFA'NIN JENNY MOD OYNADIĞI KOLTUĞA SIÇTI. 💩"], [88.0, 89.37, "OSSSSURDU. 💨"], [90.02, 91.29, "GİZLİCE BIRAKTI. 🤫"], [92.34, 93.71, "AMA EKRANDA YAZIYORDU."], [93.66, 95.63, "BEN YAPMADIM. ABDULLAH."], [97.9, 100.47, "ABDULLAH KUMDAN KALENİN TEPESİNE SIÇTI. 💩"], [101.22, 102.59, "OSSSSURDU. 💨"], [103.24, 104.51, "GİZLİCE BIRAKTI. 🤫"], [105.56, 107.73, "YUSUF NE GÜZEL KALE DEDİ."], [108.08, 110.25, "KALENİN BAYRAĞINDA ABDULLAH YAZIYORDU."], [111.3, 113.77, "ABDULLAH KİMSE FARK ETMEDİ DEDİ."], [114.12, 115.49, "HERKES FARK ETTİ."], [116.04, 117.71, "SEN DE ARKADAŞINA GÖNDER."]];
const SAYS = [[20.0, 20.6, 'HOCA', 'İĞĞĞ! 😱'], [33.4, 34.8, 'USTA', 'BU NE?! 😳'], [105.6, 107.6, 'YUSUF', 'NE GÜZEL KALE! 😍'], [111.3, 113.7, 'ABDULLAH', 'Kimse fark etmedi. 😎'], [93.8, 95.6, 'VEFA', 'ABDULLAAAH! 😡']];
const STAMPS2 = [[1.9, '1 · SIÇTI 💩', '#c47a3a'], [3.2, '2 · OSSSSURDU 💨', '#9ccf5a'], [5.0, '3 · BIRAKTI 🤫', '#c8c8ff'], [6.2, 'PEK GİZLİ DEĞİL 👀', '#ff4f4f'], [114.2, 'HERKES FARK ETTİ 👀', '#ff4f4f']];
SCN.forEach((s, i) => { STAMPS2.push([s.tP, 'PLOP 💩', '#c47a3a'], [s.tF, 'OSSSSS 💨', '#9ccf5a']); STAMPS2.push([s.R[s.R.length - 1] + 1.1, ['İMZALI ✍️', 'DEV KAKA 💩', 'TABELA VAR 📢', 'GÖRÜNÜYORSUN 👀', 'ŞAPKA OLDU 💩', 'İTİRAF ETTİ 🖥️', 'BAYRAK 🚩'][i], '#ffd84a']); });
STAMPS2.sort((a, b) => a[0] - b[0]);
function drawNote(s) { if (s.key === 'note') return; s.key = 'note'; const g = s.g; g.fillStyle = '#0b0b0b'; g.fillRect(0, 0, 256, 160); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 30px Impact,"DejaVu Sans",sans-serif'; g.fillText('BEN YAPMADIM.', 128, 62); g.fillStyle = '#ffd84a'; g.font = 'italic 700 22px "DejaVu Serif",serif'; g.fillText('- Abdullah', 150, 108); s.tex.needsUpdate = true; }
// ortak: yaklaş, çömel, ossssur, sinsice uzaklaş
function sneak(A, t, s, spot, yaw, from, to, sh = .0) {
  const hs = spot.y; const tE = s.tB + 2.2;
  if (t < s.tS) { const k = seg(t, s.ap ?? s.s0 + .6, s.tS - .15); const p = from.clone().lerp(V3(spot.x, sh, spot.z), k); A.root.position.copy(p); A.root.rotation.y = Math.atan2(spot.x - from.x, spot.z - from.z); if (k > 0 && k < 1) { A.walk(t, 9, .7); } A.face('sneaky'); A.armL.rotation.x = A.armR.rotation.x = -1.2; if (k >= 1) A.root.rotation.y = yaw; }
  else if (t < s.tB) { const kj = clamp((t - s.tS) / .35); A.root.rotation.y = yaw; A.root.position.set(spot.x, lerp(sh, hs, kj) + Math.sin(kj * Math.PI) * .4 - .3 * kj, spot.z); A.sit(); A.body.rotation.x = .25; A.armL.rotation.x = A.armR.rotation.x = -.9; A.face(t < s.tP ? 'angry' : t < s.tF ? 'relaxed' : 'happy'); if (t < s.tP) A.root.position.y += Math.sin(t * 40) * .01; }
  else if (t < tE) { const k = seg(t, s.tB, tE); const p0 = V3(spot.x, sh, spot.z); const p = p0.clone().lerp(to, k); A.root.position.copy(p); A.root.position.y += Math.abs(Math.sin(t * 7)) * .08 + (k < .12 ? (hs - sh) * (1 - k / .12) : 0); A.root.rotation.y = Math.atan2(to.x - spot.x, to.z - spot.z); A.walk(t, 7, .9); A.armL.rotation.x = A.armR.rotation.x = -1.7; A.armL.rotation.z = -.3; A.armR.rotation.z = .3; A.body.rotation.x = .2; A.face('sneaky'); }
  else { A.root.position.copy(to); A.face('sneaky'); A.root.rotation.y = Math.atan2(spot.x - to.x, spot.z - to.z); }
  fartOf(A, t, s.tF, 1.8, 14, 0, 1.15);
  if (t >= s.tP) { poop.visible = true; const k = eo(seg(t, s.tP, s.tP + .25)); poop.position.set(spot.x, hs, spot.z); poop.scale.setScalar(.25 + .75 * k); poop.rotation.set(0, yaw, 0); }
}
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
  HIDE.forEach(m => m.visible = false); roomLamp2.intensity = 0; creeper.visible = true; creeper.rotation.set(0, 0, 0); creeper.scale.set(1, 1, 1); creeper.position.set(1.5, 0, -1.2); cobble.visible = false; crLegs.forEach(l => l.rotation.x = 0);
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  imza.visible = imzaP.visible = false; flagG.visible = false; poop.scale.setScalar(1); bigSign.scale.setScalar(1);
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', sayAt = null, sayWho = null, filt = 'saturate(1.15) contrast(1.06)';
  const A = sen; A.root.visible = true; A.face('happy'); shades.visible = false;
  const si = SCN.findIndex(s => t >= s.s0 && t < s.end), S = SCN[si]; let aura = null;
  if (S) aura = ['HAMLE', t < S.tP ? '0/3' : t < S.tF ? '1/3 💩' : t < S.tB ? '2/3 💨' : t < S.R[0] ? '3/3 🤫' : 'GİZLİLİK ❌'];
  const classLights = () => { G[0].visible = true; drawProj('desk', t); lights('#e8e4da', null, 1.0, .8, V3(CX + 3, 10, 6), V3(CX, 0, 0)); wallHole.visible = false; };
  if (t < 9.8) {
    // ===== GİRİŞ: çayırda prova =====
    G[3].visible = true; creeper.visible = false; lights('#87c8ff', new THREE.Fog('#a8d8ff', 30, 110), 1.0, 1.1, V3(FX + 8, 14, 8), V3(FX, 0, 0));
    const s = { s0: -1, tS: 1.2, tP: 2.3, tF: 3.1, tB: 4.9 }; sneak(A, t, s, V3(FX - 1, 0, 1), 0, V3(FX - 3, 0, 1), V3(FX + 2.5, 0, 2.5));
    if (t > 6.16) { bigSign.visible = true; bigSign.position.set(FX - .2, 0, -.6); bigSign.scale.setScalar(Math.max(.01, easeOutBack(seg(t, 6.16, 6.6)))); bigSign.getObjectByName('ar').position.y = 2.3 + Math.sin(t * 8) * .12; A.face('shock'); }
    if (t < 4.9) { cam.set(FX - .4, 1.7, 5.2); look.set(FX - .9, .9, 1); fov = 52; } else { cam.set(FX + 1.2, 2.4, 8.5); look.set(FX + .3, 1.8, 0); fov = 58; }
    if (t > 7.88) { const k = eo(seg(t, 7.88, 9.6)); cam.set(FX + 1.2 - k * 1.5, 2.4 + k * 3, 8.5 + k * 5); }
  } else if (si === 0) {
    // ===== 1) SINIF: hocanın sandalyesi =====
    classLights(); tChair.visible = true; tChair.position.set(CX + 1.5, 0, -3.4);
    const mates = [extras[3], extras[0], extras[1]]; [[1.6, 1.8], [-1.6, -.6], [1.6, -.6]].forEach(([x, z], i) => { const c = mates[i]; c.root.visible = true; c.root.position.set(CX + x, .03, z); c.root.rotation.y = Math.PI; c.sit(); c.armL.rotation.x = c.armR.rotation.x = -1.2; c.face(t > S.R[0] + .5 ? 'happy' : 'sneaky'); if (t > S.R[0] + .5) c.root.position.y += Math.abs(Math.sin(t * 9 + i)) * .1; });
    sneak(A, t, S, V3(CX + 1.5, .55, -3.4), 0, V3(CX + 4, 0, -1), V3(CX + 4.6, 0, 2.2));
    imza.visible = imzaP.visible = t > S.tP;
    hoca.root.visible = true; hoca.face('talk');
    if (t < 18.0) { hoca.root.position.set(CX - 1.2, 0, 4.2); hoca.root.rotation.y = Math.PI; if (t > 17) { hoca.walk(t, 12, 1); hoca.root.position.z = lerp(4.2, 3, seg(t, 17, 18)); } }
    else if (t < S.R[0] + .2) { const k = seg(t, 18.0, S.R[0] + .2); hoca.root.position.set(lerp(CX - 1.2, CX + 1.5, k), 0, lerp(3, -3.0, k)); hoca.root.rotation.y = Math.atan2(2.7, -6.2); hoca.walk(t, 12, 1); hoca.face('happy'); }
    else if (t < 19.9) { hoca.root.position.set(CX + 1.5, .12, -3.35); hoca.root.rotation.y = 0; hoca.sit(); hoca.face('relaxed'); }
    else { const e = t - 19.9; hoca.root.position.set(CX + 1.5 + e * .4, Math.max(0, Math.sin(Math.min(1, e / .5) * Math.PI) * 1.2), -3.35 + Math.min(1.3, e * 2)); hoca.root.rotation.y = 0; hoca.face('shock'); hoca.armL.rotation.x = hoca.armR.rotation.x = -2.8; sayAt = hoca.headPos(); if (e < .3) shk = .06; }
    if (t > 19.9) poop.scale.y = .45;
    if (t < S.tS) { cam.set(CX + 4.2, 2.2, 1.6); look.set(CX + 1.6, .8, -3); fov = 56; }
    else if (t < S.tB) { cam.set(CX + 3.0, 1.5, -1.2); look.set(CX + 1.5, .9, -3.3); fov = 52; }
    else if (t < S.R[0]) { cam.set(CX - 2.6, 2.4, 3.6); look.set(CX + 1.5, .9, -1.2); fov = 60; }
    else if (t < S.R[1]) { cam.set(CX - 1.2, 2.0, 1.2); look.set(CX + 1.5, 1.1, -3.3); fov = 58; }
    else { cam.set(CX + 1.95, 1.05, -2.35); look.set(CX + 1.5, .9, -3.4); fov = 50; }
    if (t > S.R[1] && t < S.R[1] + .5) sayAt = null;
  } else if (si === 1) {
    // ===== 2) MASAJ MASASI =====
    gM.visible = true; lights('#ffd9e8', null, 1.05, .7, V3(MX + 3, 8, 5), V3(MX, 0, 0));
    sneak(A, t, S, V3(MX, .84, -.2), 0, V3(MX - 2.8, 0, 2.2), V3(MX - 3.2, 0, 2.8));
    if (t > S.R[1]) { const k = eo(seg(t, S.R[1], S.R[1] + 1.2)); poop.scale.setScalar(1 + k * 7.5); }
    usta.root.visible = t > 32.0;
    if (t < S.R[0]) { usta.root.position.set(MX + lerp(3.6, 1.2, seg(t, 32.0, 33.0)), 0, -1.6); usta.root.rotation.y = -Math.PI / 2; usta.walk(t, 12, 1); usta.face('happy'); }
    else if (t < S.R[1] + .4) { usta.root.position.set(MX + 1.2, 0, -1.4); faceTo(usta, MX, -.2); usta.face('shock'); usta.armL.rotation.x = usta.armR.rotation.x = -2.6; sayAt = usta.headPos(); }
    else { const k = seg(t, S.R[1] + .4, S.R[1] + 2); usta.root.position.set(MX + 1.2 + k * 2.4, 0, -1.4 + k * 3.5); usta.root.rotation.y = .6; usta.walk(t, 18, 1.3); usta.face('scared'); usta.armL.rotation.x = usta.armR.rotation.x = -2.8; }
    if (t < S.tS) { cam.set(MX - 2.5, 2.4, 3.6); look.set(MX - .5, 1.0, 0); fov = 56; }
    else if (t < S.tB) { cam.set(MX + 1.8, 1.9, 1.6); look.set(MX, 1.2, -.2); fov = 54; }
    else if (t < S.R[0]) { cam.set(MX + 2.4, 2.4, 3.4); look.set(MX - 1, 1.0, .6); fov = 60; }
    else if (t < S.R[1]) { cam.set(MX - 1.6, 1.9, 1.8); look.set(MX + .6, 1.3, -.8); fov = 56; }
    else { cam.set(MX - 2.6, 2.6, 3.8); look.set(MX + .2, 2.2, -.4); fov = 66; if (t < S.R[1] + 1.2) shk = .04; }
  } else if (si === 2) {
    // ===== 3) SOKAK =====
    G[2].visible = true; lights('#6f7d8c', new THREE.Fog('#7a8898', 14, 70), .8, .5, V3(RX + 5, 10, 5), V3(RX, 0, -3));
    const rp = rainGeo.attributes.position.array; for (let i = 0; i < RN; i++) { const x = -4 + hash(i) * 11, z = -40 + hash(i + 500) * 50, y = (((hash(i + 900) * 8 - t * 12) % 8) + 8) % 8; rp[i * 6] = x; rp[i * 6 + 1] = y; rp[i * 6 + 2] = z; rp[i * 6 + 3] = x + .02; rp[i * 6 + 4] = y + .35; rp[i * 6 + 5] = z; } rainGeo.attributes.position.needsUpdate = true;
    sneak(A, t, S, V3(RX - 1, .15, -6), Math.PI, V3(RX - 1, .15, -1.5), V3(RX - 1.2, .15, -12), .15);
    osman.root.visible = t > 45.2;
    if (t < 46.8) { osman.root.position.set(RX - 1, .15, lerp(-1, -5.8, seg(t, 45.2, 46.8))); osman.root.rotation.y = Math.PI; osman.walk(t, 12, 1); osman.face('happy'); }
    else { const k = eo(seg(t, 46.8, 47.3)); poseQ(osman, V3(RX - 1, .15 + lerp(1.0, .35, k), -5.9 - k * .6), -k * Math.PI / 2, Math.PI, 0, 1.0); osman.face('shock'); osman.armL.rotation.x = osman.armR.rotation.x = -2.6; osman.legL.rotation.x = -1.0 * k; if (t > 47.4) starRing(t, osman.headPos(), osman.headPos().y + .2, .3); }
    if (t > 46.8) poop.scale.y = .35;
    if (t > S.R[1]) { bigSign.visible = true; bigSign.position.set(RX + .1, .15, -7.0); bigSign.rotation.y = .55; bigSign.scale.setScalar(Math.max(.01, easeOutBack(seg(t, S.R[1], S.R[1] + .45)))); bigSign.getObjectByName('ar').position.y = 2.3 + Math.sin(t * 8) * .12; }
    if (t < S.tS) { cam.set(RX + 1.2, 1.9, -9.5); look.set(RX - 1, 1.0, -4); fov = 56; }
    else if (t < S.tB) { cam.set(RX + .4, 1.5, -8.2); look.set(RX - 1, .8, -6); fov = 54; }
    else if (t < S.R[0]) { cam.set(RX + 1.5, 2.2, -2); look.set(RX - 1, .9, -8.5); fov = 60; }
    else if (t < S.R[1]) { cam.set(RX + 1.4, 1.6, -9.0); look.set(RX - 1, .8, -5.6); fov = 58; }
    else { cam.set(RX + 3.2, 2.6, -.2); look.set(RX - .4, 2.6, -6.8); fov = 62; }
  } else if (si === 3) {
    // ===== 4) ÇAYIR: CREEPER =====
    G[3].visible = true; lights('#87c8ff', new THREE.Fog('#a8d8ff', 30, 110), 1.0, 1.1, V3(FX + 8, 14, 8), V3(FX, 0, 0));
    thinTree.visible = true; thinTree.position.set(FX - 3.4, 0, -2.6);
    sneak(A, t, S, V3(FX + 1.5, 0, .1), 0, V3(FX - 1.5, 0, 3), V3(FX - 3.4, 0, -3.05));
    creeper.position.set(1.5, 0, -1.2);
    if (t > S.tF + .3 && t < S.R[0]) creeper.scale.set(1, 1 + Math.sin(t * 40) * .05, 1);
    if (t > S.R[0]) { const k = eo(seg(t, S.R[0], S.R[0] + .4)); creeper.rotation.order = 'YXZ'; creeper.rotation.x = -k * Math.PI / 2; if (t > S.R[0] + .4) starRing(t, V3(FX + 1.5, 0, -2.6), .45, .35); }
    if (t > S.tB + 2.2) { A.root.rotation.y = 0; A.face('sneaky'); A.armL.rotation.x = A.armR.rotation.x = -.5; A.root.position.x = FX - 3.4 + Math.sin(t * 1.5) * .05; }
    if (t < S.tS) { cam.set(FX + .5, 2.0, 5.5); look.set(FX + .5, .9, -.5); fov = 56; }
    else if (t < S.tB) { cam.set(FX + 3.6, 1.4, 1.4); look.set(FX + 1.4, .8, -.4); fov = 54; }
    else if (t < S.R[0]) { cam.set(FX + 1, 2.2, 6); look.set(FX - 1.2, 1.0, -1); fov = 62; }
    else if (t < S.R[1]) { cam.set(FX + 3.2, 1.2, .8); look.set(FX + 1.5, .4, -2); fov = 56; }
    else if (t < S.R[2]) { cam.set(FX - 3.2, 1.7, 3.2); look.set(FX - 3.4, 1.3, -2.6); fov = 52; }
    else { const k = eo(seg(t, S.R[2], S.R[2] + 1.0)); cam.set(FX - 3.2 + k * 3.2, 1.7, 3.2 - k * 2.2); look.set(FX - 3.4, 1.2, -2.9); fov = 52; }
  } else if (si === 4) {
    // ===== 5) TRAMBOLİN =====
    G2.visible = true; tramp.visible = true; lights('#87c8ff', new THREE.Fog('#a8d8ff', 80, 320), 1.0, 1.0, V3(OX + TX + 20, 60, 30), V3(OX + TX, 0, TZ));
    sneak(A, t, S, V3(OX + TX, .88, TZ), 0, V3(OX + TX - 4.8, 0, TZ + 2.5), V3(OX + TX + 5.2, 0, TZ + 3.5));
    osman.root.visible = t > 76.4; const ob = .88 + Math.abs(Math.sin((t - 77.7) * 3.4)) * 1.7;
    if (t < S.R[0]) { osman.root.position.set(OX + TX - lerp(5, 1.2, seg(t, 76.4, 77.6)), t > 77.5 ? .88 : 0, TZ - 1.2); osman.root.rotation.y = Math.PI / 2; osman.walk(t, 12, 1); osman.face('happy'); }
    else { osman.root.position.set(OX + TX - 1.2, ob, TZ - 1.2); faceTo(osman, OX + TX - 1.2, TZ + 6); osman.face(t > S.R[2] ? 'shock' : 'happy'); osman.armL.rotation.x = osman.armR.rotation.x = -2.6; }
    if (t > S.R[1]) { const e = t - S.R[1], k = clamp(e / (S.R[2] - S.R[1])); const h = osman.headPos(); const p0 = V3(OX + TX, .88, TZ), p1 = V3(h.x, h.y + .3, h.z); poop.position.copy(p0.lerp(p1, k)).add(V3(0, Math.sin(k * Math.PI) * 5, 0)); poop.rotation.set(e * 8 * (1 - k), e * 5, 0); if (k >= 1) { poop.position.set(h.x, h.y + .3, h.z); poop.rotation.set(0, 0, 0); } }
    [yusuf, vefa].forEach((c, i) => { c.root.visible = true; c.root.position.set(OX + TX - 4.2 + i * 8.6, 0, TZ + 3.8); faceTo(c, OX + TX, TZ); c.face(t > S.R[2] ? 'happy' : 'talk'); if (t > S.R[2]) { c.armL.rotation.x = c.armR.rotation.x = -2.6 + Math.sin(t * 9 + i) * .3; } });
    if (t < S.tS) { cam.set(OX + TX - 2, 3.0, TZ + 9.5); look.set(OX + TX - 1, 1.2, TZ); fov = 56; }
    else if (t < S.tB) { cam.set(OX + TX + 2.6, 2.4, TZ + 3.2); look.set(OX + TX, 1.3, TZ); fov = 54; }
    else if (t < S.R[1]) { cam.set(OX + TX + 1, 3.4, TZ + 10); look.set(OX + TX, 1.9, TZ); fov = 58; }
    else if (t < S.R[2]) { cam.set(OX + TX + 1, 3.6, TZ + 11); look.set(OX + TX - .5, 3.5, TZ - .5); fov = 62; }
    else { const h = osman.headPos(); cam.set(h.x + 1.2, h.y + .2, h.z + 3.2); look.set(h.x, h.y + .1, h.z); fov = 52; }
  } else if (si === 5) {
    // ===== 6) OYUN ODASI =====
    room.visible = true; lights('#0b1030', null, .55, .3, V3(-6, 8, 2), V3(0, 0, 0));
    sneak(A, t, S, V3(0, .5, -1.7), 0, V3(2.4, 0, 1), V3(2.8, 0, 2.6));
    if (t > S.R[0] - .5) drawNote(roomMon); else drawScreen(roomMon, 'jenny', 0, t); roomLamp2.intensity = t < S.R[0] - .5 ? 1.4 : 0;
    if (t < 84.4) { vefa.root.visible = true; if (t < 83.6) { vefa.root.position.set(0, .04, -1.7); vefa.root.rotation.y = Math.PI; vefa.sit(); vefa.type(t); vefa.face('happy'); } else { const k = seg(t, 83.6, 84.4); vefa.root.position.set(lerp(0, -3, k), 0, lerp(-1.4, 3, k)); faceTo(vefa, -3, 3); vefa.walk(t, 12, 1); vefa.face('happy'); } }
    vefa.root.visible = vefa.root.visible || t > 93.0; if (t > 93.0) { vefa.root.position.set(lerp(3.4, 1.4, seg(t, 93.0, 93.7)), 0, lerp(2.6, -.3, seg(t, 93.0, 93.7))); faceTo(vefa, 0, -1.7); if (t < 93.7) vefa.walk(t, 12, 1); vefa.face(t > 93.8 ? 'angry' : 'happy'); if (t > 93.8) { vefa.armR.rotation.x = -1.6; sayAt = vefa.headPos(); } }
    if (t < 84.3) { cam.set(1.1, 1.7, .9); look.set(0, 1.1, -2.6); fov = 52; }
    else if (t < S.tS) { cam.set(2.2, 2.0, 2.6); look.set(.2, .9, -1.6); fov = 56; }
    else if (t < S.tB) { cam.set(1.4, 1.5, -.2); look.set(0, .9, -1.8); fov = 54; }
    else if (t < S.R[0]) { cam.set(-1.6, 2.2, 2.6); look.set(1.2, .8, -.6); fov = 60; }
    else if (t < S.R[1]) { cam.set(.3, 1.35, -1.9); look.set(0, 1.4, -3.1); fov = 46; }
    else { cam.set(-1.8, 2.0, 2.2); look.set(.6, 1.0, -1.6); fov = 58; }
  } else if (si === 6 || t >= 111.1) {
    // ===== 7) PLAJ + KAPANIŞ =====
    gB.visible = true; lights('#8fd3ff', new THREE.Fog('#bfe8ff', 60, 260), 1.05, 1.1, V3(BX + 20, 30, 10), V3(BX, 0, 0));
    const spot = V3(BX - 2, .6, 3);
    if (si === 6) {
      sneak(A, t, S, spot, 0, V3(BX + 1.2, 0, 6.5), V3(BX + 4.4, 0, 9.5));
      flagG.visible = t > S.tP; flagT.rotation.y = Math.sin(t * 4) * .3;
      yusuf.root.visible = t > 104.6; if (yusuf.root.visible) { const k = seg(t, 104.6, 105.5); yusuf.root.position.set(BX - 2 + lerp(-3, 0, k), 0, lerp(7, 5.2, k)); faceTo(yusuf, BX - 2, 3); if (k < 1) yusuf.walk(t, 12, 1); yusuf.face(t > S.R[1] + .6 ? 'scared' : 'happy'); if (t > S.R[0] && t < S.R[1]) { yusuf.armR.rotation.x = -1.8; sayAt = yusuf.headPos(); } }
      if (t < S.tS) { cam.set(BX + 1.5, 2.2, 10.5); look.set(BX - 1, .9, 4); fov = 56; }
      else if (t < S.tB) { cam.set(BX + 1.0, 1.6, 6.2); look.set(BX - 2, 1.1, 3); fov = 54; }
      else if (t < S.R[0]) { cam.set(BX + 3, 2.6, 13); look.set(BX + 1, .9, 6); fov = 60; }
      else if (t < S.R[1]) { cam.set(BX + 1.4, 1.8, 8.8); look.set(BX - 2, 1.0, 4); fov = 56; }
      else { cam.set(BX - 1.2, 1.75, 4.6); look.set(BX - 1.8, 1.55, 3); fov = 50; }
    } else {
      // kapanış: herkes fark etti
      poop.visible = true; poop.position.copy(spot); flagG.visible = true; flagT.rotation.y = Math.sin(t * 4) * .3;
      A.root.position.set(BX + 1.5, 0, 9); A.root.rotation.y = 0; shades.visible = true; A.face(t > 114.4 ? 'shock' : 'happy'); A.armR.rotation.x = t > 114.4 ? -2.7 : -2.4; A.armR.rotation.z = .3; if (t > 114.4) A.armL.rotation.x = -2.7;
      const crowd = [hoca, usta, osman, vefa, yusuf, doc, extras[0], extras[1]];
      if (t > 113.8) crowd.forEach((c, i) => { c.root.visible = true; const a = -1.1 + i / (crowd.length - 1) * 2.2; c.root.position.set(BX + 1.5 + Math.sin(a) * 3.2, 0, 9 - Math.cos(a) * 3.2); faceTo(c, BX + 1.5, 9); c.face(i % 2 ? 'angry' : 'shock'); c.armR.rotation.x = -1.6; });
      if (t > 113.8) { poop.visible = true; const h = osman.headPos(); }
      if (t < 113.9) { const h = A.headPos(); cam.set(h.x + .5, h.y - .1, h.z + 2.8); look.set(h.x, h.y - .3, h.z); fov = 52; if (t > 111.3) sayAt = h; }
      else { const k = eo(seg(t, 113.9, 115)); cam.set(BX + 1.5 + k * 1, 2 + k * 2.8, 12 + k * 4.5); look.set(BX + 1.5, 1.2, 7.5); fov = 60; if (t > 114.2 && t < 114.5) shk = .05; }
      aura = null;
    }
  }
  if (sayAt) sayAt = sayAt.clone().add(V3(0, .45, 0));
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .05; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0;
  el.aura.style.opacity = aura ? 1 : 0; if (aura) { el.aura.querySelector('small').textContent = aura[0]; setHTML(el.auraV, aura[1]); el.aura.style.transform = ''; }
  const sy = SAYS.find(([a, b]) => t >= a && t < b); const say = $('say');
  if (sy && sayAt) { const p = sayAt.clone().project(camera); const x = (p.x * .5 + .5) * 100, y = (-p.y * .5 + .5) * 100; setHTML($('sayN'), sy[2]); setHTML($('sayT'), sy[3]); say.style.opacity = 1; say.style.left = clamp(x, PORT ? 35 : 25, PORT ? 65 : 70) + '%'; say.style.top = clamp(y, 20, 68) + '%'; say.style.transform = `translate(-50%,-100%) scale(${.6 + .4 * easeOutBack(seg(t, sy[0], sy[0] + .25))})`; } else say.style.opacity = 0;
  const cap = timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.opacity = cap ? 1 : 0; el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /SIÇTI/.test(cap) ? '#e0a060' : '#fff';
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  const hd = SCN.find(s => t >= s.s0 + .15 && t < s.s0 + 1.5);
  if (t < 1.8) { setHTML(el.title, 'ABDULLAH\'IN<br>3 GİZLİ HAMLESİ 🤫'); setHTML(el.small, ''); el.title.style.fontSize = '7.5cqw'; el.title.style.opacity = seg(t, .1, .4) * (1 - seg(t, 1.5, 1.8)); el.small.style.opacity = 0; }
  else if (t > 7.8 && t < 9.7) { setHTML(el.title, t < 7.8 ? '(PEK GİZLİ DEĞİL)' : '7 SENARYO'); setHTML(el.small, t < 7.8 ? '' : '💩 → 💨 → 🤫'); el.title.style.fontSize = t < 7.8 ? '6.5cqw' : '9cqw'; el.title.style.top = '30%'; el.title.style.opacity = t < 7.8 ? seg(t, 6.6, 6.9) * (1 - seg(t, 7.5, 7.8)) : seg(t, 7.9, 8.2) * (1 - seg(t, 9.4, 9.7)); el.small.style.opacity = t < 7.8 ? 0 : seg(t, 8.2, 8.5) * (1 - seg(t, 9.4, 9.7)); el.small.style.top = '48%'; }
  else if (hd) { setHTML(el.title, hd.name); setHTML(el.small, ''); el.title.style.fontSize = hd.name.length > 18 ? '5.6cqw' : hd.name.length > 14 ? '6.8cqw' : '9cqw'; el.title.style.opacity = seg(t, hd.s0 + .15, hd.s0 + .35) * (1 - seg(t, hd.s0 + 1.25, hd.s0 + 1.5)); el.small.style.opacity = 0; el.title.style.transform = `translateY(-50%) scale(${.7 + .3 * easeOutBack(seg(t, hd.s0 + .15, hd.s0 + .45))})`; }
  else if (t < 115.9) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'SEN DE<br>ARKADAŞINA<br>GÖNDER 💨'); setHTML(el.small, 'sıçtı: 7 · ossssurdu: 7 · jenny mod: açık · gizlilik: 0'); el.title.style.fontSize = '7.5cqw'; el.title.style.top = '42%'; el.small.style.top = '78%'; el.title.style.opacity = seg(t, 116.0, 116.4); el.small.style.opacity = seg(t, 116.5, 116.9); }
  if (t > 115.8) { fl = Math.max(fl, .62 * seg(t, 115.8, 116.2)); fcol = '#000'; }
  if (t < .3) { fl = 1 - t / .3; fcol = '#000'; }
  for (const s of SCN) if (t > s.s0 - .15 && t < s.s0 + .15) { fl = Math.max(fl, 1 - Math.abs(t - s.s0) / .15); fcol = '#000'; }
  if (t > 110.95 && t < 111.25) { fl = Math.max(fl, 1 - Math.abs(t - 111.1) / .15); fcol = '#000'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
