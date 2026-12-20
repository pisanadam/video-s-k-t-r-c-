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
  const s67 = (c, k = 0, sp = 11) => { const s = Math.sin(t * sp + k); c.armL.rotation.set(-1.25 + .4 * s, 0, .15); c.armR.rotation.set(-1.25 - .4 * s, 0, -.15); c.head.rotation.z = .12 * s; };
  const sceneN = t < CLS ? 0 : t < KAN ? 1 : 2;
  A.root.visible = true; A.root.rotation.order = 'YXZ';
  let hA, fA;
  if (sceneN === 0) {
    hom.visible = true; lights('#ffe8c8', null, .9, .6, LQ(9, -2, 4.5, -2), LQ(9, 0, 0, 2)); calP.material = calM[0];
    flw.forEach(([sg]) => sg.visible = false); tblG.children.forEach(m => { if (m.geometry && m.geometry.type === 'CylinderGeometry' && m.geometry.parameters.radiusTop === .1) m.visible = false; });
    A.root.position.copy(LQ(9, 1.4, 0, .9)); A.root.rotation.y = .6; A.face('happy');
    if (t < SIX - .1) { const k = sm(seg(t, .3, 1.3)) * (1 - sm(seg(t, 2.2, 2.9))); A.face(t < 1.6 ? 'sneaky' : 'happy'); A.armL.rotation.set(-2.9 * k, 0, .3 * k); A.armR.rotation.set(-2.9 * k, 0, -.3 * k); A.head.rotation.x = -.3 * k; }
    else { s67(A); A.face(Math.floor(t * 7) % 2 ? 'talk' : 'happy'); A.root.position.y += Math.abs(Math.sin(t * 11)) * .05; }
    hA = H2(A); fA = fw(A);
    if (t < SIX - .1) { cam.copy(LQ(9, 2.8, 2.4, 4.2)); look.copy(LQ(9, .9, .9, 1.0)); fov = 56; }
    else { const z = sm(seg(t, SIX - .1, SIX + .3)); cam.copy(hA).add(fA.clone().multiplyScalar(1.6 - .4 * z)).add(V3(0, -.3, 0)); look.copy(hA).add(V3(0, -.45, 0)); fov = 55 - 12 * z; if (t > 4.4) filt += ` brightness(${1 + 2 * seg(t, 4.4, 5.4)})`; }
  } else if (sceneN === 1) {
    clG.visible = true; lights('#e8e0c8', null, 1.0, .7, C3(-10, 12, 6), C3(0, 0, 0)); clkH.rotation.z = -Math.floor(t) * .3;
    deskG.forEach(g => { g.visible = true; g.position.set(SNX + g.userData.x, 0, g.userData.z); g.rotation.set(0, 0, 0); }); aSeat.forEach(m => m.visible = true);
    brd67.forEach((m, i) => m.visible = i === (t < ANS + .2 ? 0 : t < ALL ? 1 : 2));
    const all67 = t > 13.4;
    stud.forEach((g, i) => { const [x, z] = SPOS[i]; const u = putS(g, V3(SNX + x, -.3, z), Math.PI); seatS(u); u.aL.rotation.set(-.7, 0, 0); u.aR.rotation.set(-.9, 0, 0);
      if (t > ANS + .3 && t < ALL) { u.mo.scale.set(u.ms.x * 1.5, u.ms.y * 3, u.ms.z); u.hd.rotation.x = -.2; }
      if (all67) { const s = Math.sin(t * 11 + i); u.aL.rotation.set(-1.25 + .4 * s, 0, 0); u.aR.rotation.set(-1.25 - .4 * s, 0, 0); u.hd.rotation.z = .12 * s; } });
    A.root.position.copy(C3(-.9, 0, 1.0)); A.root.rotation.y = Math.PI; A.sit(); A.face('happy'); A.armL.rotation.set(-.7, 0, 0); A.armR.rotation.set(-.9, 0, 0);
    if (t > ANS - .2 && t < ANS + 1.4) { s67(A); talk(A, ANS - .1, ANS + .7, 'sneaky'); } else if (all67) { s67(A, 1); A.face('happy'); }
    hA = H2(A); fA = fw(A);
    const H = hoca; H.root.visible = true; H.root.rotation.order = 'YXZ'; H.root.position.copy(C3(-2.4, 0, -4.2)); H.root.rotation.y = .7;
    if (t < ANS) { talk(H, ASK, 8.4, 'happy'); H.armR.rotation.set(-1.6 - (Math.floor(t * 6) % 2) * .3, -.6, 0); }
    else if (t < 13.4) { H.face('shock'); H.armL.rotation.set(-2.6, 0, .3); H.armR.rotation.set(-2.6, 0, -.3); }
    else { H.face('happy'); s67(H, 2); }
    H.root.updateMatrixWorld(true); const hH = H2(H), fH = fw(H);
    if (t < 7.0) { cam.copy(hH).add(fH.clone().multiplyScalar(1.9)).add(V3(0, -.35, 0)); look.copy(hH).add(V3(0, -.45, 0)); fov = 52; }
    else if (t < 9.0) { cam.copy(C3(0, 1.9, -1.4)); look.copy(C3(0, 2.15, -5.4)); fov = 55; }
    else if (t < 11.3) { const z = sm(seg(t, ANS, ANS + .3)); cam.copy(hA).add(V3(.3, -.3, -1.6 + .45 * z)); look.copy(hA).add(V3(0, -.4, 0)); fov = 52 - 8 * z; }
    else if (t < 13.4) { cam.copy(C3(0, 1.9, -1.2 - (t - 11.3) * .2)); look.copy(C3(0, 2.15, -5.4)); fov = 55; }
    else { const a = .9 + (t - 13.4) * .15; cam.copy(C3(-.3 + Math.sin(a) * 4.6, 2.6, .5 - Math.cos(a) * 4.6)); look.copy(C3(-.3, 1.0, .5)); fov = 60; }
    if (t > ANS && t < ANS + .25) { fl = .6; fcol = '#fff'; }
    if (t > 13.4) filt += ` saturate(1.4) hue-rotate(${Math.floor(t * 2.2) % 2 * 40}deg)`;
  } else {
    kan.visible = true; lights('#bfe0d0', null, 1.0, .7, LQ(12, -3, 5, 3), LQ(12, 0, 0, -1));
    sign67.visible = t > TOST - .1;
    const st67 = t > AUR;
    if (!st67) { place(A, 12, 0, 0, .45, Math.PI); A.sit(); A.face('happy'); A.armL.rotation.set(-.9, 0, 0); A.armR.rotation.set(-.9, 0, 0);
      const ts = tst[0]; ts.visible = true; ts.position.copy(LQ(12, 0, .83, -.15));
      if (t > TOST && t < TOST + 1.2) { A.face('shock'); A.root.position.y += Math.abs(Math.sin(t * 25)) * .04; }
      if (t > SS2 - .2) { s67(A); talk(A, SS2 - .1, SS2 + .8, 'sneaky'); } }
    else { place(A, 12, 0, 0, 1.25, 0); A.face('sneaky');
      const lev = .7 * sm(seg(t, AUR + .3, TAV)) * (1 - sm(seg(t, FART + 1.2, FART + 2))); A.root.position.y += lev + Math.sin(t * 2) * .05 * (lev > .1);
      if (t < SIG) { A.armL.rotation.set(-.3, 0, .7); A.armR.rotation.set(-.3, 0, -.7); A.head.rotation.x = -.2; }
      else if (t < FART) { A.armL.rotation.set(0, 0, .2); A.armR.rotation.set(-1.9, 0, -.2); A.root.rotation.y = .3 * Math.sin(t * .8); }
      else if (t < SAY) { A.face(t < FART + .8 ? 'shock' : 'happy'); if (t < FART + .8) A.root.position.y += Math.abs(Math.sin(t * 30)) * .07; }
      if (t > FART + 2) A.root.rotation.y = -.86 * sm(seg(t, FART + 2, FART + 2.5));
      if (t > SAY && t < ASH) A.face('sneaky');
      if (t > ASH) { A.face('happy'); shades.visible = true; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); A.head.rotation.x = .2 * Math.max(0, Math.sin(t * Math.PI * 2)); } }
    const bt = butt(A); hA = H2(A); fA = fw(A); fartFX(FART, bt, 2.4, .7);
    // aura
    if (st67 && t < FART + 2) { const ap = A.root.position.clone(); const ao = sm(seg(t, AUR, AUR + .6)) * (t > SIG ? 1 : 1);
      for (let j = 0; j < 40; j++) { const ph = (t * .7 + hash(j)) % 1, an = hash(j * 3) * 6.28 + t; pk(j, ap.clone().add(V3(Math.cos(an) * (.5 + .3 * hash(j * 5)), ph * 2.6, Math.sin(an) * (.5 + .3 * hash(j * 5)))), j % 3 ? '#b06aff' : '#ffffff', .05 + .05 * (1 - ph), .8 * (1 - ph) * ao); }
      if (t > 22.2) { bm67.visible = true; bm67.position.copy(ap).add(V3(0, 2.2, 0)); bm67.scale.set(1, sm(seg(t, 22.2, TAV)), 1); bm67.material.opacity = .3 + .1 * Math.sin(t * 20); } }
    if (t > TAV - .05) { hl67.visible = true; hl67.position.copy(LQ(12, 0, 4.13, 1.25)); hl67.scale.setScalar(1.3 * sm(seg(t, TAV - .05, TAV + .3))); }
    db67.forEach((m, i) => { const e = t - TAV; if (e < 0 || e > 2.5) return; m.visible = true; const y = 4.1 - 4.9 * e * e * (.8 + .4 * hash(i)); if (y < .05) { m.position.y = .05; } else m.position.copy(LQ(12, (hash(i * 7) - .5) * 2.4, y, 1.25 + (hash(i * 9) - .5) * 2.4)); m.rotation.set(e * 5 + i, e * 3, 0); });
    if (t > TAV && t < TAV + .5) shk = Math.max(shk, .12);
    if (t > FART && t < FART + .6) shk = Math.max(shk, .14);
    const H = hoca; const hv = t > FART + 1.5; let hH = hA, fH = fA;
    if (hv) { place(H, 12, -1.9, 0, 2.9, 2.29); if (t < SAY) { H.face(t > DZ && t < DZ + 1.5 ? 'shock' : 'scared'); nose(H); } else { talk(H, SAY, 34.5, 'happy'); H.armR.rotation.set(-1.6 - (Math.floor(t * 6) % 2) * .3, 0, 0); } H.root.updateMatrixWorld(true); hH = H2(H); fH = fw(H); }

    if (t > DANCE) { const e = t - DANCE, m = Math.floor(e / 1.6) % 3, s = Math.sin(t * Math.PI * 4), w = Math.sin(t * Math.PI * 2);
      const bol = (aL, aR, hd, lL, lR, root, k) => { const s2 = Math.sin(t * Math.PI * 4 + k);
        if (m === 0) { aR.rotation.set(-2.9, s2 * .9, -.2); aL.rotation.set(-.6, -s2 * .9, .4); root.rotation.z = w * .08; lL.rotation.x = Math.max(0, s2) * .5; }
        else if (m === 1) { aL.rotation.set(-1.3, 0, .5 + .3 * s2); aR.rotation.set(-1.3, 0, -.5 - .3 * s2); root.position.y += Math.abs(s2) * .08; lL.rotation.x = s2 * .3; lR.rotation.x = -s2 * .3; }
        else { aL.rotation.set(-.2, 0, 1.3 + .2 * s2); aR.rotation.set(-.2, 0, -1.3 - .2 * s2); root.rotation.y += (e % 1.6) * 3.9; lR.rotation.x = Math.max(0, -s2) * .5; }
        hd.rotation.z = .18 * Math.sin(t * Math.PI * 4 + k + 1); root.position.x += w * .12; };
      A.root.position.y = 0; A.root.rotation.y = -.4; A.root.rotation.z = 0; A.face('happy'); bol(A.armL, A.armR, A.head, A.legL, A.legR, A.root, 0);
      H.face('happy'); H.root.rotation.y = .8; bol(H.armL, H.armR, H.head, H.legL, H.legR, H.root, 1);
      [[-1.0, 3.3], [1.2, 3.4], [2.4, 1.6], [-2.2, .4], [1.6, -.2]].forEach(([x, z], i) => { const g = stud[i]; const u = putS(g, LQ(12, x, 0, z), Math.atan2(-x, 6 - z)); u.mo.scale.set(u.ms.x, u.ms.y * 3, u.ms.z); bol(u.aL, u.aR, u.hd, u.lL, u.lR, g, i * .7 + 2); });
      cnf.forEach((p, i) => { const ph = (t * .25 + hash(i)) % 1; p.visible = true; p.position.copy(LQ(12, (hash(i * 3) - .5) * 8, 4.1 - ph * 4.1, 1.6 + (hash(i * 5) - .5) * 7)); p.rotation.set(t * 3 + i, t * 2, 0); });
      for (let j = 0; j < 30; j++) { const ph = (t * .8 + hash(j)) % 1, an = hash(j * 3) * 6.28 + t; pk(j, A.root.position.clone().add(V3(Math.cos(an) * .7, ph * 2.4, Math.sin(an) * .7)), j % 2 ? '#ffb02a' : '#ff5a9a', .05, .7 * (1 - ph)); }
    }
    // kamera
    if (t < 16.6) { cam.copy(LQ(12, 2.4, 1.8, 2.8)); look.copy(LQ(12, 0, .85, .2)); fov = 56; }
    else if (t < 18.3) { const z = sm(seg(t, TOST, TOST + .3)); cam.copy(LQ(12, 0, 1.9, -1.0 - 1.5 * z)); look.copy(LQ(12, 0, 2.3, -5.44)); fov = 48; }
    else if (t < AUR) { const z = sm(seg(t, SS2, SS2 + .3)); cam.copy(hA).add(V3(.3, -.3, -1.6 + .4 * z)); look.copy(hA).add(V3(0, -.45, 0)); fov = 52 - 8 * z; }
    else if (t < SIG - .4) { const u = sm(seg(t, 22.6, TAV)); cam.copy(LQ(12, 1.6, .5, 3.9)); look.copy(hA.clone().add(V3(0, -.3, 0)).lerp(LQ(12, 0, 4.2, 1.25), u)); fov = 62; }
    else if (t < FART - .1) { const a = (t - SIG) * .35; cam.copy(hA).add(V3(Math.sin(a) * 1.7, -.4, Math.cos(a) * 1.7)); look.copy(hA).add(V3(0, -.45, 0)); fov = 50 - (t - SIG) * 3; }
    else if (t < SAY - .3) { cam.copy(LQ(12, 2.6, 2.2, 4.8)); look.copy(LQ(12, -.4, 1.2, 1.6)); fov = 58; }
    else if (t < ASH) { cam.copy(hH).add(fH.clone().multiplyScalar(1.9)).add(V3(0, -.35, 0)); look.copy(hH).add(V3(0, -.45, 0)); fov = 52; }
    else { cam.copy(hA).add(fA.clone().multiplyScalar(1.45)).add(V3(0, -.3, 0)); look.copy(hA).add(V3(0, -.4, 0)); fov = 50; }
    if (t > DZ && t < DZ + 1.5) { const k = Math.floor((t - DZ) / .5), ez = sm(seg((t - DZ) % .5, 0, .16)); const hh = k === 1 ? hA : hH, ff = k === 1 ? fA : fH;
      cam.copy(hh).add(ff.clone().multiplyScalar(2.6 - 1.5 * ez)).add(V3(0, -.35, 0)); look.copy(hh).add(V3(0, -.42, 0)); fov = 52 - 14 * ez; shk = Math.max(shk, .03);
      filt += ` saturate(1.6) contrast(1.25) brightness(${[1.0, 1.15, .95][k]})`; if ((t - DZ) % .5 < .06) { fl = .5; fcol = '#fff'; } }
    if (t > DANCE) { const e = t - DANCE; if (Math.floor(e / 1.6) % 3 === 1 && e < 4.8) { cam.copy(hA).add(V3(Math.sin(-.4), 0, Math.cos(-.4)).multiplyScalar(1.7)).add(V3(0, -.3, 0)); look.copy(hA).add(V3(0, -.45, 0)); fov = 50; }
      else { const an = .4 + e * .35; cam.copy(LQ(12, Math.sin(an) * 5.4, 2.3, 1.7 + Math.cos(an) * 5.4)); look.copy(LQ(12, 0, 1.0, 1.7)); fov = 60; }
      filt += ` saturate(1.5) brightness(${1 + .12 * Math.max(0, Math.sin(t * Math.PI * 4))})`; if (e < .2) { fl = .6; fcol = '#ff8ac8'; } }
    if (st67 && t < FART) filt += ` saturate(1.3) hue-rotate(${-25 * sm(seg(t, AUR, AUR + .5))}deg)`;
    if (t > SIG && t < FART) filt += ` grayscale(.85) contrast(1.35)`;
    if (t > TAV && t < TAV + .2) { fl = .7; fcol = '#fff'; }
    if (t > FART + .6 && t < FART + 2.8) filt += ` sepia(${.3 * seg(t, FART + .6, FART + 1.2) * (1 - seg(t, FART + 2.2, FART + 2.8))})`;
  }
  if (t > SIX && t < SIX + .2) { fl = .6; fcol = '#fff'; } if (t > SS2 && t < SS2 + .2) { fl = .5; fcol = '#ffd84a'; }
  if ((t > CLS - .15 && t < CLS + .15) || (t > KAN - .15 && t < KAN + .15)) { fl = Math.max(fl, 1 - Math.abs(t - (t < 10 ? CLS : KAN)) / .15); fcol = '#fff'; }
