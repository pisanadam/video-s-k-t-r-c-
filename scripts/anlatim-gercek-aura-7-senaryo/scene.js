// --- GERÇEK AURA 7 SENARYO ---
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
const kCan = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; if (draw) o.draw('init', draw); return o; };
const txt = (g, s, x, y, sz, fill, stroke, lw) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || sz / 6; g.strokeText(s, x, y); } g.fillStyle = fill; g.fillText(s, x, y); };
// sınıf: tahta + 100 kağıdı
function aBoard(st) { if (scrKey === 'ab' + st) return; scrKey = 'ab' + st; const g = scrG; g.fillStyle = '#1f4d36'; g.fillRect(0, 0, 512, 288); g.strokeStyle = '#8a6a3a'; g.lineWidth = 14; g.strokeRect(0, 0, 512, 288);
  g.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < 30; i++) g.fillRect(hash(i) * 512, hash(i + 9) * 288, 30, 3);
  g.font = '700 54px "DejaVu Sans Mono",monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#f4f4ea'; g.fillText('2x + 5 = 15', 256, 70);
  if (st === 0) g.fillText('x = ?', 256, 150); else { g.fillStyle = '#c8ffb0'; g.fillText('x = 5', 230, 150); g.strokeStyle = '#58ff3a'; g.lineWidth = 12; g.beginPath(); g.moveTo(352, 150); g.lineTo(376, 178); g.lineTo(420, 116); g.stroke(); g.fillStyle = 'rgba(156,207,90,.35)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(60 + hash(i) * 400, 200 + hash(i + 3) * 70, 18 + hash(i + 5) * 22, 0, 6.3); g.fill(); } }
  scrT.needsUpdate = true; }
const p100 = kCan(128, 96, (g, W, H) => { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.strokeStyle = '#d32f2f'; g.lineWidth = 6; g.beginPath(); g.ellipse(64, 48, 52, 36, 0, 0, 6.3); g.stroke(); txt(g, '100', 64, 50, 46, '#d32f2f'); });
const sign100 = new THREE.Mesh(new THREE.PlaneGeometry(.8, .6), new THREE.MeshBasicMaterial({ map: p100.t, side: THREE.DoubleSide })); scene.add(sign100); hid(sign100);
// kantin
const KX = 2000, gK = new THREE.Group(); gK.position.x = KX; scene.add(gK); hid(gK);
block(gK, L(rep(pixTex(16, 16, (g) => { g.fillStyle = '#e6e1d3'; g.fillRect(0, 0, 16, 16); g.fillStyle = '#c9c2b0'; g.fillRect(0, 0, 8, 8); g.fillRect(8, 8, 8, 8); }), 6, 18)), 10, .1, 30, 0, -.05, -4);
const kW = rep(pixTex(16, 32, (g) => { g.fillStyle = '#f3e3b8'; g.fillRect(0, 0, 16, 32); g.fillStyle = '#d0763a'; g.fillRect(0, 22, 16, 10); }), 10, 1);
block(gK, L(kW), 10, 3.5, .1, 0, 1.75, -18); block(gK, L(kW), .1, 3.5, 30, -5, 1.75, -4); block(gK, L(kW), .1, 3.5, 30, 5, 1.75, -4);
block(gK, C('#8d5a3b'), 4, 1.1, .8, 0, .55, -16.2); block(gK, C('#c9c9c9'), 4.1, .08, .9, 0, 1.12, -16.2);
const kSign = kCan(256, 96, (g, W, H) => { g.fillStyle = '#c0392b'; g.fillRect(0, 0, W, H); txt(g, 'KANTİN', W / 2, 38, 44, '#fff', '#6b1d14', 6); g.font = '700 18px "DejaVu Sans",sans-serif'; g.fillStyle = '#ffe14a'; g.fillText('TOST · AYRAN · SİMİT', W / 2, 78); });
{ const m = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.2), new THREE.MeshBasicMaterial({ map: kSign.t })); m.position.set(0, 2.6, -17.9); gK.add(m); }
const kDum = []; const kSh = ['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#1abc9c', '#e67e22', '#34495e', '#ff7cc0'];
for (let i = 0; i < 30; i++) { const g = new THREE.Group(); gK.add(g); const sc = kSh[(i * 5) % 8]; block(g, C(['#2c3e50', '#555', '#2747a0'][i % 3]), .45, .75, .25, 0, .375, 0); block(g, C(sc), .5, .75, .25, 0, 1.125, 0);
  const aL = block(g, C(sc), .2, .7, .22, -.35, 1.15, 0), aR = block(g, C(sc), .2, .7, .22, .35, 1.15, 0); block(g, C(['#c98e6a', '#e8bf9c', '#b97f58'][i % 3]), .48, .48, .48, 0, 1.75, 0); block(g, C(['#2a1a0e', '#d8b04a', '#222', '#6b3b1f'][i % 4]), .5, .14, .5, 0, 2.0, 0); g.userData = { aL, aR }; kDum.push(g); }
const tost = block(scene, C('#d9a441'), .35, .08, .25, 0, 0, 0); hid(tost);
// creeper balonu
const bubT = kCan(256, 96, (g, W, H) => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(128, 44, 122, 40, 0, 0, 6.3); g.fill(); g.beginPath(); g.moveTo(110, 78); g.lineTo(96, 96); g.lineTo(136, 80); g.fill(); txt(g, 'ÖZÜR DİLERİM...', 128, 46, 30, '#2e7d32'); });
const bub = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubT.t, transparent: true })); scene.add(bub); hid(bub);
// uzay
const UX = 3000, gS = new THREE.Group(); gS.position.x = UX; scene.add(gS); hid(gS);
const starM = new THREE.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, transparent: true, fog: false });
{ const n = 1800, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const u = hash(i * 3 + 1) * 2 - 1, a = hash(i * 3 + 2) * 6.283, r = 600, s = Math.sqrt(1 - u * u); p[i * 3] = Math.cos(a) * s * r; p[i * 3 + 1] = u * r; p[i * 3 + 2] = Math.sin(a) * s * r; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); gS.add(new THREE.Points(g, starM)); }
const earthT = kCan(256, 128, (g, W, H) => { g.fillStyle = '#1f5fbf'; g.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { g.fillStyle = hash(i + 4) > .25 ? '#3fae3a' : '#e9d9a0'; const x = Math.floor(hash(i) * 32) * 8, y = Math.floor(16 + hash(i + 7) * 80 / 8) * 8; g.fillRect(x, y, 8 * (1 + Math.floor(hash(i + 2) * 4)), 8 * (1 + Math.floor(hash(i + 3) * 3))); } g.fillStyle = '#fff'; g.fillRect(0, 0, W, 10); g.fillRect(0, H - 10, W, 10); });
const earthM = new THREE.MeshLambertMaterial({ map: earthT.t, emissive: '#0a1a3a' });
const earth = new THREE.Mesh(new THREE.SphereGeometry(32, 40, 28), earthM); earth.position.set(0, -42, -32); gS.add(earth);
const sunT = kCan(128, 128); const sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunT.t, transparent: true, fog: false, depthWrite: false })); sun.position.set(160, 60, -260); sun.scale.setScalar(70); gS.add(sun);
const purp = new THREE.Mesh(new THREE.SphereGeometry(12, 24, 16), new THREE.MeshLambertMaterial({ color: '#a24bd8', emissive: '#2a0a3a' })); purp.position.set(-120, 30, -230); gS.add(purp);
const alT = pixTex(8, 8, (g) => { g.fillStyle = '#6fe36a'; g.fillRect(0, 0, 8, 8); g.fillStyle = '#050505'; g.fillRect(1, 2, 2, 3); g.fillRect(5, 2, 2, 3); g.fillRect(3, 6, 2, 1); });
const alS = C('#6fe36a'), alF = L(alT);
const exT = kCan(64, 64, (g, W, H) => { txt(g, '!!', 32, 34, 54, '#ff3b3b', '#fff', 6); });
const ufos = []; for (let i = 0; i < 3; i++) { const g = new THREE.Group(); gS.add(g); g.add(new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.7, .55, 24), new THREE.MeshLambertMaterial({ color: '#a7b0ba', emissive: '#1a1a22' })));
  const d = new THREE.Mesh(new THREE.SphereGeometry(1.25, 16, 10, 0, 6.283, 0, Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#bff4ff', transparent: true, opacity: .4 })); d.position.y = .25; g.add(d);
  const h = new THREE.Mesh(BOX, [alS, alS, alS, alS, alF, alS]); h.scale.setScalar(.8); h.position.y = .75; g.add(h);
  const lt = []; for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; lt.push(block(g, new THREE.MeshBasicMaterial({ color: k % 2 ? '#ffe14a' : '#ff3b3b' }), .25, .18, .25, Math.cos(a) * 2.5, -.05, Math.sin(a) * 2.5)); }
  const ex = new THREE.Sprite(new THREE.SpriteMaterial({ map: exT.t, transparent: true })); ex.position.y = 2.6; ex.scale.setScalar(1.6); g.add(ex); g.userData = { lt, ex }; ufos.push(g); }
// büyük patlama + galaksi + yeni gezegenler
const BN = 1600; const bangP = new Float32Array(BN * 3), bangD = []; const bangC = new Float32Array(BN * 3); const bcol = ['#ffe14a', '#ff5fb0', '#7fd0ff', '#b26bff', '#ffffff', '#9ccf5a', '#ff9f1a'].map(c => new THREE.Color(c));
for (let i = 0; i < BN; i++) { const u = hash(i * 5 + 1) * 2 - 1, a = hash(i * 5 + 2) * 6.283, s = Math.sqrt(1 - u * u), sp = .4 + hash(i * 5 + 3) * .9; bangD.push([Math.cos(a) * s * sp, u * sp, Math.sin(a) * s * sp]); const c = bcol[i % bcol.length]; bangC.set([c.r, c.g, c.b], i * 3); }
const bangG = new THREE.BufferGeometry(); bangG.setAttribute('position', new THREE.BufferAttribute(bangP, 3)); bangG.setAttribute('color', new THREE.BufferAttribute(bangC, 3));
const bangM = new THREE.PointsMaterial({ size: 4, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
const bang = new THREE.Points(bangG, bangM); bang.position.set(0, 0, -40); gS.add(bang);
const GN = 3200; const galP = new Float32Array(GN * 3), galC = new Float32Array(GN * 3);
for (let i = 0; i < GN; i++) { const arm = i % 3, r = Math.pow(hash(i * 7 + 1), .8) * 38 + 1, a = r * .22 + arm * 2.094 + (hash(i * 7 + 2) - .5) * .6; galP.set([Math.cos(a) * r, (hash(i * 7 + 3) - .5) * 2.4 * (1 - r / 45), Math.sin(a) * r], i * 3);
  const c = new THREE.Color().lerpColors(new THREE.Color('#fff3c0'), new THREE.Color(arm === 0 ? '#ff5fb0' : arm === 1 ? '#7fd0ff' : '#b26bff'), Math.min(1, r / 25)); galC.set([c.r, c.g, c.b], i * 3); }
const galG = new THREE.BufferGeometry(); galG.setAttribute('position', new THREE.BufferAttribute(galP, 3)); galG.setAttribute('color', new THREE.BufferAttribute(galC, 3));
const galM = new THREE.PointsMaterial({ size: 3, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
const gal = new THREE.Points(galG, galM); gal.position.set(0, -6, -60); gal.rotation.x = .45; gS.add(gal);
const newPl = [['#ff5fb0', -14, 6, -24, 3], ['#ffe14a', 16, 9, -30, 4], ['#7fd0ff', -24, -6, -36, 5], ['#9ccf5a', 22, -8, -26, 3.5], ['#ff9f1a', 4, 14, -40, 2.5]].map(([c, x, y, z, r]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshLambertMaterial({ color: c, emissive: new THREE.Color(c).multiplyScalar(.35) })); m.position.set(x, y, z); m.userData.r = r; gS.add(m); return m; });
const CAPS2 = [[0.4, 2.47, "ABDULLAH'IN AURASI SIFIRDI."], [2.52, 4.49, "AMA BUGÜN HER ŞEY DEĞİŞECEKTİ."], [4.84, 6.11, "BİRİNCİ SENARYO."], [6.16, 7.93, "HOCA ONU TAHTAYA KALDIRDI."], [7.98, 9.85, "ABDULLAH TEK KELİME ETMEDİ."], [10.0, 11.77, "SADECE OSSSSURDU 💨"], [12.02, 13.59, "HOCA 100 PUAN VERDİ."], [13.64, 15.21, "+100 AURA."], [15.56, 16.83, "İKİNCİ SENARYO."], [16.88, 19.05, "KANTİNDE 100 KİŞİLİK SIRA VARDI."], [19.1, 20.77, "ABDULLAH OSSSSURDU 💨"], [21.02, 22.49, "SIRA İKİYE AYRILDI."], [22.54, 23.91, "+1.000 AURA."], [24.26, 25.53, "ÜÇÜNCÜ SENARYO."], [25.58, 26.95, "BİR CREEPER GELDİ."], [27.0, 28.67, "ABDULLAH OSSSSURDU 💨"], [28.92, 30.79, "CREEPER ÖZÜR DİLEYİP KAÇTI."], [30.84, 32.41, "+10.000 AURA."], [32.76, 34.03, "DÖRDÜNCÜ SENARYO."], [34.08, 35.85, "ABDULLAH OTOBÜSÜ KAÇIRDI."], [35.9, 38.27, "OSSSSURDU 💨 VE OTOBÜSÜ GEÇTİ."], [38.42, 40.09, "+100.000 AURA."], [40.44, 41.71, "BEŞİNCİ SENARYO."], [41.76, 44.83, "O KADAR GÜÇLÜ OSSSSURDU 💨 Kİ UZAYA ÇIKTI."], [44.98, 46.65, "+1 MİLYON AURA."], [47.0, 48.27, "ALTINCI SENARYO."], [48.32, 50.69, "UZAYLILAR DÜNYA'YI İSTİLA EDECEKTİ."], [50.74, 52.56, "ABDULLAH OSSSSURDU 💨"], [52.81, 55.18, "UZAYLILAR GEZEGENLERİNE GERİ KAÇTI."], [55.23, 56.9, "+1 MİLYAR AURA."], [57.25, 58.52, "YEDİNCİ SENARYO."], [58.67, 60.14, "EVREN SONA ERİYORDU."], [60.39, 63.26, "ABDULLAH SON GÜCÜYLE OSSSSURDU 💨"], [64.01, 65.68, "VE YENİ BİR EVREN DOĞDU."], [65.93, 67.3, "AURA SONSUZ."], [67.55, 69.22, "İŞTE GERÇEK AURA BUDUR."]];

const FT = [[10.46, 1.0], [19.56, .9], [27.46, .9], [35.96, 1.0], [42.62, .9], [51.3, .95], [61.55, 1.4]];
const AUR = [[13.64, 100], [22.54, 1100], [30.84, 11100], [38.42, 111100], [44.98, 1111100], [55.23, 1001111100]];
const SC = [[4.84, 1], [15.56, 2], [24.26, 3], [32.76, 4], [40.44, 5], [47.0, 6], [57.25, 7]];
const GOLD = '#ffd84a', GRN = '#9ccf5a';
const STAMPS2 = [[10.5, 'OSSSSS 💨', GRN], [11.35, 'x = 5 ✅', '#58ff3a'], [12.1, '100 PUAN 💯', '#ff3b3b'], [13.7, '+100 AURA', GOLD], [19.6, 'OSSSSS 💨', GRN], [21.1, 'İKİYE AYRILDI 🌊', '#7fd0ff'], [22.6, '+1.000 AURA', GOLD],
  [26.0, 'TSSSSS... 💣', '#ff3b3b'], [27.5, 'OSSSSS 💨', GRN], [29.0, 'PARDON 🙏', GRN], [30.9, '+10.000 AURA', GOLD], [36.0, 'OSSSSS JET 💨🚀', GRN], [37.0, 'GEÇTİ 🚌💨', GOLD], [38.5, '+100.000 AURA', GOLD],
  [42.65, 'OSSSSS 🚀', GRN], [43.9, 'UZAY 🌍', '#7fd0ff'], [45.05, '+1.000.000 AURA', GOLD], [48.4, 'İSTİLA 👽', '#6fe36a'], [51.35, 'OSSSSS 💨', GRN], [53.0, 'KAÇTILAR 🛸', '#7fd0ff'], [55.3, '+1.000.000.000 AURA', GOLD],
  [58.8, 'EVREN BİTİYOR ⚠️', '#ff3b3b'], [61.6, 'OSSSSSSSSSSS 💨', GRN], [64.1, 'BÜYÜK PATLAMA 💥', GOLD], [66.0, 'AURA ∞', GOLD]];
const fmtN = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-4);
  if (CARD !== null) return renderCard(t);
  el.title.style.top = ''; el.small.style.top = ''; el.title.style.fontSize = ''; el.title.style.transform = ''; el.title.style.color = ''; el.small.style.fontSize = '';
  all.forEach(c => { c.reset(); c.root.rotation.order = 'YXZ'; c.root.quaternion.identity(); c.root.scale.setScalar(c === osman ? 1.1 : c === usta ? 1.15 : c === hoca ? 1.13 : c === doc ? 1.05 : 1); c.head.rotation.set(0, 0, 0); c.root.visible = false; c.body.rotation.set(0, 0, 0); }); parts.forEach(m => m.visible = false);
  sen.body.children[0].scale.set(1, 1, 1);
  big.visible = false; heli.forEach(m => m.visible = false); heliStr.visible = false; pool.visible = false;
  G.forEach(g => g.visible = false); room.visible = false; gM.visible = false; gO.visible = false; G2.visible = false; G2.position.set(OX, 0, 0); bus.visible = false;
  drops.forEach(m => m.visible = false); splats2.forEach(m => m.visible = false); geyser.forEach(m => m.visible = false); pipeSegs.forEach(([m, j]) => { m.visible = false; j.visible = false; }); tipCap.visible = false; flood.visible = false; vPipe.forEach(m => m.visible = false); tramp.visible = false; clouds.forEach(m => m.visible = false);
  amb.visible = false; heliG.visible = false; rope.visible = false; kit.visible = false; simit.visible = false; tube.visible = false; ambGlow.intensity = 0; pink.intensity = 0; glow.visible = false; auraP.forEach(m => m.visible = false);
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.15) contrast(1.06)';
  shades.visible = false; creeper.position.set(0, 0, 0); creeper.rotation.set(0, 0, 0); creeper.scale.setScalar(1); crH.rotation.set(0, 0, 0); crLegs.forEach(l => l.rotation.set(0, 0, 0));
  const A = sen; A.root.visible = true; const f8 = Math.floor(t * 8);
  const fartAt = (src, back, i, bigF, n = 24) => { const [ft, fd] = FT[i]; puffs(t, src, back, ft, fd + 1.4, n, i * 8, bigF); };
  const ringsAt = (i, p, sc, vert) => { const e = t - FT[i][0]; if (e < 0 || e > 2) return; rings.forEach((r, k) => { const ee = e * .9 + k * .12; if (ee > 1) return; r.visible = true; r.material.color.set(GRN); if (vert) r.rotation.set(0, 0, 0); else r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(p); if (vert) r.position.z -= ee * sc * .6; r.scale.setScalar(.4 + ee * sc); r.material.opacity = .8 * (1 - ee); }); };
  const inF = i => t > FT[i][0] && t < FT[i][0] + FT[i][1];
  // ---- SAHNELER ----
  if (t < 15.5) { // GİRİŞ + 1) TAHTA
    G[0].visible = true; lights('#cfe0ff', null, .85, .8, V3(CX + 3, 8, 6), V3(CX, 0, 0)); aBoard(t < 11.3 ? 0 : 1); beam.visible = false;
    const st = [[0, 0], [1, 1], [2, 2]]; st.forEach(([e, s]) => { const c = extras[e], [x, z] = SEATS[s]; c.root.visible = true; c.root.position.set(CX + x, .03, z + .6); c.root.rotation.y = Math.PI; c.sit(); c.face(t > 10.6 && t < 13.6 ? 'shock' : 'happy'); if (t > 13.6) { c.armL.rotation.x = c.armR.rotation.x = -2.6 + Math.sin(t * 14 + e) * .35; c.face('happy'); } });
    hoca.root.visible = true; hoca.root.position.set(CX - 2.4, 0, -3.1); hoca.root.rotation.y = .35; hoca.face(t < 10.6 ? 'angry' : t < 12 ? 'shock' : 'happy');
    if (t < 4.8) { const [x, z] = SEATS[3]; A.root.position.set(CX + x, .03, z + .6); A.root.rotation.y = Math.PI; A.sit(); A.face(t < 2.5 ? 'scared' : 'angry'); A.head.rotation.x = t < 2.5 ? .35 : 0;
      if (t < 2.5) { cam.set(CX + 1.1, 1.45, -.4); look.set(CX + 1.6, 1.15, 1.8); fov = 50; filt = 'grayscale(.75) contrast(1.05)'; } else { const k = eo(seg(t, 2.5, 4.3)); cam.set(CX + 1.6 - .3 * k, 1.5, lerp(-.4, .35, k)); look.set(CX + 1.6, 1.35, 1.8); fov = 50; } }
    else { const bp = V3(CX + .3, 0, -4.15);
      if (t < 7.6) { const k = seg(t, 5.2, 7.4); A.root.position.set(lerp(CX, bp.x, k), 0, lerp(0, bp.z, k)); A.root.rotation.y = k < 1 ? Math.PI : 0; if (k > 0 && k < 1) A.walk(t); A.face('scared'); hoca.armR.rotation.x = -1.6; hoca.armR.rotation.z = .3; hoca.face('angry'); }
      else { A.root.position.copy(bp); A.root.rotation.y = 0; A.face(t < 10.3 ? 'sneaky' : t < 13.6 ? 'relaxed' : 'happy'); }
      A.root.updateMatrixWorld(true); fartAt(A.root.localToWorld(V3(0, .8, -.3)), V3(0, .3, -1), 0, 1.1); if (inF(0)) shk = .03;
      if (t > 11.95 && t < 13.6) { hoca.root.rotation.y = 0; hoca.armL.rotation.x = hoca.armR.rotation.x = -2.9; sign100.visible = true; const hp = hoca.headPos(); const k = easeOutBack(seg(t, 12.0, 12.3)); sign100.position.copy(hp).add(V3(0, .55, .25)); sign100.scale.setScalar(k); sign100.rotation.set(0, 0, 0); }
      if (t > 13.6) { A.root.updateMatrixWorld(true); aura(t, A.root.position, eo(seg(t, 13.6, 14.0)) * .55); A.armR.rotation.x = -2.8; }
      if (t < 5.9) { cam.set(CX + 4.5, 2.6, 4.3); look.set(CX - .3, 1.2, -2.5); fov = 60; }
      else if (t < 7.9) { cam.set(CX + 3.6, 2.0, 1.6); look.set(CX - .8, 1.3, -3.0); fov = 58; }
      else if (t < 11.95) { cam.set(CX + 1.3, 1.6, -.6); look.set(CX + .2, 1.6, -4.4); fov = t < 10.3 ? 50 : 58; }
      else if (t < 13.6) { cam.set(CX - 1.5, 2.0, -.6); look.set(CX - 2.4, 2.3, -3.1); fov = 52; }
      else if (t < 14.6) { cam.set(CX + 1.0, 1.75, -1.7); look.set(CX + .3, 1.45, -4.2); fov = 56; }
      else { cam.set(CX + .6, 2.2, -3.6); look.set(CX, .9, 1.4); fov = 62; } } }
  else if (t < 24.2) { // 2) KANTİN
    gK.visible = true; lights('#f3e3b8', null, .9, .7, V3(KX + 3, 9, 4), V3(KX, 0, -6)); extras[3].root.visible = true; extras[3].root.position.set(KX, 0, -17.1); extras[3].face(t < 22.5 ? 'shock' : 'happy');
    kDum.forEach((g, i) => { g.visible = true; const d = (29 - i) * .035, k = eo(seg(t, 21.0 + d, 21.55 + d)), side = i % 2 ? 1 : -1; g.position.set(side * (1.3 + hash(i) * .9) * k + (hash(i + 1) - .5) * .15 * (1 - k), 0, -14.5 + i * .68); g.rotation.set(0, Math.PI - side * 1.2 * k, 0); g.rotation.z = -side * .18 * k;
      const sh = t > 19.7 && t < 21.2 ? Math.sin(t * 30 + i) * .06 : 0; g.position.x += sh; g.userData.aL.rotation.x = g.userData.aR.rotation.x = 0; if (t > 19.9) { g.userData.aL.position.set(-.35, 1.15, 0); g.userData.aR.position.set(.35, 1.15, 0); } });
    let az = 6.0; if (t > 21.2) az = lerp(6.0, -15.2, eo(seg(t, 21.2, 22.7)));
    A.root.position.set(KX, 0, az); A.root.rotation.y = Math.PI; A.face(t < 19.4 ? 'scared' : t < 21.2 ? 'sneaky' : 'happy'); if (t > 21.2 && t < 22.7) A.walk(t, 14, .9);
    A.root.updateMatrixWorld(true); fartAt(A.root.localToWorld(V3(0, .8, -.3)), V3(0, .25, 1), 1, 1.6); if (inF(1)) shk = .03;
    if (t < 19.0) { cam.set(KX + 2.8, 3.2, 10.8); look.set(KX, 1.0, -7); fov = 55; }
    else if (t < 21.0) { cam.set(KX + 2.7, 1.6, 8.6); look.set(KX, 1.2, 5.2); fov = 56; }
    else if (t < 22.6) { cam.set(KX, 6.5, az + 7.5); look.set(KX, .5, az - 6); fov = 62; }
    else { cam.set(KX + 1.6, 1.9, -12.3); look.set(KX, 1.4, -15.2); fov = 55; faceTo(A, cam.x, cam.z); A.armR.rotation.x = -2.7; A.root.updateMatrixWorld(true); tost.visible = true; tost.position.copy(A.armR.localToWorld(V3(0, -.75, 0))); aura(t, A.root.position, eo(seg(t, 22.54, 22.9)) * .65); } }
  else if (t < 32.7) { // 3) CREEPER
    G[3].visible = true; lights('#8fd0ff', null, .9, .9, V3(FX + 5, 10, 6), V3(FX, 0, 0)); creeper.visible = true;
    const AP = V3(FX, 0, 2); A.root.position.copy(AP);
    let cz = lerp(-11, -2.2, seg(t, 24.4, 26.9)); const walking = t > 24.4 && t < 26.9; let run = 0;
    if (t > 29.7) { run = seg(t, 29.9, 31.2); cz = lerp(-2.2, -16, run * run); }
    creeper.position.set(0, 0, cz); if (walking || (t > 29.9 && t < 31.3)) crLegs.forEach((l, i) => l.rotation.x = Math.sin(t * (run ? 18 : 10)) * .5 * (i % 3 ? 1 : -1));
    if (t > 25.9 && t < 27.5) { const s = 1 + Math.abs(Math.sin(t * 9)) * .12 * seg(t, 25.9, 26.6); creeper.scale.set(s, 1 + (s - 1) * .5, s); }
    if (t > 28.9 && t < 29.9) { const k = Math.sin(seg(t, 28.9, 29.8) * Math.PI); crH.rotation.x = .5 * k; creeper.rotation.x = .2 * k; bub.visible = true; bub.position.set(FX + .9, 2.7, cz); bub.scale.set(2.4, .9, 1); }
    if (t > 29.9) creeper.rotation.y = Math.PI;
    const turned = t > 27.05 && t < 30.8; A.root.rotation.y = turned ? 0 : Math.PI; if (t > 30.8) A.root.rotation.y = 0;
    A.face(t < 27.0 ? 'scared' : t < 28.4 ? 'sneaky' : 'happy'); A.root.updateMatrixWorld(true); fartAt(A.root.localToWorld(V3(0, .8, -.3)), V3(0, .25, -1), 2, 1.5); if (inF(2)) shk = .03;
    if (t < 25.55) { cam.set(FX + 4.5, 2.6, 7.5); look.set(FX, 1.0, -3); fov = 58; }
    else if (t < 27.0) { cam.set(FX + .9, 1.9, 4.4); look.set(FX, 1.0, -3); fov = 55; }
    else if (t < 28.85) { cam.set(FX + 4.6, 1.5, .1); look.set(FX, 1.0, -.2); fov = 56; }
    else if (t < 30.8) { cam.set(FX + 1.6, 1.7, 1.2); look.set(FX + .2, 1.2, -4); fov = 56; }
    else { cam.set(FX + .5, 1.7, 4.6); look.set(FX, 1.3, 2); fov = 54; A.armR.rotation.x = -2.8; aura(t, A.root.position, eo(seg(t, 30.84, 31.2)) * .75); } }
  else if (t < 43.75) { // 4) OTOBÜS + 5) KALKIŞ
    G2.visible = true; lights('#9fd3ff', null, .9, .9, V3(OX + 30, 30, 20), V3(OX, 0, 0)); G2.add(bus); bus.visible = true; bus.rotation.y = -Math.PI / 2;
    const bx = 24 + 50 * (t < 34.1 ? 0 : (k => k * k * (3 - 2 * k))(seg(t, 34.1, 39.4))); bus.position.set(t < 40.3 ? bx : 74, 0, 6);
    if (t < 35.9) { const k = seg(t, 34.1, 35.6); A.root.position.set(OX + 12 + 10 * k, 0, 6.2); A.root.rotation.y = Math.PI / 2; if (k > 0 && k < 1) A.walk(t, 15, 1.0); A.face(t < 34.1 ? 'happy' : 'scared');
      if (t < 34.0) { cam.set(OX + 6, 2.2, 14); look.set(OX + 20, 1.4, 6); fov = 58; } else { cam.set(A.root.position.x - 5, 1.8, 11.5); look.set(A.root.position.x + 4, 1.3, 6); fov = 58; } }
    else if (t < 37.4) { const k = eo(seg(t, 36.0, 37.2)), x = OX + 22 + 58 * k, y = 1.0 + Math.sin(seg(t, 36.0, 37.3) * Math.PI) * .9; A.face(t < 36.0 ? 'sneaky' : 'happy');
      if (t < 36.0) { A.root.position.set(OX + 22, 0, 6.2); A.root.rotation.y = Math.PI / 2; } else { poseQ(A, V3(x, y, 6.2), Math.PI / 2, Math.PI / 2, 0, .9); A.armL.rotation.x = A.armR.rotation.x = -3.0; }
      A.root.updateMatrixWorld(true); const src = A.root.localToWorld(V3(0, .8, -.3)); fartAt(t < 36.0 ? src : V3(x - 1.0, y, 6.2), V3(-1, .1, 0), 3, 1.3, 26); if (inF(3)) shk = .03;
      cam.set(Math.max(OX + 18, (t < 36.0 ? OX + 22 : x) - 6), 2.0, 13); look.set((t < 36.0 ? OX + 22 : x) + 1, 1.3, 6); fov = 60; }
    else { A.root.position.set(OX + 80, 0, 6.2); A.root.rotation.y = -Math.PI / 2 + .9; A.face('happy');
      if (t < 41.7) { cam.set(OX + 84, 1.8, 11); look.set(OX + 76, 1.4, 6); fov = 58; if (t > 38.4 && t < 40.4) { A.armR.rotation.x = -2.8; aura(t, A.root.position, eo(seg(t, 38.42, 38.8)) * .85); } }
      else { A.root.rotation.y = 0; const k = seg(t, 42.7, 43.7), up = 60 * k * k; A.root.position.y = up; A.face(t < 42.62 ? 'angry' : 'happy'); if (t < 42.62) { A.root.position.y = -.25; A.legL.rotation.x = A.legR.rotation.x = -.6; A.body.rotation.x = .25; A.root.position.x += Math.sin(t * 60) * .02; } else { A.armL.rotation.x = A.armR.rotation.x = -3.0; }
        A.root.updateMatrixWorld(true); fartAt(A.root.localToWorld(V3(0, .8, -.2)), V3(0, -1, .15), 4, 1.8, 26); ringsAt(4, V3(OX + 80, .3, 6.2), 14, false); if (inF(4)) shk = .06;
        cam.set(OX + 80, 1.2, 12.5); look.set(OX + 80, 1.4 + up * .85, 6.2); fov = 62; } } }
  else { // UZAY: 5) 6) 7)
    gS.visible = true; const end = seg(t, 58.6, 60.4), reb = t > 63.1; lights('#02030a', null, .7, 1.3, V3(UX + 160, 60, -260), V3(UX, 0, 0));
    starM.opacity = reb ? seg(t, 63.3, 64.5) : 1 - end * .92; earth.rotation.y = t * .05; earth.scale.setScalar(reb ? 0.0001 : 1 - end * .85); earth.visible = !reb || t < 63; purp.visible = t < 58.6; earthM.emissive.set(end > .3 ? '#1a0505' : '#0a1a3a');
    sunT.draw(reb ? 'n' : end > .2 ? 'r' : 'y', (g, W, H) => { g.clearRect(0, 0, W, H); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); const c = reb ? '255,240,200' : end > .2 ? '255,70,40' : '255,230,120'; gr.addColorStop(0, `rgba(${c},1)`); gr.addColorStop(.3, `rgba(${c},.85)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(0, 0, W, H); });
    sun.scale.setScalar(reb ? 0.001 : 70 * (1 - end * .8));
    ufos.forEach(u => u.visible = false); bang.visible = false; gal.visible = false; newPl.forEach(m => m.visible = false);
    const AC = V3(UX, 0, 0);
    if (t < 47.0) { // 5) uzayda
      const rise = 1 - eo(seg(t, 43.75, 45.0)); A.root.position.set(UX, -1 - rise * 6, 0); A.face('happy'); A.armL.rotation.x = A.armR.rotation.x = t < 45.0 ? -3.0 : -2.8; A.legL.rotation.x = .2; A.legR.rotation.x = -.2;
      A.root.updateMatrixWorld(true); if (t < 45.3) fartAt(A.root.localToWorld(V3(0, .8, -.2)), V3(0, -1, .15), 4, 1.8, 26);
      if (t > 45.0) { A.armL.rotation.z = -.4; A.root.rotation.y = Math.sin(t * 1.2) * .2; aura(t, A.root.position, eo(seg(t, 44.98, 45.4)) * .9); }
      if (t < 45.0) { cam.set(UX + 2.5, 3.0, 9); look.set(UX, -1.5, -4); } else { cam.set(UX + 1.6, .9, 5.6); look.set(UX, .2, -2); } fov = 58; }
    else if (t < 57.2) { // 6) uzaylılar
      A.root.position.set(UX, -1, 0); A.legL.rotation.x = .2; A.legR.rotation.x = -.2; const back = t > 50.6 && t < 55.2; A.root.rotation.y = back ? 0 : Math.PI;
      A.face(t < 50.6 ? 'shock' : t < 52.8 ? 'sneaky' : 'happy');
      ufos.forEach((u, i) => { u.visible = true; const tgt = V3(-6 + i * 5, 2.5 + (i % 2) * 2, -15 - i * 2), far = V3(-60 + i * 30, 25 + i * 6, -220); const k = eo(seg(t, 47.0, 50.6)), fl2 = seg(t, 52.6 + i * .15, 54.6 + i * .15);
        u.position.copy(far).lerp(tgt, k); if (fl2 > 0) u.position.copy(tgt).lerp(purp.position, fl2 * fl2); u.scale.setScalar(1 - fl2 * .9); u.rotation.set(.15 * Math.sin(t * 3 + i), t * (fl2 > 0 ? 14 : 2), .1 * Math.cos(t * 2 + i)); u.userData.ex.visible = t > 51.6 && fl2 < .6; u.userData.lt.forEach((m, j) => m.visible = (j + f8) % 2 === 0); });
      A.root.updateMatrixWorld(true); fartAt(A.root.localToWorld(V3(0, .8, -.3)), V3(0, .1, -1), 5, 7, 26); ringsAt(5, V3(UX, -.2, -.5), 18, true); if (inF(5)) shk = .05;
      if (t > 47.0 && t < 50.6 && f8 % 4 < 2) { fl = .08; fcol = '#ff0000'; }
      if (t < 48.3) { cam.set(UX + 9, 3, 12); look.set(UX - 3, 0, -14); fov = 60; }
      else if (t < 50.6) { cam.set(UX + 2.2, 2.2, 6.5); look.set(UX - 2, 2.5, -26); fov = 55; }
      else if (t < 52.7) { cam.set(UX + 14, 4, -4); look.set(UX - 2, 1.5, -16); fov = 60; }
      else if (t < 55.2) { cam.set(UX + 1.8, 2.4, 6.0); look.set(UX - 8, 6, -40); fov = 56; }
      else { A.root.rotation.y = Math.sin(t * 1.2) * .2; A.armR.rotation.x = -2.8; aura(t, A.root.position, eo(seg(t, 55.23, 55.6))); cam.set(UX + .4, .9, 5.2); look.set(UX, .6, 0); fov = 56; } }
    else { // 7) evren
      A.root.position.set(UX, -1, 0); A.root.rotation.y = 0; A.legL.rotation.x = .2; A.legR.rotation.x = -.2;
      A.face(t < 60.3 ? 'scared' : t < 61.55 ? 'angry' : t < 63.1 ? 'relaxed' : 'happy');
      if (t > 60.3 && t < 61.6) { A.legL.rotation.x = A.legR.rotation.x = -1.2; A.body.rotation.x = .3; A.armL.rotation.x = A.armR.rotation.x = -.9; A.root.position.x += Math.sin(t * 70) * .02; shk = .02; }
      A.root.updateMatrixWorld(true); fartAt(A.root.localToWorld(V3(0, .8, -.3)), V3(0, .15, -1), 6, 5, 28); ringsAt(6, V3(UX, -.2, -.5), 26, true); if (inF(6)) shk = .1;
      if (reb) { const e = t - 63.1; bang.visible = true; bangM.opacity = 1 - seg(t, 65.0, 67.0); const r = 70 * (1 - Math.pow(1 - clamp(e / 2.2), 3)); for (let i = 0; i < BN; i++) { const d = bangD[i]; bangP[i * 3] = d[0] * r; bangP[i * 3 + 1] = d[1] * r; bangP[i * 3 + 2] = d[2] * r; } bangG.attributes.position.needsUpdate = true;
        gal.visible = true; galM.opacity = seg(t, 63.8, 65.2); gal.rotation.y = t * .25; gal.scale.setScalar(.3 + .7 * eo(seg(t, 63.6, 65.4)));
        newPl.forEach((m, i) => { const k = easeOutBack(seg(t, 64.1 + i * .22, 64.5 + i * .22)); m.visible = k > 0; m.scale.setScalar(m.userData.r * Math.max(.001, k)); m.rotation.y = t; });
        A.armL.rotation.x = A.armR.rotation.x = -2.8; A.armL.rotation.z = -.5; A.armR.rotation.z = .5; if (t > 65.9) { shades.visible = true; aura(t, A.root.position, eo(seg(t, 65.93, 66.3)) * 1.2); A.face('sneaky'); } }
      if (t < 58.6) { cam.set(UX + 9, 3, 14); look.set(UX - 2, -6, -20); fov = 60; }
      else if (t < 60.35) { const k = seg(t, 58.6, 60.35); cam.set(UX + 9 + k * 4, 3 + k * 2, 14 + k * 6); look.set(UX, -3, -10); fov = 60; filt = `saturate(${1 - k * .6}) contrast(1.06)`; }
      else if (t < 61.55) { cam.set(UX + .5, .9, 3.0); look.set(UX, .7, 0); fov = 54; filt = 'saturate(.5) contrast(1.1)'; }
      else if (t < 63.1) { const k = eo(seg(t, 61.55, 62.6)); cam.set(UX + 1 + k * 7, 1.2 + k * 2, 4 + k * 10); look.set(UX, 0, -3); fov = 60; }
      else if (t < 65.9) { cam.set(UX + 2.0, 1.6, 7.5); look.set(UX, .8, -12); fov = 62; }
      else if (t < 67.5) { cam.set(UX + .5, .9, 4.4); look.set(UX, .7, 0); fov = 54; }
      else { const a = (t - 67.5) * .35; cam.set(UX + Math.sin(a) * 6, 1.6, Math.cos(a) * 6); look.set(UX, .4, 0); fov = 60; } } }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .05; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0;
  // aura sayacı
  let av = 0, pulse = 0; AUR.forEach(([a, v], i) => { if (t >= a) { const prev = i ? AUR[i - 1][1] : 0, k = eo(seg(t, a, a + .9)); av = lerp(prev, v, k); if (t < a + .9) pulse = 1 - seg(t, a, a + .9); } });
  el.aura.style.opacity = t < 69.2 ? 1 : 0; el.aura.querySelector('small').textContent = 'AURA'; setHTML(el.auraV, t > 65.93 ? '∞' : fmtN(av)); el.aura.style.transform = `scale(${1 + pulse * .35 + (t > 65.93 ? .25 + .08 * Math.sin(t * 8) : 0)})`; el.aura.style.transformOrigin = 'top right';
  const cap = timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.opacity = cap ? 1 : 0; el.cap.style.color = /OSSSS/.test(cap) ? GRN : /SENARYO/.test(cap) ? '#ffb84a' : /^\+|SONSUZ/.test(cap) ? GOLD : '#fff';
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  const scT = SC.find(([a]) => t >= a && t < a + 1.0);
  if (t < 2.4) { setHTML(el.title, 'İŞTE GERÇEK<br>AURA BUDUR 🗿'); setHTML(el.small, '7 SENARYO · HER BİRİ DAHA ABSÜRT'); el.title.style.fontSize = '7.5cqw'; el.title.style.top = '28%'; el.small.style.top = '52%'; el.title.style.opacity = seg(t, .1, .4) * (1 - seg(t, 2.1, 2.4)); el.small.style.opacity = el.title.style.opacity; }
  else if (scT) { const o = seg(t, scT[0], scT[0] + .12) * (1 - seg(t, scT[0] + .8, scT[0] + 1.0)); setHTML(el.title, scT[1] + '. SENARYO'); setHTML(el.small, 'ABSÜRTLÜK ' + '🔥'.repeat(scT[1])); el.title.style.fontSize = '8cqw'; el.title.style.top = '30%'; el.small.style.top = '46%'; el.title.style.color = '#ffb84a'; el.title.style.opacity = o; el.small.style.opacity = o; }
  else if (t > 67.5 && t < 69.3) { setHTML(el.title, 'İŞTE GERÇEK<br>AURA BUDUR'); setHTML(el.small, ''); el.title.style.fontSize = '8cqw'; el.title.style.top = '26%'; el.title.style.color = GOLD; el.title.style.opacity = seg(t, 67.55, 67.8); el.small.style.opacity = 0; }
  else if (t < 69.3) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'İŞTE GERÇEK<br>AURA BUDUR 🗿'); setHTML(el.small, 'tahta ✓ · kantin ✓ · creeper ✓ · otobüs ✓ · uzay ✓ · uzaylılar ✓ · evren ✓<br>AURA: ∞'); el.title.style.fontSize = '7.5cqw'; el.title.style.top = '38%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4.4cqw' : '2.6cqw'; el.title.style.color = GOLD; el.title.style.opacity = seg(t, 69.4, 69.8); el.small.style.opacity = seg(t, 69.9, 70.3); }
  if (t > 69.2) canvas.style.filter = filt + ` brightness(${1 - .65 * seg(t, 69.2, 69.6)})`;
  if (t < .3) { fl = 1 - t / .3; fcol = '#000'; }
  FT.forEach(([a], i) => { if (t > a && t < a + .3) { fl = Math.max(fl, (i === 6 ? .3 : .4) * (1 - (t - a) / .3)); fcol = '#c8ffb0'; } });
  if (t > 62.5 && t < 63.1) { fl = Math.max(fl, seg(t, 62.5, 63.05)); fcol = '#ffffff'; } if (t >= 63.1 && t < 63.9) { fl = 1 - seg(t, 63.1, 63.9); fcol = '#ffffff'; }
  if (t > 43.55 && t < 43.95) { fl = Math.max(fl, 1 - Math.abs(t - 43.75) / .2); fcol = '#ffffff'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
