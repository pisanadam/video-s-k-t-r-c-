  const sm = x => x * x * (3 - 2 * x);
  const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const H2 = c => c.headPos();
  clG.visible = true; lights('#e8e0c8', null, 1.0, .7, C3(-10, 12, 6), C3(0, 0, 0)); clkH.rotation.z = -Math.floor(t) * .3;
  // ===== duvar =====
  const wsh = t > SIREN && t < WALL ? .03 * seg(t, SIREN, WALL) : 0;
  bricks.forEach((m, i) => { const u = m.userData; m.visible = true; m.rotation.set(0, 0, 0); m.position.set(SNX + u.bx + Math.sin(t * 40 + i) * wsh, u.by, 7.6);
    if (u.hole && t > WALL) { const e = Math.min(t - WALL, 1.6); const vz = -(4 + hash(i) * 5), vx = (hash(i * 3) - .5) * 5, vy = 2 + hash(i * 5) * 4; m.position.set(SNX + u.bx + vx * e, Math.max(.375 * .5, u.by + vy * e - 4.9 * e * e), 7.6 + vz * e); m.rotation.set(e * 4 * hash(i), e * 3, e * 5 * hash(i * 7)); if (m.position.y <= .19) m.rotation.set(0, e * 3, 0); } });
  // ===== ambulans =====
  if (t > WALL - .2) { amb2.visible = true; const k = sm(seg(t, WALL - .2, WALL + .5)); amb2.position.set(SNX - 3.75, 0, lerp(12.8, 10.6, k)); amb2.rotation.set(0, 0, 0); amL2.forEach((m, i) => m.material.color.set(Math.floor(t * 6 + i) % 2 ? (i ? '#2060ff' : '#ff2020') : '#333')); }
  // ===== sıralar =====
  const P0 = C3(-3.75, 0, 7.0), P1 = C3(-1.2, 0, -.3), rk = sm(seg(t, RUN, RUN + 2.2));
  deskG.forEach((g, i) => { const u = g.userData; g.visible = true; g.position.set(SNX + u.x, 0, u.z); g.rotation.set(0, 0, 0);
    if (u.c < 2 && u.r > 0) { const kt = RUN + (7.0 - (u.z + .3)) / 7.3 * 2.2 + (u.c === 0 ? .15 : 0); if (t > kt) { const e = Math.min(t - kt, .9), sd = u.c === 0 ? -1 : 1; g.position.set(SNX + u.x + sd * 2.2 * e, Math.max(0, 3.2 * e - 4.9 * e * e), u.z - 1.4 * e); g.rotation.set(-e * 1.5, e * 2 * sd, sd * Math.min(1, e * 1.8) * Math.PI / 2); } } });
  // ===== alarmlar =====
  { const on1 = t > AL1 && t < POP, on2 = t > AL2 && t < POP; bcn1.visible = t > AL1 - .3 && t < POP; bcn1.scale.setScalar(1.4 * easeOutBack(clamp(seg(t, AL1 - .3, AL1)))); bcn2.visible = t > AL2 - .2 && t < POP; bcn2.scale.setScalar(1.4 * easeOutBack(clamp(seg(t, AL2 - .2, AL2 + .1))));
    [[bcn1, on1, '#ff2020'], [bcn2, on2, '#2060ff']].forEach(([b, on, col], i) => { const u = b.userData; u.piv.rotation.y = t * 12 + i; u.piv.visible = on; u.d.material.color.set(on ? (Math.floor(t * 8 + i) % 2 ? col : '#ffffff') : '#444'); }); }
  // ===== A & J =====
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy');
  stand(J, SNX + .9, 1.0, Math.PI); J.sit();
  if (t < POP) { stand(A, SNX - .9, 1.0, Math.PI); A.sit();
    if (t < AL1) { A.armR.rotation.x = -.9 + Math.sin(t * 9) * .08; A.armL.rotation.x = -.7; A.head.rotation.x = .35; }
    else if (t < SWELL) { A.face(t < TURN ? 'shock' : 'scared'); A.root.position.x += Math.sin(t * 50) * .015; if (t > AL2) { A.face('shock'); A.head.rotation.x = -.15; } else if (t > JSAY1) { A.head.rotation.y = -.7; } }
    else if (t < SCARED) { A.face('shock'); A.head.rotation.y = -.8; A.head.rotation.x = .2; }
    else if (t < FART) { A.face('scared'); A.root.position.x += Math.sin(t * 45) * .015; }
    else { A.face(t < FART + .6 ? 'shock' : t < BIG ? 'sneaky' : 'scared'); A.root.position.y += Math.abs(Math.sin(t * 30)) * .05 * (t > BIG ? 1 : 1 - seg(t, FART, FART + 1)); } }
  else { const k = eo(seg(t, POP, POP + .45)); const p0 = C3(-.9, -.3, 1.0), p1 = C3(-.9, 4.12, 1.9); A.root.rotation.order = 'YXZ'; A.root.rotation.set(Math.PI / 2 * k, Math.PI, 0); A.root.position.lerpVectors(p0, p1, k);
    A.armL.rotation.z = -1.3 * k; A.armR.rotation.z = 1.3 * k; A.legL.rotation.z = -.5 * k; A.legR.rotation.z = .5 * k; A.face(t < CEIL ? 'shock' : t < ASH ? 'scared' : 'happy'); if (t > POP + .45 && t < POP + .8) A.root.position.y += .06 * Math.sin(seg(t, POP + .45, POP + .8) * Math.PI * 3);
    if (t > ASH) shades.visible = true; }
  if (t < AL1) { J.armR.rotation.x = -.9 + Math.sin(t * 9 + 1) * .08; J.armL.rotation.x = -.7; J.head.rotation.x = .35; }
  else if (t < SWELL) { J.face('shock'); J.head.rotation.y = .9; if (t > JSAY1 && t < JSAY1E + .3) { talk(J, JSAY1 + .05, JSAY1E, 'angry'); J.armR.rotation.x = -1.6; J.armR.rotation.z = .5; } }
  else if (t > JSAY2 && t < SCARED) { talk(J, JSAY2 + .05, JSAY2 + 2.2, 'shock'); J.head.rotation.y = .9; J.armR.rotation.x = -1.5; J.armR.rotation.z = .6; }
  else if (t > SWELL && t < POP) { J.face('shock'); J.head.rotation.y = .8; }
  else if (t > POP && t < SOSO) { J.face('shock'); J.head.rotation.x = -.9; }
  else if (t > SOSO && t < WALL) { J.face(t < BTN ? 'angry' : 'sneaky'); J.armR.rotation.x = -1.4; J.head.rotation.x = .2; }
  else if (t > WALL && t < JSAY) { J.face('shock'); J.head.rotation.y = 2.4 * 0 + 1.0; }
  else if (t > JSAY) { talk(J, JSAY + .05, JSAY + 3.8); J.armR.rotation.x = -2.9; J.head.rotation.x = -.6; J.head.rotation.y = .5; }
  // ===== balon =====
  const bs = blS(t); if (bs > 0) { blon.visible = true; const wob = 1 + Math.sin(t * (t > BIG ? 30 : 8)) * (t > BIG ? .06 : .03); A.root.updateMatrixWorld(true); blon.position.copy(held(A, 0, .5, -(.15 + bs * .85))); blon.scale.set(bs * wob, bs / wob, bs * wob); }
  if (t > POP && t < POP + 2.5) { const e = t - POP, src = C3(-.9, .6, 1.5); cnf.forEach((m, i) => { const a = hash(i) * Math.PI * 2, sp = 2 + hash(i * 3) * 5, up = 3 + hash(i * 5) * 6; m.visible = true; m.position.set(src.x + Math.cos(a) * sp * e * .6, Math.max(.02, src.y + up * e - 3 * e * e), src.z + Math.sin(a) * sp * e * .6); m.rotation.set(e * 9 + i, e * 7, i); });
    if (e < .9) rings.forEach((r, i) => { const qq = e / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#ff5a7a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.6 + qq * 6); r.material.opacity = .9 * (1 - qq); }); if (e < .6) shk = Math.max(shk, .14 * (1 - e / .6)); }
  // ===== osuruk =====
  if (t > FART && t < POP + 1.5) { const src = held(A, 0, .5, -.3); const ee = t - FART; fC.forEach((m, j) => { if (j > 35) return; const q = (t / 1.6 + hash(j)) % 1; m.visible = true; m.position.set(src.x + (hash(j * 3) - .5) * q * 2.5, src.y + q * 1.6, src.z + q * 1.2 + (hash(j * 7) - .5) * q); m.scale.setScalar(.15 + q * .7); m.material.opacity = .55 * (1 - q) * (1 - seg(t, POP, POP + 1.5)); });
    if (ee < .9) rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.4 + qq * 3); r.material.opacity = .8 * (1 - qq); }); }
  // ===== SOS =====
  if (t > SOSO && t < WALL) { sos.visible = true; J.root.updateMatrixWorld(true); sos.position.copy(J.armR.localToWorld(V3(0, -.8, .1))); sos.rotation.set(0, Math.PI, 0); sosBtn.position.z = .07 - (t > BTN && t < BTN + .3 ? .03 : 0); sosBtn.material.color.set(t > BTN && Math.floor(t * 8) % 2 ? '#ff6060' : '#c01010'); }
  // ===== öğrenciler =====
  stud.forEach((g, i) => { const [x, z] = SPOS[i]; const u = g.userData; g.visible = true; g.position.set(SNX + x, -.3, z); g.rotation.set(0, Math.PI, 0); u.lL.rotation.set(-Math.PI / 2, 0, 0); u.lR.rotation.set(-Math.PI / 2, 0, 0); u.aL.rotation.set(-.7, 0, 0); u.aR.rotation.set(-.9 + Math.sin(t * 9 + i) * .08, 0, 0); u.hd.rotation.set(.35, 0, 0); u.mo.scale.copy(u.ms);
    if (t > TURN + hash(i) * .5 && t < POP) { u.hd.rotation.set(0, x < -.9 ? -1.2 : 1.2, 0); u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); }
    if (t > FART + .8 && t < POP) { u.aR.rotation.set(-2.3, 0, .55); }
    if (t > POP + .2 && t < SIREN) { u.hd.rotation.set(-.8, 0, 0); u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); u.aL.rotation.x = u.aR.rotation.x = -2.6; }
    if (t > SIREN) { u.hd.rotation.set(0, Math.PI * .9 * (x < 0 ? -1 : 1) * .55, 0); u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); if (t > JSAY) u.hd.rotation.set(-.8, 0, 0); } });
  // ===== doktor ekibi =====
  if (t > WALL + .4) { const D2 = doc; D2.root.visible = true; let p, yw;
    if (t < RUN) { const k = seg(t, WALL + .4, WALL + 1.2); p = V3(P0.x, 0, lerp(9.0, P0.z, k)); yw = Math.PI; if (k < 1) D2.walk(t, 10, .7); D2.face('angry'); }
    else { p = V3(lerp(P0.x, P1.x, rk), 0, lerp(P0.z, P1.z, rk)); yw = rk < 1 ? Math.atan2(P1.x - P0.x, P1.z - P0.z) : Math.PI * .1; if (rk < 1) D2.walk(t, 14, .9); D2.face('angry'); }
    stand(D2, p.x, p.z, yw);
    if (t > RUN + 2.2) { D2.face('shock'); talk(D2, DSAY + .05, DSAY + .7, 'shock'); D2.head.rotation.y = Math.sin(t * 2.5) * .7; D2.armL.rotation.z = .6; D2.armR.rotation.z = -.6; }
    if (t > ASH) { D2.head.rotation.set(-.8, 0, 0); D2.face('shock'); D2.armL.rotation.set(0, 0, 0); D2.armR.rotation.set(0, 0, 0); }
    pmd.forEach((g, i) => { const u = g.userData; g.visible = true; const k = seg(t, WALL + .7, WALL + 1.6); g.position.set(SNX - 3.75 + (i ? .8 : -.8), 0, lerp(9.4, 6.0, k)); g.rotation.set(0, Math.PI, 0); u.lL.rotation.set(k < 1 ? Math.sin(t * 10 + i * 3) * .6 : 0, 0, 0); u.lR.rotation.set(k < 1 ? -Math.sin(t * 10 + i * 3) * .6 : 0, 0, 0); u.aL.rotation.set(-.4, 0, 0); u.aR.rotation.set(-.4, 0, 0); u.hd.rotation.set(t > ASH ? -.7 : 0, 0, 0); u.mo.scale.copy(u.ms); });
    strch.visible = true; strch.position.copy(V3(SNX - 3.75, .78, lerp(9.4, 6.0, seg(t, WALL + .7, WALL + 1.6)))); }
  // ===== kamera =====
  if (t < 3.3) { cam.copy(C3(5, 3.3, -4.6)); look.copy(C3(-.5, .8, 1.8)); fov = 58; }
  else if (t < 5.3) { cam.copy(C3(-2.8, 1.5, -.9)); look.copy(C3(-.6, 1.0, 1.2)); fov = 52; }
  else if (t < TURN) { const h = H2(A); cam.copy(h).add(V3(.35, .25, -1.9)); look.copy(h).add(V3(0, .15, 0)); fov = 52; }
  else if (t < JSAY1) { cam.copy(C3(0, 2.6, -4.6)); look.copy(C3(0, .9, 1.4)); fov = 62; }
  else if (t < 13.3) { const h = H2(J); cam.copy(h).add(V3(-.5, -.05, -1.5)); look.copy(h).add(V3(-.1, -.2, 0)); fov = 50; }
  else if (t < AL2) { cam.copy(C3(-2.2, 2.0, -2.8)); look.copy(C3(-.6, .9, 1.0)); fov = 55; }
  else if (t < SWELL) { const h = H2(A); cam.copy(h).add(V3(.2, .3, -1.8)); look.copy(h).add(V3(0, .15, 0)); fov = 52; }
  else if (t < JSAY2) { cam.copy(C3(-3.3, 1.4, 3.6)); look.copy(C3(-.9, .7, 1.4)); fov = 52; }
  else if (t < SCARED) { const h = H2(J); cam.copy(h).add(V3(-.5, -.05, -1.5)); look.copy(h).add(V3(-.1, -.2, 0)); fov = 50; }
  else if (t < FART) { const h = H2(A); cam.copy(h).add(V3(.3, -.05, -1.5)); look.copy(h).add(V3(0, -.2, 0)); fov = 50; }
  else if (t < BIG) { cam.copy(C3(-3.8, 1.8, 4.2)); look.copy(C3(-.9, .8, 1.4)); fov = 54; }
  else if (t < POP) { cam.copy(C3(-3.0, 1.3, 2.4)); look.copy(blon.position); fov = 54; }
  else if (t < CEIL) { cam.copy(C3(0, 2.0, -4.6)); look.copy(C3(-.9, 2.6, 1.4)); fov = 66; }
  else if (t < SOSO) { cam.copy(C3(.4, 1.3, -1.0)); look.copy(C3(-.9, 4.2, 1.0)); fov = 62; }
  else if (t < BTN - .8) { const h = H2(J); cam.copy(h).add(V3(-.4, -.2, -1.6)); look.copy(h).add(V3(-.1, -.45, 0)); fov = 52; }
  else if (t < SIREN) { cam.copy(sos.position).add(V3(.05, .08, -.75)); look.copy(sos.position); fov = 46; }
  else if (t < RUN) { cam.copy(C3(1.5, 3.3, -3)); look.copy(C3(-3.5, 1.4, 7.4)); fov = 54; }
  else if (t < DSAY) { cam.copy(C3(2.4, 2.4, -2.4)); look.copy(doc.root.position).add(V3(0, 1, 0)); fov = 60; }
  else if (t < JSAY) { const h = H2(doc); const yw = doc.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.9, -.1, Math.cos(yw) * 1.9)); look.copy(h).add(V3(0, -.2, 0)); fov = 52; }
  else if (t < ASH) { const h = H2(J); cam.copy(h).add(V3(-.5, -.05, -1.6)); look.copy(h).add(V3(-.1, .1, 0)); fov = 52; }
  else { const h = H2(A); cam.copy(h).add(V3(.3, -1.5, -.4)); look.copy(h); fov = 52; }
