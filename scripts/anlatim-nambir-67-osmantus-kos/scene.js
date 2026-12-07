// --- NAMBIR 67 x OSMANTUŞ ---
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
const txt = (g, s, x, y, sz, fill, stroke, lw) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || sz / 6; g.strokeText(s, x, y); } g.fillStyle = fill; g.fillText(s, x, y); };
function oBoard() { if (scrKey === 'yok') return; scrKey = 'yok'; const g = scrG; g.fillStyle = '#1f4d36'; g.fillRect(0, 0, 512, 288); g.strokeStyle = '#8a6a3a'; g.lineWidth = 14; g.strokeRect(0, 0, 512, 288); txt(g, 'YOKLAMA', 256, 60, 56, '#f4f4ea'); g.font = '700 30px "DejaVu Sans Mono",monospace'; g.fillStyle = '#f4f4ea'; g.textAlign = 'left'; ['65 ✓', '66 ✓', '67 ?'].forEach((s, i) => g.fillText(s, 180, 130 + i * 44)); scrT.needsUpdate = true; }
// mango
const mangoTx = pixTex(16, 16, (g) => { const gr = g.createLinearGradient(0, 0, 16, 16); gr.addColorStop(0, '#ffd23a'); gr.addColorStop(.6, '#ff8a1a'); gr.addColorStop(1, '#e0402a'); g.fillStyle = gr; g.fillRect(0, 0, 16, 16); g.fillStyle = 'rgba(120,200,60,.6)'; g.fillRect(0, 0, 5, 5); });
const mango = new THREE.Group(); scene.add(mango); hid(mango);
{ const m = new THREE.Mesh(SPH, new THREE.MeshLambertMaterial({ map: mangoTx, emissive: '#3a1a00' })); m.scale.set(.5, .38, .34); mango.add(m); block(mango, C('#3f8f2a'), .28, .05, .12, .12, .4, 0).rotation.z = .5; block(mango, C('#5a3a1a'), .04, .12, .04, 0, .38, 0); }
// sınıf: Osmantuş'un sandalyesi + kapı
block(G[0], C('#3355aa'), .5, .06, .45, 4.3, .45, 2.4); block(G[0], C('#3355aa'), .5, .55, .06, 4.3, .75, 2.62);
const doorP = block(G[0], L(planks([140, 96, 56])), 1.2, 2.3, .08, -3.8, 1.15, 4.93); const doorH = block(G[0], new THREE.MeshBasicMaterial({ color: '#2a2018' }), 1.2, 2.3, .05, -3.8, 1.15, 4.96);
const clip = block(scene, C('#f4f4f4'), .32, .42, .03, 0, 0, 0); hid(clip);
// şenlik: bayraklar + tezgahlar
const fair = new THREE.Group(); G2.add(fair);
for (let r = 0; r < 2; r++) for (let i = 0; i < 18; i++) { const m = block(fair, new THREE.MeshBasicMaterial({ color: ['#ff3b5c', '#ffd23a', '#3bb4ff', '#6fe36a', '#b26bff'][i % 5], side: THREE.DoubleSide }), .35, .45, .02, TX - 9 + i, 4.6 - Math.sin(i / 17 * Math.PI) * .8, TZ - 3 + r * 6); m.rotation.z = Math.PI / 4; }
[[-8, 1, '#ff3b5c'], [8.5, 0, '#3bb4ff'], [-8, 11, '#6fe36a'], [8.5, 12, '#ffd23a']].forEach(([x, z, c]) => { block(fair, C('#e8d7b0'), 2.4, 1.1, 1.4, TX + x, .55, z); block(fair, C(c), 2.8, .2, 1.8, TX + x, 2.4, z); [-1.2, 1.2].forEach(dx => block(fair, C('#777'), .08, 1.4, .08, TX + x + dx, 1.7, z + .7)); });
const conf = []; for (let i = 0; i < 60; i++) { const m = new THREE.Mesh(BOX, new THREE.MeshBasicMaterial({ color: ['#ff3b5c', '#ffd23a', '#3bb4ff', '#6fe36a', '#b26bff', '#ffffff'][i % 6] })); scene.add(m); conf.push(hid(m)); }
const CAPS2 = [[0.4, 1.97, "SINIFTA YOKLAMA VARDI."], [2.22, 3.49, "\"65?\""], [3.54, 4.31, "\"BURADA.\""], [4.46, 5.73, "\"66?\""], [5.78, 6.65, "\"BURADA.\""], [6.8, 7.97, "\"67?\""], [8.22, 9.64, "ABDULLAH AYAĞA KALKTI:"], [9.64, 10.51, "\"MANGO!\""], [10.86, 12.23, "SINIF ÇILDIRDI."], [12.38, 14.3, "TAM O SIRADA YUSUF KAPIYI AÇTI:"], [14.3, 15.62, "\"OSMANTUŞ KOŞ!"], [15.62, 17.09, "KARINI HOPLATIYORLAR!\""], [17.44, 19.71, "OSMANTUŞ CAMDAN ATLADI VE KOŞTU."], [19.76, 21.13, "HEM DE NASIL KOŞTU."], [21.28, 23.35, "ABDULLAH DA ARKASINDAN KOŞTU."], [23.6, 26.47, "MAHALLE ŞENLİĞİNDE DEV BİR TRAMBOLİN VARDI."], [26.62, 28.59, "GERÇEKTEN HOPLATIYORLARMIŞ."], [28.94, 31.06, "KARISI O KADAR YÜKSEĞE ZIPLADI Kİ"], [31.06, 32.63, "BULUTLARIN ÜSTÜNE ÇIKTI."], [32.78, 34.25, "OSMANTUŞ BAYILDI."], [34.6, 36.87, "ABDULLAH TRAMBOLİNDEN ZIPLADI"], [36.92, 40.99, "VE HAVADA ÖYLE BİR OSSSSURDU 💨 Kİ ROKET GİBİ UÇTU."], [41.24, 43.41, "OSMANTUŞ'UN KARISINI HAVADA YAKALADI."], [43.56, 45.13, "YAVAŞÇA YERE İNDİLER."], [45.28, 46.95, "BÜTÜN MAHALLE ALKIŞLADI."], [47.2, 48.57, "HOCA BİLE ORADAYDI."], [48.72, 49.79, "\"67?\""], [49.94, 51.21, "ABDULLAH: \"MANGO!\""], [51.76, 54.13, "67 MANGO DİYEN ARKADAŞINA GÖNDER."]];

const FART = 37.88;
const STAMPS2 = [[2.25, '65 ✓', '#ffffff'], [4.5, '66 ✓', '#ffffff'], [6.85, '67...? 🤔', '#ffd84a'], [9.66, 'MANGO! 🥭', '#ffb02a'], [10.9, '6️⃣7️⃣ 6️⃣7️⃣ 6️⃣7️⃣', '#ffd84a'], [14.35, 'OSMANTUŞ KOŞ! 🏃', '#ff3b3b'], [15.65, 'KARINI HOPLATIYORLAR!', '#ff3b3b'],
  [17.9, 'CAMDAN! 🪟', '#7fd0ff'], [19.8, 'NASIL KOŞTU 💨🏃', '#ffffff'], [26.7, 'HOPLATIYORLARMIŞ 😱', '#ff7cc8'], [31.1, 'BULUTLARDA ☁️', '#7fd0ff'], [32.8, 'BAYILDI 😵', '#ffffff'], [FART + .05, 'OSSSSSSS 🚀', '#9ccf5a'], [41.4, 'YAKALADI 🫴', '#58ff3a'], [45.3, 'ALKIŞ 👏👏', '#ffd84a'], [48.75, '67? 🤨', '#ffffff'], [49.96, 'MANGO! 🥭', '#ffb02a']];
const sixSeven = (c, t, ph = 0, amp = .45) => { const s = Math.sin(t * 9 + ph); c.armL.rotation.x = -1.35 + s * amp; c.armR.rotation.x = -1.35 - s * amp; c.armL.rotation.z = -.2; c.armR.rotation.z = .2; };
const clapA = (c, t, ph = 0) => { const s = Math.abs(Math.sin(t * 11 + ph)); c.armL.rotation.x = c.armR.rotation.x = -1.4; c.armL.rotation.z = .25 + s * .35; c.armR.rotation.z = -.25 - s * .35; };
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-4);
  if (CARD !== null) return renderCard(t);
  el.title.style.top = ''; el.small.style.top = ''; el.title.style.fontSize = ''; el.title.style.transform = ''; el.title.style.color = ''; el.small.style.fontSize = '';
  all.forEach(c => { c.reset(); c.root.rotation.order = 'YXZ'; c.root.quaternion.identity(); c.root.scale.setScalar(c === osman ? 1.1 : c === usta ? 1.15 : c === hoca ? 1.13 : c === doc ? 1.05 : c === yusuf ? 1.08 : 1); c.head.rotation.set(0, 0, 0); c.root.visible = false; c.body.rotation.set(0, 0, 0); }); parts.forEach(m => m.visible = false);
  sen.body.children[0].scale.set(1, 1, 1);
  big.visible = false; heli.forEach(m => m.visible = false); heliStr.visible = false; pool.visible = false;
  G.forEach(g => g.visible = false); room.visible = false; gM.visible = false; gO.visible = false; G2.visible = false; G2.position.set(OX, 0, 0); bus.visible = false;
  drops.forEach(m => m.visible = false); splats2.forEach(m => m.visible = false); geyser.forEach(m => m.visible = false); pipeSegs.forEach(([m, j]) => { m.visible = false; j.visible = false; }); tipCap.visible = false; flood.visible = false; vPipe.forEach(m => m.visible = false); tramp.visible = false; clouds.forEach(m => m.visible = false);
  amb.visible = false; heliG.visible = false; rope.visible = false; kit.visible = false; simit.visible = false; tube.visible = false; ambGlow.intensity = 0; pink.intensity = 0; glow.visible = false; auraP.forEach(m => m.visible = false);
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.15) contrast(1.06)';
  shades.visible = false; const A = sen; A.root.visible = true; const f8 = Math.floor(t * 8);
  const TP = V3(OX + TX, 0, TZ), MAT = .9;
  const popMango = (c, t0) => { if (t < t0) return; mango.visible = true; const h = c.headPos(); const k = easeOutBack(seg(t, t0, t0 + .3)); mango.position.copy(h).add(V3(0, .55 + Math.sin(t * 6) * .05, 0)); mango.scale.setScalar(1.2 * k); mango.rotation.y = t * 3; };
  const confetti = (t0, c) => { if (t < t0) return; conf.forEach((m, i) => { const e = ((t - t0) * .35 + hash(i)) % 1; m.visible = true; m.position.set(c.x + (hash(i + 3) - .5) * 14, c.y + 7 - e * 8, c.z + (hash(i + 5) - .5) * 10); m.scale.set(.12, .12, .02); m.rotation.set(t * 4 + i, t * 3 + i, 0); }); };
  // ---- SAHNELER ----
  if (t < 19.6) { // SINIF
    G[0].visible = true; G[0].position.set(CX, 0, 0); wallHole.visible = true; beam.visible = false; oBoard(); lights('#cfe0ff', null, .85, .8, V3(CX + 3, 8, 6), V3(CX, 0, 0));
    const crazy = t > 10.8; const open = t > 12.4;
    doorP.visible = !open; doorH.visible = open;
    hoca.root.visible = true; hoca.root.position.set(CX - 2.4, 0, -3.1); hoca.root.rotation.y = .35; hoca.face(crazy ? 'shock' : 'talk'); hoca.armL.rotation.x = -1.2; hoca.root.updateMatrixWorld(true); clip.visible = true; clip.position.copy(hoca.armL.localToWorld(V3(0, -.7, .15))); clip.rotation.set(-.6, hoca.root.rotation.y, 0);
    [[0, 0], [1, 1], [2, 2]].forEach(([e, s]) => { const c = extras[e], [x, z] = SEATS[s]; c.root.visible = true; c.root.position.set(CX + x, .03, z + .6); c.root.rotation.y = Math.PI; c.face(crazy ? 'talk' : 'happy');
      if (crazy && t < 17.3) { c.root.position.y = Math.abs(Math.sin(t * 7 + e)) * .3; sixSeven(c, t, e); } else { c.sit(); if (open) { c.head.rotation.y = 2.4; c.face('shock'); } }
      if (!crazy && ((e === 0 && t > 2.3 && t < 4.3) || (e === 1 && t > 4.6 && t < 6.6))) { c.armR.rotation.x = -2.9; } });
    // Osmantuş
    osman.root.visible = true; let oJump = seg(t, 17.5, 18.9);
    if (t < 17.5) { osman.root.position.set(CX + 4.3, .03, 2.4); osman.root.rotation.y = Math.PI; osman.sit(); osman.face(t > 14.3 ? 'shock' : crazy ? 'talk' : 'relaxed'); if (crazy && t < 14.3) sixSeven(osman, t, 2); if (t > 15.6) { osman.root.position.x += Math.sin(t * 40) * .02; } }
    else { const k = oJump; osman.root.position.set(CX + lerp(4.3, 7.2, k), Math.sin(k * Math.PI) * 1.2 + (k > .8 ? -(k - .8) * 3 : 0), lerp(2.4, 2.9, k)); osman.root.rotation.y = Math.PI / 2; osman.body.rotation.x = k > .4 ? .9 : 0; osman.walk(t, 18, 1.0); osman.face('scared'); if (k > .97) osman.root.visible = false; }
    // Abdullah
    const [ax, az] = SEATS[3]; A.root.position.set(CX + ax, .03, az + .6); A.root.rotation.y = Math.PI;
    if (t < 8.2) { A.sit(); A.face(t > 6.8 ? 'sneaky' : 'happy'); }
    else { A.face(t < 9.6 ? 'sneaky' : 'happy'); A.root.position.y = 0; if (t > 9.6) { sixSeven(A, t, 0, .5); popMango(A, 9.64); } if (t > 12.4) { A.head.rotation.y = 2.6; A.face('shock'); } }
    // Yusuf kapıda
    if (open) { yusuf.root.visible = true; yusuf.root.position.set(CX - 3.8, 0, 4.6); yusuf.root.rotation.y = Math.PI; yusuf.face('shock'); yusuf.armL.rotation.x = yusuf.armR.rotation.x = -2.8 + Math.sin(t * 14) * .25; yusuf.armL.rotation.z = -.4; yusuf.armR.rotation.z = .4; }
    if (crazy && t < 12.4) shk = .02;
    if (t < 2.2) { cam.set(CX + 4.5, 2.6, 4.3); look.set(CX - .3, 1.2, -2.5); fov = 60; }
    else if (t < 6.75) { cam.set(CX - .6, 2.0, -2.6); look.set(CX + .8, 1.0, 1.6); fov = 60; }
    else if (t < 8.15) { cam.set(CX - 1.5, 1.8, -.9); look.set(CX - 2.4, 1.9, -3.1); fov = 52; }
    else if (t < 10.8) { const h = A.headPos(); cam.set(h.x - .6, h.y + .1, h.z - 3.0); look.set(h.x, h.y, h.z); fov = 54; }
    else if (t < 12.35) { cam.set(CX + .6, 2.4, -3.8); look.set(CX + .6, .9, 1.6); fov = 64; }
    else if (t < 17.4) { cam.set(CX - 2.2, 1.8, 1.6); look.set(CX - 3.8, 1.7, 4.6); fov = 50; if (t > 15.6) { cam.set(CX + 3.1, 2.2, .3); look.set(CX + 4.3, 1.4, 2.4); fov = 52; } }
    else { cam.set(CX + 2.2, 1.9, -1.0); look.set(CX + 5.6, 1.2, 2.8); fov = 58; } }
  else if (t < 23.5) { // KOŞU
    G2.visible = true; tramp.visible = true; lights('#9fd3ff', null, .9, .9, V3(OX + 30, 30, 20), V3(OX, 0, 0));
    const k = seg(t, 19.6, 23.4), ox = OX + 2 + 34 * k; osman.root.visible = true; osman.root.position.set(ox, Math.abs(Math.sin(t * 11)) * .15, 6.4); osman.root.rotation.y = Math.PI / 2; osman.walk(t, 22, 1.2); osman.face('scared'); osman.armL.rotation.x *= 1.6; osman.armR.rotation.x *= 1.6;
    const axx = ox - 4 - (t > 21.2 ? 0 : 6 * (1 - seg(t, 19.6, 21.2))); A.root.position.set(axx, 0, 6.0); A.root.rotation.y = Math.PI / 2; A.walk(t, 16, .9); A.face('happy'); if (t > 21.2) sixSeven(A, t, 0, .4);
    for (let i = 0; i < 8; i++) { const e = ((t * 3 + i / 8) % 1); const m = fC[52 + i]; m.visible = true; m.material.color.set('#c8b89a'); m.position.set(ox - .6 - e * 2.5, .25 + e * .5, 6.4 + (hash(i) - .5) * .6); m.scale.setScalar(.15 + e * .35); m.material.opacity = .6 * (1 - e); }
    if (t < 21.2) { cam.set(ox + 5, 1.4, 10.5); look.set(ox - 1, 1.1, 6.2); fov = 56; } else { cam.set(ox - 10, 2.2, 11.5); look.set(ox - 2, 1.2, 6.2); fov = 50; } }
  else { // ŞENLİK
    G2.visible = true; tramp.visible = true; lights('#9fd3ff', null, .9, .9, V3(OX + 30, 30, 20), V3(OX, 0, 0)); const sky = t > 29.5 && t < 44.0; clouds.forEach(m => m.visible = true);
    // çocuklar trambolinde
    const kids = t < 45.2; extras.forEach((c, i) => { c.root.visible = true; const a = i / 4 * Math.PI * 2 + .4; if (kids) { c.root.position.set(TP.x + Math.cos(a) * 2.0, MAT + Math.abs(Math.sin(t * 5.2 + i)) * .8, TP.z + Math.sin(a) * 2.0); faceTo(c, TP.x, TP.z); c.face('happy'); c.armL.rotation.x = c.armR.rotation.x = -2.6; }
      else { c.root.position.set(TP.x - 4.5 + i * 2.4, 0, TP.z + 4.5 + (i % 2) * .6); faceTo(c, TP.x, TP.z); c.face('happy'); if (t > 49.9) sixSeven(c, t, i); else clapA(c, t, i); } });
    // eşi
    wife.root.visible = true; let wy;
    if (t < 28.9) { const H = t < 26.6 ? 1.2 : 1.2 + 4.5 * seg(t, 26.6, 28.3); wy = MAT + H * Math.abs(Math.sin((t - 23.6) * 2.6)); }
    else if (t < 41.3) { const k = eo(seg(t, 28.94, 31.2)); wy = MAT + 60 * k; }
    else if (t < 43.5) wy = 61;
    else wy = lerp(9, MAT, eo(seg(t, 43.56, 44.85)));
    wife.root.position.set(TP.x + (t > 41.3 && t < 45.0 ? .7 : 0), wy, TP.z); wife.root.rotation.y = .3; wife.face(t < 26.6 ? 'happy' : t < 41.3 ? (t > 31 ? 'relaxed' : 'scared') : 'happy'); wife.armL.rotation.x = wife.armR.rotation.x = t > 31 && t < 41.3 ? -2.6 + Math.sin(t * 6) * .3 : -2.9;
    if (t > 31.2 && t < 41.3) { wife.root.position.y = 61 + Math.sin(t * 2) * .1; wife.sit(); wife.root.position.y += .3; }
    // Osmantuş
    osman.root.visible = true;
    if (t < 32.7) { osman.root.position.set(TP.x - 1.5, 0, TP.z + 4.2); faceTo(osman, TP.x, TP.z); osman.face(t < 28.9 ? 'shock' : 'scared'); osman.head.rotation.x = t > 29 ? -.9 * seg(t, 29, 29.6) : 0; osman.armL.rotation.x = osman.armR.rotation.x = -2.4; }
    else if (t < 45.2) { const k = eo(seg(t, 32.8, 33.3)); poseQ(osman, V3(TP.x - 1.5, .25, TP.z + 4.2), -Math.PI / 2 * k, 0, 0, .9); osman.face('shock'); if (t > 33.2) starRing(t, V3(TP.x - 1.5, 0, TP.z + 3.3), .5, .4); }
    else { osman.root.position.set(TP.x + 1.2, MAT, TP.z + .2); osman.root.rotation.y = -.8; osman.face('happy'); if (t > 49.9) sixSeven(osman, t, 1.5); else { osman.armL.rotation.x = osman.armR.rotation.x = -1.6; osman.armL.rotation.z = .6; osman.armR.rotation.z = -.6; } }
    // Abdullah
    let ay = 0, ax = TP.x + 2.2;
    if (t < 34.5) { A.root.position.set(TP.x + 3.6, 0, TP.z + 4.0); faceTo(A, TP.x, TP.z); A.face(t < 28.9 ? 'happy' : 'shock'); if (t > 28.9) { A.head.rotation.x = -.8; } }
    else { if (t < FART) { ax = TP.x + .5; const e = t - 34.6; ay = MAT + Math.abs(Math.sin(e * 3.0)) * (1 + e * 2.4); } else if (t < 41.3) { const k = seg(t, FART, 40.7); ax = TP.x + .5; ay = MAT + 7 + 54 * k * k; } else if (t < 43.5) { ax = TP.x - .1; ay = 61; } else { ax = TP.x - .1; ay = lerp(9, MAT, eo(seg(t, 43.56, 44.85))); }
      if (t > 45.2) { ax = TP.x - .4; ay = MAT; }
      A.root.position.set(ax, ay, TP.z); A.root.rotation.y = t > 41.3 && t < 45.2 ? .3 : 0; A.face(t < 36.9 ? 'happy' : t < FART ? 'sneaky' : t < 41.3 ? 'relaxed' : 'happy');
      if (t > FART && t < 41.3) { A.armL.rotation.x = A.armR.rotation.x = -3.0; } if (t > 41.3 && t < 45.2) { A.armR.rotation.x = -1.4; A.armR.rotation.z = -.6; A.armL.rotation.x = -2.9; } if (t > 45.2 && t > 49.9) { sixSeven(A, t, 0, .5); popMango(A, 49.96); } else if (t > 45.2) { A.armL.rotation.x = A.armR.rotation.x = -2.9; } }
    A.root.updateMatrixWorld(true); puffs(t, A.root.localToWorld(V3(0, .8, -.3)), V3(0, -1, -.2), FART, 2.6, 26, 0, 2.6);
    { const e = t - FART; if (e > 0 && e < 1.6) { rings.forEach((r, i) => { const ee = e * .9 + i * .12; if (ee > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.set(TP.x + .5, MAT + 7 - ee * 3, TP.z); r.scale.setScalar(.5 + ee * 8); r.material.opacity = .8 * (1 - ee); }); if (e < .6) shk = .05; } }
    // hoca
    if (t > 47.1) { hoca.root.visible = true; hoca.root.position.set(TP.x + 4.5, 0, TP.z + 2.6); faceTo(hoca, TP.x + 5.6, TP.z + 7); hoca.face(t > 49.9 ? 'happy' : 'relaxed'); hoca.armL.rotation.x = -1.2; hoca.root.updateMatrixWorld(true); clip.visible = true; clip.position.copy(hoca.armL.localToWorld(V3(0, -.7, .15))); clip.rotation.set(-.6, hoca.root.rotation.y, 0); if (t > 49.9) sixSeven(hoca, t, 3, .3); }
    if (t > 45.2) { yusuf.root.visible = true; yusuf.root.position.set(TP.x - 3.8, 0, TP.z + 2.0); faceTo(yusuf, TP.x, TP.z); yusuf.face('happy'); clapA(yusuf, t, 2); vefa.root.visible = true; vefa.root.position.set(TP.x + 4.4, 0, TP.z - 1.8); faceTo(vefa, TP.x, TP.z); vefa.face('happy'); clapA(vefa, t, 4); confetti(45.3, V3(TP.x, MAT, TP.z)); }
    // kameralar
    if (t < 26.5) { cam.set(TP.x + 9, 5, TP.z + 11); look.set(TP.x, 1.4, TP.z); fov = 56; }
    else if (t < 28.9) { cam.set(TP.x + 6, 2.2, TP.z + 8); look.set(TP.x, MAT + 2.5, TP.z); fov = 58; }
    else if (t < 31.0) { const k = eo(seg(t, 28.94, 31.0)); cam.set(TP.x + 7 - 3 * k, 2 + 58 * k, TP.z + 9 - 4 * k); look.set(TP.x, wy, TP.z); fov = 58; }
    else if (t < 32.7) { cam.set(TP.x + 3, 62.2, TP.z + 4.5); look.set(TP.x, 61.6, TP.z); fov = 54; }
    else if (t < 34.5) { cam.set(TP.x - 1.0, 1.9, TP.z + 6.6); look.set(TP.x - 1.5, .2, TP.z + 4.2); fov = 52; }
    else if (t < FART) { cam.set(TP.x + 6, 2.4, TP.z + 8); look.set(TP.x, ay * .6 + 1.2, TP.z); fov = 58; }
    else if (t < 41.3) { cam.set(TP.x + 7, Math.max(3, ay - 1.5), TP.z + 9); look.set(TP.x, ay + 1, TP.z); fov = 60; }
    else if (t < 43.5) { cam.set(TP.x + 2.2, 62.3, TP.z + 4.5); look.set(TP.x + .3, 61.9, TP.z); fov = 52; }
    else if (t < 45.2) { cam.set(TP.x + 6, 3.2, TP.z + 8); look.set(TP.x, ay + 1, TP.z); fov = 56; }
    else if (t < 47.1) { cam.set(TP.x + 2, 4.5, TP.z + 11); look.set(TP.x, 1.2, TP.z + 1); fov = 60; }
    else if (t < 49.9) { cam.set(TP.x + 5.6, 2.1, TP.z + 6.6); look.set(TP.x + 4.5, 1.9, TP.z + 2.6); fov = 50; }
    else if (t < 51.6) { const h = A.headPos(); cam.set(h.x + .8, h.y, h.z + 3.0); look.set(h.x, h.y - .1, h.z); fov = 52; }
    else { const a = (t - 51.6) * .25; cam.set(TP.x + Math.sin(a) * 11, 5, TP.z + Math.cos(a) * 11); look.set(TP.x, 1.2, TP.z); fov = 56; } }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .05; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > 51.5) filt += ` brightness(${1 - .6 * seg(t, 51.5, 51.9)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > 51.5 ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.opacity = cap ? 1 : 0; el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /MANGO/.test(cap) ? '#ffb02a' : /KOŞ!|HOPLAT/.test(cap) ? '#ff7c7c' : '#fff';
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 2.1) { setHTML(el.title, 'NAMBIR 67: MANGO 🥭<br>× OSMANTUŞ KOŞ 🏃'); setHTML(el.small, ''); el.title.style.fontSize = '6.4cqw'; el.title.style.top = '24%'; el.title.style.opacity = seg(t, .1, .4) * (1 - seg(t, 1.8, 2.1)); el.small.style.opacity = 0; }
  else if (t < 51.5) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, '67 MANGO DİYEN<br>ARKADAŞINA GÖNDER 🥭'); setHTML(el.small, 'nambır 67 ✓ · mango ✓ · osmantuş koştu ✓ · hoplatıldı ✓ · osuruk roketi ✓'); el.title.style.fontSize = '6.6cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ffb02a'; el.title.style.opacity = seg(t, 51.6, 52.0); el.small.style.opacity = seg(t, 52.1, 52.5); }
  if (t < .3) { fl = 1 - t / .3; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  [19.6, 23.5].forEach(a => { if (t > a && t < a + .12) { fl = Math.max(fl, .6); fcol = '#fff'; } });
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
