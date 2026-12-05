// --- ABDULLAH FUTBOLDA ---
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
const PX = 3000;
const pitch = new THREE.Group(); pitch.position.x = PX; scene.add(pitch); hid(pitch);
const fieldTex = pixTex(1024, 614, g => { const s = 25.6; for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#3f9b3a' : '#4aab42'; g.fillRect(i * 102.4, 0, 102.4, 614); }
  g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.strokeRect(6, 6, 1012, 602); g.beginPath(); g.moveTo(512, 6); g.lineTo(512, 608); g.stroke(); g.beginPath(); g.arc(512, 307, 4.5 * s, 0, 6.3); g.stroke();
  for (const sd of [0, 1]) { const x0 = sd ? 1018 - 6 * s : 6; g.strokeRect(x0, 307 - 7 * s, 6 * s, 14 * s); const x1 = sd ? 1018 - 2.2 * s : 6; g.strokeRect(x1, 307 - 3 * s, 2.2 * s, 6 * s); g.fillStyle = '#fff'; g.beginPath(); g.arc(sd ? 1018 - 4.5 * s : 6 + 4.5 * s, 307, 4, 0, 6.3); g.fill(); }
  g.fillStyle = '#fff'; g.beginPath(); g.arc(512, 307, 5, 0, 6.3); g.fill(); }, true);
block(pitch, L(fieldTex), 40, .02, 24, 0, 0, 0); block(pitch, C('#357f31'), 90, .01, 70, 0, -.01, 0);
const netTex = pixTex(64, 64, g => { g.clearRect(0, 0, 64, 64); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2; for (let i = 0; i <= 64; i += 8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 64); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(64, i); g.stroke(); } }, true);
const netM = () => new THREE.MeshBasicMaterial({ map: rep(netTex.clone(), 6, 3), transparent: true, side: THREE.DoubleSide, depthWrite: false });
const goals = [-1, 1].map(sd => { const g = new THREE.Group(); g.position.set(sd * 20, 0, 0); pitch.add(g); const W = C('#ffffff');
  block(g, W, .12, 2.2, .12, 0, 1.1, -1.85); block(g, W, .12, 2.2, .12, 0, 1.1, 1.85); block(g, W, .12, .12, 3.82, 0, 2.2, 0);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 2.2), netM()); back.rotation.y = Math.PI / 2; back.position.set(sd * 1.0, 1.1, 0); g.add(back);
  for (const z of [-1.85, 1.85]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.2), netM()); s.position.set(sd * .5, 1.1, z); g.add(s); }
  const top = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 3.7), netM()); top.rotation.x = Math.PI / 2; top.position.set(sd * .5, 2.2, 0); g.add(top); g.userData.back = back; return g; });
const crowdTex = pixTex(256, 96, g => { g.fillStyle = '#2a2f3a'; g.fillRect(0, 0, 256, 96); const cols = ['#ffd84a', '#ffd84a', '#d32f2f', '#ffffff', '#3f7fd8', '#ffd84a', '#2e7d32']; for (let r = 0; r < 8; r++) for (let i = 0; i < 32; i++) { const x = i * 8 + (r % 2) * 4, y = r * 12; g.fillStyle = cols[Math.floor(hash(r * 40 + i) * cols.length)]; g.fillRect(x + 1, y + 6, 6, 6); g.fillStyle = ['#e0b08c', '#c98e6a', '#8d5a3b'][Math.floor(hash(r * 7 + i * 3) * 3)]; g.fillRect(x + 2, y + 2, 4, 4); } });
const stands = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.PlaneGeometry(56, 10), L(rep(crowdTex, 7, 1))); m.rotation.order = 'YXZ'; m.rotation.y = sd < 0 ? 0 : Math.PI; m.rotation.x = -.6; m.position.set(0, 4.1, sd * 17.5); pitch.add(m); return m; });
[-1, 1].forEach(sd => block(pitch, C('#5a5f6a'), 56, .6, .4, 0, .3, sd * 13.8));
// skorbord
const sbC = document.createElement('canvas'); sbC.width = 512; sbC.height = 192; const sbG = sbC.getContext('2d'); const sbT = new THREE.CanvasTexture(sbC); sbT.colorSpace = THREE.SRGBColorSpace; let sbKey = '';
const sbM = new THREE.Mesh(new THREE.PlaneGeometry(8, 3), new THREE.MeshBasicMaterial({ map: sbT })); sbM.position.set(0, 10.4, -21.6); pitch.add(sbM); block(pitch, C('#222'), 8.4, 3.4, .3, 0, 10.4, -21.8); block(pitch, C('#444'), .4, 9, .4, -3, 4.5, -21.8); block(pitch, C('#444'), .4, 9, .4, 3, 4.5, -21.8);
function drawSB(label, h, a, time, red) { const k = [label, h, a, time, red].join('|'); if (k === sbKey) return; sbKey = k; const g = sbG; g.fillStyle = '#0b0f18'; g.fillRect(0, 0, 512, 192); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#ffd84a'; g.font = '900 30px Impact,"DejaVu Sans",sans-serif'; g.fillText(label, 256, 30); g.fillStyle = '#fff'; g.font = '900 34px Impact,"DejaVu Sans",sans-serif'; g.fillText('ABD FC', 110, 100); g.fillText('RAKİP SK', 402, 100);
  g.font = '900 72px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = '#ffd84a'; g.fillText(h + '-' + a, 256, 102); g.fillStyle = red ? '#ff3b3b' : '#9fb3d9'; g.font = '900 30px "DejaVu Sans",sans-serif'; g.fillText(time, 256, 165); sbT.needsUpdate = true; }
// top
const ballTex = pixTex(64, 32, g => { g.fillStyle = '#fafafa'; g.fillRect(0, 0, 64, 32); g.fillStyle = '#111'; for (let i = 0; i < 6; i++) g.fillRect(i * 11 + (i % 2) * 3, (i % 2) * 14 + 4, 7, 7); });
const ball = new THREE.Mesh(new THREE.SphereGeometry(.22, 16, 12), L(ballTex)); scene.add(ball); hid(ball);
// kupa
const cup = new THREE.Group(); scene.add(cup); hid(cup); const GOLD = new THREE.MeshLambertMaterial({ color: '#ffcf33', emissive: '#5a4000' });
block(cup, C('#3a2a1a'), .3, .12, .3, 0, 0, 0); block(cup, GOLD, .08, .25, .08, 0, .18, 0); const cupB = new THREE.Mesh(new THREE.CylinderGeometry(.24, .1, .35, 12), GOLD); cupB.position.y = .47; cup.add(cupB);
for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.09, .025, 6, 12), GOLD); h.position.set(s * .27, .5, 0); cup.add(h); }
// kaka
const poo = new THREE.Group(); scene.add(poo); hid(poo); const BR = C('#6b3f1f'); [[.5, .14, 0], [.38, .13, .13], [.26, .12, .25], [.12, .1, .35]].forEach(([w, h, y]) => block(poo, BR, w, h, w, 0, y + h / 2, 0));
const censor = new THREE.Sprite(new THREE.SpriteMaterial({ map: pixTex(128, 48, g => { g.fillStyle = '#000'; g.fillRect(0, 0, 128, 48); g.fillStyle = '#fff'; g.font = '900 26px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SANSÜR', 64, 25); }, true), depthTest: false })); censor.renderOrder = 5; scene.add(censor); hid(censor);
const sweat = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(BOX, new THREE.MeshBasicMaterial({ color: '#7fd0ff' })); scene.add(m); sweat.push(hid(m)); }
// formalar
const numTex = (n, bg, fg) => pixTex(64, 64, g => { g.fillStyle = bg; g.fillRect(0, 0, 64, 64); g.fillStyle = fg; g.font = '900 40px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 32, 36); }, true);
function jersey(c, col, num, fg, shorts) { const P = [], pl = C(col), bk = new THREE.MeshLambertMaterial({ map: numTex(num, col, fg) }); const tg = new THREE.Group(); c.body.add(tg); P.push(hid(tg));
  const m = new THREE.Mesh(BOX, [pl, pl, pl, pl, pl, bk]); m.scale.set(.54, .66, .29); m.position.set(0, 1.16, 0); tg.add(m);
  [c.armL, c.armR].forEach(a => { const g = new THREE.Group(); a.add(g); P.push(hid(g)); block(g, pl, .28, .3, .28, 0, -.06, 0); });
  [c.legL, c.legR].forEach(l => { const g = new THREE.Group(); l.add(g); P.push(hid(g)); block(g, C(shorts), .28, .28, .28, 0, -.14, 0); }); return P; }
const KIT = new Map();
KIT.set(sen, jersey(sen, '#ffd84a', '10', '#1b5e20', '#1b5e20')); KIT.set(osman, jersey(osman, '#ffd84a', '7', '#1b5e20', '#1b5e20')); KIT.set(yusuf, jersey(yusuf, '#ffd84a', '9', '#1b5e20', '#1b5e20'));
extras.forEach((c, i) => KIT.set(c, jersey(c, '#d32f2f', String(3 + i * 2), '#ffffff', '#ffffff'))); KIT.set(usta, jersey(usta, '#7b3fe4', '1', '#ffffff', '#222222')); KIT.set(hoca, jersey(hoca, '#111111', 'H', '#ffd84a', '#111111'));
const show = c => { c.root.visible = true; (KIT.get(c) || []).forEach(p => p.visible = true); };
const at = (c, x, z, ry) => { show(c); c.root.position.set(PX + x, 0, z); if (ry !== undefined) c.root.rotation.y = ry; };
function run(c, t, x0, z0, x1, z1, t0, t1, sp = 13) { const k = clamp((t - t0) / (t1 - t0)); show(c); c.root.position.set(PX + lerp(x0, x1, k), 0, lerp(z0, z1, k)); c.root.rotation.y = Math.atan2(x1 - x0, z1 - z0); if (k > 0 && k < 1) c.walk(t, sp, .9); }
const cheer = (c, t, i = 0) => { c.face('happy'); c.root.position.y = Math.abs(Math.sin(t * 9 + i)) * .35; c.armL.rotation.x = c.armR.rotation.x = -2.9; c.armL.rotation.z = -.3; c.armR.rotation.z = .3; };
const fall = (c, x, z, ry, k, h = .25) => { show(c); poseQ(c, V3(PX + x, lerp(.9, h, k), z), -k * 1.5, ry, 0, .9); };
const CAPS2 = [[0.4, 2.52, "ABDULLAH'IN TAKIMI HEP KAYBEDİYORDU."], [2.82, 5.04, "TA Kİ ABDULLAH SAHAYA ÇIKANA KADAR."], [5.84, 6.86, "BİRİNCİ MAÇ."], [6.96, 8.48, "SKOR SIFIR-SIFIR."], [8.88, 10.9, "ABDULLAH TOPUN ARKASINA GEÇTİ..."], [11.1, 12.82, "VE OSSSSURDU. 💨"], [13.52, 15.04, "TOP ROKET GİBİ UÇTU."], [15.24, 16.06, "GOOOL! ⚽"], [17.06, 18.08, "İKİNCİ MAÇ."], [18.28, 20.1, "RAKİP KALECİ DUVAR GİBİYDİ."], [20.5, 22.32, "ABDULLAH KALEYE YAKLAŞTI"], [22.42, 24.14, "VE OSSSSURDU. 💨"], [24.84, 25.96, "KALECİ BAYILDI."], [26.36, 27.18, "GOOOL! ⚽"], [28.18, 29.3, "FİNAL MAÇI."], [29.5, 30.62, "SON DAKİKA."], [30.92, 32.64, "ABDULLAH ÇOK SIKIŞTI..."], [32.84, 34.16, "VE SAHADA SIÇTI. 💩"], [34.96, 36.28, "RAKİPLER KAYDI."], [36.58, 38.0, "HEPSİ YERE DÜŞTÜ."], [38.5, 40.22, "ABDULLAH TEK BAŞINA GİTTİ."], [40.42, 41.14, "GOOOL! ⚽"], [42.14, 43.46, "ŞAMPİYON OLDUK!"], [43.86, 45.28, "KUPA BİRAZ KOKUYORDU."], [45.88, 48.0, "MAÇ KAZANDIRAN ARKADAŞINA GÖNDER."]];
const F1 = 11.35, F2 = 22.75, POO = 33.3, GL1 = 15.2, GL2 = 26.36, GL3 = 40.4;
const STAMPS2 = [[3.6, '10 NUMARA 🔥', '#ffd84a'], [F1, 'OSSSSS 🚀', '#9ccf5a'], [GL1, 'GOOOL! ⚽', '#ffd84a'], [18.7, 'DUVAR GİBİ 💪', '#b26bff'], [F2, 'OSSSSS 💨', '#9ccf5a'], [24.9, 'BAYILDI 😵', '#ff4f4f'], [GL2, 'GOOOL! ⚽', '#ffd84a'], [31.4, 'SIKIŞTI 😰', '#7fd0ff'], [33.95, 'SANSÜR 💩', '#c58a4a'], [35.1, 'KAYDI 🍌', '#ffd84a'], [GL3, 'GOOOL! ⚽', '#ffd84a'], [42.3, 'ŞAMPİYON 🏆', '#ffd84a'], [44.2, 'KOKUYOR 🤢', '#9ccf5a']];
const ballArc = (t, t0, t1, p0, p1, hgt) => { const k = clamp((t - t0) / (t1 - t0)); return V3(lerp(p0.x, p1.x, k), lerp(p0.y, p1.y, k) + Math.sin(Math.PI * k) * hgt, lerp(p0.z, p1.z, k)); };
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-4);
  if (CARD !== null) return renderCard(t);
  el.title.style.top = ''; el.small.style.top = ''; el.title.style.fontSize = ''; el.title.style.transform = '';
  all.concat([usta]).forEach(c => { c.reset(); c.root.rotation.order = 'YXZ'; c.root.quaternion.identity(); c.root.scale.setScalar(c === osman ? 1.1 : c === usta ? 1.15 : c === hoca ? 1.13 : c === doc ? 1.05 : 1); c.head.rotation.set(0, 0, 0); c.root.visible = false; c.body.rotation.set(0, 0, 0); }); parts.forEach(m => m.visible = false);
  sen.body.children[0].scale.set(1, 1, 1);
  big.visible = false; heli.forEach(m => m.visible = false); heliStr.visible = false; pool.visible = false;
  G.forEach(g => g.visible = false); room.visible = false; gM.visible = false; gO.visible = false; G2.visible = false; G2.position.set(OX, 0, 0); bus.visible = false;
  drops.forEach(m => m.visible = false); splats2.forEach(m => m.visible = false); geyser.forEach(m => m.visible = false); pipeSegs.forEach(([m, j]) => { m.visible = false; j.visible = false; }); tipCap.visible = false; flood.visible = false; vPipe.forEach(m => m.visible = false); tramp.visible = false; clouds.forEach(m => m.visible = false);
  amb.visible = false; heliG.visible = false; rope.visible = false; kit.visible = false; simit.visible = false; tube.visible = false; ambGlow.intensity = 0; pink.intensity = 0; glow.visible = false; auraP.forEach(m => m.visible = false);
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.15) contrast(1.06)';
  const A = sen; shades.visible = false; pitch.visible = true; ball.visible = true; const night = t > 28.1;
  if (night) lights('#0b1230', null, .6, 1.1, V3(PX + 8, 30, 14), V3(PX, 0, 0)); else lights('#8fd3ff', null, 1.0, .9, V3(PX + 10, 30, 15), V3(PX, 0, 0));
  const goalCheer = [GL1, GL2, GL3].some(g => t > g && t < g + 2.5) || t > 42;
  stands.forEach((s, i) => s.position.y = 4.1 + (goalCheer ? Math.abs(Math.sin(t * 10 + i)) * .25 : 0));
  // skorbord
  if (t < 5.8) drawSB('LİG MAÇI', 0, 7, '90:00', false); else if (t < 17) drawSB('1. MAÇ', t > GL1 ? 1 : 0, 0, t > GL1 ? 'GOL!' : '12:00', false); else if (t < 28.1) drawSB('2. MAÇ', t > GL2 ? 1 : 0, 0, t > GL2 ? 'GOL!' : '45:00', false);
  else drawSB('FİNAL', t > GL3 ? 1 : 0, 0, t > GL3 ? '90:00' : t > 29.4 ? '89:' + String(Math.min(59, 50 + Math.floor((t - 29.4) * 2))).padStart(2, '0') : '89:50', t > 29.4 && t < GL3 && Math.sin(t * 10) > 0);
  goals.forEach(g => g.userData.back.position.x = (g.position.x > 0 ? 1 : -1) * (1.0 + ([GL1, GL2, GL3].some(q => t > q && t < q + .5) && g.position.x > 0 ? .35 * Math.sin(seg(t, ...[GL1, GL2, GL3].filter(q => t > q).slice(-1).map(q => [q, q + .5])[0]) * Math.PI) : 0)));
  const opp = extras, mates = [osman, yusuf];
  let bp = V3(PX, .22, 0), say = null;
  // ---- SAHNELER ----
  if (t < 2.5) { // hep kaybediyordu
    mates.forEach((c, i) => { at(c, -2 - i * 1.2, 1 + i, Math.PI / 2); c.face('scared'); c.head.rotation.x = .5; c.armL.rotation.x = c.armR.rotation.x = .2; });
    opp.forEach((c, i) => { at(c, 2 + i * 1.3, -1 + (i % 2) * 2); cheer(c, t, i); }); at(usta, 18, 0, -Math.PI / 2); at(hoca, 0, 3, 0);
    bp.set(PX + 1, .22, 2); cam.set(PX - 6, 4.5, 11); look.set(PX + 1, .8, 0); fov = 55; }
  else if (t < 5.8) { // giriş
    run(A, t, -9, 9, -4, 3, 2.6, 5.6, 7); shades.visible = true; A.face('happy');
    mates.forEach((c, i) => { at(c, -2 - i * 1.4, 1.5 + i * .6); faceTo(c, A.root.position.x, A.root.position.z); c.face('shock'); });
    const p = A.root.position; cam.set(p.x + 1.6, .7, p.z - 2.6); look.set(p.x, 1.2, p.z); fov = 55; ball.visible = false; }
  else if (t < 8.4) { // 1. maç, skor
    A.root.visible = false; cam.set(PX, 8.4, -9); look.set(PX, 10.3, -21.6); fov = 50; if (t < 6.9) { setHTML(el.title, '1. MAÇ ⚽'); } ball.visible = false; }
  else if (t < 13.5) { // topun arkasına geçti + osurdu
    at(A, -.55, 0, -Math.PI / 2); A.face(t < F1 ? 'sneaky' : 'relaxed'); A.body.rotation.x = t > 9.5 ? .55 : .2; A.armL.rotation.x = A.armR.rotation.x = -.6;
    opp.forEach((c, i) => { at(c, 4 + i * 2, -3 + i * 1.8); faceTo(c, PX, 0); c.face(t > F1 + .3 ? 'shock' : 'happy'); }); at(usta, 19.4, 0, -Math.PI / 2); mates.forEach((c, i) => { at(c, -3, -2 + i * 4); faceTo(c, PX, 0); c.face(t > F1 ? 'shock' : 'happy'); });
    if (t > F1 + .1) bp = ballArc(t, F1 + .1, GL1, V3(PX, .22, 0), V3(PX + 20.4, 1.8, .9), 7);
    A.root.updateMatrixWorld(true); puffs(t, A.root.localToWorld(V3(0, .85, -.3)), V3(1, .15, 0), F1, 1.6, 14, 0, 1.2);
    if (t < F1 + .15) { cam.set(PX - .3, 1.2, 4.2); look.set(PX - .3, .8, 0); fov = 54; } else { cam.set(bp.x - 3.2, bp.y + .5, bp.z + 2.6); look.set(bp.x + 3, bp.y, bp.z); fov = 62; shk = t < F1 + .5 ? .05 : .015; } }
  else if (t < 17.0) { // roket gol
    bp = ballArc(t, F1 + .1, GL1, V3(PX, .22, 0), V3(PX + 20.4, 1.8, .9), 7); if (t > GL1) bp = V3(PX + 20.6 + .3 * Math.sin(seg(t, GL1, GL1 + .5) * Math.PI), Math.max(.22, 1.8 - (t - GL1) * 3), .9);
    const dv = eo(seg(t, 14.7, 15.1)); show(usta); poseQ(usta, V3(PX + 19.4, lerp(1.0, .5, dv), dv * -1.3), 0, -Math.PI / 2, -dv * 1.3, .9); usta.face(t > GL1 ? 'scared' : 'shock');
    if (t < 14.5) { cam.set(bp.x - 3.2, bp.y + .5, bp.z + 2.6); look.set(bp.x + 3, bp.y, bp.z); fov = 62; shk = .015; } else if (t < GL1 + .1) { cam.set(PX + 24.5, 1.8, 3.5); look.copy(bp); fov = 60; } else { at(A, 6, 3); cheer(A, t); A.root.rotation.y = .4; mates.forEach((c, i) => { at(c, 4.6 + i * 2.6, 1.6, .2); cheer(c, t, i + 1); }); cam.set(PX + 7.2, 1.7, 7.5); look.set(PX + 6, 1.4, 2.5); fov = 55; burst(t, GL1 + .1, V3(PX + 6, 4, 3), { n: 60, spd: 3, up: 1, col: ['#ffd84a', '#1b5e20', '#ffffff', '#ff4fa8'], size: .09, grav: 2.5, life: 1.8 }); }
    for (let j = 0; j < 30; j++) { const tt = t - j * .06; if (tt < F1 + .1 || tt > GL1) continue; const p = ballArc(tt, F1 + .1, GL1, V3(PX, .22, 0), V3(PX + 20.4, 1.8, .9), 7), m = fC[j]; m.visible = true; m.position.copy(p); m.scale.setScalar(.15 + j * .02); m.material.opacity = .5 * (1 - j / 30); } }
  else if (t < 28.1) { // 2. maç
    const S = 1.6; show(usta); usta.root.scale.setScalar(S); usta.root.position.set(PX + 19.6, 0, 0); usta.root.rotation.y = -Math.PI / 2;
    if (t < 17.9) { cam.set(PX, 8.4, -9); look.set(PX, 10.3, -21.6); fov = 50; setHTML(el.title, '2. MAÇ ⚽'); ball.visible = false; }
    else if (t < 20.45) { usta.face('angry'); usta.armL.rotation.z = -1.3; usta.armR.rotation.z = 1.3; at(osman, 12, 1.2); faceTo(osman, PX + 19.6, 0); if (t < 18.9) osman.legR.rotation.x = -seg(t, 18.6, 18.9) * 1.2;
      bp = t < 18.9 ? V3(PX + 12.4, .22, 1.0) : t < 19.4 ? V3(lerp(PX + 12.4, PX + 18.9, seg(t, 18.9, 19.4)), lerp(.22, 1.6, seg(t, 18.9, 19.4)), lerp(1, .3, seg(t, 18.9, 19.4))) : ballArc(t, 19.4, 20.4, V3(PX + 18.9, 1.6, .3), V3(PX + 13, .22, 4), 2); if (t > 19.4) osman.face('shock');
      cam.set(PX + 9.5, 2.3, 5.5); look.set(PX + 17.5, 1.3, 0); fov = 54; }
    else { usta.face(t < F2 ? 'angry' : t < 24.8 ? 'shock' : 'scared'); usta.armL.rotation.z = -1.3; usta.armR.rotation.z = 1.3;
      const k = clamp((t - 20.5) / 1.7); show(A); A.root.position.set(PX + lerp(15, 18.4, k), 0, 0); A.root.rotation.y = Math.PI / 2 + Math.PI; A.face('sneaky'); if (k < 1) A.walk(t, 6, .3); if (t > 22.2 && t < 25.6) A.body.rotation.x = .5;
      if (t > 24.8) { const kf = eo(seg(t, 24.85, 25.4)); usta.root.visible = false; show(usta); poseQ(usta, V3(PX + 19.6 + kf * .6, lerp(1.45, .4, kf), 0), -kf * 1.5, -Math.PI / 2, 0, 1.45); usta.root.scale.setScalar(S); if (t > 25.4) starRing(t, V3(PX + 20.2, 0, 0), .9, .45); }
      A.root.updateMatrixWorld(true); puffs(t, A.root.localToWorld(V3(0, .85, -.3)), V3(1, .25, 0), F2, 2.2, 22, 0, 1.5);
      bp = V3(PX + 18.2, .22, .5); if (t > 25.9) { bp = V3(lerp(PX + 18.2, PX + 20.6, seg(t, 25.9, 26.4)), .22, .5); A.root.rotation.y = Math.PI / 2; A.legR.rotation.x = -seg(t, 25.7, 25.9) * 1.1; A.body.rotation.x = 0; }
      if (t < GL2 + .1) { cam.set(PX + 16.2, 1.5, 4.2); look.set(PX + 19, 1.2, 0); fov = 56; } else { cheer(A, t); A.root.rotation.y = -1.2; mates.forEach((c, i) => { at(c, 15.5 + i * 1.6, -1.4 + i * 2.8); cheer(c, t, i + 1); faceTo(c, PX + 14, 2); }); cam.set(PX + 14.5, 1.6, 3.4); look.set(PX + 17.5, 1.3, 0); fov = 58; burst(t, GL2 + .1, V3(PX + 17.5, 4, 0), { n: 60, spd: 3, up: 1, col: ['#ffd84a', '#1b5e20', '#ffffff', '#ff4fa8'], size: .09, grav: 2.5, life: 1.8 }); } } }
  else if (t < 30.9) { // final, son dakika
    if (t < 29.4) { opp.forEach((c, i) => { at(c, 3 + i * 1.5, -2 + i * 1.2); faceTo(c, PX, 0); c.face('angry'); }); mates.forEach((c, i) => { at(c, -2.5, -1.5 + i * 3); faceTo(c, PX, 0); }); at(A, -1, 0, Math.PI / 2); at(usta, 19.4, 0, -Math.PI / 2); at(hoca, 0, 4, Math.PI);
      cam.set(PX - 7, 4.2, 10); look.set(PX + 2, .8, 0); fov = 55; setHTML(el.title, 'FİNAL 🏆'); bp.set(PX, .22, 0); }
    else { cam.set(PX, 8.4, -9); look.set(PX, 10.3, -21.6); fov = 50; ball.visible = false; } }
  else if (t < 34.9) { // sıkıştı + sıçtı
    at(A, 2, 0, t < 32.8 ? 0 : -Math.PI / 2); bp.set(PX + 3.2, .22, -.6);
    if (t < 32.8) { A.face('scared'); A.legL.rotation.z = -.18; A.legR.rotation.z = .18; A.body.rotation.z = Math.sin(t * 40) * .03; A.armL.rotation.x = A.armR.rotation.x = -.4; A.armL.rotation.z = .5; A.armR.rotation.z = -.5;
      const h = A.headPos(); sweat.forEach((m, i) => { const e = (t * 1.3 + i / 6) % 1; m.visible = true; m.scale.set(.05, .08, .05); m.position.set(h.x + (i % 2 ? .3 : -.3), h.y - e * .7, h.z + .1); }); cam.set(PX + 2.1, 1.5, 2.2); look.set(PX + 2, 1.35, 0); fov = 52; shk = .008; }
    else { const sq = t < 33.95; if (sq) { A.root.position.y = -.35; A.legL.rotation.x = A.legR.rotation.x = -1.5; A.body.rotation.x = -.1; A.face('relaxed'); censor.visible = true; censor.position.set(PX + 2.15, .55, 0); censor.scale.set(1.1, .42, 1); }
      else { A.root.position.x = PX + 2 + eo(seg(t, 33.95, 34.4)) * 1.2; A.face('happy'); } if (t > 33.4) { poo.visible = true; poo.position.set(PX + 1.9, 0, 0); } if (t > 33.95) puffs(t, V3(PX + 1.9, .3, 0), V3(0, 1, 0), 33.95, 3, 6, 40, .6);
      cam.set(PX - .5, 1.3, 3.6); look.set(PX + 2.2, .7, 0); fov = 55; } }
  else if (t < 38.45) { // kaydılar
    at(A, 3.2, -1.5, Math.PI / 2); A.face('happy'); bp.set(PX + 3.6, .22, -1.4); poo.visible = true; poo.position.set(PX + 1.9, 0, 0);
    opp.concat([usta]).forEach((c, i) => { const ti = 35.0 + i * .28, z = -.4 + i * .35; if (t < ti) { run(c, t, -5, z, 1.9, z, 33.9, ti, 14); c.face('angry'); } else { const k = eo(clamp((t - ti) / .9)); fall(c, 1.9 + k * 2.6, z, Math.PI / 2, Math.min(1, k * 1.6), .3); c.root.rotation.z += k * 2; c.face('shock'); c.legL.rotation.x = c.legR.rotation.x = -1.3 * k; if (t > 36.6 && i % 2 == 0) starRing(t + i, c.headPos(), c.headPos().y + .15, .25); } });
    if (t < 36.55) { cam.set(PX + 5.2, .8, 3.6); look.set(PX + 2.2, .4, 0); fov = 56; } else { cam.set(PX + 3.4, 5.8, 4.6); look.set(PX + 4.0, 0, 0); fov = 55; } }
  else if (t < 42.1) { // tek başına gol
    const k = clamp((t - 38.5) / 1.6); show(A); A.root.position.set(PX + lerp(3.6, 17.2, k), 0, lerp(-1.5, 0, k)); A.root.rotation.y = Math.PI / 2; A.face('happy'); if (k < 1) A.walk(t, 14, .9); opp.concat([usta]).forEach((c, i) => { fall(c, 4.5, -.4 + i * .35, Math.PI / 2, 1, .3); c.root.rotation.z += 2; c.face('scared'); });
    bp.set(A.root.position.x + .45, .22, A.root.position.z); if (t > 40.1) { bp.set(lerp(PX + 17.65, PX + 20.6, seg(t, 40.1, GL3)), .22 + seg(t, 40.1, GL3) * .8, 0); A.legR.rotation.x = -1.1; }
    if (t < GL3 + .1) { const p = A.root.position; cam.set(p.x - 3.4, 1.7, p.z + 2.2); look.set(PX + 19.5, 1, 0); fov = 60; } else { cheer(A, t); A.root.rotation.y = -Math.PI / 2; cam.set(PX + 14.2, 1.6, 2.6); look.set(PX + 17.2, 1.4, 0); fov = 58; burst(t, GL3 + .1, V3(PX + 18, 5, 0), { n: 60, spd: 4, up: 2, col: ['#ffd84a', '#ff4fa8', '#7fd0ff', '#ffffff', '#58ff3a'], size: .11, grav: 2, life: 1.9 }); } }
  else { // şampiyon + kupa
    at(A, 0, 0, 0); A.face('happy'); A.armL.rotation.x = A.armR.rotation.x = -3.0; A.armL.rotation.z = -.2; A.armR.rotation.z = .2; A.root.position.y = Math.abs(Math.sin(t * 4)) * .08; ball.visible = false;
    cup.visible = true; A.root.updateMatrixWorld(true); cup.position.copy(A.root.localToWorld(V3(0, 2.25, 0))); cup.rotation.y = t * .5;
    mates.forEach((c, i) => { at(c, i ? 1.3 : -1.3, -.4); faceTo(c, PX, 1.5); if (t < 43.85) cheer(c, t, i); else { c.face('scared'); c.armR.rotation.x = -2.7; c.armR.rotation.z = i ? .5 : .5; c.head.rotation.y = i ? .4 : -.4; } });
    if (t > 43.85) { A.face('relaxed'); puffs(t, cup.position.clone().add(V3(0, .5, 0)), V3(0, 1, 0), 43.85, 2.2, 10, 0, .8); puffs(t, cup.position.clone().add(V3(0, .5, 0)), V3(0, 1, 0), 44.9, 2.2, 10, 12, .8); }
    burst(t, 42.1, V3(PX, 6, 0), { n: 60, spd: 3, up: .5, col: ['#ffd84a', '#1b5e20', '#ffffff'], size: .09, grav: 1.6, life: 3.5 });
    cam.set(PX + .3, 1.9, 4.6); look.set(PX, 1.9, 0); fov = 56; }
  ball.position.copy(bp); ball.rotation.set(t * 8, t * 5, 0);
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .05; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0;
  const mt = t < 5.8 ? null : t < 17 ? '1. MAÇ' : t < 28.1 ? '2. MAÇ' : t < 42 ? 'FİNAL' : null;
  el.aura.style.opacity = mt ? 1 : 0; if (mt) { el.aura.querySelector('small').textContent = 'ABDULLAH FC'; setHTML(el.auraV, '⚽ ' + mt); el.aura.style.transform = ''; }
  const cap = timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.opacity = cap ? 1 : 0; el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /GOOOL/.test(cap) ? '#ffd84a' : '#fff';
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  const tw = [[0, 2.6, 'ABDULLAH<br>MAÇ KAZANDIRIYOR ⚽'], [5.85, 6.9, '1. MAÇ ⚽'], [17.05, 17.9, '2. MAÇ ⚽'], [28.2, 29.3, 'FİNAL 🏆']].find(([a, b]) => t >= a && t < b);
  if (tw) { setHTML(el.title, tw[2]); setHTML(el.small, ''); el.title.style.fontSize = tw[2].length > 20 ? '6cqw' : '7.5cqw'; el.title.style.top = '30%'; el.title.style.opacity = seg(t, tw[0], tw[0] + .25) * (1 - seg(t, tw[1] - .25, tw[1])); el.small.style.opacity = 0; }
  else if (t < 45.8) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'MAÇ KAZANDIRAN<br>ARKADAŞINA<br>GÖNDER ⚽'); setHTML(el.small, 'gol 1: osuruk 💨 · gol 2: osuruk 💨 · gol 3: 💩'); el.title.style.fontSize = '7.5cqw'; el.title.style.top = '42%'; el.small.style.top = '78%'; el.title.style.opacity = seg(t, 45.9, 46.3); el.small.style.opacity = seg(t, 46.4, 46.8); }
  if (t > 45.7) { fl = Math.max(fl, .62 * seg(t, 45.7, 46.1)); fcol = '#000'; }
  if (t < .3) { fl = 1 - t / .3; fcol = '#000'; }
  for (const g of [GL1, GL2, GL3]) if (t > g && t < g + .25) { fl = Math.max(fl, .45 * (1 - (t - g) / .25)); fcol = '#fff6c0'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
