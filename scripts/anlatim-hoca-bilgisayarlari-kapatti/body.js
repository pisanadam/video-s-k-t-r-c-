const LX = 5000;
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const jen = (g, W, H, f, sz) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = f % 2 ? '#ff5fb0' : '#ff7cc0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(hash(i + f * 31) * W, hash(i * 7 + f) * H, W / 26, W / 26); } g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = sz / 6; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.strokeText('JENNY MOD', W / 2, H / 2); g.fillText('JENNY MOD', W / 2, H / 2); };
const desk = (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#2b6fd6'); gr.addColorStop(1, '#0f3c8a'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.fillStyle = '#0a1a3a'; g.fillRect(0, H - 18, W, 18); g.fillStyle = '#3fbf5f'; g.fillRect(4, H - 15, 22, 12);
  [['#6fd36f', 'BLOK'], ['#ffd84a', 'PAINT'], ['#ff7a3d', 'OYUN']].forEach(([c, n], i) => { g.fillStyle = c; g.fillRect(14, 12 + i * 42, 26, 26); g.fillStyle = '#fff'; g.font = '700 10px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.fillText(n, 27, 50 + i * 42); }); };
const drawScr = (o, st, p, f) => o.draw(st + p + (st === 'jenny' || st === 'load' || st === 'boot' ? f % 4 : '') , (g, W, H) => {
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (st === 'off') { g.fillStyle = '#050508'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(W * .1, H * .08, W * .25, H * .5); return; }
  if (st === 'boot') { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = '900 26px "DejaVu Sans",sans-serif'; g.fillText('BAŞLATILIYOR' + '.'.repeat(f % 4), W / 2, H / 2); return; }
  if (st === 'jenny') return jen(g, W, H, f, 46);
  if (st === 'load') { jen(g, W, H, f, 40); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, H * .72, W, H * .28); g.fillStyle = '#fff'; g.font = '900 20px "DejaVu Sans",sans-serif'; g.fillText('AÇILIYOR' + '.'.repeat(f % 4), W / 2, H * .86); return; }
  desk(g, W, H);
  if (st === 'dl') { g.fillStyle = '#f2f2f2'; g.fillRect(W * .2, H * .25, W * .7, H * .48); g.fillStyle = '#1e5bd6'; g.fillRect(W * .2, H * .25, W * .7, 20); g.fillStyle = '#fff'; g.font = '700 13px "DejaVu Sans",sans-serif'; g.fillText('İNDİRİLİYOR', W * .55, H * .25 + 10);
    g.fillStyle = '#222'; g.font = '700 16px "DejaVu Sans",sans-serif'; g.fillText('jenny_mod.zip', W * .55, H * .44); g.fillStyle = '#ccc'; g.fillRect(W * .26, H * .54, W * .58, 16); g.fillStyle = '#ff5fb0'; g.fillRect(W * .26, H * .54, W * .58 * p / 100, 16); g.fillStyle = '#222'; g.font = '900 22px "DejaVu Sans",sans-serif'; g.fillText('%' + p, W * .55, H * .66); } });
// oda
const lab = new THREE.Group(); lab.position.x = LX; scene.add(lab); hid(lab);
const floorTex = pixTex(64, 64, g => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? '#cfc6b4' : '#bdb3a0'; g.fillRect(i * 8, j * 8, 8, 8); } }); floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping; floorTex.repeat.set(8, 6);
block(lab, L(floorTex), 16, .1, 12, 0, -.05, 0); const WALL = C('#e8e1cf'); block(lab, WALL, 16, 4, .2, 0, 2, -6.1); block(lab, WALL, 16, 4, .2, 0, 2, 6.1); block(lab, WALL, .2, 4, 12, -8.1, 2, 0); block(lab, WALL, .2, 4, 12, 8.1, 2, 0); block(lab, C('#d8d2c2'), 16, .1, 12, 0, 4, 0);
block(lab, C('#7a9a7a'), 16, .9, .05, 0, .45, -5.98); block(lab, C('#7a9a7a'), 16, .9, .05, 0, .45, 5.98);
const boardT = kCan(512, 160); boardT.draw('b', (g, W, H) => { g.fillStyle = '#f8f8f8'; g.fillRect(0, 0, W, H); g.fillStyle = '#1d3fb3'; g.font = '900 58px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BİLİŞİM DERSİ', W / 2, H * .42); g.fillStyle = '#c0392b'; g.font = '700 26px "DejaVu Sans",sans-serif'; g.fillText('bugün: dosya kaydetme', W / 2, H * .8); });
{ const m = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.75), new THREE.MeshBasicMaterial({ map: boardT.t })); m.position.set(0, 2.3, -5.98); lab.add(m); block(lab, C('#999'), 5.8, .1, .15, 0, 1.38, -5.95); }
// tavan lambaları
const lampMat = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#ffffff' }); const lampOff = C('#9a9a9a');
const lamps = []; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j += 2) { const m = block(lab, lampMat, 2.4, .08, .5, i * 5, 3.94, j * 2.5); lamps.push(m); }
// şalter
const panel = new THREE.Group(); panel.position.set(-6.5, 1.5, -5.95); lab.add(panel); block(panel, C('#c9c9c9'), .7, .9, .12, 0, 0, 0); block(panel, C('#ffcc00'), .3, .12, .02, 0, .32, .07);
const lever = new THREE.Group(); lever.position.set(0, 0, .1); panel.add(lever); block(lever, C('#d32f2f'), .12, .4, .12, 0, .2, 0); block(lever, C('#222'), .22, .1, .14, 0, .4, 0);
const salT = kCan(128, 32); salT.draw('s', (g, W, H) => { g.fillStyle = '#ffcc00'; g.fillRect(0, 0, W, H); g.fillStyle = '#000'; g.font = '900 22px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ŞALTER ⚡', W / 2, H / 2); });
{ const m = new THREE.Mesh(new THREE.PlaneGeometry(.7, .18), new THREE.MeshBasicMaterial({ map: salT.t })); m.position.set(0, .62, .07); panel.add(m); }
// priz (Abdullah'ın arkasında)
const PRIZ = V3(LX + 3.6, .5, 5.98);
const priz = new THREE.Group(); priz.position.set(3.6, .5, 5.98); priz.rotation.y = Math.PI; lab.add(priz); block(priz, C('#f4f4f4'), .5, .5, .06, 0, 0, 0); [-.08, .08].forEach(x => block(priz, C('#222'), .05, .05, .07, x, 0, 0));
const prizL = new THREE.PointLight('#ffe066', 0, 5, 1.5); prizL.position.copy(PRIZ).add(V3(0, .3, -.4)); scene.add(prizL);
// masalar
const scrS = kCan(256, 160), scrA = kCan(256, 160);
const mkPC = (x, z, face, tex) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = face; lab.add(g); block(g, C('#c79a5b'), 1.5, .08, .8, 0, .78, 0); [[-.68, -.34], [.68, -.34], [-.68, .34], [.68, .34]].forEach(([a, b]) => block(g, C('#555'), .06, .78, .06, a, .39, b));
  block(g, C('#222'), .9, .58, .06, 0, 1.18, -.25); block(g, C('#222'), .1, .3, .1, 0, .93, -.25); block(g, C('#ddd'), .6, .04, .2, 0, .84, .05);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(.82, .5), new THREE.MeshBasicMaterial({ map: tex.t })); s.position.set(0, 1.18, -.215); g.add(s);
  const ch = new THREE.Group(); ch.position.set(0, 0, .65); g.add(ch); block(ch, C('#2f5fb3'), .55, .07, .5, 0, .45, 0); block(ch, C('#2f5fb3'), .55, .55, .07, 0, .75, .25); block(ch, C('#444'), .07, .45, .07, 0, .22, 0); return g; };
const COLS = [-5.4, -1.8, 1.8, 5.4], ROWS = [-1.5, 2.5];
const SEATS2 = []; ROWS.forEach(z => COLS.forEach(x => SEATS2.push(V3(x, 0, z))));
SEATS2.forEach((p, i) => mkPC(p.x, p.z, 0, i === 6 ? scrA : scrS));
const tDesk = mkPC(0, -4.3, Math.PI, scrS);
const scrGlow = new THREE.PointLight('#ff4fa8', 0, 16, 1.2); scrGlow.position.set(LX, 2.2, 1); scene.add(scrGlow);
const cheer = (c, t, i = 0) => { c.face('happy'); c.root.position.y = Math.abs(Math.sin(t * 9 + i)) * .35; c.armL.rotation.x = c.armR.rotation.x = -2.9; c.armL.rotation.z = -.3; c.armR.rotation.z = .3; };
CAPS_PLACEHOLDER
const FART = 22.98, OFF = 11.85, ON = 26.6;
const STAMPS2 = [[1.7, 'SERBEST ZAMAN 🎉', '#7fd0ff'], [5.6, 'GİZLİCE 🤫', '#ff8ac8'], [OFF + .05, 'ŞALTER İNDİ 🔌', '#ff3b3b'], [14.8, 'AH BE HOCAM 😭', '#ff3b3b'], [18.05, 'DERS BİTTİ 🛑', '#ffffff'], [20.0, 'SİNİR: %100 😡', '#ff3b3b'],
  [FART + .05, 'OSSSSSSS 💨', '#9ccf5a'], [25.0, 'PRİZE GİRDİ ⚡', '#ffd84a'], [ON + .05, 'ELEKTRİK GELDİ 💡', '#ffd84a'], [30.75, 'HEPSİNDE JENNY MOD 💗', '#ff8ac8'], [34.3, 'HOCA DA OYNADI 🎮', '#ff8ac8']];
const STU = () => [osman, yusuf, extras[0], extras[1], extras[2], extras[3], null, vefa];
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
  const A = sen; shades.visible = false; lab.visible = true; const f8 = Math.floor(t * 8);
  // elektrik
  const flick = t > ON && t < ON + 1.0 ? (hash(Math.floor(t * 14)) > .45 ? 1 : 0) : 1; const power = t < OFF || (t >= ON && flick);
  if (power) lights('#20222a', null, .95, .55, V3(LX + 3, 12, 6), V3(LX, 0, 0)); else lights('#05060a', null, .42, .1, V3(LX + 3, 12, 6), V3(LX, 0, 0));
  lamps.forEach(m => m.material = power ? lampMat : lampOff);
  lever.rotation.x = t < OFF - .1 ? 0 : t < OFF ? -Math.PI * seg(t, OFF - .1, OFF) : t < ON ? -Math.PI : -Math.PI * (1 - seg(t, ON, ON + .15));
  // ekranlar
  const pc = t > ON + 1.4 ? (t > 29.6 ? 'jenny' : 'boot') : t >= OFF ? 'off' : 'desk';
  drawScr(scrS, pc, 0, f8);
  if (t < 5.7 || t >= OFF) drawScr(scrA, pc, 0, f8); else if (t < 9.9) drawScr(scrA, 'dl', Math.min(99, Math.floor(99 * eo(seg(t, 5.7, 7.9)))), f8); else drawScr(scrA, 'load', 0, f8);
  scrGlow.intensity = pc === 'jenny' ? 3 + Math.sin(t * 6) * .6 : 0;
  // öğrenciler
  STU().forEach((c, i) => { if (!c) return; const s = SEATS2[i]; c.root.visible = true; const sx = LX + s.x, sz = s.z + .65;
    if (t < 3.44) { c.root.position.set(LX - 3 + (i % 4) * 1.5, 0, -1.7 + Math.floor(i / 4) * 1.1); c.root.rotation.y = Math.PI; c.face('happy'); if (t > 1.7) c.root.position.y = Math.abs(Math.sin(t * 8 + i)) * .2; }
    else if (t < 4.6 + i * .05) { const k = seg(t, 3.44, 4.6 + i * .05); const x0 = LX - 3 + (i % 4) * 1.5, z0 = -1.7 + Math.floor(i / 4) * 1.1; c.root.position.set(lerp(x0, sx, k), 0, lerp(z0, sz, k)); c.root.rotation.y = Math.atan2(sx - x0, sz - z0); c.walk(t, 15, 1); c.face('happy'); }
    else { c.root.position.set(sx, .03, sz); c.root.rotation.y = Math.PI; c.sit(); c.armL.rotation.x = c.armR.rotation.x = -1.2;
      if (t >= OFF && t < ON) { c.face('shock'); c.armL.rotation.x = c.armR.rotation.x = -2.6; }
      else if (t > 29.6) { c.face('happy'); c.root.position.y += Math.abs(Math.sin(t * 9 + i)) * .12; c.armL.rotation.x = c.armR.rotation.x = -2.8 + Math.sin(t * 10 + i) * .2; }
      else c.face(t > ON ? 'shock' : 'relaxed'); } });
  // Abdullah
  { const s = SEATS2[6], sx = LX + s.x, sz = s.z + .65; A.root.visible = true;
    if (t < 3.44) { A.root.position.set(LX + 1.6, 0, -2.1); A.root.rotation.y = Math.PI; A.face('sneaky'); }
    else if (t < 4.8) { const k = seg(t, 3.44, 4.8); A.root.position.set(lerp(LX + 1.6, sx, k), 0, lerp(-2.1, sz, k)); A.root.rotation.y = Math.atan2(sx - LX - 1.6, sz + 2.1); A.walk(t, 15, 1); A.face('happy'); }
    else if (t < 13.64) { A.root.position.set(sx, .03, sz); A.root.rotation.y = Math.PI; A.sit(); A.armL.rotation.x = A.armR.rotation.x = -1.2; A.face(t < 7.9 ? 'sneaky' : t < 9.9 ? 'shock' : t < OFF ? 'happy' : 'shock'); if (t > 5.6 && t < 7.9) A.head.rotation.y = Math.sin(t * 4) * .5; if (t > 9.9 && t < OFF) A.root.position.y += Math.abs(Math.sin(t * 9)) * .08; }
    else { const k = seg(t, 13.64, 14.3); A.root.position.set(lerp(sx, LX + 3.6, k), 0, sz); A.root.rotation.y = Math.PI; A.face(t < 28.08 ? 'angry' : t < 29.6 ? 'shock' : 'happy');
      if (t < 17.4) { A.armL.rotation.x = A.armR.rotation.x = -2.7 + Math.sin(t * 12) * .25; A.armL.rotation.z = -.3; A.armR.rotation.z = .3; A.root.position.y = Math.abs(Math.sin(t * 7)) * .15; }
      else if (t < 28.08) { A.armL.rotation.x = A.armR.rotation.x = -.3; A.armL.rotation.z = -.35; A.armR.rotation.z = .35; A.body.rotation.x = .12; if (t > 19.9) { shk = Math.max(shk, .015 + .03 * seg(t, 19.9, FART)); A.root.position.x += Math.sin(t * 60) * .02; } }
      else if (t > 29.6) cheer(A, t, 1);
      A.root.updateMatrixWorld(true); puffs(t, A.root.localToWorld(V3(0, .8, -.35)), V3(0, -.05, 1), FART, 1.9, 24, 0, 2.0);
      const e = t - FART; if (e > 0 && e < 1.4) { rings.forEach((r, i) => { const ee = e * .9 + i * .12; if (ee > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, 0, 0); r.position.set(A.root.position.x, .9, sz + ee * 2.6); r.scale.setScalar(.3 + ee * 2.2); r.material.opacity = .8 * (1 - ee); }); if (e < .5) shk = .05; }
      // osuruk prize akıyor
      if (t > FART + .6 && t < ON + .2) { const src = V3(A.root.position.x, .85, sz + .6); for (let j = 0; j < 18; j++) { const m = fC[24 + j]; const ph = (t * 1.1 + j / 18) % 1; m.visible = true; m.position.copy(src).lerp(PRIZ, ph); m.position.y += Math.sin(ph * Math.PI) * .4; m.scale.setScalar(.06 + (1 - ph) * .28); m.material.opacity = .55; } }
      if (t > 25.2 && t < ON + .4) { starRing(t, PRIZ, PRIZ.y + .15, .3 + Math.sin(t * 20) * .05); prizL.intensity = 2 + hash(f8) * 3; if (hash(Math.floor(t * 12)) > .6) { fl = Math.max(fl, .25); fcol = '#fff6a0'; } } else prizL.intensity = 0; } }
  // hoca
  { const H = hoca; H.root.visible = true;
    if (t < 11.2) { H.root.position.set(LX + .3, 0, -4.9); H.root.rotation.y = 0; H.face(t > 1.6 && t < 3.2 ? 'talk' : 'relaxed'); if (t > 1.6 && t < 3.2) { H.armR.rotation.x = -2.6; H.armR.rotation.z = .3 + Math.sin(t * 8) * .2; } }
    else if (t < 34.24) { const k = seg(t, 11.2, 11.75); H.root.position.set(LX + lerp(.3, -6.5, k), 0, lerp(-4.9, -5.35, k)); H.root.rotation.y = k < 1 ? -Math.PI / 2 : Math.PI;
      if (k < 1) H.walk(t, 14, .9); else if (t < 12.6) { H.armR.rotation.x = -2.8 + 1.2 * seg(t, OFF - .15, OFF); H.face('sneaky'); } else { H.root.rotation.y = .35; H.face(t < 28.08 ? 'relaxed' : 'shock'); if (t > 17.9 && t < 19.9) { H.face('talk'); H.armL.rotation.x = H.armR.rotation.x = -1.4; H.armL.rotation.z = .9; H.armR.rotation.z = -.9; } if (t > 32.7) { H.armL.rotation.x = H.armR.rotation.x = -1.5; H.armL.rotation.z = -.5; H.armR.rotation.z = .5; } } }
    else { H.root.position.set(LX, .03, -4.95); H.root.rotation.y = 0; H.sit(); H.face('happy'); H.armL.rotation.x = H.armR.rotation.x = -1.3 + Math.sin(t * 14) * .15; H.root.position.y += Math.abs(Math.sin(t * 7)) * .06; } }
  // kameralar
  const AP = A.root.position, HP = hoca.root.position;
  if (t < 1.62) { cam.set(LX + 6.8, 3.6, 5.4); look.set(LX - 1, .8, -2.5); fov = 60; }
  else if (t < 3.44) { cam.set(LX + 1.2, 1.9, -2.9); look.set(LX + .3, 1.9, -4.9); fov = 50; }
  else if (t < 5.56) { cam.set(LX - .5, 3.5, -5.6); look.set(LX, .5, 1.5); fov = 62; }
  else if (t < 7.98) { cam.set(AP.x + .9, 2.0, AP.z + 1.0); look.set(AP.x, 1.15, AP.z - 1.1); fov = 50; }
  else if (t < 9.9) { const z = lerp(1.1, .75, seg(t, 7.98, 9.9)); cam.set(LX + 1.8, 1.18, 2.5 - .215 + z); look.set(LX + 1.8, 1.18, 2.5 - .25); fov = 45; }
  else if (t < 11.22) { cam.set(AP.x + 1.5, 1.55, AP.z - .7); look.set(AP.x, 1.45, AP.z); fov = 50; }
  else if (t < 13.64) { cam.set(LX - 4.3, 1.9, -3.0); look.set(LX - 6.3, 1.5, -5.8); fov = 55; }
  else if (t < 17.38) { const z = lerp(.0, .5, seg(t, 13.6, 17.4)); cam.set(LX + 3.6, 1.75, .3 + z); look.set(LX + 3.6, 1.8, AP.z); fov = 55; }
  else if (t < 19.9) { const h = hoca.headPos(); cam.set(h.x + 1.4, h.y - .1, h.z + 1.9); look.set(h.x, h.y - .1, h.z); fov = 50; }
  else if (t < 21.82) { const z = lerp(.4, 1.4, seg(t, 19.9, 21.8)); cam.set(LX + 3.6, 1.8, z); look.set(LX + 3.6, 1.75, AP.z); fov = 50; }
  else if (t < 24.94) { cam.set(LX + 7.2, 2.1, 1.4); look.set(LX + 3.4, .9, 4.4); fov = 58; }
  else if (t < 26.46) { cam.set(PRIZ.x + .9, .95, PRIZ.z - 1.6); look.set(PRIZ.x, .55, PRIZ.z); fov = 50; }
  else if (t < 28.08) { cam.set(LX - 7.0, 3.3, -4.6); look.set(LX + 1, .8, 1.5); fov = 62; }
  else if (t < 30.7) { cam.set(LX - 1, 3.4, 5.6); look.set(LX, .9, -2.5); fov = 62; }
  else if (t < 32.72) { const x = lerp(-6.5, 5.5, seg(t, 30.7, 32.72)); cam.set(LX + x, 2.5, 5.2); look.set(LX + x + .6, 1.0, 0); fov = 55; }
  else if (t < 34.24) { const h = hoca.headPos(); cam.set(h.x + 1.7, h.y + .15, h.z + 2.3); look.set(h.x, h.y - .15, h.z); fov = 48; }
  else if (t < 36.16) { cam.set(LX - 1.9, 2.1, -5.6); look.set(LX + .4, 1.0, -3.6); fov = 58; }
  else { const a = (t - 36.16) * .15; cam.set(LX + Math.sin(a) * 6.5, 3.6, Math.cos(a) * 5.5); look.set(LX, 1, 0); fov = 60; }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .05; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > 36.0) filt += ` brightness(${1 - .6 * seg(t, 36.0, 36.4)})`;
  if (t > 19.9 && t < FART) filt += ` sepia(${.5 * seg(t, 19.9, 21.5)}) hue-rotate(-30deg) saturate(${1 + seg(t, 19.9, 21.5)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > 36.0 ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.opacity = cap ? 1 : 0; el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /JENNY/.test(cap) ? '#ff8ac8' : /AH BE/.test(cap) ? '#ff6b6b' : '#fff';
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 1.5) { setHTML(el.title, 'TAM JENNY MOD OYNAYACAKTIK 😭<br>HOCA BİLGİSAYARLARI KAPATTI'); setHTML(el.small, ''); el.title.style.fontSize = '3.7cqw'; el.title.style.top = '24%'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.25, 1.5)); el.small.style.opacity = 0; }
  else if (t < 36.0) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'HOCASI BİLGİSAYARI KAPATAN<br>ARKADAŞINA GÖNDER 🔌💗'); setHTML(el.small, 'indirme: %99 · şalter: kapalı · osuruk: prize girdi'); el.title.style.fontSize = '5.0cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.6cqw'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, 36.1, 36.5); el.small.style.opacity = seg(t, 36.6, 37.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > OFF && t < OFF + .12) { fl = Math.max(fl, .6); fcol = '#000'; }
  if (t > ON && t < ON + .15) { fl = Math.max(fl, .6); fcol = '#fff'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
