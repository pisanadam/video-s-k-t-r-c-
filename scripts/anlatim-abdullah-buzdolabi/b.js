  // --- buzdolabı ---
  const cold = IN(3.7, 23.4), inK = t < 3.7 || IN(23.4, 28.1), inS = t >= 28.1;
  mf.visible = inK; ic.visible = cold; mah.visible = inS; fr.visible = !cold;
  fr.rotation.set(0, 0, 0); frB.position.y = 0; frK.rotation.y = 0; frL.forEach(l => l.visible = false); frY.g.visible = t > 26.9; krp.visible = false; bvl.visible = false;
  if (inS) gun(); else lights(cold ? '#bfe6f8' : '#ffe2a8', null, 1.55, .9, V3(0, 9, 0), V3(0, 0, 0));
  bzDelik.visible = t > 24.75;
  if (inK) {
    fr.position.copy(mfP(-.4, 0, -2.4));
    if (t < 3.7) { bzGun.rotation.z = t; bzGun.scale.setScalar(1 + .12 * S7(8)); const k = ES(2.3, 2.75); frK.rotation.y = -1.9 * k;
      const w = ES(2.75, 3.6); aP(mfP(1.6 - 2 * ES(1.9, 2.8), .18 * w, 1.1 - 3.2 * w), IN(1.9, 2.8) ? -1.9 : t < 1.9 ? .35 : Math.PI, t < 1.9 ? 'scared' : 'happy'); if (t > 1.9) yur(12, .6); else { kl(-.3 + .2 * S7(5), -2.2 + .3 * S7(14)); for (let j = 0; j < 8; j++) { const e = (t * 1.1 + j / 8) % 1; pk(j, held(A, (hash(j) - .5) * .7, 2.0 - e * 1.3, .32), '#5ac8ff', .045, 1 - e); } }
      bvl.visible = true; bvl.position.copy(held(A, .48, .32, .1)); bvl.rotation.y = A.root.rotation.y; }
    if (t > 23.4) { const sh = t > 25.6 ? ES(25.8, 26.3) * (t < 27 ? 1 : 0) : 0; frB.position.set(S7(60) * .05 * sh, 0, 0); fr.rotation.z = S7(45) * .06 * sh; 
      if (t > 26.9) { const k = ES(27, 27.5); frL.forEach(l => { l.visible = true; }); fr.position.y = .93 * k; fr.position.z += 1.6 * ES(27.4, 28.1); frL.forEach((l, i) => l.rotation.x = t > 27.4 ? S7(16, i * 3.14) * .7 : 0); }
      const kc = t - 24.45; krp.visible = kc > -.35 && kc < 1.0; if (krp.visible) { krp.position.copy(mfP(-.4, 3.0 + Math.max(0, kc + .35) * 5.4, -2.4)); krp.rotation.y = 0; if (kc > 0) shk = .08; for (let j = 0; j < 20; j++) { const e = Math.max(0, kc - .02) , a = j * 1.3; pk(j, mfP(-.4 + Math.cos(a) * e * 2.5, 4.9 + (kc > 0 ? 1.2 * e - 5 * e * e : 9), -2.4 + Math.sin(a) * e * 2.5), j % 2 ? '#fff6e0' : '#c8a070', .12, 1); } }
      for (let j = 20; j < 34; j++) { const e = (t * .8 + hash(j)) % 1; pk(j, mfP(-1.3 + hash(j * 3) * 1.8 + (hash(j) - .5) * e, .3 + hash(j * 7) * 2.6 + e * .5, -1.6 + e * .9), '#9ccf5a', .1 + .2 * e, .5 * (1 - e)); } }
  }
  if (cold) {
    const fest = IN(11.6, 14.55), froz = t > 20.95; const dt = froz ? 20.95 : t; const z7 = (f, p = 0) => Math.sin(dt * f + p);
    dsk.visible = isn[0].visible = fest; isn.forEach((c, i) => { c.visible = fest; c.rotation.set(.55 * Math.sin(t * 1.7 + i), 0, .75 * Math.sin(t * 1.3 + i * 1.05)); }); dsk.rotation.y = t * 2; icI.visible = !fest;
    if (fest) { lights('#2a1a5a', null, .95, .8, V3(0, 9, 0), V3(0, 0, 0)); hemi.color && 0; }
    kns.forEach(g => g.visible = t > 14.5); buz.forEach(g => g.visible = false);
    yt.position.y = t < 4.8 ? 5 * (1 - ES(4.0, 4.4)) + .25 * Math.abs(Math.sin(seg(t, 4.4, 4.8) * Math.PI)) : 0;
    const bnc = i => fest ? Math.abs(S7(9, i * .8)) * .35 : 0;
    // peynir
    pyn.visible = t > 5.3; pyn.position.set(t < 7.3 ? 1.15 + 3 * (1 - ES(5.35, 6.0)) : 1.6, bnc(1) + (IN(5.35, 6) ? Math.abs(S7(16)) * .15 : 0), t < 7.3 ? .3 : -.5); pyn.rotation.set(0, t < 7.3 ? -.5 : fest ? S7(4.5) * .8 : -.2, fest ? S7(9) * .15 : 0); pyK[0].rotation.set(IN(6, 7.3) ? -1.4 + .25 * S7(18) : fest ? -2.6 + .5 * S7(9) : 0, 0, -.2); pyK[1].rotation.set(fest ? -2.6 - .5 * S7(9) : IN(6, 7.3) ? -2.6 + .3 * S7(12) : 0, 0, .2); konus(pyY, t, IN(5.8, 7.2)); if (IN(18.2, 20.95)) pyY.m.scale.y = .2;
    // yoğurtlar
    yog.forEach((g, i) => { g.visible = t > 7.3; const k = ES(7.4 + i * .15, 8.0 + i * .15); g.position.set(t < 9.4 ? 1.0 + i * .95 + 4 * (1 - k) : fest ? -3.2 + i * 2.1 : -4 + i * .9, bnc(i + 2) + (t < 9.4 ? Math.abs(S7(12, i)) * .14 : 0), t < 9.4 ? .7 : fest ? 1.2 - (i % 2) * .5 : -2.6 + (i % 2) * .5); if (t > 14.5) g.position.set(-1.7 + i * .8 - (i > 1 ? 0 : 1.2), 0, -2.2 + (i % 2) * .4); g.rotation.set(0, t < 9.4 ? -1.1 : fest ? t * (i % 2 ? 3 : -3) : .2, 0); const u = g.userData; u.k[1].rotation.set(t < 9.4 ? -1.9 : fest ? -2.7 : 0, 0, 0); u.k[0].rotation.set(fest ? -2.7 : 0, 0, 0); u.c.visible = t < 9.4; const cf = seg(t, 8.3 + i * .22, 8.75 + i * .22); u.c.position.set(.4 * (1 - cf) , .95 + Math.sin(cf * 3.14) * .8 - cf * .3, .2 + cf * (1.7 + i * .95)); if (cf >= 1) u.c.visible = false; u.c.rotation.z = t * 9; konus(u.y, t + i * .1, t < 9.4 || fest); if (IN(18.2, 20.95)) u.y.m.scale.y = .22; });
    // salatalıklar
    sal.forEach((g, i) => { g.visible = t > 9.3; g.position.set(fest ? (i ? 3.4 : -3.6) : t > 14.5 ? (i ? 4.2 : 3.5) : i ? 1.15 : -1.15, bnc(i + 5), fest ? -1.4 : t > 14.5 ? -.6 - i : 1.4); g.rotation.set(0, fest ? S7(4, i) : t > 14.5 ? -.5 : 0, fest ? S7(9, i) * .2 : 0); const u = g.userData; u.k[1].rotation.set(t < 11.6 ? -2.7 : fest ? -2.6 + .4 * S7(9) : 0, 0, t < 11.6 ? -.5 : 0); u.k[0].rotation.set(fest ? -2.6 - .4 * S7(9) : 0, 0, 0); if (IN(18.2, 20.95)) u.y.m.scale.y = .22; });
    // Abdullah
    if (t < 5.35) { aP(icP(-1.0, 0, -.4), .1, t < 4.6 ? 'shock' : 'happy'); kl(-2.6 * ES(4.4, 4.7), -2.6 * ES(4.4, 4.7), .3); if (t > 4.6) A.root.position.y += Math.abs(S7(10)) * .15; }
    else if (t < 7.35) { aP(icP(-.15, 0, .3), .75, 'happy'); kl(-.2, IN(6, 7.3) ? -1.4 + .25 * S7(18) : -.2); }
    else if (t < 9.4) { aP(icP(-1.0, 0, .7), 1.35, 'sneaky'); kl(-1.3, -1.3, .1); }
    else if (t < 11.6) { aP(icP(0, 0, -.6), 0, 'relaxed'); A.root.position.y += .0; kl(-2.9, -2.9, .5); }
    else if (t < 14.55) { aP(icP(0, Math.abs(S7(9)) * .3, .5), S7(2.2) * 1.2, 'happy'); const s = S7(9); kl(-2.6 + s * .5, -1.3 - s, .3); A.body.rotation.z = s * .15; A.legL.rotation.x = Math.max(0, s) * -.8; A.legR.rotation.x = Math.max(0, -s) * -.8; }
    else { aP(icP(.2, 0, .3), IN(17, 23.4) ? 2.5 - 2.5 * 0 : .2, t < 16.2 ? 'happy' : t < FART ? 'scared' : froz ? 'shock' : 'relaxed'); if (t < 16.2) { A.root.rotation.y = .2; kl(-1.9 + .5 * z7(18), -1.9 + .5 * z7(18, 1.5), .1); } else if (t < FART) { A.root.rotation.y = .2 + 0; kl(-.7, -.7, -.35); A.body.scale.set(1.08 + .05 * S7(38), 1, 1.25 + .06 * S7(38)); A.root.position.x += S7(50) * .02; } else { A.root.rotation.y = .2 - 1.7 * ES(FART - .1, FART + .15); A.body.rotation.x = .22; kl(-.5, -.5, .5); if (t < 19.6) A.root.position.y += .15 + .06 * S7(40); } }
    if (t > FART && t < 20.9) osur(3.4, 1.2);
    if (IN(18.4, 20.95)) for (let i = 0; i < 4; i++) yog[i].position.x += S7(40, i) * .05;
    if (froz) { const kb = ES(20.95, 21.4); lights('#a8f0b0', null, 1.45, .8, V3(0, 9, 0), V3(0, 0, 0)); const put = (g, p, w, h, d) => { g.visible = true; g.position.set(p.x, p.y + h * kb / 2, p.z); g.scale.set(w, Math.max(.01, h * kb), d); }; put(buz[0], pyn.position, 1.5, 1.8, 1.2); yog.forEach((g, i) => put(buz[1 + i], g.position, .95, 1.2, .9)); sal.forEach((g, i) => put(buz[5 + i], g.position, .9, 2.4, .9)); pyn.scale.setScalar(1); for (let j = 0; j < 30; j++) { const e = (t * .5 + hash(j)) % 1; pk(j, icP((hash(j * 3) - .5) * 8, 4.5 * (1 - e), (hash(j * 5) - .5) * 5), '#d0ffd0', .05, 1 - e); }
      krp.visible = t > 21.6; krp.position.copy(icP(-1.6, .6 + 0 * t, 1.4)); if (t > 22.6) krp.position.add(V3(S7(60) * .04, S7(70) * .03 + 3.5 * seg(t, 23.1, 23.4) ** 2, 0)); krp.rotation.y = .4; krA.visible = t > 22.6; } }
  krA.visible = t > 22.6; krA.scale.set(1, 1 + .3 * S7(50), 1);
  if (inS) {
    const run = seg(t, 28.1, 30.6); const x = t < 32.25 ? -11 + 13.5 * run + (t > 30.6 ? 0 : 0) : 2.5; fr.position.copy(st(x, .95 + (t < 30.6 ? Math.abs(S7(16)) * .14 : 0), 1.2)); fr.rotation.y = t < 30.6 ? 1.35 : 1.35 - 1.5 * ES(30.6, 31); frL.forEach((l, i) => { l.visible = true; l.rotation.x = t < 30.6 ? S7(16, i * 3.14) * .9 : 0; }); fr.rotation.z = t < 30.6 ? S7(8) * .08 : 0;
    frK.rotation.y = -2.2 * ES(30.7, 31.2); if (t < 30.7) frK.rotation.y = -.25 - .2 * Math.abs(S7(8)); frY.m.scale.y = .2;
    if (t > 30.7) { aP(st(2.42, 1.12, 1.35), fr.rotation.y, t < SAY ? 'scared' : 'sneaky'); kl(-.2, -.2); }
    const u = putS(mom, st(-14 + 17.7 * ES(28.6, 31.1), 0, 3.4 + .8 * ES(30, 31.1)), 1.57); if (t < 31.1) { kos(u); u.aL.rotation.set(-2.6, 0, .3); u.aR.rotation.set(-2.6, 0, -.3); agz(u); } else { mom.rotation.y = -2.75; if (t > SAY && t < ASH - .2) { agz(u); u.aR.rotation.set(-1.5 - .25 * blink(5), 0, 0); u.aL.rotation.set(0, 0, -.6); } }
    [0, 1, 2].forEach(i => { const g = stud[i]; const v = putS(g, st(-3 + i * 2.6, 0, -.9 - i * .3), .5); if (t < 30.6) eller(v); agz(v, false); });
    for (let j = 0; j < 14; j++) if (t < 30.6) { const e = (t * 1.6 + j / 14) % 1; pk(j, st(x - e * 3, .2 + hash(j) * 2 + e * .6, 1.2 + (hash(j * 3) - .5)), '#9ccf5a', .15 + e * .25, .6 * (1 - e)); }
  }
  // kamera
  if (inK) cek(mfP, [[1.9, [2.2, 1.7, 5.0], [.6, 1.4, -1], 52], [3.7, [2.6, 2.1, 3.6], [-.5, 1.4, -2], 56], [25.7, [2.4, 1.6, 3.8], [-.4, 3.1, -2.4], 62], [28.1, [1.6, 1.6, 4.4], [-.4, 1.8, -2], 56]]);
  else if (cold) cek(icP, [[5.35, [.6, 1.9, 3.6], [-1.7, 1.0, -.8], 54], [7.35, [.8, 1.5, 3.9], [.5, 1.1, .2], 48], [9.35, [.9, 1.9, 5.0], [.8, .8, .4], 52], [11.6, [0, 1.6, 5.6], [0, 1.5, 0], 50], [14.55, [0, 2.4, 7.2], [0, 1.7, 0], 58], [16.2, [1.2, 1.7, 3.6], [.8, 1.1, -.4], 52], [FART, [.5, 1.7, 2.5], [.25, 1.35, .3], 52, .12], [20.95, [-.5, 2.4, 6.6], [.3, 1.1, -.5], 58], [22.6, [0, 2.3, 6.4], [0, 1.2, -.6], 56], [99, [-1.0, 1.0, 3.9], [-1.6, .9, 1.2], 55]], 3.7);
  else if (t < 30.6) { const x = fr.position.x - SNX; cam.copy(st(x + 4.4, 1.9, -4.6)); look.copy(st(x - 1.2, 1.7, 1)); fov = 56; }
  else if (t < SAY) { cam.copy(st(2.6, 2.1, 6.6)); cam.copy(st(1.0, 2.2, 7.2)); look.copy(st(1.4, 1.5, .8)); fov = 50; }
  else if (t < ASH) yakinS(mom);
  else { yakinC(A, 1.75); }
  fin();
