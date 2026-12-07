// --- ABDULLAH İNTERNET MEMELERİ ---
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
// tahta 67
function iBoard() { if (scrKey === 'i67') return; scrKey = 'i67'; const g = scrG; g.fillStyle = '#1f4d36'; g.fillRect(0, 0, 512, 288); g.strokeStyle = '#8a6a3a'; g.lineWidth = 14; g.strokeRect(0, 0, 512, 288); txt(g, '6 7', 256, 150, 190, '#f4f4ea'); scrT.needsUpdate = true; }
// monitör: trendler
function iMon(t) { const s = roomMon, f = Math.floor(t * 3); const key = 'tr' + f; if (s.key === key) return; s.key = key; const g = s.g, W = 256, H = 160; g.fillStyle = '#10131c'; g.fillRect(0, 0, W, H); g.fillStyle = '#ff3b5c'; g.fillRect(0, 0, W, 24); txt(g, 'TRENDLER', W / 2, 13, 16, '#fff');
  ['#67', '#aurafarming', '#mewing', '#npc', '#dramatikzoom', '#sigma'].forEach((h, i) => { const y = 38 + i * 20 - (f % 2); g.fillStyle = i % 2 ? '#1a2030' : '#151a26'; g.fillRect(6, y - 9, W - 12, 18); g.textAlign = 'left'; g.font = '700 12px "DejaVu Sans",sans-serif'; g.fillStyle = '#7fd0ff'; g.fillText(h, 14, y); g.textAlign = 'right'; g.fillStyle = '#ffd84a'; g.fillText((9.9 - i * 1.3).toFixed(1) + 'M', W - 14, y); }); s.tex.needsUpdate = true; }
const mjl = new THREE.PointLight('#b26bff', 0, 8, 1.4); mjl.position.set(1.2, 2.2, 1.5); room.add(mjl);
// çene
const jaw = block(sen.head, C('#c98e6a'), .5, .14, .5, 0, -.04, .02); hid(jaw);
// tekne + deniz
const BX = 4000, gB = new THREE.Group(); gB.position.x = BX; scene.add(gB); hid(gB);
const watT = rep(pixTex(16, 16, (g, w, h) => { noisy(g, w, h, [40, 120, 190], 18); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(2, 5, 5, 1); g.fillRect(9, 12, 5, 1); }), 160, 80);
block(gB, L(watT), 800, .1, 400, 300, -.05, 0);
for (let i = 0; i < 14; i++) { const x = -40 + i * 34 + hash(i) * 10, z = -38 - hash(i + 2) * 20, w = 10 + hash(i + 4) * 14; block(gB, C('#d9c48a'), w + 2, 1, 8, x, .3, z); block(gB, C('#4f9a3a'), w, 2 + hash(i + 6) * 3, 6, x, 1.5, z); [0, 1].forEach(k => { const tx = x - w / 3 + k * w / 2; block(gB, C('#6b4a2b'), .5, 4, .5, tx, 3, z + 2); block(gB, C('#2f7d32'), 2.6, 1.6, 2.6, tx, 5.2, z + 2); }); }
const boat = new THREE.Group(); gB.add(boat);
const wood = L(planks([122, 78, 40])); block(boat, wood, 7, .45, 1.2, 0, .12, 0); block(boat, wood, 1.2, .4, .8, 3.9, .18, 0); block(boat, wood, .6, .35, .45, 4.7, .26, 0); block(boat, C('#5a3517'), 7.2, .18, .12, 0, .42, .6); block(boat, C('#5a3517'), 7.2, .18, .12, 0, .42, -.6);
block(boat, C('#d8d8d8'), .2, .2, 1.2, -1.8, .4, 0); block(boat, C('#d8d8d8'), .2, .2, 1.2, -.6, .4, 0); block(boat, C('#d8d8d8'), .2, .2, 1.2, .6, .4, 0);
const pads = [-1.8, -.6, .6].map(x => { const g = new THREE.Group(); g.position.set(x + .25, .95, 0); boat.add(g); block(g, C('#8a5a2a'), .08, .08, 3.0, 0, 0, 0); block(g, C('#8a5a2a'), .35, .05, .5, 0, 0, 1.6); block(g, C('#8a5a2a'), .35, .05, .5, 0, 0, -1.6); return g; });
const wake = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(BOX, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .8 })); scene.add(m); wake.push(hid(m)); }
// NPC etiketi + diyalog
const npcT = kCan(256, 64, (g, W, H) => { g.fillStyle = 'rgba(0,0,0,.7)'; g.fillRect(0, 8, W, 48); g.font = '700 26px "DejaVu Sans Mono",monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#58ff3a'; g.fillText('[NPC] Abdullah', W / 2, 33); });
const npcL = new THREE.Sprite(new THREE.SpriteMaterial({ map: npcT.t, transparent: true, depthTest: false })); npcL.renderOrder = 5; scene.add(npcL); hid(npcL);
const dlgT = kCan(512, 128); const dlg = new THREE.Sprite(new THREE.SpriteMaterial({ map: dlgT.t, transparent: true, depthTest: false })); dlg.renderOrder = 6; scene.add(dlg); hid(dlg);
// rüzgar yaprakları
const leaves = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(BOX, new THREE.MeshBasicMaterial({ color: ['#c8a46a', '#8a6a3a', '#d9d9d9', '#a6783a'][i % 4] })); scene.add(m); leaves.push(hid(m)); }
const CAPS2 = [[0.4, 3.97, "ABDULLAH İNTERNETİN BÜTÜN MEMELERİNİ DENEMEYE KARAR VERDİ."], [4.32, 6.09, "BİRİNCİ MEME: 67."], [6.24, 8.51, "ABDULLAH ELLERİYLE 67 YAPTI."], [8.56, 10.93, "BÜTÜN SINIF \"67\" DİYE BAĞIRDI."], [10.98, 11.95, "HOCA BİLE."], [12.4, 14.37, "İKİNCİ MEME: AURA FARMİNG."], [14.52, 16.89, "ABDULLAH TEKNENİN UCUNDA DANS ETTİ."], [16.94, 19.21, "TEKNE SADECE AURAYLA GİTTİ."], [19.66, 21.23, "ÜÇÜNCÜ MEME: MEWİNG."], [21.38, 23.15, "ABDULLAH ÇENESİNİ SIKTI."], [23.2, 24.67, "ÇENESİ KARE OLDU."], [24.72, 26.09, "ZATEN KAREYDİ."], [26.54, 28.51, "DÖRDÜNCÜ MEME: NPC MODU."], [28.66, 31.23, "ABDULLAH AYNI CÜMLEYİ 100 KERE SÖYLEDİ."], [31.28, 32.35, "\"MERHABA YOLCU.\""], [32.5, 33.67, "\"MERHABA YOLCU.\""], [34.12, 35.99, "BEŞİNCİ MEME: DRAMATİK ZOOM."], [36.14, 37.51, "KAMERA YAKLAŞTI."], [37.76, 38.73, "YAKLAŞTI."], [39.08, 40.75, "BİRAZ FAZLA YAKLAŞTI."], [41.2, 43.37, "ALTINCI MEME: SİGMA YÜRÜYÜŞÜ."], [43.52, 44.59, "AĞIR ÇEKİM."], [44.84, 45.91, "FONK MÜZİK."], [46.16, 47.03, "RÜZGAR."], [47.58, 48.55, "VE SON MEME:"], [48.7, 50.87, "ABDULLAH HEPSİNİ AYNI ANDA YAPTI."], [51.42, 54.79, "VE ÖYLE BİR OSSSSURDU 💨 Kİ İNTERNET ÇÖKTÜ."], [55.54, 58.21, "İNTERNET MEMELERİNİ SEVEN ARKADAŞINA GÖNDER."]];

const FART = 51.88;
const MT = [[4.32, 1, '6 7 🤲'], [12.4, 2, 'AURA FARMING 🛶'], [19.66, 3, 'MEWING 🤫'], [26.54, 4, 'NPC MODU 🤖'], [34.12, 5, 'DRAMATİK ZOOM 🔍'], [41.2, 6, 'SİGMA YÜRÜYÜŞÜ 🗿'], [47.58, 7, 'HEPSİ BİRDEN 💥']];
const STAMPS2 = [[8.62, '6️⃣7️⃣ !!!', '#ffd84a'], [11.0, 'HOCA BİLE 😐', '#ffffff'], [17.0, 'SADECE AURA 🛶💨', '#ffd84a'], [23.2, 'KARE ÇENE 🟫', '#ffb84a'], [24.75, 'ZATEN KAREYDİ 💀', '#ffffff'], [32.5, 'x100 🔁', '#58ff3a'],
  [36.15, 'ZOOM', '#ff3b3b'], [37.78, 'ZOOM ZOOM', '#ff3b3b'], [39.1, 'FAZLA ZOOM 😳', '#ff3b3b'], [44.2, 'BAKMADI BİLE 💥', '#ff9f1a'], [FART + .05, 'OSSSSSSS 💨', '#9ccf5a']];
function sixSeven(c, t, ph = 0, amp = .4) { const s = Math.sin(t * 9 + ph); c.armL.rotation.x = -1.35 + s * amp; c.armR.rotation.x = -1.35 - s * amp; c.armL.rotation.z = -.2; c.armR.rotation.z = .2; c.body.rotation.z = s * .04; }
function farmDance(c, t) { const s = Math.sin(t * 4.2); c.body.rotation.z = s * .12; c.head.rotation.z = -s * .18; c.armL.rotation.z = -.5 + s * .35; c.armR.rotation.z = .5 + s * .35; c.armL.rotation.x = -.25; c.armR.rotation.x = -.25; c.body.position.y = Math.abs(Math.cos(t * 4.2)) * .05; }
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
  shades.visible = false; mjl.intensity = 0; roomMon.group.visible = true; jaw.scale.set(.5, .14, .5); jaw.position.set(0, -.04, .02);
  const A = sen; A.root.visible = true; const f8 = Math.floor(t * 8);
  // sahne zamanı (donma + kapanış)
  let ts = t; if (t > 52.95 && t < 55.5) ts = 52.95 - (f8 % 3) * .05; if (t >= 55.5) ts = 48.0 + (t - 55.5) * .6;
  const boatScene = (s, x0, mode) => { gB.visible = true; lights('#ffb36b', new THREE.Fog('#ffb36b', 50, 190), .85, .9, V3(BX + 60, 40, 30), V3(BX, 0, 0));
    let bx; if (mode === 'farm') bx = 3 * (s - 12.4) + (s > 16.94 ? 5 * (s - 16.94) * (s - 16.94) : 0); else bx = 3 * (s - 47.4) + (s > FART ? 30 * (s - FART) * (s - FART) : 0);
    boat.position.set(x0 + bx, Math.sin(s * 2.2) * .04, 0); boat.rotation.z = Math.sin(s * 1.7) * .02; boat.updateMatrixWorld(true);
    const rowing = mode === 'farm' ? s < 16.94 : s < FART;
    extras.slice(0, 3).forEach((c, i) => { c.root.visible = true; c.root.position.copy(boat.localToWorld(V3(-2.2 + i * 1.2, .4, 0))); c.root.rotation.y = Math.PI / 2; c.sit(); if (mode === 'all' && !rowing) { c.face('shock'); } else if (mode === 'all') { sixSeven(c, s, i); c.face('happy'); } else if (rowing) { c.armL.rotation.x = c.armR.rotation.x = -1.1 + Math.sin(s * 5) * .5; c.face('angry'); } else { c.face('shock'); } pads[i].rotation.x = rowing && mode === 'farm' ? Math.sin(s * 5) * .5 : 0; });
    A.root.position.copy(boat.localToWorld(V3(3.4, .4, 0))); A.root.rotation.y = Math.PI / 2; shades.visible = true; A.face('relaxed'); farmDance(A, s);
    const bw = boat.localToWorld(V3(-3.6, 0, 0)); const spd = mode === 'farm' && s > 16.94 || mode === 'all' && s > FART ? 1 : .35;
    wake.forEach((m, i) => { const e = ((s * 1.3 + i / 40) % 1); m.visible = true; const side = i % 2 ? 1 : -1; m.position.set(bw.x - e * 14 * (1 + spd * 2), .03, side * (.4 + e * 2.2 * (1 + spd))); m.scale.set(.5 + e, .05, .3 + e * .4); m.material.opacity = .8 * (1 - e); });
    return bx; };
  // ---- SAHNELER ----
  if (ts < 4.3) { // giriş: oda
    room.visible = true; lights('#05070f', null, .55, .3, V3(-6, 8, 2), V3(0, 0, 0)); iMon(ts); mjl.intensity = .6; mjl.color.set('#7fd0ff'); mjl.position.set(0, 1.5, -2.3);
    A.root.position.set(0, .03, -1.7); A.root.rotation.y = ts < 2.6 ? Math.PI : Math.PI - 2.4 * eo(seg(ts, 2.6, 3.0)); A.sit(); A.face(ts < 2.6 ? 'happy' : 'sneaky'); if (ts < 2.6) A.type(ts);
    if (ts < 2.6) { cam.set(.9, 1.7, -.5); look.set(0, 1.35, -3.1); fov = 48; } else { cam.set(1.6, 1.5, .4); look.set(0, 1.4, -1.8); fov = 50; } }
  else if (ts < 12.3) { // 1) 67
    G[0].visible = true; lights('#cfe0ff', null, .85, .8, V3(CX + 3, 8, 6), V3(CX, 0, 0)); iBoard(); beam.visible = false;
    const yell = ts > 8.56; [[0, 0], [1, 1], [2, 2], [3, 3]].forEach(([e, s]) => { const c = extras[e], [x, z] = SEATS[s]; c.root.visible = true; c.root.position.set(CX + x, .03, z + .6); c.root.rotation.y = Math.PI; c.sit(); c.face(yell ? 'talk' : 'shock'); if (yell) sixSeven(c, ts, e * .7, .5); });
    hoca.root.visible = true; hoca.root.position.set(CX - 2.4, 0, -3.1); hoca.root.rotation.y = .35; hoca.face(ts > 10.95 ? 'relaxed' : 'angry'); if (ts > 10.95) sixSeven(hoca, ts, 1.3, .3);
    A.root.position.set(CX + .5, 0, -3.8); A.root.rotation.y = 0; A.face(ts < 6.2 ? 'sneaky' : 'talk'); if (ts > 6.2) sixSeven(A, ts, 0, .45); if (yell) shk = .015;
    if (ts < 6.2) { cam.set(CX + 4.5, 2.6, 4.3); look.set(CX - .3, 1.2, -2.5); fov = 60; }
    else if (ts < 8.56) { cam.set(CX + 1.0, 1.7, -1.4); look.set(CX + .5, 1.5, -3.8); fov = 52; }
    else if (ts < 10.95) { cam.set(CX + .6, 2.2, -3.4); look.set(CX, .9, 1.4); fov = 64; }
    else { cam.set(CX - 1.5, 1.9, -1.0); look.set(CX - 2.4, 2.0, -3.1); fov = 50; } }
  else if (ts < 19.6) { // 2) aura farming
    const bx = boatScene(ts, 0, 'farm'); const ap = A.root.position;
    if (ts > 16.94) { aura(ts, ap, eo(seg(ts, 16.94, 17.3))); }
    if (ts < 14.45) { cam.set(BX + bx + 1, 2.4, 9.5); look.set(BX + bx + .5, 1.0, 0); fov = 56; }
    else if (ts < 16.9) { cam.set(ap.x + 4.2, 1.9, 2.4); look.set(ap.x, 1.7, 0); fov = 46; }
    else { cam.set(ap.x - 12, 4.5, 8); look.set(ap.x - 2, .8, 0); fov = 58; } }
  else if (ts < 26.3) { // 3) mewing
    room.visible = true; lights('#05070f', null, .6, .35, V3(-6, 8, 2), V3(0, 0, 0)); mjl.intensity = 2.2; mjl.color.set('#b26bff'); mjl.position.set(1.2, 2.2, 1.5); iMon(ts);
    A.root.position.set(0, 0, .2); A.root.rotation.y = 0; A.face(ts < 21.3 ? 'sneaky' : 'relaxed'); A.body.rotation.x = -.06;
    jaw.visible = ts > 21.3; const k = eo(seg(ts, 21.4, 23.3)); jaw.scale.set(.5 + k * .22, .14 + k * .2, .5 + k * .16); jaw.position.set(0, -.04 - k * .09, .02 + k * .1); if (ts > 21.4 && ts < 23.3) A.root.position.x += Math.sin(ts * 50) * .006;
    const h = A.headPos();
    if (ts < 24.7) { cam.set(h.x + .55, h.y - .35, h.z + 1.45); look.set(h.x, h.y - .5, h.z); fov = ts < 21.3 ? 50 : 42; }
    else { cam.set(h.x + 1.4, h.y - .4, h.z + 3.4); look.set(h.x, h.y - .7, h.z); fov = 50; } }
  else if (ts < 34.0) { // 4) NPC
    G2.visible = true; lights('#9fd3ff', null, .9, .9, V3(OX + 30, 30, 20), V3(OX, 0, 0));
    const dlgOn = (ts > 31.28 && ts < 32.15) || (ts > 32.5 && ts < 33.45);
    if (ts < 31.2) { const ph = ((ts - 26.5) % 4) / 4, right = ph < .5, k = right ? ph * 2 : 2 - ph * 2; A.root.position.set(OX + 18.5 + 3 * k, 0, 6.2); A.root.rotation.y = right ? Math.PI / 2 : -Math.PI / 2; A.walk(ts, 7, .25); A.armL.rotation.x = A.armR.rotation.x = 0; }
    else { A.root.position.set(OX + 20, 0, 6.2); A.root.rotation.y = 0; }
    A.face('relaxed'); const h = A.headPos(); npcL.visible = true; npcL.position.copy(h).add(V3(0, .45, 0)); npcL.scale.set(1.7, .42, 1);
    extras.slice(0, 2).forEach((c, i) => { c.root.visible = true; const x = OX + 12 + ((ts - 26.5) * (1.6 + i * .5) + i * 7) % 16; c.root.position.set(x, 0, 7.6 + i * .9); c.root.rotation.y = Math.PI / 2; c.walk(ts, 8); c.face(ts > 30 ? 'shock' : 'happy'); if (x > OX + 17 && x < OX + 23) { c.head.rotation.y = -1.0; c.face('shock'); } });
    if (dlgOn) { dlg.visible = true; dlgT.draw('d' + (f8 % 2), (g, W, H) => { g.clearRect(0, 0, W, H); g.fillStyle = 'rgba(10,14,30,.88)'; g.fillRect(4, 4, W - 8, H - 8); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(6, 6, W - 12, H - 12); g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '700 22px "DejaVu Sans Mono",monospace'; g.fillStyle = '#ffd84a'; g.fillText('Abdullah:', 24, 36); g.fillStyle = '#fff'; g.font = '700 34px "DejaVu Sans Mono",monospace'; g.fillText('Merhaba yolcu.', 24, 82); if (f8 % 2) { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(W - 44, 92); g.lineTo(W - 24, 92); g.lineTo(W - 34, 104); g.fill(); } }); dlg.position.copy(h).add(V3(.55, -1.05, .4)); dlg.scale.set(1.8, .45, 1); }
    if (ts < 31.2) { cam.set(OX + 20, 3.4, 13); look.set(OX + 20, 1.2, 6); fov = 56; } else { cam.set(OX + 21.4, 1.9, 9.2); look.set(OX + 20.4, 1.85, 6.2); fov = 52; if (ts > 32.15 && ts < 32.5) { fl = 1; fcol = '#000'; } } }
  else if (ts < 41.1) { // 5) dramatik zoom
    room.visible = true; lights('#05070f', null, .75, .45, V3(-6, 8, 4), V3(0, 0, 0)); iMon(ts); mjl.intensity = 1.2; mjl.color.set('#7fd0ff'); mjl.position.set(0, 2, 1.5);
    A.root.position.set(0, 0, 0); A.root.rotation.y = ts < 35.9 ? -1.2 * (1 - eo(seg(ts, 35.3, 35.9))) : 0; A.face(ts < 36.1 ? 'happy' : ts < 39.0 ? 'shock' : 'scared');
    A.root.updateMatrixWorld(true); const eye = A.head.localToWorld(V3(.12, .3, .26)), hc = A.head.localToWorld(V3(0, .25, .25));
    const z1 = eo(seg(ts, 36.14, 36.3)), z2 = eo(seg(ts, 37.76, 37.92)), z3 = eo(seg(ts, 39.08, 39.9));
    cam.set(hc.x + .2 * (1 - z3) + .12 * z3, hc.y + .05 * (1 - z3) + .05 * z3, hc.z + 2.4 - z3 * 1.75); look.copy(hc).lerp(eye, Math.max(z2, z3)); fov = Math.max(4, 50 - z1 * 26 - z2 * 14 - z3 * 6.5);
    if (ts > 36.14) { filt = `saturate(1.2) contrast(${1.1 + z2 * .3 + z3 * .4}) sepia(${z1 * .3 + z3 * .5})`; shk = .004 + z3 * .02; } }
  else if (ts < 47.5) { // 6) sigma
    G2.visible = true; lights('#b7c4d4', null, .8, 1.0, V3(OX + 30, 30, 20), V3(OX, 0, 0)); const x = OX + 20 + (ts - 41.1) * .9;
    A.root.position.set(x, 0, 6.2); A.root.rotation.y = Math.PI / 2; A.walk(ts, 3.4, .45); A.face('relaxed'); shades.visible = true; A.armL.rotation.z = -.08;
    leaves.forEach((m, i) => { const e = (ts * (.5 + hash(i) * .5) + hash(i + 3)) % 1; m.visible = true; m.position.set(x + 8 - e * 16, .2 + hash(i + 5) * 2.6 + Math.sin(ts * 3 + i) * .2, 6.2 + (hash(i + 7) - .5) * 6); m.scale.setScalar(.06 + hash(i) * .05); m.rotation.set(ts * 5 + i, ts * 3, 0); });
    if (ts > 44.0) burst(ts, 44.0, V3(x - 9, 1.5, 4.2), { n: 70, spd: 6, up: 5, col: ['#ff9f1a', '#ffd84a', '#ff3b3b', '#444'], size: .25, life: 2.2 });
    cam.set(x + 3.4, .75, 7.6); look.set(x, 1.45, 6.0); fov = 42; filt = 'grayscale(.75) contrast(1.35) brightness(.95)'; }
  else { // 7) hepsi birden + çöküş
    const bx = boatScene(ts, 300, 'all'); const ap = A.root.position; jaw.visible = true; jaw.scale.set(.72, .34, .66); jaw.position.set(0, -.13, .12);
    if (ts < FART) { sixSeven(A, ts, 0, .4); } else { A.face('shock'); A.armL.rotation.x = A.armR.rotation.x = -3.0; }
    npcL.visible = true; npcL.position.copy(A.headPos()).add(V3(0, .5, 0)); npcL.scale.set(1.7, .42, 1); aura(ts, ap, ts < FART ? .9 : 1.2);
    A.root.updateMatrixWorld(true); puffs(ts, A.root.localToWorld(V3(0, .8, -.3)), V3(-1, .25, 0), FART, 2.6, 26, 0, 3.2);
    const e = ts - FART; if (e > 0 && e < 2) { rings.forEach((r, i) => { const ee = e * .9 + i * .12; if (ee > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, Math.PI / 2, 0); r.position.set(ap.x - .6 - ee * 8, 1.2, 0); r.scale.setScalar(.5 + ee * 9); r.material.opacity = .8 * (1 - ee); }); if (e < .9) shk = .07; }
    if (ts < 48.65) { cam.set(ap.x + 5, 2.2, 5.5); look.set(ap.x - .5, 1.4, 0); fov = 56; }
    else if (ts < FART) { const z1 = seg(ts, 48.7, 48.8), z2 = seg(ts, 49.65, 49.75); cam.set(ap.x + 4.2, 1.9, 1.6); look.set(ap.x, 1.85, 0); fov = 52 - z1 * 18 - z2 * 14; filt = ts > 50.6 ? 'grayscale(.6) contrast(1.35)' : filt; }
    else { cam.set(ap.x - 7 - e * 3, 3.5, 7); look.set(ap.x + 2, 1.0, 0); fov = 60; } }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .02; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > 52.95 && t < 53.4) filt = `hue-rotate(${(f8 * 77) % 360}deg) contrast(2.2) saturate(3) invert(${f8 % 2 ? .0 : .85})`;
  if (t >= 53.4 && t < 55.5) filt = 'brightness(0)';
  if (t >= 55.5) filt = `saturate(1.1) brightness(${1 - .6 * seg(t, 55.5, 55.9)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0;
  let mn = 0; MT.forEach(([a, n]) => { if (t >= a) mn = n; });
  el.aura.style.opacity = mn && t < 52.95 ? 1 : 0; el.aura.querySelector('small').textContent = 'MEME'; setHTML(el.auraV, mn === 7 ? 'HEPSİ' : mn + '/6'); el.aura.style.transform = ''; el.aura.style.transformOrigin = 'top right';
  const cap = t > 52.95 ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.opacity = cap ? 1 : 0; el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /MEME/.test(cap) ? '#7fd0ff' : '#fff';
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  const mt = MT.find(([a]) => t >= a && t < a + 1.0);
  if (t < 2.5) { setHTML(el.title, 'ABDULLAH<br>İNTERNET MEMELERİ 📱'); setHTML(el.small, ''); el.title.style.fontSize = '7cqw'; el.title.style.top = '28%'; el.title.style.opacity = seg(t, .1, .4) * (1 - seg(t, 2.2, 2.5)); el.small.style.opacity = 0; }
  else if (mt) { const o = seg(t, mt[0], mt[0] + .12) * (1 - seg(t, mt[0] + .8, mt[0] + 1.0)); setHTML(el.title, mt[1] === 7 ? 'SON MEME' : 'MEME #' + mt[1]); setHTML(el.small, mt[2]); el.title.style.fontSize = '8cqw'; el.title.style.top = '28%'; el.small.style.top = '45%'; el.small.style.fontSize = PORT ? '6cqw' : '3.6cqw'; el.title.style.color = '#7fd0ff'; el.title.style.opacity = o; el.small.style.opacity = o; }
  else if (t > 53.4 && t < 55.5) { setHTML(el.title, 'İNTERNET ÇÖKTÜ 📡❌'); setHTML(el.small, 'bağlantı yok · tüm memeler offline · sebep: 💨<br>yeniden deneniyor' + '.'.repeat(1 + f8 % 3)); el.title.style.fontSize = '7cqw'; el.title.style.top = '34%'; el.small.style.top = '56%'; el.small.style.fontSize = PORT ? '4.4cqw' : '2.8cqw'; el.title.style.color = '#ff3b3b'; el.title.style.opacity = seg(t, 53.4, 53.6); el.small.style.opacity = seg(t, 53.6, 53.8); }
  else if (t < 55.5) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'İNTERNET MEMELERİNİ<br>SEVEN ARKADAŞINA<br>GÖNDER 📲'); setHTML(el.small, '67 ✓ · aura farming ✓ · mewing ✓ · NPC ✓ · dramatik zoom ✓ · sigma ✓ · osuruk ✓'); el.title.style.fontSize = '6.4cqw'; el.title.style.top = '40%'; el.small.style.top = '76%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.opacity = seg(t, 55.6, 56.0); el.small.style.opacity = seg(t, 56.1, 56.5); }
  if (t < .3) { fl = 1 - t / .3; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  [36.14, 37.76, 39.08].forEach(a => { if (t > a && t < a + .1) { fl = Math.max(fl, .5); fcol = '#fff'; } });
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
