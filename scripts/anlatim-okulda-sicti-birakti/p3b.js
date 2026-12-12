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
  const sc = t < SB[0] ? 0 : t < SB[1] ? 1 : t < SB[2] ? 2 : t < SB[3] ? 3 : t < SB[4] ? 4 : 5;
  const kakaAt = (p, t0, s = 1) => { if (t < t0) return; kaka.visible = true; kaka.position.copy(p); kaka.rotation.set(0, 0, 0); kaka.scale.setScalar(s * Math.max(.01, easeOutBack(seg(t, t0, t0 + .35))));
    for (let j = 38; j < 44; j++) { const a = t * 8 + j * 1.3; pk(j, p.clone().add(V3(Math.cos(a) * .35 * s, .45 * s + Math.sin(a * 1.6) * .12, Math.sin(a) * .35 * s)), '#111', .035, 1); }
    for (let j = 50; j < 56; j++) { const m = fC[j], ph = (t * .7 + hash(j)) % 1; m.visible = true; m.position.copy(p).add(V3((hash(j * 3) - .5) * .4 * s, (.3 + ph * 1.0) * s, (hash(j * 5) - .5) * .4 * s)); m.scale.setScalar((.08 + ph * .15) * s); m.material.opacity = .3 * (1 - ph); } };
  const walkTo = (c, p0, p1, a, b, yEnd) => { const k = sm(seg(t, a, b)); c.root.position.copy(p0.clone().lerp(p1, k)); if (k > 0 && k < 1) { c.root.rotation.y = Math.atan2(p1.x - p0.x, p1.z - p0.z); c.walk(t, 12, .9); } else if (k >= 1) c.root.rotation.y = yEnd; return k; };
  netA.visible = netB.visible = false; A.face('happy');
  // =================== 0-1: TAHTA ===================
  if (sc <= 1) {
    clG.visible = true; lights('#e8e0c8', null, 1.0, .7, C3(-10, 12, 6), C3(0, 0, 0)); clkH.rotation.z = -Math.floor(t) * .3;
    deskG.forEach(g => { g.visible = true; g.position.set(SNX + g.userData.x, 0, g.userData.z); g.rotation.set(0, 0, 0); }); aSeat.forEach(m => m.visible = true);
    stud.forEach((g, i) => { const [x, z] = SPOS[i];
      if (t < DESK + hash(i) * .4) { const u = putS(g, V3(SNX + x, -.3, z), Math.PI); seatS(u); u.aL.rotation.set(-.7, 0, 0); u.aR.rotation.set(-.9, 0, 0); if (t > FT1 + .8) noseS(u, i); if (t > P1 + .2) u.mo.scale.set(u.ms.x, u.ms.y * 4, u.ms.z); }
      else { const u = putS(g, V3(SNX + x, .78 + Math.abs(Math.sin(t * 9 + i)) * .15, z - .35), Math.PI); u.aL.rotation.set(-2.8, 0, -.3); u.aR.rotation.set(-2.8, 0, .3); u.mo.scale.set(u.ms.x, u.ms.y * 4, u.ms.z); } });
    A.root.visible = true; A.root.rotation.order = 'YXZ'; const seatP = C3(-.9, 0, 1.0), brdP = C3(1.0, 0, -4.4);
    if (t < 6.9) { A.root.position.copy(seatP); A.root.rotation.y = Math.PI; A.sit(); A.face(t < SB[0] ? (Math.floor(t * 2) % 2 ? 'sneaky' : 'happy') : t > 6.4 ? 'scared' : 'happy'); if (t < SB[0]) A.armR.rotation.set(-2.6 + Math.sin(t * 8) * .3, 0, 0); }
    else { walkTo(A, seatP.clone().add(V3(.6, 0, 0)), brdP, 6.9, 8.6, 0); A.face('scared');
      if (t > 8.6 && t < FT1) { A.armR.rotation.set(-2.7, 0, -.4); A.head.rotation.z = Math.sin(t * 6) * .1; if (t > COZ) { A.face('scared'); A.root.position.x += Math.sin(t * 40) * .01; } }
      if (t > FT1) { A.face(t < FT1 + .6 ? 'shock' : t < P1 ? 'scared' : 'sneaky'); if (t < FT1 + .8) A.root.position.y += Math.abs(Math.sin(t * 30)) * .06; if (t > P1 - .2 && t < P1 + .3) A.root.position.y += .15 * Math.sin(seg(t, P1 - .2, P1 + .3) * Math.PI); } }
    fartFX(FT1, butt(A), 2.4, 1); kakaAt(C3(1.0, 0, -4.8), P1, 1);
    const H = hoca; H.root.visible = true; H.root.rotation.order = 'YXZ'; H.root.position.copy(C3(-2.4, 0, -4.2)); H.root.rotation.y = .7; H.face('angry'); talk(H, 6.4, 8.4, 'angry');
    if (t > 6.4 && t < 9.0) H.armR.rotation.set(-1.6, 0, 0); if (t > FT1 + .4) { H.face('shock'); nose(H); } if (t > P1 + .2) H.face('scared');
    if (t > DESK + .2) { const k = sm(seg(t, DESK + .2, DESK + .6)); H.root.position.copy(C3(-2.4, 0, -4.2).lerp(C3(-4.5, .95, -4), k)); H.root.position.y += Math.sin(k * Math.PI) * .6; H.face('scared'); H.armL.rotation.set(-2.8, 0, 0); H.armR.rotation.set(-2.8, 0, 0); }
    const hA = H2(A);
    if (t < SB[0]) { cam.copy(hA).add(V3(.3, .05, -1.5)); look.copy(hA).add(V3(0, -.15, 0)); fov = 50; }
    else if (t < 6.3) { cam.copy(C3(2.0, 3.2, 6.0)); look.copy(C3(0, 1.3, -4)); fov = 56; }
    else if (t < 8.6) { cam.copy(C3(-.4, 1.9, -.8)); look.copy(C3(-.4, 1.3, -4.4)); fov = 60; }
    else if (t < 10.85) { cam.copy(hA).add(V3(.2, 0, 1.4)); look.copy(hA).add(V3(0, -.2, 0)); fov = 50; }
    else if (t < 12.6) { cam.copy(A.root.position).add(V3(2.3, 1.1, .9)); look.copy(A.root.position).add(V3(0, .9, -.3)); fov = 55; }
    else if (t < 14.3) { cam.copy(C3(2.5, .8, -5.15)); look.copy(C3(1.0, .3, -4.8)); fov = 52; }
    else { cam.copy(C3(4.6, 2.6, -4.6)); look.copy(C3(-1, 1.3, 1.6)); fov = 60; }
  }
  // =================== 2: BEDEN EĞİTİMİ ===================
  if (sc === 2) {
    gym.visible = true; lights('#20242a', null, 1.0, .7, LQ(7, 3, 9, 4), LQ(7, 0, 0, 0));
    const Y = yusuf; place(Y, 7, -3.4, 0, -5.6, 2.1); Y.face('angry'); if (t > WHIS - .3 && t < 20.4) { Y.armR.rotation.set(-2.5, 0, -.5); Y.face('talk'); } if (t > FT2 + .5) { Y.face('shock'); nose(Y); } if (t > HOOP) { Y.face('happy'); Y.armR.rotation.set(-2.8, 0, 0); }
    const jj = t > 20.2 && t < FT2 + .3;
    pl.forEach((g, i) => { const xs = [-2.4, -1.2, 1.2, 2.4, 3.6, -3.6][i]; const u = putS(g, LQ(7, xs, 0, -7), 0);
      if (jj) { const ph = Math.sin(t * 8 + i * .3); g.position.y += Math.max(0, ph) * .25; u.aL.rotation.set(0, 0, -2.6 * Math.max(0, ph)); u.aR.rotation.set(0, 0, 2.6 * Math.max(0, ph)); }
      if (t > FT2 + .8 && t < HOOP) noseS(u, i); if (t > HOOP) { u.aL.rotation.set(-2.8, 0, -.3); u.aR.rotation.set(-2.8, 0, .3); u.mo.scale.set(u.ms.x, u.ms.y * 4, u.ms.z); g.position.y += Math.abs(Math.sin(t * 9 + i)) * .2; } });
    place(A, 7, 0, 0, -7, 0); let ay = 0;
    if (jj && t < JMP) { const ph = Math.sin(t * 8); ay = Math.max(0, ph) * .25; A.armL.rotation.z = -2.6 * Math.max(0, ph); A.armR.rotation.z = 2.6 * Math.max(0, ph); }
    if (t > JMP && t < 23.3) { const k = seg(t, JMP, 23.3); ay = 1.3 * Math.sin(k * Math.PI); A.armL.rotation.set(0, 0, -2.7); A.armR.rotation.set(0, 0, 2.7); A.legL.rotation.z = -.4; A.legR.rotation.z = .4; }
    A.root.position.y += ay; A.face(t < FT2 ? 'happy' : t < FT2 + .6 ? 'shock' : t < KFLY ? 'scared' : 'sneaky');
    fartFX(FT2, butt(A), 2.2, 1);
    if (t > KFLY) { const k = seg(t, KFLY, HOOP), p0 = LQ(7, 0, .6, -7.3), p1 = LQ(7, 0, 3.15, -12.3); let p;
      if (t < HOOP) { p = p0.clone().lerp(p1, k); p.y += 2.6 * Math.sin(k * Math.PI); kaka.visible = true; kaka.position.copy(p); kaka.scale.setScalar(.95); kaka.rotation.set(t * 12, t * 7, 0); }
      else kakaAt(LQ(7, 0, Math.max(0, 3.0 - 9 * Math.pow(Math.max(0, t - HOOP), 2) * .5 - (t - HOOP) * 2), -12.3), HOOP - .4, .6);
      if (t > HOOP && t < HOOP + 2.5) cnf.forEach((m, i) => { const e = t - HOOP; m.visible = true; m.position.copy(LQ(7, (hash(i) - .5) * 10, 8 - ((e * (1 + hash(i * 3)) * 3 + hash(i * 7) * 3) % 8), -9 + (hash(i * 5) - .5) * 8)); m.rotation.set(t * 4 + i, t * 3, 0); }); }
    const hA = H2(A), hY = H2(Y);
    if (t < 19.3) { cam.copy(LQ(7, 6, 3.2, -1)); look.copy(LQ(7, 0, 1.5, -8)); fov = 56; }
    else if (t < 20.8) { cam.copy(hY).add(fw(Y).multiplyScalar(1.5)); look.copy(hY).add(V3(0, -.15, 0)); fov = 52; }
    else if (t < 22.3) { cam.copy(LQ(7, 0, 1.8, -3.4)); look.copy(A.root.position).add(V3(0, 1.1, 0)); fov = 56; }
    else if (t < 24.2) { cam.copy(A.root.position).add(V3(2.6, .6, -1.8)); look.copy(A.root.position).add(V3(0, .9, 0)); fov = 56; }
    else if (t < 27.0) { cam.copy(LQ(7, 7.2, 2.6, -9.6)); look.copy(LQ(7, 0, 2.3, -9.6)); fov = 56; }
    else { cam.copy(LQ(7, 3.5, 2.4, -2.4)); look.copy(LQ(7, 0, 1.6, -9)); fov = 60; }
  }
  // =================== 3: KANTİN ===================
  if (sc === 3) {
    kan.visible = true; lights('#e8f0e8', null, 1.0, .65, LQ(12, 3, 7, 5), LQ(12, 0, 0, 0));
    const O = osman; place(O, 12, 2.9, 0, -2.3, -.5); O.face('happy'); O.armL.rotation.set(-1.4, 0, 0); O.armR.rotation.set(-1.4, 0, 0);
    if (t < DROP) { tray2.visible = true; tray2.position.copy(held(O, 0, 1.2, .55)); tray2.rotation.set(0, O.root.rotation.y, 0); [0, 1, 2].forEach(k => { tst[k].visible = true; tst[k].position.copy(tray2.position).add(V3((k - 1) * .2, .04 + (k === 1 ? .08 : 0), 0)); tst[k].rotation.set(0, .3 * k, 0); }); }
    else { const e = Math.min(t - DROP, .7); const tp = held(O, 0, 1.2, .55); tray2.visible = true; tray2.position.copy(tp); tray2.position.y = Math.max(.03, tp.y - 4.9 * e * e); tray2.rotation.set(e * 3, 0, e * 2);
      [0, 1, 2].forEach(k => { tst[k].visible = true; tst[k].position.copy(tp).add(V3((k - 1) * .5 * e * 2, 0, (hash(k) - .3) * e * 1.5)); tst[k].position.y = Math.max(.04, tp.y + 1.2 * e - 4.9 * e * e * 1.4); tst[k].rotation.set(e * 7 * (k + 1), e * 4, 0); });
      O.armL.rotation.set(-.5, 0, 0); O.armR.rotation.set(-.5, 0, 0); }
    if (t > FT3 + .5) { O.face('shock'); } if (t > P3 + .2) { O.face('scared'); nose(O); }
    const chP = LQ(12, 0, 0, .45);
    if (t < UP3) { place(A, 12, 0, 0, .45, Math.PI); A.sit(); A.face('happy');
      if (t > EAT && t < FT3) { const n = Math.floor((t - EAT) / .62); if (n < 3) { const k = ((t - EAT) / .62) % 1; tst[3 + n].visible = true; tst[3 + n].position.copy(held(A, .2, 1.2, .5)); tst[3 + n].scale.set(1, 1, Math.max(.05, 1 - k)); tst[3 + n].rotation.set(-1.2, 0, 0); } A.armR.rotation.set(-1.6, 0, -.3); A.face(Math.floor(t * 8) % 2 ? 'talk' : 'happy'); }
      if (t > FT3) { A.face(t < FT3 + .6 ? 'shock' : 'sneaky'); if (t < FT3 + .8) A.root.position.y += Math.abs(Math.sin(t * 30)) * .06; } }
    else { place(A, 12, 0, 0, .45, Math.PI); walkTo(A, chP.clone().add(V3(0, 0, .3)), LQ(12, 1.5, 0, 1.1), UP3, UP3 + .7, Math.PI * 1.2); A.face('sneaky'); }
    fartFX(FT3, t < UP3 ? butt(A) : chP.clone().add(V3(0, .5, 0)), 2.2, 1); kakaAt(LQ(12, 0, .51, .42), P3, 1.5);
    [4, 5].forEach((i, n) => { const u = putS(fan2[i], LQ(12, n ? 3.5 : -3.5, 0, n ? 3.1 : 2.7), Math.PI); seatS(u); fan2[i].position.y -= .02; if (t > FT3 + .8) noseS(u, i); });
    const hA = H2(A);
    if (t < 29.9) { cam.copy(LQ(12, 3.6, 2.6, 4.2)); look.copy(LQ(12, 0, 1.0, -1.6)); fov = 58; }
    else if (t < 31.8) { cam.copy(LQ(12, .7, 1.45, -1.3)); look.copy(hA).add(V3(0, -.2, 0)); fov = 52; }
    else if (t < UP3) { cam.copy(A.root.position).add(V3(1.9, .7, 1.4)); look.copy(A.root.position).add(V3(0, .5, 0)); fov = 55; }
    else if (t < 36.1) { cam.copy(LQ(12, -.9, 1.3, 1.9)); look.copy(LQ(12, 0, .6, .42)); fov = 52; }
    else { cam.copy(LQ(12, .6, 1.7, -.4)); look.copy(LQ(12, 2.9, 1.0, -2.3)); fov = 56; }
  }
  // =================== 4: SERVİS ===================
  if (sc === 4) {
    srv.visible = true; lights('#8fd0ff', null, 1.0, .7, LQ(13, 4, 8, 6), LQ(13, 0, 0, 0)); wheel.rotation.z = Math.sin(t * 2) * .3;
    const dist = 9 * (Math.min(t, STOP) - 39) + (t > STOP ? 9 * Math.min(t - STOP, .6) * .5 : 0);
    trs.forEach(g => { const u = g.userData; g.position.set(u.x, -.6, ((u.z0 - dist) % 96 + 96) % 96 - 48); });
    const bump = t > PIT && t < PIT + .9 ? .22 * Math.sin((t - PIT) * 14) * (1 - seg(t, PIT, PIT + .9)) : 0; srv.position.y = bump + (t < STOP ? Math.sin(t * 13) * .008 : 0);
    if (t > PIT && t < PIT + .4) shk = Math.max(shk, .14); if (t > STOP && t < STOP + .5) shk = Math.max(shk, .08);
    const lurch = t > STOP && t < STOP + .8 ? .35 * Math.sin(seg(t, STOP, STOP + .8) * Math.PI) : 0;
    const seats = []; for (let r = 0; r < 5; r++) [-.78, .78].forEach(x => { if (!(r === 2 && x > 0)) seats.push([x, -3.4 + r * 1.3]); });
    fan2.forEach((g, i) => { if (i > 8) return; const [x, z] = seats[i]; const u = putS(g, LQ(13, x, .2 + srv.position.y + (t > PIT && t < PIT + .6 ? Math.abs(Math.sin((t - PIT) * 9 + i)) * .25 : 0), z), 0); seatS(u); g.rotation.x = lurch; if (t > FT4 + .8) noseS(u, i); });
    const du = putS(drv, LQ(13, -.75, .2 + srv.position.y, 2.6), 0); seatS(du); du.aL.rotation.set(-1.3, 0, 0); du.aR.rotation.set(-1.3, 0, 0); drv.rotation.x = lurch;
    if (t > FT4 + 1.2 && t < STOP) { du.hd.rotation.y = 2.4; du.mo.scale.set(du.ms.x, du.ms.y * 4, du.ms.z); }
    if (t > RUNA) { const k = sm(seg(t, RUNA, RUNA + 1.2)); drv.position.copy(LQ(13, -.75, 0, 2.6).lerp(LQ(13, 3.5, 0, 3.4), k)); drv.rotation.set(0, Math.PI / 2, 0); du.lL.rotation.x = Math.sin(t * 14) * .8; du.lR.rotation.x = -Math.sin(t * 14) * .8; noseS(du, 3); }
    let ay = 0; if (t > 43.4 && t < 44.9) { const k = seg(t, 43.4, 44.9); ay = 1.1 * Math.sin(k * Math.PI); }
    if (t < P4 - .4) { place(A, 13, .78, .2 + srv.position.y + ay, -.8, 0); A.sit(); A.root.rotation.x = lurch; A.face(t < PIT ? 'happy' : t < FT4 ? 'shock' : t < FT4 + .6 ? 'shock' : 'sneaky'); if (ay > .9) starRing(t, H2(A), H2(A).y + .3, .3); if (t > FT4) { A.armL.rotation.set(0, 0, -1); A.armR.rotation.set(0, 0, 1); } }
    else { place(A, 13, .78, 0, -.8, 0); walkTo(A, LQ(13, .78, 0, -.8), LQ(13, 0, 0, 1.9), P4 - .4, P4 + .5, Math.PI * .85); A.root.position.y += srv.position.y; A.face('sneaky'); A.root.rotation.x = lurch * .6; }
    fartFX(FT4, t < P4 - .4 ? butt(A) : LQ(13, .78, 1.0, -.8), 1.4, .45); kakaAt(LQ(13, .78, .56 + srv.position.y, -.85), P4 - .2, .8);
    const hA = H2(A);
    if (t < 41.2) { cam.copy(LQ(13, 0, 1.9, -4.2)); look.copy(LQ(13, 0, 1.1, 3)); fov = 60; }
    else if (t < 43.0) { cam.copy(LQ(13, .1, 1.5, .5)); look.copy(hA).add(V3(0, -.15, 0)); fov = 55; }
    else if (t < 45.8) { cam.copy(LQ(13, -.2, 1.6, -2.4)); look.copy(LQ(13, .78, 1.4, -.8)); fov = 62; }
    else if (t < 47.8) { cam.copy(LQ(13, .05, 2.05, .5)); look.copy(LQ(13, .78, .6, -.85)); fov = 52; }
    else { cam.copy(LQ(13, .4, 1.6, .8)); look.copy(LQ(13, .2, 1.0, 3.0)); fov = 60; }
  }
  // =================== 5: MÜDÜR ===================
  if (sc === 5) {
    mdr.visible = true; lights('#e8d8b8', null, .95, .65, LQ(14, 2, 6, 4), LQ(14, 0, 0, 0));
    const M = usta; place(M, 14, 0, 0, -1.75, 0); tie.visible = true; gls.visible = true; M.face('happy');
    if (t < CALL) { M.head.rotation.x = .4; M.armR.rotation.set(-1.0 + Math.sin(t * 8) * .1, 0, 0); }
    else if (t < FT5) { M.face('angry'); talk(M, YELL, 56.7, 'angry'); if (t > YELL) { M.armL.rotation.set(-2.2 + Math.sin(t * 9) * .4, 0, .2); M.armR.rotation.set(-2.2 - Math.sin(t * 9) * .4, 0, -.2); M.root.position.y += Math.abs(Math.sin(t * 7)) * .05; } }
    else if (t < FNT5) { M.face(t < P5 ? 'shock' : 'scared'); nose(M); }
    else { const k = sm(seg(t, FNT5, FNT5 + .5)) * (1 - sm(seg(t, WAKE, WAKE + .8))); M.root.rotation.x = -Math.PI / 2 * k; M.face(t < WAKE + .8 ? 'scared' : 'shock'); if (t > WAKE + .8 && t < SAY) starRing(t, H2(M), H2(M).y + .35, .3); talk(M, SAY, 68.0, 'shock'); if (t > SAY) { M.armR.rotation.set(-1.6, 0, 0); } }
    const door = LQ(14, 3.6, 0, 2.6), rugP = LQ(14, 0, 0, 1.0);
    if (t > CALL - .2) { place(A, 14, 0, 0, 0, Math.PI); walkTo(A, door, rugP, CALL - .2, 55.0, Math.PI); A.face(t < YELL ? 'happy' : t < FT5 ? 'scared' : t < FT5 + .6 ? 'shock' : 'sneaky');
      if (t >= ASH) { A.face('happy'); shades.visible = true; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); } }
    if (t > FT5) fartFX(FT5, butt(A), 2.4, 1); kakaAt(LQ(14, 0, .01, 1.45), P5, 1.1);
    const hA = H2(A), hM = H2(M);
    if (t < 53.0) { cam.copy(LQ(14, 3, 2.4, 4)); look.copy(LQ(14, 0, 1.1, -1.2)); fov = 56; }
    else if (t < 55.0) { cam.copy(LQ(14, -2.6, 1.8, 2.4)); look.copy(A.root.position.clone().add(V3(0, 1.1, 0))); fov = 56; }
    else if (t < 56.6) { cam.copy(hM).add(V3(.2, -.05, 1.5)); look.copy(hM).add(V3(0, -.15, 0)); fov = 52; }
    else if (t < 58.6) { cam.copy(A.root.position).add(V3(1.7, .8, 1.8)); look.copy(A.root.position).add(V3(0, .6, 0)); fov = 55; }
    else if (t < 60.8) { cam.copy(LQ(14, 1.2, 1.1, 2.8)); look.copy(LQ(14, 0, .25, 1.45)); fov = 52; }
    else if (t < 63.5) { cam.copy(LQ(14, 3.4, 1.7, -.6)); look.copy(LQ(14, 0, .9, -1.8)); fov = 56; }
    else if (t < ASH) { cam.copy(hM).add(V3(.2, -.05, 1.5)); look.copy(hM).add(V3(0, -.15, 0)); fov = 52; }
    else { cam.copy(hA).add(V3(.25, -.05, -1.45)); look.copy(hA).add(V3(0, -.15, 0)); fov = 50; }
  }
  FARTS.forEach(F => { if (t > F + .6 && t < F + 3.2) filt += ` sepia(${.3 * seg(t, F + .6, F + 1.2) * (1 - seg(t, F + 2.6, F + 3.2))}) hue-rotate(${25 * seg(t, F + .6, F + 1.2) * (1 - seg(t, F + 2.6, F + 3.2))}deg)`; });
