// --- ABDULLAH ÖYLE BİR OSSSSURDU Kİ: 5 FELAKET ---
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const eo = x => easeOut(clamp(x));
const HIDE = []; const hid = m => { m.visible = false; HIDE.push(m); return m; };
const fC = []; for (let i = 0; i < 60; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshLambertMaterial({ color: i % 3 ? '#9ccf5a' : '#7fb848', transparent: true, opacity: .65, depthWrite: false, emissive: '#2a4a10' })); scene.add(m); fC.push(hid(m)); }
const stars = []; for (let i = 0; i < 4; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false })); scene.add(s); stars.push(hid(s)); }
const q = new THREE.Quaternion(), eu = new THREE.Euler();
function poseQ(c, center, ex, ey, ez = 0, h = .9) { eu.set(ex, ey, ez, 'YXZ'); q.setFromEuler(eu); c.root.quaternion.copy(q); c.root.position.copy(center).sub(V3(0, h, 0).applyQuaternion(q)); }
function puffs(t, src, back, t0, life, n, base, bigF) { const e = t - t0; if (e < 0 || e > life) return; for (let j = 0; j < n; j++) { const m = fC[(base + j) % fC.length]; m.visible = true; const k = 1 - Math.pow(1 - clamp(e / .9), 3), sp = .5 + hash(j + base) * 1.2; m.position.set(src.x + back.x * k * sp * bigF + (hash(j * 3 + base) - .5) * k * bigF, src.y + back.y * k * sp * bigF + (hash(j * 5) - .3) * k * bigF * .8 + e * .2, src.z + back.z * k * sp * bigF + (hash(j * 7 + base) - .5) * k * bigF); m.scale.setScalar((.12 + k * (.3 + hash(j) * .22)) * bigF); m.material.opacity = .65 * (1 - clamp((e - life * .5) / (life * .5))); } }
function fartOf(c, t, t0, life = 1.8, n = 14, base = 0, bigF = 1.2) { c.root.updateMatrixWorld(true); const src = c.root.localToWorld(V3(0, .8, -.3)); const back = c.root.localToWorld(V3(0, .8, -1.3)).sub(src); puffs(t, src, back, t0, life, n, base, bigF); }
function starRing(t, c, y, r = .35) { stars.forEach((s, i) => { const a = t * 5 + i * 1.57; s.visible = true; s.position.set(c.x + Math.cos(a) * r, y, c.z + Math.sin(a) * r); s.scale.setScalar(.22); }); }
const lights = (bg, fog, h, d, dp, dt) => { scene.background = new THREE.Color(bg); scene.fog = fog; hemi.intensity = h; dir.intensity = d; dir.position.copy(dp); dir.target.position.copy(dt); if (!dir.target.parent) scene.add(dir.target); };
const grpH = () => { const g = new THREE.Group(); scene.add(g); return hid(g); };
const BAS = m => new THREE.MeshBasicMaterial({ color: m });
// 1) deprem: arabalar + çatlak
const cars = ['#d32f2f', '#1e88e5', '#ffb300'].map((col, i) => { const g = grpH(); block(g, C(col), 2.2, .6, 1.1, 0, .5, 0); block(g, C(col), 1.2, .5, 1.0, -.1, 1.05, 0); block(g, BAS('#9fd8ff'), 1.22, .34, 1.02, -.1, 1.07, 0); [[-.7, .55], [.7, .55], [-.7, -.55], [.7, -.55]].forEach(([x, z]) => block(g, C('#111'), .42, .42, .2, x, .21, z)); return g; });
const CARP = [[14, 4.4], [27, 7.8], [33, 4.4]];
const crk = []; for (let k = 0; k < 24; k++) { const m = block(scene, C('#141414'), 1.35, .04, .28, 0, .03, 0); crk.push(hid(m)); }
// 2) kasırga: inekler + ağaçlar
const mkCow = () => { const g = grpH(); block(g, C('#f4f4f4'), 1.2, .65, .62, 0, .85, 0); block(g, C('#222'), .4, .3, .64, -.2, .95, 0); block(g, C('#222'), .3, .25, .64, .35, .75, 0); block(g, C('#f4f4f4'), .45, .45, .45, .78, 1.1, 0); block(g, C('#f2a0b0'), .12, .2, .3, 1.02, 1.0, 0); block(g, C('#ddd'), .08, .14, .08, .7, 1.38, .16); block(g, C('#ddd'), .08, .14, .08, .7, 1.38, -.16); [[-.45, .2], [.45, .2], [-.45, -.2], [.45, -.2]].forEach(([x, z]) => block(g, C('#f4f4f4'), .18, .55, .18, x, .27, z)); return g; };
const cows = [mkCow(), mkCow()];
const mkTree = () => { const g = grpH(); block(g, L(planks([110, 80, 50])), .5, 2.4, .5, 0, 1.2, 0); block(g, C('#2f7d32'), 2.2, 1.6, 2.2, 0, 2.9, 0); return g; };
const ftrees = [mkTree(), mkTree()];
// 3) tsunami: plaj
const BX = 2000, gB = new THREE.Group(); gB.position.x = BX; scene.add(gB); hid(gB);
block(gB, C('#f1d9a0'), 120, .2, 44, 0, -.1, 14); const sea = block(gB, new THREE.MeshLambertMaterial({ color: '#2aa7d6', transparent: true, opacity: .88 }), 400, .2, 200, 0, .1, -106);
const sun = new THREE.Mesh(SPH, BAS('#fff27a')); sun.scale.setScalar(9); sun.position.set(30, 45, -170); gB.add(sun);
const umb = new THREE.Group(); umb.position.set(3, 0, 6); gB.add(umb); block(umb, C('#eee'), .1, 2.4, .1, 0, 1.2, 0); { const m = new THREE.Mesh(new THREE.ConeGeometry(1.6, .7, 8), C('#ff4f6a')); m.position.y = 2.5; umb.add(m); }
block(gB, C('#3bb4ff'), 1.0, .03, 2.0, 4.4, .02, 7); block(gB, C('#ffd23a'), 1.0, .03, 2.0, -5, .02, 9);
const castle = new THREE.Group(); castle.position.set(-2, 0, 3); gB.add(castle); [[0, 0, 1.2, .6], [-.5, -.4, .35, 1.0], [.5, -.4, .35, 1.0], [-.5, .4, .35, 1.0], [.5, .4, .35, 1.0]].forEach(([x, z, w, h]) => block(castle, C('#d9b878'), w, h, w, x, h / 2, z));
const waveG = new THREE.Group(); scene.add(waveG); hid(waveG); const waveB = block(waveG, new THREE.MeshLambertMaterial({ color: '#33c486', emissive: '#0d3a22', transparent: true, opacity: .93 }), 70, 1, 7, 0, .5, 0); const foam = block(waveG, C('#e9fff4'), 70, .5, 2.2, 0, 1, 2.6);
const board = block(scene, C('#ff7a1a'), .55, .08, 1.9, 0, 0, 0); hid(board);
const flood2 = block(scene, new THREE.MeshLambertMaterial({ color: '#33c486', transparent: true, opacity: .75 }), 120, .1, 40, BX, .12, 14); hid(flood2);
// 4) kanalizasyon: uçan tuvaletler
const mkToilet = () => { const g = grpH(); block(g, C('#fafafa'), .45, .42, .55, 0, .21, 0); block(g, C('#fafafa'), .6, .08, .72, 0, .46, .05); block(g, C('#fafafa'), .6, .6, .22, 0, .8, -.3); block(g, C('#3bb4ff'), .44, .02, .5, 0, .5, .06); g.scale.setScalar(1.6); return g; };
const flyT = []; for (let i = 0; i < 8; i++) flyT.push(mkToilet());
const roofB = bld.filter(b => b.position.z < 0 && b.position.x > 12 && b.position.x < 70).slice(0, 8);
geyser.forEach(m => m.material.color.set('#5ec8ff')); drops.forEach((m, i) => m.material.color.set(i % 3 ? '#5ec8ff' : '#bfeaff'));
// 5) ay
const moonT = pixTex(64, 64, (g) => { g.fillStyle = '#e8e8dc'; g.fillRect(0, 0, 64, 64); const r = rng(5); for (let i = 0; i < 26; i++) { g.fillStyle = r() > .5 ? '#c4c4b4' : '#b0b0a2'; const x = r() * 64, y = r() * 64, s = 2 + r() * 7; g.beginPath(); g.arc(x, y, s, 0, 6.3); g.fill(); } });
const moon = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ map: moonT, fog: false })); scene.add(moon); hid(moon);
const MOON0 = V3(OX - 25, 60, -150), ROOF = V3(OX, 3.7, 0);
const starPts = (() => { const n = 500, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const th = hash(i) * 6.283, ph = .05 + hash(i + 1000) * 1.4, r = 900; a[i * 3] = OX + Math.cos(th) * Math.cos(ph) * r; a[i * 3 + 1] = Math.sin(ph) * r; a[i * 3 + 2] = Math.sin(th) * Math.cos(ph) * r; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); return new THREE.Points(g, new THREE.PointsMaterial({ color: '#ffffff', size: 2, sizeAttenuation: false, fog: false })); })(); scene.add(starPts); hid(starPts);
const tele = grpH(); { const tube = new THREE.Mesh(new THREE.CylinderGeometry(.22, .3, 2.2, 12), C('#e8e8e8')); tube.position.y = 1.7; tube.rotation.set(-.75, 0, .2); tele.add(tube); [[-.4, .3], [.4, .3], [0, -.45]].forEach(([x, z]) => { const m = block(tele, C('#444'), .08, 1.5, .08, x * .5, .7, z * .5); m.rotation.set(z * .4, 0, -x * .4); }); }
// zamanlama
const SC = [0, 5, 19, 33, 47, 61, 74];
const SAYS = [[75.5, 77.8, 'ABDULLAH', 'Pardon. 😅'], [70.6, 73.4, 'BİLİM İNSANI', 'AY NEREYE GİTTİ?! 🔭']];
const HEAD = [[5.2, 6.9, '1 · DEPREM 🏚️'], [19.2, 20.9, '2 · KASIRGA 🌪️'], [33.2, 34.9, '3 · TSUNAMİ 🌊'], [47.2, 48.9, '4 · KANALİZASYON 🚽'], [61.2, 62.9, '5 · AY 🚀']];
const CAPS2 = [[7.0, 9.3, 'ABDULLAH ŞEHRİN ORTASINDA OSSSSURDU. 💨'], [10.6, 12.1, 'BİNALAR SALLANDI. 🏢'], [12.3, 14.0, 'ARABALAR ZIPLADI. 🚗'], [14.2, 17.8, 'RİCHTER ÖLÇEĞİNE GÖRE: 9.9! 📈'],
  [21.0, 23.6, 'ABDULLAH ÇAYIRDA OSSSSURDU. 💨'], [23.8, 26.2, 'YEŞİL BİR HORTUM OLUŞTU. 🌪️'], [26.4, 31.0, 'AĞAÇLAR, İNEKLER VE CREEPER HAVAYA UÇTU. 🐄🌳'],
  [35.0, 38.2, 'ABDULLAH DENİZE GİRİP OSSSSURDU. 💨'], [38.4, 41.4, 'DEV BİR YEŞİL DALGA OLUŞTU. 🌊'], [41.6, 45.5, 'PLAJDAKİ HERKES KAÇTI. 🏃'],
  [49.0, 52.0, 'ABDULLAH TUVALETTE OSSSSURDU. 💨'], [52.2, 55.6, 'MAHALLEDEKİ BÜTÜN TUVALETLER AYNI ANDA PATLADI. 🚽💥'], [55.8, 59.5, 'SOKAKLAR FISKİYE OLDU. ⛲'],
  [63.0, 67.6, 'ABDULLAH GECE ÇATIDA YUKARI DOĞRU OSSSSURDU. 💨⬆️'], [67.8, 70.2, 'AY YÖRÜNGESİNDEN ÇIKTI. 🚀💨'], [70.4, 73.6, 'BİLİM İNSANLARI BİLE ŞAŞIRDI. 🔭😱'], [75.5, 78.4, 'ABDULLAH İSE SADECE: "PARDON" DEDİ. 😅']];
const STAMPS2 = [[1.35, 'OSSSSS 💨', '#9ccf5a'], [8.35, 'OSSSSS 💨', '#9ccf5a'], [10.7, 'GÜM GÜM 🏚️', '#ff9f1a'], [15.4, '9.9 📈', '#ff4f4f'], [21.95, 'OSSSSS 💨', '#9ccf5a'], [27.2, 'MÖÖÖ 🐄', '#ffffff'], [36.15, 'BLUP BLUP 💨', '#9ccf5a'], [39.6, 'SÖRF 🏄', '#3ad7ff'],
  [50.05, 'OSSSSS 💨', '#9ccf5a'], [52.5, 'PAT PAT PAT 🚽', '#3ad7ff'], [65.15, 'OSSSSS 🚀', '#9ccf5a'], [67.2, 'DONK 💥', '#ffd84a'], [76.6, 'PARDON 😅', '#ffd84a']];
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-4);
  if (CARD !== null) return renderCard(t);
  el.title.style.top = ''; el.small.style.top = ''; el.title.style.fontSize = '';
  all.forEach(c => { c.reset(); c.root.rotation.order = 'YXZ'; c.root.quaternion.identity(); c.root.scale.setScalar(c === osman ? 1.1 : c === usta ? 1.15 : c === hoca ? 1.13 : c === doc ? 1.05 : 1); c.head.rotation.set(0, 0, 0); c.root.visible = false; }); parts.forEach(m => m.visible = false);
  sen.body.children[0].scale.set(1, 1, 1);
  big.visible = false; heli.forEach(m => m.visible = false); heliStr.visible = false; pool.visible = false;
  G.forEach(g => g.visible = false); room.visible = false; gM.visible = false; gO.visible = false; G2.visible = false; G2.position.set(OX, 0, 0);
  drops.forEach(m => m.visible = false); splats2.forEach(m => m.visible = false); geyser.forEach(m => m.visible = false); pipeSegs.forEach(([m, j]) => { m.visible = false; j.visible = false; }); tipCap.visible = false; flood.visible = false; vPipe.forEach(m => m.visible = false); tramp.visible = false; clouds.forEach(m => m.visible = false);
  amb.visible = false; heliG.visible = false; rope.visible = false; kit.visible = false; simit.visible = false; tube.visible = false; ambGlow.intensity = 0; pink.intensity = 0; glow.visible = false; auraP.forEach(m => m.visible = false);
  HIDE.forEach(m => m.visible = false); creeper.visible = true; creeper.rotation.set(0, 0, 0); creeper.scale.set(1, 1, 1); creeper.position.set(0, 0, 0); cobble.visible = false;
  bowl.visible = true; watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', sayAt = null, filt = 'saturate(1.15) contrast(1.06)';
  const A = sen; A.root.visible = true; A.face('happy'); shades.visible = false;
  let aura = null;
  if (t < 5 || (t >= 19 && t < 33)) {
    // ===== GİRİŞ + 2) KASIRGA (çayır) =====
    G[3].visible = true; lights('#87c8ff', new THREE.Fog('#a8d8ff', 30, 110), 1.0, 1.1, V3(FX + 8, 14, 8), V3(FX, 0, 0));
    if (t < 5) {
      creeper.visible = false; A.root.position.set(FX - 1, 0, 1); A.face(t < 1.3 ? 'sneaky' : t < 2.6 ? 'shock' : 'happy'); if (t > 1.35) { A.armL.rotation.x = A.armR.rotation.x = -2.7; }
      fartOf(A, t, 1.35, 2.2, 18, 0, 1.8);
      if (t < 2.6) { cam.set(FX - .55, 1.55, 3.2); look.set(FX - 1, 1.3, 1); fov = 52; if (t > 1.35 && t < 1.9) shk = .1; }
      else { const k = eo(seg(t, 2.6, 4.2)); cam.set(FX - .55 + k * 3, 1.55 + k * 2.5, 3.2 + k * 5); look.set(FX - 1, 1.3, 1); fov = 55; }
    } else {
      const tc = V3(FX + 1.2 + Math.sin(t * .6) * 1.5, 0, -3.2);
      A.root.position.set(FX - 2.5, 0, 3.5);
      if (t < 23.0) { A.root.rotation.y = 0; A.face(t > 21.95 ? 'happy' : 'sneaky'); fartOf(A, t, 21.95, 1.6, 14, 46, 1.4); if (t > 21.95) shk = t < 22.3 ? .06 : 0; }
      else { faceTo(A, tc.x, tc.z); A.root.rotation.y += Math.PI; A.head.rotation.y = Math.PI * .8; A.face('happy'); shades.visible = t > 24.5; A.armR.rotation.x = t > 26.4 ? -2.4 : 0; }
      if (t > 22.6) { const nn = Math.floor(46 * eo(seg(t, 22.6, 24.8))); for (let j = 0; j < nn; j++) { const m = fC[j]; m.visible = true; const h = j / 46 * 15, a = t * 7 + j * .75, r = .35 + h * .32 + Math.sin(t * 3 + j) * .1; m.position.set(tc.x + Math.cos(a) * r, h, tc.z + Math.sin(a) * r); m.scale.setScalar(.45 + h * .09); m.material.opacity = .55; } }
      // uçan şeyler
      const fly = (obj, x0, z0, td, off, rr, spin) => { const e = t - td; if (e < 0) { obj.position.set(x0, 0, z0); obj.rotation.set(0, off, 0); return; } const k = eo(clamp(e / 2.2)); const a = t * 2.6 + off; const p0 = V3(x0, 0, z0), p1 = V3(tc.x + Math.cos(a) * rr, 2 + e * 2.2 + Math.sin(t * 2 + off) * .5, tc.z + Math.sin(a) * rr); obj.position.copy(p0.lerp(p1, k)); obj.rotation.set(e * spin, e * spin * .7 + off, e * spin * .4); };
      cows.forEach((cw, i) => { cw.visible = true; fly(cw, [FX + 4.5, FX - 4][i], [0.5, -5][i], [26.9, 27.5][i], i * 3, [3.5, 4.5][i], 2.2); }); ftrees.forEach((tr, i) => { tr.visible = true; fly(tr, [FX + 5, FX - 5.5][i], [-6, -2][i], [26.4, 26.6][i], i * 2 + 1, [5, 4][i], 1.4); });
      { const obj = new THREE.Object3D(); fly(obj, FX + 1.8, -1, 29.0, 4.5, 3, 3); creeper.position.set(obj.position.x - FX, obj.position.y, obj.position.z); creeper.rotation.copy(obj.rotation); crLegs.forEach((l, i) => l.rotation.x = Math.sin(t * 20 + i) * .8); }
      if (t < 21.0) { cam.set(FX - 1.5, 2.8, 12); look.set(FX - 1, 1.5, 0); fov = 58; }
      else if (t < 23.4) { cam.set(FX - 2.0, 1.75, 7.2); look.set(FX - 2.3, 1.3, 1.5); fov = 55; }
      else if (t < 26.4) { cam.set(FX - 3, 3.0, 16); look.set(FX, 5.5, -2); fov = 60; }
      else { cam.set(FX - 2 + Math.sin(t * .4) * 2, 5, 21); look.set(FX + .5, 7.5, -2); fov = 64; }
      shk = Math.max(shk, t > 23 ? .03 : 0); aura = ['FELAKET', '2/5 🌪️'];
    }
  } else if (t < 19) {
    // ===== 1) DEPREM (şehir) =====
    G2.visible = true; lights('#bfe3ff', new THREE.Fog('#c8e4f5', 60, 260), 1.0, 1.0, V3(OX + 40, 40, 30), V3(OX + 20, 0, 0));
    const env = t < 8.4 ? 0 : clamp((t - 8.4) / .5) * (1 - seg(t, 17.6, 18.8)), q2 = env * (t > 14.2 && t < 16 ? 1.8 : 1);
    G2.position.set(OX + (hash(Math.floor(t * 30)) - .5) * .35 * q2, (hash(Math.floor(t * 30) + 9) - .5) * .12 * q2, (hash(Math.floor(t * 30) + 5) - .5) * .25 * q2);
    A.root.position.set(OX + 20, 0, 7.5); A.face(t < 8.3 ? 'sneaky' : 'happy'); shades.visible = t > 9.3; if (t > 9.3) { A.armR.rotation.x = -2.5; A.armR.rotation.z = .3; }
    fartOf(A, t, 8.35, 2.0, 18, 0, 1.6);
    const nc = Math.floor(24 * eo(seg(t, 8.5, 10.4))); crk.forEach((m, k) => { if (k >= nc) return; m.visible = true; const side = k % 2 ? 1 : -1, s = Math.floor(k / 2); m.position.set(OX + 20 + side * (s * 1.25 + .7), .03, 6.2 + Math.sin(s * 1.7) * .4); m.rotation.y = (s % 2 ? .35 : -.35) * side; m.scale.z = 1 + env * .8; });
    cars.forEach((cr, i) => { cr.visible = true; const [x, z] = CARP[i]; const b = t > 12.3 ? Math.abs(Math.sin((t - 12.3) * 4.2 + i)) * 1.6 * env : t > 8.4 ? Math.abs(Math.sin(t * 9 + i)) * .12 * env : 0; cr.position.set(OX + x + G2.position.x - OX, b, z); cr.rotation.set(t > 12.3 ? Math.sin(t * 5 + i) * .35 * env : 0, i * .2, t > 12.3 ? Math.sin(t * 4 + i * 2) * .3 * env : 0); });
    if (t > 10.6 && t < 13) burst(t, 10.6, V3(OX + 20, 1, -8), { n: 50, spd: 6, up: 3, col: ['#d9cdb0', '#b8ab90', '#8f8574'], size: .3, life: 2.2 });
    if (t < 8.35) { cam.set(OX + 20.6, 1.6, 10.6); look.set(OX + 20, 1.3, 7.5); fov = 52; }
    else if (t < 10.6) { cam.set(OX + 23, 2.0, 15); look.set(OX + 20, 2, 5); fov = 58; }
    else if (t < 12.3) { cam.set(OX + 20, 2.2, 16); look.set(OX + 20, 6, -10); fov = 62; }
    else if (t < 14.2) { cam.set(OX + 30, 2.0, 15); look.set(OX + 25, 1.2, 5.5); fov = 60; }
    else { const k = seg(t, 14.2, 19); cam.set(OX + 20 + k * 4, 13 + k * 3, 32); look.set(OX + 22, 3, 0); fov = 58; }
    shk = Math.max(shk, env * .07); aura = t > 14.2 ? ['RİCHTER', '📈 ' + (Math.min(9.9, seg(t, 14.2, 15.4) * 9.9)).toFixed(1)] : ['FELAKET', '1/5 🏚️'];
  } else if (t < 47) {
    // ===== 3) TSUNAMİ (plaj) =====
    gB.visible = true; lights('#8fd3ff', new THREE.Fog('#bfe8ff', 60, 260), 1.05, 1.1, V3(BX + 20, 30, 10), V3(BX, 0, 0));
    const people = [extras[0], extras[1], extras[2], yusuf], P0 = [[3.8, 7.2], [-4.5, 9], [-1.2, 4.2], [1, 10]];
    const wz = t < 39.8 ? -9 : lerp(-9, 32, seg(t, 39.8, 45.2)), wh = t < 38.4 ? 0 : t < 39.8 ? 7 * eo(seg(t, 38.4, 39.8)) : 7 * (1 - seg(t, 44.0, 45.2) * .9);
    waveG.visible = t > 38.4 && t < 45.2; waveG.position.set(BX, 0, wz); waveB.scale.y = Math.max(.01, wh); waveB.position.y = wh / 2; foam.position.y = wh + .1; foam.position.z = 2.6 + Math.sin(t * 3) * .2;
    people.forEach((c, i) => { c.root.visible = true; const [x0, z0] = P0[i]; let x = BX + x0, z = z0, y = 0;
      if (t < 40.6) { c.root.rotation.y = Math.PI; c.face('happy'); if (i === 1) c.sit(); }
      else { const run = (t - 40.6) * 3.6; z = z0 + run; c.root.rotation.y = 0; c.walk(t, 16, 1.2); c.face('scared'); c.armL.rotation.x = c.armR.rotation.x = -2.8 + Math.sin(t * 16 + i) * .3;
        if (wz + 3.5 > z) { z = wz + 3.5 + i * .4; y = wh * .7 + Math.sin(t * 6 + i) * .3; c.root.rotation.x = t * 4 + i; } }
      if (t > 45.2) { z = 26 + i * 1.2; x = BX + x0 * 1.4; y = 0; c.root.rotation.set(0, Math.PI, 0); c.sit(); c.face('shock'); }
      c.root.position.set(x, y, z); });
    if (t > 45.2) starRing(t, people[2].root.position, 1.55, .3);
    castle.visible = !(wz + 3 > 3); umb.rotation.z = wz + 3 > 6 ? -1.3 : 0; umb.position.z = wz + 3 > 6 ? Math.min(28, wz + 3.5) : 6; flood2.visible = t > 44.0;
    if (t < 38.4) { A.root.position.set(BX, -.65, -9); A.face(t > 36.15 ? 'happy' : 'sneaky'); A.root.rotation.y = 0; if (t > 36.15) { for (let j = 0; j < 40; j++) { const e = ((t - 36.15) * 1.4 + j / 40) % 1; const m = fC[j]; m.visible = true; m.position.set(BX + (hash(j) - .5) * 2.2, .2 + e * .4, -9.6 + (hash(j + 4) - .5) * 1.6); m.scale.setScalar(.12 + e * .35); m.material.opacity = .7 * (1 - e); } if (t < 36.6) shk = .05; } }
    else if (t < 45.2) { const ay = wh + .04; board.visible = true; board.position.set(BX, ay, wz + 1.2); board.rotation.set(-.15, .5, 0); A.root.position.set(BX, ay + .04, wz + 1.2); A.root.rotation.y = .5 + Math.PI / 2; A.armL.rotation.z = -1.3; A.armR.rotation.z = 1.3; A.legL.rotation.x = -.3; A.legR.rotation.x = .3; A.face('happy'); shades.visible = t > 39.4; }
    else { board.visible = true; board.position.set(BX - 1.2, .9, 24.5); board.rotation.set(-1.45, 0, 0); A.root.position.set(BX, .02, 24.5); A.root.rotation.y = 0; shades.visible = true; A.armL.rotation.x = -2.6; A.armR.rotation.x = -2.6; A.face('happy'); }
    if (t < 35.0) { cam.set(BX + 3, 4, 20); look.set(BX, 1.2, -6); fov = 58; }
    else if (t < 38.4) { cam.set(BX + 1.4, 1.5, -5.0); look.set(BX, .7, -9); fov = 52; }
    else if (t < 41.6) { const p = A.root.position; cam.set(BX + 6.5, Math.max(1.5, wh * .9), p.z + 7); look.set(BX, Math.max(1, wh * .75), p.z - 1); fov = 60; }
    else if (t < 45.2) { cam.set(BX + 9, 4.5, 26); look.set(BX, 3, 8); fov = 64; }
    else { cam.set(BX + 2.5, 2.2, 32); look.set(BX, 1.0, 25); fov = 58; }
    if (t > 38.4 && t < 45.2) shk = Math.max(shk, .03); aura = ['FELAKET', '3/5 🌊'];
  } else if (t < 61) {
    // ===== 4) KANALİZASYON =====
    if (t < 52.1) {
      gO.visible = true; lights('#cfe8f2', null, 1.0, .7, V3(OX, 10, 5), V3(OX - 2, 0, -2));
      const lift = t > 50.05 ? Math.sin(clamp((t - 50.05) / .9) * Math.PI) * 1.1 : 0;
      A.root.position.set(OX - 2, .1 + lift, -2.1); A.sit(); A.armL.rotation.x = -1.2; A.armR.rotation.x = -1.3; A.face(t > 50.05 ? 'shock' : t > 49 ? 'sneaky' : 'relaxed'); if (t > 50.9) A.face('happy');
      puffs(t, V3(OX - 2, .6, -2.0), V3(0, .3, 1.4), 50.05, 1.9, 16, 0, 1.3);
      if (t > 50.05) geyser.forEach((m, i) => { const e = (t - 50.05) - i * .02; if (e < 0 || e > 1.2) return; m.visible = true; m.position.set(OX - 2 + (hash(i) - .5) * .5, .55 + e * 3.2 - e * e * 2.2, -2.15 + (hash(i + 3) - .5) * .5 + e * .5); m.scale.setScalar(.12 + hash(i) * .08); });
      const tl = seg(t, 47, 52); cam.set(OX - 2 + 2.4 * Math.sin(.4 + tl * .4), 1.7, -2.1 + 2.4 * Math.cos(.4 + tl * .4)); look.set(OX - 2, 1.0, -2.1); fov = 55; if (t > 50.05 && t < 50.5) shk = .07;
    } else {
      G2.visible = true; lights('#bfe3ff', new THREE.Fog('#c8e4f5', 60, 260), 1.0, 1.0, V3(OX + 40, 40, 30), V3(OX + 30, 0, 0));
      if (t < 55.8) {
        roofB.forEach((b, i) => { const tt0 = 52.3 + i * .13, e = t - tt0; const T = flyT[i]; const top = b.position.y + b.scale.y / 2; const x = OX + b.position.x, z = b.position.z; if (e < 0) return; T.visible = true; T.position.set(x, top + e * 9 - e * e * .9, z); T.rotation.set(e * 3, e * 2 + i, e * 1.5);
          for (let k = 0; k < 5; k++) { const m = geyser[i * 5 + k]; m.visible = true; const f = (k + .5) / 5; m.position.set(x + Math.sin(t * 9 + k) * .1, top + (T.position.y - top) * f, z); m.scale.set(.6, Math.max(.3, (T.position.y - top) / 5 * .6), .6); } });
        if (t > 52.3 && t < 53.6) burst(t, 52.3, V3(OX + 30, 12, -12), { n: 40, spd: 10, up: 6, col: ['#ffffff', '#5ec8ff'], size: .4, life: 1.8, grav: 4 });
        cam.set(OX + 36, 16, 34); look.set(OX + 38, 9, -12); fov = 60; shk = t < 53.5 ? .04 : .01;
      } else {
        const FXS = [14, 22, 38, 46, 54, 62];
        drops.forEach((m, i) => { const f = Math.floor(i / 20), k = i % 20; const ph = ((t * .9 + k / 20) % 1); const a = k * 2.4 + f, gr = clamp((t - 55.8 - f * .08) / .6); if (gr <= 0) return; m.visible = true; m.position.set(OX + FXS[f] + Math.cos(a) * ph * 2.2, 26 * ph * (1 - ph) * gr + .1, 6 + Math.sin(a) * ph * 2.2); m.scale.setScalar(.22 + ph * .15); });
        A.root.position.set(OX + 30, 0, 8.5); A.face('happy'); shades.visible = true; A.armL.rotation.x = A.armR.rotation.x = -2.6 + Math.sin(t * 8) * .3;
        [yusuf, vefa].forEach((c, i) => { c.root.visible = true; const x = OX + 25 + i * 11 + (t - 55.8) * (i ? -1.4 : 1.4) * 0; c.root.position.set(x + Math.sin(t * 2 + i) * 2.5, 0, 10 + i); c.root.rotation.y = Math.cos(t * 2 + i) > 0 ? Math.PI / 2 : -Math.PI / 2; c.walk(t, 16, 1.2); c.face('scared'); c.armL.rotation.x = c.armR.rotation.x = -2.8; });
        cam.set(OX + 30 + Math.sin(t * .3) * 3, 2.6, 21); look.set(OX + 32, 3.4, 3); fov = 62;
      }
    }
    aura = ['FELAKET', '4/5 🚽'];
  } else {
    // ===== 5) AY + KAPANIŞ =====
    G2.visible = true; lights('#070b22', new THREE.Fog('#070b22', 80, 400), .35, .35, V3(OX - 20, 40, -60), V3(OX, 0, 0)); starPts.visible = true;
    const hitT = 67.2; let mp = MOON0.clone(); moon.material.color.set('#ffffff');
    if (t > hitT) { const e = t - hitT; mp.add(V3(e * e * 22 + e * 8, e * 6, -e * e * 30)); moon.material.color.set(new THREE.Color('#ffffff').lerp(new THREE.Color('#b6ff9a'), clamp(e * 2))); moon.rotation.set(e * 2, e * 3, 0); }
    moon.visible = t < 72.5; moon.position.copy(mp); moon.scale.setScalar(16);
    if (t < 64.3 || t >= 74) { A.root.position.copy(ROOF); faceTo(A, ROOF.x + 3, ROOF.z + 10); A.face(t >= 74 ? 'sneaky' : 'happy'); if (t < 63) { A.head.rotation.x = -.5; }
      if (t >= 74) { A.armR.rotation.x = -2.6; A.armR.rotation.z = -.4; A.head.rotation.z = .12; } }
    else { const k = eo(seg(t, 64.3, 64.9)); poseQ(A, V3(ROOF.x, ROOF.y + .9 + k * .35, ROOF.z), k * Math.PI, 0.3, 0, .9); A.armL.rotation.x = A.armR.rotation.x = -Math.PI * k; A.face(t > 65.15 ? 'happy' : 'sneaky'); }
    if (t > 65.15 && t < 69) { const src = V3(ROOF.x, ROOF.y + 1.9, ROOF.z), dv = MOON0.clone().sub(src), L0 = dv.length(); dv.normalize(); const front = Math.min(L0, (t - 65.15) / (hitT - 65.15) * L0), fade = 1 - seg(t, 67.6, 69);
      for (let j = 0; j < 60; j++) { const d = front * (j / 60) * (j / 60) * .4 + front * (j / 60) * .6; const m = fC[j]; m.visible = true; m.position.copy(src).addScaledVector(dv, d).add(V3(Math.sin(j * 3) * d * .03, 0, Math.cos(j * 5) * d * .03)); m.scale.setScalar(.35 + d * .05); m.material.opacity = .6 * fade; } }
    if (t > 70.2 && t < 74) { tele.visible = true; tele.position.set(OX + 9, 0, 9); [doc, medic].forEach((c, i) => { c.root.visible = true; c.root.position.set(OX + 8 + i * 2, 0, 9.6 + i * .3); faceTo(c, OX + 8.6, 14); c.face(t > 71 ? 'shock' : 'scared'); c.armL.rotation.x = c.armR.rotation.x = -2.7 + Math.sin(t * 12 + i) * .2; c.head.rotation.x = -.25; }); }
    if (t < 63.0) { cam.set(OX + 4, 3, 10); look.set(OX, 5, -3); fov = 58; }
    else if (t < hitT) { cam.set(OX + 3, 4.2, 6); look.set(OX - 6, 14, -30); fov = 60; if (t > 65.15 && t < 65.6) shk = .05; }
    else if (t < 70.2) { cam.set(OX + 4, 2.4, 11); look.set(OX - 14, 28, -80); fov = 62; if (t > 65.15 && t < 65.6) shk = .05; if (t > hitT && t < hitT + .4) { fl = .7 * (1 - (t - hitT) / .4); fcol = '#d8ffd0'; shk = .05; } }
    else if (t < 74) { cam.set(OX + 9, 1.7, 14); look.set(OX + 9, 1.5, 9.5); fov = 55; sayAt = t > 70.6 && t < 73.4 ? doc.headPos() : null; }
    else { const h = A.headPos(); cam.set(h.x + 1.3, h.y + .1, h.z + 3.0); look.set(h.x, h.y - .3, h.z); fov = 52; if (t > 75.5 && t < 77.8) sayAt = h; }
    aura = t < 74 ? ['FELAKET', '5/5 🚀'] : null;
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
  const cap = timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.opacity = cap ? 1 : 0; el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : '#fff';
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  const hd = HEAD.find(([a, b]) => t >= a && t < b);
  if (t < 2.65) { setHTML(el.title, 'ABDULLAH ÖYLE BİR<br>OSSSSURDU Kİ...'); setHTML(el.small, ''); el.title.style.fontSize = '7cqw'; el.title.style.opacity = seg(t, .1, .4) * (1 - seg(t, 2.4, 2.65)); el.small.style.opacity = 0; }
  else if (t < 5.1) { setHTML(el.title, 'FELAKET ÇIKTI 🌍💥'); setHTML(el.small, '5 SENARYO'); el.title.style.fontSize = '8cqw'; el.title.style.opacity = seg(t, 2.7, 2.95) * (1 - seg(t, 4.8, 5.1)); el.small.style.opacity = seg(t, 3.75, 4.0) * (1 - seg(t, 4.8, 5.1)); }
  else if (hd) { setHTML(el.title, hd[2]); setHTML(el.small, ''); el.title.style.fontSize = hd[2].length > 14 ? '6.8cqw' : '9cqw'; el.title.style.opacity = seg(t, hd[0], hd[0] + .2) * (1 - seg(t, hd[1] - .25, hd[1])); el.small.style.opacity = 0; el.title.style.transform = `translateY(-50%) scale(${.7 + .3 * easeOutBack(seg(t, hd[0], hd[0] + .3))})`; }
  else if (t < 79.0) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'SEN DE<br>ARKADAŞINA<br>GÖNDER 💨'); setHTML(el.small, '🏚️ 🌪️ 🌊 🚽 🚀 · felaket: 5 · özür: 1'); el.title.style.fontSize = '7.5cqw'; el.title.style.top = '42%'; el.small.style.top = '78%'; el.title.style.opacity = seg(t, 79.1, 79.5); el.small.style.opacity = seg(t, 79.6, 80.0); }
  if (!hd) el.title.style.transform = '';
  if (t > 78.9) { fl = Math.max(fl, .62 * seg(t, 78.9, 79.3)); fcol = '#000'; }
  if (t < .3) { fl = 1 - t / .3; fcol = '#000'; }
  for (const [a] of HEAD) if (t > a - .15 && t < a + .15) { fl = Math.max(fl, 1 - Math.abs(t - a) / .15); fcol = '#000'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
