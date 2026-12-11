  const sm = x => x * x * (3 - 2 * x);
  const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const H2 = c => c.headPos();
  const hl = (c, x, y, z) => { c.root.updateMatrixWorld(true); return c.head.localToWorld(V3(x, y, z)); };
  const hand = (c, arm) => { c.root.updateMatrixWorld(true); return arm.localToWorld(V3(0, -.72, 0)); };
  const pk = (i, p, col, s, op) => { const m = prt[i]; m.visible = true; m.position.copy(p); m.scale.setScalar(s); m.material.color.set(col); m.material.opacity = op; };
  const path = (pts, k) => { const sg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); sg.push(d); L += d; } let s = k * L;
    for (let i = 0; i < sg.length; i++) { if (s <= sg[i] || i === sg.length - 1) { const f = sg[i] ? Math.min(1, s / sg[i]) : 1, a = pts[i], b = pts[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.atan2(b[0] - a[0], b[1] - a[1])]; } s -= sg[i]; } };
  clG.visible = true; lights('#e8e0c8', null, 1.0, .7, C3(-10, 12, 6), C3(0, 0, 0)); clkH.rotation.z = -Math.floor(t) * .3;
  const sc = t < SB[1] ? 1 : t < SB[2] ? 2 : t < SB[3] ? 3 : t < SB[4] ? 4 : 5;
  const SOt = [SO1, SO2, SO3, SO4, SO5][sc - 1], Bt = [B1, B2, B3, B4, B5][sc - 1], Dt = [D1, D2, D3, D4, 99][sc - 1];
  // ===== duvar =====
  const wsh = t > SIREN && t < WALL ? .03 * seg(t, SIREN, WALL) : 0;
  bricks.forEach((m, i) => { const u = m.userData; m.visible = true; m.rotation.set(0, 0, 0); m.position.set(SNX + u.bx + Math.sin(t * 40 + i) * wsh, u.by, 7.6);
    if (u.hole && t > WALL) { const e = Math.min(t - WALL, 1.6); const vz = -(4 + hash(i) * 5), vx = (hash(i * 3) - .5) * 5, vy = 2 + hash(i * 5) * 4; m.position.set(SNX + u.bx + vx * e, Math.max(.375 * .5, u.by + vy * e - 4.9 * e * e), 7.6 + vz * e); m.rotation.set(e * 4 * hash(i), e * 3, e * 5 * hash(i * 7)); if (m.position.y <= .19) m.rotation.set(0, e * 3, 0); } });
  if (t > WALL - .2) { amb2.visible = true; const k = sm(seg(t, WALL - .2, WALL + .5)); amb2.position.set(SNX - 3.75, 0, lerp(12.8, 10.6, k)); amb2.rotation.set(0, 0, 0); amL2.forEach((m, i) => m.material.color.set(Math.floor(t * 6 + i) % 2 ? (i ? '#2060ff' : '#ff2020') : '#333')); }
  // ===== sıralar =====
  const P0 = C3(-3.75, 0, 7.0), P1 = C3(0, 0, 2.3), rk = sm(seg(t, RUN, RUN + 1.7));
  deskG.forEach(g => { const u = g.userData; g.visible = true; g.position.set(SNX + u.x, 0, u.z); g.rotation.set(0, 0, 0);
    if (sc === 5 && u.r === 2 && u.c < 2) { const kt = RUN + .8 + (u.c === 0 ? .15 : 0); if (t > kt) { const e = Math.min(t - kt, .9), sd = u.c === 0 ? -1 : 1; g.position.set(SNX + u.x + sd * 2.2 * e, Math.max(0, 3.2 * e - 4.9 * e * e), u.z + 1.0 * e); g.rotation.set(e * 1.5, e * 2 * sd, sd * Math.min(1, e * 1.8) * Math.PI / 2); } } });
  aSeat.forEach(m => m.visible = !(sc === 4 && t > STAND));
  door.rotation.y = sc < 5 && t > Dt - .2 ? -1.4 * sm(seg(t, Dt - .2, Dt + .05)) : 0;
  // ===== A =====
  const A2 = A; A2.root.visible = J.root.visible = true; A.face('happy'); J.face('happy'); A.root.rotation.order = 'YXZ';
  stand(A, SNX - .9, 1.0, Math.PI); A.sit();
  const write = (c, o) => { c.armR.rotation.x = -.9 + Math.sin(t * 9 + o) * .08; c.armL.rotation.x = -.7; c.head.rotation.x = .35; };
  const nose = () => hl(A, 0, .2, .26), fwd = () => hl(A, 0, .2, 1.26).sub(hl(A, 0, .2, .26)).normalize();
  if (t < N1) { write(A, 0); if (t > 2.0) A.head.rotation.x = 0; }
  else if (sc === 1) {
    const rise = t < FLY ? 0 : t < POP1 ? 1.9 * eo(seg(t, FLY, FLY + .8)) + Math.sin(t * 3) * .05 : 1.9 * Math.max(0, 1 - Math.pow(seg(t, POP1, POP1 + .4), 2));
    if (t < FLY) { A.face(t < GUM ? (Math.floor(t * 5) % 2 ? 'talk' : 'happy') : 'sneaky'); }
    else if (t < POP1 + .4) { A.root.position.y = rise; A.legL.rotation.x = Math.sin(t * 9) * .5; A.legR.rotation.x = -Math.sin(t * 9) * .5; A.armL.rotation.z = -1.2 - Math.sin(t * 10) * .3; A.armR.rotation.z = 1.2 + Math.sin(t * 10) * .3; A.face(t < FLY + 1 ? 'shock' : 'scared'); }
    else { A.face('shock'); if (t < POP1 + 1.6) starRing(t, H2(A), H2(A).y + .15, .3); }
    if (t > GUM && t < POP1) { const r = t < FLY ? .06 + .55 * sm(seg(t, GUM, FLY)) : .61 + .25 * seg(t, FLY, FLY + .8); blon.visible = true; blon.material.color.set('#ff8ac8'); blon.material.emissive.set('#3a1030'); const p = hl(A, 0, .08, .26).add(fwd().multiplyScalar(r * .95)); blon.position.copy(p); blon.scale.setScalar(r); }
    if (t > POP1 && t < POP1 + 2.2) { const e = t - POP1, src = hl(A, 0, .08, 1.0); cnf.forEach((m, i) => { const a = hash(i) * Math.PI * 2, sp = 2 + hash(i * 3) * 4, up = 1 + hash(i * 5) * 3; m.visible = true; m.position.set(src.x + Math.cos(a) * sp * e * .5, Math.max(.02, src.y + up * e - 4 * e * e), src.z + Math.sin(a) * sp * e * .5); m.rotation.set(e * 9 + i, e * 7, i); m.material.color.set(['#ff8ac8', '#ffd0ea', '#ff5aa8'][i % 3]); });
      if (e < .8) rings.forEach((r, i) => { const qq = e / .8 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#ff8ac8'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.5 + qq * 4); r.material.opacity = .9 * (1 - qq); }); if (e < .5) shk = Math.max(shk, .12 * (1 - e / .5)); }
  }
  else if (sc === 2) {
    if (t < PEN) write(A, 0);
    else { const k = sm(seg(t, PEN, PEN + .6)); A.armR.rotation.x = -2.0 * k; A.armR.rotation.z = .35 * k; A.face(t < PEN + .7 ? 'sneaky' : t < STK ? 'shock' : 'scared');
      if (t > STK && t < PULL) { A.armL.rotation.x = A.armR.rotation.x = -1.9 + Math.sin(t * 14) * .15; A.armL.rotation.z = -.35; A.armR.rotation.z = .35; A.head.rotation.y = Math.sin(t * 12) * .15; }
      if (t > PULL) { A.body.rotation.x = .25 + Math.sin(t * 16) * .04; A.face('shock'); A.armR.rotation.set(0, 0, 0); A.armL.rotation.z = -1.0; A.armR.rotation.z = 1.0; }
      pen.visible = true; const n = nose();
      if (t < PULL) { const f = fwd(); pen.scale.set(1, 1, .5); pen.position.copy(n).add(f.multiplyScalar(.24 + .35 * (1 - k) + (t > STK ? Math.sin(t * 20) * .02 : 0))); pen.lookAt(n); }
 }
  }
  else if (sc === 3) {
    if (t < EAT) { A.armR.rotation.x = -1.3; A.face('happy'); pep.visible = true; pep.position.copy(hand(A, A.armR)); pep.rotation.set(0, 0, .3); }
    else if (t < EAT + .6) { const k = sm(seg(t, EAT, EAT + .5)); A.armR.rotation.x = -1.3 - 1.0 * k; A.armR.rotation.z = .4 * k; pep.visible = true; pep.position.copy(hand(A, A.armR)); A.face('talk'); }
    else { A.face(t < 27.2 ? 'happy' : 'shock'); if (t > 27.2 && t < FIRE) { A.head.rotation.y = Math.sin(t * 30) * .12; const h = hl(A, 0, .3, 0); for (let j = 0; j < 8; j++) { const q = (t * 1.5 + hash(j)) % 1, sd = j % 2 ? 1 : -1; pk(j, hl(A, sd * (.3 + q * .4), .3 + q * .5, 0), '#bbbbbb', .05 + q * .1, .7 * (1 - q)); } }
      if (t > FIRE) { A.face('shock'); A.armL.rotation.x = A.armR.rotation.x = -.6 + Math.sin(t * 18) * .4; A.armL.rotation.z = -.5; A.armR.rotation.z = .5;
        const fi = 1 - seg(t, SPR, SPR + .6); const m0 = hl(A, 0, .08, .28), f = fwd(); if (fi > 0) for (let j = 0; j < 24; j++) { const q = (t * 2.4 + hash(j * 7)) % 1; const p = m0.clone().add(f.clone().multiplyScalar(q * 2.0 * fi)).add(V3((hash(j) - .5) * q * .6, (hash(j * 3) - .3) * q * .6, (hash(j * 5) - .5) * q * .6)); pk(j, p, q < .25 ? '#fff3a0' : q < .55 ? '#ffb020' : '#ff4a1a', (.07 + q * .22) * fi, .9 * (1 - q)); }
        if (t > FIRE && t < FIRE + .5) shk = Math.max(shk, .05); } }
  }
  else if (sc === 4) {
    if (t < STAND) write(A, 0);
    else { chr.visible = t < OFF; const k = sm(seg(t, STAND, STAND + .4)); A.root.position.y = lerp(-.3, 0, k); A.legL.rotation.x = A.legR.rotation.x = -Math.PI / 2 * (1 - k); A.face(t < STAND + .6 ? 'shock' : 'angry');
      const w = seg(t, 35.6, 36.4); if (w > 0) { A.root.position.x = SNX + lerp(-.9, 0, w); A.root.position.z = lerp(1.0, .9, w); if (w < 1) { A.walk(t, 12, .5); A.root.rotation.y = Math.PI / 2; } }
      if (t > 36.4 && t < TUG) { A.root.rotation.y = Math.PI + Math.sin(t * 8) * .5; A.root.position.y = Math.abs(Math.sin(t * 8)) * .15; A.face(t < SO4 ? 'angry' : 'scared'); A.armL.rotation.z = -.8; A.armR.rotation.z = .8; }
      if (t > TUG && t < OFF) { A.body.rotation.x = .35; A.armL.rotation.x = A.armR.rotation.x = -1.4; A.face('scared'); A.root.position.z = .9 + Math.sin(t * 20) * .04; }
      if (t > OFF) { const e = eo(seg(t, OFF, OFF + .5)); A.root.position.z = .9 - 1.0 * e; A.root.rotation.x = 1.45 * e; A.root.position.y = .1 * e; A.face('shock'); A.armL.rotation.x = A.armR.rotation.x = -2.8 * e; if (t > OFF + .5) starRing(t, H2(A), H2(A).y + .2, .3); } }
  }
  else { // 5
    A.face(t < FART ? 'sneaky' : t < FART + .6 ? 'shock' : 'sneaky'); if (t < FART) write(A, 0);
    if (t > FART && t < FART + 1) A.root.position.y += Math.abs(Math.sin(t * 30)) * .05 * (1 - seg(t, FART, FART + 1));
    if (t > DSAY && t < JSAY) { A.face('shock'); A.head.rotation.y = 1.2; }
    if (t > JSAY) { A.face(t < ASH ? 'sneaky' : 'happy'); A.head.rotation.y = 0; }
    if (t > ASH) { shades.visible = true; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)); }
  }
  // ===== J =====
  stand(J, SNX + .9, 1.0, Math.PI); J.sit();
  const press = t > SOt && t < Bt + .7;
  if (t > 2.0 && t < N1) { J.face('sneaky'); J.armR.rotation.x = -1.4; sos.visible = true; J.root.updateMatrixWorld(true); sos.position.copy(J.armR.localToWorld(V3(0, -.8, .1))); sos.rotation.set(0, Math.PI, 0); sosBtn.position.z = .07; sosBtn.material.color.set('#c01010'); }
  else if (t < N1) write(J, 1);
  else if (press) { J.face(t < Bt ? 'angry' : 'sneaky'); J.armR.rotation.x = -1.4; J.head.rotation.x = .2; sos.visible = true; J.root.updateMatrixWorld(true); sos.position.copy(J.armR.localToWorld(V3(0, -.8, .1))); sos.rotation.set(0, Math.PI, 0); const pr = t > Bt && t < Bt + .3; sosBtn.position.z = .07 - (pr ? .03 : 0); sosBtn.material.color.set(t > Bt && Math.floor(t * 8) % 2 ? '#ff6060' : '#c01010');
    if (sc === 5) { J.face('angry'); J.armL.rotation.x = -2.4; J.armL.rotation.z = -.45; if (t > Bt && t < Bt + .4) { shk = Math.max(shk, .16); fl = .5 * (1 - seg(t, Bt, Bt + .4)); fcol = '#ff3030'; } } }
  else if (sc === 5 && t > FART + .5 && t < JSAY) { J.face('shock'); J.armL.rotation.x = -2.4; J.armL.rotation.z = -.45; J.head.rotation.y = .5; }
  else if (sc === 5 && t > JSAY) { talk(J, JSAY + .05, JSAY + 3.8); J.armR.rotation.x = -1.5; J.armR.rotation.z = .6; J.head.rotation.y = .7; }
  else { J.face(t > SB[sc - 1] + 1.2 ? 'shock' : 'happy'); J.head.rotation.y = .9; if (sc === 1 && t > FLY) J.head.rotation.x = -.7; }
  // ===== doktor (1-4: kapıdan ışınlanır gibi koşar) =====
  const D = doc;
  if (sc < 5 && t > Dt) { D.root.visible = true; const k = seg(t, Dt, Dt + .7); const pts = sc === 4 ? [[6.8, -3.6], [6.0, -.3], [6.0, 2.3], [0, 2.1]] : [[6.8, -3.6], [6.0, -.3], [-.9, sc === 2 ? -.3 : -.6]]; const [x, z, yw] = path(pts, sm(k));
    stand(D, SNX + x, z, k < 1 ? yw : (sc === 4 ? Math.PI : 0)); D.face('angry');
    if (k < 1) { D.walk(t, 22, .9); D.body.rotation.x = .3; for (let j = 0; j < 6; j++) { const q = (t * 4 + j / 6) % 1; const ox = Math.sin(yw) * q * 1.2, oz = Math.cos(yw) * q * 1.2; if (sc !== 3) pk(40 + j, V3(SNX + x - ox, .3 + hash(j) * 1.2, z - oz), '#ffffff', .1 * (1 - q), .7 * (1 - q)); } }
    else if (sc === 1) { const jmp = t > POP1 - .35 && t < POP1 + .3 ? Math.sin(seg(t, POP1 - .35, POP1 + .3) * Math.PI) * .9 : 0; D.root.position.y = jmp; D.armR.rotation.x = t < POP1 ? -2.9 : -2.2; ndl.visible = t < POP1 + .6; ndl.position.copy(hand(D, D.armR)); ndl.rotation.set(-Math.PI / 2 + .3, 0, 0); D.face(t < POP1 ? 'sneaky' : 'shock'); }
    else if (sc === 2) { D.armR.rotation.x = D.armL.rotation.x = -1.5; D.face(t < PULL ? 'angry' : t < 23.4 ? 'angry' : 'shock'); if (t > PULL) { const k2 = seg(t, PULL, 24.9); const q = k2 < .2 ? [lerp(-.9, 0, k2 / .2), lerp(-.3, -.6, k2 / .2)] : [0, lerp(-.6, -4.6, (k2 - .2) / .8)]; stand(D, SNX + q[0], q[1], 0); D.walk(t, -10, .5); D.body.rotation.x = -.2; D.armR.rotation.x = D.armL.rotation.x = -1.5; } }
    else if (sc === 3) { D.armR.rotation.x = D.armL.rotation.x = -1.3; D.armL.rotation.z = -.3; D.armR.rotation.z = .3; ext.visible = true; ext.position.copy(hand(D, D.armR)).add(hand(D, D.armL)).multiplyScalar(.5); ext.rotation.set(0, D.root.rotation.y, 0); D.face(t < SPR + 1.4 ? 'angry' : 'sneaky'); }
    else { D.armR.rotation.x = D.armL.rotation.x = -1.4; if (t > TUG && t < OFF) { D.body.rotation.x = -.35; D.root.position.z = 2.1 + Math.sin(t * 20) * .04; D.face('angry'); }
      if (t > OFF) { const e = eo(seg(t, OFF, OFF + .5)); D.root.position.z = 2.1 + .9 * e; D.root.rotation.order = 'YXZ'; D.root.rotation.x = -1.45 * e; D.root.position.y = .1 * e; D.face('shock'); chrF.visible = true; chrF.position.copy(hand(D, D.armR)).add(V3(0, .1, 0)); chrF.rotation.set(-e * 2.5, Math.PI, e); if (t > OFF + .5) starRing(t, H2(D), H2(D).y + .2, .3); } }
  }
  if (sc === 5 && t > WALL + .4) { D.root.visible = true; let p, yw;
    if (t < RUN) { const k = seg(t, WALL + .4, WALL + 1.0); p = V3(P0.x, 0, lerp(9.0, P0.z, k)); yw = Math.PI; if (k < 1) D.walk(t, 10, .7); }
    else { p = V3(lerp(P0.x, P1.x, rk), 0, lerp(P0.z, P1.z, rk)); yw = rk < 1 ? Math.atan2(P1.x - P0.x, P1.z - P0.z) : Math.PI; if (rk < 1) D.walk(t, 14, .9); }
    stand(D, p.x, p.z, yw); D.face('angry');
    if (t > RUN + 1.7) { D.face('angry'); talk(D, DSAY + .05, DSAY + .75, 'angry'); D.armL.rotation.z = .6; D.armR.rotation.z = -.6; D.armL.rotation.x = D.armR.rotation.x = -.3; }
    if (t > ASH) { D.face('shock'); D.armL.rotation.set(0, 0, 0); D.armR.rotation.set(0, 0, 0); }
    pmd.forEach((g, i) => { const u = g.userData; g.visible = true; const k = seg(t, WALL + .7, WALL + 1.6); g.position.set(SNX - 3.75 + (i ? .8 : -.8), 0, lerp(9.4, 6.0, k)); g.rotation.set(0, Math.PI, 0); u.lL.rotation.set(k < 1 ? Math.sin(t * 10 + i * 3) * .6 : 0, 0, 0); u.lR.rotation.set(k < 1 ? -Math.sin(t * 10 + i * 3) * .6 : 0, 0, 0); u.aL.rotation.set(-.4, 0, 0); u.aR.rotation.set(-.4, 0, 0); u.hd.rotation.set(0, 0, 0); u.mo.scale.copy(u.ms); });
    strch.visible = true; strch.position.copy(V3(SNX - 3.75, .78, lerp(9.4, 6.0, seg(t, WALL + .7, WALL + 1.6)))); }
  if (sc === 2 && t > PULL) { const n = nose(); const hp = hand(doc, doc.armR); const L = n.distanceTo(hp); pen.visible = true; pen.scale.set(1.7, 1.7, Math.max(.5, L / .98)); pen.position.copy(n).add(hp).multiplyScalar(.5); pen.lookAt(n); }
  if (sc === 3) {
    if (t > SPR && t > D3) { ext.updateMatrixWorld(true); const nz = ext.localToWorld(V3(0, .36, .38)); const tg = hl(A, 0, .2, .3); const on = t < SPR + 1.4; for (let j = 24; j < 46; j++) { if (on) { const q = (t * 2.2 + hash(j * 3)) % 1; const p = nz.clone().lerp(tg, q).add(V3((hash(j) - .5) * q * .5, (hash(j * 5) - .5) * q * .5, 0)); pk(j, p, '#ffffff', .06 + q * .16, .85); } else { const a = hash(j) * 6.28, b = hash(j * 9) * 3.14; pk(j, hl(A, Math.cos(a) * Math.sin(b) * .32, .25 + Math.cos(b) * .32, Math.sin(a) * Math.sin(b) * .32), '#ffffff', .14, .95); } }
      if (t > SPR + .6) A.face('scared'); }
  }
  // ===== osuruk (5) =====
  if (sc === 5 && t > FART) { const src = held(A, 0, .5, -.3); const ee = t - FART, sp = Math.min(1, ee * .3); fC.forEach((m, j) => { const q = (t / 2.4 + hash(j)) % 1; const a = hash(j * 3) * Math.PI * 2, r = (q * .6 + .4) * (1 + hash(j * 5) * 6) * sp; m.visible = true; m.position.set(src.x + Math.cos(a) * r, .4 + hash(j * 7) * 1.6 + q * .5, src.z + Math.sin(a) * r * .8); m.scale.setScalar(.3 + q * .6 + sp * .4); m.material.opacity = .45 * (1 - q * .6) * (1 - seg(t, WALL, WALL + 2)); });
    if (ee < .9) rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.4 + qq * 3); r.material.opacity = .8 * (1 - qq); }); }
  // ===== öğrenciler =====
  const ev = [GUM + 1.2, STK, 27.3, STAND + .3, FART + .8][sc - 1];
  stud.forEach((g, i) => { const [x, z] = SPOS[i]; const u = g.userData; g.visible = true; g.position.set(SNX + x, -.3, z); g.rotation.set(0, Math.PI, 0); u.lL.rotation.set(-Math.PI / 2, 0, 0); u.lR.rotation.set(-Math.PI / 2, 0, 0); u.aL.rotation.set(-.7, 0, 0); u.aR.rotation.set(-.9 + Math.sin(t * 9 + i) * .08, 0, 0); u.hd.rotation.set(.35, 0, 0); u.mo.scale.copy(u.ms);
    if (t > N1 && t > ev + hash(i) * .5) { u.hd.rotation.set(sc === 1 && t > FLY ? -.6 : 0, x < -.9 ? -1.2 : 1.2, 0); u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); }
    if (sc === 5 && t > FART + .8) { u.aR.rotation.set(-2.3, 0, .55); u.aL.rotation.set(-.3, 0, 0); }
    if (sc === 5) { const ft = FAINT + hash(i * 7) * .8; if (t > ft) { const e = eo(seg(t, ft, ft + .5)), sd = hash(i * 11) > .5 ? 1 : -1; g.rotation.set(0, Math.PI, sd * 1.35 * e); g.position.y = -.3 + .05 * e; u.hd.rotation.set(.3, 0, 0); u.mo.scale.set(u.ms.x * 1.4, u.ms.y * 2, u.ms.z); u.aR.rotation.set(-.2, 0, sd * .8 * e); u.aL.rotation.set(-.2, 0, sd * .8 * e); } } });
  // ===== kamera =====
  const hA = H2(A), hJ = H2(J);
  if (t < 2.0) { cam.copy(C3(5, 3.3, -4.6)); look.copy(C3(-.5, .8, 1.8)); fov = 58; }
  else if (t < N1) { cam.copy(hJ).add(V3(-.6, -.3, -1.7)); look.copy(hJ).add(V3(-.2, -.6, 0)); fov = 52; }
  else if (t > SOt && t < Bt - .45) { cam.copy(hJ).add(V3(-.4, -.2, -1.6)); look.copy(hJ).add(V3(-.1, -.45, 0)); fov = 52; }
  else if (t >= Bt - .45 && t < Bt + .5) { cam.copy(sos.position).add(V3(.05, .08, -.75)); look.copy(sos.position); fov = 46; }
  else if (sc === 1) { if (t < FLY) { cam.copy(hA).add(V3(1.5, -.2, -1.3)); look.copy(hA).add(V3(0, -.35, -.4)); fov = 50; } else { cam.copy(C3(2.2, 1.6, -3.6)); look.copy(C3(-.6, 2.4, .2)); fov = 66; } }
  else if (sc === 2) { if (t < Bt) { cam.copy(hA).add(V3(1.0, -.1, -1.4)); look.copy(hA).add(V3(0, -.35, -.3)); fov = 50; } else { cam.copy(C3(-3.4, 3.2, -1.6)); look.copy(C3(-.3, 1.0, -1.8)); fov = 68; } }
  else if (sc === 3) { if (t < Bt) { cam.copy(hA).add(V3(1.7, -.2, -1.0)); look.copy(hA).add(V3(-.2, -.4, -.8)); fov = 52; } else { cam.copy(C3(-3.0, 1.9, -1.6)); look.copy(C3(-.9, 1.2, .1)); fov = 58; } }
  else if (sc === 4) { if (t < 36.4) { cam.copy(C3(2.6, 1.7, -1.8)); look.copy(C3(-.3, .9, .8)); fov = 56; } else if (t < Bt) { cam.copy(C3(-2.6, 1.7, 2.4)); look.copy(C3(0, .9, .9)); fov = 56; } else { cam.copy(C3(-2.8, 1.7, 1.5)); look.copy(C3(0, 1.0, 1.4)); fov = 60; } }
  else { if (t < FAINT) { cam.copy(C3(-3.8, 1.8, 4.2)); look.copy(C3(-.9, .8, 1.4)); fov = 56; } else if (t < SOt) { cam.copy(C3(0, 3.2, -4.8)); look.copy(C3(0, .7, 1.5)); fov = 62; }
    else if (t < RUN) { cam.copy(C3(1.5, 3.3, -3)); look.copy(C3(-3.5, 1.4, 7.4)); fov = 54; }
    else if (t < DSAY) { cam.copy(C3(1.6, 2.4, -1.8)); look.copy(D.root.position).add(V3(0, 1, 0)); fov = 62; }
    else if (t < JSAY) { const h = H2(D); cam.copy(h).add(V3(0, -.1, -1.9)); look.copy(h).add(V3(0, -.2, 0)); fov = 52; }
    else if (t < ASH) { cam.copy(hJ).add(V3(-.5, -.05, -1.6)); look.copy(hJ).add(V3(-.1, -.1, 0)); fov = 52; }
    else { cam.copy(hA).add(V3(.3, -.05, -1.5)); look.copy(hA).add(V3(0, -.15, 0)); fov = 50; } }
