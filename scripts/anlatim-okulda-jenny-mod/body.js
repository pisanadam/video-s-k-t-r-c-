const LX = 12000, KX = LX + 40, TX2 = LX + 70, YX = LX + 110;
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const signM = (txt, bg, fg, w = 512, h = 128, sz = 70) => { const o = kCan(w, h); o.draw('s', (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = fg; g.font = `900 ${sz}px "DejaVu Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, W / 2, H / 2 + 4); }); return new THREE.MeshBasicMaterial({ map: o.t }); };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const jen = (g, W, H, f, sz) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = f % 2 ? '#ff5fb0' : '#ff7cc0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(hash(i + f * 31) * W, hash(i * 7 + f) * H, W / 26, W / 26); } g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = sz / 6; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.strokeText('JENNY MOD', W / 2, H / 2); g.fillText('JENNY MOD', W / 2, H / 2); };
const offScr = (g, W, H) => { g.fillStyle = '#07080c'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(W * .08, H * .08, W * .3, H * .5); };
const sets = [];
// ===== SINIF =====
const cls = new THREE.Group(); cls.position.x = LX; scene.add(cls); sets.push(hid(cls));
const floorTex = pixTex(64, 64, g => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? '#cfc6b4' : '#bdb3a0'; g.fillRect(i * 8, j * 8, 8, 8); } }); floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping; floorTex.repeat.set(8, 6);
{ block(cls, L(floorTex), 16, .1, 12, 0, -.05, 0); const WALL = C('#e8e1cf'); block(cls, WALL, 16, 4, .2, 0, 2, -6.1); block(cls, WALL, 16, 4, .2, 0, 2, 6.1); block(cls, WALL, .2, 4, 12, -8.1, 2, 0); block(cls, WALL, .2, 4, 12, 8.1, 2, 0); block(cls, C('#d8d2c2'), 16, .1, 12, 0, 4, 0);
  block(cls, C('#7a9a7a'), 16, .9, .05, 0, .45, -5.98); block(cls, C('#7a4f28'), .1, 2.6, 1.4, -7.98, 1.3, -3.5); for (let i = -1; i <= 1; i++) [-2.5, 2.5].forEach(z => block(cls, new THREE.MeshLambertMaterial({ color: '#fff', emissive: '#fff' }), 2.4, .08, .5, i * 5, 3.94, z));
  for (let i = 0; i < 3; i++) block(cls, C('#9fd8ff'), .08, 1.4, 1.8, 7.98, 2.2, -3 + i * 3); }
const brdT = kCan(512, 288);
block(cls, C('#222'), 3.9, 2.25, .12, 0, 2.15, -5.98); plane(cls, new THREE.MeshBasicMaterial({ map: brdT.t }), 3.7, 2.08, 0, 2.15, -5.9);
const btn = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .06, 16), new THREE.MeshBasicMaterial({ color: '#ff2a2a' })); btn.rotation.x = Math.PI / 2; btn.position.set(1.75, .92, -5.9); cls.add(btn); block(cls, C('#333'), .5, .22, .06, 1.6, .92, -5.94);
const usb = new THREE.Group(); cls.add(usb); block(usb, C('#1e5bd6'), .08, .04, .2, 0, 0, 0); block(usb, C('#ccc'), .05, .025, .07, 0, 0, -.13); hid(usb);
const BTN = V3(LX + 1.75, .92, -5.9);
const brdL = new THREE.PointLight('#ff4fa8', 0, 14, 1.2); brdL.position.set(LX, 2.2, -4); scene.add(brdL);
const SEATS3 = []; [-1.2, 1.8].forEach(z => [-3, 0, 3].forEach(x => SEATS3.push(V3(x, 0, z))));
SEATS3.forEach(p => { const g = new THREE.Group(); g.position.set(p.x, 0, p.z); cls.add(g); block(g, C('#c79a5b'), 1.4, .08, .7, 0, .78, 0); [[-.62, -.3], [.62, -.3], [-.62, .3], [.62, .3]].forEach(([a, b]) => block(g, C('#555'), .06, .78, .06, a, .39, b)); block(g, C('#2f5fb3'), .55, .07, .5, 0, .45, .65); block(g, C('#2f5fb3'), .55, .55, .07, 0, .75, .9); block(g, C('#fff'), .4, .02, .3, -.2, .83, 0); });
// ===== KORİDOR =====
const hall = new THREE.Group(); hall.position.x = KX; scene.add(hall); sets.push(hid(hall)); const tvT = kCan(256, 144);
{ block(hall, L(floorTex), 24, .1, 4.4, 0, -.05, 0); block(hall, C('#f0e6c8'), 24, 4, .2, 0, 2, -2.2); block(hall, C('#f0e6c8'), 24, 4, .2, 0, 2, 2.2); block(hall, C('#ddd'), 24, .1, 4.4, 0, 4, 0);
  for (let i = 0; i < 20; i++) { block(hall, C(i % 2 ? '#2f6fd6' : '#2a62bf'), .55, 1.9, .4, -10 + i * .6, .95, 1.9); block(hall, C('#ddd'), .05, .12, .02, -10 + i * .6 + .15, 1.2, 1.69); }
  for (let i = 0; i < 4; i++) block(hall, new THREE.MeshLambertMaterial({ color: '#fff', emissive: '#fff' }), 1.6, .06, .5, -9 + i * 6, 3.94, 0); }
const hallTVs = [-6, -1, 4, 9].map(x => { block(hall, C('#111'), 1.5, .9, .1, x, 2.4, -2.05); return plane(hall, new THREE.MeshBasicMaterial({ map: tvT.t }), 1.38, .78, x, 2.4, -1.99); });
const hallOff = new THREE.MeshBasicMaterial({ color: '#07080c' }); const hallPink = new THREE.MeshBasicMaterial({ map: tvT.t });
// ===== KANTİN =====
const cant = new THREE.Group(); cant.position.x = TX2; scene.add(cant); sets.push(hid(cant));
{ block(cant, L(floorTex), 14, .1, 10, 0, -.05, 0); block(cant, C('#fbe3c0'), 14, 4, .2, 0, 2, -4.1); block(cant, C('#fbe3c0'), .2, 4, 10, -7, 2, 0); block(cant, C('#fbe3c0'), .2, 4, 10, 7, 2, 0);
  plane(cant, signM('KANTİN', '#e67e22', '#ffffff'), 2.6, .65, -4, 3.4, -3.98); block(cant, C('#bbb'), 4, 1.0, .8, -4, .5, -3.2); for (let i = 0; i < 6; i++) block(cant, C(['#e74c3c', '#f1c40f', '#3498db'][i % 3]), .25, .3, .25, -5.5 + i * .55, 1.15, -3.3);
  [[-1.5, 0], [2.5, 0], [-1.5, 2.6], [2.5, 2.6]].forEach(([x, z]) => { block(cant, C('#e8e8e8'), 2, .08, 1, x, .78, z); block(cant, C('#888'), .1, .78, .1, x, .39, z); block(cant, C('#d35400'), 1.8, .07, .4, x, .45, z + .75); }); }
block(cant, C('#111'), 2.1, 1.25, .12, 2.2, 2.7, -3.98); const cantTV = plane(cant, hallOff, 1.95, 1.1, 2.2, 2.7, -3.9);
// ===== OKUL DIŞI =====
const ext = new THREE.Group(); ext.position.x = YX; scene.add(ext); sets.push(hid(ext)); const winMats = [];
{ const tiles = pixTex(32, 32, g => { g.fillStyle = '#b9b9b9'; g.fillRect(0, 0, 32, 32); g.fillStyle = '#a8a8a8'; g.fillRect(0, 0, 16, 16); g.fillRect(16, 16, 16, 16); }); tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(12, 10);
  block(ext, L(tiles), 40, .1, 30, 0, -.05, 0); block(ext, C('#e8c07a'), 22, 8, .4, 0, 4, -6.5); plane(ext, signM('OKUL', '#1d3fb3', '#ffffff'), 3.2, .8, 0, 7.3, -6.28); block(ext, C('#7a4f28'), 1.6, 2.6, .1, 0, 1.3, -6.28);
  for (let r = 0; r < 2; r++) for (let i = -4; i <= 4; i++) { if (i === 0 && r === 0) continue; const m = new THREE.MeshLambertMaterial({ color: '#9fd8ff' }); winMats.push(m); block(ext, m, 1.3, 1.2, .1, i * 2.3, 3.0 + r * 2.4, -6.28); }
  [-9, 9].forEach(x => { block(ext, C('#6b4a2a'), .4, 2.2, .4, x, 1.1, -4); block(ext, C('#2e9d4f'), 2.2, 2.2, 2.2, x, 3, -4); }); }
// telefon
const phT = kCan(96, 176); const phone = new THREE.Group(); scene.add(phone); hid(phone); block(phone, C('#111'), .14, .25, .025, 0, 0, 0); plane(phone, new THREE.MeshBasicMaterial({ map: phT.t }), .12, .22, 0, 0, .014);
const cheer = (c, t, i = 0) => { c.face('happy'); c.root.position.y = Math.abs(Math.sin(t * 9 + i)) * .35; c.armL.rotation.x = c.armR.rotation.x = -2.9; c.armL.rotation.z = -.3; c.armR.rotation.z = .3; };
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
CAPS_PLACEHOLDER
const FART = 30.83, HIT = 33.9, OFFT = 35.0, OPEN = 7.1;
const STAMPS2 = [[3.5, 'TAK 💾', '#7fd0ff'], [5.75, 'YANLIŞ DOSYA ⚠️', '#ff3b3b'], [OPEN + .05, 'JENNY MOD 💗', '#ff8ac8'], [8.8, 'DONDULAR 🧊', '#7fd0ff'], [11.4, 'KAPAT ONU!! 😡', '#ff3b3b'], [15.5, 'KAPANMIYOR 😭', '#ff3b3b'], [17.4, 'KORİDOR 💗', '#ff8ac8'], [19.7, 'KANTİN 📺💗', '#ff8ac8'],
  [22.1, 'BÜTÜN OKUL 🏫💗', '#ff8ac8'], [25.25, 'KİM AÇTI?! 😠', '#ff3b3b'], [26.5, '👀👀👀', '#ffffff'], [FART + .05, 'OSSSSSSS 💨', '#9ccf5a'], [HIT, 'DÜĞME ⏻💥', '#ffd84a'], [OFFT + .05, 'KAPANDI ✅', '#7cff6a'], [42.95, 'MÜDÜR DE 💗📱', '#ff8ac8']];
const STU3 = () => [osman, yusuf, extras[0], extras[1], extras[2], extras[3]];
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-4);
  if (CARD !== null) return renderCard(t);
  el.title.style.top = ''; el.small.style.top = ''; el.title.style.fontSize = ''; el.title.style.transform = ''; el.title.style.color = ''; el.small.style.fontSize = '';
  all.concat([usta]).forEach(c => { c.reset(); c.root.rotation.order = 'YXZ'; c.root.quaternion.identity(); c.root.scale.setScalar(c === osman ? 1.1 : c === usta ? 1.15 : c === hoca ? 1.13 : c === doc ? 1.05 : c === yusuf ? 1.08 : 1); c.head.rotation.set(0, 0, 0); c.root.visible = false; c.body.rotation.set(0, 0, 0); }); parts.forEach(m => m.visible = false);
  sen.body.children[0].scale.set(1, 1, 1);
  big.visible = false; heli.forEach(m => m.visible = false); heliStr.visible = false; pool.visible = false;
  G.forEach(g => g.visible = false); room.visible = false; gM.visible = false; gO.visible = false; G2.visible = false; G2.position.set(OX, 0, 0); bus.visible = false;
  drops.forEach(m => m.visible = false); splats2.forEach(m => m.visible = false); geyser.forEach(m => m.visible = false); pipeSegs.forEach(([m, j]) => { m.visible = false; j.visible = false; }); tipCap.visible = false; flood.visible = false; vPipe.forEach(m => m.visible = false); tramp.visible = false; clouds.forEach(m => m.visible = false);
  amb.visible = false; heliG.visible = false; rope.visible = false; kit.visible = false; simit.visible = false; tube.visible = false; ambGlow.intensity = 0; pink.intensity = 0; glow.visible = false; auraP.forEach(m => m.visible = false);
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.15) contrast(1.06)';
  const A = sen; shades.visible = false; const f8 = Math.floor(t * 8);
  const S = t < 17.03 ? 0 : t < 19.05 ? 1 : t < 21.07 ? 2 : t < 23.89 ? 3 : t < 35.5 ? 0 : t < 36.63 ? 3 : 0; sets[S].visible = true;
  if (S === 3) lights('#8fd3ff', null, 1.0, .9, V3(YX + 10, 30, 15), V3(YX, 0, 0)); else { const sx = [LX, KX, TX2][S]; lights('#20222a', null, .95, .55, V3(sx + 3, 12, 6), V3(sx, 0, 0)); }
  const pinkOn = t > OPEN && t < OFFT;
  // tahta
  if (t < 3.8) brdT.draw('logo', (g, W, H) => { g.fillStyle = '#123a7a'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = '900 34px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('AKILLI TAHTA', W / 2, H / 2 - 14); g.font = '700 18px "DejaVu Sans",sans-serif'; g.fillText('flaş bellek takın', W / 2, H / 2 + 24); });
  else if (t < OPEN) { const k = seg(t, 4.6, 5.6), clk = t > 5.6; brdT.draw('files' + Math.floor(k * 12) + clk, (g, W, H) => { g.fillStyle = '#2b6fd6'; g.fillRect(0, 0, W, H); g.fillStyle = '#0a1a3a'; g.fillRect(0, H - 22, W, 22); g.font = '700 16px "DejaVu Sans",sans-serif'; g.textAlign = 'center';
    [['#f5c542', 'gunes_sistemi.ppt', 140], ['#ff5fb0', 'jenny_mod.exe', 370]].forEach(([c, n, x], i) => { if (i === 1 && clk) { g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x - 80, 70, 160, 120); } g.fillStyle = c; g.fillRect(x - 35, 85, 70, 70); g.fillStyle = '#fff'; g.fillText(n, x, 178); });
    const cx = lerp(140, 370, eo(k)), cy = lerp(200, 120, eo(k)); g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx, cy + 28); g.lineTo(cx + 8, cy + 21); g.lineTo(cx + 18, cy + 21); g.closePath(); g.fill(); g.stroke(); }); }
  else if (t < OFFT) { const pop = t > 13.6 && t < 16.6 ? Math.floor((t - 13.6) * 3) : -1; brdT.draw('j' + (f8 % 2) + '_' + pop, (g, W, H) => { jen(g, W, H, f8, 70); if (pop >= 0) for (let i = 0; i <= Math.min(pop, 7); i++) { const x = 40 + hash(i * 5) * (W - 220), y = 20 + hash(i * 9) * (H - 90); g.fillStyle = '#eee'; g.fillRect(x, y, 180, 64); g.fillStyle = '#c0392b'; g.fillRect(x, y, 180, 18); g.fillStyle = '#111'; g.font = '900 17px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.fillText(i % 2 ? 'KAPANMIYOR 😭' : 'KAPAT ✖', x + 90, y + 42); } }); }
  else brdT.draw('off', offScr);
  brdL.intensity = pinkOn && S === 0 ? 2.6 + Math.sin(t * 6) * .4 : 0;
  // koridor / kantin / camlar
  tvT.draw('j' + (f8 % 2), (g, W, H) => jen(g, W, H, f8, 40)); hallTVs.forEach((m, i) => m.material = pinkOn && t > 17.3 + i * .35 ? hallPink : hallOff);
  cantTV.material = pinkOn && t > 19.55 ? hallPink : hallOff;
  winMats.forEach((m, i) => { const on = t > 21.3 + (i % 9) * .12 + Math.floor(i / 9) * .5 && t < OFFT; m.color.set(on ? '#ff6fc0' : '#9fd8ff'); m.emissive.set(on ? '#ff3fa0' : '#000000'); });
  // ===== SINIF karakterleri =====
  if (S === 0) {
    STU3().forEach((c, i) => { const s = SEATS3[i]; c.root.visible = true; c.root.position.set(LX + s.x, .03, s.z + .65); c.root.rotation.y = Math.PI; c.sit(); c.armL.rotation.x = c.armR.rotation.x = -1.2;
      if (t > OPEN && t < 26.4) { c.face('shock'); c.armL.rotation.x = c.armR.rotation.x = t > 8.6 ? -1.2 : -2.2; } else if (t >= 26.4 && t < OFFT) { c.face('sneaky'); let a = Math.atan2(LX + 1.5 - c.root.position.x, -5 - c.root.position.z) - Math.PI; while (a < -Math.PI) a += 2 * Math.PI; while (a > Math.PI) a -= 2 * Math.PI; c.head.rotation.y = clamp(a, -1, 1); } else if (t > 42.2) { c.face('shock'); c.armL.rotation.x = c.armR.rotation.x = -2.6; } else c.face('relaxed'); });
    // hoca
    const H = hoca; H.root.visible = true; H.root.position.set(LX - 2.8, 0, -4.3); H.root.rotation.y = .5; H.face(t > OPEN ? 'shock' : 'relaxed');
    if (t > 10.5 && t < 13.4) { H.face('angry'); H.root.rotation.y = 1.3; H.armR.rotation.x = -2.0; H.armR.rotation.z = Math.sin(t * 10) * .3; H.root.position.y = Math.abs(Math.sin(t * 7)) * .08; } if (t > 26.4 && t < OFFT) H.root.rotation.y = 1.4;
    // Abdullah
    A.root.visible = true;
    if (t < 4.5) { A.root.position.set(LX + 1.55, 0, -5.25); A.root.rotation.y = Math.PI; A.face('happy'); if (t > 2.6 && t < 3.8) { A.armR.rotation.x = -1.4 + .2 * seg(t, 3.3, 3.6); A.armR.rotation.z = -.2; } usb.visible = t > 2.4; usb.position.set(1.62, 1.12, t < 3.6 ? lerp(-5.55, -5.78, seg(t, 3.2, 3.6)) : -5.8); usb.rotation.set(0, 0, 0); }
    else { usb.visible = true; usb.position.set(1.62, 1.12, -5.8); A.root.position.set(LX + 1.5, 0, -4.9); A.root.rotation.y = 0;
      if (t < OPEN) { A.face('happy'); A.armR.rotation.x = -1.4; A.armR.rotation.z = .6; A.root.rotation.y = -.5; }
      else if (t < 13.5) { A.face('shock'); A.root.rotation.y = -.4; A.armL.rotation.x = A.armR.rotation.x = -2.8; }
      else if (t < 16.6) { A.root.rotation.y = Math.PI - .3; A.root.position.z = -5.2; A.face('scared'); A.armR.rotation.x = -1.6 + Math.sin(t * 22) * .5; A.armL.rotation.x = -1.6 + Math.cos(t * 22) * .5; }
      else if (t < 28.0) { A.face(t > 26.4 ? 'scared' : 'shock'); A.root.rotation.y = .2; }
      else if (t < OFFT) { A.face('scared'); A.root.position.set(LX + 1.75, 0, -4.9); A.root.rotation.y = 0; A.root.position.x += Math.sin(t * 50) * .02; shk = Math.max(shk, .01 + .02 * seg(t, 28, FART)); A.armL.rotation.x = A.armR.rotation.x = -.4; A.armL.rotation.z = -.3; A.armR.rotation.z = .3;
        puffs(t, held(A, 0, .8, -.35), V3(0, .1, -1), FART, 1.6, 24, 0, 1.6);
        const e = t - FART; if (e > 0 && e < 1.4) { rings.forEach((r, i) => { const ee = e * .9 + i * .12; if (ee > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, 0, 0); r.position.set(LX + 1.75, 1.0, -5.2 - ee * .6); r.scale.setScalar(.3 + ee * 1.6); r.material.opacity = .8 * (1 - ee); }); if (e < .5) shk = .05; } }
      else { A.face(t > 42.2 ? 'shock' : 'relaxed'); A.root.rotation.y = -.3; if (t < 36.6) cheer(A, t); }
      // gaz topu düğmeye
      if (t > FART + .5 && t < HIT + .3) { const k = clamp((t - FART - .5) / (HIT - FART - .5)); const src = V3(LX + 1.75, .85, -5.25); for (let j = 0; j < 14; j++) { const m = fC[30 + j]; m.visible = true; const a = j * 2.4 + t * 3; m.position.copy(src).lerp(BTN, k).add(V3(Math.cos(a) * .12, Math.sin(a) * .12, .12)); m.scale.setScalar(.09 + .03 * Math.sin(t * 9 + j)); m.material.opacity = .6; } }
      btn.position.z = t > HIT && t < HIT + .5 ? -5.94 : -5.9; if (t > HIT && t < HIT + .9) { starRing(t, BTN, BTN.y + .1, .25); fl = Math.max(fl, t < HIT + .15 ? .4 : 0); fcol = '#fff6a0'; } }
    // müdür
    if (t > 23.8 && S === 0) { const D = doc; D.root.visible = true; const k = seg(t, 23.9, 25.0); D.root.position.set(LX + lerp(-7.4, -1.2, k), 0, lerp(-3.5, -3.6, k)); D.root.rotation.y = k < 1 ? Math.PI / 2 : .9; if (k < 1) D.walk(t, 15, 1);
      if (k >= 1) { D.face('angry'); if (t < 26.4) { D.armL.rotation.x = D.armR.rotation.x = -2.6 + Math.sin(t * 12) * .3; D.armL.rotation.z = -.3; D.armR.rotation.z = .3; D.root.position.y = Math.abs(Math.sin(t * 8)) * .12; } else if (t < OFFT) { D.root.rotation.y = 1.5; D.face('angry'); D.armR.rotation.x = -1.6; } else if (t < 38.5) { D.root.rotation.y = .4; D.face('relaxed'); const b = Math.sin(seg(t, 36.6, 38.4) * Math.PI); D.root.scale.setScalar(1.05 + b * .05); D.head.rotation.x = -b * .3; }
        else { D.root.rotation.y = .4; D.face(t < 42.2 ? 'sneaky' : 'happy'); const up = eo(seg(t, 38.6, 39.4)); D.armR.rotation.x = -.2 - up * 1.3; D.armR.rotation.z = -.3 * up; D.head.rotation.x = .35 * up; phone.visible = true; phone.position.copy(held(D, .05, 1.05 + up * .45, .2 + up * .4)); phone.scale.setScalar(1.6); phone.rotation.set(0, D.root.rotation.y + Math.PI, 0); phone.rotateX(.5 * up);
          phT.draw(t < 42.0 ? 'dark' + (f8 % 4) : 'j' + (f8 % 2), (g, W, H) => { if (t < 42.0) { g.fillStyle = '#1b2a4a'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = '900 26px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.fillText('12:00', W / 2, H * .35); g.font = '700 14px "DejaVu Sans",sans-serif'; g.fillText('🔒' + '.'.repeat(f8 % 4), W / 2, H * .6); } else { jen(g, W, H, f8, 1); g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = 4; g.font = '900 30px Impact,"DejaVu Sans",sans-serif'; ['JENNY', 'MOD'].forEach((w, i) => { g.strokeText(w, W / 2, H / 2 - 18 + i * 36); g.fillText(w, W / 2, H / 2 - 18 + i * 36); }); } }); } } }
  }
  // koridor öğrencileri / kantin
  if (S === 1) { [extras[0], extras[1]].forEach((c, i) => { c.root.visible = true; c.root.position.set(KX + 2 + i * 1.6, 0, -.6 + i * .9); c.root.rotation.y = Math.PI + .3; c.face(t > 17.6 ? 'shock' : 'relaxed'); c.head.rotation.y = -.6; }); }
  if (S === 2) { [vefa, wife, osman].forEach((c, i) => { c.root.visible = true; const p = [[-1.5, 0], [2.5, 0], [-1.5, 2.6]][i]; c.root.position.set(TX2 + p[0], .03, p[1] + .75); c.root.rotation.y = Math.PI + (i - 1) * .2; c.sit(); c.face(t > 19.6 ? 'shock' : 'happy'); c.armL.rotation.x = c.armR.rotation.x = t > 19.6 ? -2.5 : -1.2; }); }
  // kameralar
  const hA = () => A.headPos();
  if (t < 2.52) { cam.set(LX + 3, 3.1, 5.4); look.set(LX, 1.6, -5); fov = 55; }
  else if (t < 4.54) { cam.set(LX + 3.2, 1.9, -3.0); look.set(LX + 1.5, 1.2, -5.6); fov = 50; }
  else if (t < 6.56) { cam.set(LX + .2, 2.15, -3.0); look.set(LX, 2.15, -5.95); fov = 50; }
  else if (t < 8.68) { cam.set(LX + 2.8, 2.0, -1.4); look.set(LX + .3, 1.8, -5.5); fov = 55; }
  else if (t < 10.5) { cam.set(LX + .3, 2.3, -5.0); look.set(LX, 1.0, 1.5); fov = 60; }
  else if (t < 13.59) { const h = hoca.headPos(); cam.set(h.x + 1.5, h.y, h.z + 1.4); look.set(h.x, h.y - .1, h.z); fov = 50; }
  else if (t < 16.53) { cam.set(LX + 3.3, 1.9, -3.1); look.set(LX + .9, 1.8, -5.6); fov = 55; }
  else if (t < 19.05) { cam.set(KX - 9.5, 1.7, .9); look.set(KX + 2, 1.9, -.6); fov = 58; }
  else if (t < 21.07) { cam.set(TX2 - 2.5, 2.0, 5.2); look.set(TX2 + 1.4, 2.0, -3.5); fov = 55; }
  else if (t < 23.89) { const z = lerp(9, 16, seg(t, 21.07, 23.9)); cam.set(YX, 3.2, z); look.set(YX, 4, -6); fov = 58; }
  else if (t < 25.21) { cam.set(LX + 2.2, 2.2, .6); look.set(LX - 4, 1.2, -3.5); fov = 58; }
  else if (t < 26.43) { const h = doc.headPos(); cam.set(h.x + 1.5, h.y, h.z + 1.6); look.set(h.x, h.y - .1, h.z); fov = 50; }
  else if (t < 28.05) { cam.set(LX - 1.2, 2.1, 4.2); look.set(LX + 1.5, 1.5, -5); fov = 52; }
  else if (t < 29.77) { const h = hA(); cam.set(h.x + .5, h.y, h.z + 1.6); look.set(h.x, h.y - .05, h.z); fov = 50; }
  else if (t < 32.79) { cam.set(LX + 4.6, 1.7, -2.6); look.set(LX + 1.6, 1.15, -5.2); fov = 55; }
  else if (t < 35.01) { cam.set(BTN.x + .9, BTN.y + .25, BTN.z + .6); look.copy(BTN); fov = 50; }
  else if (t < 35.5) { cam.set(LX - 2, 2.6, 4); look.set(LX, 2, -5.9); fov = 55; }
  else if (t < 36.63) { cam.set(YX, 3.2, 16); look.set(YX, 4, -6); fov = 58; }
  else if (t < 38.55) { const h = doc.headPos(); cam.set(h.x + 1.2, h.y - .1, h.z + 1.7); look.set(h.x, h.y - .2, h.z); fov = 52; }
  else if (t < 40.87) { const h = doc.headPos(); cam.set(h.x + 1.6, h.y - .4, h.z + 2.0); look.set(h.x, h.y - .5, h.z); fov = 55; }
  else if (t < 42.19) { const p = phone.position, nn = V3(0, 0, 1).applyQuaternion(phone.quaternion); cam.copy(p).addScaledVector(nn, lerp(.75, .5, seg(t, 40.9, 42.1))).add(V3(-.16, 0, 0).applyQuaternion(phone.quaternion)); look.copy(p).add(V3(-.05, 0, 0).applyQuaternion(phone.quaternion)); fov = 40; }
  else if (t < 43.81) { const p = phone.position; let k = seg(t, 42.2, 43.8); const h = doc.headPos(); const c0 = p.clone().addScaledVector(V3(0, 0, 1).applyQuaternion(phone.quaternion), .5).add(V3(-.16, 0, 0).applyQuaternion(phone.quaternion)); k = eo(seg(t, 42.9, 43.8)); cam.set(lerp(c0.x, LX + 1.5, k), lerp(c0.y, 2.4, k), lerp(c0.z, 1.8, k)); look.copy(p).lerp(V3(LX - 1, 1.3, -3.6), k); fov = 52; }
  else { const a = (t - 43.81) * .15; cam.set(LX + Math.sin(a) * 4, 3.0, -1 + Math.cos(a) * 4.5); look.set(LX - .5, 1.3, -3.5); fov = 60; }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > 43.7) filt += ` brightness(${1 - .6 * seg(t, 43.7, 44.1)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > 43.7 ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /JENNY|PEMBE/.test(cap) ? '#ff8ac8' : /"/.test(cap) ? '#ff6b6b' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 1.8) { setHTML(el.title, 'ABDULLAH OKULDA<br>JENNY MOD AÇTI 🏫💗'); setHTML(el.small, ''); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '22%'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.55, 1.8)); el.small.style.opacity = 0; }
  else if (t < 43.7) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'OKULDA JENNY MOD AÇAN<br>ARKADAŞINA GÖNDER 🏫💗'); setHTML(el.small, 'tahta: kapandı · müdürün telefonu: açık'); el.title.style.fontSize = '5.0cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.6cqw'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, 43.8, 44.2); el.small.style.opacity = seg(t, 44.3, 44.7); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > OPEN && t < OPEN + .15) { fl = Math.max(fl, .5); fcol = '#ff4fa8'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > OFFT && t < OFFT + .12) { fl = Math.max(fl, .7); fcol = '#000'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
