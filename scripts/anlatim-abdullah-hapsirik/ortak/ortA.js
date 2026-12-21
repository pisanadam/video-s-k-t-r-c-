CAPS_PLACEHOLDER
const SB = [];
// ===== ORTAK DEKOR =====
const gG = (x = 0, y = 0, z = 0, par = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); par.add(par === scene ? hid(g) : g); return g; };
const oC = c => new THREE.MeshLambertMaterial({ color: c }), oM = (c, op) => new THREE.MeshBasicMaterial(op ? { color: c, transparent: true, opacity: op, depthWrite: false } : { color: c });
const mt = c => typeof c === 'string' ? oC(c) : c;
const bx = (p, c, sx, sy, sz, x, y, z) => block(p, mt(c), sx, sy, sz, x, y, z);
const sp = (p, c, r, x, y, z) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mt(c)); m.position.set(x, y, z); p.add(m); return m; };
const cy = (p, c, a, b, h, x, y, z, n = 20) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(a, b, h, n), mt(c)); m.position.set(x, y, z); p.add(m); return m; };
const txM = (txt, w, h, bg, fg, px) => lbl(txt, w, h, bg, fg, `900 ${px}px "DejaVu Sans",sans-serif`);
// yüz: iki göz + ağız (+z yönüne bakar)
const yuz = (p, x, y, z, s = 1) => { const g = gG(x, y, z, p); g.scale.setScalar(s); const e = [-.16, .16].map(dx => { const k = gG(dx, .08, 0, g); bx(k, oM('#ffffff'), .16, .2, .03, 0, 0, 0); bx(k, oM('#111111'), .08, .11, .04, 0, -.02, .01); return k; }); const m = bx(g, oM('#5a1010'), .2, .06, .03, 0, -.14, 0); return { g, e, m }; };
const konus = (y, t, on, sh = 2.6) => { y.m.scale.y = .06 * (on && Math.floor(t * 8) % 2 ? sh : 1); };
const kol = (p, c, x, y, z, s = 1) => { const g = gG(x, y, z, p); bx(g, c, .09 * s, .4 * s, .09 * s, 0, -.18 * s, 0); return g; };
// mahalle
const st = (x, y, z) => LQ(22, x, y, z);
const mah = gG(); mah.position.copy(st(0, 0, 0)); const agac = [];
{ bx(mah, '#5cbf3a', 260, .1, 260, 0, -.05, 0); bx(mah, '#555a60', 260, .02, 3.6, 0, .01, 4.6); for (let i = 0; i < 40; i++) bx(mah, '#eeeeee', 1.2, .03, .12, -60 + i * 3, .02, 4.6); bx(mah, '#b8b8b8', 260, .08, .9, 0, .03, 2.3);
  const ev = (x, z, w, r, f) => { const g = gG(x, 0, z, mah); g.rotation.y = f; bx(g, w, 4.4, 3.2, 3.4, 0, 1.6, 0); const rf = bx(g, r, 2.95, 2.95, 3.8, 0, 3.2, 0); rf.rotation.z = Math.PI / 4; bx(g, '#6a3a1a', 1.0, 1.8, .06, 0, .9, 1.73); bx(g, oM('#ffd84a'), .1, .1, .05, .32, .9, 1.78); [-1.45, 1.45].forEach(dx => { bx(g, '#ffffff', .95, .95, .04, dx, 1.9, 1.71); bx(g, oM('#8fd8ff'), .78, .78, .06, dx, 1.9, 1.72); }); };
  const EC = [['#e8a060', '#a03a2a'], ['#8ab0e0', '#5a3a2a'], ['#f0d080', '#2a6a3a'], ['#d08ab0', '#5a2a6a'], ['#9ad0a0', '#a05a2a']];
  for (let i = -5; i < 6; i++) { const c = EC[(i + 10) % 5], d = EC[(i + 12) % 5]; ev(i * 6.2, 10, c[0], c[1], Math.PI); ev(i * 6.2 + 2, -17, d[0], d[1], 0); }
  const ag = (x, z, s) => { const g = gG(x, 0, z, mah); g.scale.setScalar(s); bx(g, '#6b4a2a', .45, 3.0, .45, 0, 1.5, 0); bx(g, '#3aa040', 2.4, 1.8, 2.4, 0, 3.6, 0); bx(g, '#2f8a35', 1.5, 1.2, 1.5, .3, 4.9, .1); agac.push(g); };
  [[-9, -6, 1], [9, -7, 1.2], [-15, -5, 1.1], [16, -4, 1], [-3, -12, .9], [4, -12, 1.1], [-22, -8, 1.2], [23, -9, 1]].forEach(a => ag(...a));
  for (let i = -3; i < 4; i++) { const g = gG(i * 9 + 3, 0, 2.1, mah); bx(g, '#3a3f45', .12, 3.4, .12, 0, 1.7, 0); bx(g, '#3a3f45', .12, .12, .9, 0, 3.4, .4); bx(g, oM('#fff2b0'), .3, .12, .4, 0, 3.32, .75); }
  for (let i = 0; i < 16; i++) { const g = gG(-60 + i * 8, 15 + hash(i) * 8, 25 + hash(i * 3) * 25 * (i % 2 ? 1 : -1.6), mah); const W = oM('#ffffff'); bx(g, W, 5, 1, 2.4, 0, 0, 0); bx(g, W, 2.6, 1.2, 2, .4, .9, 0); } }
// 100 Abdullah için küçük yardımcı: dönüş ağırlıklı duruş
const nk = [...Array(20)].map((_, i) => stud[i % stud.length]);
