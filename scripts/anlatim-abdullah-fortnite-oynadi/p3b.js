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
  const inG = (t > GIN && t < ROOMF) || (t > GBACK && t < WIN - .1) || (t > TROF && t < ROOMB);
  fnG.visible = inG; cow.visible = inG && t > COWO - .3;
  if (!inG) { hom.visible = true; lights('#c8d8ff', null, .85, .6, LQ(9, -2, 4.5, -2), LQ(9, 0, 0, 2)); calP.material = calM[0]; tblG.visible = false; flw.forEach(([sg]) => sg.visible = false); }
  else lights('#8fd0ff', fogS, 1.0, .9, gw(-6, 14, 8), gw(0, 0, -2));
  gmDraw(t); fnK.material.color.setHSL((t * .3) % 1, 1, .55);
  A.root.visible = true; A.root.rotation.order = 'YXZ';
  const chair = LQ(9, 2.6, .12, 3.0);
  // oyun nesneleri
  const tubP = (() => { const k = seg(t, GIN, LANDT); const p0 = V3(-12, 16, -8), p1 = V3(-1.6, 0, -.2); const p = p0.clone().lerp(p1, k); p.y = 16 * (1 - k) * (1 - k) + Math.sin(k * 20) * .3 * (1 - k); return p; })();
  fnTub.position.copy(tubP); fnTub.rotation.set(t < LANDT ? Math.sin(t * 5) * .15 : 0, t < LANDT ? .9 : .3, t > LANDT && t < LANDT + .4 ? .3 : 0); fnProp.rotation.y = t * 25;
  fnLid.rotation.x = -1.7 * sm(seg(t, CHEST, CHEST + .5)); fnRay.visible = t > CHEST + .2 && t < 9.8; fnRay.material.opacity = .45 + .15 * Math.sin(t * 8);
  fnSlip.visible = t > SLIP - .4 && t < 12.3; if (fnSlip.visible) { const k = sm(seg(t, SLIP - .4, SLIP + .4)); fnSlip.position.set(0, .6 + 2.0 * k, 1.5 - 1.1 * k); fnSlip.rotation.set(0, t * 3, .3 * Math.sin(t * 4)); if (t > 9.2) { fnSlip.position.set(.15, 2.45, .25); fnSlip.rotation.set(-1.2, 0, 0); } }
  fnChest.visible = t < 12.3;
  fnWalls.forEach((w, i) => { const a = i * Math.PI / 2; const k = sm(seg(t, WALL + i * .2, WALL + i * .2 + .3)) * (1 - sm(seg(t, TOIL - .3, TOIL))); w.visible = k > .01; w.position.set(Math.sin(a) * 1.4, k, Math.cos(a) * 1.4); w.rotation.y = a; w.scale.set(2.0, 2.0 * k, .15); });
  const toiK = t > ROOMB ? 1 : sm(seg(t, TOIL - .2, TOIL + .3)); fnToi.visible = toiK > .01; fnToi.scale.setScalar(.1 + .9 * toiK + (t < TOIL + .5 ? .15 * Math.sin(seg(t, TOIL, TOIL + .5) * Math.PI) : 0));
  // fırtına
  const R = t < STORM ? 17 - .1 * t : 17 + 70 * seg(t, STORM, STORM + 1.6) ** 1.5;
  fnStorm.forEach((m, i) => { const a = i / 46 * 6.283 + t * .05; m.position.set(Math.cos(a) * R, 3 + 2.5 * hash(i) + Math.sin(t + i) * .3, Math.sin(a) * R); m.scale.setScalar(3.2 + hash(i * 3) * 1.5); });
  { const a = (40 / 46) * 6.283 + t * .05 + .2; fnEyes.position.set(Math.cos(a) * (R - 3.5), 4.5, Math.sin(a) * (R - 3.5)); fnEyes.lookAt(fnG.localToWorld(V3(0, 4, 0))); fnEyes.scale.setScalar(t > STORM - .3 ? 1.4 : 1); }
  // osuruk bulutu (oyun)
  fnCl.forEach((m, i) => { const e = t - FART; m.visible = e > 0 && t < ROOMB; if (!m.visible) return; const r = Math.min(15, e * 3.2) * (.3 + .7 * hash(i)); const a = hash(i * 5) * 6.283; m.position.set(Math.cos(a) * r, 1 + hash(i * 7) * 3 + Math.min(4, e * .4), Math.sin(a) * r); m.scale.setScalar(1.5 + 2.5 * hash(i * 3) + Math.min(2, e * .3)); m.material.opacity = .3; if (t > TROF) m.visible = false; });
  // ağaçlar
  fnTrees.forEach(([g, p0], i) => { const e = t - TREES - hash(i) * .5; g.position.copy(p0); g.rotation.set(0, 0, 0); if (e > 0) { g.position.y += e * e * 9 + e * 4; g.position.x += p0.x * e * .3; g.rotation.set(e * (2 + hash(i)), e * 3, e * 1.5); } });
  // güneş
  { const k = sm(seg(t, SUN + .3, SUN + .8)); fnSH.position.set(2.5 - 2.5 * k, -1.5 + 1.4 * k, 3.2); fnSH.visible = t > SUN - .2; fnSE.forEach(m => m.scale.set(.5, .6 * (t > SUN + .5 ? .25 : 1), .1)); fnSM.scale.set(1.2, t > SUN + .5 ? .15 + .1 * Math.sin(t * 20) : .35, .1); fnSun.position.y = 22 + (t > SUN ? .3 * Math.sin(t * 9) : 0); }
  // kupa + inek
  { const k = sm(seg(t, TROF, TROF + .5)); fnCup.visible = t > TROF; fnCup.position.set(3.6, 0, -.2); fnCup.scale.setScalar(.01 + k * (1 + .2 * Math.sin(seg(t, TROF, TROF + .6) * Math.PI))); fnCup.rotation.y = -.4; }
  if (cow.visible) { const k = sm(seg(t, COWO - .2, COWO + .4)); cow.position.set(3.6, 1.4 + .9 * k + (t > COWO + .4 ? .15 * Math.abs(Math.sin(t * 6)) : 0), -.2); cow.rotation.set(0, -.9 + (t > FART2 ? Math.sin(t * 30) * .05 : 0), 0); cow.scale.setScalar(1.5); }
  // karakter: oyun içi
  if (inG) {
    A.root.position.copy(gw(0, 0, 0)); A.root.rotation.y = 0; A.face('happy');
    if (t < LANDT) { A.root.position.copy(fnG.localToWorld(tubP.clone().add(V3(0, .3, 0)))); A.root.rotation.y = .9; A.sit(); A.armL.rotation.set(-2.8, 0, .5); A.armR.rotation.set(-2.8, 0, -.5); A.face('happy'); }
    else if (t < CHEST) { A.face('shock'); A.root.position.y += t < LANDT + .4 ? 1.2 * Math.sin(seg(t, LANDT, LANDT + .4) * Math.PI) : 0; }
    else if (t < 9.2) { A.face('happy'); A.armL.rotation.set(-1.2, 0, .2); A.armR.rotation.set(-1.2, 0, -.2); }
    else if (t < RIVS) { A.face('happy'); A.armR.rotation.set(-3.0, 0, -.1); }
    else if (t < TOIL) { A.face('scared'); A.armR.rotation.set(-3.0, 0, -.1); A.armL.rotation.set(-1.8, 0, .4); A.root.rotation.y = Math.sin(t * 7) * .8; }
    if (t > TOIL - .2) { A.root.position.copy(gw(0, .95 * toiK, .3)); A.root.rotation.y = 0; A.sit(); A.face(t < ROOMF ? 'shock' : 'relaxed'); A.armL.rotation.set(-.4, 0, .2); A.armR.rotation.set(-.4, 0, -.2); }
    if (t > GBACK && t < WIN) { A.face('sneaky'); }
    if (t > TROF) { A.face('happy'); A.armL.rotation.set(-2.7, 0, .4); A.armR.rotation.set(-2.7, 0, -.4); }
    if (t > COWO) A.face('shock');
    if (t > FART2 + .2) { const e = t - FART2 - .2; A.root.position.add(V3(-e * 4, e * 5 - e * e * 3, -e * 2)); A.root.rotation.z = e * 6; A.root.rotation.x = e * 4; A.face('scared'); }
  } else {
    A.root.position.copy(chair); A.root.rotation.y = 0; A.sit(); A.face('happy');
    A.armL.rotation.set(-1.25, 0, .15); A.armR.rotation.set(-1.25, 0, -.15); A.armR.rotation.x += .06 * Math.sin(t * 25); A.armL.rotation.x += .06 * Math.sin(t * 22 + 1);
    if (t > ROOMF && t < FART) { A.face('shock'); A.body.scale.set(1.06 + .03 * Math.sin(t * 40), 1, 1.1); } else A.body.scale.set(1, 1, 1);
    if (t > FART && t < GBACK) { A.face('shock'); A.root.position.y += .3 * Math.sin(seg(t, FART, FART + 1.2) * Math.PI) + (t < FART + 1 ? .03 * Math.sin(t * 50) : 0); }
    if (t > WIN && t < TROF) { const s = Math.sin(t * Math.PI * 3); A.face('happy'); A.root.position.y += Math.abs(s) * .18; A.armL.rotation.set(-2.8 + s * .3, 0, .4); A.armR.rotation.set(-2.8 - s * .3, 0, -.4); }
    if (t > ROOMB) { A.face('scared'); A.root.position.y += t < ROOMB + .5 ? .3 * Math.sin(seg(t, ROOMB, ROOMB + .5) * Math.PI) : 0; }
    if (t > DADI) { A.root.rotation.y = -2.2 * sm(seg(t, DADI + .4, DADI + 1.2)); A.face('sneaky'); A.armL.rotation.set(-.3, 0, .1); A.armR.rotation.set(-.3, 0, -.1); }
    if (t > ASH) { A.face('happy'); shades.visible = true; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); A.head.rotation.x = .2 * Math.max(0, Math.sin(t * Math.PI * 2)); }
  }
  // rakipler
  const rivOn = inG && t > RIVS;
  for (let i = 0; i < 5; i++) { const g = stud[i]; if (!rivOn) continue; const a = i / 5 * 6.283 + .6; const r = t < 11.4 ? 8 - 4.6 * sm(seg(t, RIVS, 11.4)) : 3.4; const u = putS(g, fnG.localToWorld(V3(Math.cos(a) * r, 0, Math.sin(a) * r)), Math.atan2(-Math.cos(a), -Math.sin(a))); g.rotation.order = 'YXZ';
    if (t < 11.4) { u.lL.rotation.x = Math.sin(t * 14 + i) * .8; u.lR.rotation.x = -Math.sin(t * 14 + i) * .8; u.aR.rotation.set(-1.5, 0, 0); }
    else if (t < FART) { u.mo.scale.set(u.ms.x * 1.4, u.ms.y * 3, u.ms.z); u.aL.rotation.set(-.5, 0, .5); u.aR.rotation.set(-.5, 0, -.5); }
    else if (t < FAINT) { const d = t > DANCE ? 1 : 0; u.hd.rotation.z = Math.sin(t * 9 + i) * .2; u.aL.rotation.set(-2.8 + Math.sin(t * 10 + i) * .6 * d, 0, .5); u.aR.rotation.set(-2.8 - Math.sin(t * 10 + i) * .6 * d, 0, -.5); if (d) { g.rotation.y += t * 6 + i; u.lL.rotation.x = Math.max(0, Math.sin(t * 10 + i)) * .8; g.position.y += Math.abs(Math.sin(t * 10 + i)) * .2; } u.mo.scale.set(u.ms.x * .6, u.ms.y * .6, u.ms.z); }
    else { const k = sm(seg(t, FAINT + i * .12, FAINT + i * .12 + .4)); g.rotation.x = -1.5 * k; g.position.y += .2 * k; u.aL.rotation.set(-2.8, 0, .5); u.aR.rotation.set(-2.8, 0, -.5); u.mo.scale.set(u.ms.x, u.ms.y * 3, u.ms.z); if (k > .9 && i < 3) for (let s = 0; s < 3; s++) { const aa = t * 5 + s * 2.1; pk(i * 3 + s, g.position.clone().add(V3(Math.cos(aa) * .4, .3, Math.sin(aa) * .4)).add(V3(Math.sin(g.rotation.y) * -1.1, 0, Math.cos(g.rotation.y) * -1.1)), '#ffe14a', .07, 1); } } }
  // parçacıklar
  if (t > LANDT && t < LANDT + .9) for (let j = 0; j < 20; j++) { const e = t - LANDT, a = j * .9; pk(20 + j, fnG.localToWorld(tubP.clone().add(V3(Math.cos(a) * e * 3, .5 + e * 4 - e * e * 7, Math.sin(a) * e * 3))), '#7ad0ff', .12, 1); }
  if (t > 8.0 && t < 12.0) for (let j = 0; j < 10; j++) { const a = t * 3 + j * .63; pk(20 + j, fnSlip.getWorldPosition(V3(0, 0, 0)).add(V3(Math.cos(a) * .5, Math.sin(a * 1.3) * .4, Math.sin(a) * .5)), '#fff2a0', .05, 1); }
  // baba
  let hO = null; if (t > DADI) { osman.root.visible = true; walkTo(osman, LQ(9, -4.8, 0, -1.0), LQ(9, 1.0, 0, 1.8), DADI, DADI + 1.5, .93); if (t > DADI + 1.5) { talk(osman, SAY, ASH - .2, 'angry'); osman.armL.rotation.set(0, 0, .9); osman.armR.rotation.set(-1.6 - (Math.floor(t * 6) % 2) * .3 * (t < ASH ? 1 : 0), 0, 0); } hO = H2(osman); }
  const bt = butt(A), hA = H2(A), fA = fw(A);
  if (!inG && t < GBACK + .5) fartFX(FART, bt, 2.2, .9);
  if (cow.visible && t > FART2) { const cb = cow.localToWorld(V3(0, 1.2, -.9)); fartFX(FART2, cb, 2.5, 1); }
  // kamera
  const full = () => { cam.copy(LQ(9, 2.6, 1.3, 3.5)); look.copy(LQ(9, 2.6, 1.3, 4.02)); fov = 70; };
  const face = () => { cam.copy(hA).add(fA.clone().multiplyScalar(.75)).add(V3(-.3, -.3, 0)); look.copy(hA).add(V3(0, -.3, 0)); fov = 64; };
  const wide = () => { cam.copy(LQ(9, .4, 2.0, 1.4)); look.copy(LQ(9, 2.5, 1.0, 3.3)); fov = 58; };
  if (t < 2.0) { cam.copy(LQ(9, .6, 2.0, 1.2)); look.copy(LQ(9, 2.6, 1.0, 3.4)); fov = 56; }
  else if (t < GIN) { const k = sm(seg(t, 2.0, GIN)); cam.copy(LQ(9, .6, 2.0, 1.2).lerp(LQ(9, 2.6, 1.3, 3.7), k)); look.copy(LQ(9, 2.6, 1.0, 3.4).lerp(LQ(9, 2.6, 1.3, 4.02), k)); fov = 56 + 14 * k; }
  else if (t < LANDT) { const tp = fnG.localToWorld(tubP.clone()); cam.copy(tp).add(V3(5, 2.5, 6)); look.copy(tp).add(V3(0, .8, 0)); fov = 58; }
  else if (t < 7.4) { cam.copy(gw(2.2, 1.8, 4.6)); look.copy(gw(0, .8, .8)); fov = 58; }
  else if (t < 9.8) { cam.copy(gw(.9, 1.8, 3.4)); look.copy(gw(0, 1.8, .5)); fov = 58; }
  else if (t < 11.8) { cam.copy(gw(0, 7, 9)); look.copy(gw(0, 0, 0)); fov = 58; }
  else if (t < ROOMF) { cam.copy(gw(3, 3.2, 6.5)); look.copy(gw(0, 1.2, 0)); fov = 58; }
  else if (t < FART) face();
  else if (t < GBACK) wide();
  else if (t < 22.4) { cam.copy(gw(5, 4, 9)); look.copy(gw(0, 1.4, 0)); fov = 60; }
  else if (t < DANCE - .2) { cam.copy(gw(0, 34, 30)); look.copy(gw(0, 0, 0)); fov = 62; }
  else if (t < TREES - .2) { cam.copy(gw(0, 2.6, 7.5)); look.copy(gw(0, 1.0, 1.5)); fov = 62; }
  else if (t < SUN - .1) { cam.copy(gw(0, 5, 18)); look.copy(gw(0, 5, 0)); fov = 62; }
  else if (t < WIN - .1) { cam.copy(gw(10, 22, -21.5)); look.copy(gw(10, 22, -30)); fov = 50; }
  else if (t < 31.9) full();
  else if (t < TROF) face();
  else if (t < ROOMB) { cam.copy(gw(1.2, 3.2, 7.0)); look.copy(gw(2.6, 2.8, 0)); fov = 58; }
  else if (t < DADI + .2) wide();
  else if (t < SAY - .1) { cam.copy(LQ(9, -1.0, 2.2, 3.8)); look.copy(LQ(9, 1.4, .9, 2.0)); fov = 60; }
  else if (t < ASH) { cam.copy(hO).add(fw(osman).multiplyScalar(1.7)).add(V3(0, -.35, 0)); look.copy(hO).add(V3(0, -.5, 0)); fov = 55; }
  else face();
  if ((t > FART && t < FART + .6) || (t > FART2 && t < FART2 + .6) || (t > LANDT && t < LANDT + .4)) shk = Math.max(shk, .12);
  if (t > GIN - .2 && t < GIN + .3) { fl = Math.max(fl, 1 - Math.abs(t - GIN) / .3); fcol = '#fff'; }
