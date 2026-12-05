// --- ABDULLAH FİZİK HOCASI ---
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
// hoca kıyafeti: gözlük + kravat
const glassG = new THREE.Group(); sen.head.add(glassG); hid(glassG); block(glassG, C('#111'), .52, .04, .03, 0, .09, .265); block(glassG, C('#111'), .17, .13, .03, -.12, .05, .265); block(glassG, C('#111'), .17, .13, .03, .12, .05, .265); block(glassG, new THREE.MeshBasicMaterial({ color: '#cfeaff', transparent: true, opacity: .5 }), .13, .09, .01, -.12, .05, .28); block(glassG, new THREE.MeshBasicMaterial({ color: '#cfeaff', transparent: true, opacity: .5 }), .13, .09, .01, .12, .05, .28);
const tieG = new THREE.Group(); sen.body.add(tieG); hid(tieG); block(tieG, C('#c62828'), .09, .42, .02, 0, 1.18, .135); block(tieG, C('#c62828'), .14, .08, .02, 0, 1.43, .135);
// kapı
const door = new THREE.Group(); door.position.set(CX + 5.93, 0, 2.4); scene.add(door); hid(door); block(door, L(planks([130, 90, 55])), .08, 2.3, 1.2, 0, 1.15, .6); block(door, C('#d4af37'), .1, .08, .08, -.06, 1.1, 1.05);
block(G[0], C('#3a2a1a'), .06, 2.45, 1.4, 5.97, 1.2, 3.0);
// sandalyeler (kalkacaklar)
const chairs = G[0].children.filter(m => m.isMesh && m.material.color && m.material.color.getHexString() === '3355aa'); chairs.forEach(m => m.userData.y0 = m.position.y);
// slaytlar
let slideKey = '';
function slide(key, draw) { if (key === slideKey) return; slideKey = key; scrKey = 'x'; const g = scrG; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#10203a'; g.fillRect(0, 0, 512, 288); g.strokeStyle = '#2f4f7f'; g.lineWidth = 6; g.strokeRect(6, 6, 500, 276); draw(g); scrT.needsUpdate = true; }
const T = (g, s, y, sz = 40, c = '#ffffff', f = 'Impact,"DejaVu Sans",sans-serif') => { g.fillStyle = c; g.font = `900 ${sz}px ${f}`; g.fillText(s, 256, y); };
function drawSlides(t) {
  if (t < 6.56) slide('intro', g => { T(g, 'FİZİK 101', 70, 54); g.strokeStyle = '#7fd0ff'; g.lineWidth = 3; for (let i = 0; i < 3; i++) { g.save(); g.translate(256, 175); g.rotate(i * 1.05); g.beginPath(); g.ellipse(0, 0, 70, 24, 0, 0, 6.3); g.stroke(); g.restore(); } g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(256, 175, 10, 0, 6.3); g.fill(); T(g, 'Öğr. Gör. ABDULLAH', 262, 20, '#9fb3d9', '"DejaVu Sans",sans-serif'); });
  else if (t < 10.4) { const n = Math.floor(clamp((t - 7.0) / 1.6) * 12); slide('w' + n, g => { g.fillStyle = '#1f3a2a'; g.fillRect(0, 0, 512, 288); T(g, 'GERÇEK FİZİK'.slice(0, n), 144, 62, '#f4f4e8', '"DejaVu Sans",sans-serif'); }); }
  else if (t < 14.9) slide('gf', g => { g.fillStyle = '#1f3a2a'; g.fillRect(0, 0, 512, 288); T(g, 'GERÇEK FİZİK', 110, 62, '#f4f4e8', '"DejaVu Sans",sans-serif'); g.fillStyle = '#9ccf5a'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(200 + i * 14 + hash(i) * 20, 205 + (hash(i + 3) - .5) * 30, 14 + hash(i + 5) * 10, 0, 6.3); g.fill(); } T(g, '= GAZ', 210, 34, '#9ccf5a'); });
  else if (t < 22.4) slide('d', g => { T(g, '1 · GAZIN YAYILMASI', 44, 36, '#ffd84a'); T(g, '(DİFÜZYON)', 82, 22, '#9fb3d9', '"DejaVu Sans",sans-serif'); for (let i = 0; i < 120; i++) { const x = 40 + Math.pow(hash(i), 2.2) * 430, y = 120 + hash(i + 50) * 120; g.fillStyle = '#9ccf5a'; g.fillRect(x, y, 6, 6); } T(g, 'YOĞUN', 268, 18, '#fff', '"DejaVu Sans",sans-serif'); g.fillStyle = '#fff'; g.font = '700 18px "DejaVu Sans",sans-serif'; g.textAlign = 'left'; g.fillText('YOĞUN', 40, 268); g.textAlign = 'right'; g.fillText('SEYREK', 472, 268); g.textAlign = 'center'; g.fillStyle = '#ffd84a'; g.fillRect(200, 262, 110, 4); g.beginPath(); g.moveTo(320, 264); g.lineTo(304, 254); g.lineTo(304, 274); g.fill(); g.fillStyle = '#10203a'; g.fillRect(226, 258, 60, 20); });
  else if (t < 27.7) { const ph = Math.floor(t * 12); slide('s' + ph, g => { T(g, '2 · GAZIN SALINIMI', 44, 36, '#ffd84a'); g.strokeStyle = '#9ccf5a'; g.lineWidth = 5; g.beginPath(); for (let x = 30; x < 482; x += 3) g.lineTo(x, 160 + Math.sin(x * .06 - ph * .9) * 50); g.stroke(); T(g, 'f = 100 Hz  ·  ses dalgası', 252, 24, '#fff', '"DejaVu Sans",sans-serif'); }); }
  else if (t < 33.0) slide('p', g => { T(g, '3 · BASINÇ', 50, 40, '#ffd84a'); T(g, 'P · V = n · R · T', 140, 48, '#ffffff', '"DejaVu Sans",sans-serif'); T(g, 'gaz genişler → sandalye kalkar', 230, 22, '#9ccf5a', '"DejaVu Sans",sans-serif'); });
  else if (t < 45.5) slide('n', g => { T(g, '4 · ETKİ = TEPKİ', 50, 40, '#ffd84a'); T(g, 'F₁ = − F₂', 132, 52, '#ffffff', '"DejaVu Sans",sans-serif'); g.fillStyle = '#9ccf5a'; g.fillRect(150, 190, 16, 50); g.beginPath(); g.moveTo(140, 240); g.lineTo(176, 240); g.lineTo(158, 266); g.fill(); g.fillStyle = '#ff7a1a'; g.fillRect(346, 196, 16, 50); g.beginPath(); g.moveTo(336, 196); g.lineTo(372, 196); g.lineTo(354, 172); g.fill(); g.fillStyle = '#fff'; g.font = '700 18px "DejaVu Sans",sans-serif'; g.fillText('gaz aşağı', 158, 180); g.fillText('Abdullah yukarı', 354, 262); });
  else slide('o', g => { g.fillStyle = '#3a1020'; g.fillRect(0, 0, 512, 288); T(g, 'ÖDEV', 90, 64, '#ffd84a'); T(g, 'EVDE DENEYİN', 175, 48, '#ffffff'); T(g, '(pencereyi açık bırakın)', 240, 20, '#ff9a9a', '"DejaVu Sans",sans-serif'); });
}
const CAPS2 = [[0.4, 3.02, "ABDULLAH BÜYÜDÜ VE FİZİK HOCASI OLDU."], [3.42, 4.34, "İLK DERS."], [4.54, 5.96, "ÖĞRENCİLER SIKILMIŞ."], [6.56, 8.98, "ABDULLAH TAHTAYA YAZDI: GERÇEK FİZİK."], [9.38, 11.8, "SONRA... OSSSSURDU. 💨"], [12.6, 14.12, "İŞTE GERÇEK FİZİK BUDUR!"], [14.92, 16.34, "BİR: GAZIN YAYILMASI."], [16.74, 19.66, "KOKU, YOĞUN YERDEN SEYREK YERE YAYILIR."], [19.86, 21.58, "EN ARKA SIRA BİLE ETKİLENDİ."], [22.38, 23.7, "İKİ: GAZIN SALINIMI."], [24.1, 25.62, "SES DALGASI TİTREŞTİ."], [25.72, 26.94, "SIRALAR SALINDI."], [27.74, 28.86, "ÜÇ: BASINÇ."], [29.26, 30.38, "GAZ GENİŞLEDİ,"], [30.48, 32.2, "SANDALYELER HAVAYA KALKTI."], [33.0, 34.22, "DÖRT: ETKİ TEPKİ."], [34.52, 36.04, "NEWTON'UN ÜÇÜNCÜ YASASI."], [36.24, 37.86, "ABDULLAH TAVANA FIRLADI."], [38.86, 41.48, "ÖĞRENCİLER İLK DEFA FİZİK DERSİNİ ANLADI."], [42.08, 43.6, "MÜDÜR KAPIYI AÇTI..."], [43.7, 44.72, "VE BAYILDI."], [45.52, 46.94, "ÖDEV: EVDE DENEYİN."], [47.54, 49.46, "FİZİK SEVEN ARKADAŞINA GÖNDER."]];
const SAYS = [[12.6, 14.5, 'ABDULLAH HOCA', 'İşte gerçek fizik budur! 💨'], [37.9, 38.8, 'ABDULLAH HOCA', 'Tavan da fizik. 🤓'], [42.4, 43.6, 'MÜDÜR', 'Bu koku ne?! 😳']];
const STAMPS2 = [[10.45, 'OSSSSS 💨', '#9ccf5a'], [17.8, 'İĞĞ 🤢', '#9ccf5a'], [20.0, 'ARKA SIRA DA 🤢', '#9ccf5a'], [25.8, 'TİTREŞİM 📳', '#7fd0ff'], [30.6, 'HAVALANDI 🪑', '#ffd84a'], [36.24, 'OSSSSS 🚀', '#9ccf5a'], [37.0, 'TAVANA SAPLANDI 😵', '#ff9f1a'], [39.2, '100 PUAN 💯', '#58ff3a'], [43.8, 'BAYILDI 😵', '#ff4f4f']];
const FART1 = 10.45, FART2 = 36.24;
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
  const A = sen; A.root.visible = true; A.face('happy'); shades.visible = false; glassG.visible = true; tieG.visible = true; door.visible = true;
  G[0].visible = true; wallHole.visible = false; lights('#e8e4da', null, 1.0, .8, V3(CX + 3, 10, 6), V3(CX, 0, 0)); drawSlides(t);
  // salınım: sınıf titrer
  const osc = t > 25.6 && t < 27.6 ? Math.sin(t * 38) * .06 * (1 - seg(t, 26.9, 27.6)) : 0; G[0].position.set(CX + osc, 0, 0);
  const lift = t > 30.4 ? eo(seg(t, 30.4, 31.6)) * (1.4 + Math.sin(t * 2.2) * .15) * (1 - seg(t, 37.6, 38.6)) : 0;
  chairs.forEach((m, i) => { m.position.y = m.userData.y0 + lift; });
  // öğrenciler
  const studs = [extras[0], extras[1], extras[2], extras[3]], SP = [[-1.6, -.6], [1.6, -.6], [-1.6, 1.8], [1.6, 1.8]];
  studs.forEach((c, i) => { const [x, z] = SP[i]; c.root.visible = true; c.root.position.set(CX + x + osc, .03 + lift + (osc ? Math.abs(Math.sin(t * 30 + i)) * .06 : 0), z); c.root.rotation.y = Math.PI; c.sit(); c.armL.rotation.x = c.armR.rotation.x = -1.2;
    const hitT = 17.6 + (z > 1 ? 2.3 : 0) + (x > 0 ? .3 : 0);
    if (t < FART1) { c.face('relaxed'); c.body.rotation.x = .5; c.armL.rotation.x = c.armR.rotation.x = -1.9; c.head.rotation.x = .3; }
    else if (t < hitT) { c.face(t < FART1 + 1.5 ? 'shock' : 'sneaky'); }
    else if (t < 38.6) { c.face('scared'); c.armR.rotation.x = -2.5; c.armR.rotation.z = .5; c.head.rotation.x = -.1; if (lift > .1) { c.armL.rotation.x = -2.8; c.root.rotation.z = Math.sin(t * 3 + i) * .1; } }
    else { c.face('happy'); c.root.position.y = .03 + Math.abs(Math.sin(t * 8 + i)) * .1; const cl = Math.sin(t * 14 + i); c.armL.rotation.x = c.armR.rotation.x = -1.5; c.armL.rotation.z = -.45 * cl; c.armR.rotation.z = .45 * cl; } });
  if (t < FART1) zz.forEach((s, i) => { const c = studs[i % 4], h = c.headPos(), e = (t * .6 + i / 8) % 1; s.visible = t > 4.4 && t < 6.5; s.position.set(h.x + .2 + e * .5, h.y + .1 + e * 1.0, h.z); s.scale.setScalar(.15 + e * .2); s.material.opacity = 1 - e; });
  // Abdullah
  const TP = V3(CX + .9, 0, -3.5);
  if (t < 6.56) { A.root.position.copy(TP); A.face('happy'); A.armR.rotation.x = -1.2 + Math.sin(t * 3) * .2; }
  else if (t < 10.3) { A.root.position.set(CX + .5, 0, -4.2); A.root.rotation.y = Math.PI; A.face('talk'); A.armR.rotation.x = -2.3 + Math.sin(t * 9) * .15; A.armR.rotation.z = .3 + Math.cos(t * 9) * .15; }
  else if (t < 34.5) { A.root.position.copy(TP); A.face(t < 12.4 ? 'sneaky' : 'happy'); if (t > 12.5) { A.armL.rotation.x = A.armR.rotation.x = -1.5; A.armL.rotation.z = -.7; A.armR.rotation.z = .7; } if (t > 15 && t < 34) { A.armR.rotation.x = -1.9 + Math.sin(t * 2) * .2; A.armR.rotation.z = .1; } }
  else if (t < FART2) { A.root.position.copy(TP); A.body.rotation.x = .5 * seg(t, 34.5, 35.2); A.face('sneaky'); A.armL.rotation.x = A.armR.rotation.x = -1.0; }
  else { const e = t - FART2, k = eo(clamp(e / .55)); A.root.position.set(TP.x, lerp(0, 1.55, k), TP.z); A.face(e < .6 ? 'shock' : 'relaxed'); A.armL.rotation.x = A.armR.rotation.x = -3.0; A.legL.rotation.x = Math.sin(t * 6) * .4 * (e > .6); A.legR.rotation.x = -Math.sin(t * 6) * .4 * (e > .6); if (e > .55 && e < .9) shk = .07; if (e > .6) starRing(t, V3(TP.x, 0, TP.z), 3.3, .4); }
  // gaz
  A.root.updateMatrixWorld(true); const src = A.root.localToWorld(V3(0, .8, -.3));
  if (t > FART1 && t < 34) { const e = t - FART1; const fade = 1 - seg(t, 32.6, 34); const P = t > 29.2 ? 1 + eo(seg(t, 29.2, 30.4)) * .7 : 1;
    fC.forEach((m, j) => { const tx = CX + (hash(j) - .5) * 10.5, ty = .4 + hash(j + 7) * 2.6, tz = -3.8 + Math.pow(hash(j + 3), .8) * 8.3; const d = Math.hypot(tx - src.x, tz - src.z); const k = eo(clamp((e - .1 - d * .32) / 2.2)); if (e - d * .32 < 0) return; m.visible = true; m.position.set(lerp(src.x, tx, k) + (osc ? Math.sin(t * 38 + j) * .08 : 0), lerp(src.y, ty, k) + Math.sin(t * 1.3 + j) * .1, lerp(src.z, tz, k)); m.scale.setScalar((.2 + k * (.45 + hash(j + 9) * .3)) * P); m.material.opacity = (.3 - k * .12) * fade; }); }
  if (t > FART2) puffs(t, V3(TP.x, 1.5, TP.z), V3(0, -1.5, 0), FART2, 1.8, 20, 30, 1.6);
  if (t > 24.0 && t < 27.4) rings.forEach((r, i) => { const e = ((t - 24.0) * 1.4 + i / 5) % 1; r.visible = true; r.position.set(TP.x, 1.0, TP.z); r.scale.setScalar(.3 + e * 7); r.material.opacity = .8 * (1 - e); });
  // müdür
  const da = t > 42.0 ? eo(seg(t, 42.0, 42.6)) * 1.5 : 0; door.rotation.y = da;
  if (t > 42.2) { hoca.root.visible = true; if (t < 43.75) { hoca.root.position.set(CX + 5.3, 0, 3.0); faceTo(hoca, CX, 0); hoca.face(t > 42.9 ? 'shock' : 'talk'); hoca.armR.rotation.x = -1.2; if (t > 42.4) sayAt = hoca.headPos(); } else { const k = eo(seg(t, 43.75, 44.25)); poseQ(hoca, V3(CX + 5.2 + k * .2, lerp(1.0, .3, k), 3.0), 0, -Math.PI / 2, -k * Math.PI / 2, 1.0); hoca.face('shock'); if (t > 44.3) starRing(t, hoca.headPos(), hoca.headPos().y + .2, .3); } }
  // kamera
  if (t < 3.4) { cam.set(CX + .9, 1.6, -1.4); look.set(CX + .9, 1.5, -3.5); fov = 52; }
  else if (t < 6.5) { cam.set(CX + 3.5, 2.6, 4.4); look.set(CX, 1.2, -2.6); fov = 58; }
  else if (t < 10.3) { cam.set(CX + 2.2, 1.9, -1.4); look.set(CX + .2, 1.8, -4.6); fov = 56; }
  else if (t < 12.5) { cam.set(CX + 3.0, 1.5, -2.0); look.set(CX + .8, 1.0, -3.6); fov = 56; if (t < 10.9) shk = .05; }
  else if (t < 14.9) { const h = A.headPos(); cam.set(h.x - .3, 1.65, h.z + 2.2); look.set(h.x, 1.45, h.z); fov = 52; sayAt = h; }
  else if (t < 22.4) { cam.set(CX - 4.6, 3.0, 4.3); look.set(CX + .4, 1.0, -1.8); fov = 60; }
  else if (t < 27.7) { cam.set(CX - 2.0, 2.3, -4.3); look.set(CX + .5, 1.0, 1.6); fov = 62; }
  else if (t < 33.0) { cam.set(CX + 5.2, 2.0, .6); look.set(CX - .8, 1.7, .6); fov = 62; }
  else if (t < 38.7) { cam.set(CX + 3.2, 1.7, -.6); look.set(CX + .6, 2.2, -3.6); fov = 60; if (t > 37.9) sayAt = A.headPos(); }
  else if (t < 42.0) { cam.set(CX + .4, 1.9, -3.0); look.set(CX, 1.0, 1.2); fov = 60; }
  else if (t < 43.7) { cam.set(CX + 2.0, 1.7, .2); look.set(CX + 5.6, 1.0, 3.0); fov = 58; }
  else if (t < 45.5) { cam.set(CX + 1.6, 1.5, 4.5); look.set(CX + 5.3, .6, 2.6); fov = 58; }
  else { cam.set(CX - .7, 1.4, -2.2); look.set(CX - .1, 2.05, -4.9); fov = 58; }
  if (sayAt) sayAt = sayAt.clone().add(V3(0, .45, 0));
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .05; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0;
  const les = t < 14.9 ? null : t < 22.4 ? '1/4 DİFÜZYON' : t < 27.7 ? '2/4 SALINIM' : t < 33 ? '3/4 BASINÇ' : t < 38.8 ? '4/4 NEWTON' : null;
  el.aura.style.opacity = les ? 1 : 0; if (les) { el.aura.querySelector('small').textContent = 'KONU'; setHTML(el.auraV, '📚 ' + les); el.aura.style.transform = ''; }
  const sy = SAYS.find(([a, b]) => t >= a && t < b); const say = $('say');
  if (sy && sayAt) { const p = sayAt.clone().project(camera); const x = (p.x * .5 + .5) * 100, y = (-p.y * .5 + .5) * 100; setHTML($('sayN'), sy[2]); setHTML($('sayT'), sy[3]); say.style.opacity = 1; say.style.left = clamp(x, PORT ? 35 : 25, PORT ? 65 : 70) + '%'; say.style.top = clamp(y, 20, 68) + '%'; say.style.transform = `translate(-50%,-100%) scale(${.6 + .4 * easeOutBack(seg(t, sy[0], sy[0] + .25))})`; } else say.style.opacity = 0;
  const cap = timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.opacity = cap ? 1 : 0; el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : '#fff';
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 3.2) { setHTML(el.title, 'ABDULLAH<br>FİZİK HOCASI 🧑‍🏫'); setHTML(el.small, ''); el.title.style.fontSize = '7.5cqw'; el.title.style.top = '30%'; el.title.style.opacity = seg(t, .1, .4) * (1 - seg(t, 2.9, 3.2)); el.small.style.opacity = 0; }
  else if (t < 47.4) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'FİZİK SEVEN<br>ARKADAŞINA<br>GÖNDER 🧪'); setHTML(el.small, 'difüzyon ✓ · salınım ✓ · basınç ✓ · newton ✓ · müdür ✗'); el.title.style.fontSize = '7.5cqw'; el.title.style.top = '42%'; el.small.style.top = '78%'; el.title.style.opacity = seg(t, 47.5, 47.9); el.small.style.opacity = seg(t, 48.0, 48.4); }
  if (t > 47.3) { fl = Math.max(fl, .62 * seg(t, 47.3, 47.7)); fcol = '#000'; }
  if (t < .3) { fl = 1 - t / .3; fcol = '#000'; }
  if (t > FART2 && t < FART2 + .3) { fl = Math.max(fl, .4 * (1 - (t - FART2) / .3)); fcol = '#c8ffb0'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
