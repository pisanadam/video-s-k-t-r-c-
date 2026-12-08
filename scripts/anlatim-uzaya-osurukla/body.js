const GX = 24000, DSX = GX + 6000;
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const bM = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false });
const txtS = (g, W, H, bg, lines, col = '#fff') => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; const n = lines.length; lines.forEach(([s, sz], i) => { g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; while (sz > 8 && g.measureText(s).width > W * .92) { sz -= 2; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; } g.lineWidth = sz / 7; g.strokeStyle = 'rgba(0,0,0,.6)'; g.strokeText(s, W / 2, H * (i + .5) / n); g.fillStyle = col; g.fillText(s, W / 2, H * (i + .5) / n); }); };
// ===== KARAKTERLER =====
const jonny = makeChar({ skin: '#f2cba8', hair: '#e8c34a', shirt: '#2f5d9e', sleeve: '#f2cba8', pants: '#2f5d9e', shoe: '#5a3a20', eye: '#2a6bd0', bangs: true }); all.push(jonny);
{ block(jonny.head, C('#d63a3a'), .54, .14, .54, 0, .55, 0); block(jonny.head, C('#d63a3a'), .44, .04, .26, 0, .5, -.36); block(jonny.body, C('#1f3f70'), .52, .04, .27, 0, 1.25, 0); }
const wrn = new THREE.Group(); scene.add(hid(wrn)); block(wrn, C('#9a9a9a'), .06, .45, .04, 0, 0, 0); block(wrn, C('#9a9a9a'), .16, .08, .04, 0, .24, 0);
// ===== RAMPA =====
const UX = GX + 36000; const U3 = (x, y, z) => V3(UX + x, y, z);
const MNX = UX + 6000; const M3 = (x, y, z) => V3(MNX + x, y, z);
const sgT4 = (w, h, bg, txt, col, sz) => pixTex(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = col; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 2); }, true);
const uzG = new THREE.Group(); uzG.position.set(UX, 0, 0); scene.add(hid(uzG));
{ const GR = L(pixTex(16, 16, (g, w, h) => noisy(g, w, h, [95, 158, 63], 16))); GR.map.wrapS = GR.map.wrapT = THREE.RepeatWrapping; GR.map.repeat.set(200, 200);
  block(uzG, GR, 3000, .2, 3000, 0, -.1, 0); block(uzG, C('#8a8a8a'), 7, .4, 7, 0, .1, 0); block(uzG, C('#ffd84a'), 7.05, .05, .3, 0, .32, 3.2); block(uzG, C('#ffd84a'), 7.05, .05, .3, 0, .32, -3.2);
  // iskele
  for (let y = 0; y < 8; y += 1.6) { block(uzG, C('#d63a3a'), .2, 1.6, .2, -2.6, y + 1.1, -1); block(uzG, C('#d63a3a'), .2, 1.6, .2, -2.6, y + 1.1, 1); block(uzG, C('#d63a3a'), .2, .15, 2.2, -2.6, y + 1.9, 0); }
  // garaj + alet
  block(uzG, C('#e8d8b0'), 8, 4, 6, -12, 2, -9); block(uzG, C('#a0442c'), 8.4, .4, 6.4, -12, 4.2, -9); block(uzG, C('#555'), 4, 3, .1, -12, 1.5, -5.95);
  plane(uzG, new THREE.MeshBasicMaterial({ map: sgT4(512, 80, '#1b2733', '🚀 BRO UZAY AJANSI', '#ffd84a', 50) }), 6, .95, -12, 3.5, -5.9);
  for (let i = 0; i < 16; i++) { const a = hash(i * 3) * Math.PI * 2, r = 25 + hash(i) * 25; block(uzG, C('#6b4423'), .4, 2.4, .4, Math.cos(a) * r, 1.2, Math.sin(a) * r); block(uzG, C('#2f7d32'), 2.4, 2.0, 2.4, Math.cos(a) * r, 3.1, Math.sin(a) * r); }
  for (let i = 0; i < 4; i++) block(uzG, C(['#bbb', '#3b8bff', '#ff6a1a', '#ffd84a'][i]), .5, .4, .5, 3 + i * .7, .2, 3.8 + hash(i) * .5); }
const cloudsU = []; for (let i = 0; i < 18; i++) { const g = new THREE.Group(); g.position.set(UX + (hash(i * 3) - .5) * 60, 30 + hash(i * 5) * 50, (hash(i * 7) - .5) * 60); for (let k = 0; k < 4; k++) block(g, new THREE.MeshLambertMaterial({ color: '#ffffff', transparent: true, opacity: .9 }), 4 + hash(i + k) * 3, 1.5, 3, k * 2 - 3, hash(i * k) * .8, hash(k) - .5); scene.add(g); cloudsU.push(hid(g)); }
// ===== ROKET =====
const rkt = new THREE.Group(); scene.add(hid(rkt)); let rktD;
{ const W = C('#f4f4f4'), R = C('#d63a3a');
  const c1 = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 3, 8), W); c1.position.y = 1.5 + .6; rkt.add(c1);
  const gl = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.16, 2.2, 8, 1, true), new THREE.MeshLambertMaterial({ color: '#9fdcff', transparent: true, opacity: .28, side: THREE.DoubleSide, depthWrite: false })); gl.position.y = 3.6 + 1.1; rkt.add(gl);
  const fl = new THREE.Mesh(new THREE.CylinderGeometry(1.14, 1.14, .1, 8), C('#666')); fl.position.y = 3.62; rkt.add(fl);
  const c2 = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.16, 1.4, 8), W); c2.position.y = 5.8 + .7; rkt.add(c2);
  const ns = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.8, 8), R); ns.position.y = 7.2 + .9; rkt.add(ns);
  [0, 2.094, 4.189].forEach(a => { const f = block(rkt, R, .15, 1.6, 1.2, Math.cos(a) * 1.3, 1.2, Math.sin(a) * 1.3); f.rotation.y = -a; });
  const nz = new THREE.Mesh(new THREE.CylinderGeometry(.55, .8, .6, 8), C('#444')); nz.position.y = .3; rkt.add(nz);
  block(rkt, R, 2.36, .2, 2.36, 0, 3.4, 0);
  plane(rkt, new THREE.MeshBasicMaterial({ map: sgT4(192, 56, '#d63a3a', 'BRO-1', '#fff', 42) }), 1.2, .35, 0, 2.2, 1.2);
  rktD = block(rkt, C('#cfcfcf'), .7, 1.1, .05, 0, 4.15, 1.17); }
// ===== AY =====
const mnG = new THREE.Group(); mnG.position.set(MNX, 0, 0); scene.add(hid(mnG));
{ const MG = L(pixTex(16, 16, (g, w, h) => noisy(g, w, h, [170, 170, 175], 22))); MG.map.wrapS = MG.map.wrapT = THREE.RepeatWrapping; MG.map.repeat.set(150, 150);
  block(mnG, MG, 3000, .2, 3000, 0, -.1, 0);
  for (let i = 0; i < 30; i++) { const a = hash(i * 13) * Math.PI * 2, r = 6 + hash(i * 5) * 50, s = .8 + hash(i * 3) * 3; const x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(x) < 7 && Math.abs(z) < 5) continue;
    const t1 = new THREE.Mesh(new THREE.TorusGeometry(s, s * .25, 6, 16), C('#9a9aa0')); t1.rotation.x = Math.PI / 2; t1.scale.z = .6; t1.position.set(x, .02, z); mnG.add(t1); const d = new THREE.Mesh(new THREE.CircleGeometry(s, 16), C('#7a7a80')); d.rotation.x = -Math.PI / 2; d.position.set(x, .01, z); mnG.add(d); }
  for (let i = 0; i < 20; i++) block(mnG, C('#8a8a90'), .4 + hash(i) * .6, .3 + hash(i * 3) * .4, .4 + hash(i * 5) * .5, (hash(i * 7) - .5) * 40, .15, (hash(i * 11) - .5) * 40 - 8); }
const earth = new THREE.Group(); scene.add(hid(earth));
{ const e = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ map: pixTex(32, 16, (g, w, h) => { g.fillStyle = '#2a6fd6'; g.fillRect(0, 0, w, h); g.fillStyle = '#3fae3a'; [[3, 4, 6, 5], [12, 3, 5, 8], [20, 6, 7, 5], [26, 2, 4, 4], [8, 11, 4, 3]].forEach(([x, y, a, b]) => g.fillRect(x, y, a, b)); g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, 1); g.fillRect(0, h - 1, w, 1); g.fillRect(15, 9, 6, 1); g.fillRect(4, 2, 5, 1); }), fog: false })); earth.add(e); }
const stPts = new THREE.Points((() => { const g = new THREE.BufferGeometry(), p = []; for (let i = 0; i < 900; i++) { const u = hash(i * 3) * 2 - 1, a = hash(i * 7) * Math.PI * 2, s = Math.sqrt(1 - u * u); p.push(Math.cos(a) * s * 400, u * 400, Math.sin(a) * s * 400); } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); return g; })(), new THREE.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, fog: false }));
scene.add(hid(stPts));
const streak = []; for (let i = 0; i < 30; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.06, .06, 1), new THREE.MeshBasicMaterial({ color: '#cfe8ff', fog: false })); scene.add(m); streak.push(hid(m)); }
// bayrak
const flag = new THREE.Group(); scene.add(hid(flag)); let flagT;
{ block(flag, C('#ddd'), .06, 2.4, .06, 0, 1.2, 0); flagT = new THREE.Mesh(new THREE.PlaneGeometry(1.3, .8, 6, 1), new THREE.MeshBasicMaterial({ map: sgT4(160, 96, '#d63a3a', 'BRO 🚀', '#fff', 40), side: THREE.DoubleSide })); flagT.position.set(.68, 1.95, 0); flag.add(flagT); }
// kasklar
const helm = [sen, jonny].map(c => { const m = new THREE.Mesh(new THREE.SphereGeometry(.48, 16, 12), new THREE.MeshLambertMaterial({ color: '#cfefff', transparent: true, opacity: .3, depthWrite: false })); m.position.y = .26; c.head.add(m); return hid(m); });
// ufo + uzaylı
const ufo = new THREE.Group(); scene.add(hid(ufo)); let ufoBeam;
{ const d = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.6, .5, 16), C('#9aa0aa')); ufo.add(d); const tp = new THREE.Mesh(new THREE.SphereGeometry(1.1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#9ff0ff', transparent: true, opacity: .6 })); tp.position.y = .2; ufo.add(tp);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; block(ufo, new THREE.MeshBasicMaterial({ color: i % 2 ? '#ffd84a' : '#7dff5a' }), .25, .15, .25, Math.cos(a) * 2.35, -.1, Math.sin(a) * 2.35); }
  ufoBeam = new THREE.Mesh(new THREE.CylinderGeometry(.9, 1.8, 3, 16, 1, true), new THREE.MeshBasicMaterial({ color: '#b8ff6a', transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false })); ufoBeam.position.y = -1.7; ufo.add(ufoBeam); }
const alien = makeChar({ skin: '#7dff5a', hair: '#5ad83a', bald: true, shirt: '#8a2be2', sleeve: '#7dff5a', pants: '#5a1a9a', shoe: '#222', eye: '#111', scale: 1 }); all.push(alien);
{ block(alien.head, C('#5ad83a'), .05, .4, .05, -.15, .7, 0); block(alien.head, C('#5ad83a'), .05, .4, .05, .15, .7, 0); block(alien.head, new THREE.MeshBasicMaterial({ color: '#ff4fa8' }), .12, .12, .12, -.15, .92, 0); block(alien.head, new THREE.MeshBasicMaterial({ color: '#ff4fa8' }), .12, .12, .12, .15, .92, 0);
  block(alien.head, C('#fff'), .14, .14, .02, 0, .42, .26); block(alien.head, C('#111'), .07, .07, .02, 0, .42, .27); }
CAPS_PLACEHOLDER
const INSIDE = 3.6, CD3 = 6.44, CD2 = 7.31, CD1 = 8.18, FIZZ = 9.0, EXC = 12.9, FART = 15.23, LAUNCH = 16.4, CHASE = 18.4, SPACE = 21.9, MOON = 24.3, LANDM = 25.6, OUT = 26.4, FLAGT = 27.3, UFOT = 28.7, ASAY = 31.45, JSAY = 33.7, ASH = 36.86, ENDC = 38.9;
const STAMPS2 = [[CD3, '3', '#ffd84a'], [CD2, '2', '#ff9a3a'], [CD1, '1', '#ff4a4a'], [10.5, 'YAKIT YOK ⛽', '#ff6b6b'], [FART + .35, 'OSSSSS 💨', '#9ccf5a'], [LAUNCH + .15, 'FIRLADIII 🚀💨', '#9ccf5a'], [FLAGT + .3, 'AY BİZİM 🌕', '#ffd84a']];
const rktY = tt => tt < LAUNCH ? 0 : 3 * Math.pow(tt - LAUNCH, 2) + 2 * (tt - LAUNCH);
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
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false; shades.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.2) contrast(1.06)';
  const A = sen, J = jonny, U = usta; const f8 = Math.floor(t * 8);
  const sm = x => x * x * (3 - 2 * x);
  const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const H2 = c => c.headPos();
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy'); rkt.visible = true; rkt.rotation.set(0, 0, 0); rktD.rotation.set(0, 0, 0); rktD.position.set(0, 4.15, 1.17);
  const IN = (c, lx) => { rkt.updateMatrixWorld(true); c.root.position.copy(rkt.localToWorld(V3(lx, 3.67, .15))); c.root.quaternion.copy(rkt.quaternion); };
  const trail = (base, dir, life, n, t0, t1, sc) => { fC.forEach((m, j) => { const q = (t / life + hash(j + 3)) % 1, tb = t - q * life; if (tb < t0 || tb > t1) return; const p = base(tb); m.visible = true;
      m.position.set(p.x + dir.x * q * 3 + (hash(j * 3) - .5) * q * 2.2 * sc, p.y + dir.y * q * 3 + (hash(j * 5) - .5) * q * sc, p.z + dir.z * q * 3 + (hash(j * 7) - .5) * q * 2.2 * sc); m.scale.setScalar((.25 + q * 1.3) * sc); m.material.opacity = .7 * (1 - q); }); };
  if (t < SPACE) {
    // ===== fırlatma alanı =====
    uzG.visible = true; const alt = rktY(t); const sk = seg(alt, 25, 110);
    const bgc = new THREE.Color('#8fd0ff').lerp(new THREE.Color('#02020a'), sk);
    lights('#' + bgc.getHexString(), alt > 20 ? null : new THREE.Fog('#cfe8ff', 80, 300), 1.0, .9, U3(20, 40 + alt, 30), U3(0, alt, 0));
    stPts.visible = sk > .5; stPts.position.copy(U3(0, alt, 0)); cloudsU.forEach(g => g.visible = t > CHASE);
    rkt.position.copy(U3(0, .3 + alt, 0));
    if (t > FIZZ && t < FIZZ + .5) rkt.position.y += Math.sin(seg(t, FIZZ, FIZZ + .5) * Math.PI) * .25;
    if (t > FART && t < LAUNCH) { rkt.position.x += Math.sin(t * 50) * .04 * seg(t, FART, LAUNCH); rkt.rotation.z = Math.sin(t * 37) * .01; }
    if (t < INSIDE) { stand(A, UX - 1.7, 2.6, .2); stand(J, UX + 1.5, 2.8, -.2); talk(J, 1.0, 3.0); A.armR.rotation.x = -2.5; J.armL.rotation.x = -1.2; J.armL.rotation.z = .5; }
    else { IN(A, -.4); IN(J, .4);
      if (t < CD3) { talk(J, INSIDE + .05, 6.1); J.armR.rotation.x = -2.6; A.head.rotation.y = -.4; }
      else if (t < FIZZ) { A.face('happy'); J.face('happy'); J.armR.rotation.x = -2.8; }
      else if (t < EXC) { A.face(t < 10.2 ? 'shock' : 'sneaky'); J.face(t < 10.2 ? 'shock' : 'angry'); J.head.rotation.x = .3; }
      else if (t < FART) { A.face('happy'); A.root.position.y += Math.abs(Math.sin(t * 9)) * .2; A.armL.rotation.x = A.armR.rotation.x = -2.6 + Math.sin(t * 9) * .3; J.face('sneaky'); }
      else if (t < LAUNCH) { A.face(t < FART + .5 ? 'shock' : 'sneaky'); J.face('shock'); }
      else { A.face('shock'); J.face('shock'); A.armL.rotation.x = A.armR.rotation.x = J.armL.rotation.x = J.armR.rotation.x = -2.8; if (t > 19.2) { A.face('happy'); J.face('happy'); } } }
    // pıt
    if (t > FIZZ && t < FIZZ + .8) { const e = (t - FIZZ) / .8; rings.forEach((r, i) => { const qq = e + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#bbbbbb'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(U3(0, .1, 0)); r.scale.setScalar(.4 + qq * 1.2); r.material.opacity = .6 * (1 - qq); }); }
    // osuruk nozuldan
    if (t > FART && t < LAUNCH + .1) { const e = t - FART; fC.forEach((m, j) => { const q = (t / 1.1 + hash(j)) % 1; m.visible = true; const a = hash(j * 3) * Math.PI * 2, r = q * (1.5 + hash(j) * 3) * Math.min(1, e * 2);
        m.position.copy(U3(Math.cos(a) * r, .3 + q * .8, Math.sin(a) * r)); m.scale.setScalar(.3 + q * 1.1); m.material.opacity = .7 * (1 - q * .6); });
      if (e < .9) rings.forEach((r, i) => { const qq = e / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(U3(0, .2, 0)); r.scale.setScalar(.6 + qq * 5); r.material.opacity = .8 * (1 - qq); }); }
    if (t > LAUNCH) trail(tb => U3(0, rktY(tb) + .1, 0), V3(0, -1, 0), 1.2, 60, LAUNCH, 99, 1 + Math.min(1, (t - LAUNCH) * .3));
    if (t > LAUNCH && t < LAUNCH + 1.5) shk = Math.max(shk, .1 * (1 - (t - LAUNCH) / 1.5));
    // kamera
    if (t < INSIDE) { cam.copy(U3(5.5, 3.2, 12)); look.copy(U3(0, 3, 0)); fov = 55; }
    else if (t < CD3) { const h = H2(J); cam.copy(h).add(V3(-.3, -.1, 1.7)); look.copy(h).add(V3(-.2, -.25, 0)); fov = 50; }
    else if (t < FIZZ) { const z = 13 - (t - CD3) * 1.2; cam.copy(U3(3, 1.2, z)); look.copy(U3(0, 4, 0)); fov = 55; }
    else if (t < 10.4) { cam.copy(U3(2.6, .9, 4.2)); look.copy(U3(0, .7, 0)); fov = 55; }
    else if (t < EXC) { rkt.updateMatrixWorld(true); cam.copy(rkt.localToWorld(V3(0, 4.9, 2.9))); look.copy(rkt.localToWorld(V3(0, 4.6, 0))); fov = 50; }
    else if (t < FART) { const h = H2(A); cam.copy(h).add(V3(.3, -.1, 1.6)); look.copy(h).add(V3(0, -.25, 0)); fov = 50; }
    else if (t < LAUNCH) { cam.copy(U3(5, 1.6, 9)); look.copy(U3(0, 2, 0)); fov = 58; }
    else if (t < CHASE) { cam.copy(U3(6, 1, 11)); look.copy(rkt.position).add(V3(0, 3, 0)); fov = 62; }
    else { cam.copy(rkt.position).add(V3(6, -1.5, 10)); look.copy(rkt.position).add(V3(0, 4, 0)); fov = 58; }
  } else if (t < MOON) {
    // ===== uzay =====
    const e = t - SPACE; const P = V3(UX + e * 14, 2000 + Math.sin(t * 2) * .3, 0); lights('#02020a', null, .7, 1.0, P.clone().add(V3(20, 10, 30)), P);
    rkt.position.copy(P); rkt.rotation.set(0, 0, -Math.PI / 2 + Math.sin(t * 1.5) * .05); IN(A, -.4); IN(J, .4); A.face('happy'); J.face('happy'); A.armR.rotation.x = -2.6;
    stPts.visible = true; stPts.position.copy(P); earth.visible = true; earth.position.copy(P).add(V3(-25, -30, -110)); earth.scale.setScalar(28); earth.rotation.y = t * .1;
    streak.forEach((m, i) => { m.visible = true; const q = (t * 2.5 + hash(i)) % 1; m.position.set(P.x + 20 - q * 40, P.y + (hash(i * 3) - .5) * 14, (hash(i * 7) - .5) * 14); m.rotation.set(0, Math.PI / 2, 0); m.scale.z = 3; });
    trail(tb => V3(UX + (tb - SPACE) * 14, 2000, 0), V3(-1, 0, 0), .9, 60, SPACE - 1, 99, 1);
    rkt.updateMatrixWorld(true); cam.copy(P).add(V3(5, .8, 7)); look.copy(rkt.localToWorld(V3(0, 4.2, 0))); fov = 56;
  } else {
    // ===== ay =====
    mnG.visible = true; lights('#02020a', null, .6, 1.1, M3(-20, 30, 20), M3(0, 0, 0)); stPts.visible = true; stPts.position.copy(M3(0, 0, 0)); earth.visible = true; earth.position.copy(M3(-30, 42, -140)); earth.scale.setScalar(20); earth.rotation.y = t * .1;
    const k = sm(seg(t, MOON, LANDM)); rkt.position.copy(M3(0, 22 * (1 - k), 0));
    if (t < LANDM + .3) trail(tb => M3(0, 22 * (1 - sm(seg(tb, MOON, LANDM))), 0), V3(0, -1, 0), .7, 60, MOON, LANDM, .7);
    if (t > LANDM && t < LANDM + 1.0) { const ee = t - LANDM; rings.forEach((r, i) => { const qq = ee + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#c8c8c8'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(M3(0, .1, 0)); r.scale.setScalar(.6 + qq * 5); r.material.opacity = .7 * (1 - qq); }); }
    helm.forEach(m => m.visible = true);
    if (t < OUT) { IN(A, -.4); IN(J, .4); A.face(t < LANDM ? 'shock' : 'happy'); J.face('happy'); }
    else { rktD.position.set(.35, 4.15, 1.17); rktD.rotation.y = 1.4;
      const hop = c => Math.abs(Math.sin(t * 3.2)) * .35;
      stand(A, MNX - 1.3, 2.7, t > UFOT + 1 ? .9 : .2); stand(J, MNX + 1.0, 2.6, t > UFOT + 1 ? .9 : -.2); if (t < UFOT) { A.root.position.y = hop(); A.armL.rotation.x = A.armR.rotation.x = -2.4; }
      flag.visible = true; if (t < FLAGT) { const hp = held(J, .45, 1.0, .25); flag.position.set(hp.x, hp.y - 1.0, hp.z); J.armR.rotation.x = -.9; flag.rotation.set(0, 0, -.2); }
      else { const kk = seg(t, FLAGT, FLAGT + .3); flag.position.copy(M3(1.7, lerp(.4, 0, kk), 3.2)); flag.rotation.set(0, 0, 0); }
      flagT.rotation.y = Math.sin(t * 3) * .15;
      if (t < UFOT) { A.face('happy'); J.face('happy'); }
      else if (t < JSAY) { A.face(t > 29.9 ? 'shock' : 'happy'); J.face(t > 29.9 ? 'shock' : 'happy'); }
      else { talk(J, JSAY + .05, 37.9); J.root.rotation.y = -1.2; J.armR.rotation.x = -1.4; J.armR.rotation.z = -.4; A.face(t < ASH ? 'sneaky' : 'happy'); A.root.rotation.y = .5;
        if (t > ASH) { shades.visible = true; A.armL.rotation.x = -2.7; } }
      // osuruk bulutu
      if (t > 30.6 && t < JSAY) { const src = held(A, 0, .5, -.2); fC.forEach((m, j) => { if (j > 25) return; const q = (t / 1.6 + hash(j)) % 1; m.visible = true; m.position.set(src.x + (hash(j * 3) - .5) * 1.6 * q, src.y + q * 1.2, src.z - q * .8 + (hash(j * 5) - .5) * q); m.scale.setScalar(.15 + q * .5); m.material.opacity = .5 * (1 - q); }); }
    }
    // ufo + uzaylı
    if (t > UFOT) { ufo.visible = true; const kk = sm(seg(t, UFOT, 29.7)); ufo.position.copy(M3(lerp(14, 5.5, kk), lerp(22, 3.4, kk), lerp(-8, -1.5, kk))); ufo.rotation.y = t * 2; ufoBeam.visible = t > 29.5 && t < 30.5;
      if (t > 29.8) { const al = alien; al.root.visible = true; const d = seg(t, 29.8, 30.3), w = seg(t, 30.4, 31.2); al.root.position.set(lerp(MNX + 5.5, MNX + 3.2, w), lerp(1.4, 0, d), lerp(-1.5, 1.8, w)); al.root.rotation.y = w > 0 && w < 1 ? Math.atan2(-2.3, 3.3) : -1.3; if (w > 0 && w < 1) al.walk(t, 6, .6);
        al.face(t < ASAY ? 'happy' : t < ASH ? 'angry' : 'shock'); if (t > ASAY && t < ASH) { talk(al, ASAY + .05, 32.95, 'angry'); al.armR.rotation.x = -2.2; al.armR.rotation.z = .55; al.armL.rotation.z = .5; } } }
    // kamera
    if (t < LANDM + .8) { cam.copy(M3(8, 3, 15)); look.copy(rkt.position).add(V3(0, 3, 0)); fov = 56; }
    else if (t < OUT) { rkt.updateMatrixWorld(true); cam.copy(rkt.localToWorld(V3(0, 4.9, 2.9))); look.copy(rkt.localToWorld(V3(0, 4.6, 0))); fov = 50; }
    else if (t < UFOT) { cam.copy(M3(.5, 2.0, 9.5)); look.copy(M3(0, 1.6, 2)); fov = 56; }
    else if (t < ASAY) { cam.copy(M3(-2, 2.2, 8.5)); look.copy(M3(2.8, 2.2, 0)); fov = 58; }
    else if (t < JSAY) { const h = H2(alien); const yw = alien.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.8, -.1, Math.cos(yw) * 1.8)); look.copy(h).add(V3(0, -.2, 0)); fov = 52; }
    else if (t < ASH) { const h = H2(J); const yw = J.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.6 + .3, -.1, Math.cos(yw) * 1.6 + .6)); look.copy(h).add(V3(0, -.25, 0)); fov = 50; }
    else { const h = H2(A); const yw = A.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.5, -.05, Math.cos(yw) * 1.5)); look.copy(h).add(V3(0, -.15, 0)); fov = 50; }
  }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > ENDC) filt += ` brightness(${1 - .6 * seg(t, ENDC, ENDC + .4)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > ENDC ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /"/.test(cap) ? '#ff6b6b' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>UZAYDA 🚀🌕'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#9fdcff'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'UZAYA OSURUKLA GİDEN<br>ARKADAŞINA GÖNDER 🚀💨'); setHTML(el.small, 'yakıt: yok · uzaylı: bayıldı · abdullah: roket yakıtı'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ffd84a'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > LAUNCH && t < LAUNCH + .3) { fl = Math.max(fl, .5 * (1 - (t - LAUNCH) / .3)); fcol = '#c8ffb0'; }
  if (t > SPACE && t < SPACE + .2) { fl = Math.max(fl, .4); fcol = '#fff'; }
  if (t > ASH && t < ASH + .2) { fl = Math.max(fl, .35); fcol = '#ffd84a'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
