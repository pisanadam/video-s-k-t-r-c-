// --- ABDULLAH JENNY MOD DEHŞET ---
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
// anne saçı
block(wife.head, C('#3b2414'), .56, .62, .14, 0, .2, -.27); block(wife.head, C('#3b2414'), .06, .5, .5, -.27, .25, 0); block(wife.head, C('#3b2414'), .06, .5, .5, .27, .25, 0);
// kapı (sağ duvar)
const jDoor = new THREE.Group(); jDoor.position.set(3.93, 0, -.6); room.add(jDoor); block(jDoor, L(planks([130, 90, 55])), .06, 2.2, 1.2, 0, 1.1, .6); block(jDoor, C('#d4af37'), .1, .08, .08, -.05, 1.05, 1.05);
const jDoorL = block(room, new THREE.MeshBasicMaterial({ color: '#ffe9a8' }), .02, 2.2, 1.2, 3.97, 1.1, 0);
block(room, C('#3a2a1a'), .05, 2.35, 1.4, 3.95, 1.15, 0);
// hoparlörler, buz, terlik, tabure
const jSpk = [-.78, .78].map(x => { const g = new THREE.Group(); g.position.set(x, .83, -3.15); room.add(g); block(g, C('#1a1a1a'), .26, .42, .24, 0, .21, 0); block(g, C('#555'), .16, .16, .02, 0, .26, .125); block(g, C('#555'), .08, .08, .02, 0, .1, .125); return g; });
const jIce = block(room, new THREE.MeshLambertMaterial({ color: '#bfe9ff', transparent: true, opacity: .8, emissive: '#1a3a50' }), .9, .14, .38, 0, .92, -2.75); jIce.visible = false;
const jSlip = new THREE.Group(); scene.add(jSlip); hid(jSlip); block(jSlip, C('#ff4fa8'), .14, .04, .32, 0, 0, 0); block(jSlip, C('#ffffff'), .14, .05, .05, 0, .04, .05);
const jStool = block(room, C('#6b4a2b'), .45, .5, .45, 1.0, .25, -1.8); jStool.visible = false;
const jl = new THREE.PointLight('#ff6fc0', 0, 7, 1.4); jl.position.set(0, 1.5, -2.3); room.add(jl);
const monHome = roomMon.group.position.clone();
// creeper odaya
room.add(creeper); const crMats = []; creeper.traverse(m => { if (m.isMesh) (Array.isArray(m.material) ? m.material : [m.material]).forEach(x => { if (!crMats.includes(x)) crMats.push(x); }); });
// mahalle: pembe pencere
const jWin = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.0), new THREE.MeshBasicMaterial({ color: '#ff4fa8' })); jWin.rotation.y = Math.PI / 2; jWin.position.set(3.25, 1.7, 0); G2.add(jWin); hid(jWin);
const jWinGlow = new THREE.PointLight('#ff4fa8', 0, 14, 1.2); jWinGlow.position.set(OX + 4.5, 2.0, 0); scene.add(jWinGlow);
const sweat = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(BOX, new THREE.MeshBasicMaterial({ color: '#7fd0ff' })); scene.add(m); sweat.push(hid(m)); }
const smoke = []; for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshLambertMaterial({ color: '#555', transparent: true, opacity: .5, depthWrite: false })); scene.add(m); smoke.push(hid(m)); }
// monitör çizimi
function jMon(state, t, p = 0) { const s = roomMon, f = Math.floor(t * 8), key = state + '|' + f + '|' + Math.floor(p * 30); if (key === s.key) return; s.key = key; const g = s.g, W = 256, H = 160; g.textAlign = 'center'; g.textBaseline = 'middle';
  const jen = () => { g.fillStyle = f % 2 ? '#ff5fb0' : '#ff7cc0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 18; i++) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(hash(i + f * 31) * W, hash(i * 7 + f) * H, 10, 10); } g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = 6; g.font = '900 38px Impact,"DejaVu Sans",sans-serif'; g.strokeText('JENNY MOD', W / 2, 70); g.fillText('JENNY MOD', W / 2, 70); };
  const box = (txt, col, y = 120) => { g.fillStyle = 'rgba(0,0,0,.75)'; g.fillRect(20, y - 16, 216, 32); g.fillStyle = col; g.font = '900 15px "DejaVu Sans",sans-serif'; g.fillText(txt, W / 2, y); };
  if (state === 'jenny') jen();
  else if (state === 'alt') { jen(); box(f % 2 ? 'ALT+TAB: ÇALIŞMIYOR' : 'ALT+TAB ✗', '#ff4f4f'); }
  else if (state === 'ice') { jen(); g.fillStyle = 'rgba(190,233,255,.55)'; g.fillRect(0, 0, W, H); box('SİSTEM DONDU', '#7fd0ff'); }
  else if (state === 'call') { g.fillStyle = '#1b1f2a'; g.fillRect(0, 0, W, H); const cols = ['#f1c40f', '#27ae60', '#e74c3c', '#e67e22', '#3d4450', '#2ecc71']; for (let i = 0; i < 6; i++) { const x = 10 + (i % 3) * 80, y = 20 + Math.floor(i / 3) * 62; g.fillStyle = '#2c3344'; g.fillRect(x, y, 74, 56); g.fillStyle = cols[i]; g.fillRect(x + 22, y + 30, 30, 26); g.fillStyle = '#c98e6a'; g.fillRect(x + 25, y + 8, 24, 22); } g.fillStyle = '#fff'; g.font = '700 12px "DejaVu Sans",sans-serif'; g.fillText('ONLINE DERS · 24 kişi', W / 2, 10); }
  else if (state === 'share') { jen(); g.fillStyle = '#d32f2f'; g.fillRect(0, 0, W, 24); g.fillStyle = '#fff'; g.font = '900 13px "DejaVu Sans",sans-serif'; g.fillText('● EKRAN PAYLAŞILIYOR · 24 kişi izliyor', W / 2, 12); }
  else if (state === 'virus') { if (f % 2) jen(); else { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = '#58ff3a'; g.font = '900 40px Impact,"DejaVu Sans",sans-serif'; g.fillText('VİRÜS!!!', W / 2, 60); g.font = '700 14px "DejaVu Sans Mono",monospace'; g.fillText('SES: %' + Math.min(100, Math.floor(p * 100)), W / 2, 105); g.fillStyle = '#333'; g.fillRect(40, 122, 176, 12); g.fillStyle = '#ff3b3b'; g.fillRect(40, 122, 176 * Math.min(1, p), 12); } }
  else if (state === 'clock') { jen(); g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(186, 136, 66, 20); g.fillStyle = '#fff'; g.font = '700 14px "DejaVu Sans Mono",monospace'; g.fillText('03:00', 219, 146); }
  else if (state === 'del' || state === 'down') { g.fillStyle = '#10182a'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = '700 15px "DejaVu Sans Mono",monospace'; g.fillText('jenny_mod.jar', W / 2, 44); g.font = '700 13px "DejaVu Sans",sans-serif'; g.fillStyle = state === 'del' ? '#ff9a9a' : '#9fb3d9';
    g.fillText(state === 'del' ? (p < 1 ? 'siliniyor... %' + Math.floor(p * 100) : 'SİLİNDİ ✓') : (p < 1 ? 'tekrar indiriliyor... %' + Math.floor(p * 100) : 'KURULDU ✓'), W / 2, 72); g.fillStyle = '#333'; g.fillRect(28, 94, 200, 16); g.fillStyle = state === 'del' ? '#ff3b3b' : '#ff4fa8'; g.fillRect(30, 96, 196 * p, 12); }
  s.tex.needsUpdate = true; }
const CAPS2 = [[0.4, 3.12, "ABDULLAH GECE GİZLİCE JENNY MOD OYNUYORDU."], [3.32, 5.04, "AMA DEHŞET OLAYLAR BAŞLADI."], [5.84, 6.76, "SENARYO BİR:"], [6.96, 8.38, "ANNESİ KAPIYI AÇTI."], [8.68, 10.3, "ABDULLAH ALT TAB YAPAMADI."], [10.5, 11.62, "KLAVYE DONDU."], [11.92, 13.24, "TERLİK HAVADA UÇTU."], [14.04, 15.16, "SENARYO İKİ:"], [15.36, 16.68, "ONLİNE DERSTEYDİ."], [16.88, 18.8, "EKRAN PAYLAŞIMI AÇIK KALMIŞTI."], [19.1, 20.52, "BÜTÜN SINIF GÖRDÜ."], [20.72, 21.94, "ÖĞRETMEN BAYILDI."], [22.74, 23.76, "SENARYO ÜÇ:"], [23.96, 25.58, "BİLGİSAYARA VİRÜS GİRDİ."], [25.78, 27.6, "HOPARLÖR SONUNA KADAR AÇILDI."], [27.9, 29.32, "BÜTÜN MAHALLE DUYDU."], [30.12, 31.14, "SENARYO DÖRT:"], [31.34, 32.66, "GECE SAAT ÜÇ."], [33.06, 34.38, "ARKASINDA BİR SES..."], [34.68, 36.2, "TISSS... TISSS..."], [36.6, 38.12, "ODADA CREEPER VARDI!"], [39.12, 40.34, "SENARYO BEŞ:"], [40.54, 41.66, "BABASI GELDİ."], [41.86, 42.98, "YANINA OTURDU."], [43.38, 46.5, "ABDULLAH KORKUDAN ÖYLE BİR OSSSSURDU 💨 Kİ..."], [46.6, 47.82, "BİLGİSAYAR UÇTU."], [48.62, 50.44, "ABDULLAH JENNY MODU SİLDİ."], [50.74, 52.16, "SONRA TEKRAR İNDİRDİ."], [52.56, 54.68, "JENNY MOD OYNAYAN ARKADAŞINA GÖNDER."]];
const FART = 44.75, BOOM = 38.0;
const STAMPS2 = [[3.5, 'DEHŞET 😱', '#ff3b3b'], [7.3, 'ANNE 😨', '#ff3b3b'], [9.0, 'ALT+TAB ❌', '#ff4f4f'], [10.6, 'DONDU 🥶', '#7fd0ff'], [12.8, 'TERLİK 👡', '#ff4fa8'], [17.3, 'EKRAN AÇIK 🔴', '#ff3b3b'], [19.3, '24 KİŞİ GÖRDÜ 👀', '#ffd84a'], [21.2, 'BAYILDI 😵', '#ff4f4f'], [24.0, 'VİRÜS 🦠', '#58ff3a'], [26.0, 'SES %100 🔊', '#ff4fa8'], [28.1, 'MAHALLE DUYDU 🏘️', '#ff4fa8'], [36.7, 'CREEPER 😱', '#58ff3a'], [BOOM, 'BUM 💥', '#ff9f1a'], [43.5, 'BABA 😐', '#ff3b3b'], [FART, 'OSSSSS 💨', '#9ccf5a'], [46.7, 'BİLGİSAYAR UÇTU 🖥️', '#ffd84a'], [49.4, 'SİLİNDİ 🗑️', '#ff9a9a'], [51.9, 'TEKRAR İNDİRDİ 😏', '#ff4fa8']];
const SCN = [[5.84, 'SENARYO 1', 'ANNE 👡'], [14.04, 'SENARYO 2', 'ONLINE DERS 💻'], [22.74, 'SENARYO 3', 'VİRÜS 🦠'], [30.12, 'SENARYO 4', 'GECE 03:00 🌑'], [39.12, 'SENARYO 5', 'BABA 😐']];
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-4);
  if (CARD !== null) return renderCard(t);
  el.title.style.top = ''; el.small.style.top = ''; el.title.style.fontSize = ''; el.title.style.transform = ''; el.title.style.color = '';
  all.concat([usta]).forEach(c => { c.reset(); c.root.rotation.order = 'YXZ'; c.root.quaternion.identity(); c.root.scale.setScalar(c === osman ? 1.1 : c === usta ? 1.15 : c === hoca ? 1.13 : c === doc ? 1.05 : 1); c.head.rotation.set(0, 0, 0); c.root.visible = false; c.body.rotation.set(0, 0, 0); }); parts.forEach(m => m.visible = false);
  sen.body.children[0].scale.set(1, 1, 1);
  big.visible = false; heli.forEach(m => m.visible = false); heliStr.visible = false; pool.visible = false;
  G.forEach(g => g.visible = false); room.visible = false; gM.visible = false; gO.visible = false; G2.visible = false; G2.position.set(OX, 0, 0); bus.visible = false;
  drops.forEach(m => m.visible = false); splats2.forEach(m => m.visible = false); geyser.forEach(m => m.visible = false); pipeSegs.forEach(([m, j]) => { m.visible = false; j.visible = false; }); tipCap.visible = false; flood.visible = false; vPipe.forEach(m => m.visible = false); tramp.visible = false; clouds.forEach(m => m.visible = false);
  amb.visible = false; heliG.visible = false; rope.visible = false; kit.visible = false; simit.visible = false; tube.visible = false; ambGlow.intensity = 0; pink.intensity = 0; glow.visible = false; auraP.forEach(m => m.visible = false);
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.1) contrast(1.1)', sayAt = null;
  jl.intensity = 0; jl.color.set('#ff6fc0'); jWinGlow.intensity = 0; jDoor.rotation.y = 0; jIce.visible = false; jStool.visible = false; roomMon.group.position.copy(monHome); roomMon.group.rotation.set(0, 0, 0); roomMon.group.visible = true; jSpk.forEach(s => s.scale.setScalar(1));
  crMats.forEach(m => m.emissive && m.emissive.set('#000')); creeper.scale.setScalar(1); creeper.rotation.set(0, 0, 0);
  const A = sen, inRoom = !(t > 19.0 && t < 22.74) && !(t > 27.85 && t < 30.12);
  const seatA = () => { A.root.visible = true; A.root.position.set(0, .03, -1.7); A.root.rotation.y = Math.PI; A.sit(); };
  if (inRoom) { room.visible = true; const dark = t > 30.12 && t < 39.12; lights('#05070f', null, dark ? .12 : .4, dark ? .02 : .2, V3(-6, 8, 2), V3(0, 0, 0)); jl.intensity = dark ? 1.6 : 1.1; seatA(); A.type(t); A.face('sneaky'); }
  // ---- SAHNELER ----
  if (t < 5.84) { jMon('jenny', t); A.face(t < 3.3 ? 'sneaky' : 'scared');
    if (t < 3.3) { cam.set(2.2, 1.9, .9); look.set(0, 1.2, -2.6); fov = 56; } else { const h = A.headPos(), k = eo(seg(t, 3.3, 5.6)); cam.set(.55, 1.45, lerp(-3.0, -2.9, k)); look.set(h.x, h.y - .3, h.z); fov = lerp(58, 46, k); filt = 'saturate(.7) contrast(1.25)'; } if (t > 3.3 && t < 3.6) { fl = .7 * (1 - (t - 3.3) / .3); fcol = '#fff'; } }
  else if (t < 14.04) { const mom = wife; mom.root.visible = true; jDoor.rotation.y = eo(seg(t, 6.9, 7.5)) * 1.5; jDoorL.visible = true;
    if (t < 6.9) { jMon('jenny', t); cam.set(2.2, 1.9, .9); look.set(0, 1.2, -2.6); fov = 56; mom.root.visible = false; }
    else { const mp = t < 7.4 ? V3(4.6, 0, 0) : V3(lerp(4.6, 3.3, seg(t, 7.4, 8.0)), 0, -.1); mom.root.position.copy(mp); mom.root.rotation.y = -Math.PI / 2; mom.face(t < 11.9 ? 'angry' : 'angry'); if (t > 7.4 && t < 8.0) mom.walk(t);
      jMon(t < 8.68 ? 'jenny' : t < 10.5 ? 'alt' : 'ice', t); if (t > 10.5) jIce.visible = true;
      if (t < 8.68) { A.face('shock'); A.head.rotation.y = -1.2; cam.set(-1.2, 1.6, .5); look.set(3.6, 1.3, -.2); fov = 58; filt = 'saturate(.8) contrast(1.2)'; }
      else if (t < 11.9) { A.face('scared'); A.armL.rotation.x = -1.25 + Math.sin(t * 50) * .25; A.armR.rotation.x = -1.25 + Math.cos(t * 47) * .25; if (t < 10.5) { cam.set(.9, 1.5, -2.95); look.set(0, 1.2, -1.9); fov = 56; } else { A.armL.rotation.x = A.armR.rotation.x = -1.25; A.face('shock'); cam.set(.55, 1.35, -2.1); look.set(0, .92, -2.75); fov = 52; } }
      else { const thr = seg(t, 11.95, 12.2); mom.armR.rotation.x = -2.8 + thr * 2.2; const e = seg(t, 12.15, 12.8); A.root.updateMatrixWorld(true); const hp = A.headPos(); jSlip.visible = true;
        if (t < 12.8) jSlip.position.set(lerp(3.2, hp.x, e), lerp(1.8, hp.y - .1, e) + Math.sin(e * Math.PI) * .6, lerp(-.1, hp.z, e)); else { const b = t - 12.8; jSlip.position.set(hp.x + b * .6, Math.max(.05, hp.y - .1 + b * 1.5 - b * b * 6), hp.z + b * .8); }
        jSlip.rotation.set(t * 14, t * 9, 0); if (t > 12.8) { A.face('shock'); A.head.rotation.z = .3; starRing(t, hp, hp.y + .05, .3); } cam.set(1.4, 1.8, 2.2); look.set(1.4, 1.1, -1.3); fov = 58; if (t > 12.8 && t < 13.0) shk = .06; } } }
  else if (t < 19.0) { jMon(t < 16.88 ? (t < 15.3 ? 'jenny' : 'call') : 'share', t); A.face(t < 16.88 ? 'happy' : 'sneaky');
    if (t < 15.3) { cam.set(2.2, 1.9, .9); look.set(0, 1.2, -2.6); fov = 56; } else { cam.set(.8, 1.65, -1.55); look.set(0, 1.4, -3.15); fov = 50; } }
  else if (t < 22.74) { G[0].visible = true; G[0].position.set(CX, 0, 0); wallHole.visible = false; lights('#e8e4da', null, 1.0, .8, V3(CX + 3, 10, 6), V3(CX, 0, 0)); drawProj('jenny', t);
    const SP = [[-1.6, -.6], [1.6, -.6], [-1.6, 1.8], [1.6, 1.8]]; extras.forEach((c, i) => { const [x, z] = SP[i]; c.root.visible = true; c.root.position.set(CX + x, .03, z); c.root.rotation.y = Math.PI; c.sit(); c.face('shock'); c.armL.rotation.x = c.armR.rotation.x = -2.6; c.armL.rotation.z = -.5; c.armR.rotation.z = .5; c.root.position.y += Math.abs(Math.sin(t * 9 + i)) * .05; });
    const H = hoca; H.root.visible = true; const hp0 = V3(CX + 2.7, 0, -3.2);
    if (t < 21.1) { H.root.position.copy(hp0); H.root.rotation.y = Math.PI + .5; H.face('shock'); H.armR.rotation.x = -2.4; } else { const k = eo(seg(t, 21.1, 21.6)); poseQ(H, V3(hp0.x, lerp(1.0, .3, k), hp0.z + k * .6), -k * 1.5, Math.PI + .5, 0, 1.0); H.face('shock'); if (t > 21.6) starRing(t, H.headPos(), H.headPos().y + .2, .3); }
    if (t < 19.75) { cam.set(CX + .3, 1.9, 3.6); look.set(CX, 1.7, -4.9); fov = 56; } else if (t < 20.7) { cam.set(CX - .2, 1.5, -3.5); look.set(CX, 1.0, 1.0); fov = 60; } else { cam.set(CX + 1.2, 1.4, -1.0); look.set(CX + 2.7, .9, -3.0); fov = 56; } }
  else if (t < 27.85) { const p = seg(t, 23.9, 26.0); jMon('virus', t, p); A.face(t < 25.78 ? 'scared' : 'shock'); A.armL.rotation.x = A.armR.rotation.x = -2.8; A.armL.rotation.z = -.9; A.armR.rotation.z = .9;
    const pump = t > 25.78 ? 1 + Math.abs(Math.sin(t * 22)) * .35 : 1 + Math.abs(Math.sin(t * 12)) * .08; jSpk.forEach(s => s.scale.setScalar(pump)); jl.intensity = 1.1 + (t > 25.78 ? Math.abs(Math.sin(t * 11)) * 2 : 0);
    if (t > 25.78) { rings.forEach((r, i) => { const e = ((t - 25.78) * 1.6 + i / 5) % 1; r.visible = true; r.material.color.set('#ff4fa8'); r.rotation.set(0, 0, 0); r.position.set(0, 1.2, -3.0); r.scale.setScalar(.3 + e * 5); r.material.opacity = .8 * (1 - e); }); shk = .04; }
    if (t < 25.78) { cam.set(1.8, 1.6, -.5); look.set(-.2, 1.15, -2.8); fov = 56; } else { cam.set(2.4, 2.0, 1.6); look.set(0, 1.2, -2.5); fov = 58; } }
  else if (t < 30.12) { G2.visible = true; lights('#070a1c', null, .45, .25, V3(OX + 20, 30, 20), V3(OX, 0, 0)); jWin.visible = true; jWin.material.color.set(Math.floor(t * 8) % 2 ? '#ff4fa8' : '#ff9ad0'); jWinGlow.intensity = 3 + Math.abs(Math.sin(t * 11)) * 4;
    rings.forEach((r, i) => { const e = ((t - 27.85) * 1.1 + i / 5) % 1; r.visible = true; r.material.color.set('#ff4fa8'); r.rotation.set(0, .9, 0); r.position.set(OX + 2, 2.2, 0); r.scale.setScalar(3 + e * 9); r.material.opacity = .7 * (1 - e); });
    [osman, yusuf, vefa, doc, medic].forEach((c, i) => { c.root.visible = true; c.root.position.set(OX + 5 + i * 1.5, 0, 5 + (i % 2) * .8); faceTo(c, OX, 0); c.face(i % 2 ? 'shock' : 'scared'); c.armL.rotation.x = c.armR.rotation.x = -2.9; c.armL.rotation.z = -.55; c.armR.rotation.z = .55; c.root.position.y = Math.abs(Math.sin(t * 7 + i)) * .05; });
    cam.set(OX + 11.5, 1.8, 10); look.set(OX + 4, 1.9, 1.5); fov = 58; shk = .02; }
  else if (t < 39.12) { jMon(t < 31.3 ? 'jenny' : 'clock', t); A.type(t); filt = 'saturate(.7) contrast(1.3)';
    const cz = t < 33.0 ? 2.5 : lerp(2.5, -.75, eo(seg(t, 33.0, 34.6))); if (t > 33.0 && t < BOOM) { creeper.visible = true; crMats.forEach(m => m.emissive && m.emissive.set('#1a3a10')); creeper.position.set(.1, 0, cz); creeper.rotation.y = Math.PI; crLegs.forEach((l, i) => l.rotation.x = t < 34.6 ? Math.sin(t * 8 + i * Math.PI) * .4 : 0);
      if (t > 34.68) { const fl2 = Math.floor(t * (t > 36.6 ? 12 : 5)) % 2; crMats.forEach(m => m.emissive && m.emissive.set(fl2 ? '#ffffff' : '#1a3a10')); creeper.scale.setScalar(1 + seg(t, 34.7, BOOM) * .25 + (fl2 ? .03 : 0)); } }
    if (t > 35.0 && t < BOOM) { A.head.rotation.y = -eo(seg(t, 35.0, 36.4)) * 2.4; A.face(t < 36.6 ? 'scared' : 'shock'); A.armL.rotation.x = A.armR.rotation.x = t > 36.6 ? -2.8 : -1.25; }
    if (t > BOOM) { const e = t - BOOM; jl.color.set('#ff9f1a'); jl.intensity = 8 * Math.max(0, 1 - e / 1.0) + 1; hemi.intensity = .45; A.face('shock'); A.armL.rotation.x = A.armR.rotation.x = -.3; A.armL.rotation.z = -.6; A.armR.rotation.z = .6; burst(t, BOOM, V3(.1, 1.0, -.75), { n: 60, spd: 6, up: 4, col: ['#58a83a', '#2e5e1e', '#888', '#ff9f1a'], size: .12, life: 1.1 });
      smoke.forEach((m, i) => { m.visible = true; const a = hash(i) * 6.28, r = .3 + e * (.8 + hash(i + 3)); m.position.set(.1 + Math.cos(a) * r, .5 + hash(i + 5) * 1.6 + e * .4, -.9 + Math.sin(a) * r); m.scale.setScalar(.2 + e * .35); m.material.opacity = .6 * (1 - seg(e, .6, 1.1)); }); if (e < .35) { fl = .9 * (1 - e / .35); fcol = '#fff'; } shk = e < .7 ? .09 * (1 - e / .7) : 0; }
    if (t < 33.0) { cam.set(.9, 1.7, 1.6); look.set(0, 1.2, -2.2); fov = 56; } else if (t < 36.6) { cam.set(.7, 1.5, -3.0); look.set(0, 1.1, -.8); fov = 58; } else if (t < BOOM) { creeper.updateMatrixWorld(true); const ch = creeper.localToWorld(V3(0, 1.4, 0)); cam.set(-1.7, 1.6, -.3); look.copy(ch).add(V3(.3, -.3, -.4)); fov = 56; } else { cam.set(2.0, 1.8, 1.4); look.set(0, 1.0, -1.6); fov = 58; } }
  else if (t < 48.6) { jStool.visible = true; const D = usta; D.root.visible = true; jMon('jenny', t);
    if (t < 41.86) { jDoor.rotation.y = eo(seg(t, 40.3, 40.7)) * 1.5; const k = seg(t, 40.6, 41.8); D.root.position.set(lerp(4.4, 1.0, k), 0, lerp(0, -1.6, k)); faceTo(D, 1.0, -1.9); if (k > 0 && k < 1) D.walk(t); D.face('angry'); A.face('shock'); A.head.rotation.y = -.6; cam.set(-1.0, 1.7, .9); look.set(2.0, 1.2, -1.0); fov = 58; }
    else if (t < FART) { D.root.position.set(1.0, .2, -1.8); D.root.rotation.y = Math.PI; D.sit(); D.face('angry'); D.head.rotation.y = t > 43.4 ? Math.sin(t * .8) * .2 + .5 : 0; A.face(t < 43.3 ? 'sneaky' : 'scared'); A.armL.rotation.x = A.armR.rotation.x = -1.25;
      if (t > 43.38) { const h = A.headPos(); sweat.forEach((m, i) => { const e = (t * 1.4 + i / 6) % 1; m.visible = true; m.scale.set(.04, .07, .04); m.position.set(h.x + (i % 2 ? .28 : -.28), h.y - .2 - e * .6, h.z - .1); }); }
      cam.set(.5, 1.5, -3.0); look.set(.5, 1.15, -1.75); fov = 60; filt = 'saturate(.85) contrast(1.15)'; }
    else { const e = t - FART; A.face(e < 1.4 ? 'relaxed' : 'shock'); A.root.updateMatrixWorld(true); puffs(t, A.root.localToWorld(V3(0, .6, -.3)), V3(0, .3, 1), FART, 2.6, 26, 0, 2.0);
      const k = eo(clamp(e / .6)); poseQ(D, V3(1.0 + k * 1.6, lerp(.6, .3, k) + Math.sin(Math.PI * k) * .5, -1.8 + k * .8), -k * 1.4, Math.PI, 0, .6); D.face('shock'); if (e > .7) starRing(t, D.headPos(), D.headPos().y + .15, .3);
      if (t > 46.55) { const m = eo(seg(t, 46.55, 47.4)); roomMon.group.position.set(lerp(monHome.x, -4.6, m), lerp(monHome.y, 2.0, m) + Math.sin(m * Math.PI) * .6, lerp(monHome.z, -1.0, m)); roomMon.group.rotation.set(m * 6, m * 9, 0); if (t > 47.4) roomMon.group.visible = false; if (t > 47.05) burst(t, 47.05, V3(-3.94, 2.0, -1.0), { n: 40, spd: 3, up: 1.5, col: ['#bfe9ff', '#ffffff', '#0d1640'], size: .08, life: 1.2 }); }
      if (t < 46.5) { cam.set(1.9, 1.7, 1.4); look.set(.4, 1.0, -1.8); fov = 58; shk = e < .6 ? .05 : .01; } else { cam.set(2.2, 2.0, 1.8); look.set(-1.6, 1.6, -2.0); fov = 60; } } }
  else { const p1 = seg(t, 48.8, 50.2), p2 = seg(t, 50.8, 51.9); if (t < 50.74) { jMon('del', t, p1); A.face('happy'); } else if (t < 51.95) { jMon('down', t, p2); A.face('sneaky'); } else { jMon('jenny', t); A.face('sneaky'); }
    if (t < 50.74) { { const h = A.headPos(); stars.forEach((s, i) => { s.visible = t > 49.3; const a = t * 2 + i * 1.57; s.position.set(h.x + Math.cos(a) * .3, h.y + .1, h.z + Math.sin(a) * .3); s.scale.setScalar(.12); }); } cam.set(.8, 1.65, -1.55); look.set(0, 1.4, -3.15); fov = 50; }
    else if (t < 52.5) { const h = A.headPos(); cam.set(.6, 1.45, -2.95); look.set(h.x, h.y - .3, h.z); fov = 50; }
    else { cam.set(2.2, 1.9, .9); look.set(0, 1.2, -2.6); fov = 56; } }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .05; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0;
  let sc = null; SCN.forEach(s => { if (t >= s[0]) sc = s; }); if (t > 48.6) sc = null;
  el.aura.style.opacity = sc ? 1 : 0; if (sc) { el.aura.querySelector('small').textContent = sc[1]; setHTML(el.auraV, sc[2]); el.aura.style.transform = ''; }
  const cap = timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.opacity = cap ? 1 : 0; el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /SENARYO/.test(cap) ? '#ff5a5a' : '#fff';
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;

  const sct = SCN.find(s => t >= s[0] && t < s[0] + 1.05);
  if (t < 3.0) { setHTML(el.title, 'ABDULLAH<br>JENNY MOD DEHŞETİ 😱'); setHTML(el.small, ''); el.title.style.fontSize = '6.6cqw'; el.title.style.top = '30%'; el.title.style.opacity = seg(t, .1, .4) * (1 - seg(t, 2.7, 3.0)); el.small.style.opacity = 0; }
  else if (sct) { setHTML(el.title, sct[1] + '<br>' + sct[2]); setHTML(el.small, ''); el.title.style.fontSize = '7cqw'; el.title.style.top = '34%'; el.title.style.color = '#ff4f4f'; el.title.style.opacity = seg(t, sct[0], sct[0] + .15) * (1 - seg(t, sct[0] + .85, sct[0] + 1.05)); el.small.style.opacity = 0; fl = Math.max(fl, .55 * (1 - seg(t, sct[0], sct[0] + 1.05))); fcol = '#000'; }
  else if (t < 52.4) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'JENNY MOD<br>OYNAYAN ARKADAŞINA<br>GÖNDER 💗'); setHTML(el.small, 'anne ✓ · online ders ✓ · virüs ✓ · creeper ✓ · baba ✓ · ders alındı ✗'); el.title.style.fontSize = '6.4cqw'; el.title.style.top = '42%'; el.small.style.top = '78%'; el.title.style.opacity = seg(t, 52.5, 52.9); el.small.style.opacity = seg(t, 53.0, 53.4); }
  if (t > 52.3) { fl = Math.max(fl, .62 * seg(t, 52.3, 52.7)); fcol = '#000'; }
  if (t < .3) { fl = 1 - t / .3; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
