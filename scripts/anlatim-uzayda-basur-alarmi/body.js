const GX = 24000, SPX = GX + 2000, CBX = GX + 4000, HSX = GX - 3000;
const held = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.root.localToWorld(V3(x, y, z)); };
const kCan = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const o = { c, g, t, key: '' }; o.draw = (key, fn) => { if (key === o.key) return; o.key = key; fn(g, w, h); t.needsUpdate = true; }; return o; };
const plane = (par, mat, w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m; };
const bM = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false });
const jen = (g, W, H, f, sz) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = f % 2 ? '#ff5fb0' : '#ff7cc0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(hash(i + f * 31) * W, hash(i * 7 + f) * H, W / 26, W / 26); } g.fillStyle = '#fff'; g.strokeStyle = '#7a1b4f'; g.lineWidth = sz / 6; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; g.strokeText('JENNY MOD', W / 2, H / 2); g.fillText('JENNY MOD', W / 2, H / 2); };
const txtS = (g, W, H, bg, lines, col = '#fff') => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; const n = lines.length; lines.forEach(([s, sz], i) => { g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; while (sz > 8 && g.measureText(s).width > W * .92) { sz -= 2; g.font = `900 ${sz}px Impact,"DejaVu Sans",sans-serif`; } g.lineWidth = sz / 7; g.strokeStyle = 'rgba(0,0,0,.6)'; g.strokeText(s, W / 2, H * (i + .5) / n); g.fillStyle = col; g.fillText(s, W / 2, H * (i + .5) / n); }); };
// ===== KARAKTERLER =====
const jonny = makeChar({ skin: '#f2cba8', hair: '#e8c34a', shirt: '#2f5d9e', sleeve: '#f2cba8', pants: '#2f5d9e', shoe: '#5a3a20', eye: '#2a6bd0', bangs: true }); all.push(jonny);
{ block(jonny.head, C('#d63a3a'), .54, .14, .54, 0, .55, 0); block(jonny.head, C('#d63a3a'), .44, .04, .26, 0, .5, -.36); block(jonny.body, C('#1f3f70'), .52, .04, .27, 0, 1.25, 0); }
const bGlow = hid(block(jonny.root, new THREE.MeshBasicMaterial({ color: '#ff2a2a' }), .4, .2, .04, 0, .86, -.16));
const m1 = makeChar({ skin: '#e8b898', hair: '#3a2a1a', shirt: '#f6f6f6', sleeve: '#f6f6f6', pants: '#3fa79a', shoe: '#eeeeee', eye: '#333' }); all.push(m1);
const m2 = makeChar({ skin: '#c48a64', hair: '#111111', shirt: '#f6f6f6', sleeve: '#f6f6f6', pants: '#3fa79a', shoe: '#eeeeee', eye: '#222', mustache: '#111111' }); all.push(m2);
[doc, m1, m2].forEach(c => { block(c.body, C('#d01c1c'), .2, .06, .02, 0, 1.12, .14); block(c.body, C('#d01c1c'), .06, .2, .02, 0, 1.12, .14); });
const helm = hid(new THREE.Mesh(new THREE.SphereGeometry(.5, 20, 14), new THREE.MeshLambertMaterial({ color: '#cfefff', transparent: true, opacity: .28, depthWrite: false }))); sen.head.add(helm); helm.position.set(0, .27, 0);
const wrn = new THREE.Group(); scene.add(hid(wrn)); block(wrn, C('#9a9a9a'), .06, .45, .04, 0, 0, 0); block(wrn, C('#9a9a9a'), .16, .08, .04, 0, .24, 0);
// ===== TAMİRHANE + BAHÇE =====
const gar = new THREE.Group(); gar.position.x = GX; scene.add(gar); hid(gar);
const conT = pixTex(16, 16, (g, w, h) => noisy(g, w, h, [150, 150, 152], 16)); conT.wrapS = conT.wrapT = THREE.RepeatWrapping; conT.repeat.set(12, 8);
const wallG = pixTex(16, 16, (g, w, h) => { noisy(g, w, h, [120, 136, 156], 10); g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(0, 7, 16, 1); }); wallG.wrapS = wallG.wrapT = THREE.RepeatWrapping; wallG.repeat.set(8, 3);
const signT2 = pixTex(512, 96, g => { g.fillStyle = '#1b2a4a'; g.fillRect(0, 0, 512, 96); g.fillStyle = '#ffd84a'; g.fillRect(6, 6, 500, 84); g.fillStyle = '#b22234'; g.font = '900 52px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BRO AUTO REPAIR', 256, 50); }, true);
const flagT = pixTex(76, 40, g => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#b22234'; g.fillRect(0, i * 40 / 13, 76, 40 / 13 + .5); } g.fillStyle = '#3c3b6e'; g.fillRect(0, 0, 30, 21.5); g.fillStyle = '#fff'; for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) g.fillRect(2 + x * 4.6 + (y % 2) * 2, 2 + y * 4, 1.5, 1.5); }, true);
{ block(gar, L(conT), 60, .2, 50, 0, -.1, 0); const GR = C('#5f9e3f'); block(gar, GR, 30, .04, 14, -8, .01, 19); block(gar, GR, 14, .04, 6, -12, .01, 9);
  const WM = L(wallG); block(gar, WM, 16, 4.6, .2, 0, 2.3, -5); block(gar, WM, .2, 4.6, 10, -8, 2.3, 0); block(gar, WM, .2, 4.6, 10, 8, 2.3, 0);
  block(gar, WM, 4.8, 4.6, .2, -5.6, 2.3, 5); block(gar, WM, 4.8, 4.6, .2, 5.6, 2.3, 5); block(gar, WM, 6.4, 1.2, .2, 0, 4.0, 5);
  plane(gar, L(signT2), 5, .9, 0, 4.0, 5.11); block(gar, C('#3a3f48'), 16.4, .3, 10.4, 0, 4.75, 0);
  block(gar, C('#c9a46a'), 5, 1.8, .06, -3, 2.2, -4.88); for (let i = 0; i < 9; i++) block(gar, C(['#d63a3a', '#999', '#2e86de'][i % 3]), .08, .5 + hash(i) * .3, .04, -5.1 + i * .5, 2.2, -4.82);
  for (let i = 0; i < 4; i++) { const tr = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .26, 16), C('#1a1a1a')); tr.position.set(-6.6, .13 + i * .27, -3.6); gar.add(tr); }
  block(gar, C('#ffffff'), .06, 3.6, .06, -9.5, 1.8, 7); plane(gar, L(flagT), 1.6, .85, -8.7, 3.1, 7.0); plane(gar, L(flagT), 1.6, .85, -8.7, 3.1, 6.99, Math.PI);
  [[-11, 9], [12, 10], [-14, 16], [14, 20], [-6, 22]].forEach(([x, z], i) => { block(gar, C('#6b4a2b'), .4, 1.6, .4, x, .8, z); block(gar, C(i % 2 ? '#3b8f3b' : '#2f7a33'), 2.2, 1.8, 2.2, x, 2.4, z); });
}
// ===== ROKET =====
const rkt = new THREE.Group(); scene.add(hid(rkt)); const RW = C('#f2f2f2'), RR = C('#d63a3a');
const broT = pixTex(128, 64, g => { g.fillStyle = '#d63a3a'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#fff'; g.font = '900 40px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BRO 🚀', 64, 34); }, true);
{ const b = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, 5, 20), RW); b.position.y = 3; rkt.add(b);
  [1.2, 4.9].forEach(y => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.92, .92, .35, 20), RR); r.position.y = y; rkt.add(r); });
  const n = new THREE.Mesh(new THREE.ConeGeometry(.9, 2, 20), RR); n.position.y = 6.5; rkt.add(n);
  const nz = new THREE.Mesh(new THREE.CylinderGeometry(.35, .6, .6, 16), C('#666')); nz.position.y = .25; rkt.add(nz);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; const f = block(rkt, RR, .1, 1.6, 1.0, Math.sin(a) * 1.2, .9, Math.cos(a) * 1.2); f.rotation.y = a; }
  const w = new THREE.Mesh(new THREE.CylinderGeometry(.38, .38, .06, 20), new THREE.MeshBasicMaterial({ color: '#7fd0ff' })); w.rotation.x = Math.PI / 2; w.position.set(0, 4.1, .9); rkt.add(w);
  const w2 = new THREE.Mesh(new THREE.TorusGeometry(.4, .06, 6, 20), C('#888')); w2.position.set(0, 4.1, .93); rkt.add(w2);
  plane(rkt, new THREE.MeshBasicMaterial({ map: broT }), 1.0, .5, 0, 2.6, .91); block(rkt, C("#cfcfcf"), .7, 1.0, .04, 0, 1.75, .9); }
const lpad = new THREE.Group(); lpad.position.set(GX, 0, 13); scene.add(hid(lpad)); block(lpad, C('#555'), 4, .3, 4, 0, .15, 0); block(lpad, C('#c8a020'), 4.02, .05, .3, 0, .3, 1.6); block(lpad, C('#888'), .3, 7, .3, -2.2, 3.5, 0); for (let i = 0; i < 6; i++) block(lpad, C('#888'), .8, .08, .08, -1.8, 1 + i * 1.1, 0);
// gökyüzü / yıldız / dünya
const stf = (() => { const g = new THREE.BufferGeometry(), N = 900, a = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const u = hash(i * 3 + 1) * 2 - 1, th = hash(i * 7 + 2) * Math.PI * 2, r = 300, s = Math.sqrt(1 - u * u); a[i * 3] = r * s * Math.cos(th); a[i * 3 + 1] = r * u; a[i * 3 + 2] = r * s * Math.sin(th); } g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, transparent: true })); scene.add(p); return hid(p); })();
const earthT = pixTex(128, 64, (g, w, h) => { g.fillStyle = '#1f5fbf'; g.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { g.fillStyle = i % 3 ? '#3f9e3f' : '#6fbf4f'; g.fillRect(hash(i) * w, hash(i * 5) * h * .8 + h * .1, 6 + hash(i * 3) * 16, 4 + hash(i * 9) * 10); } g.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 14; i++) g.fillRect(hash(i * 11) * w, hash(i * 13) * h, 10 + hash(i) * 14, 2); g.fillStyle = '#fff'; g.fillRect(0, 0, w, 4); g.fillRect(0, h - 4, w, 4); });
const earthM = new THREE.MeshLambertMaterial({ map: earthT, emissive: '#0a1a3a' });
const E1 = hid(new THREE.Mesh(new THREE.SphereGeometry(80, 40, 28), earthM)); scene.add(E1); E1.position.set(SPX - 10, -95, -60);
const E2 = hid(new THREE.Mesh(new THREE.SphereGeometry(80, 40, 28), earthM)); scene.add(E2); E2.position.set(SPX - 700, -10, -30);
const clds = []; for (let i = 0; i < 40; i++) { const a = hash(i * 3) * Math.PI * 2, r = 5 + hash(i * 7) * 40; const m = block(scene, new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#555' }), 4 + hash(i) * 6, 1.2 + hash(i * 5) * 1.2, 3 + hash(i * 9) * 5, GX + Math.cos(a) * r, 85 + hash(i * 11) * 4, 13 + Math.sin(a) * r); clds.push(hid(m)); }
const streak = []; for (let i = 0; i < 60; i++) streak.push(hid(block(scene, new THREE.MeshBasicMaterial({ color: '#dff4ff' }), 6, .05, .05, 0, 0, 0)));
// ===== KABİN =====
const cab = new THREE.Group(); cab.position.set(CBX, 0, 0); scene.add(hid(cab)); const conS = kCan(320, 180), tabC = kCan(160, 100);
const metT = pixTex(16, 16, (g, w, h) => { noisy(g, w, h, [176, 184, 196], 8); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 0, 16, 1); g.fillRect(0, 0, 1, 16); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(3, 3, 1, 1); g.fillRect(12, 12, 1, 1); }); metT.wrapS = metT.wrapT = THREE.RepeatWrapping; metT.repeat.set(4, 4);
const pwT = pixTex(128, 128, (g, w, h) => { g.fillStyle = '#05050f'; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.fillStyle = '#fff'; g.fillRect(hash(i) * w, hash(i * 3) * h, 1.5, 1.5); } g.fillStyle = '#1f5fbf'; g.beginPath(); g.arc(w * .3, h * 1.25, w * .75, 0, Math.PI * 2); g.fill(); g.fillStyle = '#3f9e3f'; g.fillRect(w * .1, h * .7, 20, 10); g.fillRect(w * .4, h * .8, 26, 8); }, true);
let sosB, alarmLamp;
{ const MM = L(metT); block(cab, MM, 3.6, .1, 3.6, 0, -.05, 0); block(cab, MM, 3.6, .1, 3.6, 0, 3.05, 0); block(cab, MM, .1, 3.1, 3.6, -1.85, 1.5, 0); block(cab, MM, .1, 3.1, 3.6, 1.85, 1.5, 0); block(cab, MM, 3.6, 3.1, .1, 0, 1.5, -1.85); block(cab, MM, 3.6, 3.1, .1, 0, 1.5, 1.95);
  const wn = new THREE.Mesh(new THREE.CircleGeometry(.6, 24), new THREE.MeshBasicMaterial({ map: pwT })); wn.position.set(1.79, 1.8, -.3); wn.rotation.y = -Math.PI / 2; cab.add(wn); const wr = new THREE.Mesh(new THREE.TorusGeometry(.62, .07, 6, 24), C('#666')); wr.position.copy(wn.position); wr.rotation.y = -Math.PI / 2; cab.add(wr);
  block(cab, C('#3a3f48'), 2.6, .9, .55, 0, .45, -1.55); block(cab, C('#2a2f38'), 2.6, .08, .6, 0, .93, -1.5); block(cab, C('#111'), 1.7, 1.0, .05, 0, 1.85, -1.78); plane(cab, new THREE.MeshBasicMaterial({ map: conS.t }), 1.6, .9, 0, 1.85, -1.75);
  for (let i = 0; i < 6; i++) block(cab, new THREE.MeshBasicMaterial({ color: ['#30ff60', '#ffd84a', '#4fc3ff'][i % 3] }), .08, .03, .08, -1.0 + i * .2, .98, -1.4);
  sosB = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .08, 16), new THREE.MeshBasicMaterial({ color: '#d01010' })); sosB.position.set(.85, 1.0, -1.38); cab.add(sosB); block(cab, C('#ffcc1a'), .4, .03, .4, .85, .97, -1.38);
  alarmLamp = block(cab, new THREE.MeshBasicMaterial({ color: '#550000' }), .3, .15, .3, 0, 2.95, -.2); block(cab, new THREE.MeshBasicMaterial({ color: '#fffbe0' }), .9, .04, .3, -.9, 2.99, .6); block(cab, new THREE.MeshBasicMaterial({ color: '#fffbe0' }), .9, .04, .3, .9, 2.99, .6); }
const cabL = new THREE.PointLight('#ffffff', 0, 8, 1.2); scene.add(cabL); const alL = new THREE.PointLight('#ff2020', 0, 8, 1.2); scene.add(alL);
const tab = new THREE.Group(); scene.add(hid(tab)); block(tab, C('#222'), .5, .34, .03, 0, 0, 0); { const m = new THREE.MeshBasicMaterial({ map: tabC.t, side: THREE.DoubleSide }); plane(tab, m, .46, .3, 0, 0, .017); plane(tab, m, .46, .3, 0, 0, -.017, Math.PI); }
const koF = hid(block(scene, C('#8a2f1f'), .22, .09, .1, 0, 0, 0));
const flo = [['#9a9a9a', .45, .06], ['#ffffff', .14, .2], ['#d63a3a', .3, .1], ['#ffd84a', .2, .2], ['#2e86de', .25, .08]].map(([c, w, h]) => hid(block(scene, C(c), w, h, .1, 0, 0, 0)));
const tears = []; for (let i = 0; i < 20; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), bM('#7fd0ff')); m.material.opacity = .85; scene.add(m); tears.push(hid(m)); }
const fire = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), bM(['#ff4a1a', '#ffa21a', '#ffe14a', '#ff2a10'][i % 4])); scene.add(m); fire.push(hid(m)); }
const smk = []; for (let i = 0; i < 36; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshLambertMaterial({ color: '#dddddd', transparent: true, depthWrite: false })); scene.add(m); smk.push(hid(m)); }
// ===== HASTANE =====
const hos = new THREE.Group(); hos.position.set(HSX, 0, 0); scene.add(hid(hos));
const hosT = pixTex(256, 64, g => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#d01c1c'; g.font = '900 44px Impact,"DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HASTANE', 128, 34); }, true);
{ block(hos, C('#5f9e3f'), 80, .1, 60, 0, -.05, 10); block(hos, C('#555a60'), 80, .02, 5, 0, .01, 14); block(hos, C('#b8b8bc'), 30, .03, 6, 0, .02, 6.5);
  block(hos, C('#eef1f4'), 16, 7, 6, 0, 3.5, 0); block(hos, C('#cfd6de'), 16.2, .3, 6.2, 0, 7.1, 0); plane(hos, L(hosT), 5, 1.2, 0, 6.2, 3.01);
  block(hos, C('#d01c1c'), 1.6, .5, .2, 0, 8.0, 0); block(hos, C('#d01c1c'), .5, 1.6, .2, 0, 8.0, 0); block(hos, C('#eef1f4'), .3, .9, .3, 0, 7.5, 0);
  block(hos, C('#7fc8e8'), 2.4, 2.6, .06, 0, 1.3, 3.02); for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { if (r === 0 && (i === 2 || i === 3)) continue; block(hos, C('#7fc8e8'), 1.3, 1.1, .06, -6.3 + i * 2.52, 1.8 + r * 2.6, 3.02); }
  [[-12, 4], [12, 5], [-16, 12], [17, 16]].forEach(([x, z], i) => { block(hos, C('#6b4a2b'), .4, 1.6, .4, x, .8, z); block(hos, C(i % 2 ? '#3b8f3b' : '#2f7a33'), 2.2, 1.8, 2.2, x, 2.4, z); }); }
CAPS_PLACEHOLDER
const DAD = 3.52, CNT = 6.64, LAUNCH = 9.2, CLIMB = 10.28, SPC = 12.55, CABIN = 13.6, JEN = 15.12, HUNG = 17.74, KOFT = 20.58, NO = 23.4, BITE = 26.5, BOOM = 28.72, ALRM = 29.58, SOSG = 31.4, PRESS = 32.86, SCR = 33.82, CRY = 38.56, CALM = 40.68, OUT = 45.04, FART = 47.75, WARP = 49.88, LANDT = 52.5, IMP = 53.0, DOCS = 54.52, ENDC = 57.5;
const STAMPS2 = [[DAD + .9, '🔧👍', '#ffd84a'], [LAUNCH + .05, 'VZUUUUM 🚀', '#ff8a3a'], [11.15, 'DELDİ! ☁️', '#ffffff'], [KOFT + .9, '🌶️🌶️🌶️', '#ff3b3b'], [BITE + .1, 'HAM! 😋', '#ffd84a'], [BOOM + .02, '💥🍑💥', '#ff3b3b'], [PRESS + .02, 'BİP! 🆘', '#ff3b3b'], [CRY + .5, 'BUAAAA 😭', '#7fd0ff'], [43.4, '👍😎', '#ffd84a'], [FART + .3, 'OSSSSSS 💨', '#9ccf5a'], [WARP + .1, 'IŞIK HIZI ⚡', '#9fe8ff'], [IMP + .02, 'BUM! 💥', '#ff8a3a'], [56.3, '🤦', '#ffffff']];
const rktG = (Y) => V3(GX, .3 + Y, 13);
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
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.15) contrast(1.06)';
  const A = sen, J = jonny, U = usta; const f8 = Math.floor(t * 8);
  cabL.intensity = 0; alL.intensity = 0; let glowJ = false;
  const sc = t < SPC ? 'g' : t < CABIN ? 's' : t < OUT ? 'c' : t < LANDT ? 's2' : 'h';
  // ================= YER =================
  if (sc === 'g') { gar.visible = true; lpad.visible = true; rkt.visible = true; rkt.quaternion.identity(); rkt.rotation.set(0, 0, 0);
    const e = Math.max(0, t - LAUNCH), Y = 6 * e * e * e; const rp = rktG(Y); if (t > 7.4 && t < LAUNCH + .6) { rp.x += Math.sin(t * 60) * .03 * seg(t, 7.4, LAUNCH); shk = Math.max(shk, .02 * seg(t, 7.4, LAUNCH)); } rkt.position.copy(rp);
    const k = clamp((Y - 30) / 140); const sky = new THREE.Color('#8fd0ff').lerp(new THREE.Color('#05050f'), k); lights('#8fd0ff', null, .85, .75, V3(GX + 6, 14, 18), V3(GX, 0, 10)); scene.background = sky;
    if (Y > 40) { stf.visible = true; stf.material.opacity = clamp((Y - 90) / 80); } clds.forEach(m => m.visible = true);
    // dumanlar + alev
    if (t > 7.4) { const base = V3(GX, .3 + Y, 13); smk.forEach((m, i) => { const ph = ((t - 7.4) * .5 + hash(i)) % 1; const a = hash(i * 3) * Math.PI * 2; m.visible = true; m.position.set(GX + Math.cos(a) * (1 + ph * 5), .4 + ph * 1.6, 13 + Math.sin(a) * (1 + ph * 5)); m.scale.setScalar(.4 + ph * 1.4); m.material.opacity = .55 * (1 - ph) * (t > LAUNCH + 2 ? 1 - seg(t, LAUNCH + 2, LAUNCH + 3) : 1); }); }
    if (t > LAUNCH - .3) fire.forEach((m, i) => { const ph = (t * 3 + hash(i)) % 1; m.visible = true; m.position.set(rp.x + (hash(i * 3) - .5) * ph * .9, rp.y - ph * 3.2, rp.z + (hash(i * 7) - .5) * ph * .9); m.scale.setScalar(.2 + ph * .5); m.material.opacity = .95 * (1 - ph); });
    // karakterler
    A.root.visible = J.root.visible = t < 6.1;
    if (t < 3.1) { const kk = seg(t, 0, 3.0); A.root.position.set(GX - .8, 0, lerp(23, 15.8, kk)); J.root.position.set(GX + .8, 0, lerp(23.4, 15.8, kk)); A.root.rotation.y = J.root.rotation.y = Math.PI; if (kk < 1) { A.walk(t, 9, .6); J.walk(t + .2, 9, .6); } A.face('happy'); J.face('happy'); }
    else if (t < 6.1) { const kk = seg(t, 5.4, 6.0); A.root.position.set(GX - .8 + .6 * kk, 0, lerp(15.8, 14.1, kk)); J.root.position.set(GX + .8 - .6 * kk, 0, lerp(15.8, 14.1, kk)); A.root.rotation.y = J.root.rotation.y = kk > 0 ? Math.PI : 0; A.face('happy'); J.face('happy'); if (kk > 0) { A.walk(t, 9, .6); J.walk(t, 9, .6); } else { A.armR.rotation.x = -2.8; J.armL.rotation.x = -2.8; A.armR.rotation.z = Math.sin(t * 10) * .3; J.armL.rotation.z = Math.sin(t * 10) * .3; } }
    U.root.visible = t > 3.0; if (t < CNT) { U.root.position.set(GX + 2.8, 0, 15.4); U.root.rotation.y = -.3; U.face(Math.floor(t * 6) % 2 && t < 5.5 ? 'talk' : 'happy'); U.armR.rotation.x = -2.6; U.armR.rotation.z = Math.sin(t * 8) * .3; wrn.visible = true; wrn.position.copy(handPos(U, true)); wrn.quaternion.copy(U.root.quaternion); }
    else { const kk = seg(t, CNT, CNT + 1.2); U.root.position.set(GX + lerp(2.8, 7.5, kk), 0, lerp(15.4, 20, kk)); U.root.rotation.y = kk < 1 ? .9 : -.4; if (kk < 1) U.walk(t, 12, .8); U.face(t > LAUNCH ? 'shock' : 'scared'); if (kk >= 1) { U.armL.rotation.x = U.armR.rotation.x = -2.5; U.armL.rotation.z = -.5; U.armR.rotation.z = .5; } if (t > LAUNCH) U.head.rotation.x = -.6 * seg(t, LAUNCH, LAUNCH + 1); }
    // kamera
    if (t < DAD) { cam.set(GX + 3, 2.4, 27.5); look.set(GX, 3.2, 13); fov = 55; }
    else if (t < CNT) { cam.set(GX + 4.8, 2.0, 20.5); look.set(GX + .8, 2.6, 13.8); fov = 54; }
    else if (t < CLIMB) { cam.set(GX + 8, 1.6, 27); look.set(GX, Math.max(3.5, rp.y + 3), 13); fov = 56; }
    else { cam.set(GX + 6, rp.y - 7, 22); look.set(GX, rp.y + 3, 13); fov = 60; } }
  // ================= UZAY DIŞI =================
  if (sc === 's' || sc === 's2') { scene.background = new THREE.Color('#03030a'); lights('#03030a', null, .5, 1.1, V3(SPX + 30, 40, 60), V3(SPX, 0, 0)); stf.visible = true; stf.material.opacity = 1; rkt.visible = true; rkt.quaternion.identity(); rkt.rotation.set(0, 0, Math.PI / 2);
    if (sc === 's') { E1.visible = true; rkt.position.set(SPX - (t - SPC) * 1.5, Math.sin(t) * .1, 0); cam.set(SPX - 2.5, 1.6, 11); look.set(SPX - 4, -.8, 0); fov = 56; }
    else { E2.visible = true; const e = Math.max(0, t - FART - .35); const rp = V3(SPX - 25 * e * e, 0, 0); rkt.position.copy(rp); if (e > 0) shk = Math.max(shk, .03);
      A.root.visible = true; helm.visible = true; shades.visible = true; const k = eo(seg(t, OUT + .1, 46.7)); const c0 = V3(SPX - 3.2, 1.7, 1.5), c1 = V3(SPX + 1.35, 0, 0); const cc = V3().lerpVectors(c0, c1, k).add(V3(rp.x - SPX, Math.sin(t * 2) * .05 * (1 - k), 0)); cc.y += Math.sin(k * Math.PI) * .6;
      poseQ(A, cc, Math.sin(t * 1.5) * .1 * (1 - k), -Math.PI / 2 + (1 - k) * .6, Math.sin(t * 1.2) * .1); A.face(t < FART ? 'sneaky' : t < FART + 1 ? 'shock' : 'happy'); if (k < 1) { A.armL.rotation.x = A.armR.rotation.x = -1.4; A.legL.rotation.x = .4; } else { A.armL.rotation.x = A.armR.rotation.x = -1.5; A.armL.rotation.z = -.3; A.armR.rotation.z = .3; } if (t > WARP) { A.armL.rotation.x = A.armR.rotation.x = -2.8; }
      if (t > FART) { const src = held(A, 0, .82, -.3); const bk = held(A, 0, .82, -1.3).sub(src).normalize(); const ee = t - FART; fC.forEach((m, j) => { if (j > 44) return; const ph = (ee * (ee < 1.2 ? .9 : 2.2) + hash(j)) % 1; m.visible = true; m.position.copy(src).addScaledVector(bk, ph * (ee < 1.2 ? 3 : 9)).add(V3(0, (hash(j * 3) - .5) * ph * 1.6, (hash(j * 7) - .5) * ph * 1.6)); m.scale.setScalar(.15 + ph * .6); m.material.opacity = .7 * (1 - ph); });
        if (ee < 1.3) rings.forEach((r, i) => { const q2 = ee * .9 + i * .12; if (q2 > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, 0, Math.PI / 2); r.position.copy(src).addScaledVector(bk, q2 * 1.5); r.scale.setScalar(.3 + q2 * 1.6); r.material.opacity = .8 * (1 - q2); }); if (ee < .5) shk = Math.max(shk, .06); }
      if (t > WARP) streak.forEach((m, i) => { m.visible = true; const ph = ((t * 1.3 + hash(i)) % 1); const a = hash(i * 3) * Math.PI * 2, r = 3 + hash(i * 7) * 10; m.position.set(rp.x - 40 + ph * 80, Math.cos(a) * r, Math.sin(a) * r); });
      if (t < FART) { cam.set(SPX - 1.0, 1.4, 10.5); look.set(SPX - 1.6, .2, 0); fov = 55; }
      else if (t < WARP) { cam.set(SPX + 3.6, 1.3, 6.5); look.set(SPX + .3, 0, 0); fov = 55; }
      else { cam.set(rp.x + 7.5, 2.3, 5); look.set(rp.x - 4, 0, 0); fov = 62; } } }
  // ================= KABİN =================
  if (sc === 'c') { cab.visible = true; scene.background = new THREE.Color('#000'); lights('#000000', null, .7, .5, V3(CBX + 1, 5, 3), V3(CBX, 0, 0)); cabL.intensity = 1.6; cabL.position.set(CBX, 2.6, .6);
    const alarm = t > BOOM; if (alarm) { const on = Math.floor(t * 4) % 2; alarmLamp.material.color.set(on ? '#ff2020' : '#550000'); alL.intensity = on ? 3 : .6; alL.position.set(CBX, 2.6, -.2); cabL.intensity = .7; } else alarmLamp.material.color.set('#550000');
    sosB.position.y = t > PRESS && t < PRESS + .25 ? .96 : 1.0;
    // konsol ekranı
    const cst = t < PRESS ? 'n' : t < 34.6 ? 's' : 'x';
    conS.draw(cst + (f8 % 2), (g, W, H) => { if (cst === 'n') txtS(g, W, H, '#0a2a14', [['🚀 UZAY', 40], ['YAKIT: %100', 26]], '#30ff60'); else if (cst === 's') txtS(g, W, H, f8 % 2 ? '#5a0000' : '#2a0000', [['🆘 SOS', 54], ['ARANIYOR...', 28]], '#ff5a5a'); else txtS(g, W, H, f8 % 2 ? '#200000' : '#100000', [['📵 SİNYAL YOK', 44], ['AMBULANS', 30], ['UZAYA GELEMEZ', 30]], '#ff3b3b'); });
    tabC.draw('j' + (f8 % 2), (g, W, H) => jen(g, W, H, f8, 26));
    // yüzen eşyalar
    flo.forEach((m, i) => { m.visible = true; m.position.set(CBX + Math.sin(t * .3 + i * 2) * 1.3, 1.5 + Math.sin(t * .4 + i) * .9, -.6 + Math.cos(t * .25 + i * 1.3) * .9); m.rotation.set(t * .5 + i, t * .7 + i, t * .3); });
    A.root.visible = J.root.visible = true; const FA = V3(CBX - .75, 1.35, -.3), FJ = V3(CBX + .75, 1.3, -.2); const bob = (i) => V3(Math.sin(t * .9 + i) * .05, Math.sin(t * 1.2 + i) * .08, 0);
    // A
    let aP = FA.clone().add(bob(0)), aY = Math.sin(t * .5) * .3, aX = Math.sin(t * .7) * .12, aZ = Math.sin(t * .6) * .12; A.face('happy');
    if (t < JEN) { aZ = Math.sin(t * .8) * .4; A.armL.rotation.z = -.8; A.armR.rotation.z = .8; }
    else if (t < HUNG) { aY = 0; aX = .05; A.armL.rotation.x = A.armR.rotation.x = -1.25; A.armL.rotation.z = .25; A.armR.rotation.z = -.25; A.face('happy'); }
    else if (t < NO) { aY = .5; A.face(t > KOFT + 1.4 ? 'shock' : 'relaxed'); }
    else if (t < BOOM) { aY = Math.PI / 2; A.face(t < 26.1 ? (Math.floor(t * 7) % 2 ? 'talk' : 'shock') : 'shock'); A.armR.rotation.x = -1.6; A.armL.rotation.x = -1.6; A.armL.rotation.z = .2; }
    else if (t < SOSG) { aY = .3; A.face('scared'); A.armL.rotation.x = A.armR.rotation.x = -2.6; aP.add(V3(-.2, 0, .1)); }
    else if (t < SCR) { const k = eo(seg(t, SOSG, SOSG + .9)); aP = V3().lerpVectors(FA, V3(CBX + .3, 1.35, -.95), k); aY = lerp(.3, Math.PI, k); aX = .25 * k; A.face('angry'); if (t > PRESS - .35) { A.armR.rotation.x = -1.1; A.armR.rotation.z = -.1; } }
    else if (t < CRY) { aP = V3(CBX - 1.1, 1.35, .1); aY = .5; aX = .1; A.face('shock'); }
    else if (t < CALM) { aP = V3(CBX - .9, 1.35, -.4); aY = .4; A.face('relaxed'); }
    else { aP = FA.clone().add(bob(0)); aY = .15; shades.visible = true; A.face(t < 44.6 && Math.floor(t * 7) % 2 ? 'talk' : 'relaxed'); if (t > 43.2) { A.armR.rotation.x = -1.5; A.armR.rotation.z = .3; } }
    poseQ(A, aP, aX, aY, aZ);
    if (t > JEN && t < HUNG) { tab.visible = true; tab.position.copy(held(A, 0, 1.4, .55)); tab.scale.setScalar(1.7); tab.quaternion.copy(A.root.quaternion); tab.rotateX(.25); }
    // J
    let jP = FJ.clone().add(bob(2)), jY = Math.sin(t * .45 + 1) * .3, jX = Math.sin(t * .6 + 1) * .12, jZ = Math.sin(t * .5 + 2) * .12; J.face('happy');
    if (t < JEN) { jZ = -Math.sin(t * .8) * .4; J.armL.rotation.z = -.8; J.armR.rotation.z = .8; }
    else if (t < HUNG) { jY = -.4; J.face('relaxed'); }
    else if (t < KOFT) { jY = -.25; J.face(t > 18.7 && t < 20.2 && Math.floor(t * 7) % 2 ? 'talk' : 'sneaky'); J.armL.rotation.x = -.6 + Math.sin(t * 8) * .15; J.armL.rotation.z = .5; }
    else if (t < BOOM) { jY = -.5; J.face(t < 23.3 ? 'happy' : t < BITE ? 'sneaky' : 'happy'); const k = seg(t, KOFT + .2, KOFT + 1.0); J.armR.rotation.x = lerp(0, -1.5, k); J.armR.rotation.z = .2;
      if (t > BITE - .3 && t < BITE + .3) { J.armR.rotation.x = -2.4; } if (t < BITE + .25 && t > KOFT + .3) { koF.visible = true; koF.position.copy(handPos(J, true)); koF.rotation.set(t, t * 1.3, 0); }
      if (t > BITE + .3) { J.face(Math.floor(t * 6) % 2 ? 'happy' : 'talk'); } if (t > 28.2) J.face('shock'); }
    else if (t < CRY) { const w = (t - BOOM) * 3.2; jP = t < SOSG ? V3(CBX + Math.sin(w) * 1.1, 1.5 + Math.sin(w * 1.7) * .6, -.4 + Math.cos(w * 1.3) * .7) : V3(CBX - 1.0 + Math.sin(t * 2) * .35, 1.55 + Math.sin(t * 3) * .2, .3); jX = t * 3; jY = t * 2; jZ = Math.sin(t * 5); J.face('shock'); J.armL.rotation.x = J.armR.rotation.x = .9; glowJ = true; if (t < SOSG) shk = Math.max(shk, .03);
      if (t > SCR) { jP = V3(CBX + 1.0 + Math.sin(t * 1.5) * .3, 1.5, .4); jX = Math.sin(t * 2) * .5; jY = t; } }
    else { jP = FJ.clone().add(bob(2)); jY = -.3; jX = .1; J.face('scared'); J.armL.rotation.x = J.armR.rotation.x = .9; glowJ = true; if (t > CALM) { jY = -.7; } }
    poseQ(J, jP, jX, jY, jZ);
    if (glowJ) { const src = held(J, 0, .86, -.25); const bk = held(J, 0, .86, -1.2).sub(src).normalize(); fire.forEach((m, i) => { if (i > 24) return; const ph = (t * 3 + hash(i)) % 1; m.visible = true; m.position.copy(src).addScaledVector(bk, ph * .9).add(V3((hash(i * 3) - .5) * ph * .4, (hash(i * 5) - .5) * ph * .4, (hash(i * 7) - .5) * ph * .4)); m.scale.setScalar(.05 + ph * .14); m.material.opacity = .9 * (1 - ph); }); }
    if (t > CRY && t < CALM + .5) { const hp = J.headPos(); tears.forEach((m, i) => { const ph = (t * .9 + hash(i)) % 1; const s = i % 2 ? 1 : -1; m.visible = true; m.position.set(hp.x + s * (.15 + ph * .9), hp.y - .33 + Math.sin(ph * 5 + i) * .1, hp.z + .3 + (hash(i * 3) - .3) * ph * .6); m.scale.setScalar(.04 + ph * .03); }); }
    // kamera
    if (t < JEN) { cam.set(CBX, 1.6, 1.7); look.set(CBX, 1.45, -.4); fov = 62; }
    else if (t < HUNG) { const tp = tab.position; cam.set(tp.x + .1, tp.y + .1, tp.z + 1.45); look.set(tp.x, tp.y + .22, tp.z); fov = 50; }
    else if (t < KOFT) { const h = J.headPos(); cam.set(h.x - .3, h.y - .1, h.z + 1.45); look.set(h.x, h.y - .35, h.z); fov = 48; }
    else if (t < NO) { cam.set(CBX + .1, 1.55, 1.45); look.set(CBX + .6, 1.35, -.2); fov = 50; }
    else if (t < BITE) { cam.set(CBX, 1.65, 1.7); look.set(CBX, 1.4, -.3); fov = 58; }
    else if (t < BOOM) { const h = J.headPos(); cam.set(h.x - .2, h.y - .1, h.z + 1.5); look.set(h.x, h.y - .35, h.z); fov = 50; }
    else if (t < SOSG) { cam.set(CBX, 1.7, 1.75); look.set(CBX, 1.45, -.4); fov = 64; }
    else if (t < SCR) { cam.set(CBX + 1.6, 1.65, -.5); look.set(CBX + .75, 1.05, -1.38); fov = 56; }
    else if (t < CRY) { cam.set(CBX - .05, 1.85, -.45); look.set(CBX, 1.85, -1.75); fov = 58; }
    else if (t < CALM) { const h = J.headPos(); cam.set(h.x - .1, h.y - .05, h.z + 1.4); look.set(h.x, h.y - .35, h.z); fov = 50; }
    else { const h = A.headPos(); cam.set(h.x + .15, h.y - .05, h.z + 1.4); look.set(h.x, h.y - .35, h.z); fov = 48; } }
  // ================= HASTANE =================
  if (sc === 'h') { hos.visible = true; lights('#8fd0ff', null, .85, .75, V3(HSX + 8, 14, 16), V3(HSX, 0, 6)); amb.visible = true; amb.position.set(HSX + 7.5, 0, 6.6); amb.rotation.set(0, -Math.PI / 2, 0);
    const d = V3(-.7, -1, -.35).normalize(); const I = V3(HSX + 1.0, 0, 11.5); rkt.visible = true; rkt.quaternion.setFromUnitVectors(V3(0, 1, 0), d); const fin = I.clone().addScaledVector(d, -6.6); const rp = t < IMP ? fin.clone().addScaledVector(d, -70 * (IMP - t)) : fin; rkt.position.copy(rp);
    if (t < IMP) { const bk = d.clone().negate(); fC.forEach((m, j) => { if (j > 30) return; const ph = (t * 3 + hash(j)) % 1; m.visible = true; m.position.copy(rp).addScaledVector(bk, ph * 5).add(V3((hash(j * 3) - .5) * ph, (hash(j * 5) - .5) * ph, (hash(j * 7) - .5) * ph)); m.scale.setScalar(.3 + ph * .8); m.material.opacity = .7 * (1 - ph); }); }
    else { const e = t - IMP; if (e < .6) shk = Math.max(shk, .1 * (1 - e / .6)); smk.forEach((m, i) => { const ph = clamp(e / 2.2 + hash(i) * .2); const a = hash(i * 3) * Math.PI * 2; m.visible = ph < 1; m.position.set(I.x + Math.cos(a) * (.5 + ph * 4), .3 + ph * 1.5 * hash(i * 5), I.z + Math.sin(a) * (.5 + ph * 4)); m.scale.setScalar(.4 + ph * 1.3); m.material.color.set('#c8b090'); m.material.opacity = .6 * (1 - ph); }); }
    const docs = [m1, doc, m2]; docs.forEach((c, i) => { c.root.visible = true; c.root.position.set(HSX - 1.4 + i * 1.4, 0, 6.6); c.root.rotation.y = (i - 1) * -.15; c.face(t < IMP ? 'relaxed' : t < IMP + 1 ? 'shock' : 'angry'); if (t > IMP + .1 && t < IMP + 1) { c.armL.rotation.x = c.armR.rotation.x = -2.6; } });
    if (t > IMP + 1) { m1.armL.rotation.x = m1.armR.rotation.x = -1.2; m1.armL.rotation.z = .9; m1.armR.rotation.z = -.9; m2.armL.rotation.x = m2.armR.rotation.x = -1.2; m2.armL.rotation.z = .9; m2.armR.rotation.z = -.9; }
    if (t > 55.9) { doc.face(t < 56.8 && Math.floor(t * 7) % 2 ? 'talk' : 'angry'); doc.armR.rotation.x = -2.5; doc.armR.rotation.z = .35; doc.head.rotation.x = .15; }
    if (t > IMP + .5) { A.root.visible = J.root.visible = true; const k = seg(t, IMP + .5, IMP + 1.2); const jmp = Math.sin(k * Math.PI) * 1.2; A.root.position.set(HSX - 2.4, jmp, lerp(13.5, 11.2, k)); J.root.position.set(HSX - .5, jmp, lerp(13.8, 11.6, k)); A.root.rotation.y = J.root.rotation.y = Math.PI; shades.visible = true; A.face('happy'); J.face('scared'); J.armL.rotation.x = J.armR.rotation.x = .9; J.root.position.y += Math.abs(Math.sin(t * 8)) * .2 * (k >= 1 ? 1 : 0); glowJ = true; if (t > 56.4) { A.armR.rotation.x = -2.8; A.armR.rotation.z = Math.sin(t * 10) * .3; } }
    if (t < DOCS) { cam.set(HSX + 3, 3.0, 25); look.set(HSX + 1, 3, 9); fov = 58; } else if (t < 56.9) { cam.set(HSX + .15, 1.85, 9.6); look.set(HSX, 1.55, 6.6); fov = 50; } else { cam.set(HSX - 3.5, 3.0, 20); look.set(HSX - .8, 1.5, 9); fov = 56; } }
  if (glowJ && J.root.visible) { bGlow.visible = true; const p = .6 + .4 * Math.abs(Math.sin(t * 7)); bGlow.material.color.setRGB(1, .12 * p, .1 * p); bGlow.scale.set(.4 * (.9 + .2 * p), .2 * (.9 + .2 * p), .04); }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > ENDC) filt += ` brightness(${1 - .6 * seg(t, ENDC, ENDC + .4)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > ENDC ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /"/.test(cap) ? '#ff6b6b' : /JENNY/.test(cap) ? '#ff8ac8' : /BASUR|POPO/.test(cap) ? '#ff5a3a' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>UZAYDA 🚀🌍'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#9fe8ff'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'UZAYDA BİLE OSURAN<br>ARKADAŞINA GÖNDER 🚀💨'); setHTML(el.small, 'jonny bro: popo alarmı · sinyal: yok · yakıt: abdullah'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#9fe8ff'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > LAUNCH && t < LAUNCH + .2) { fl = Math.max(fl, .5); fcol = '#ffb070'; }
  if (t > BOOM && t < BOOM + .25) { fl = Math.max(fl, .55); fcol = '#ff2a2a'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > LANDT - .15 && t < LANDT + .2) { fl = Math.max(fl, 1 - Math.abs(t - LANDT) / .2); fcol = '#ffffff'; }
  if (t > IMP && t < IMP + .2) { fl = Math.max(fl, .5); fcol = '#ffd080'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
