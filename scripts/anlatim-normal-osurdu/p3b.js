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
  kan.visible = true; lights('#bfe0d0', null, 1.0, .7, LQ(12, -3, 5, 3), LQ(12, 0, 0, -1));
  const sv = (a, b) => sm(seg(t, a, b));
  // Abdullah
  place(A, 12, 0, 0, .45, Math.PI); A.sit(); A.face('happy');
  if (t < 2.3) { const k = Math.max(0, Math.sin(t * 5)); A.armR.rotation.set(-.6 - 1.2 * k, 0, .3 * k); A.face(Math.floor(t * 7) % 2 ? 'talk' : 'happy'); }
  else if (t < FART) A.face('sneaky');
  else if (t < NORM) { A.face(t < FART + .6 ? 'shock' : 'relaxed'); if (t < FART + .4) A.root.position.y += Math.abs(Math.sin(t * 30)) * .03; A.head.rotation.y = Math.sin(t * 2) * .5 * seg(t, BRACE, BRACE + .5); }
  else if (t < SHOK) { A.face(Math.floor(t) % 2 ? 'relaxed' : 'happy'); A.armL.rotation.set(-.4, 0, -.2); A.armR.rotation.set(-.4, 0, .2); A.head.rotation.y = Math.sin(t * 1.5) * .3; }
  else if (t < MED) A.face(t < CLAP ? 'shock' : 'happy');
  else if (t < ASH) { A.face('happy'); A.armR.rotation.set(-2.6 + Math.sin(t * 8) * .2, 0, .3); }
  else { A.face('happy'); shades.visible = true; A.armL.rotation.x = -2.6 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); A.armR.rotation.set(-2.6, 0, .3); }
  if (t > MED + .3) medal.visible = true;
  const bt = butt(A), hA = H2(A);
  // tost
  const tq = tst[0]; tq.visible = true; tq.rotation.set(0, 0, 0); tq.position.copy(LQ(12, 0, .86, -.4));
  if (t < 2.3) { const k = Math.max(0, Math.sin(t * 5)); tq.position.lerp(hA.clone().add(V3(.1, -.45, -.25)), k); tq.rotation.x = -1.2 * k; }
  // normal osuruk: küçük duman
  if (t > FART && t < FART + 1.6) { const e = t - FART; const r = rings[0]; if (e < .6) { r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(bt); r.scale.setScalar(.15 + e * .6); r.material.opacity = .7 * (1 - e / .6); }
    for (let j = 0; j < 5; j++) { const m = fC[j]; m.visible = true; m.position.copy(bt).add(V3((hash(j) - .5) * .3 * e, .2 * e + hash(j * 3) * .1, .15 + .2 * e)); m.scale.setScalar(.05 + .07 * e); m.material.opacity = .3 * (1 - e / 1.6); } }
  // arkadaşlar
  const FR = [[stud[0], LQ(12, .8, 0, .45), Math.PI, 1], [stud[1], LQ(12, -.55, 0, -1.6), 0, 0], [stud[2], LQ(12, .55, 0, -1.6), 0, 0]];
  FR.forEach(([g, p, yw, seated], i) => { const u = putS(g, p, yw); if (seated) { g.position.y -= .3; seatS(u); }
    const duck = sv(BRACE + i * .12, BRACE + .45 + i * .12) * (1 - sv(CHK1 - .9 + i * .4, CHK1 + .2 + i * .4)); const dir = seated ? 1 : -1;
    g.position.y -= .75 * duck; g.position.z += dir * -.35 * duck * (seated ? -1 : 1); g.rotation.x = .4 * duck * (seated ? 0 : 1);
    if (duck > .05) { u.aL.rotation.set(-2.9, 0, -.5); u.aR.rotation.set(-2.9, 0, .5); u.mo.scale.set(u.ms.x, u.ms.y * 3, u.ms.z); }
    else if (t < FART) { u.aR.rotation.set(-.5, 0, 0); }
    else if (t > FART && t < BRACE) { noseS(u, i); }
    if (t > SHOK && t < CLAP) { u.mo.scale.set(u.ms.x, u.ms.y * 4, u.ms.z); u.aL.rotation.set(-.3, 0, -1.2); u.aR.rotation.set(-.3, 0, 1.2); u.hd.rotation.z = Math.sin(t * 20 + i) * .05; }
    if (t > CLAP && t < MED) { const c = Math.abs(Math.sin(t * 14 + i)); u.aL.rotation.set(-1.4, 0, .2 + .5 * c); u.aR.rotation.set(-1.4, 0, -.2 - .5 * c); u.mo.scale.set(u.ms.x, u.ms.y * 3, u.ms.z); }
    if (i === 0 && t > MED - .6 && t < MED + .8) { u.aL.rotation.set(-1.6, 0, -.6); u.aR.rotation.set(-1.6, 0, .2); g.rotation.y = yw + .9; }
    if (t > MED + .8) { u.aL.rotation.set(-2.8 + Math.sin(t * 9 + i) * .2, 0, -.3); u.aR.rotation.set(-2.8 + Math.cos(t * 9 + i) * .2, 0, .3); g.position.y += Math.abs(Math.sin(t * 8 + i * 2)) * .15 * (seated ? 0 : 1); } });
  // kantinci
  const U2 = usta; place(U2, 12, 0, 0, -3.75, 0); U2.face('happy');
  if (t < FART) { U2.armR.rotation.set(-1.0 + Math.sin(t * 6) * .2, 0, 0); }
  else if (t < CHK1) { U2.face(t < BRACE ? 'shock' : 'scared'); const d = sv(BRACE, BRACE + .4) * (1 - sv(CHK1 - 1.4, CHK1 - .2)); U2.root.position.y -= 1.15 * d; U2.armL.rotation.set(-2.9, 0, -.4); U2.armR.rotation.set(-2.9, 0, .4); }
  else if (t < SHOK) { U2.face('scared'); U2.armR.rotation.set(-1.2, 0, 0); }
  else if (t < CLAP) { U2.face('shock'); U2.armL.rotation.set(-.3, 0, -1.2); U2.armR.rotation.set(-.3, 0, 1.2); }
  else if (t < SAY) { U2.face('happy'); const c = Math.abs(Math.sin(t * 14)); U2.armL.rotation.set(-1.4, 0, .25 + .5 * c); U2.armR.rotation.set(-1.4, 0, -.25 - .5 * c); }
  else { talk(U2, SAY, 25.9, 'happy'); U2.armR.rotation.set(-1.6 - (Math.floor(t * 6) % 2) * .3, 0, 0); }
  // konfeti
  if (t > CLAP && t < CLAP + 3) { const e = t - CLAP, src = LQ(12, 0, 2.6, -1.0); cnf.forEach((m, i) => { m.visible = true; const a = hash(i) * 6.28, sp = .6 + hash(i * 3) * 1.6; m.position.set(src.x + Math.cos(a) * sp * e, Math.max(.03, src.y + 1.2 * e - 1.4 * e * e * (.6 + hash(i * 5))), src.z + Math.sin(a) * sp * e); m.rotation.set(e * 9 + i, e * 7, 0); }); }
  if (t > SHOK && t < SHOK + .4) shk = Math.max(shk, .12);
  // kamera
  U2.root.updateMatrixWorld(true); const hU = H2(U2);
  if (t < 2.3) { cam.copy(LQ(12, 2.6, 2.2, 3.2)); look.copy(LQ(12, 0, .9, -.6)); fov = 55; }
  else if (t < 4.0) { cam.copy(hA).add(V3(.3, -.3, -1.4)); look.copy(hA).add(V3(0, -.4, 0)); fov = 52; }
  else if (t < 6.3) { cam.copy(LQ(12, -2.6, 1.9, 2.4)); look.copy(LQ(12, 0, .6, -1.2)); fov = 58; }
  else if (t < 8.4) { cam.copy(hA).add(V3(-.3, -.3, -1.4)); look.copy(hA).add(V3(0, -.4, 0)); fov = 52; }
  else if (t < 10.4) { cam.copy(LQ(12, 2.3, 1.4, -1.9)); look.copy(LQ(12, 0, .7, -.6)); fov = 58; }
  else if (t < 12.0) { cam.copy(LQ(12, -2.1, 1.5, -1.7)); look.copy(LQ(12, 0, .8, -.4)); fov = 58; }
  else if (t < 13.9) { cam.copy(LQ(12, .1, 3.6, 1.9)); look.copy(LQ(12, 0, .2, -1.2)); fov = 58; }
  else if (t < 15.8) { cam.copy(LQ(12, 3.1, 1.6, -.6)); look.copy(LQ(12, 0, 1.1, -1.4)); fov = 58; }
  else if (t < 17.8) { cam.copy(LQ(12, 1.4, 2.0, 2.8)); look.copy(LQ(12, 0, 1.3, -2.2)); fov = 60; }
  else if (t < 20.4) { cam.copy(hA).add(V3(.1, -.35, -1.5)); look.copy(hA).add(V3(0, -.55, 0)); fov = 55; }
  else if (t < ASH) { cam.copy(hU).add(V3(.15, -.2, 1.5)); look.copy(hU).add(V3(0, -.35, 0)); fov = 52; }
  else if (t < 25.3) { cam.copy(hA).add(V3(.25, -.3, -1.45)); look.copy(hA).add(V3(0, -.35, 0)); fov = 50; }
  else { cam.copy(LQ(12, 2.4, 2.0, -2.4)); look.copy(LQ(12, 0, 1.0, -.2)); fov = 58; }
