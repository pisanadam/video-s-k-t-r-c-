  const sm = x => x * x * (3 - 2 * x);
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const H2 = c => c.headPos();
  const pk = (i, p, col, s, op) => { const m = prt[i]; m.visible = true; m.position.copy(p); m.scale.setScalar(s); m.material.color.set(col); m.material.opacity = op; };
  const place = (c, i, x, y, z, yw) => { c.root.visible = true; c.root.rotation.order = 'YXZ'; c.root.position.copy(LQ(i, x, y, z)); c.root.rotation.y = yw; };
  const fw = c => V3(Math.sin(c.root.rotation.y), 0, Math.cos(c.root.rotation.y));
  const putS = (g, i, x, y, z, yw) => { g.visible = true; g.position.copy(LQ(i, x, y, z)); g.rotation.set(0, yw, 0); const u = g.userData; u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0); u.lL.rotation.set(0, 0, 0); u.lR.rotation.set(0, 0, 0); u.hd.rotation.set(0, 0, 0); u.mo.scale.copy(u.ms); return u; };
  const cheer = (u, k, amp = 1) => { u.aL.rotation.set(-2.6 - Math.sin(t * 9 + k) * .4 * amp, 0, -.2); u.aR.rotation.set(-2.6 - Math.cos(t * 9 + k) * .4 * amp, 0, .2); u.mo.scale.set(u.ms.x, u.ms.y * (Math.floor(t * 6 + k) % 2 ? 4 : 2), u.ms.z); };
  const D = doc; const sc = t < SB[0] ? 0 : t < SB[1] ? 1 : t < SB[2] ? 2 : t < SB[3] ? 3 : t < SB[4] ? 4 : 5;
  A.face('happy'); netA.rotation.set(0, 0, 0); netB.rotation.set(0, 0, 0); netA.position.y = netB.position.y = 2.45;
  const crowd = (on) => { fan2.forEach((g, i) => { const row = i % 6, col = Math.floor(i / 6); const u = putS(g, 7, -7.6 - row * 1.2, (row + 1) * .6, -9 + col * 5.5 + (row % 2) * 2.2 + hash(i) * .6, Math.PI / 2); const jmp = on ? Math.abs(Math.sin(t * 8 + i)) * .25 : 0; g.position.y += jmp; if (on) cheer(u, i, 1); }); };
  // =================== 0 / 5: STÜDYO ===================
  if (sc === 0 || (sc === 5 && t < ASH)) {
    stu.visible = true; lights('#0b1a3a', null, .9, .8, LQ(6, 2, 6, 6), LQ(6, 0, 1, 0)); const end = sc === 5;
    tvS[0].visible = !end; tvS[1].visible = end; bnrA[0].visible = !end; bnrA[1].visible = end;
    place(U, 6, 0, 0, -.7, 0); tie.visible = true; gls.visible = true; U.armL.rotation.set(-.9, 0, .15); U.armR.rotation.set(-.9, 0, -.15);
    if (!end) talk(U, .3, 2.2, 'happy'); else { talk(U, SPK + .05, 50.66, 'happy'); if (t > SAY) { talk(U, SAY, 54.16, 'shock'); U.armR.rotation.set(-2.6, 0, -.3); U.armL.rotation.set(-2.6, 0, .3); U.root.position.y += Math.abs(Math.sin(t * 7)) * .05; } }
    const z = end ? lerp(5.2, 3.4, sm(seg(t, SPK, SAY + .5))) : lerp(5.6, 4.4, sm(seg(t, 0, 2.3)));
    cam.copy(LQ(6, 0, 1.85, z)); look.copy(LQ(6, 0, 1.55, 0)); fov = 50;
  }
  // =================== 1: SALON / SMAÇ ===================
  if (sc === 1) {
    gym.visible = true; lights('#20242a', null, 1.0, .7, LQ(7, 3, 9, 4), LQ(7, 0, 0, 0)); crowd(t < FART + .5 || t > STICK);
    // oyuncular: 0-1 takım (kırmızı), 2-5 rakip
    pl.forEach((g, i) => { const u = i < 2 ? putS(g, 7, i ? 2.4 : -2.6, 0, -4.2 - i, 0) : putS(g, 7, -3 + (i - 2) * 2, 0, 1.6 + (i % 2) * 2.2, Math.PI);
      if (i >= 2 && t > JUMP && t < FART) { u.aL.rotation.set(-3, 0, 0); u.aR.rotation.set(-3, 0, 0); g.position.y += Math.max(0, Math.sin((t - JUMP) * 4)) * .5; }
      if (t > FART + .3) { u.mo.scale.set(u.ms.x, u.ms.y * 4, u.ms.z); u.aL.rotation.set(-2.4, 0, -.3); u.aR.rotation.set(-2.4, 0, .3); if (i >= 2 && t > FART + .9) { u.hd.rotation.x = -.4; g.rotation.y += Math.sin(t * 3 + i) * .4; } } });
    // Abdullah
    place(A, 7, 0, 0, -1.6, 0); A.face('happy'); let y = 0;
    if (t < 4.6) { A.root.position.z = LQ(7, 0, 0, lerp(-6, -1.6, sm(seg(t, 2.6, 4.6)))).z; if (t > 2.6 && t < 4.6) A.walk(t, 12, .9); }
    else if (t < JUMP) { A.legL.rotation.x = A.legR.rotation.x = -.5 * seg(t, 4.9, JUMP); A.armL.rotation.x = A.armR.rotation.x = .8 * seg(t, 4.9, JUMP); y = -.2 * seg(t, 4.9, JUMP); A.face('angry'); }
    else if (t < FART) { const k = seg(t, JUMP, JUMP + .6); y = 2.0 * Math.sin(Math.min(1, k) * Math.PI / 2); A.armR.rotation.set(-2.9, 0, 0); A.armL.rotation.set(-2.2, 0, 0); A.legL.rotation.x = .3; A.legR.rotation.x = -.4; A.face('angry'); }
    else if (t < POP) { y = 2.0 + .9 * sm(seg(t, FART, FART + .5)) + Math.sin(t * 20) * .04 + 1.0 * seg(t, GAS, POP); A.face(t < FART + .7 ? 'shock' : t < GAS ? 'sneaky' : 'scared'); A.armL.rotation.set(0, 0, -1.2); A.armR.rotation.set(0, 0, 1.2); A.legL.rotation.x = Math.sin(t * 18) * .4; A.legR.rotation.x = -Math.sin(t * 18) * .4; A.body.rotation.z = Math.sin(t * 25) * .05; }
    else if (t < FLY) { y = 3.9; A.face('shock'); A.armL.rotation.set(0, 0, -2.6); A.armR.rotation.set(0, 0, 2.6); }
    else { const k = sm(seg(t, FLY, STICK)); y = lerp(3.9, 9.9, k); A.root.rotation.x = Math.PI / 2 * sm(seg(t, FLY + .3, STICK)); A.root.position.z += -1.0 * k; A.face(t < STICK ? 'shock' : 'scared'); A.armL.rotation.set(0, 0, -1.3); A.armR.rotation.set(0, 0, 1.3); A.legL.rotation.z = -.4; A.legR.rotation.z = .4;
      if (t > STICK) { A.armL.rotation.z = -1.3 + Math.sin(t * 14) * .2; A.armR.rotation.z = 1.3 - Math.sin(t * 14) * .2; } }
    A.root.position.y += y; A.root.updateMatrixWorld(true); const bt = held(A, 0, .75, -.2);
    // top
    vball.visible = true; if (t < JUMP + .3) { const k = seg(t, 3.8, JUMP + .3); vball.position.copy(LQ(7, lerp(2.4, .3, k), 1.2 + Math.sin(k * Math.PI * .75) * 3.6, lerp(-5.2, -1.3, k))); }
    else { const e = t - JUMP - .3; vball.position.copy(LQ(7, .3 + e * .8, Math.max(.2, 3.75 - 4.9 * e * e), -1.3 + e * .5)); }
    // gaz
    if (t > FART) { const ee = t - FART; if (ee < .9) rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(bt); r.scale.setScalar(.3 + qq * 2.2); r.material.opacity = .8 * (1 - qq); });
      if (t < FLY + .4) fC.forEach((m, j) => { if (j > 40) return; const ph = (t * 1.3 + hash(j)) % 1; m.visible = true; m.position.copy(bt).add(V3((hash(j * 3) - .5) * (.3 + ph * 1.6), -ph * Math.max(.5, y + .3), (hash(j * 5) - .5) * (.3 + ph * 1.6))); m.scale.setScalar(.15 + ph * .45); m.material.opacity = .45 * (1 - ph); });
      else fC.forEach((m, j) => { if (j > 25) return; m.visible = true; m.position.copy(LQ(7, (hash(j) - .5) * 6, 8.6 + hash(j * 3) * 1.2, -2.6 + (hash(j * 5) - .5) * 5)); m.scale.setScalar(.4 + hash(j * 7) * .5); m.material.opacity = .25; }); }
    // basur balonu
    if (t > GAS && t < POP) { blon.visible = true; const k = seg(t, GAS + .6, POP); blon.position.copy(bt).add(V3(0, -.15 - k * .25, -.15)); blon.scale.setScalar(.06 + .45 * k * k + Math.sin(t * 30) * .01 * k); }
    if (t > POP && t < POP + 2.0) { const e = t - POP; cnf.forEach((m, i) => { m.visible = true; const a = hash(i) * 6.28, sp = 2 + hash(i * 3) * 4; m.position.copy(LQ(7, 0, 0, 0)).set(bt.x + Math.cos(a) * sp * e, bt.y + (hash(i * 5) - .3) * sp * e - 3 * e * e, bt.z + Math.sin(a) * sp * e); m.rotation.set(e * 9 + i, e * 7, 0); }); }
    if (t > POP && t < POP + .5) shk = Math.max(shk, .2 * (1 - (t - POP) / .5)); if (t > STICK && t < STICK + .4) shk = Math.max(shk, .15);
    // pis koku
    if (t > FART2 && t < FART2 + .9) { const ee = t - FART2; rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#8a7a2a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(bt); r.scale.setScalar(.3 + qq * 3.0); r.material.opacity = .9 * (1 - qq); }); }
    if (t > FART2 && t < POP + .5) { const k = seg(t, FART2, STINK + .8); prt.forEach((m, j) => { if (j > 37) return; const ph = hash(j * 11);
        const p0 = bt.clone().lerp(LQ(7, -10 + hash(j * 3) * 5, 1.2 + hash(j * 5) * 3.2, -10 + hash(j * 7) * 20), k * (0.4 + .6 * ph));
        pk(j, p0.add(V3(Math.sin(t * 1.5 + j) * .3, Math.sin(t * 2 + j * 2) * .2, Math.cos(t * 1.3 + j) * .3)), j % 3 ? '#9aa83a' : '#7a6a2a', .5 + 1.2 * k * hash(j * 13), .22 * Math.min(1, k * 3)); });
      if (t > STINK - .5) for (let j = 38; j < 46; j++) { const c = LQ(7, -9.5 + (j - 38) * .4, 3.2, -6 + (j - 38) * 1.6), a = t * 9 + j; pk(j, c.add(V3(Math.cos(a) * .5, Math.sin(a * 1.7) * .25, Math.sin(a) * .5)), '#111', .05, 1); } }
    if (t > NOSE - .4 && t < GAS + 1.2) { fan2.forEach((g, i) => { const u = g.userData; u.aL.rotation.set(-2.3, 0, .55); u.aR.rotation.set(-.3, 0, 0); u.mo.scale.set(u.ms.x * .6, u.ms.y * .6, u.ms.z); u.hd.rotation.z = Math.sin(t * 10 + i) * .15; g.rotation.z = Math.sin(t * 6 + i) * .06; });
      pl.forEach((g, i) => { const u = g.userData; u.aL.rotation.set(-2.3, 0, .55); u.aR.rotation.set(-.4, 0, 0); u.hd.rotation.set(0, 0, 0); }); }
    if (t > STINK - .5 && t < GAS + .5) filt += ` sepia(${.35 * seg(t, STINK - .5, STINK)}) hue-rotate(${30 * seg(t, STINK - .5, STINK)}deg)`;
    // kameralar
    const hA = H2(A);
    if (t > FART2 - .3 && t < GAS) { if (t < 11.7) { cam.copy(A.root.position).add(V3(-2.0, .2, -3.4)); look.copy(A.root.position).add(V3(0, .9, 0)); fov = 52; }
      else if (t < NOSE - .1) { cam.copy(LQ(7, -2.5, 4.6, 7)); look.copy(LQ(7, -9.5, 2.2, -2)); fov = 58; }
      else { cam.copy(LQ(7, -4.6, 2.6, 1.6)); look.copy(LQ(7, -9.5, 2.4, -1.2)); fov = 52; } }
    else if (t < JUMP - .3) { cam.copy(LQ(7, 10, 3.4, -1.5)); look.copy(LQ(7, 0, 1.6, -2.2)); fov = 55; }
    else if (t < FART - .15) { cam.copy(LQ(7, 6.2, 2.6, -1.2)); look.copy(A.root.position).add(V3(0, 1.2, 0)); fov = 52; }
    else if (t < GAS) { cam.copy(A.root.position).add(V3(2.2, .3, -3.2)); look.copy(A.root.position).add(V3(0, .9, 0)); fov = 55; }
    else if (t < POP - .9) { cam.copy(LQ(7, 1.5, 2.2, 7.5)); look.copy(LQ(7, 0, 3.2, -1.6)); fov = 58; }
    else if (t < FLY) { cam.copy(bt).add(V3(1.6, -.4, -1.8)); look.copy(bt).add(V3(0, -.1, 0)); fov = 55; }
    else { cam.copy(LQ(7, 3, 1.8, 5)); look.copy(A.root.position).add(V3(0, 0, 1.0)); fov = t > STICK ? 46 : 62; }
  }
  // =================== 2: HASTANE ===================
  if (sc === 2) {
    hos.visible = true; lights('#8fd0ff', fogS, .95, .8, LQ(8, 6, 12, 10), LQ(8, 0, 0, 0));
    place(D, 8, 0, 0, -1.9, 0); D.face('happy'); talk(D, DOC, 26.66, 'happy');
    if (t > ELEVEN && t < 27.16) { D.armR.rotation.set(-3.0, 0, -.1); sign11.visible = true; sign11.position.copy(held(D, .42, 2.45 + Math.sin(t * 8) * .03, .2)); sign11.rotation.set(0, 0, 0); if (t < 25.16) D.face('shock'); }
    else D.armL.rotation.set(-.4, 0, 0);
    fan2.forEach((g, i) => { if (i > 13) return; const u = putS(g, 8, -4.2 + (i % 7) * 1.4 + (i > 6 ? .7 : 0), 0, 2.4 + (i > 6 ? 1.3 : 0), Math.PI); if (t > FANS) { cheer(u, i, 1); g.position.y += Math.abs(Math.sin(t * 7 + i)) * .2; } else { u.hd.rotation.x = .1; } });
    if (t > FANS) { bnrF.visible = true; bnrF.position.copy(LQ(8, -.3, 2.25 + Math.sin(t * 7) * .06, 2.25)); bnrF.rotation.set(0, Math.PI, 0); }
    const fl2 = t > FANS && Math.floor(t * 5) % 3 === 0 && hash(Math.floor(t * 5)) > .4; if (fl2) { fl = Math.max(fl, .25); fcol = '#ffffff'; }
    const hD = H2(D);
    if (t < ELEVEN - .1) { cam.copy(LQ(8, .6, 1.95, 1.4)); look.copy(hD).add(V3(0, -.3, 0)); fov = 50; }
    else if (t < FANS - .1) { const k = sm(seg(t, ELEVEN, ELEVEN + .4)); cam.copy(LQ(8, .5, 2.1, lerp(1.6, .6, k))); look.copy(LQ(8, .3, 2.3, -1.9)); fov = lerp(50, 44, k); }
    else if (t < DAYAN) { cam.copy(LQ(8, 0, 2.6, -1.0)); look.copy(LQ(8, 0, 1.4, 3)); fov = 60; }
    else { cam.copy(LQ(8, 3.5, 1.6, .2)); look.copy(LQ(8, -.5, 1.6, 2.6)); fov = 56; }
  }
  // =================== 3: EV / SİMİT ===================
  if (sc === 3) {
    hom.visible = true; lights('#3a2a20', null, .85, .7, LQ(9, -2, 4.5, -2), LQ(9, 0, 0, 2));
    place(A, 9, 0, .3, 1.0, 0); A.sit(); A.armL.rotation.set(-.6, 0, 0); A.armR.rotation.set(-.6, 0, 0); simit.visible = true; simit.scale.setScalar(1.7); simit.position.copy(LQ(9, 0, .18, .92));
    const mo = Math.min(10, Math.floor(11 * seg(t, CAL0, CAL1))); calP.material = calM[mo];
    brd.visible = true; { const g = seg(t, CAL0, CAL1); brd.scale.set(.44 + .06 * g, .05 + .3 * g, .06 + .06 * g); brd.position.y = .1 - .14 * g; }
    A.face(t < 33.66 ? 'scared' : t < TVW ? 'sneaky' : Math.floor(t * 2) % 2 ? 'happy' : 'relaxed'); A.body.rotation.z = Math.sin(t * 2) * .03;
    if (t > TVW && Math.floor(t * 3) % 2) { A.armR.rotation.set(-2.8, 0, 0); }
    if (t < 33.66) { cam.copy(LQ(9, 3.6, 2.2, -1.6)); look.copy(LQ(9, 0, 1.0, 1.6)); fov = 58; }
    else if (t < TVW) { cam.copy(LQ(9, 1.4, 1.3, 3.3)); look.copy(LQ(9, 0, 1.0, .9)); fov = 55; }
    else { cam.copy(LQ(9, -2.6, 2.3, -2.4)); look.copy(LQ(9, 1.2, 1.6, 4.6)); fov = 58; }
  }
  // =================== 4: DÖNÜŞ ===================
  if (sc === 4 || (sc === 5 && t >= ASH)) {
    gym.visible = true; lights('#20242a', null, 1.0, .7, LQ(7, 3, 9, 4), LQ(7, 0, 0, 0)); crowd(true);
    const fallen = t > FAINT;
    pl.forEach((g, i) => { if (i < 2) { const u = putS(g, 7, i ? 2.4 : -2.6, 0, -4.2 - i, 0); if (t > GECTI) cheer(u, i); return; }
      const u = putS(g, 7, -3 + (i - 2) * 2, 0, 3.2 + (i % 2) * 2.2, Math.PI); u.aL.rotation.set(-.6, 0, -.3); u.aR.rotation.set(-.6, 0, .3);
      if (t > GECTI) { u.mo.scale.set(u.ms.x, u.ms.y * 4, u.ms.z); u.aL.rotation.set(-2.8, 0, -.3); u.aR.rotation.set(-2.8, 0, .3); }
      if (fallen) { const k = sm(seg(t, FAINT + i * .08, FAINT + .45 + i * .08)); g.rotation.x = -Math.PI / 2 * k; g.position.y += .15 * k; u.aL.rotation.set(-3, 0, -.6); u.aR.rotation.set(-3, 0, .6); if (k >= 1 && i < 6) { const hp = g.position.clone().add(V3(0, .3, 1.3)); if (i === 3) starRing(t, hp, hp.y, .3); } } });
    // Abdullah
    let ax = 0, az = -8.6, yaw = 0; A.face('angry');
    if (t < BACK) { ax = -20; }
    else if (t < 42.96) { const k = sm(seg(t, BACK, 42.86)); ax = lerp(-15, 0, k); az = lerp(-14, -8.6, k); yaw = k < 1 ? Math.atan2(15, 5.4) : 0; }
    place(A, 7, ax, 0, az, yaw); if (t > BACK && t < 42.86) A.walk(t, 14, 1); if (t > BACK && t < 42.86) A.face('happy');
    if (t > 42.86 && t < SERVE) { A.armL.rotation.set(-2.2 * seg(t, 43.16, 43.66), 0, 0); A.armR.rotation.set(-3.0 * seg(t, 43.56, SERVE), 0, 0); }
    if (t >= SERVE && t < 44.96) { A.armR.rotation.set(-3.0 + 2.4 * seg(t, SERVE, SERVE + .15), 0, 0); }
    if (t > 44.96) { A.face(t < FAINT ? 'sneaky' : 'happy'); }
    if (t >= ASH) { A.root.position.copy(LQ(7, 0, 0, -6.5)); A.root.rotation.y = 0; A.face('happy'); shades.visible = true; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); A.armR.rotation.set(-.3, 0, .1); }
    // top / file
    const ballP = () => { if (t < 43.56) return null; if (t < SERVE) return LQ(7, .25, lerp(1.4, 3.0, Math.sin(seg(t, 43.56, SERVE) * Math.PI / 2)), -8.4);
      const e = seg(t, SERVE, NETT); if (t < NETT) return LQ(7, .25, lerp(3.0, 2.0, e), lerp(-8.4, 0, e * e * .3 + e * .7));
      const e2 = t - NETT; return LQ(7, .25 + e2 * 1.2, Math.max(.2, 2.0 + e2 * 1.0 - 2 * e2 * e2), Math.min(16.6, e2 * 22)); };
    const bp = ballP(); if (bp && t < ASH) { vball.visible = true; vball.position.copy(bp); vball.rotation.set(t * 20, t * 13, 0);
      if (t > SERVE && t < GECTI + 1) for (let j = 0; j < 30; j++) { const d = j * .022; const tt = t - d; if (tt < SERVE) break; pk(j, bp.clone().add(V3((hash(j) - .5) * .2, (hash(j * 3) - .5) * .2, -j * (t < NETT ? .22 : .5))), j < 10 ? '#fff2a0' : j < 20 ? '#ff9a2a' : '#ff3a1a', .22 * (1 - j / 30), .9 * (1 - j / 30)); } }
    if (t > NETT) { const k = sm(seg(t, NETT, NETT + .5)); netA.rotation.set(-1.4 * k, .9 * k, 0); netB.rotation.set(-1.4 * k, -.9 * k, 0); netA.position.y = netB.position.y = 2.45 - 1.2 * k; }
    if (t > NETT && t < NETT + .4) shk = Math.max(shk, .18); if (t > FAINT && t < FAINT + .5) shk = Math.max(shk, .08);
    if (t > RET && t < RET + 3) { const e = t - RET; cnf.forEach((m, i) => { m.visible = true; m.position.copy(LQ(7, (hash(i) - .5) * 14, 9.5 - ((e * (1 + hash(i * 3)) + hash(i * 7) * 3) % 9.5), (hash(i * 5) - .5) * 14)); m.rotation.set(t * 4 + i, t * 3, 0); }); }
    const hA = H2(A);
    if (t < BACK) { cam.copy(LQ(7, 3, 3.6, 6)); look.copy(LQ(7, -9, 2.4, -2)); fov = 62; }
    else if (t < 43.06) { cam.copy(LQ(7, 2.5, 2.2, -4.0)); look.copy(A.root.position).add(V3(0, 1.2, 0)); fov = 55; }
    else if (t < 45.46) { cam.copy(LQ(7, 1.6, 2.4, -12.4)); look.copy(LQ(7, 0, 2.0, -6)); fov = 52; }
    else if (t < 47.06) { cam.copy(LQ(7, 7.5, 2.4, .5)); look.copy(LQ(7, 0, 2.0, 0)); fov = 55; }
    else if (t < ASH) { cam.copy(LQ(7, 1.5, 3.4, -1.0)); look.copy(LQ(7, -1, .5, 5)); fov = 58; }
    else { cam.copy(hA).add(V3(.3, -.05, 1.5)); look.copy(hA).add(V3(0, -.15, 0)); fov = 50; }
  }
