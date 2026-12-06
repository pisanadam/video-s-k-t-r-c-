// --- ABDULLAH FEN ÖĞRETMENİ ---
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
const aTorso = sen.body.children[0];
// önlük + gözlük
block(aTorso, C('#f6f6f6'), .56, .8, .3, 0, -.03, 0); const coatT = block(aTorso, C('#f6f6f6'), .56, .4, .3, 0, -.55, 0); aTorso.children.forEach(m => { if (m.isMesh) HIDE.push(m); });
const gogG = new THREE.Group(); sen.head.add(gogG); hid(gogG); block(gogG, C('#222'), .54, .06, .5, 0, .3, 0); block(gogG, new THREE.MeshBasicMaterial({ color: '#7fd0ff', transparent: true, opacity: .75 }), .46, .15, .05, 0, .3, .27);
// laboratuvar masası
const labG = new THREE.Group(); labG.position.set(CX, 0, -3.0); scene.add(labG); hid(labG); block(labG, C('#2b2f36'), 3.8, .08, 1.0, 0, .88, 0); [-1.8, 1.8].forEach(x => block(labG, C('#555'), .1, .86, .9, x, .43, 0)); block(labG, C('#e8e8e8'), 3.6, .7, .05, 0, .5, .45);
const GLm = c => new THREE.MeshLambertMaterial({ color: c, transparent: true, opacity: .6 });
[[.55, '#58ff3a', .3], [.8, '#ff4fa8', .22], [1.0, '#7fd0ff', .26]].forEach(([x, c, h]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, h, 10), GLm(c)); m.position.set(x, .92 + h / 2, .15); labG.add(m); });
const micG = new THREE.Group(); micG.position.set(1.4, .92, -.1); labG.add(micG); block(micG, C('#333'), .3, .05, .25, 0, .02, 0); block(micG, C('#eee'), .08, .4, .08, -.08, .22, -.05); block(micG, C('#eee'), .08, .25, .08, 0, .38, .02).rotation.x = .5; block(micG, C('#333'), .06, .1, .06, 0, .52, -.05);
const potG2 = new THREE.Group(); potG2.position.set(-1.2, .92, 0); labG.add(potG2); block(potG2, C('#b5562b'), .28, .26, .28, 0, .13, 0); block(potG2, C('#3a2414'), .24, .03, .24, 0, .26, 0);
const plantG = new THREE.Group(); plantG.position.y = .27; potG2.add(plantG); const plantStem = block(plantG, C('#3f9a3a'), .06, 1, .06, 0, .5, 0); const plantLv = [];
for (let i = 0; i < 6; i++) { const l = block(plantG, C('#4fbf45'), .32, .03, .14, (i % 2 ? .18 : -.18), .3 + i * .14, 0); plantLv.push(l); }
const plantFl = new THREE.Group(); plantG.add(plantFl); block(plantFl, C('#ffd84a'), .6, .6, .06, 0, 0, 0); block(plantFl, C('#6b3f1f'), .3, .3, .08, 0, 0, .01);
const volcG = new THREE.Group(); volcG.position.set(0, .92, 0); labG.add(volcG); const volcC = new THREE.Mesh(new THREE.ConeGeometry(.34, .5, 10), C('#7a5230')); volcC.position.y = .25; volcG.add(volcC); block(volcG, C('#ff5a2a'), .12, .04, .12, 0, .5, 0);
// pompa
const pmpG = new THREE.Group(); scene.add(pmpG); hid(pmpG); block(pmpG, C('#222'), .35, .04, .12, 0, .02, 0); const pmpB = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .7, 10), C("#1f6fe0")); pmpB.position.y = .4; pmpG.add(pmpB);
const pmpH = new THREE.Group(); pmpG.add(pmpH); block(pmpH, C('#888'), .025, .5, .025, 0, -.2, 0); block(pmpH, C('#111'), .45, .06, .06, 0, .05, 0);
const pmpHose = new THREE.Mesh(BOX, C('#111')); scene.add(pmpHose); hid(pmpHose);
function beamTo(m, a, b) { m.visible = true; m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(.035, .035, a.distanceTo(b)); m.lookAt(b); }
// balon, top
const blnG = new THREE.Group(); scene.add(blnG); hid(blnG); const blnS = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshLambertMaterial({ color: '#ff3b5c', emissive: '#300' })); blnS.scale.y = 1.15; blnG.add(blnS); block(blnG, C('#ff3b5c'), .2, .2, .2, 0, -1.2, 0);
const pBall = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshLambertMaterial({ color: '#ffd84a' })); scene.add(pBall); hid(pBall);
// köpük
const foamMat = new THREE.MeshLambertMaterial({ color: '#f2fff0', emissive: '#1a2a18' }); const foamB = new THREE.Mesh(BOX, foamMat); scene.add(foamB); hid(foamB);
const foamBub = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), foamMat); scene.add(m); foamBub.push(hid(m)); }
const sweat = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(BOX, new THREE.MeshBasicMaterial({ color: '#7fd0ff' })); scene.add(m); sweat.push(hid(m)); }
// mikroskop görüntüsü
const MX2 = 5000; const muC = document.createElement('canvas'); muC.width = 512; muC.height = 512; const muG = muC.getContext('2d'); const muT = new THREE.CanvasTexture(muC); muT.colorSpace = THREE.SRGBColorSpace; let muKey = '';
const muP = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: muT })); muP.position.set(MX2, 10, 0); scene.add(muP); hid(muP);
function drawMicro(t) { const k = Math.floor(t * 15); if (k + '' === muKey) return; muKey = k + ''; const g = muG; g.fillStyle = '#000'; g.fillRect(0, 0, 512, 512); g.save(); g.beginPath(); g.arc(256, 256, 236, 0, 6.3); g.clip();
  g.fillStyle = '#cfeec0'; g.fillRect(0, 0, 512, 512); const bt = Math.abs(Math.sin(t * 7.3));
  for (let i = 0; i < 9; i++) { const x = 100 + (i % 3) * 156 + Math.sin(t * 3 + i) * 18, y = 110 + Math.floor(i / 3) * 150 - bt * 22 * (i % 2 ? 1 : -1), r = 46;
    g.fillStyle = i % 2 ? '#7fb848' : '#9ccf5a'; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); g.strokeStyle = '#4a7a20'; g.lineWidth = 4; g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 15, y - 10, 10, 0, 6.3); g.arc(x + 15, y - 10, 10, 0, 6.3); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(x - 13, y - 9, 5, 0, 6.3); g.arc(x + 17, y - 9, 5, 0, 6.3); g.fill();
    if (i === 4) { g.fillStyle = '#111'; g.fillRect(x - 30, y - 18, 60, 14); }
    g.strokeStyle = '#111'; g.lineWidth = 4; g.beginPath(); g.arc(x, y + 8, 16, .2, Math.PI - .2); g.stroke();
    g.strokeStyle = '#4a7a20'; g.lineWidth = 6; const a = Math.sin(t * 7.3 + i) * .9; g.beginPath(); g.moveTo(x - r, y); g.lineTo(x - r - 22, y - 22 - a * 20); g.moveTo(x + r, y); g.lineTo(x + r + 22, y - 22 + a * 20); g.stroke(); }
  g.restore(); g.strokeStyle = '#333'; g.lineWidth = 14; g.beginPath(); g.arc(256, 256, 238, 0, 6.3); g.stroke(); g.fillStyle = '#fff'; g.font = '900 28px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'right'; g.fillText('x1000', 470, 490); muT.needsUpdate = true; }
// slaytlar
let slideKey = '';
function slide(key, draw) { if (key === slideKey) return; slideKey = key; scrKey = 'x'; const g = scrG; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#103a2a'; g.fillRect(0, 0, 512, 288); g.strokeStyle = '#2f7f5f'; g.lineWidth = 6; g.strokeRect(6, 6, 500, 276); draw(g); scrT.needsUpdate = true; }
const T = (g, s, y, sz = 40, c = '#ffffff', f = 'Impact,"DejaVu Sans",sans-serif') => { g.fillStyle = c; g.font = `900 ${sz}px ${f}`; g.fillText(s, 256, y); };
const SL = [[0, 'FEN BİLİMLERİ', 'DENEY GÜNÜ', 'Öğr. Abdullah · Asistan: Yusuf (pompacı)'], [9.5, 'DENEY 1', 'BALON', 'hipotez: gaz balonu şişirir'], [20.7, 'DENEY 2', 'MİKROSKOP', 'gaz molekülleri gözlemlenecek'], [25.0, 'DENEY 3', 'BİTKİ', 'gaz = gübre?'], [32.7, 'DENEY 4', 'YANARDAĞ', 'karbonat + sirke + Abdullah'], [45.8, 'SONUÇ', 'BAŞARILI', 'not: sınıfı havalandırın']];
function drawSlides(t) { let s = SL[0]; SL.forEach(x => { if (t >= x[0]) s = x; }); slide(s[1] + s[2], g => { T(g, s[1], 60, 40, '#ffd84a'); T(g, s[2], 140, 64); T(g, s[3], 235, 20, '#9fe8c0', '"DejaVu Sans",sans-serif'); }); }
const CAPS2 = [[0.4, 2.22, "ABDULLAH FEN ÖĞRETMENİ OLDU."], [2.52, 3.64, "BUGÜN DENEY GÜNÜ."], [3.94, 6.16, "YARDIMCISI YUSUF... POMPACI."], [6.56, 9.18, "ELİNDE POMPA, HER ŞEYİ POMPALIYOR."], [9.58, 11.0, "BİRİNCİ DENEY: BALON."], [11.2, 12.92, "YUSUF ABDULLAH'I POMPALADI."], [13.52, 15.74, "ABDULLAH BALONU ARKASINA TUTTU..."], [15.84, 17.56, "VE OSSSSURDU. 💨"], [18.26, 20.18, "BALON ŞİŞTİ VE UÇUP GİTTİ."], [20.78, 22.4, "İKİNCİ DENEY: MİKROSKOP."], [22.6, 24.52, "GAZ MOLEKÜLLERİ DANS EDİYORDU."], [25.12, 26.44, "ÜÇÜNCÜ DENEY: BİTKİ."], [26.64, 27.86, "YUSUF POMPALADI,"], [27.86, 30.28, "ABDULLAH SAKSIYA OSSSSURDU. 💨"], [30.68, 32.2, "BİTKİ DEV GİBİ BÜYÜDÜ."], [32.8, 34.22, "SON DENEY: YANARDAĞ."], [34.42, 36.24, "YUSUF DURMADAN POMPALADI."], [36.34, 37.56, "FAZLA POMPALADI."], [37.86, 39.68, "ABDULLAH BALON GİBİ ŞİŞTİ..."], [39.78, 41.8, "VE OSSSSSSURDU! 💨"], [42.2, 43.82, "YANARDAĞ PATLADI!"], [44.22, 45.64, "SINIF KÖPÜĞE BATTI."], [45.94, 47.06, "DENEY BAŞARILI."], [47.46, 49.18, "POMPACI ARKADAŞINA GÖNDER."]];
const F1 = 16.1, F2 = 29.0, F3 = 40.05;
const STAMPS2 = [[5.2, 'POMPACI 💪', '#7fd0ff'], [7.75, 'PATLADI 💥', '#ffd84a'], [8.6, 'KAFA ŞİŞTİ 🎈', '#ff4fa8'], [11.6, 'GAZ VERİYOR ⛽', '#7fd0ff'], [F1, 'OSSSSS 💨', '#9ccf5a'], [18.6, 'UÇTU 🎈', '#ff4fa8'], [23.0, 'DANS EDİYOR 🕺', '#9ccf5a'], [F2, 'OSSSSS 💨', '#9ccf5a'], [30.9, 'DEV BİTKİ 🌻', '#ffd84a'], [36.4, 'FAZLA ⚠️', '#ff4f4f'], [F3, 'OSSSSSSSS 🚀', '#9ccf5a'], [42.25, 'PATLADI 🌋', '#ff9f1a'], [44.4, 'KÖPÜK 🫧', '#ffffff'], [46.0, 'BAŞARILI ✅', '#58ff3a']];
const EXP = [[9.58, '1/4 BALON'], [20.7, '2/4 MİKROSKOP'], [25.0, '3/4 BİTKİ'], [32.7, '4/4 YANARDAĞ']];
// Yusuf'un pompa çevrimi
function pumpingY(t, Y, target, rate, on) { const ph = on ? (Math.sin(t * rate * Math.PI * 2) * .5 + .5) : 1; pmpG.visible = true; pmpG.scale.setScalar(1.5); Y.root.updateMatrixWorld(true); const pp = Y.root.localToWorld(V3(.15, 0, .7)); pmpG.position.copy(pp); pmpG.rotation.y = Y.root.rotation.y; pmpH.position.y = .72 + ph * .3;
  Y.armL.rotation.x = Y.armR.rotation.x = -1.3 + ph * -.4; Y.body.rotation.x = .25 - ph * .2; if (target) beamTo(pmpHose, pmpG.localToWorld(V3(.06, .05, 0)), target); return ph; }
const flyPath = e => V3(CX + Math.sin(e * 4.3) * 3.4, 2.0 + Math.sin(e * 6.1) * .7, -.8 + Math.cos(e * 3.7) * 2.6);
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-4);
  if (CARD !== null) return renderCard(t);
  el.title.style.top = ''; el.small.style.top = ''; el.title.style.fontSize = ''; el.title.style.transform = '';
  all.forEach(c => { c.reset(); c.root.rotation.order = 'YXZ'; c.root.quaternion.identity(); c.root.scale.setScalar(c === osman ? 1.1 : c === usta ? 1.15 : c === hoca ? 1.13 : c === doc ? 1.05 : 1); c.head.rotation.set(0, 0, 0); c.head.scale.setScalar(1); c.root.visible = false; c.body.rotation.set(0, 0, 0); }); parts.forEach(m => m.visible = false);
  sen.body.children[0].scale.set(1, 1, 1); sen.armL.position.x = -.375; sen.armR.position.x = .375;
  big.visible = false; heli.forEach(m => m.visible = false); heliStr.visible = false; pool.visible = false;
  G.forEach(g => g.visible = false); room.visible = false; gM.visible = false; gO.visible = false; G2.visible = false; G2.position.set(OX, 0, 0); bus.visible = false;
  drops.forEach(m => m.visible = false); splats2.forEach(m => m.visible = false); geyser.forEach(m => m.visible = false); pipeSegs.forEach(([m, j]) => { m.visible = false; j.visible = false; }); tipCap.visible = false; flood.visible = false; vPipe.forEach(m => m.visible = false); tramp.visible = false; clouds.forEach(m => m.visible = false);
  amb.visible = false; heliG.visible = false; rope.visible = false; kit.visible = false; simit.visible = false; tube.visible = false; ambGlow.intensity = 0; pink.intensity = 0; glow.visible = false; auraP.forEach(m => m.visible = false);
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.15) contrast(1.06)', sayAt = null;
  const A = sen, Y = yusuf; shades.visible = false; gogG.visible = true; aTorso.children.forEach(m => { if (m.isMesh) m.visible = true; }); labG.visible = true;
  G[0].visible = true; wallHole.visible = false; lights('#e8e4da', null, 1.0, .8, V3(CX + 3, 10, 6), V3(CX, 0, 0)); drawSlides(t);
  // bitki büyümesi
  const gr = eo(seg(t, 30.5, 31.9)), ph = .25 + gr * 2.15; plantStem.scale.y = ph; plantStem.position.y = ph / 2; plantLv.forEach((l, i) => { l.position.y = (.1 + i * .16) * ph; l.scale.set((.32 + gr * .5), .03, .14 + gr * .2); }); plantFl.position.set(0, ph, .05); plantFl.scale.setScalar(.3 + gr * 1.1); plantFl.visible = t > 30.5;
  // öğrenciler
  const studs = extras, SP = [[-1.6, -.6], [1.6, -.6], [-1.6, 1.8], [1.6, 1.8]]; const foamHt = t > 44.2 ? eo(seg(t, 44.2, 45.4)) * 1.25 : 0;
  studs.forEach((c, i) => { const [x, z] = SP[i]; c.root.visible = true; c.root.position.set(CX + x, .03, z); c.root.rotation.y = Math.PI; c.sit(); c.armL.rotation.x = c.armR.rotation.x = -1.2;
    c.face(t > F1 && t < 18 || t > F2 && t < 30.5 || t > F3 ? 'shock' : t > 30.5 && t < 33 ? 'shock' : 'happy');
    if (t > 30.6 && t < 32.6 || t > 45.9) { c.armL.rotation.x = c.armR.rotation.x = -2.8; c.root.position.y += Math.abs(Math.sin(t * 8 + i)) * .08; }
    if (i === 1 && t > 7.8 && t < 9.5) { c.head.scale.setScalar(1 + eo(seg(t, 7.9, 9.2)) * .7); c.face('shock'); }
    if (i === 1 && t > 20.7 && t < 25.0) { c.root.position.set(CX + 1.4, 0, -2.25); c.root.rotation.y = Math.PI; c.legL.rotation.x = c.legR.rotation.x = 0; c.body.rotation.x = .55; c.face('shock'); c.armL.rotation.x = c.armR.rotation.x = -1.4; } });
  // Yusuf
  Y.root.visible = true; let yp = V3(CX + 2.6, 0, -3.4), yTarget = null, yRate = 0, yOn = false, yRy = 0;
  // Abdullah varsayılan
  A.root.visible = true; A.root.position.set(CX - .2, 0, -3.8); A.face('happy'); let inf = 1;
  // ---- SAHNELER ----
  if (t < 3.8) { A.armR.rotation.x = -1.4 + Math.sin(t * 3) * .2; A.armL.rotation.x = -.4; cam.set(CX + .2, 1.6, .9); look.set(CX - .1, 1.4, -3.6); fov = 56; yOn = false; }
  else if (t < 6.4) { Y.face(t < 5.2 ? 'sneaky' : 'happy'); yOn = t > 5.2; yRate = 2; const k = eo(seg(t, 3.9, 4.6)); cam.set(CX + 3.7, 1.45, lerp(-.6, -1.4, k)); look.set(CX + 2.6, 1.0, -3.2); fov = 54; }
  else if (t < 7.85) { yp = V3(CX + 2.6, 0, -2.2); yRy = Math.PI / 2 + .3; yOn = true; yRate = 3; Y.face('happy'); const s = .15 + seg(t, 6.6, 7.75) * .45; pBall.visible = t < 7.75; pBall.scale.setScalar(s); pBall.position.set(CX + 3.55, s, -1.8); yTarget = V3(CX + 3.55, s * .5, -1.8 - s);
    if (t > 7.75) burst(t, 7.75, V3(CX + 3.55, .6, -1.8), { n: 30, spd: 3, up: 2, col: '#ffd84a', size: .08, life: .8 }); cam.set(CX + 3.1, 1.3, .4); look.set(CX + 3.2, .6, -1.9); fov = 55; }
  else if (t < 9.5) { yp = V3(CX + 2.5, 0, -1.9); yRy = -Math.PI / 2 - .9; yOn = true; yRate = 3; Y.face('sneaky'); const st = studs[1]; yTarget = st.headPos().add(V3(.25, -.2, 0)); cam.set(CX + 1.1, 1.6, -2.7); look.set(CX + 1.9, 1.2, -1.0); fov = 58; }
  else if (t < 11.1) { A.face('talk'); A.armR.rotation.x = -2.2; cam.set(CX + .6, 1.9, -.4); look.set(CX - .1, 1.9, -4.9); fov = 58; }
  else if (t < 13.4) { A.root.position.set(CX - .6, 0, -1.7); A.root.rotation.y = -Math.PI / 2; yp = V3(CX + .9, 0, -2.4); yRy = -Math.PI / 2 - .6; yOn = t > 11.2; yRate = 3; A.face('shock'); inf = 1 + eo(seg(t, 11.3, 12.8)) * .3; A.root.updateMatrixWorld(true); yTarget = A.root.localToWorld(V3(0, 1.0, -.2)); Y.face('happy'); cam.set(CX + .2, 1.5, .9); look.set(CX, 1.1, -1.9); fov = 56; }
  else if (t < 18.2) { A.root.position.set(CX - .6, 0, -1.7); A.root.rotation.y = -Math.PI / 2; inf = 1.3 - eo(seg(t, F1, F1 + .8)) * .3; A.face(t < F1 ? 'sneaky' : t < F1 + 1.3 ? 'relaxed' : 'happy'); A.armL.rotation.x = A.armR.rotation.x = .5; A.body.rotation.x = .25;
    A.root.updateMatrixWorld(true); const bp = A.root.localToWorld(V3(0, .82, -.45)); const r = .12 + eo(seg(t, F1, F1 + .9)) * .45; blnG.visible = true; blnG.scale.setScalar(r); blnG.position.copy(A.root.localToWorld(V3(0, .82, -.45 - r))); blnG.rotation.order = 'YXZ'; blnG.rotation.set(-Math.PI / 2, A.root.rotation.y, 0);
    puffs(t, bp, V3(1, .2, 0), F1, 1.0, 6, 0, .4); cam.set(CX + .1, 1.25, .8); look.set(CX - .2, .9, -1.8); fov = 54; if (t > F1 && t < F1 + .3) shk = .03; }
  else if (t < 20.6) { A.root.position.set(CX - .6, 0, -1.7); A.face('happy'); A.armR.rotation.x = -2.6; const e = t - 18.2; blnG.visible = true; blnG.scale.setScalar(.57 * (1 - e / 3)); blnG.position.set(CX + .4 + Math.sin(e * 7) * 1.5 + e * .8, 1.0 + e * 1.1, -1.7 + Math.cos(e * 6) * 1.4 + e * 1.0); blnG.rotation.set(e * 9, e * 5, 0);
    for (let j = 0; j < 20; j++) { const tt = e - j * .05; if (tt < 0) continue; const m = fC[j]; m.visible = true; m.position.set(CX + .4 + Math.sin(tt * 7) * 1.5 + tt * .8, 1.0 + tt * 1.1 - .4, -1.7 + Math.cos(tt * 6) * 1.4 + tt * 1.0); m.scale.setScalar(.08 + j * .01); m.material.opacity = .45 * (1 - j / 20); }
    cam.set(CX + 3.4, 1.6, 3.6); look.set(CX + .6, 2.0, -1.4); fov = 58; }
  else if (t < 22.5) { A.face('talk'); A.root.position.set(CX + .4, 0, -3.8); cam.set(CX + 2.7, 1.5, -1.0); look.set(CX + 1.3, 1.1, -3.0); fov = 56; }
  else if (t < 24.9) { drawMicro(t); muP.visible = true; lights('#000000', null, 1.0, .8, V3(MX2, 20, 5), V3(MX2, 10, 0)); cam.set(MX2, 10, 1.35); look.set(MX2, 10, 0); fov = 55; }
  else if (t < 26.6) { A.face('talk'); A.root.position.set(CX - .6, 0, -3.8); cam.set(CX - .2, 1.7, -.6); look.set(CX - .9, 1.5, -4.2); fov = 58; }
  else if (t < 30.4) { A.root.position.set(CX - 1.2, 0, -2.3); yp = V3(CX - 2.6, 0, -1.6); yRy = Math.PI / 2 + .9; yOn = t < 27.8; yRate = 3; Y.face('happy'); A.root.updateMatrixWorld(true); if (t < 27.8) yTarget = A.root.localToWorld(V3(0, 1.0, -.2)); inf = t < 27.8 ? 1 + eo(seg(t, 26.7, 27.6)) * .25 : 1.25 - eo(seg(t, F2, F2 + .7)) * .25;
    A.face(t < F2 ? 'sneaky' : 'relaxed'); A.body.rotation.x = t > 28 ? .5 : 0; puffs(t, A.root.localToWorld(V3(0, .8, -.3)), V3(0, .1, -1), F2, 1.4, 10, 10, .5); cam.set(CX + .8, 1.35, -.5); look.set(CX - 1.4, 1.0, -2.6); fov = 56; }
  else if (t < 32.7) { A.root.position.set(CX - .1, 0, -2.2); A.face('shock'); A.armL.rotation.x = A.armR.rotation.x = -2.6; faceTo(A, CX - 1.2, -3); yp = V3(CX - 2.6, 0, -1.6); Y.face('shock'); cam.set(CX + .9, .9, -.2); look.set(CX - 1.2, 2.3, -3.0); fov = 60; }
  else if (t < 34.4) { A.face('talk'); A.root.position.set(CX + .6, 0, -3.8); cam.set(CX + .3, 1.6, -.9); look.set(CX, 1.4, -4.2); fov = 56; }
  else if (t < 39.8) { A.root.position.set(CX + .2, 0, -1.9); yp = V3(CX + 1.6, 0, -2.6); yRy = -Math.PI / 2 + .5; yOn = true; yRate = t < 36.3 ? 4 : 6; Y.face(t < 36.3 ? 'happy' : 'scared'); A.root.updateMatrixWorld(true);
    inf = 1 + eo(seg(t, 34.5, 39.4)) * 1.5; A.root.position.y = t > 37.8 ? eo(seg(t, 37.8, 39.3)) * .55 + Math.sin(t * 3) * .04 : 0; A.face(t < 36.3 ? 'happy' : 'shock'); A.armL.rotation.z = -inf * .35; A.armR.rotation.z = inf * .35; A.legL.rotation.z = -.2 * (inf - 1); A.legR.rotation.z = .2 * (inf - 1); yTarget = A.root.localToWorld(V3(0, 1.0, -.25));
    if (t > 36.3) { const h = Y.headPos(); sweat.forEach((m, i) => { const e = (t * 1.5 + i / 6) % 1; m.visible = true; m.scale.set(.05, .08, .05); m.position.set(h.x + (i % 2 ? .3 : -.3), h.y - e * .7, h.z + .1); }); }
    if (t < 37.8) { cam.set(CX - .8, 1.5, .7); look.set(CX + .7, 1.3, -2.2); fov = 58; } else { cam.set(CX + .2, 1.8, 2.6); look.set(CX + .2, 1.6, -1.9); fov = 58; } }
  else if (t < 42.15) { const e = t - F3; inf = 2.5 - eo(clamp(e / 1.6)) * 1.5; yp = V3(CX + 1.6, 0, -2.6); yRy = -Math.PI / 2 + .5; Y.face('shock');
    if (t < F3) { A.root.position.set(CX + .2, .55, -1.9); A.face('scared'); } else { const p = t < 41.7 ? flyPath(e) : flyPath(41.7 - F3).lerp(V3(CX, 1.4, -3.0), eo(seg(t, 41.7, 42.1))); A.root.position.copy(p).add(V3(0, -.9, 0)); A.root.rotation.set(e * 7, e * 11, e * 5); A.face('shock');
      for (let j = 0; j < 30; j++) { const tt = Math.min(e, 1.65) - j * .05; if (tt < 0) continue; const m = fC[20 + j]; m.visible = true; m.position.copy(flyPath(tt)); m.scale.setScalar(.1 + j * .015); m.material.opacity = .5 * (1 - j / 30); } }
    A.armL.rotation.z = -inf * .35; A.armR.rotation.z = inf * .35; cam.set(CX + 4.6, 2.6, 4.2); look.set(CX, 1.6, -1.2); fov = 62; shk = e > 0 && e < .5 ? .05 : .01; }
  else if (t < 44.2) { A.root.visible = false; yp = V3(CX + 2.4, 0, -1.6); yRy = -.4; Y.face('shock'); const e = t - 42.2;
    if (e > 0) { const top = V3(CX, 1.42, -3.0); foamBub.forEach((m, j) => { const ph2 = ((e * 1.2 + hash(j)) % 1), a = hash(j + 3) * 6.28, sp = .4 + hash(j + 5) * 1.6; m.visible = true; m.position.set(top.x + Math.cos(a) * sp * ph2 * 1.6, top.y + ph2 * 3.6 - ph2 * ph2 * 3.0, top.z + Math.sin(a) * sp * ph2 * 1.6); m.scale.setScalar(.1 + hash(j + 9) * .15); }); burst(t, 42.2, top, { n: 40, spd: 3, up: 5, col: ['#f2fff0', '#9ccf5a'], size: .12, grav: 4, life: 2 }); }
    cam.set(CX + .2, 1.3, -.2); look.set(CX, 1.9, -2.9); fov = 62; shk = e > 0 && e < .6 ? .06 : .02; }
  else { yp = V3(CX + 2.4, 0, -1.6); yRy = -.4; Y.face(t > 45.9 ? 'happy' : 'shock');
    if (t < 45.9) A.root.visible = false; else { const k = eo(seg(t, 45.9, 46.4)); A.root.position.set(CX + .1, -1.2 + k * 1.25, -1.4); A.face('happy'); A.armR.rotation.x = -2.9; A.armL.rotation.x = -2.9; A.armL.rotation.z = -.3; A.armR.rotation.z = .3; }
    if (t < 45.9) { cam.set(CX + 4.2, 2.8, 4.2); look.set(CX, .9, -1.2); fov = 60; } else { cam.set(CX + .5, 1.6, 1.4); look.set(CX + .1, 1.3, -1.4); fov = 56; } }
  if (foamHt > 0) { foamB.visible = true; foamB.scale.set(11.8, foamHt, 9.8); foamB.position.set(CX, foamHt / 2, 0); foamBub.forEach((m, j) => { m.visible = true; m.position.set(CX + (hash(j) - .5) * 11, foamHt + Math.sin(t * 2 + j) * .04, (hash(j + 7) - .5) * 9.4); m.scale.setScalar(.25 + hash(j + 2) * .3); }); }
  // Yusuf yerleşim
  Y.root.position.copy(yp); Y.root.rotation.y = yRy; if (!(t < 3.8 || t > 42.15)) pumpingY(t, Y, yTarget, yRate, yOn); else if (t < 3.8) { pumpingY(t, Y, null, 0, false); }
  if (t > 44.5 && t < 45.9) Y.root.position.y = 0;
  aTorso.scale.set(inf, 1 + (inf - 1) * .12, inf * 1.2); sen.armL.position.x = -.375 * (1 + (inf - 1) * .9); sen.armR.position.x = .375 * (1 + (inf - 1) * .9);
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .05; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0;
  let ex = null; EXP.forEach(([a, s]) => { if (t >= a) ex = s; }); if (t > 45.8) ex = null;
  el.aura.style.opacity = ex ? 1 : 0; if (ex) { el.aura.querySelector('small').textContent = 'DENEY'; setHTML(el.auraV, '🧪 ' + ex); el.aura.style.transform = ''; }
  const cap = timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.opacity = cap ? 1 : 0; el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : '#fff';
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 3.4) { setHTML(el.title, 'ABDULLAH<br>FEN ÖĞRETMENİ 🧪'); setHTML(el.small, ''); el.title.style.fontSize = '7cqw'; el.title.style.top = '30%'; el.title.style.opacity = seg(t, .1, .4) * (1 - seg(t, 3.1, 3.4)); el.small.style.opacity = 0; }
  else if (t < 47.4) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'POMPACI<br>ARKADAŞINA<br>GÖNDER 💪'); setHTML(el.small, 'balon ✓ · mikroskop ✓ · bitki ✓ · yanardağ ✓ · sınıf ✗'); el.title.style.fontSize = '7.5cqw'; el.title.style.top = '42%'; el.small.style.top = '78%'; el.title.style.opacity = seg(t, 47.5, 47.9); el.small.style.opacity = seg(t, 48.0, 48.4); }
  if (t > 47.3) { fl = Math.max(fl, .62 * seg(t, 47.3, 47.7)); fcol = '#000'; }
  if (t < .3) { fl = 1 - t / .3; fcol = '#000'; }
  if (t > 42.2 && t < 42.5) { fl = Math.max(fl, .5 * (1 - (t - 42.2) / .3)); fcol = '#fff'; }
  if (t > F3 && t < F3 + .3) { fl = Math.max(fl, .4 * (1 - (t - F3) / .3)); fcol = '#c8ffb0'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
