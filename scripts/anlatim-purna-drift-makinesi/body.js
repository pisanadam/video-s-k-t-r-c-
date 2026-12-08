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
// ===== OTOPARK =====
const PRX = GX + 24000; const P3 = (x, y, z) => V3(PRX + x, y, z);
const pkG = new THREE.Group(); pkG.position.set(PRX, 0, 0); scene.add(hid(pkG));
const sgT3 = (w, h, bg, txt, col, sz) => pixTex(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = col; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 2); }, true);
const cones = [];
{ const AS = L(pixTex(16, 16, (g, w, h) => noisy(g, w, h, [70, 70, 76], 14))); AS.map.wrapS = AS.map.wrapT = THREE.RepeatWrapping; AS.map.repeat.set(60, 60);
  block(pkG, C('#5f9e3f'), 3000, .2, 3000, 0, -.3, 0); block(pkG, AS, 80, .2, 60, 0, -.1, 0);
  const WL = new THREE.MeshBasicMaterial({ color: '#f4f4f4' });
  for (let i = -6; i <= 6; i++) { block(pkG, WL, .15, .02, 5, i * 3, .01, -12); block(pkG, WL, .15, .02, 5, i * 3, .01, 12); }
  block(pkG, WL, 39, .02, .15, 0, .01, -9.5); block(pkG, WL, 39, .02, .15, 0, .01, 9.5);
  // park etmiş arabalar
  const PCc = ['#3b8bff', '#e8e8e8', '#2ecc71', '#ffd84a', '#ff5a5a', '#555'];
  [[-13.5, -12], [-4.5, -12], [7.5, -12], [13.5, -12], [-10.5, 12], [10.5, 12]].forEach(([x, z], i) => { const m = C(PCc[i]); block(pkG, m, 1.8, .7, 3.8, x, .6, z); block(pkG, m, 1.7, .6, 2.0, x, 1.25, z + .2); block(pkG, new THREE.MeshBasicMaterial({ color: '#9fdcff' }), 1.72, .45, 1.9, x, 1.27, z + .2);
    [[-.85, -1.2], [.85, -1.2], [-.85, 1.2], [.85, 1.2]].forEach(([a, b]) => block(pkG, C('#151515'), .25, .6, .6, x + a, .3, z + b)); });
  // lambalar
  [[-18, -8], [18, -8], [-18, 8], [18, 8]].forEach(([x, z]) => { block(pkG, C('#777'), .2, 7, .2, x, 3.5, z); block(pkG, C('#777'), 1.6, .15, .3, x + Math.sign(-x) * .7, 7, z); block(pkG, new THREE.MeshBasicMaterial({ color: '#fff7c2' }), .6, .08, .3, x + Math.sign(-x) * 1.2, 6.9, z); });
  // AVM duvarı + tabela
  block(pkG, C('#d8cfc0'), 70, 9, 2, 0, 4.5, -20); block(pkG, C('#b0a690'), 70, .6, 2.2, 0, 9.2, -20);
  plane(pkG, new THREE.MeshBasicMaterial({ map: sgT3(512, 96, '#1b4a8a', '🅿️ BOŞ OTOPARK', '#fff', 60) }), 9, 1.7, 0, 6.5, -18.95);
  for (let i = 0; i < 8; i++) { const x = -60 + i * 17, h = 12 + hash(i * 5) * 16; block(pkG, C(['#c8b8a0', '#a8b8c8', '#d0c0e0'][i % 3]), 9, h, 8, x, h / 2, -42); }
  for (let i = 0; i < 14; i++) { const x = -40 + i * 6.2, z = 26 + hash(i) * 4; block(pkG, C('#6b4423'), .4, 2.4, .4, x, 1.2, z); block(pkG, C('#2f7d32'), 2.4, 2.0, 2.4, x, 3.1, z); }
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + .2, g = new THREE.Group(); g.position.set(Math.cos(a) * 7, 0, Math.sin(a) * 7); pkG.add(g); const k = new THREE.Mesh(new THREE.ConeGeometry(.22, .6, 8), C('#ff7a1a')); k.position.y = .3; g.add(k); block(g, C('#fff'), .3, .07, .3, 0, .33, 0); block(g, C('#333'), .45, .05, .45, 0, .02, 0); cones.push(g); } }
// lastik izi
const skid = []; [[1.0, 1.35], [2.9, 3.25]].forEach(([a, b]) => { const m = new THREE.Mesh(new THREE.RingGeometry(a, b, 48), new THREE.MeshBasicMaterial({ color: '#111', transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(PRX, .015, 0); scene.add(m); skid.push(hid(m)); });
// ===== JONNY'NİN BABASININ ARABASI =====
const car = new THREE.Group(); scene.add(hid(car)); const carW = [];
{ const P = C('#ff6a1a'), K = C('#151515');
  block(car, P, 3.9, .65, 1.8, 0, .62, 0); block(car, P, 1.2, .3, 1.8, 1.35, 1.05, 0); block(car, C('#111'), 3.92, .12, 1.82, 0, .86, 0);
  block(car, C('#fff'), 3.94, .1, .3, 0, .96, 0); block(car, C('#fff'), 1.22, .02, .3, 1.35, 1.21, 0);
  const ws = block(car, new THREE.MeshLambertMaterial({ color: '#9fdcff', transparent: true, opacity: .55 }), .06, .55, 1.6, .7, 1.45, 0); ws.rotation.z = .35;
  [-.42, .42].forEach(z => { block(car, C('#222'), .55, .15, .6, -.15, .95, z); block(car, C('#222'), .12, .7, .6, -.45, 1.3, z); });
  block(car, C('#333'), .3, .3, 1.5, .55, 1.05, 0); const sw = new THREE.Mesh(new THREE.TorusGeometry(.17, .035, 6, 14), K); sw.position.set(.4, 1.35, -.42); sw.rotation.y = Math.PI / 2; sw.rotation.x = .45; car.add(sw);
  // spoiler
  block(car, K, .1, .5, .1, -1.75, 1.15, .6); block(car, K, .1, .5, .1, -1.75, 1.15, -.6); block(car, P, .5, .08, 1.9, -1.8, 1.42, 0);
  [[-1.2, .9], [-1.2, -.9], [1.25, .9], [1.25, -.9]].forEach(([x, z]) => { const w = new THREE.Group(); w.position.set(x, .38, z); car.add(w); const cy = new THREE.Mesh(new THREE.CylinderGeometry(.38, .38, .3, 14), K); cy.rotation.x = Math.PI / 2; w.add(cy); block(w, C('#c0c0c0'), .5, .1, .32, 0, 0, 0); carW.push(w); });
  block(car, new THREE.MeshBasicMaterial({ color: '#fff7c2' }), .05, .16, .35, 1.96, .72, .55); block(car, new THREE.MeshBasicMaterial({ color: '#fff7c2' }), .05, .16, .35, 1.96, .72, -.55);
  block(car, new THREE.MeshBasicMaterial({ color: '#ff2020' }), .05, .14, .3, -1.96, .75, .6); block(car, new THREE.MeshBasicMaterial({ color: '#ff2020' }), .05, .14, .3, -1.96, .75, -.6);
  const lb = sgT3(200, 40, '#111', 'BRO DRIFT 🔥', '#ff9a3a', 28); plane(car, new THREE.MeshBasicMaterial({ map: lb }), 1.5, .3, -.3, .62, .91); }
// ===== POLİS ARABASI =====
const polC = new THREE.Group(); scene.add(hid(polC)); let polL;
{ const W = C('#f4f4f4'), B = C('#1b3f8a'), K = C('#151515');
  block(polC, W, 4.0, .7, 1.8, 0, .65, 0); block(polC, W, 2.0, .65, 1.7, -.2, 1.32, 0); block(polC, new THREE.MeshBasicMaterial({ color: '#9fdcff' }), 2.02, .45, 1.6, -.2, 1.35, 0);
  block(polC, B, 4.02, .2, 1.82, 0, .75, 0);
  polL = [block(polC, new THREE.MeshBasicMaterial({ color: '#ff2020' }), .3, .18, .5, -.2, 1.75, .3), block(polC, new THREE.MeshBasicMaterial({ color: '#2060ff' }), .3, .18, .5, -.2, 1.75, -.3)];
  [[-1.25, .9], [-1.25, -.9], [1.25, .9], [1.25, -.9]].forEach(([x, z]) => { const cy = new THREE.Mesh(new THREE.CylinderGeometry(.38, .38, .3, 14), K); cy.rotation.x = Math.PI / 2; cy.position.set(x, .38, z); polC.add(cy); });
  plane(polC, new THREE.MeshBasicMaterial({ map: sgT3(160, 40, '#1b3f8a', 'POLİS', '#fff', 30) }), 1.4, .35, .1, .75, .915); }
// polis şapkası (osman)
block(osman.head, C('#1b2a4a'), .56, .16, .56, 0, .56, 0); block(osman.head, C('#111'), .5, .04, .22, 0, .49, .34); block(osman.head, C('#ffd84a'), .12, .1, .02, 0, .58, .285);
block(osman.body, C('#ffd84a'), .1, .12, .02, .13, 1.3, .13);
// duman + kasırga havuzları
const smk = []; for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshLambertMaterial({ color: '#d8d8d8', transparent: true, opacity: .7, depthWrite: false })); scene.add(m); smk.push(hid(m)); }
const tor = []; for (let i = 0; i < 110; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshLambertMaterial({ color: i % 4 ? '#8fcf4a' : '#c8d8b8', transparent: true, opacity: .55, depthWrite: false, emissive: '#1f3a08' })); scene.add(m); tor.push(hid(m)); }
const sprk = []; for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTx, transparent: true, depthWrite: false, color: '#ffe08a' })); scene.add(s); sprk.push(hid(s)); }
CAPS_PLACEHOLDER
const INCAR = 3.3, JSAY1 = 6.6, BURN = 9.6, SPIN = 10.36, DIZZY = 13.98, FART = 17.27, MIX = 18.7, TORN = 22.2, LIFT = 25.06, AIR = 27.1, LAND = 30.3, COPT = 32.72, JSAY = 34.44, ASH = 37.42, ENDC = 39.6;
const STAMPS2 = [[4.9, 'BABA ARABASI 🚗', '#ff9a3a'], [8.9, 'VRRRMMM 🔥', '#ff6a1a'], [12.3, 'PURNAAA 🌀', '#ffffff'], [15.5, 'OFFF 😵', '#ffd84a'], [FART + .35, 'OSSSSS 💨', '#9ccf5a'], [23.4, 'KASIRGA 🌪️', '#9ccf5a'], [27.9, 'HAVADA PURNA 🛸', '#3bd1ff']];
const RR = 2.2, WW = 6, Fi = x => x * x * x - x * x * x * x / 2;
function cPose(tt) { const th = WW * (4.3 * Fi(seg(tt, 10.2, 14.5)) + Math.max(0, tt - 14.5)) - WW * (1.4 * Fi(seg(tt, 29.6, 31.0)) + Math.max(0, tt - 31.0));
  const dr = .55 * (x => x * x * (3 - 2 * x))(seg(tt, 10.2, 12)) * (1 - seg(tt, 30.0, 31.0));
  const up = 6.5 * (x => x * x * (3 - 2 * x))(seg(tt, LIFT, 27.0)) * (1 - Math.pow(seg(tt, 29.6, LAND), 2)), air = up / 6.5;
  const R2 = RR + 2.6 * air; return { th, x: PRX + R2 * Math.cos(th), z: -R2 * Math.sin(th), y: up + Math.sin(tt * 3) * .3 * air, yaw: th + Math.PI / 2 + dr, tilt: Math.sin(tt * 4) * .15 * air, air }; }
const cLoc = (p, lx, ly, lz) => V3(p.x + lx * Math.cos(p.yaw) + lz * Math.sin(p.yaw), p.y + ly, p.z - lx * Math.sin(p.yaw) + lz * Math.cos(p.yaw));
const qY90 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, 0));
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
  pkG.visible = true; lights('#8fd0ff', new THREE.Fog('#cfe8ff', 60, 260), 1.0, .9, P3(20, 40, 30), P3(0, 0, 0));
  // ===== araba =====
  const cp = cPose(t); car.visible = true; car.position.set(cp.x, cp.y, cp.z); car.rotation.set(0, cp.yaw, cp.tilt); car.updateMatrixWorld(true);
  const spinning = t > BURN - .6 && t < 31.0; carW.forEach((w, i) => { w.rotation.z = spinning ? -t * (i < 2 ? 30 : 12) : 0; });
  if (t > BURN - .6 && t < SPIN) { car.rotation.y += Math.sin(t * 40) * .02; car.position.y += Math.abs(Math.sin(t * 33)) * .03; }
  if (t > LAND && t < LAND + .4) car.position.y += -.12 * Math.sin(seg(t, LAND, LAND + .4) * Math.PI);
  car.updateMatrixWorld(true);
  const SEAT = (c, lz) => { c.root.position.copy(car.localToWorld(V3(-.15, .38, lz))); c.root.quaternion.copy(car.quaternion).multiply(qY90); c.sit(); };
  skid.forEach((m, i) => { m.visible = t > 10.5; m.material.opacity = .55 * seg(t, 10.5, 16 + i * 2); });
  // ===== karakterler =====
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy');
  if (t < INCAR) { const k = seg(t, 0, INCAR - .5); const ax = lerp(PRX + 10, PRX + 4.3, k), az = lerp(8, .6, k); stand(A, ax, az, k < 1 ? Math.atan2(-5.7, -7.4) : -Math.PI / 2); stand(J, ax + .9, az - .9, k < 1 ? Math.atan2(-5.7, -7.4) : -Math.PI / 2); if (k < 1) { A.walk(t, 8, .6); J.walk(t + .2, 8, .6); } else { talk(J, 2.0, 3.0); J.head.rotation.y = .4; } }
  else { SEAT(A, .42); SEAT(J, -.42); J.armL.rotation.x = J.armR.rotation.x = -1.25; A.armL.rotation.x = A.armR.rotation.x = -.3;
    if (t < BURN) { talk(J, JSAY1 + .1, 9.7); if (t > 7.9 && t < 9.6) { J.armR.rotation.x = -2.6; J.armR.rotation.z = .2; } A.head.rotation.y = t > JSAY1 ? .5 : 0; }
    else if (t < DIZZY) { J.face('happy'); A.face(t < 11.6 ? 'shock' : 'happy'); if (t > 11.6) { A.armL.rotation.x = A.armR.rotation.x = -2.8; } }
    else if (t < FART) { J.face('happy'); A.face(t < 15.2 ? 'scared' : 'shock'); A.head.rotation.z = Math.sin(t * 6) * .3 * seg(t, DIZZY, 15); A.body.rotation.z = Math.sin(t * 6 + 1) * .12 * seg(t, DIZZY, 15.5);
      if (t > 15.2) { const hp = A.headPos(); starRing(t, hp, hp.y + .45); } }
    else if (t < MIX + .1) { A.face(t < FART + .6 ? 'shock' : 'sneaky'); J.face(t < FART + .4 ? 'happy' : 'shock'); A.body.position.y = Math.abs(Math.sin(t * 30)) * .04 * (1 - seg(t, FART, MIX)); }
    else if (t < LIFT) { A.face('shock'); J.face('shock'); J.head.rotation.x = -.5; A.head.rotation.x = -.5; }
    else if (t < LAND) { A.face('happy'); J.face(t < AIR ? 'shock' : 'happy'); const s = Math.sin(t * 10); A.armL.rotation.x = -2.6 + s * .3; A.armR.rotation.x = -2.6 - s * .3; if (t > AIR) { J.armL.rotation.x = -2.7; } }
    else if (t < JSAY) { A.face('scared'); J.face('shock'); A.head.rotation.y = -.6; J.head.rotation.y = .5; }
    else { talk(J, JSAY + .05, 38.6); J.head.rotation.y = .7; J.armR.rotation.x = -1.5; J.armR.rotation.z = -.4; A.face(t < ASH ? 'sneaky' : 'happy'); A.head.rotation.y = -.3;
      if (t > ASH) { shades.visible = true; A.armR.rotation.x = -2.7; } } }
  // ===== polis =====
  let copP = null;
  if (t > LAND) { const k = sm(seg(t, LAND, 31.5)); polC.visible = true; polC.position.set(lerp(PRX + 32, PRX + 9, k), 0, 7.2); polC.rotation.set(0, Math.PI, 0); polL[0].material.color.set(Math.floor(t * 6) % 2 ? '#ff2020' : '#550808'); polL[1].material.color.set(Math.floor(t * 6) % 2 ? '#0a1650' : '#2060ff');
    const ce = cPose(32), fx = Math.cos(ce.yaw), fz = -Math.sin(ce.yaw), sx = Math.sin(ce.yaw), sz = Math.cos(ce.yaw);
    copP = V3(ce.x + fx * 1.3 + sx * 2.1, 0, ce.z + fz * 1.3 + sz * 2.1);
    if (t > 31.5) { const U2 = osman; U2.root.visible = true; const kk = seg(t, 31.5, 32.6); const st = V3(PRX + 8.2, 0, 5.7); const px = lerp(st.x, copP.x, kk), pz = lerp(st.z, copP.z, kk);
      stand(U2, px, pz, kk < 1 ? Math.atan2(copP.x - st.x, copP.z - st.z) : Math.atan2(ce.x - copP.x, ce.z - copP.z)); if (kk < 1) U2.walk(t, 8, .6);
      U2.face('angry'); if (kk >= 1) { talk(U2, COPT + .05, 33.9, 'angry'); U2.armL.rotation.z = .7; U2.armR.rotation.z = -.7; U2.armL.rotation.x = U2.armR.rotation.x = -.3; }
      if (t > ASH) { U2.face('shock'); U2.armL.rotation.z = U2.armR.rotation.z = 0; U2.armL.rotation.x = U2.armR.rotation.x = 0; } } }
  // ===== dubalar kasırgaya =====
  cones.forEach((g, i) => { const a0 = i / 8 * Math.PI * 2 + .2; const k = seg(t, 22.8 + i * .25, 25.3 + i * .25); g.visible = k < 1; const r = lerp(7, 1.5, k), a = a0 + k * 9, h = k * k * 11; g.position.set(Math.cos(a) * r, h, Math.sin(a) * r); g.rotation.set(k * 8, 0, k * 5); });
  // ===== lastik dumanı =====
  const mixK = seg(t, 19.4, 22.2);
  smk.forEach((m, j) => { const life = 1.6, q = (t / life + hash(j)) % 1, tb = t - q * life; if (tb < BURN - .6 || tb > 25.0) return; const p = cPose(tb); const w = cLoc(p, -1.25, .15, j % 2 ? .9 : -.9);
    const amp = tb < SPIN ? .55 : 1; let x = w.x + (hash(j * 3) - .5) * q * 2.5, y = w.y + q * 1.6 * amp, z = w.z + (hash(j * 7) - .5) * q * 2.5;
    if (mixK > 0) { const a = Math.atan2(z, x - PRX) + mixK * t * 1.5, r = Math.hypot(x - PRX, z) * (1 - .4 * mixK); x = PRX + Math.cos(a) * r; z = Math.sin(a) * r; y += mixK * q * 2; }
    m.visible = true; m.position.set(x, y, z); m.scale.setScalar((.25 + q * 1.2) * amp); m.material.color.set('#d8d8d8').lerp(new THREE.Color('#8fcf4a'), mixK * (j % 3 ? 1 : .5)); m.material.opacity = .7 * (1 - q); });
  // ===== osuruk =====
  if (t > FART && t < FART + 3.8) { fC.forEach((m, j) => { const life = 1.4, q = (t / life + hash(j + 9)) % 1, tb = t - q * life; if (tb < FART || tb > FART + 2.3) return; const p = cPose(tb); const w = cLoc(p, -.55, .55, .42);
      m.visible = true; m.position.set(w.x + (hash(j * 3) - .5) * q * 1.6, w.y + q * 1.0 + (hash(j * 5) - .5) * q, w.z + (hash(j * 7) - .5) * q * 1.6); m.scale.setScalar(.18 + q * .8); m.material.opacity = .7 * (1 - q); });
    const ee = t - FART; if (ee < .9) { const src = car.localToWorld(V3(-.4, .6, .42)); rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.4 + qq * 3); r.material.opacity = .8 * (1 - qq); }); } }
  // ===== yeşil kasırga =====
  const tg = sm(seg(t, 21.4, 24.0)) * (1 - seg(t, 30.0, 31.6)); if (tg > 0) { const H = 13 * sm(seg(t, 21.4, 24.0)); tor.forEach((m, i) => { const h = (hash(i) * 13 + t * 2.2) % 13; if (h > H) return; const r = (.5 + h * .33) * (.6 + .4 * tg), a = i * 2.399 + t * (6 - h * .2);
      m.visible = true; m.position.set(PRX + Math.cos(a) * r, h + (1 - tg) * 0, Math.sin(a) * r); m.scale.setScalar((.45 + h * .07 + hash(i * 3) * .3) * (.5 + .5 * tg)); m.material.opacity = .55 * tg; }); if (t > TORN && t < LAND) shk = Math.max(shk, .03); }
  // ===== kamera =====
  const H2 = c => c.headPos();
  if (t < INCAR) { cam.copy(P3(12.5, 4.2, 12)); look.copy(P3(3.5, 1, 1.5)); fov = 52; }
  else if (t < JSAY1) { const k = seg(t, INCAR, JSAY1); cam.copy(P3(lerp(8.8, 7.2, k), 1.7, lerp(3.2, 1.8, k))); look.copy(P3(2.2, 1.1, 0)); fov = 50; }
  else if (t < BURN) { const h = H2(J); cam.copy(car.localToWorld(V3(2.7, 1.95, -.7))); look.copy(h).add(V3(0, -.25, 0)); fov = 48; }
  else if (t < SPIN) { cam.copy(car.localToWorld(V3(-3.6, .9, -2.6))); look.copy(car.localToWorld(V3(-1.2, .5, -.9))); fov = 55; shk = Math.max(shk, .04); }
  else if (t < DIZZY) { const a = .3 + (t - SPIN) * .08; cam.copy(P3(Math.sin(a) * 13, 6.5, Math.cos(a) * 13)); look.copy(P3(0, .6, 0)); fov = 56; }
  else if (t < FART) { const h = H2(A); cam.copy(car.localToWorld(V3(1.35, 2.05, .55))); look.copy(h).add(V3(0, -.2, 0)); fov = 52; }
  else if (t < MIX) { cam.copy(P3(0, 3.5, 9)); look.copy(P3(0, .9, 0)); fov = 58; }
  else if (t < TORN) { cam.copy(P3(0, 4, 10)); look.copy(P3(0, 1.2, 0)); fov = 58; }
  else if (t < LIFT) { cam.copy(P3(0, 1.0, 16)); look.copy(P3(0, 5.2, 0)); fov = 64; }
  else if (t < AIR) { cam.copy(P3(0, 2.5, 15)); look.copy(P3(0, car.position.y * .7 + 1, 0)); fov = 60; }
  else if (t < LAND - .5) { const a = (t - AIR) * .25; cam.copy(P3(Math.sin(a) * 13, 7.5, Math.cos(a) * 13)); look.copy(P3(0, car.position.y, 0)); fov = 55; }
  else if (t < COPT) { cam.copy(P3(-4, 2.6, 11)); look.copy(P3(3.5, 1, 3)); fov = 58; }
  else if (t < JSAY) { const h = H2(osman); const yw = osman.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.8, -.15, Math.cos(yw) * 1.8)); look.copy(h).add(V3(0, -.3, 0)); fov = 50; }
  else if (t < ASH) { const h = H2(J); cam.copy(car.localToWorld(V3(1.9, 2.0, -.2))); look.copy(h).add(V3(0, -.25, 0)); fov = 50; }
  else { const h = H2(A); cam.copy(car.localToWorld(V3(1.6, 1.95, .75))); look.copy(h).add(V3(0, -.15, 0)); fov = 50; }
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
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>PURNA ATIYOR 🚗💨'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#ff9a3a'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'PURNA ATARKEN OSURAN<br>ARKADAŞINA GÖNDER 🚗💨'); setHTML(el.small, 'lastik: eridi · polis: şokta · abdullah: drift makinesi'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ffd84a'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > LAND && t < LAND + .15) { fl = Math.max(fl, .3); fcol = '#fff'; }
  if (t > 30.6 && t < COPT) { fl = Math.max(fl, .12 * (Math.floor(t * 6) % 2)); fcol = Math.floor(t * 3) % 2 ? '#ff2020' : '#2060ff'; }
  if (t > ASH && t < ASH + .2) { fl = Math.max(fl, .35); fcol = '#ffd84a'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
