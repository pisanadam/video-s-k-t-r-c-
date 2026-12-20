  const sm = x => x * x * (3 - 2 * x);
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const H2 = c => c.headPos();
  const pk = (i, p, col, s, op) => { const m = prt[i]; m.visible = true; m.position.copy(p); m.scale.setScalar(s); m.material.color.set(col); m.material.opacity = op; };
  const place = (c, i, x, y, z, yw) => { c.root.visible = true; c.root.rotation.order = 'YXZ'; c.root.position.copy(LQ(i, x, y, z)); c.root.rotation.y = yw; };
  const fw = c => V3(Math.sin(c.root.rotation.y), 0, Math.cos(c.root.rotation.y));
  const putS = (g, p, yw) => { g.visible = true; g.position.copy(p); g.rotation.set(0, yw, 0); const u = g.userData; u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0); u.lL.rotation.set(0, 0, 0); u.lR.rotation.set(0, 0, 0); u.hd.rotation.set(0, 0, 0); u.mo.scale.copy(u.ms); return u; };
  const seatS = u => { u.lL.rotation.set(-Math.PI / 2, 0, 0); u.lR.rotation.set(-Math.PI / 2, 0, 0); };
  const noseS = (u, k = 0) => { u.aL.rotation.set(-2.3, 0, .55); u.mo.scale.set(u.ms.x * .6, u.ms.y * .6, u.ms.z); u.hd.rotation.z = Math.sin(t * 9 + k) * .12; };
  const runS = (u, k = 0) => { u.lL.rotation.x = Math.sin(t * 14 + k) * .8; u.lR.rotation.x = -Math.sin(t * 14 + k) * .8; u.aL.rotation.set(-2.8, 0, -.3); u.aR.rotation.set(-2.8, 0, .3); u.mo.scale.set(u.ms.x, u.ms.y * 4, u.ms.z); };
  const nose = c => { c.armL.rotation.x = -2.4; c.armL.rotation.z = -.45; };
  const butt = c => { c.root.updateMatrixWorld(true); return held(c, 0, .55, -.25); };
  const fartFX = (F0, src, spread, op = 1) => { const ee = t - F0; if (ee < 0) return;
    if (ee < .9) rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set(i % 2 ? '#9ccf5a' : '#8a7a2a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.3 + qq * 2.2); r.material.opacity = .85 * (1 - qq); });
    const gf = seg(t, F0, F0 + 2.4); fC.forEach((m, j) => { if (j > 44) return; m.visible = true; m.position.copy(src).add(V3((hash(j) - .5) * spread * 2 * gf + Math.sin(t * .7 + j) * .12, -.4 + hash(j * 3) * 2.6 * gf, (hash(j * 5) - .5) * spread * 2 * gf + Math.cos(t * .6 + j) * .12)); m.scale.setScalar(.22 + .3 * hash(j * 7) + .3 * gf); m.material.opacity = .2 * Math.min(1, gf * 3) * op * (1 - .8 * seg(t, F0 + 3.5, F0 + 5)); }); };
  const walkTo = (c, p0, p1, a, b, yEnd) => { const k = sm(seg(t, a, b)); c.root.position.copy(p0.clone().lerp(p1, k)); if (k > 0 && k < 1) { c.root.rotation.y = Math.atan2(p1.x - p0.x, p1.z - p0.z); c.walk(t, 12, .9); } else if (k >= 1) c.root.rotation.y = yEnd; return k; };
  netA.visible = netB.visible = false;
  hom.visible = true; lights('#c8d8ff', null, .85, .6, LQ(9, -2, 4.5, -2), LQ(9, 0, 0, 2)); calP.material = calM[0];
  tblG.visible = false; flw.forEach(([sg]) => sg.visible = false);
  gmDraw(t); rgbK.material.color.setHSL((t * .3) % 1, 1, .55); rgbT.material.color.setHSL((t * .3 + .5) % 1, 1, .55);
  // Abdullah
  A.root.visible = true; A.root.rotation.order = 'YXZ'; A.root.position.copy(LQ(9, 2.6, 0, 3.0)); A.root.rotation.y = 0; A.sit(); A.face('happy'); A.root.position.y += .12;
  A.armL.rotation.set(-1.25, 0, .15); A.armR.rotation.set(-1.25, 0, -.15); A.armR.rotation.x += .05 * Math.sin(t * 25); A.armL.rotation.x += .05 * Math.sin(t * 22 + 1);
  if (t > RRAIN && t < RBTN) { A.face('happy'); A.body.rotation.z = Math.sin(t * 5) * .06; }
  if (t > RBTN && t < RPRS) { A.face('sneaky'); A.body.rotation.x = .2; }
  if (t > RPRS - .1 && t < FART) { A.face('shock'); A.armR.rotation.set(-1.25 - .3 * Math.sin(seg(t, RPRS, RPRS + .3) * Math.PI), 0, -.15); A.body.scale.set(1.06 + .03 * Math.sin(t * 40), 1, 1.1); }
  else A.body.scale.set(1, 1, 1);
  if (t > FART && t < RBOOM) { A.face('shock'); A.root.position.y += .3 * Math.sin(seg(t, FART, FART + 1.2) * Math.PI) + (t < FART + 1 ? .03 * Math.sin(t * 50) : 0); }
  if (t > RBOOM && t < RTRL) { A.face('scared'); A.armL.rotation.set(-2.6, 0, .3); A.armR.rotation.set(-2.6, 0, -.3); }
  if (t > RTRL && t < RSIB) { A.face('happy'); const s = Math.sin(t * Math.PI * 3); A.root.position.y += Math.abs(s) * .2; A.armL.rotation.set(-2.8 + s * .3, 0, .4); A.armR.rotation.set(-2.8 - s * .3, 0, -.4); }
  if (t > RSIB) { A.root.rotation.y = -2.2 * sm(seg(t, RSIB + .6, RSIB + 1.4)); A.face('sneaky'); A.armL.rotation.set(-.3, 0, .1); A.armR.rotation.set(-.3, 0, -.1); }
  if (!(t > RBTN && t < RPRS)) A.body.rotation.x = 0;
  if (t > ASH) { A.face('happy'); shades.visible = true; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); A.head.rotation.x = .2 * Math.max(0, Math.sin(t * Math.PI * 2)); }
  const bt = butt(A), hA = H2(A), fA = fw(A); fartFX(FART, bt, 2.2, .9);
  // monitörden para fışkırması
  if (t > RTRL + 1.2 && t < RSIB + 1) { const src = LQ(9, 2.6, 1.3, 3.98); for (let j = 0; j < 46; j++) { const ph = ((t - RTRL - 1.2) * .9 + hash(j)) % 1; const a = hash(j * 3) * 6.28; const p = src.clone().add(V3(Math.cos(a) * ph * 2.2, Math.sin(ph * Math.PI) * 1.2 - ph * 1.2, -ph * 2.6 * (.5 + hash(j * 5)))); pk(j, p, '#ffcf2a', .06, 1); } }
  // kardeş
  const sib = stud[0]; let hS = null;
  if (t > RSIB) { const u = putS(sib, LQ(9, 0, 0, 0), 0); walkTo({ root: sib, walk: () => { u.lL.rotation.x = Math.sin(t * 14) * .8; u.lR.rotation.x = -Math.sin(t * 14) * .8; } }, LQ(9, -4.8, 0, -1.0), LQ(9, 1.0, 0, 1.8), RSIB, RSIB + 1.5, .93);
    if (t > RSIB + 1.5 && t < SAY) { u.mo.scale.set(u.ms.x * 1.5, u.ms.y * 4, u.ms.z); u.aL.rotation.set(-2.6, 0, .4); u.aR.rotation.set(-2.6, 0, -.4); }
    if (t > SAY && t < 33.5) { u.mo.scale.set(u.ms.x, u.ms.y * (Math.floor(t * 7) % 2 ? 4 : 1), u.ms.z); u.aR.rotation.set(-1.6 - (Math.floor(t * 6) % 2) * .3, 0, 0); }
    hS = sib.position.clone().add(V3(0, 1.2, 0)); }
  // kamera
  const full = () => { cam.copy(LQ(9, 2.6, 1.3, 3.5)); look.copy(LQ(9, 2.6, 1.3, 4.02)); fov = 70; };
  if (t < 2.0) { cam.copy(LQ(9, .6, 2.0, 1.2)); look.copy(LQ(9, 2.6, 1.0, 3.4)); fov = 56; }
  else if (t < 5.8) full();
  else if (t < 7.6) { cam.copy(hA).add(fA.clone().multiplyScalar(.75)).add(V3(-.3, -.3, 0)); look.copy(hA).add(V3(0, -.3, 0)); fov = 64; }
  else if (t < 12.0) full();
  else if (t < 13.3) { cam.copy(hA).add(fA.clone().multiplyScalar(.75)).add(V3(-.3, -.3, 0)); look.copy(hA).add(V3(0, -.3, 0)); fov = 64; }
  else if (t < 17.2) full();
  else if (t < 20.6) { cam.copy(LQ(9, .4, 2.0, 1.6)); look.copy(LQ(9, 2.5, 1.0, 3.2)); fov = 58; }
  else if (t < RTRL + 1.2) full();
  else if (t < RSIB - .1) { cam.copy(LQ(9, .6, 1.6, 1.4)); look.copy(LQ(9, 2.4, 1.2, 3.4)); fov = 62; }
  else if (t < SAY - .1) { cam.copy(LQ(9, -1.0, 2.2, 3.8)); look.copy(LQ(9, 1.4, .9, 2.0)); fov = 60; }
  else if (t < ASH) { const yw = sib.rotation.y; cam.copy(hS).add(V3(Math.sin(yw), 0, Math.cos(yw)).multiplyScalar(1.4)); look.copy(hS).add(V3(0, -.05, 0)); fov = 52; }
  else { cam.copy(hA).add(fA.clone().multiplyScalar(1.5)).add(V3(0, -.25, 0)); look.copy(hA).add(V3(0, -.35, 0)); fov = 50; }
  if (t > FART && t < FART + .6) shk = Math.max(shk, .12); if (t > RBOOM && t < RBOOM + .4) shk = Math.max(shk, .08);
  if (t > RTRL - .5 && t < 26.0) fC.forEach(m => m.visible = false);
