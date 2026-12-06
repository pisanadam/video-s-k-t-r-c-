const kCan = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; if (draw) o.draw('init', draw); return o; };
const jen = (g, W, H, f, sz = 38) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = f % 2 ? '#ff5fb0' : '#ff7cc0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(hash(i + f * 31) * W, hash(i * 7 + f) * H, W / 26, W / 26); } g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = sz / 6; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.strokeText('JENNY MOD', W / 2, H / 2); g.fillText('JENNY MOD', W / 2, H / 2); };
const jl = new THREE.PointLight('#ff6fc0', 0, 7, 1.4); jl.position.set(0, 1.5, -2.3); room.add(jl);
const monHome = roomMon.group.position.clone();
// pop-up pencereler
const popT = kCan(128, 80, (g, W, H) => { jen(g, W, H, 1, 20); g.fillStyle = '#7a1b4f'; g.fillRect(0, 0, W, 12); g.fillStyle = '#ff3b3b'; g.fillRect(W - 12, 0, 12, 12); g.fillStyle = '#fff'; g.font = '700 9px "DejaVu Sans",sans-serif'; g.textAlign = 'left'; g.fillText('jenny_mod.exe', 3, 7); });
const pops = []; for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.5, .31), new THREE.MeshBasicMaterial({ map: popT.t, side: THREE.DoubleSide })); room.add(m); pops.push(hid(m)); }
// fiş
const kSock = block(room, C('#eeeeee'), .16, .2, .04, 1.4, .35, -3.93); const kCable = new THREE.Mesh(BOX, C('#111')); room.add(kCable); hid(kCable); const kPlug = block(room, C('#f2f2f2'), .1, .1, .14, 0, 0, 0); hid(kPlug);
function kBeam(m, a, b) { m.visible = true; m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(.03, .03, a.distanceTo(b)); m.lookAt(b); }
// telefon
const phT = kCan(64, 112); const phone = new THREE.Group(); scene.add(phone); hid(phone); block(phone, C('#111'), .13, .23, .02, 0, 0, 0); const phS = new THREE.Mesh(new THREE.PlaneGeometry(.11, .19), new THREE.MeshBasicMaterial({ map: phT.t })); phS.position.z = .011; phone.add(phS);
// TV
const tvT = kCan(256, 144); const tv = new THREE.Group(); tv.position.set(-3.9, 1.6, 1.7); tv.rotation.y = Math.PI / 2; room.add(tv); hid(tv); block(tv, C('#111'), 1.7, 1.0, .08, 0, 0, 0); const tvS = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .9), new THREE.MeshBasicMaterial({ map: tvT.t })); tvS.position.z = .045; tv.add(tvS);
const remote = block(scene, C('#222'), .06, .03, .18, 0, 0, 0); hid(remote);
// şehir panoları + ay
const bbT = kCan(256, 144); const bbOff = new THREE.MeshBasicMaterial({ color: '#0a0a0a' }); const bbOn = new THREE.MeshBasicMaterial({ map: bbT.t });
const bbs = []; for (let i = 0; i < 12; i++) { const side = i % 2 ? 1 : -1, x = 4 + Math.floor(i / 2) * 6.5, z = side < 0 ? 1.2 : 10.8; const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = side < 0 ? 0 : Math.PI; G2.add(g); block(g, C('#444'), .15, 3, .15, 0, 1.5, -.1); const p = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.8), bbOn); p.position.y = 3.6; g.add(p); block(g, C('#222'), 3.4, 2.0, .1, 0, 3.6, -.07); g.userData = { p, x }; bbs.push(hid(g)); }
const moonT = kCan(256, 256); const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: moonT.t, transparent: true, fog: false })); scene.add(moon); hid(moon);
const cityPink = [0, 1, 2].map(i => { const l = new THREE.PointLight('#ff4fa8', 0, 30, 1.0); l.position.set(OX + 6 + i * 13, 5, 6); scene.add(l); return l; });
// düşünce balonu
const thT = kCan(256, 180, (g, W, H) => { g.fillStyle = '#fff'; [[128, 80, 110, 70], [60, 70, 50, 40], [196, 70, 50, 40]].forEach(([x, y, rx, ry]) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 6.3); g.fill(); }); g.beginPath(); g.arc(70, 155, 12, 0, 6.3); g.arc(45, 172, 7, 0, 6.3); g.fill(); g.fillStyle = '#ff5fb0'; g.beginPath(); g.ellipse(128, 80, 92, 52, 0, 0, 6.3); g.fill(); g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = 6; g.font = '900 36px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeText('JENNY MOD', 128, 82); g.fillText('JENNY MOD', 128, 82); });
const think = new THREE.Sprite(new THREE.SpriteMaterial({ map: thT.t, transparent: true })); scene.add(think); hid(think);
const sweat = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(BOX, new THREE.MeshBasicMaterial({ color: '#7fd0ff' })); scene.add(m); sweat.push(hid(m)); }
// monitör çizimi
function kMon(state, t, p = 0) { const s = roomMon, f = Math.floor(t * 8), key = state + '|' + f + '|' + Math.floor(p * 40); if (key === s.key) return; s.key = key; const g = s.g, W = 256, H = 160; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (state === 'jx') { jen(g, W, H, f); g.fillStyle = '#7a1b4f'; g.fillRect(0, 0, W, 18); g.fillStyle = p > .9 ? '#ff0000' : '#d32f2f'; g.fillRect(W - 26, 0, 26, 18); g.fillStyle = '#fff'; g.font = '900 13px "DejaVu Sans",sans-serif'; g.fillText('X', W - 13, 10); const cx = lerp(60, W - 14, p), cy = lerp(130, 9, p); g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx, cy + 16); g.lineTo(cx + 4, cy + 12); g.lineTo(cx + 10, cy + 12); g.closePath(); g.fill(); g.stroke(); }
  else if (state === 'tm') { g.fillStyle = '#f2f2f2'; g.fillRect(0, 0, W, H); g.fillStyle = '#2b579a'; g.fillRect(0, 0, W, 20); g.fillStyle = '#fff'; g.font = '700 11px "DejaVu Sans",sans-serif'; g.fillText('Görev Yöneticisi', W / 2, 10); g.textAlign = 'left'; g.fillStyle = '#333';
    [['Chrome', '%2'], ['Minecraft', '%5'], ['Jenny Mod', '%100']].forEach(([n, c], i) => { const y = 36 + i * 20; if (i === 2) { g.fillStyle = '#ffd6e8'; g.fillRect(4, y - 9, W - 8, 18); } g.fillStyle = i === 2 ? '#c2185b' : '#333'; g.font = '700 11px "DejaVu Sans",sans-serif'; g.fillText(n, 10, y); g.fillText(c, 200, y); });
    g.textAlign = 'center'; if (p > .3) { g.fillStyle = '#c2185b'; g.font = '700 10px "DejaVu Sans",sans-serif'; g.fillText('(Yanıt vermiyor)', 128, 96); } g.fillStyle = '#ddd'; g.fillRect(150, 112, 96, 22); g.fillStyle = '#222'; g.font = '700 10px "DejaVu Sans",sans-serif'; g.fillText('Görevi sonlandır', 198, 123);
    if (p > .65) { g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, 0, W, H); g.fillStyle = '#ff5fb0'; g.fillRect(28, 50, 200, 60); g.fillStyle = '#fff'; g.font = '900 16px "DejaVu Sans",sans-serif'; g.fillText('ERİŞİM REDDEDİLDİ', W / 2, 72); g.font = '700 11px "DejaVu Sans",sans-serif'; g.fillText('Jenny mod: çalışmaya devam ;)', W / 2, 94); } }
  else if (state === 'bat') { jen(g, W, H, f); g.fillStyle = 'rgba(0,0,0,.65)'; g.fillRect(150, 128, 100, 26); g.fillStyle = '#58ff3a'; g.font = '900 14px "DejaVu Sans",sans-serif'; g.fillText('PİL: %∞', 200, 141); }
  else jen(g, W, H, f);
  s.tex.needsUpdate = true; }
CAPS_PLACEHOLDER
const FART = 42.65, BLACK = 44.4;
const STAMPS2 = [[3.0, 'KAPANMIYOR 😱', '#ff4fa8'], [6.9, 'TIK ❌', '#ff3b3b'], [8.0, '+10 PENCERE 🪟', '#ff4fa8'], [14.8, 'ERİŞİM REDDEDİLDİ 🚫', '#ff3b3b'], [18.3, 'ÇEKTİ 🔌', '#ffd84a'], [19.6, 'HÂLÂ AÇIK 😳', '#ff4fa8'], [23.7, 'FIRLATTI 🪟', '#ffd84a'], [25.3, 'ZIRRR 📳', '#7fd0ff'], [27.0, 'TELEFONDA 📱', '#ff4fa8'], [31.6, 'SON DAKİKA 📺', '#ff3b3b'], [37.0, 'ŞEHİR PEMBE 🏙️', '#ff4fa8'], [38.6, 'AY BİLE 🌙', '#ff4fa8'], [FART, 'OSSSSSSS 💨', '#9ccf5a'], [44.6, 'ELEKTRİK GİTTİ 🔌', '#ffd84a'], [46.9, 'KAPANDI ✅', '#58ff3a']];
const TRY = [[5.04, 1], [10.3, 2], [16.58, 3], [21.64, 4], [28.72, 5], [33.68, 6]];
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-4);
  if (CARD !== null) return renderCard(t);
  el.title.style.top = ''; el.small.style.top = ''; el.title.style.fontSize = ''; el.title.style.transform = ''; el.title.style.color = '';
  all.forEach(c => { c.reset(); c.root.rotation.order = 'YXZ'; c.root.quaternion.identity(); c.root.scale.setScalar(c === osman ? 1.1 : c === usta ? 1.15 : c === hoca ? 1.13 : c === doc ? 1.05 : 1); c.head.rotation.set(0, 0, 0); c.root.visible = false; c.body.rotation.set(0, 0, 0); }); parts.forEach(m => m.visible = false);
  sen.body.children[0].scale.set(1, 1, 1);
  big.visible = false; heli.forEach(m => m.visible = false); heliStr.visible = false; pool.visible = false;
  G.forEach(g => g.visible = false); room.visible = false; gM.visible = false; gO.visible = false; G2.visible = false; G2.position.set(OX, 0, 0); bus.visible = false;
  drops.forEach(m => m.visible = false); splats2.forEach(m => m.visible = false); geyser.forEach(m => m.visible = false); pipeSegs.forEach(([m, j]) => { m.visible = false; j.visible = false; }); tipCap.visible = false; flood.visible = false; vPipe.forEach(m => m.visible = false); tramp.visible = false; clouds.forEach(m => m.visible = false);
  amb.visible = false; heliG.visible = false; rope.visible = false; kit.visible = false; simit.visible = false; tube.visible = false; ambGlow.intensity = 0; pink.intensity = 0; glow.visible = false; auraP.forEach(m => m.visible = false);
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.15) contrast(1.06)', sayAt = null;
  jl.intensity = 0; cityPink.forEach(l => l.intensity = 0); roomMon.group.position.copy(monHome); roomMon.group.rotation.set(0, 0, 0); roomMon.group.visible = true;
  const A = sen; A.root.visible = true; const f8 = Math.floor(t * 8);
  const seatA = () => { A.root.position.set(0, .03, -1.7); A.root.rotation.y = Math.PI; A.sit(); };
  if (t < 35.0) { room.visible = true; lights('#05070f', null, .45, .25, V3(-6, 8, 2), V3(0, 0, 0)); jl.intensity = t > 21.6 && t < 28.7 ? 0 : 1.2; }
  // ---- SAHNELER ----
  if (t < 10.3) { seatA(); A.face(t < 7.7 ? 'sneaky' : 'shock'); A.armR.rotation.x = -1.25; A.armL.rotation.x = -1.0;
    if (t < 6.1) { kMon('jenny', t); cam.set(2.2, 1.9, .9); look.set(0, 1.2, -2.6); fov = 56; }
    else { kMon(t < 7.0 ? 'jx' : 'jenny', t, seg(t, 6.2, 6.9)); if (t > 7.6) { pops.forEach((m, i) => { const ti = 7.7 + i * .15; if (t < ti) return; const k = easeOutBack(seg(t, ti, ti + .2)); m.visible = true; m.position.set(-1.6 + (i % 5) * .8 + (hash(i) - .5) * .2, 1.25 + Math.floor(i / 5) * .55 + (hash(i + 3) - .5) * .15, -3.25 + i * .015); m.scale.setScalar(k); m.rotation.z = (hash(i + 7) - .5) * .3; }); }
      cam.set(.6, 1.65, -.6); look.set(0, 1.45, -3.15); fov = t < 7.6 ? 40 : 62; } }
  else if (t < 16.5) { seatA(); kMon('tm', t, seg(t, 11.4, 15.0)); A.face(t < 14.6 ? 'sneaky' : 'shock'); A.type(t); jl.intensity = .6; cam.set(.35, 1.55, -1.5); look.set(0, 1.43, -3.15); fov = 36; }
  else if (t < 21.6) { kMon(t < 19.3 ? 'jenny' : 'bat', t); const sock = V3(1.4, .35, -3.88), tow = V3(.75, .25, -3.0);
    if (t < 18.3) { const k = eo(seg(t, 16.6, 17.6)); A.root.position.set(lerp(0, 1.3, k), 0, lerp(-1.7, -3.2, k)); A.root.rotation.y = Math.PI; if (k < 1) A.walk(t); else { A.body.rotation.x = .9; A.legL.rotation.x = A.legR.rotation.x = -.6; A.armR.rotation.x = -1.6; } kBeam(kCable, tow, sock); kPlug.visible = true; kPlug.position.copy(sock).add(V3(0, 0, .05)); A.face('angry'); }
    else { A.root.position.set(1.3, 0, -3.0); A.root.rotation.y = Math.PI; A.armR.rotation.x = -2.6; A.armR.rotation.z = .3; A.root.updateMatrixWorld(true); const hp = A.armR.localToWorld(V3(0, -.7, 0)); kPlug.visible = true; kPlug.position.copy(hp); kBeam(kCable, tow, hp); A.face(t < 19.3 ? 'happy' : 'shock'); if (t > 19.3) { A.root.rotation.y = Math.PI + .6; } if (t > 18.3 && t < 18.7) burst(t, 18.3, sock, { n: 20, spd: 2, up: 2, col: ['#ffe14a', '#ffffff'], size: .04, life: .4 }); }
    if (t < 19.3) { cam.set(2.6, 1.3, -1.4); look.set(1.1, .6, -3.4); fov = 56; } else { cam.set(1.9, 1.6, -1.2); look.set(.4, 1.3, -3.0); fov = 56; } }
  else if (t < 28.7) { if (t < 24.4) { const k = eo(seg(t, 22.7, 23.3)), th = seg(t, 23.4, 24.2); A.root.position.set(lerp(0, -2.6, k), 0, lerp(-2.4, -1.4, k)); faceTo(A, -3.9, -1.0); if (k > 0 && k < 1) A.walk(t); A.face('angry'); A.armL.rotation.x = A.armR.rotation.x = -2.0 - th * .8; kMon('jenny', t);
      A.root.updateMatrixWorld(true); if (th <= 0) { const hp = A.root.localToWorld(V3(0, 1.75, .35)); roomMon.group.position.copy(hp).add(V3(0, -.6, 0)); roomMon.group.rotation.y = A.root.rotation.y + Math.PI; } else { const m = th; roomMon.group.position.set(lerp(-2.6, -6.5, m), lerp(1.25, 2.6, m) + Math.sin(m * Math.PI), lerp(-1.3, -.8, m)); roomMon.group.rotation.set(m * 7, m * 5, 0); if (m >= 1) roomMon.group.visible = false; }
      if (t > 23.7) burst(t, 23.7, V3(-3.94, 2.0, -1.0), { n: 40, spd: 3, up: 1.5, col: ['#bfe9ff', '#ffffff'], size: .07, life: 1.2 });
      cam.set(1.2, 1.8, 1.6); look.set(-2.4, 1.5, -1.6); fov = 58; }
    else { roomMon.group.visible = false; A.root.position.set(-2.4, 0, -1.2); A.root.rotation.y = .6; A.face(t < 26.7 ? 'scared' : 'shock'); A.armR.rotation.x = -1.6; A.armR.rotation.z = -.2; A.root.updateMatrixWorld(true); const hp = A.armR.localToWorld(V3(0, -.68, .12)); phone.visible = t > 25.1; phone.position.copy(hp).add(t < 26.6 ? V3((hash(f8) - .5) * .02, (hash(f8 + 3) - .5) * .02, 0) : V3(0, 0, 0)); phone.rotation.set(-.3, A.root.rotation.y, 0);
      phT.draw(t < 26.6 ? 'ring' + (f8 % 2) : 'j' + f8, (g, W, H) => { if (t < 26.6) { g.fillStyle = '#10182a'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = '700 9px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.fillText('ARAYAN:', W / 2, 30); g.fillStyle = '#ff5fb0'; g.font = '900 11px Impact,"DejaVu Sans",sans-serif'; g.fillText('JENNY MOD', W / 2, 46); g.fillStyle = f8 % 2 ? '#58ff3a' : '#2e9e1e'; g.beginPath(); g.arc(W / 2, 84, 10, 0, 6.3); g.fill(); } else jen(g, W, H, f8, 11); });
      if (t < 26.6) { cam.set(-1.3, 1.6, .4); look.set(-2.3, 1.2, -1.1); fov = 54; } else { phone.updateMatrixWorld(true); const pp = phone.position.clone(); cam.copy(pp).add(V3(Math.sin(A.root.rotation.y) * .45 + .05, .12, Math.cos(A.root.rotation.y) * .45)); look.copy(pp); fov = 50; } } }
  else if (t < 35.0) { roomMon.group.visible = false; tv.visible = true; remote.visible = true; A.root.position.set(-1.4, 0, 1.6); A.root.rotation.y = -Math.PI / 2; A.armR.rotation.x = -1.5; A.root.updateMatrixWorld(true); remote.position.copy(A.armR.localToWorld(V3(0, -.68, .1))); remote.rotation.y = A.root.rotation.y; A.face(t < 31.4 ? 'sneaky' : 'shock');
    tvT.draw(t < 29.85 ? 'off' : 'n' + f8, (g, W, H) => { if (t < 29.85) { g.fillStyle = '#050505'; g.fillRect(0, 0, W, H); return; } if (t < 31.4) { g.fillStyle = '#1c2a4a'; g.fillRect(0, 0, W, H); g.fillStyle = '#c98e6a'; g.fillRect(100, 34, 56, 56); g.fillStyle = '#2f3d5c'; g.fillRect(84, 90, 88, 54); g.fillStyle = '#d32f2f'; g.fillRect(0, 112, W, 32); g.fillStyle = '#fff'; g.font = '900 15px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HABERLER', W / 2, 128); }
      else { jen(g, W, H, f8, 34); g.fillStyle = '#d32f2f'; g.fillRect(0, 0, 96, 20); g.fillStyle = '#fff'; g.font = '900 11px "DejaVu Sans",sans-serif'; g.fillText('SON DAKİKA', 48, 10); g.fillStyle = '#d32f2f'; g.fillRect(0, 118, W, 26); g.fillStyle = '#fff'; g.font = '900 12px "DejaVu Sans",sans-serif'; g.fillText('TÜM KANALLARDA JENNY MOD', W / 2, 131); } });
    if (t > 31.4) { jl.position.set(-3.2, 1.6, 1.7); jl.intensity = 1.4; }
    cam.set(.6, 1.7, 2.6); look.set(-3.0, 1.45, 1.4); fov = 58; }
  else { // şehir
    G2.visible = true; const off = t > BLACK, dk = seg(t, BLACK, BLACK + 1.2); lights(off ? '#020208' : '#3a0f3a', null, off ? .18 : .5, off ? .05 : .25, V3(OX + 20, 30, 20), V3(OX, 0, 0)); cityPink.forEach((l, i) => l.intensity = off ? (t < BLACK + .25 * i + .2 ? 3 : 0) : 3 + Math.sin(t * 5 + i) * .6);
    bbT.draw('b' + f8, (g, W, H) => jen(g, W, H, f8, 48)); bbs.forEach((b, i) => { b.visible = true; b.userData.p.material = off && t > BLACK + b.userData.x * .03 ? bbOff : bbOn; });
    moon.visible = true; moon.position.set(OX + 30, 26, -30); moon.scale.setScalar(12); moonT.draw(off ? 'm0' : 'm1' + (f8 % 2), (g, W, H) => { g.clearRect(0, 0, W, H); g.fillStyle = off ? '#d8d8c8' : (f8 % 2 ? '#ff5fb0' : '#ff7cc0'); g.beginPath(); g.arc(128, 128, 120, 0, 6.3); g.fill(); if (!off) { g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = 6; g.font = '900 40px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeText('JENNY', 128, 108); g.fillText('JENNY', 128, 108); g.strokeText('MOD', 128, 150); g.fillText('MOD', 128, 150); } else { g.fillStyle = '#b8b8a8'; [[90, 90, 20], [160, 150, 26], [150, 80, 12]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); }); } });
    const AP = V3(OX + 14, 0, 6);
    if (t < 36.6) { const k = seg(t, 35.0, 36.6); A.root.position.set(lerp(OX + 4, OX + 14, k), 0, 6); A.root.rotation.y = Math.PI / 2; A.walk(t, 14, .9); A.face('scared'); cam.set(A.root.position.x - 4, 1.6, 9); look.set(A.root.position.x + 1, 1.2, 6); fov = 58; }
    else if (t < 39.95) { A.root.position.copy(AP); A.root.rotation.y = t < 38.5 ? Math.PI : Math.PI + .3; A.face('shock'); A.head.rotation.x = t > 38.5 ? -.6 : 0;
      if (t < 38.5) { cam.set(OX + 14.5, 1.4, 9.5); look.set(OX + 18, 3.0, 0); fov = 62; } else { const k = eo(seg(t, 38.5, 39.4)); cam.set(OX + 13.5, 1.5, 8.5); look.set(lerp(OX + 15, OX + 30, k), lerp(1.6, 24, k), lerp(5, -30, k)); fov = lerp(60, 40, k); } }
    else { A.root.position.copy(AP); A.root.rotation.y = 0; if (t < FART) { A.face('scared'); A.root.position.y = -.45; A.legL.rotation.x = A.legR.rotation.x = -1.4; A.body.rotation.x = .2; A.armL.rotation.x = A.armR.rotation.x = -2.9; A.armL.rotation.z = -.4; A.armR.rotation.z = .4; }
      else { const e = t - FART; A.face(e < 1.2 ? 'relaxed' : t < 46.7 ? 'shock' : t < 48.7 ? 'happy' : 'sneaky'); A.root.updateMatrixWorld(true); puffs(t, A.root.localToWorld(V3(0, .8, -.3)), V3(0, .2, -1), FART, 2.4, 26, 0, 2.6);
        rings.forEach((r, i) => { const ee = (e * .9 + i * .12); if (ee > 1 || e > 2) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.set(AP.x, .5, AP.z); r.scale.setScalar(.5 + ee * 25); r.material.opacity = .8 * (1 - ee); }); if (e < .6) shk = .06;
        if (t > 46.7) { A.armL.rotation.x = A.armR.rotation.x = -2.9; A.root.position.y = Math.abs(Math.sin(t * 6)) * .08; } if (t > 48.7) { A.armL.rotation.x = A.armR.rotation.x = 0; A.root.position.y = 0; const h = A.headPos(); think.visible = true; const k = easeOutBack(seg(t, 48.75, 49.2)); think.position.set(h.x + .55, h.y + .75, h.z); think.scale.set(1.6 * k, 1.12 * k, 1); } }
      if (t < 41.85) { const h = A.headPos(); cam.set(h.x + .3, h.y - .1, h.z + 2.0); look.set(h.x, h.y - .4, h.z); fov = 52; const hh = h; sweat.forEach((m, i) => { const ee = (t * 1.3 + i / 6) % 1; m.visible = true; m.scale.set(.04, .07, .04); m.position.set(hh.x + (i % 2 ? .3 : -.3), hh.y - .2 - ee * .6, hh.z + .1); }); }
      else if (t < 46.6) { cam.set(OX + 21, 3.2, 14); look.set(OX + 13, 2.0, 3); fov = 62; }
      else if (t < 48.7) { const h = A.headPos(); cam.set(h.x + .4, h.y + .1, h.z + 2.4); look.set(h.x, h.y - .3, h.z); fov = 54; }
      else { const h = A.headPos(); cam.set(h.x + .5, h.y + .2, h.z + 3.0); look.set(h.x + .3, h.y + .3, h.z); fov = 56; } } }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .05; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0;
  let tr = null; TRY.forEach(([a, n]) => { if (t >= a) tr = n; }); if (t > 39.9) tr = null;
  el.aura.style.opacity = tr ? 1 : 0; if (tr) { el.aura.querySelector('small').textContent = 'KAPATMA DENEMESİ'; setHTML(el.auraV, '❌ ' + tr + '/6'); el.aura.style.transform = ''; }
  const cap = timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.opacity = cap ? 1 : 0; el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /DENEME/.test(cap) ? '#ff8ac8' : '#fff';
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  const trT = TRY.find(([a]) => t >= a && t < a + .9);
  if (t < 2.6) { setHTML(el.title, 'JENNY MOD<br>KAPANMIYOR 😱'); setHTML(el.small, ''); el.title.style.fontSize = '7.5cqw'; el.title.style.top = '30%'; el.title.style.opacity = seg(t, .1, .4) * (1 - seg(t, 2.3, 2.6)); el.small.style.opacity = 0; }
  else if (trT) { setHTML(el.title, trT[1] + '. DENEME'); setHTML(el.small, ''); el.title.style.fontSize = '8cqw'; el.title.style.top = '32%'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, trT[0], trT[0] + .12) * (1 - seg(t, trT[0] + .7, trT[0] + .9)); el.small.style.opacity = 0; }
  else if (t < 51.3) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'JENNY MOD<br>OYNAYAN ARKADAŞINA<br>GÖNDER 💗'); setHTML(el.small, 'çarpı ✗ · görev yöneticisi ✗ · fiş ✗ · pencere ✗ · TV ✗ · osuruk ✓'); el.title.style.fontSize = '6.4cqw'; el.title.style.top = '42%'; el.small.style.top = '78%'; el.title.style.opacity = seg(t, 51.4, 51.8); el.small.style.opacity = seg(t, 51.9, 52.3); }
  if (t > 51.2) { fl = Math.max(fl, .62 * seg(t, 51.2, 51.6)); fcol = '#000'; }
  if (t < .3) { fl = 1 - t / .3; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > BLACK && t < BLACK + .15) { fl = .8; fcol = '#000'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
