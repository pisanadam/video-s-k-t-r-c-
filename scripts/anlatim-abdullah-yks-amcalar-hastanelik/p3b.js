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
  const bnY = x => x < .7 ? (x / .7) * (x / .7) : 1 - .12 * Math.sin((x - .7) / .3 * Math.PI);
  const scY = t < YAMB ? 0 : t < YWRD ? 1 : 2;
  A.root.visible = true; A.root.rotation.order = 'YXZ'; let hA, fA, hH, fH; let si = 0;
  const strY = (p, n) => { for (let k = 0; k < n && si < 46; k++, si++) { const a = t * 6 + k * 2.1; pk(si, p.clone().add(V3(Math.cos(a) * .3, .3, Math.sin(a) * .3)), '#ffe14a', .07, 1); } };
  AMX.forEach(c => { c.band.visible = false; c.cast.visible = false; c.mus.scale.set(.36, .08, .05); c.mus.rotation.set(0, 0, 0); });
  glsG.visible = scY === 0; calcG.visible = scY === 0 && t < FART;
  if (scY === 0) {
    clG.visible = true; lights('#e8e0c8', null, 1.0, .7, C3(-10, 12, 6), C3(0, 0, 0)); clkH.rotation.z = -Math.floor(t) * .3; ykB.visible = true;
    deskG.forEach(g => { g.visible = true; g.position.set(SNX + g.userData.x, 0, g.userData.z); g.rotation.set(0, 0, 0); }); aSeat.forEach(m => m.visible = true);
    // amcalar
    const seats = SPOS.map(([x, z]) => [x, z]).sort((a, b) => Math.hypot(a[0] + .9, a[1] - 1.0) - Math.hypot(b[0] + .9, b[1] - 1.0)).slice(0, 8);
    AMX.forEach((c, i) => { const [x, z] = seats[i]; c.root.visible = true; c.root.rotation.order = 'YXZ'; c.root.position.copy(C3(x, 0, z)); c.root.rotation.y = Math.PI; c.sit(); c.face('relaxed'); c.armL.rotation.set(-.9, 0, 0); c.armR.rotation.set(-1.0 + .06 * Math.sin(t * 8 + i), 0, 0); c.head.rotation.x = .2;
      if (i === 0 && t < YBAS) { c.armR.rotation.set(-1.25, 0, 0); c.head.rotation.x = .3; c.face(t > YCALC && t < YGLS ? 'happy' : 'relaxed'); }
      if (i === 1 && t > YGLS - .2 && t < YBAS) { c.face('scared'); c.head.rotation.set(0, Math.sin(t * 5) * .5, 0); c.armL.rotation.set(-.4 + .3 * Math.sin(t * 9), 0, .4); c.armR.rotation.set(-.4 - .3 * Math.sin(t * 9), 0, -.4); }
      if (i === 3 && t > YOTZ && t < YCALC) { c.face('talk'); c.armL.rotation.set(-2.6, 0, .3); c.head.rotation.x = -.2; }
      if (t > FART && t < YFNT + i * .15) { c.face(t < FART + .8 ? 'shock' : 'scared'); c.head.rotation.x = 0; nose(c); if (t > YMUS - .2) { const k = sm(seg(t, YMUS - .2, YMUS + .2)); c.mus.scale.set(.36 * (1 + .22 * k), .08 * (1 + 1.0 * k), .05); c.mus.rotation.z = .1 * Math.sin(t * 40 + i) * k; c.face('shock'); c.armL.rotation.set(-.3, 0, .4); } }
      const ft = YFNT + i * .15; if (t > ft) { const k = bnY(seg(t, ft, ft + .5)); c.root.rotation.x = -1.0 * k; c.face('scared'); c.mus.scale.set(.44, .16, .05); c.armL.rotation.set(-2.6 * k, 0, .5 * k); c.armR.rotation.set(-2.6 * k, 0, -.5 * k); c.head.rotation.x = -.3 * k; c.root.updateMatrixWorld(true); strY(c.headPos(), 2); }
      // diş
      if (t > YTTH && t < YTTH + 1.4) { const e = t - YTTH, m = tthP[i]; if (e < .02) {} c.root.updateMatrixWorld(true); const h0 = c.head.localToWorld(V3(0, .12, .3)); m.visible = true; m.position.copy(h0).add(V3(Math.sin(i * 2.3) * e * 1.2, e * 3.2 - 4.9 * e * e, -e * 2.0)); m.rotation.set(e * 14 + i, e * 9, 0); } });
    stud.forEach(g => g.visible = false);
    // Abdullah
    const p0 = C3(6.6, 0, -3.4), p1 = C3(-.25, 0, 1.0), seatP = C3(-.9, 0, 1.0);
    if (t < 3.6) { walkTo(A, p0, p1, .3, 3.6, Math.PI); A.face('happy'); }
    else { A.root.position.copy(p1.clone().lerp(seatP, sm(seg(t, 3.6, 4.0)))); A.root.rotation.y = Math.PI; if (t > 4.0) A.sit(); A.face('happy');
      if (t < YOTZ) { A.head.rotation.y = Math.sin((t - 4) * 2.2) * .8; if (t > 5.6) A.face('shock'); }
      else if (t < FART - 1.4) { A.armR.rotation.set(-1.0 + .06 * Math.sin(t * 8), 0, 0); A.armL.rotation.set(-.9, 0, 0); A.head.rotation.x = .2; A.face(t > YBAS ? 'happy' : 'sneaky'); }
      else if (t < FART + 1) { A.face(t < FART ? 'scared' : 'shock'); A.root.position.y += .03 * Math.sin(t * 50); A.body.scale.set(1.08, 1, 1.12); }
      else A.face(t > YFNT ? 'scared' : 'sneaky'); }
    if (t < FART - 1.4 || t > FART + 1) A.body.scale.set(1, 1, 1);
    const bt = butt(A); hA = H2(A); fA = fw(A); fartFX(FART, bt, 4.5, 1);
    // gözetmen
    const H = hoca; H.root.visible = true; H.root.rotation.order = 'YXZ'; H.root.position.copy(C3(1.8, 0, -4.3)); H.root.rotation.y = -.3; H.face('angry'); H.armR.rotation.set(-.3, 0, 0);
    if (t > YBAS - .3 && t < YBAS + 1.2) { talk(H, YBAS - .2, YBAS + 1, 'angry'); H.armR.rotation.set(-2.7, 0, 0); }
    if (t > FART + .3) { H.face('scared'); nose(H); } const hf = YFNT + 1.3; if (t > hf) { const k = bnY(seg(t, hf, hf + .5)); H.root.rotation.x = -1.4 * k; H.root.position.y = .12 * k; H.root.updateMatrixWorld(true); strY(H.headPos(), 3); }
    H.root.updateMatrixWorld(true); hH = H2(H); fH = fw(H);
    const amH = i => { AMX[i].root.updateMatrixWorld(true); return H2(AMX[i]); };
    if (t < YIN) { cam.copy(C3(4.6, 2.6, -4.6)); look.copy(C3(1.5, .9, -.8)); fov = 58; }
    else if (t < YLOOK) { cam.copy(A.root.position).add(V3(1.6, 2.0, -2.4)); look.copy(hA).add(V3(0, -.6, 0)); fov = 56; }
    else if (t < 6.2) { const a = Math.sin((t - 4) * 2.2) * .9; cam.copy(hA).add(V3(0, -.25, 0)); look.copy(cam).add(V3(Math.sin(a) * 3, -.5, -Math.cos(a) * 3)); fov = 64; }
    else if (t < YOTZ - .3) { cam.copy(hA).add(V3(.3, -.3, -1.5)); look.copy(hA).add(V3(0, -.42, 0)); fov = 50; }
    else if (t < 10.6) { const p = (t - 7.7) * .2; cam.copy(C3(-p, 2.3, -3.6)); look.copy(C3(-.6, .8, 1.8)); fov = 58; }
    else if (t < 12.9) { const h = amH(0); cam.copy(h).add(V3(.45, -.4, -1.5)); look.copy(h).add(V3(0, -.65, 0)); fov = 52; }
    else if (t < 16.4) { const h = amH(1), z = sm(seg(t, YKAF, YKAF + .4)); cam.copy(h).add(V3(.4, -.35 + .5 * z, -1.6 + .3 * z)); look.copy(h).add(V3(0, -.45 + .35 * z, 0)); fov = 52; }
    else if (t < 17.9) { cam.copy(hH).add(fH.clone().multiplyScalar(1.9)).add(V3(0, -.35, 0)); look.copy(hH).add(V3(0, -.45, 0)); fov = 52; }
    else if (t < 19.6) { cam.copy(C3(3.4, 2.5, -3.4)); look.copy(C3(-.5, .9, 1.4)); fov = 58; }
    else if (t < FART - .1) { cam.copy(hA).add(V3(.3, -.3, -1.5)); look.copy(hA).add(V3(0, -.42, 0)); fov = 50; }
    else if (t < 24.2) { cam.copy(C3(3.4, 2.5, -3.4)); look.copy(C3(-.5, .9, 1.4)); fov = 60; }
    else if (t < 26.4) { let fi = 0; AMX.forEach((c, i) => { if (c.root.position.z < AMX[fi].root.position.z) fi = i; }); const h = amH(fi); cam.copy(h).add(V3(.4, -.3, -1.3)); look.copy(h).add(V3(0, -.42, 0)); fov = 50; }
    else if (t < 28.2) { cam.copy(C3(.2, 2.2, -3.0)); look.copy(C3(-.6, 1.3, 1.4)); fov = 62; }
    else { cam.copy(C3(0, 4.2, -4.8)); look.copy(C3(-.5, .4, 1.4)); fov = 64; }
    if (t > FART && t < FART + .6) shk = Math.max(shk, .12); if (t > YMUS && t < YMUS + .3) shk = Math.max(shk, .05);
    if (t > FART + .5) filt += ` sepia(${.25 * seg(t, FART + .5, FART + 1.2)}) hue-rotate(${20 * seg(t, FART + .5, FART + 1.2)}deg)`;
  } else if (scY === 1) {
    hos.visible = true; lights('#cfeaff', null, 1.0, .8, LQ(8, -6, 12, 8), LQ(8, 0, 0, 0)); scene.fog = fogS;
    const bl = Math.floor(t * 6) % 2; amL2[0].material.color.set(bl ? '#ff2020' : '#550000'); amL2[1].material.color.set(bl ? '#0a1a55' : '#2060ff');
    const ka = sm(seg(t, YAMB, YAMB + 1.8)); amb2.visible = true; amb2.position.copy(LQ(8, -22 + 18.0 * ka, 0, 1.5)); amb2.rotation.set(0, -Math.PI / 2, 0);
    const kb = sm(seg(t, YAMB + .5, YAMB + 2.3)); ykAmb2.visible = true; ykAmb2.position.copy(LQ(8, 22 - 16.5 * kb, 0, 2.5)); ykAmb2.rotation.set(0, Math.PI / 2, 0);
    strc.forEach((g, i) => { const t0 = YAMB + 2.2 + i * .35; const sx = i % 2 ? 1.0 : -1.0, k = sm(seg(t, t0, t0 + 1.9)); g.visible = t > t0 - .3; g.position.copy(LQ(8, sx * (1 - k * .3) + (i < 2 ? 0 : sx * .5), 0, 1.0 - 4.3 * k)); g.rotation.set(0, 0, 0);
      const c = AMX[i]; if (g.visible) { c.root.visible = true; c.root.rotation.order = 'YXZ'; c.root.position.copy(g.position).add(V3(0, .9, .95)); c.root.rotation.set(-Math.PI / 2, Math.PI, 0); c.face('scared'); c.mus.scale.set(.44, .16, .05); c.root.updateMatrixWorld(true); strY(c.headPos(), 2); } });
    A.root.position.copy(LQ(8, 5.0, 0, 3.0)); A.root.rotation.y = -2.3; A.face('sneaky'); hA = H2(A); fA = fw(A);
    if (t < 33.0) { cam.copy(LQ(8, 1.3, 3.2, 9.5)); look.copy(LQ(8, 0, 1.4, 0)); fov = 56; }
    else { cam.copy(LQ(8, .3, 3.4, 7.8)); look.copy(LQ(8, 0, .8, -1.8)); fov = 56; }
  } else {
    wd.visible = true; lights('#eef6f2', null, 1.0, .7, LQ(17, -3, 6, 4), LQ(17, 0, 0, -2)); scene.fog = null;
    [-3.6, -1.2, 1.2, 3.6].forEach((x, i) => { const c = AMX[i]; c.root.visible = true; c.root.rotation.order = 'YXZ'; c.root.position.copy(LQ(17, x, .72, -1.6)); c.root.rotation.set(-Math.PI / 2, 0, 0); c.band.visible = true; c.face(i % 2 ? 'scared' : 'relaxed'); c.mus.scale.set(.44, .16, .05);
      if (i === 1) { c.cast.visible = true; c.legL.rotation.x = 1.0; } c.armL.rotation.set(0, 0, .2); c.armR.rotation.set(0, 0, -.2); if (i === 2) c.armR.rotation.set(-.4 + .3 * Math.sin(t * 3), 0, -.2);
      const tw = tthP[i]; if (i === 3) { tw.visible = true; tw.position.copy(LQ(17, x + .6, .66, -.5)); tw.rotation.set(0, .3, 0); } });
    const D = doc; D.root.visible = true; D.root.rotation.order = 'YXZ'; D.root.position.copy(LQ(17, -.2, 0, .9)); D.root.rotation.y = .9; D.armL.rotation.set(-.6, 0, .2);
    A.root.position.copy(LQ(17, 1.5, 0, 1.9)); A.root.rotation.y = -2.0;
    if (t < SAY) { D.face('shock'); A.face('sneaky'); A.head.rotation.y = Math.sin(t * 2) * .4; }
    else { talk(D, SAY, 41.3, 'angry'); D.armR.rotation.set(-1.6 - (Math.floor(t * 6) % 2) * .3, 0, 0); A.face('sneaky'); }
    if (t > ASH) { A.face('happy'); shades.visible = true; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); A.head.rotation.x = .2 * Math.max(0, Math.sin(t * Math.PI * 2)); }
    D.root.updateMatrixWorld(true); hH = H2(D); fH = fw(D); hA = H2(A); fA = fw(A);
    if (t < SAY - .2) { const p = (t - YWRD) * .25; cam.copy(LQ(17, -p, 2.6, 5.0)); look.copy(LQ(17, 0, .8, -1.6)); fov = 60; }
    else if (t < ASH) { cam.copy(hH).add(fH.clone().multiplyScalar(1.9)).add(V3(0, -.35, 0)); look.copy(hH).add(V3(0, -.45, 0)); fov = 52; }
    else { cam.copy(hA).add(fA.clone().multiplyScalar(1.45)).add(V3(0, -.3, 0)); look.copy(hA).add(V3(0, -.4, 0)); fov = 50; }
  }
