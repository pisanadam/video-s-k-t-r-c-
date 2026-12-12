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
  A.face('happy');
  // =================== 0-1: SINIF ===================
  if (sc <= 1) {
    clG.visible = true; const outside = t > 15.6 && t < SB[1]; lights(outside ? '#8fd0ff' : '#e8e0c8', null, 1.0, .7, C3(-10, 12, 6), C3(0, 0, 0)); clkH.rotation.z = -Math.floor(t) * .3;
    deskG.forEach(g => { g.visible = true; g.position.set(SNX + g.userData.x, 0, g.userData.z); g.rotation.set(0, 0, 0); }); aSeat.forEach(m => m.visible = true);
    stud.forEach((g, i) => { const [x, z] = SPOS[i]; const u = putS(g, V3(SNX + x, -.3, z), Math.PI); seatS(u); u.aL.rotation.set(-.7, 0, 0); u.aR.rotation.set(-.9 + Math.sin(t * 8 + i) * .08, 0, 0); u.hd.rotation.x = .3;
      if (t > FT1 + .8) { u.hd.rotation.x = 0; noseS(u, i); g.rotation.z = Math.sin(t * 5 + i) * .06; } });
    A.root.visible = true; A.root.rotation.order = 'YXZ'; A.root.position.set(SNX - .9, 0, 1.0); A.root.rotation.y = Math.PI; A.sit();
    if (t < SB[0]) { A.face(Math.floor(t * 2) % 2 ? 'sneaky' : 'happy'); A.armR.rotation.set(-2.6 + Math.sin(t * 8) * .3, 0, 0); }
    else if (t < EXC) { A.face('happy'); A.armR.rotation.x = -.8; A.armL.rotation.x = -.7; A.head.rotation.x = .2; }
    else if (t < FT1) { A.face('happy'); A.armL.rotation.set(-2.7, 0, 0); A.armR.rotation.set(-2.7, 0, 0); A.root.position.y += Math.abs(Math.sin(t * 16)) * .08; }
    else { A.face(t < FT1 + .7 ? 'shock' : 'sneaky'); if (t < FT1 + .8) A.root.position.y += Math.abs(Math.sin(t * 30)) * .06; }
    fartFX(FT1, butt(A), 2.6, 1);
    // öğretmen
    const H = hoca; H.root.visible = true; H.root.rotation.order = 'YXZ'; H.face('happy');
    if (t < KAG) { H.root.position.copy(C3(-3.5, 0, -3.6)); H.root.rotation.y = 0; talk(H, SB[0] + .1, KAG, 'happy'); }
    else if (t < 8.9) { const k = sm(seg(t, KAG, 8.9)); H.root.position.copy(C3(-3.5, 0, -3.6).lerp(C3(.1, 0, .9), k)); H.root.rotation.y = Math.atan2(3.6, 4.5); if (k < 1) H.walk(t, 12, .9); }
    else if (t < WIN) { H.root.position.copy(C3(.1, 0, .9)); H.root.rotation.y = -Math.PI / 2; if (t > FT1 + .4) { H.face('shock'); nose(H); H.body.rotation.z = Math.sin(t * 6) * .08; } }
    else if (t < 15.2) { const k = sm(seg(t, WIN, 15.2)); H.root.position.copy(C3(.1, 0, .9).lerp(C3(-6.95, 0, .5), k)); H.root.rotation.y = -Math.PI / 2; H.walk(t, 18, 1.1); H.face('scared'); nose(H); }
    else { H.root.position.copy(C3(-7.15, 0, .5)); H.root.rotation.y = -Math.PI / 2; H.root.rotation.x = .4 * sm(seg(t, 15.2, 15.5)); H.face(t < NEF ? 'scared' : 'relaxed'); H.armL.rotation.set(-1.2, 0, -.3); H.armR.rotation.set(-1.2, 0, .3); }
    if (t > KAG && t < 8.9) { ppr.visible = true; ppr.position.copy(held(H, .38, 1.1, .4)); ppr.rotation.set(0, H.root.rotation.y, 0); }
    if (t > 8.9 && t < FT1) { ppr.visible = true; ppr.position.copy(C3(-.9, .82, .45)); ppr.rotation.set(0, 0, 0); }
    if (t > NEF - .2 && t < SB[1]) { const hp = H2(H); for (let j = 0; j < 12; j++) { const ph = (t * 1.2 + hash(j)) % 1; pk(j, hp.clone().add(V3(-.4 - ph * 1.2, -.1 + ph * .4 + (hash(j * 3) - .5) * .3, (hash(j * 5) - .5) * .5)), '#ffffff', .08 + ph * .2, .6 * (1 - ph)); } }
    const hA = H2(A), hH = H2(H);
    if (t < SB[0]) { cam.copy(hA).add(V3(.3, .05, -1.5)); look.copy(hA).add(V3(0, -.15, 0)); fov = 50; }
    else if (t < 6.5) { cam.copy(C3(2.5, 3.0, -4.6)); look.copy(C3(-.6, .8, 1.8)); fov = 58; }
    else if (t < 9.4) { cam.copy(C3(1.6, 1.9, -1.6)); look.copy(C3(-.6, 1.0, .7)); fov = 55; }
    else if (t < 10.45) { cam.copy(hA).add(V3(.25, -.05, -1.4)); look.copy(hA).add(V3(0, -.2, 0)); fov = 50; }
    else if (t < 12.3) { cam.copy(A.root.position).add(V3(1.7, .7, 1.7)); look.copy(A.root.position).add(V3(0, .5, 0)); fov = 55; }
    else if (t < 14.1) { cam.copy(C3(4.2, 3.6, 4.6)); look.copy(C3(-1, .8, -1)); fov = 60; }
    else if (t < 15.6) { cam.copy(C3(-2.6, 2.3, 3.8)); look.copy(H.root.position).add(V3(0, 1.2, 0)); fov = 56; }
    else { cam.copy(C3(-10.2, 2.2, 2.0)); look.copy(C3(-7.8, 1.8, .5)); fov = 50; }
  }
  // =================== 2: ASANSÖR ===================
  if (sc === 2) {
    elv.visible = true; lights('#15181c', null, .95, .6, LQ(1, 2, 6, 4), LQ(1, 0, 0, 0)); const dk = sm(seg(t, DOOR, DOOR + .6));
    eD.forEach(m => { m.position.x = Math.sign(m.position.x) * (.32 + .63 * dk); });
    const pos = [[-.72, -.45], [.72, -.45], [-.72, .65], [.72, .7]]; const out = seg(t, DOOR + .6, DOOR + 2.2);
    elP.forEach((g, i) => { const [x, z] = pos[i]; const tz = -3 - (i % 2) * 1.2 - (i > 1 ? 1.4 : 0), tx = x * 2.2; const k = sm(seg(t, DOOR + .5 + i * .25, DOOR + 2.0 + i * .25));
      const u = putS(g, LQ(1, lerp(x, tx, k), 0, lerp(z, tz, k)), Math.PI); tint(g, GRN, .85 * seg(t, FT2 + 1.0, DOOR));
      if (t > SIK && t < FT2) g.position.x += Math.sin(t * 20 + i) * .015;
      if (t > FT2 + .8) noseS(u, i); if (k > 0 && k < 1) { u.lL.rotation.x = Math.sin(t * 9 + i) * .6; u.lR.rotation.x = -Math.sin(t * 9 + i) * .6; } if (k >= 1) { g.rotation.z = Math.sin(t * 3 + i) * .15; } });
    [0, 1].forEach(i => { const g = fan2[i]; const u = putS(g, LQ(1, i ? 2.4 : -2.6, 0, -3.6), i ? -2.4 : 2.4); if (t > DOOR + 1.2) { const k = sm(seg(t, DOOR + 1.2 + i * .2, DOOR + 1.7 + i * .2)); g.rotation.x = -Math.PI / 2 * k; g.position.y += .15 * k; u.aL.rotation.set(-3, 0, 0); u.aR.rotation.set(-3, 0, 0); } });
    place(A, 1, 0, 0, .15, Math.PI); A.face(t < SIK ? 'happy' : t < FT2 ? 'scared' : t < DOOR ? 'sneaky' : 'happy'); if (t > SIK && t < FT2) { A.armL.rotation.z = .25; A.armR.rotation.z = -.25; }
    if (t > FT2) { const gf = seg(t, FT2, FT2 + 2.0); fC.forEach((m, j) => { if (j > 34) return; m.visible = true; m.position.copy(LQ(1, (hash(j) - .5) * 2.3, .2 + hash(j * 3) * 2.6 * gf, -1.0 + hash(j * 5) * 2.1)); m.scale.setScalar(.22 + .25 * hash(j * 7)); m.material.opacity = .17 * Math.min(1, gf * 3) * (1 - .6 * dk); });
      if (t < FT2 + .9) { const ee = t - FT2, src = butt(A); rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.2 + qq * 1.0); r.material.opacity = .5 * (1 - qq); }); }
      if (t > DOOR) fC.forEach((m, j) => { if (j < 45) return; m.visible = true; const ph = (t * .5 + hash(j)) % 1; m.position.copy(LQ(1, (hash(j * 3) - .5) * 4, .4 + ph * 2.4, -1.6 - ph * 4)); m.scale.setScalar(.3 + ph * .5); m.material.opacity = .16 * (1 - ph); }); }
    const hA = H2(A);
    if (t < 20.6) { cam.copy(LQ(1, 1.1, 2.7, 1.2)); look.copy(LQ(1, -.1, 1.1, -.6)); fov = 60; }
    else if (t < 22.1) { cam.copy(LQ(1, .9, 2.55, -1.05)); look.copy(hA).add(V3(0, -.2, 0)); fov = 55; }
    else if (t < 24.2) { cam.copy(LQ(1, -1.1, 2.75, 1.2)); look.copy(LQ(1, .1, .9, -.2)); fov = 62; }
    else { cam.copy(LQ(1, 1.4, 1.8, -7.0)); look.copy(LQ(1, 0, 1.2, -1.6)); fov = 55; }
  }
  // =================== 3: MARKET ===================
  if (sc === 3) {
    mkt.visible = true; lights('#f4f6f8', null, 1.05, .6, LQ(10, 3, 8, 6), LQ(10, 0, 0, 0));
    const O = osman; place(O, 10, 3.6, 0, -.25, 0); O.face('happy'); talk(O, 29.4, 30.8, 'happy');
    if (t > FT3 + .3) { O.face('shock'); nose(O); }
    if (t > FNT) { const k = sm(seg(t, FNT, FNT + .5)); O.root.rotation.x = -Math.PI / 2 * k; O.face('scared'); O.armL.rotation.set(-2.8 * k, 0, 0); O.armR.rotation.set(-2.8 * k, 0, 0); if (k >= 1) starRing(t, LQ(10, 3.6, 0, -1.6), LQ(10, 0, .5, 0).y, .3); }
    place(A, 10, 3.0, 0, 2.3, Math.PI); A.face(t < FT3 ? 'happy' : t < FT3 + .6 ? 'shock' : 'sneaky'); if (t > 29.3 && t < FT3) { A.armR.rotation.x = -1.2 + Math.sin(t * 5) * .3; }
    fartFX(FT3, butt(A), 2.4, 1);
    [2, 3].forEach((i, n) => { const u = putS(fan2[i], LQ(10, 3.0 + (n ? .3 : -.2), 0, 3.4 + n * 1.0), Math.PI); if (t > FT3 + .8) { noseS(u, i); fan2[i].rotation.z = Math.sin(t * 4 + i) * .1; } });
    const bk = sm(seg(t, BAN, BAN + .5)); bans.forEach(g => tint(g, BLK, bk));
    if (t > BAN && t < BAN + .6) shk = Math.max(shk, .05);
    if (t < 29.2) { cam.copy(LQ(10, -1.2, 3.0, 7.6)); look.copy(LQ(10, 3, 1.0, 1.2)); fov = 56; }
    else if (t < 31.3) { cam.copy(LQ(10, 5.4, 2.0, -1.0)); look.copy(LQ(10, 3.0, 1.3, 2.3)); fov = 55; }
    else if (t < FNT - .2) { cam.copy(A.root.position).add(V3(1.6, .7, 1.9)); look.copy(A.root.position).add(V3(0, .6, 0)); fov = 55; }
    else if (t < BAN - .1) { cam.copy(LQ(10, 7.6, 1.6, .2)); look.copy(LQ(10, 3.6, .8, -.6)); fov = 52; }
    else { cam.copy(LQ(10, 6.3, 1.5, 5.6)); look.copy(LQ(10, 6.1, .75, 3.4)); fov = 48; }
  }
  // =================== 4: AKŞAM YEMEĞİ ===================
  if (sc === 4) {
    hom.visible = true; lights('#3a2a20', null, .9, .7, LQ(9, -2, 4.5, -2), LQ(9, 0, 0, 2)); calP.material = calM[0];
    place(A, 9, 0, 0, .55, 0); A.sit(); A.face('happy');
    if (t > EAT && t < FT4) { A.armR.rotation.set(-1.3 + Math.sin(t * 14) * .4, 0, 0); A.armL.rotation.set(-1.0, 0, 0); A.face(Math.floor(t * 7) % 2 ? 'talk' : 'happy'); }
    if (t > FT4) { A.face(t < FT4 + .6 ? 'shock' : 'sneaky'); if (t < FT4 + .8) A.root.position.y += Math.abs(Math.sin(t * 30)) * .06; }
    fartFX(FT4, butt(A), 2.2, 1);
    const u = putS(mom, LQ(9, 1.75, 0, 1.6), -Math.PI / 2); if (t < FT4) { u.aL.rotation.set(-1.2, 0, 0); u.aR.rotation.set(-1.2, 0, 0); if (Math.floor(t * 6) % 2 && t > BEAN - .3 && t < 41.0) u.mo.scale.set(u.ms.x, u.ms.y * 3, u.ms.z); } else { noseS(u, 1); u.aR.rotation.set(-.4, 0, .9); mom.rotation.z = Math.sin(t * 5) * .08; }
    const fk = sm(seg(t, FLOW, FLOW + .8)); flw.forEach(([s, hd], k) => { s.rotation.z = (k - 1) * .3 + (k === 1 ? 1.3 : (k - 1) * 1.1) * fk; tint(hd, BRN, fk); });
    if (t > CAT - .3) { cat2.visible = true; const k = seg(t, CAT, CAT + 1.3); const p0 = LQ(9, -.9, 0, 2.6), p1 = LQ(9, -4.3, 0, 1.2), p2 = LQ(9, -5.6, 0, -1.0); const p = k < .6 ? p0.clone().lerp(p1, k / .6) : p1.clone().lerp(p2, (k - .6) / .4); cat2.position.copy(p); cat2.position.y += Math.abs(Math.sin(t * 18)) * .12 * (k > 0 && k < 1); const d = k < .6 ? p1.clone().sub(p0) : p2.clone().sub(p1); cat2.rotation.set(0, Math.atan2(d.x, d.z), 0); }
    if (t < 39.3) { cam.copy(LQ(9, 2.8, 2.4, 4.2)); look.copy(LQ(9, 0, .9, 1.2)); fov = 56; }
    else if (t < 41.1) { cam.copy(LQ(9, .3, 1.6, 3.5)); look.copy(LQ(9, 1.7, 1.3, 1.6)); fov = 52; }
    else if (t < 43.05) { cam.copy(LQ(9, .3, 1.5, 3.1)); look.copy(LQ(9, 0, 1.15, .55)); fov = 50; }
    else if (t < 45.4) { cam.copy(LQ(9, 2.1, .9, -1.0)); look.copy(LQ(9, 0, .6, .55)); fov = 58; }
    else if (t < CAT - .1) { cam.copy(LQ(9, .9, 1.5, 2.7)); look.copy(LQ(9, .2, 1.4, 1.6)); fov = 46; }
    else { cam.copy(LQ(9, -1.2, 1.3, 3.2)); look.copy(cat2.visible ? cat2.position.clone().add(V3(0, .3, 0)) : LQ(9, -2, .4, 1)); fov = 56; }
  }
  // =================== 5: SİNEMA ===================
  if (sc === 5) {
    cin.visible = true; lights('#050305', null, .45, .35, LQ(11, 0, 6, -8), LQ(11, 0, 0, 2));
    const sx = k => -7.2 + k * 1.6 + (k > 4 ? .8 : 0), sz = r => -1.4 + r * 1.6;
    fan2.forEach((g, i) => { if (i > 19) return; const r = 1 + (i % 4), kk = (i * 7) % 10; if (r === 2 && kk === 4) return; const base = LQ(11, sx(kk), r * .3, sz(r) + .05);
      const fk = seg(t, FLEE + hash(i) * .5, FLEE + 1.6 + hash(i) * .5); const u = putS(g, base, Math.PI);
      if (fk <= 0) { seatS(u); u.aL.rotation.set(-.5, 0, 0); u.aR.rotation.set(-.5, 0, 0); if (t > FT5 + .7) noseS(u, i); }
      else { const ex = LQ(11, (hash(i * 3) - .5) * 4 + (kk < 5 ? -8.6 : 8.6), 0, 9); g.position.lerp(ex, fk); g.position.y = base.y * (1 - fk) + Math.abs(Math.sin(t * 12 + i)) * .2; g.rotation.y = Math.atan2(ex.x - base.x, ex.z - base.z); runS(u, i); } });
    place(A, 11, sx(4), .6, sz(2), Math.PI); A.sit(); A.face(t < FT5 ? 'relaxed' : t < FT5 + .6 ? 'shock' : 'sneaky'); A.armR.rotation.set(-.9, 0, 0); pop2.visible = t < ASH; pop2.position.copy(held(A, .3, .95, .45));
    if (t > USH && t < ASH) A.face('sneaky'); if (t >= ASH) { A.face('happy'); shades.visible = true; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); }
    fartFX(FT5, butt(A), 3.4, 1.1);
    const ck = sm(seg(t, CURT, CURT + .7)); scrG2.rotation.x = Math.PI / 2 * ck * ck; if (t > CURT + .6 && t < CURT + 1.1) shk = Math.max(shk, .2);
    if (t > FT5 && t < FT5 + .5) shk = Math.max(shk, .08);
    const U2 = usta; if (t > USH - .6) { const k = sm(seg(t, USH - .6, USH + .9)); place(U2, 11, .5, lerp(1.5, .6, k), lerp(5.6, sz(2), k), k < 1 ? Math.PI : -Math.PI / 2); if (k < 1) U2.walk(t, 12, .9); U2.face('angry'); talk(U2, SAY, 63.0, 'angry'); if (t > SAY) { U2.armR.rotation.set(-1.5, 0, 0); } if (t > ASH) U2.face('shock'); }
    const hA = H2(A);
    if (t < 50.5) { cam.copy(LQ(11, 0, 3.0, -6.4)); look.copy(LQ(11, 0, 1.2, 3)); fov = 60; }
    else if (t < 52.45) { cam.copy(LQ(11, 1.2, 3.4, 9.0)); look.copy(LQ(11, 0, 3.0, -8.6)); fov = 58; }
    else if (t < FLEE - .1) { cam.copy(hA).add(V3(.6, -.1, -1.5)); look.copy(hA).add(V3(0, -.2, 0)); fov = 55; }
    else if (t < CURT - .05) { cam.copy(LQ(11, 0, 3.0, -6.4)); look.copy(LQ(11, 0, 1.2, 3)); fov = 62; }
    else if (t < USH) { cam.copy(LQ(11, 1.2, 3.4, 9.0)); look.copy(LQ(11, 0, 2.2, -7)); fov = 60; }
    else if (t < ASH) { const hU = H2(U2); cam.copy(hU).add(fw(U2).multiplyScalar(1.7)).add(V3(0, -.05, 0)); look.copy(hU).add(V3(0, -.2, 0)); fov = 52; }
    else { cam.copy(hA).add(V3(.25, -.05, -1.45)); look.copy(hA).add(V3(0, -.15, 0)); fov = 50; }
  }
  FARTS.forEach(F => { if (t > F + .6 && t < F + 3.2) filt += ` sepia(${.3 * seg(t, F + .6, F + 1.2) * (1 - seg(t, F + 2.6, F + 3.2))}) hue-rotate(${25 * seg(t, F + .6, F + 1.2) * (1 - seg(t, F + 2.6, F + 3.2))}deg)`; });
