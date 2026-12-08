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
