const LX = 15000, KX = LX + 30, EX = LX + 60;
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const jen = (g, W, H, f, sz) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = f % 2 ? '#ff5fb0' : '#ff7cc0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(hash(i + f * 31) * W, hash(i * 7 + f) * H, W / 26, W / 26); } g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = sz / 6; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.strokeText('JENNY MOD', W / 2, H / 2); g.fillText('JENNY MOD', W / 2, H / 2); };
const sets = [];
const wood = pixTex(32, 32, g => { for (let i = 0; i < 4; i++) { g.fillStyle = ['#b07a45', '#a06d3c', '#b8844f', '#9a673a'][i]; g.fillRect(0, i * 8, 32, 8); } }); wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(6, 5);
// ===== SALON =====
const salon = new THREE.Group(); salon.position.x = LX; scene.add(salon); sets.push(hid(salon));
{ block(salon, L(wood), 14, .1, 10, 0, -.05, 0); const WL = C('#c9b8e0'); block(salon, WL, 14, 4, .2, 0, 2, -3.3); block(salon, WL, .2, 4, 10, -7, 2, 0); block(salon, WL, .2, 4, 10, 7, 2, 0); block(salon, C('#bfb3d0'), 14, .1, 10, 0, 4, 0);
  block(salon, C('#6b4a2a'), .1, 2.6, 1.3, -6.92, 1.3, -1.2); block(salon, C('#8a5a3a'), 2.8, .5, .6, 0, .25, -2.9); block(salon, C('#2a3a6a'), 6, .04, 3.2, 0, .01, .6);
  block(salon, C('#7a2f3f'), 3.2, .5, 1, 0, .45, 2.3); block(salon, C('#7a2f3f'), 3.2, .8, .3, 0, .9, 2.75); block(salon, C('#7a2f3f'), .3, .7, 1, -1.6, .55, 2.3); block(salon, C('#7a2f3f'), .3, .7, 1, 1.6, .55, 2.3);
  block(salon, C('#8b5a2b'), 1.4, .08, .7, 1.6, .42, .7); [[-.6, -.3], [.6, -.3], [-.6, .3], [.6, .3]].forEach(([a, b]) => block(salon, C('#6b4a2a'), .06, .42, .06, 1.6 + a, .21, .7 + b));
  block(salon, C('#1a1a2a'), 1.4, 1.1, .06, -4, 2.2, -3.18); block(salon, C('#2a3f7a'), 1.3, 1.0, .07, -4, 2.2, -3.17); for (let i = 0; i < 6; i++) block(salon, C('#fff6c0'), .05, .05, .07, -4.5 + hash(i) * 1.0, 1.9 + hash(i * 3) * .6, -3.16);
  block(salon, C('#8b5a2b'), .5, .6, .5, 5.5, .3, -2.6); block(salon, C('#2e9d4f'), .7, .7, .7, 5.5, .95, -2.6); }
const tvT = kCan(512, 288); block(salon, C('#111'), 2.6, 1.5, .1, 0, 1.6, -3.15); const tvScr = plane(salon, new THREE.MeshBasicMaterial({ map: tvT.t }), 2.44, 1.37, 0, 1.6, -3.09);
const tvL = new THREE.PointLight('#ff4fa8', 0, 12, 1.2); tvL.position.set(LX, 1.6, -1.8); scene.add(tvL);
const lampL = new THREE.PointLight('#fff2d0', 0, 14, 1.2); lampL.position.set(LX, 3.6, 0); scene.add(lampL);
const remote = new THREE.Group(); scene.add(remote); hid(remote); block(remote, C('#222'), .07, .03, .22, 0, 0, 0); { const b = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .02, 10), new THREE.MeshBasicMaterial({ color: '#ff2a2a' })); b.position.set(0, .02, .07); remote.add(b); }
const REM = V3(LX + 1.6, .48, .7);
// ===== DIŞ =====
const ext = new THREE.Group(); ext.position.x = EX; scene.add(ext); sets.push(hid(ext)); const wins = [];
{ block(ext, C('#1f3a1f'), 40, .1, 30, 0, -.05, 0); block(ext, C('#d8c49a'), 9, 5, 6, 0, 2.5, -2); const roof = new THREE.Mesh(new THREE.ConeGeometry(6.6, 2.6, 4), C('#8a2f2f')); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, .72); roof.position.set(0, 6.3, -2); ext.add(roof);
  block(ext, C('#5a3a20'), 1.1, 2.1, .1, 0, 1.05, 1.02); [[-2.8, 1.5], [2.8, 1.5], [-2.8, 3.7], [0, 3.7], [2.8, 3.7]].forEach(([x, y]) => { const m = new THREE.MeshBasicMaterial({ color: '#1a2040' }); wins.push(m); block(ext, m, 1.3, 1.1, .1, x, y, 1.02); });
  for (let i = 0; i < 40; i++) block(ext, new THREE.MeshBasicMaterial({ color: '#ffffff' }), .06, .06, .06, -18 + hash(i) * 36, 7 + hash(i * 3) * 6, -12); }
// ===== MUTFAK =====
const kit2 = new THREE.Group(); kit2.position.x = KX; scene.add(kit2); sets.push(hid(kit2));
const jT = kCan(256, 160), jMat = new THREE.MeshBasicMaterial({ map: jT.t }), darkM = new THREE.MeshBasicMaterial({ color: '#0b0d14' });
let fridgeD, washD, microD;
{ const tile = pixTex(32, 32, g => { g.fillStyle = '#e8e8e8'; g.fillRect(0, 0, 32, 32); g.fillStyle = '#d0d0d0'; g.fillRect(0, 0, 16, 16); g.fillRect(16, 16, 16, 16); }); tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(8, 6);
  block(kit2, L(tile), 12, .1, 9, 0, -.05, 0); block(kit2, C('#bfe0d0'), 12, 4, .2, 0, 2, -3.3); block(kit2, C('#bfe0d0'), .2, 4, 9, -6, 2, 0); block(kit2, C('#bfe0d0'), .2, 4, 9, 6, 2, 0);
  block(kit2, C('#ececec'), 1.2, 2.3, .85, -3.2, 1.15, -2.75); block(kit2, C('#cfcfcf'), 1.22, .03, .87, -3.2, 1.45, -2.75); block(kit2, C('#999'), .05, .5, .05, -2.75, 1.85, -2.3); fridgeD = plane(kit2, darkM, .5, .32, -3.2, 1.05, -2.315);
  block(kit2, C('#f4f4f4'), .95, .95, .75, -.6, .475, -2.8); const ring = new THREE.Mesh(new THREE.TorusGeometry(.3, .05, 8, 24), C('#bbb')); ring.position.set(-.6, .45, -2.41); kit2.add(ring); washD = new THREE.Mesh(new THREE.CircleGeometry(.28, 24), darkM); washD.position.set(-.6, .45, -2.415); kit2.add(washD); block(kit2, C('#333'), .5, .1, .02, -.6, .85, -2.42);
  block(kit2, C('#a8743f'), 3.6, 1.0, .8, 2.4, .5, -2.8); block(kit2, C('#e0e0e0'), 3.7, .06, .85, 2.4, 1.03, -2.8); block(kit2, C('#e6e6e6'), .8, .48, .5, 2.6, 1.3, -2.85); microD = plane(kit2, darkM, .5, .34, 2.5, 1.3, -2.59); block(kit2, C('#333'), .14, .34, .02, 2.88, 1.3, -2.59);
  block(kit2, C('#8b5a2b'), 3.6, .7, .45, 2.4, 2.6, -3.0); block(kit2, C('#8b5a2b'), 1.2, .08, 1.2, 0, .8, .8); }
const kL = new THREE.PointLight('#ff4fa8', 0, 10, 1.2); kL.position.set(KX, 1.8, -1); scene.add(kL);
const cheer = (c, t, i = 0) => { c.face('happy'); c.root.position.y = Math.abs(Math.sin(t * 9 + i)) * .35; c.armL.rotation.x = c.armR.rotation.x = -2.9; c.armL.rotation.z = -.3; c.armR.rotation.z = .3; };
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
CAPS_PLACEHOLDER
const OPEN = 6.0, FART = 32.4, OFFT = 36.8, FRD = 40.8, WSH = 42.5, MIC = 44.1;
const STAMPS2 = [[2.8, 'ŞŞŞT 🤫', '#7fd0ff'], [OPEN + .05, 'JENNY MOD 💗', '#ff8ac8'], [7.8, 'SES: %100 🔊', '#ff3b3b'], [9.4, 'EV UYANDI 🏠💡', '#ffd84a'], [12.9, 'KANAL DEĞİŞ 📺', '#7fd0ff'], [16.0, 'HER KANAL 💗', '#ff8ac8'], [24.2, 'BU NE?! 😠', '#ff3b3b'], [27.3, 'BELGESEL 🐧', '#ffffff'],
  [FART + .05, 'OSSSSSSS 💨', '#9ccf5a'], [35.0, 'KUMANDA 💥', '#ffd84a'], [OFFT + .05, 'KAPANDI ✅', '#7cff6a'], [FRD + .05, 'BUZDOLABI 🧊💗', '#ff8ac8'], [WSH + .05, 'ÇAMAŞIR 🌀💗', '#ff8ac8'], [MIC + .05, 'MİKRODALGA 🍕💗', '#ff8ac8']];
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
  const A = sen, M = wife, B = osman; shades.visible = false; const f8 = Math.floor(t * 8);
  const S = t < 9.18 ? 0 : t < 10.7 ? 1 : t < 39.72 ? 0 : 2; sets[S].visible = true;
  const awake = t > 10.7;
  if (S === 1) lights('#060a1c', null, .35, .15, V3(EX + 5, 20, 15), V3(EX, 0, 0)); else if (S === 2) lights('#20222a', null, 1.0, .55, V3(KX + 3, 12, 6), V3(KX, 0, 0)); else lights('#05060c', null, awake ? .75 : .28, awake ? .3 : .06, V3(LX + 3, 12, 6), V3(LX, 0, 0));
  lampL.intensity = S === 0 && awake ? 1.2 : 0;
  // TV
  const tvOn = t > 4.0 && t < OFFT; tvL.intensity = S === 0 && t > OPEN && t < OFFT ? 2.4 + Math.sin(t * 6) * .4 : S === 0 && tvOn ? .8 : 0; tvL.color.set(t > OPEN ? '#ff4fa8' : '#6fa0ff');
  let ban = null; if (t > 13.0 && t < 17.6) ban = ['KANAL ' + (2 + Math.floor((t - 13) * 3)), '#222']; else if (t >= 17.6 && t < 19.4) ban = ['HABERLER · SON DAKİKA', '#c0392b']; else if (t >= 19.4 && t < 20.9) ban = ['MAÇ ⚽ 0-0', '#1b7a2e']; else if (t >= 20.9 && t < 23.0) ban = ['HAVA DURUMU ☀️ 25°', '#1d5bd6']; else if (t >= 26.5 && t < 29.5) ban = ['BELGESEL 🐧', '#6b4a2a'];
  const vol = t > 7.2 && t < 9.2;
  if (!tvOn) tvT.draw('off', (g, W, H) => { g.fillStyle = '#07080c'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(W * .08, H * .08, W * .3, H * .5); });
  else if (t < OPEN) tvT.draw('blue', (g, W, H) => { g.fillStyle = '#1d3fb3'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = '900 40px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TV 📺', W / 2, H / 2); });
  else tvT.draw('j' + (f8 % 2) + (ban ? ban[0] : '') + vol + (vol ? Math.floor(t * 6) % 3 : ''), (g, W, H) => { jen(g, W, H, f8, 80); if (ban) { g.fillStyle = ban[1]; g.fillRect(0, H - 56, W, 56); g.fillStyle = '#fff'; g.font = '900 30px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.fillText(ban[0], W / 2, H - 28); }
    if (vol) { g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(30, 26, 300, 40); g.fillStyle = '#7cff6a'; g.fillRect(40, 36, 200, 20); g.fillStyle = '#fff'; g.font = '900 22px "DejaVu Sans",sans-serif'; g.textAlign = 'left'; g.fillText('🔊 100', 250, 47); } });
  if (vol && S === 0) rings.forEach((r, i) => { const ee = ((t - 7.2) * 1.2 + i * .2) % 1; r.visible = true; r.material.color.set('#ff8ac8'); r.rotation.set(0, 0, 0); r.position.set(LX, 1.6, -3.0 + ee * 3); r.scale.setScalar(.6 + ee * 2.4); r.material.opacity = .7 * (1 - ee); });
  // ev dışı camları
  wins.forEach((m, i) => m.color.set(i === 0 ? (t > 9.18 ? '#ff6fc0' : '#1a2040') : t > 9.4 + i * .18 ? '#ffe9a0' : '#1a2040'));
  // mutfak ekranları
  jT.draw('j' + (f8 % 2), (g, W, H) => jen(g, W, H, f8, 40)); fridgeD.material = t > FRD ? jMat : darkM; washD.material = t > WSH ? jMat : darkM; microD.material = t > MIC ? jMat : darkM;
  kL.intensity = S === 2 && t > FRD ? .8 + (t > WSH ? .8 : 0) + (t > MIC ? .8 : 0) : 0;
  // ===== SALON karakterleri =====
  if (S === 0) {
    A.root.visible = true;
    if (t < 2.9) { const k = seg(t, .3, 2.8); A.root.position.set(LX + lerp(-6.3, 0, k), 0, lerp(-1.2, 1.6, k)); A.root.rotation.y = Math.atan2(6.3, 2.8); if (k > 0 && k < 1) A.walk(t, 5, .35); A.face('sneaky'); A.armL.rotation.x = A.armR.rotation.x = -.9; A.root.position.y = Math.abs(Math.sin(t * 5)) * .05; }
    else if (t < 25.4) { A.root.position.set(LX, .03, 2.25); A.root.rotation.y = Math.PI; A.sit();
      if (t < OPEN) { A.face('sneaky'); A.armR.rotation.x = -1.3; } else if (t < 7.2) { A.face('happy'); A.root.position.y += Math.abs(Math.sin(t * 8)) * .06; A.armR.rotation.x = -1.3; }
      else if (t < 12.5) { A.face('shock'); A.armL.rotation.x = A.armR.rotation.x = -2.9; A.armL.rotation.z = .6; A.armR.rotation.z = -.6; }
      else if (t < 23.1) { A.face(t < 14.6 ? 'scared' : 'shock'); A.armR.rotation.x = -1.4 + Math.sin(t * 24) * .3; }
      else { A.face('scared'); } }
    else { A.root.position.set(LX + .6, 0, .6); A.root.rotation.y = -Math.PI / 2;
      if (t < 28.4) { A.face('talk'); A.armR.rotation.x = -1.6; A.armR.rotation.z = -.4 + Math.sin(t * 6) * .2; }
      else if (t < 36.8) { A.face('scared'); A.armL.rotation.x = A.armR.rotation.x = -.3; A.armL.rotation.z = -.35; A.armR.rotation.z = .35; A.body.rotation.x = .12; if (t > 29.7) { shk = Math.max(shk, .012 + .025 * seg(t, 29.7, FART)); A.root.position.z += Math.sin(t * 60) * .02; }
        puffs(t, held(A, 0, .8, -.35), V3(1, -.1, 0), FART, 2.0, 24, 0, 1.6); const e = t - FART; if (e > 0 && e < 1.4) { rings.forEach((r, i) => { const ee = e * .9 + i * .12; if (ee > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, Math.PI / 2, 0); r.position.set(LX + .9 + ee * 1.6, .9, .6); r.scale.setScalar(.3 + ee * 1.6); r.material.opacity = .8 * (1 - ee); }); if (e < .5) shk = .05; } }
      else if (t < 38.0) A.face('shock'); else { A.face('happy'); A.body.rotation.x = -.1; } }
    // kumanda
    remote.visible = true;
    if (t < 23.1 && t > 2.9) { remote.position.copy(held(A, -.42, .85, .35)); remote.rotation.set(0, Math.PI, 0); if (t > 12.5 && t < 23.1) remote.position.y += Math.sin(t * 24) * .02; }
    else if (t <= 2.9) { remote.position.copy(REM); remote.rotation.set(0, .3, 0); }
    else if (t < 33.9) { remote.position.copy(REM); remote.rotation.set(0, .3, 0); }
    else { const e = t - 33.9; const y = REM.y + Math.max(0, 3.2 * e - 4.9 * e * e); remote.position.set(REM.x + Math.min(e, .66) * .3, y, REM.z); remote.rotation.set(e < .66 ? e * 14 : 0, .3, e < .66 ? e * 9 : 0); if (t > 34.5 && t < 35.6) starRing(t, REM, REM.y + .1, .2); }
    // anne
    if (t > 10.7) { M.root.visible = true; const k = seg(t, 10.75, 11.9); M.root.position.set(LX + lerp(-6.4, -2.2, k), 0, lerp(-1.2, -.3, k)); M.root.rotation.y = k < 1 ? Math.atan2(4.2, .9) : Math.PI / 2 - .2; if (k < 1) M.walk(t, 14, .9); M.face(t < 36.8 ? 'shock' : 'happy'); if (k >= 1 && t < 23) { M.armL.rotation.x = M.armR.rotation.x = -2.4; M.armL.rotation.z = -.5; M.armR.rotation.z = .5; } if (t > 38) M.body.rotation.x = -.1; }
    // baba
    if (t > 23.0) { B.root.visible = true; const k = seg(t, 23.05, 24.0); B.root.position.set(LX + lerp(-6.4, -2.0, k), 0, lerp(-1.2, 1.1, k)); B.root.rotation.y = k < 1 ? Math.atan2(4.4, 2.3) : Math.PI / 2 - .3; if (k < 1) B.walk(t, 14, .9);
      if (k >= 1) { B.face(t < 36.8 ? 'angry' : t < 38 ? 'shock' : 'happy'); if (t < 25.0) { B.armR.rotation.x = -2.2; B.armR.rotation.z = Math.sin(t * 10) * .3; } else if (t < 36.8) { B.armL.rotation.x = B.armR.rotation.x = -1.3; B.armL.rotation.z = .9; B.armR.rotation.z = -.9; if (t > 28.4 && t < 29.7) B.head.rotation.y = Math.sin(t * 12) * .4; } } }
  }
  // ===== MUTFAK =====
  if (S === 2) { [[A, .3], [M, -.6], [B, 1.2]].forEach(([c, x], i) => { c.root.visible = true; c.root.position.set(KX + x, 0, 2.6); c.root.rotation.y = Math.PI; c.face(t > FRD ? 'shock' : 'relaxed'); if (t > 45.0) { c.armL.rotation.x = c.armR.rotation.x = -2.6; c.armL.rotation.z = -.4; c.armR.rotation.z = .4; } }); A.face(t > 45 ? 'happy' : t > FRD ? 'sneaky' : 'relaxed'); }
  // kameralar
  const hA = () => A.headPos();
  if (t < 3.42) { cam.set(LX + 3.6, 2.4, -2.4); look.set(LX - 2, 1, 1); fov = 58; }
  else if (t < 5.24) { cam.set(LX + .7, 1.9, 3.9); look.set(LX, 1.6, -3); fov = 50; }
  else if (t < 6.0) { cam.set(LX + .2, 1.6, -.6); look.set(LX, 1.6, -3.1); fov = 52; }
  else if (t < 7.16) { const h = hA(); cam.set(h.x + .4, h.y + .05, h.z - 1.2); look.set(h.x, h.y - .05, h.z); fov = 50; }
  else if (t < 9.18) { cam.set(LX + 1.6, 1.8, 1.2); look.set(LX - .2, 1.5, -2.6); fov = 58; }
  else if (t < 10.7) { const z = lerp(12, 15, seg(t, 9.18, 10.7)); cam.set(EX, 2.6, z); look.set(EX, 3, -2); fov = 55; }
  else if (t < 12.52) { cam.set(LX + 1.8, 1.9, 3.6); look.set(LX - 4, 1.2, -.6); fov = 58; }
  else if (t < 14.64) { const h = hA(); cam.set(h.x + .5, h.y, h.z - 1.3); look.set(h.x, h.y - .2, h.z); fov = 52; }
  else if (t < 23.12) { const k = seg(t, 14.64, 23.1); cam.set(LX + .5 - k * .3, 1.55, lerp(.2, .5, k)); look.set(LX, 1.55, -3.1); fov = 55; }
  else if (t < 25.46) { const h = B.headPos(); cam.set(h.x + 1.6, h.y, h.z + 1.2); look.set(h.x, h.y - .1, h.z); fov = 50; }
  else if (t < 28.4) { cam.set(LX + 2.6, 1.75, 2.8); look.set(LX - .4, 1.4, -1.2); fov = 55; }
  else if (t < 29.72) { const h = B.headPos(); cam.set(h.x + 1.6, h.y, h.z + .9); look.set(h.x, h.y - .1, h.z); fov = 50; }
  else if (t < 31.34) { const h = hA(); cam.set(h.x - 1.4, h.y, h.z + .6); look.set(h.x, h.y - .05, h.z); fov = 50; }
  else if (t < 34.36) { cam.set(LX + .8, 1.9, 4.4); look.set(LX + 1.0, .9, .5); fov = 55; }
  else if (t < 36.28) { cam.set(REM.x + .5, REM.y + .6, REM.z + 1.4); look.set(REM.x, REM.y + .3, REM.z); fov = 52; }
  else if (t < 38.0) { cam.set(LX + 1.2, 1.8, 2.2); look.set(LX, 1.5, -3.1); fov = 55; }
  else if (t < 39.72) { cam.set(LX + 3.2, 2.0, 3.4); look.set(LX - .8, 1.2, .2); fov = 58; }
  else if (t < 42.14) { cam.set(KX - 2.6, 1.3, -1.2); look.set(KX - 3.2, 1.1, -2.3); fov = 50; }
  else if (t < 43.76) { cam.set(KX - .2, .8, -1.3); look.set(KX - .6, .5, -2.4); fov = 52; }
  else if (t < 45.08) { cam.set(KX + 2.2, 1.45, -1.6); look.set(KX + 2.5, 1.3, -2.6); fov = 50; }
  else if (t < 47.1) { cam.set(KX + .4, 3.3, 5.6); look.set(KX - .4, 1.0, -2.2); fov = 62; }
  else { const a = (t - 47.1) * .15; cam.set(KX + Math.sin(a) * 3, 2.6, 1.6 + Math.cos(a) * 1.5); look.set(KX - .3, 1.2, -2.4); fov = 62; }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > 47.0) filt += ` brightness(${1 - .6 * seg(t, 47.0, 47.4)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > 47.0 ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /JENNY/.test(cap) ? '#ff8ac8' : /"/.test(cap) ? '#ff6b6b' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 2.2) { setHTML(el.title, 'ABDULLAH EVDE<br>JENNY MOD AÇTI 🏠💗'); setHTML(el.small, ''); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '22%'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.9, 2.2)); el.small.style.opacity = 0; }
  else if (t < 47.0) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'EVDE JENNY MOD AÇAN<br>ARKADAŞINA GÖNDER 🏠💗'); setHTML(el.small, 'televizyon: kapandı · buzdolabı: açık · mikrodalga: açık'); el.title.style.fontSize = '5.0cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, 47.1, 47.5); el.small.style.opacity = seg(t, 47.6, 48.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > OPEN && t < OPEN + .15) { fl = Math.max(fl, .5); fcol = '#ff4fa8'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > OFFT && t < OFFT + .12) { fl = Math.max(fl, .6); fcol = '#000'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
