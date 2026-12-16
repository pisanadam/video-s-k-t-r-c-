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
  hom.visible = true; lights('#3a2a20', null, .9, .7, LQ(9, -2, 4.5, -2), LQ(9, 0, 0, 2)); calP.material = calM[0];
  // takvim
  const ck = seg(t, CALF, CALF + .5); calP.position.set(2.4, lerp(2.4, .05, ck * ck), lerp(4.93, 4.6, ck)); calP.rotation.set(-Math.PI / 2 * ck, Math.PI, .6 * ck); if (t > CALF + .45 && t < CALF + .7) shk = Math.max(shk, .05);
  // Abdullah
  place(A, 9, 0, 0, .55, 0); A.sit(); A.face('happy'); let ay = 0;
  if (t < 2.6) { A.armR.rotation.set(-1.3 + Math.sin(t * 14) * .4, 0, 0); A.armL.rotation.set(-1.0, 0, 0); A.face(Math.floor(t * 7) % 2 ? 'talk' : 'happy'); }
  else if (t < FART) { A.face('sneaky'); A.body.rotation.z = Math.sin(t * 20) * .03 * seg(t, 2.8, FART); }
  else if (t < GAS) { A.face(t < FART + .6 ? 'shock' : 'sneaky'); if (t < FART + .8) ay = Math.abs(Math.sin(t * 30)) * .06; }
  else if (t < POP) { A.face(t < SWELL ? 'scared' : 'shock'); ay = .9 * Math.pow(seg(t, SWELL, POP), 1.5); A.armL.rotation.set(0, 0, -1.0 - .6 * seg(t, SWELL, POP)); A.armR.rotation.set(0, 0, 1.0 + .6 * seg(t, SWELL, POP)); A.root.position.x += Math.sin(t * 30) * .02 * seg(t, SWELL, POP); }
  else { const e = t - POP; ay = Math.max(0, .9 + 3 * e - 9 * e * e); A.face(t < ASH ? (t < POP + 1.2 ? 'shock' : 'sneaky') : 'happy'); if (t < POP + 1) A.root.rotation.z = Math.sin(e * 20) * .2 * (1 - e); }
  A.root.position.y += ay;
  if (t >= ASH) { shades.visible = true; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); }
  const bt = butt(A); fartFX(FART, bt, 2.4, 1);
  // basur balonu
  if (t > GAS + .3 && t < POP) { blon.visible = true; const k = seg(t, GAS + .3, POP); blon.position.copy(bt).add(V3(0, -.12 - .3 * k, -.25 - .25 * k)); blon.scale.setScalar(.05 + .55 * k * k + Math.sin(t * 30) * .015 * k); }
  if (t > POP && t < POP + 2.6) { const e = t - POP; cnf.forEach((m, i) => { m.visible = true; const a = hash(i) * 6.28, sp = 2 + hash(i * 3) * 3; m.position.set(bt.x + Math.cos(a) * sp * e, Math.max(.03, bt.y + (hash(i * 5) - .2) * sp * e - 3 * e * e), bt.z + Math.sin(a) * sp * e); m.rotation.set(e * 9 + i, e * 7, 0); }); }
  if (t > POP && t < POP + .6) shk = Math.max(shk, .22 * (1 - (t - POP) / .6));
  // çiçekler
  const fk = sm(seg(t, FART + 1.0, FART + 1.8)); flw.forEach(([s, hd], k) => { s.rotation.z = (k - 1) * .3 + (k === 1 ? 1.3 : (k - 1) * 1.1) * fk; tint(hd, BRN, fk); });
  // kedi
  cat2.visible = true; cat2.position.copy(LQ(9, -1.7, 0, 2.9)); cat2.rotation.set(0, .8, 0); const cf = sm(seg(t, CATF, CATF + .4)); cat2.rotation.z = Math.PI / 2 * cf; cat2.position.y += .12 * cf;
  if (t > CATF + .4) starRing(t, cat2.position.clone().add(V3(0, .45, 0)), cat2.position.y + .55, .22);
  if (t > POP && t < CATF) cat2.position.y += Math.abs(Math.sin(t * 9)) * .1;
  // anne
  if (t > MOMR) { const u = putS(mom, LQ(9, 0, 0, 0), 0); const k = walkTo({ root: mom, walk: () => { u.lL.rotation.x = Math.sin(t * 14) * .8; u.lR.rotation.x = -Math.sin(t * 14) * .8; } }, LQ(9, -4.8, 0, -1.0), LQ(9, -1.3, 0, 1.3), MOMR, MOMR + 1.4, Math.PI * .65);
    if (k < 1) { u.aL.rotation.set(-2.6, 0, -.3); u.aR.rotation.set(-2.6, 0, .3); } else { if (t < SAY) noseS(u, 1); u.aR.rotation.set(-1.6 - (Math.floor(t * 6) % 2) * .3, 0, 0); if (t > SAY && t < 25.4 && Math.floor(t * 7) % 2) u.mo.scale.set(u.ms.x, u.ms.y * 4, u.ms.z); } }
  const hA = H2(A);
  if (t < 2.6) { cam.copy(LQ(9, .3, 1.5, 3.1)); look.copy(LQ(9, 0, 1.15, .55)); fov = 50; }
  else if (t < 5.2) { cam.copy(LQ(9, 2.3, 1.0, .6)); look.copy(LQ(9, 0, .7, .45)); fov = 58; }
  else if (t < 7.6) { cam.copy(LQ(9, 2.8, 2.4, 4.2)); look.copy(LQ(9, 0, .9, 1.2)); fov = 58; }
  else if (t < 10.0) { cam.copy(hA).add(V3(.2, 0, 1.4)); look.copy(hA).add(V3(0, -.2, 0)); fov = 50; }
  else if (t < POP) { cam.copy(LQ(9, 1.9, 1.1, -1.3)); look.copy(bt).add(V3(0, -.1, -.3)); fov = 55; }
  else if (t < 15.4) { cam.copy(LQ(9, 3.0, 2.2, 3.7)); look.copy(LQ(9, 0, 1.1, .6)); fov = 60; }
  else if (t < 17.4) { cam.copy(LQ(9, .1, 1.5, 2.0)); look.copy(LQ(9, 2.4, .9, 4.7)); fov = 62; }
  else if (t < 19.6) { cam.copy(LQ(9, -.4, .8, 3.7)); look.copy(LQ(9, -1.7, .3, 2.9)); fov = 52; }
  else if (t < 21.8) { cam.copy(LQ(9, 1.4, 1.8, 3.4)); look.copy(mom.position.clone().add(V3(0, 1.1, 0))); fov = 58; }
  else if (t < ASH) { const hm = mom.position.clone().add(V3(0, 1.35, 0)); cam.copy(hm).add(V3(Math.sin(mom.rotation.y), 0, Math.cos(mom.rotation.y)).multiplyScalar(1.4)); look.copy(hm).add(V3(0, -.1, 0)); fov = 52; }
  else { cam.copy(hA).add(V3(.25, -.05, 1.45)); look.copy(hA).add(V3(0, -.15, 0)); fov = 50; }
  if (t > FART + .6 && t < FART + 3.2) filt += ` sepia(${.3 * seg(t, FART + .6, FART + 1.2) * (1 - seg(t, FART + 2.6, FART + 3.2))}) hue-rotate(${25 * seg(t, FART + .6, FART + 1.2) * (1 - seg(t, FART + 2.6, FART + 3.2))}deg)`;
