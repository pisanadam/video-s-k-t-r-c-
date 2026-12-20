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
  clG.visible = true; lights('#e8e0c8', null, 1.0, .7, C3(-10, 12, 6), C3(0, 0, 0)); clkH.rotation.z = -Math.floor(t) * .3; exB2.visible = true;
  deskG.forEach(g => { g.visible = true; g.position.set(SNX + g.userData.x, 0, g.userData.z); g.rotation.set(0, 0, 0); }); aSeat.forEach(m => m.visible = true);
  const bnc2 = x => x < .7 ? (x / .7) * (x / .7) : 1 - .12 * Math.sin((x - .7) / .3 * Math.PI);
  const wk = sm(seg(t, WAK, WAK + .8));
  let si = 0; const str2 = (p, n) => { for (let k = 0; k < n && si < 46; k++, si++) { const a = t * 6 + k * 2.1; pk(si, p.clone().add(V3(Math.cos(a) * .28, .25, Math.sin(a) * .28)), '#ffe14a', .07, 1); } };
  // öğrenciler
  stud.forEach((g, i) => { const [x, z] = SPOS[i]; const u = putS(g, V3(SNX + x, -.3, z), Math.PI); seatS(u); const ph = i * .7;
    const T0 = FTM.ft[i];
    if (t < T0) { u.hd.rotation.x = .3; u.aR.rotation.set(-1.0 + .08 * Math.sin(t * 9 + ph), 0, 0); u.aL.rotation.set(-.8, 0, 0);
      if (t > FART + .3) { noseS(u, i); u.hd.rotation.x = 0; u.mo.scale.set(u.ms.x * .6, u.ms.y * 2, u.ms.z); g.rotation.z = Math.sin(t * 12 + i) * .04; } }
    else { const k = bnc2(seg(t, T0, T0 + .5)); const sd = (i % 2 ? 1 : -1); g.rotation.x = 1.0 * k; g.rotation.z = sd * .25 * k; g.position.y = -.3 + .1 * k; u.aL.rotation.set(-2.4 * k, 0, .5 * k); u.aR.rotation.set(-2.4 * k, 0, -.5 * k); u.hd.rotation.set(.3 * k, 0, sd * .3 * k); u.mo.scale.set(u.ms.x * .8, u.ms.y * 4, u.ms.z);
      if (t < T0 + 2.4 && t < WAK) { g.updateMatrixWorld(true); str2(g.localToWorld(V3(0, 1.45, 0)), i === FTM.fk ? 3 : 2); } } });
  // Abdullah
  A.root.visible = true; A.root.rotation.order = 'YXZ'; const seatP = C3(-.9, 0, 1.0), stP = C3(-.25, 0, 1.0);
  if (t < ALN) { A.root.position.copy(seatP); A.root.rotation.y = Math.PI; A.sit(); A.face('happy'); A.head.rotation.x = .25; A.armR.rotation.set(-1.0 + .08 * Math.sin(t * 9), 0, 0); A.armL.rotation.set(-.8, 0, 0);
    if (t > GURL - .1 && t < FART) { const k = seg(t, GURL, FART); A.face(t < 5.6 ? 'shock' : 'scared'); A.head.rotation.x = 0; A.body.scale.set(1 + .1 * k + .03 * Math.sin(t * 40), 1, 1 + .15 * k); A.armL.rotation.set(-.5, 0, .1); A.armR.rotation.set(-.5, 0, -.1); if (t > 5.7) A.root.position.y += .03 * Math.sin(t * 50); }
    else if (t > FART && t < FA1 - .3) { A.face(t < FART + 1 ? 'shock' : 'sneaky'); A.head.rotation.x = 0; if (t < FART + .8) A.root.position.y += Math.abs(Math.sin(t * 30)) * .06; }
    else if (t > FA1 - .3) { A.face(t > DOMI ? 'scared' : 'shock'); A.head.rotation.x = 0; A.head.rotation.y = Math.sin(t * 2.5) * .5; } }
  else { A.root.position.copy(seatP.clone().lerp(stP, sm(seg(t, ALN, ALN + .5)))); A.face('sneaky');
    if (t < WAK) { A.root.rotation.y = Math.PI + Math.sin((t - ALN) * 2) * 1.2; A.armL.rotation.set(0, 0, .4); A.armR.rotation.set(0, 0, -.4); A.head.rotation.y = Math.sin(t * 4) * .3; }
    else { A.root.rotation.y = -2.09; if (t > ASH) { A.face('happy'); shades.visible = true; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); A.head.rotation.x = .2 * Math.max(0, Math.sin(t * Math.PI * 2)); } } }
  if (!(t > GURL - .1 && t < FART)) A.body.scale.set(1, 1, 1);
  const bt = butt(A), hA = H2(A), fA = fw(A); fartFX(FART, bt, 4.5, 1);
  // hoca
  const H = hoca; H.root.visible = true; H.root.rotation.order = 'YXZ'; const hP0 = C3(-2.4, 0, -4.2), hP1 = C3(-6.4, 0, -2.6);
  if (t < HRN) { H.root.position.copy(hP0); H.root.rotation.y = .7; H.face('angry'); H.armL.rotation.set(-.3, 0, .2); H.armR.rotation.set(-.3, 0, -.2);
    if (t > FART + .3) { H.face('scared'); nose(H); }
    if (t > DOMI) { H.face('shock'); H.armR.rotation.set(-2.6, 0, -.3); } }
  else if (t < HFT) { walkTo(H, hP0, hP1, HRN, HRN + 1.4, -Math.PI / 2); H.face('scared'); nose(H); if (t > HRN + 1.4) { H.armR.rotation.set(-2.4, 0, 0); } }
  else { H.root.position.copy(hP1); H.root.rotation.y = -Math.PI / 2 + (Math.PI / 2 + 1.05) * wk; const k = bnc2(seg(t, HFT, HFT + .55)) * (1 - wk); H.root.rotation.x = -1.45 * k; H.root.position.y = .12 * k; H.face(t < WAK ? 'scared' : 'happy'); H.armL.rotation.set(-2.6 * k, 0, .5 * k); H.armR.rotation.set(-2.6 * k, 0, -.5 * k);
    if (t > HFT + .5 && t < WAK) { H.root.updateMatrixWorld(true); str2(H.headPos(), 3); }
    if (t > SAY) { talk(H, SAY, 31.8, 'happy'); H.armR.rotation.set(-1.6 - (Math.floor(t * 6) % 2) * .3, 0, 0); } }
  H.root.updateMatrixWorld(true); const hH = H2(H), fH = fw(H);
  // müdür
  const M = usta; door.rotation.y = -1.5 * sm(seg(t, MUDR, MUDR + .5));
  if (t > MUDR) { M.root.visible = true; M.root.rotation.order = 'YXZ'; M.root.position.copy(C3(6.9, 0, -3.7)); dkD.visible = true; M.root.rotation.y = -Math.PI / 2; M.face('happy'); const k = bnc2(seg(t, MFT, MFT + .55)); M.root.rotation.x = 1.45 * k; M.root.position.y = .12 * k;
    if (t < MFT) { M.face(t < MUDR + .8 ? 'happy' : 'shock'); M.armR.rotation.set(-1.8, 0, 0); } else { M.face('scared'); M.armL.rotation.set(-2.6 * k, 0, .5); M.armR.rotation.set(-2.6 * k, 0, -.5); if (t < WAK + 3) { M.root.updateMatrixWorld(true); str2(M.headPos(), 3); } } }
  // kamera
  if (t < 3.3) { const p = t * .12; cam.copy(C3(3.4 - p, 2.5, -3.4 + p)); look.copy(C3(-.5, .9, 1.4)); fov = 58; }
  else if (t < 5.8) { const z = sm(seg(t, GURL, GURL + .3)); cam.copy(hA).add(V3(.3, -.3, -1.6 + .5 * z)); look.copy(hA).add(V3(0, -.5 - .15 * z, 0)); fov = 50; }
  else if (t < 9.5) { cam.copy(C3(1.9, 2.0, -.9)); look.copy(C3(-.9, .8, 1.0)); fov = 58; }
  else if (t < 12.2) { const g = stud[FTM.fk]; g.updateMatrixWorld(true); const hp = g.localToWorld(V3(0, 1.3, 0)); const sx = SPOS[FTM.fk][0], sz = SPOS[FTM.fk][1]; cam.copy(C3(sx + .9, 1.75, sz - 1.9)); look.copy(C3(sx, .85, sz + .3 * sm(seg(t, FA1, FA1 + .5)))); fov = 52; }
  else if (t < 14.0) { cam.copy(C3(.2, 2.2, -.8)); look.copy(C3(-.3, .8, 3.6)); fov = 60; }
  else if (t < 17.0) { const p = (t - 14) * .15; cam.copy(C3(-p, 4.2, -4.8)); look.copy(C3(0, .4, 1.4)); fov = 66; }
  else if (t < 20.6) { const hp = H.root.position.clone().add(V3(.6 * sm(seg(t, HFT, HFT + .5)), 1.0 - .7 * sm(seg(t, HFT, HFT + .5)), 0)); cam.copy(hp).add(V3(-.6, 2.4, 1.3)); look.copy(hp); fov = 56; }
  else if (t < 23.2) { cam.copy(C3(5.3, 2.4, -1.3)); look.copy(C3(6.9 - 1.0 * sm(seg(t, MFT, MFT + .5)), 1.1 - .7 * sm(seg(t, MFT, MFT + .5)), -3.7)); fov = 54; }
  else if (t < WAK) { const a = (t - ALN) * .5; cam.copy(C3(-.25 + Math.sin(a) * 4.6, 2.8, 1.0 + Math.cos(a) * 4.6)); look.copy(C3(-.25, .8, 1.0)); fov = 62; }
  else if (t < SAY) { cam.copy(C3(-4.0, 1.6, -.6)); look.copy(C3(-6.2, .9, -2.6)); fov = 56; }
  else if (t < ASH) { cam.copy(hH).add(fH.clone().multiplyScalar(1.9)).add(V3(0, -.35, 0)); look.copy(hH).add(V3(0, -.45, 0)); fov = 52; }
  else { cam.copy(hA).add(fA.clone().multiplyScalar(1.45)).add(V3(0, -.3, 0)); look.copy(hA).add(V3(0, -.4, 0)); fov = 50; }
  if (t > FART && t < FART + .6) shk = Math.max(shk, .12);
  [FA1, FA2, HFT, MFT].forEach(F => { if (t > F + .25 && t < F + .45) shk = Math.max(shk, .06); });
  if (t > FART + .5 && t < WAK) filt += ` sepia(${.25 * seg(t, FART + .5, FART + 1.2)}) hue-rotate(${20 * seg(t, FART + .5, FART + 1.2)}deg)`;
