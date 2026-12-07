const BX = 21000;
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const jen = (g, W, H, f, sz) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = f % 2 ? '#ff5fb0' : '#ff7cc0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(hash(i + f * 31) * W, hash(i * 7 + f) * H, W / 26, W / 26); } g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = sz / 6; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.strokeText('JENNY MOD', W / 2, H / 2); g.fillText('JENNY MOD', W / 2, H / 2); };
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
// ===== PLAJ =====
const plaj = new THREE.Group(); plaj.position.x = BX; scene.add(plaj); hid(plaj);
const sandT = pixTex(16, 16, (g, w, h) => noisy(g, w, h, [236, 210, 150], 26)); sandT.wrapS = sandT.wrapT = THREE.RepeatWrapping; sandT.repeat.set(30, 8);
const seaM = new THREE.MeshLambertMaterial({ color: '#2f9be0' });
const foam = []; let castle, sculp, umb;
const sculT = pixTex(256, 96, g => { g.fillStyle = '#e2c58a'; g.fillRect(0, 0, 256, 96); for (let i = 0; i < 300; i++) { g.fillStyle = hash(i) > .5 ? 'rgba(160,120,60,.25)' : 'rgba(255,240,200,.3)'; g.fillRect(hash(i * 3) * 256, hash(i * 7) * 96, 3, 3); } g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 42px Impact,"DejaVu Sans",sans-serif'; g.lineWidth = 8; g.strokeStyle = '#b0397a'; g.strokeText('JENNY MOD', 128, 50); g.fillStyle = '#ff8ac8'; g.fillText('JENNY MOD', 128, 50); }, true);
{ block(plaj, L(sandT), 120, .4, 30, 0, -.2, 15); block(plaj, seaM, 400, .3, 200, 0, -.13, -100);
  for (let i = 0; i < 3; i++) foam.push(block(plaj, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .8 }), 120, .04, .25, 0, .04, -.2 - i * .9));
  // şemsiye + şezlong
  umb = new THREE.Group(); umb.position.set(1.5, 0, 4.4); plaj.add(umb);
  block(umb, C('#eeeeee'), .07, 2.6, .07, .45, 1.3, .2); const cone = new THREE.Mesh(new THREE.ConeGeometry(1.5, .6, 8), [C('#e74c3c')]); cone.position.set(.45, 2.65, .2); umb.add(cone); const cone2 = new THREE.Mesh(new THREE.ConeGeometry(1.52, .3, 8), C('#ffffff')); cone2.position.set(.45, 2.48, .2); umb.add(cone2);
  block(umb, C('#2e86de'), .8, .08, 1.0, 0, .44, 0); block(umb, C('#2e86de'), .8, .7, .08, 0, .8, .5); [[-.35, -.4], [.35, -.4], [-.35, .45], [.35, .45]].forEach(([a, b]) => block(umb, C('#ddd'), .05, .44, .05, a, .22, b));
  block(umb, C('#ff6fb5'), 1.0, .02, 1.8, -1.2, .01, .2); block(umb, C('#3fa0ff'), .6, .35, .4, 1.3, .18, .6); block(umb, C('#ffffff'), .62, .06, .42, 1.3, .38, .6);
  // kumdan kale
  castle = new THREE.Group(); castle.position.set(-2.4, 0, 2.4); plaj.add(castle); const sc = C('#e2c58a');
  block(castle, sc, 1.1, .35, .8, 0, .175, 0); [[-.45, -.3], [.45, -.3], [-.45, .3], [.45, .3]].forEach(([a, b]) => { block(castle, sc, .24, .62, .24, a, .31, b); block(castle, sc, .14, .14, .14, a, .69, b); }); block(castle, sc, .4, .55, .4, 0, .62, 0); block(castle, C('#ff5fa8'), .02, .2, .14, 0, 1.05, 0); block(castle, C('#ddd'), .02, .3, .02, 0, .95, 0);
  // kumdan Jenny mod
  sculp = new THREE.Group(); sculp.position.set(3.4, 0, 2.6); plaj.add(sculp); block(sculp, sc, 1.8, .6, .4, 0, .3, 0); block(sculp, sc, 2.0, .12, .55, 0, .06, 0); plane(sculp, L(sculT), 1.72, .62, 0, .32, .205);
  // palmiyeler ve uzak ada
  [[-7, 6], [8.5, 7.5], [-11, 9]].forEach(([x, z], i) => { for (let k = 0; k < 6; k++) block(plaj, C('#8b5a2b'), .25, .55, .25, x + k * .06, .27 + k * .52, z); for (let k = 0; k < 5; k++) { const lf = block(plaj, C(k % 2 ? '#2e9d4f' : '#3cb85a'), 1.6, .08, .4, x + .3 + Math.cos(k * 1.26) * .7, 3.25, z + Math.sin(k * 1.26) * .7); lf.rotation.y = -k * 1.26; lf.rotation.z = .25; } });
  block(plaj, C('#5a8a5a'), 30, 3, 6, -40, 0, -70); block(plaj, C('#6a9a6a'), 14, 5, 6, -42, 0, -70);
  for (let i = 0; i < 6; i++) { const cl = block(plaj, new THREE.MeshBasicMaterial({ color: '#ffffff' }), 6 + hash(i) * 6, 1.2, 2, -40 + i * 16, 18 + hash(i * 5) * 8, -90); cl.userData.cl = 1; } }
const sunM = new THREE.Mesh(new THREE.SphereGeometry(4, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff3a0', fog: false })); scene.add(hid(sunM));
// tablet
const tabG = new THREE.Group(); scene.add(hid(tabG)); const tabT = kCan(256, 168);
block(tabG, C('#1a1a1a'), .58, .4, .035, 0, 0, 0); const tabScr = plane(tabG, new THREE.MeshBasicMaterial({ map: tabT.t }), .52, .34, 0, 0, -.019, Math.PI); plane(tabG, tabScr.material, .52, .34, 0, 0, .019);
const tabL = new THREE.PointLight('#ff4fa8', 0, 3, 1.5); scene.add(tabL);
// martı
const gull = new THREE.Group(); scene.add(hid(gull)); let wingL, wingR;
{ const W = C('#f4f4f4'), Gr = C('#9aa3ad'); block(gull, W, .3, .26, .62, 0, 0, 0); block(gull, W, .24, .24, .24, 0, .14, .38); block(gull, C('#ffb020'), .07, .06, .2, 0, .1, .58); block(gull, C('#111'), .26, .05, .05, 0, .2, .45); block(gull, Gr, .26, .06, .22, 0, .02, -.38); block(gull, C('#ffb020'), .04, .2, .04, -.07, -.2, 0); block(gull, C('#ffb020'), .04, .2, .04, .07, -.2, 0);
  wingL = new THREE.Group(); wingL.position.set(-.15, .08, 0); gull.add(wingL); block(wingL, Gr, .7, .04, .32, -.35, 0, 0); block(wingL, C('#333'), .18, .045, .32, -.62, 0, 0);
  wingR = new THREE.Group(); wingR.position.set(.15, .08, 0); gull.add(wingR); block(wingR, Gr, .7, .04, .32, .35, 0, 0); block(wingR, C('#333'), .18, .045, .32, .62, 0, 0); }
// baloncuklar
const bubs = []; for (let i = 0; i < 110; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshLambertMaterial({ color: '#e8fbff', transparent: true, opacity: .75, emissive: '#3a6a80', depthWrite: false })); scene.add(m); bubs.push(hid(m)); }
const simitB = new THREE.Mesh(new THREE.TorusGeometry(.5, .17, 10, 24), C('#ff6fb5')); simitB.rotation.x = Math.PI / 2; scene.add(hid(simitB));
const cheer = (c, t, i = 0) => { c.face('happy'); c.root.position.y += Math.abs(Math.sin(t * 9 + i)) * .3; c.armL.rotation.x = c.armR.rotation.x = -2.9; c.armL.rotation.z = -.3; c.armR.rotation.z = .3; };
CAPS_PLACEHOLDER
const OPEN = 9.62, GRAB = 29.84, DIVE = 32.5, FART = 34.88, JAK = 36.94, RUN = 39.2, KORK = 40.9, DROP = 42.44, CATCH = 44.42, ENDC = 48.3;
const AW = V3(BX + .3, 0, -4.0), HOV = V3(BX + .3, 3.1, -4.15), SEAT = V3(BX + 1.5, 0, 4.4);
const STAMPS2 = [[13.0, 'GEL DENİZE! 🌊', '#7fd0ff'], [16.2, 'TATİL = JENNY 💗', '#ff8ac8'], [19.8, 'KALE 🏰', '#ffd84a'], [21.9, 'KUMDAN JENNY 💗', '#ff8ac8'],
  [23.42, 'SABAH ☀️', '#ffd84a'], [24.84, 'ÖĞLEN 🌞', '#ffd84a'], [26.26, 'AKŞAM 🌇', '#ff9a5c'], [GRAB + .02, 'KAPTI 🐦', '#ffffff'], [DIVE + .02, 'ŞAPUR 🌊', '#7fd0ff'],
  [FART + .05, 'BLUP BLUP 🫧💨', '#9ccf5a'], [JAK + .05, 'JAKUZİ 🛁', '#7fd0ff'], [RUN + .05, 'KAÇIN!! 🏃', '#ff3b3b'], [DROP + .02, 'BIRAKTI 🐦', '#ffffff'], [CATCH + .02, 'KURTARILDI 💗', '#ff8ac8'], [45.6, 'BOMBOŞ DENİZ 🌊', '#7fd0ff']];
const swim = [[osman, -1.2, -3.4, .3], [wife, 3.4, -5.8, -.4], [extras[0], -4.2, -4.8, .5], [extras[1], 4.4, -4.4, -.6], [extras[2], -6.4, -2.9, .9], [extras[3], 6.8, -5.4, -.9]];
function bubAt(m, x, y, z, s, o) { m.visible = true; m.position.set(x, y, z); m.scale.setScalar(s); m.material.opacity = o; }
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
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.2) contrast(1.05)';
  const A = sen, B = osman, M = wife; const f8 = Math.floor(t * 8);
  plaj.visible = true; sunM.visible = true; shades.visible = t > 7.2;
  // ---- gökyüzü / zaman atlaması ----
  const day = ['#7ecbff', 1.0, .9], keys = [[23.3, '#ffcf9e', .85, .6, -1.0], [24.6, '#6ec6ff', 1.0, .95, 0], [26.0, '#ff8a5c', .7, .5, .85], [27.3, '#5a3f8a', .45, .25, 1.05]];
  let sky = day[0], hI = day[1], dI = day[2], sa = -.35;
  if (t > 23.3 && t < 28.0) { let i = 0; while (i < keys.length - 1 && t > keys[i + 1][0]) i++; const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)], k = b === a ? 0 : seg(t, a[0], b[0]); sky = '#' + new THREE.Color(a[1]).lerp(new THREE.Color(b[1]), k).getHexString(); hI = lerp(a[2], b[2], k); dI = lerp(a[3], b[3], k); sa = lerp(a[4], b[4], k); }
  sunM.position.set(BX + Math.sin(sa) * 45, 8 + Math.cos(sa) * 30, -75); sunM.material.color.set(sa > .7 || sa < -.8 ? '#ff9a50' : '#fff3a0');
  lights(sky, null, hI, dI, V3(BX + 8 + sa * 6, 16, 6), V3(BX, 0, 0));
  // deniz rengi (jakuzi)
  const jk = t > JAK && t < RUN + 1.2 ? 1 : 0; seaM.color.set(jk ? '#4fc0b8' : '#2f9be0'); if (t > 26 && t < 28) seaM.color.lerp(new THREE.Color('#6a4a8a'), seg(t, 26, 27.5) * .5);
  foam.forEach((m, i) => { m.position.z = -.2 - i * .9 + Math.sin(t * 1.6 + i * 1.3) * .25; m.material.opacity = .55 + Math.sin(t * 1.6 + i) * .25; });
  // ---- tablet ekranı ----
  const tabOn = t > OPEN - .3;
  if (!tabOn) tabT.draw('off', (g, W, H) => { g.fillStyle = '#07080c'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(W * .08, H * .08, W * .3, H * .5); });
  else if (t < OPEN) tabT.draw('boot', (g, W, H) => { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); });
  else tabT.draw('j' + (f8 % 2), (g, W, H) => jen(g, W, H, f8, 38));
  // ---- karakterler ----
  A.root.visible = true; let tabMode = 'hand'; // hand | gull | fall | none
  if (t < 4.2) { const k = seg(t, 1.9, 4.2); [[A, 0], [B, -1], [M, 1]].forEach(([c, dx], i) => { c.root.visible = true; c.root.position.set(BX + 1.2 + dx, 0, lerp(11, 6, k)); c.root.rotation.y = Math.PI; if (k > 0 && k < 1) c.walk(t + i, 9, .6); c.face(i === 0 ? 'relaxed' : 'happy'); }); tabMode = 'none'; }
  else if (t < 6.3) { A.root.position.set(BX + 1.2, 0, 6); const k = seg(t, 5.1, 6.3); A.root.position.set(BX + lerp(1.2, 1.5, k), 0, lerp(6, 4.4, k)); A.root.rotation.y = k > 0 ? Math.PI * .5 + Math.PI * .5 * k : Math.PI; if (k > 0 && k < 1) A.walk(t, 8, .5); A.face('sneaky'); tabMode = 'none';
    [[B, 0], [M, 1]].forEach(([c, j]) => { c.root.visible = true; const k2 = seg(t, 4.25, 5.6); const z = lerp(6, swim[j][2], k2); c.root.position.set(BX + lerp(j ? 2.2 : .2, swim[j][1], k2), z < 0 ? Math.max(-.9, z * .35) : 0, z); c.root.rotation.y = Math.PI; if (k2 < 1) c.walk(t, 14, .9); c.face('happy'); if (k2 < 1) { c.armL.rotation.x = c.armR.rotation.x = -2.6; } }); }
  if (t >= 6.3 && t < 30.85) { // şezlongda
    if (t > 20.7 && t < 23.2) { A.root.position.set(BX + 1.8, 0, 3.4); A.root.rotation.y = .3; A.face('happy'); A.armL.rotation.x = A.armR.rotation.x = -2.8; A.armL.rotation.z = -.4; A.armR.rotation.z = .4; A.root.position.y = Math.abs(Math.sin(t * 7)) * .12; tabMode = 'none'; }
    else { A.root.position.set(SEAT.x, .03, SEAT.z + .15); A.root.rotation.y = Math.PI; A.sit(); A.legL.rotation.x = A.legR.rotation.x = -1.35;
      if (t < 8.3) { A.face('relaxed'); tabMode = 'none'; A.armR.rotation.x = -.4; }
      else { A.armL.rotation.x = A.armR.rotation.x = -1.15; A.armL.rotation.z = .28; A.armR.rotation.z = -.28; A.face(t < OPEN ? 'sneaky' : t > 14.3 && t < 18.4 ? (Math.floor(t * 7) % 2 ? 'talk' : 'happy') : t > 26.3 && t < 28 ? 'relaxed' : 'happy'); if (t > 13.9 && t < 14.4) A.face('shock');
        if (t > GRAB - .6 && t < GRAB + .1) A.face('shock'); if (t > GRAB) { tabMode = 'gull'; A.face('shock'); A.armL.rotation.x = A.armR.rotation.x = -2.7; A.armL.rotation.z = -.2; A.armR.rotation.z = .2; A.head.rotation.x = -.4; } } } }
  if (t >= 30.85) { tabMode = t < DROP ? 'gull' : t < CATCH ? 'fall' : 'hand';
    if (t < DIVE) { const k = seg(t, 30.9, DIVE); const z = lerp(SEAT.z, AW.z, k); A.root.position.set(lerp(SEAT.x, AW.x, k), z < 0 ? Math.max(-1.0, z * .4) : 0, z); A.root.rotation.y = Math.PI; A.walk(t, 16, 1.0); A.face('angry'); }
    else if (t < 45.0) { A.root.position.set(AW.x, -1.0 + Math.sin(t * 2) * .04, AW.z); A.root.rotation.y = Math.PI; A.head.rotation.x = -.35; A.face('angry'); A.armL.rotation.x = A.armR.rotation.x = -2.6; A.armL.rotation.z = -.3 + Math.sin(t * 9) * .2; A.armR.rotation.z = .3 - Math.sin(t * 9) * .2;
      if (t > 33.5 && t < FART) { A.face('scared'); A.armL.rotation.x = A.armR.rotation.x = -.2; A.armL.rotation.z = -.3; A.armR.rotation.z = .3; A.head.rotation.x = 0; shk = Math.max(shk, .008 + .02 * seg(t, 33.5, FART)); A.root.position.x += Math.sin(t * 55) * .02; }
      else if (t >= FART && t < JAK) { A.face(t < FART + 1.4 ? 'shock' : 'relaxed'); A.root.position.y += Math.min(.25, (t - FART) * .6) * (t < FART + 1.5 ? 1 : 0); A.armL.rotation.x = A.armR.rotation.x = -.3; A.head.rotation.x = 0; }
      else if (t >= JAK && t < KORK) { A.face('sneaky'); A.head.rotation.x = 0; A.armL.rotation.x = A.armR.rotation.x = -.5; }
      else if (t >= KORK && t < DROP) { A.face('shock'); }
      else if (t >= DROP && t < CATCH) { A.face('shock'); A.armL.rotation.x = A.armR.rotation.x = -2.9; A.root.position.x += Math.sin(t * 6) * .05; }
      else { A.face('happy'); A.armL.rotation.x = A.armR.rotation.x = -2.9; A.armL.rotation.z = A.armR.rotation.z = 0; A.head.rotation.x = -.5; } }
    else { // simitte keyif
      A.root.position.set(AW.x, -.42 + Math.sin(t * 1.8) * .05, AW.z); A.root.rotation.y = Math.PI + Math.sin(t * .5) * .3; A.sit(); A.legL.rotation.x = A.legR.rotation.x = -1.2; A.face('happy'); A.armL.rotation.x = A.armR.rotation.x = -1.15; A.armL.rotation.z = .28; A.armR.rotation.z = -.28; A.body.rotation.x = -.15;
      simitB.visible = true; simitB.position.set(AW.x, .1 + Math.sin(t * 1.8) * .05, AW.z); } }
  // denizdekiler
  if (t >= 6.3 || t >= 4.2) swim.forEach(([c, x, z, ph], i) => { if (t < 6.3 && i < 2) return; if (t > 18.0 && t < 21.0 && c === M) return; c.root.visible = true;
    if (t < RUN) { c.root.position.set(BX + x, -.9 + Math.sin(t * 2 + ph * 5) * .05, z); c.root.rotation.y = ph; c.face(t > JAK ? 'shock' : t > FART + .5 ? 'scared' : 'happy'); c.armL.rotation.x = c.armR.rotation.x = -1.0 + Math.sin(t * 3 + i) * .4; c.armL.rotation.z = -.6; c.armR.rotation.z = .6;
      if (c === B && t > 10.9 && t < 14.3) { c.root.rotation.y = .25; c.face('talk'); c.armR.rotation.x = -2.8; c.armR.rotation.z = .3 + Math.sin(t * 9) * .4; if (Math.floor(t * 6) % 2) c.face('happy'); }
      if (t > JAK) { c.root.position.y += Math.abs(Math.sin(t * 12 + i)) * .12; c.armL.rotation.x = c.armR.rotation.x = -2.8; c.armL.rotation.z = -.5; c.armR.rotation.z = .5; } }
    else { const k = seg(t, RUN + i * .06, RUN + 1.6 + i * .06); const zz = lerp(z, 14, k); c.root.position.set(BX + x * (1 + k * .4), zz < 0 ? Math.max(-.9, zz * .3) : 0, zz); c.root.rotation.y = 0; c.walk(t, 18, 1.1); c.face('scared'); c.armL.rotation.x = c.armR.rotation.x = -2.9; if (k >= 1) c.root.visible = false; } });
  // anne kumdan kale yapıyor
  if (t > 18.0 && t < 21.0) { M.root.visible = true; M.root.position.set(BX - 3.3, .03, 2.5); M.root.rotation.y = Math.PI / 2; M.sit(); M.face('happy'); M.armL.rotation.x = M.armR.rotation.x = -1.0 + Math.sin(t * 10) * .3; }
  castle.scale.setScalar(t < 18.9 ? .001 : eo(seg(t, 18.9, 20.2))); castle.visible = castle.scale.x > .01;
  sculp.scale.setScalar(t < 21.0 ? .001 : easeOutBack(seg(t, 21.0, 21.8))); sculp.visible = sculp.scale.x > .01;
  if (t > 21.8 && t < 22.9) starRing(t, V3(BX + 3.4, 0, 2.6), 1.0, .8);
  // ---- tablet ----
  tabG.visible = tabMode !== 'none'; tabL.intensity = 0;
  if (tabMode === 'hand' && t >= 30.85 && t < 45) { tabG.position.copy(held(A, 0, 2.55, .15)); tabG.quaternion.copy(A.root.quaternion); tabG.rotateX(-.8); }
  else if (tabMode === 'hand') { tabG.position.copy(held(A, 0, 1.02, .72)); tabG.quaternion.copy(A.root.quaternion); tabG.rotateX(-.35); }
  // ---- martı ----
  const gp = V3(); let gYaw = 0, flap = 9, gVis = t > 28.1 && t < 45.0;
  if (gVis) { const tabP = held(A, 0, 1.02, .72);
    if (t < GRAB) { const k = eo(seg(t, 28.1, GRAB)); const P0 = V3(BX + 9, 6.5, -3), P1 = V3(tabP.x, tabP.y + .3, tabP.z); gp.lerpVectors(P0, P1, k); gp.y += Math.sin(k * Math.PI) * 1.2; gYaw = -Math.PI / 2 - .3; }
    else if (t < 31.0) { const k = eo(seg(t, GRAB, 31.0)); const P1 = V3(tabP.x, tabP.y + .3, tabP.z); gp.lerpVectors(P1, HOV, k); gp.y += Math.sin(k * Math.PI) * 1.0; gYaw = Math.PI; }
    else if (t < DROP + .4) { gp.copy(HOV); gp.y += Math.sin(t * 3) * .12; gYaw = .2 * Math.sin(t * .8); if (t > KORK) { gp.x += Math.sin(t * 40) * .06; flap = 22; gYaw = 0; } }
    else { const k = seg(t, DROP + .4, 45.0); gp.lerpVectors(HOV, V3(BX - 12, 10, -14), k * k); gYaw = -2.4; flap = 18; }
    gull.visible = true; gull.position.copy(gp); gull.rotation.set(0, gYaw, 0); wingL.rotation.z = Math.sin(t * flap) * .7; wingR.rotation.z = -Math.sin(t * flap) * .7;
    if (t > KORK && t < DROP + .6) starRing(t, gp, gp.y + .55, .3); }
  if (tabMode === 'gull' && gVis) { tabG.position.copy(gp).add(V3(0, -.35, 0)); tabG.rotation.set(-.2, gYaw + Math.PI, 0); }
  if (tabMode === 'fall') { const k = seg(t, DROP, CATCH), top = V3(HOV.x, HOV.y - .35, HOV.z), bot = held(A, 0, 2.55, .15); tabG.position.lerpVectors(top, bot, k * k * .4 + k * .6); tabG.position.x += Math.sin(k * 9) * .35 * (1 - k); tabG.rotation.set(Math.sin(t * 5) * .8 * (1 - k), Math.PI, Math.sin(t * 4) * .6 * (1 - k)); }
  if (tabG.visible && tabOn) { tabL.intensity = 1.4; tabL.position.copy(tabG.position).add(V3(0, .2, .3)); }
  if (t > CATCH && t < CATCH + 1) starRing(t, tabG.position, tabG.position.y + .3, .35);
  // ---- baloncuklar / jakuzi ----
  if (t > DIVE && t < DIVE + 1.2) { const e = t - DIVE; for (let j = 0; j < 24; j++) { const a = j * 2.4, r = e * (1 + hash(j) * 1.4); const y = Math.max(0, 1.8 * e * (1 + hash(j * 3)) - 4.9 * e * e); bubAt(bubs[j], AW.x + Math.cos(a) * r, y, AW.z + Math.sin(a) * r, .1 + hash(j * 7) * .08, .8 * (1 - e / 1.2)); } }
  if (t > FART - .1 && t < JAK + .4) { const e = t - FART; for (let j = 0; j < 40; j++) { const ph = (e * (.8 + hash(j) * .9) + hash(j * 5)) % 1; if (e < hash(j * 11) * .5) continue; const r = .3 + hash(j * 3) * 1.1 + e * .25; const a = j * 2.4 + e * .4; bubAt(bubs[j], AW.x + Math.cos(a) * r, -.1 + ph * .5, AW.z + Math.sin(a) * r, (.08 + hash(j * 13) * .2) * (e < .6 ? 1.8 : 1) * (1 - ph * .3), .8 * (1 - ph)); } }
  if (t > FART && t < FART + 1.6) { const e = t - FART; rings.forEach((r, i) => { const ee = e * .8 + i * .18; if (ee > 1) return; r.visible = true; r.material.color.set('#e8fbff'); r.rotation.set(Math.PI / 2, 0, 0); r.position.set(AW.x, .06, AW.z); r.scale.setScalar(.4 + ee * 3.2); r.material.opacity = .85 * (1 - ee); }); if (e < .5) shk = .05;
    puffs(t, V3(AW.x, .15, AW.z), V3(.3, 1, .4), FART + .25, 1.6, 14, 0, .55); }
  if (t > JAK && t < RUN + 1.6) { const e = t - JAK; for (let j = 40; j < 110; j++) { const ph = (e * (1.2 + hash(j) * .8) + hash(j * 5)) % 1; const x = BX - 8 + hash(j * 3) * 16, z = -7 + hash(j * 7) * 6.3; bubAt(bubs[j], x, -.05 + ph * .35, z, (.08 + hash(j * 13) * .18) * Math.min(1, e * 2), .8 * (1 - ph) * (1 - seg(t, RUN + .8, RUN + 1.6))); } }
  // ---- kameralar ----
  const hA = () => A.headPos();
  if (t < 1.9) { const k = seg(t, 0, 1.9); cam.set(BX + 6, 3.4 - k * .4, 12); look.set(BX, 1, -2); fov = 58; }
  else if (t < 4.2) { cam.set(BX + 4.5, 2.0, 11.5); look.set(BX + 1, .9, 6.5); fov = 55; }
  else if (t < 6.03) { cam.set(BX + 2.5, 2.6, 10); look.set(BX + .5, .3, -2.5); fov = 58; }
  else if (t < 8.3) { cam.set(BX + 4.4, 1.6, 6.6); look.set(BX + 1.5, .9, 4.4); fov = 52; }
  else if (t < 9.58) { cam.set(SEAT.x + .5, 1.3, 2.1); look.set(SEAT.x, 1.0, 4.4); fov = 50; }
  else if (t < 10.95) { const tp = tabG.position, p = held(A, .1, .85, 1.75); cam.copy(p); look.copy(tp); fov = 40; }
  else if (t < 14.3) { const h = B.headPos(); cam.set(h.x + 1.0, h.y + .1, h.z + 2.0); look.set(h.x, h.y - .2, h.z); fov = 52; }
  else if (t < 18.6) { const h = hA(); cam.set(h.x + .45, h.y + .05, h.z - 1.45); look.set(h.x, h.y - .15, h.z); fov = 52; }
  else if (t < 20.7) { cam.set(BX - 2.0, 1.3, 5.0); look.set(BX - 2.5, .4, 2.4); fov = 50; }
  else if (t < 23.3) { cam.set(BX + 3.2, 1.6, 6.6); look.set(BX + 3.0, .8, 2.6); fov = 52; }
  else if (t < 28.0) { cam.set(BX + 5.8, 1.9, 8.5); look.set(BX + 1.0, 2.2, -2); fov = 60; }
  else if (t < 29.2) { cam.set(BX + 2.8, 1.5, 7.6); look.set(BX + 2.4, 1.8, 3); fov = 58; }
  else if (t < 30.8) { cam.set(BX + 3.6, 1.5, 2.6); look.set(SEAT.x, 1.3, SEAT.z); fov = 55; }
  else if (t < 33.0) { cam.set(BX + 4.2, 2.2, 6.4); look.set(BX + .6, .6, -2); fov = 58; }
  else if (t < 34.8) { cam.set(AW.x + 1.6, .9, AW.z + 2.6); look.set(AW.x, 1.2, AW.z); fov = 55; }
  else if (t < 36.9) { cam.set(AW.x + 2.0, 1.1, AW.z + 2.8); look.set(AW.x, .3, AW.z); fov = 55; }
  else if (t < 39.1) { cam.set(BX + 1.5, 4.2, 5.5); look.set(BX, 0, -4); fov = 60; }
  else if (t < 40.75) { cam.set(BX - 1.5, 1.8, 10); look.set(BX, .8, 2); fov = 60; }
  else if (t < 42.4) { cam.set(HOV.x + 1.4, HOV.y + .1, HOV.z + 1.8); look.copy(HOV).add(V3(0, -.1, 0)); fov = 50; }
  else if (t < 45.0) { cam.set(AW.x + 2.2, 1.5, AW.z - 3.4); look.set(AW.x, 1.9, AW.z); fov = 60; }
  else { const a = (t - 45) * .2 - .5; cam.set(AW.x + Math.sin(a) * 3.2, 1.6, AW.z - Math.cos(a) * 3.2); look.set(AW.x, .7, AW.z + .5); fov = 58; }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > ENDC) filt += ` brightness(${1 - .6 * seg(t, ENDC, ENDC + .4)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > ENDC ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /JENNY/.test(cap) ? '#ff8ac8' : /"/.test(cap) ? '#ff6b6b' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 2.0) { setHTML(el.title, 'ABDULLAH TATİLDE<br>JENNY MOD OYNADI 🏖️💗'); setHTML(el.small, ''); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '22%'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.7, 2.0)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'TATİLİ JENNY MODLARA<br>AKITAN ARKADAŞINA GÖNDER 🏖️💗'); setHTML(el.small, 'deniz: 0 dk · jenny mod: 14 saat · martı: travma'); el.title.style.fontSize = '4.8cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ff8ac8'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > OPEN && t < OPEN + .15) { fl = Math.max(fl, .5); fcol = '#ff4fa8'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > DIVE && t < DIVE + .15) { fl = Math.max(fl, .4); fcol = '#ffffff'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
