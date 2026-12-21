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
  const inTD = t > TDIN && t < BACK;
  tdG.visible = inTD;
  if (!inTD) { hom.visible = true; lights('#c8d8ff', null, .85, .6, LQ(9, -2, 4.5, -2), LQ(9, 0, 0, 2)); calP.material = calM[0]; tblG.visible = false; flw.forEach(([sg]) => sg.visible = false); }
  else lights('#8fd0ff', fogS, 1.0, .9, td(-6, 14, 4), td(0, 0, -4));
  gmDraw(t); pvK.material.color.setHSL((t * .3) % 1, 1, .55);
  A.root.visible = true; A.root.rotation.order = 'YXZ';
  const chair = LQ(9, 2.6, .12, 3.0), mon = LQ(9, 2.6, 1.0, 4.0);
  if (!inTD) {
    A.root.position.copy(chair); A.root.rotation.y = 0; A.sit(); A.face('happy');
    A.armL.rotation.set(-1.25, 0, .15); A.armR.rotation.set(-1.25, 0, -.15); A.armR.rotation.x += .06 * Math.sin(t * 25); A.armL.rotation.x += .06 * Math.sin(t * 22 + 1);
    if (t > RIV && t < HIT) A.face(t < WOOD ? 'shock' : 'scared');
    if (t > HIT && t < FART) { A.face(t > LOW ? 'scared' : 'shock'); A.body.rotation.x = .15; A.armR.rotation.x += .15 * Math.sin(t * 30); }
    if (t > 15.5 && t < FART) { A.body.scale.set(1.06 + .03 * Math.sin(t * 40), 1, 1.1); } else A.body.scale.set(1, 1, 1);
    if (t > FART && t < 20.8) { A.face('shock'); A.body.rotation.x = 0; A.root.position.y += .3 * Math.sin(seg(t, FART, FART + 1.2) * Math.PI) + (t < FART + 1 ? .03 * Math.sin(t * 50) : 0); }
    if (t > 20.8 && t < SUCK) { A.face('happy'); A.armL.rotation.set(-2.6, 0, .3); A.armR.rotation.set(-2.6, 0, -.3); }
    if (t > SUCK && t < PULL) { A.face('scared'); A.armL.rotation.set(-1.6, 0, .2); A.armR.rotation.set(-1.6, 0, -.2); A.root.position.add(V3(0, .02 * Math.sin(t * 40), .08 * seg(t, SUCK, PULL))); }
    if (t > PULL && t < TDIN) { const k = seg(t, PULL, TDIN); const e = k * k; A.face('scared'); A.root.position.copy(chair.clone().lerp(mon.clone().add(V3(0, -.3, 0)), e)); A.root.position.y += Math.sin(k * Math.PI) * .4; A.root.rotation.y = k * 14; A.root.scale.set(1 - .95 * e, 1 - .95 * e, (1 - .95 * e) * (1 + 1.5 * k)); A.armL.rotation.set(-2.8, 0, .4); A.armR.rotation.set(-2.8, 0, -.4); A.legL.rotation.x = -.6; A.legR.rotation.x = .4; }
    if (t > BACK) { const k = seg(t, BACK, BACK + .6); if (k < 1) { A.root.position.copy(mon.clone().add(V3(0, -.3, 0)).lerp(chair, sm(k))); A.root.position.y += Math.sin(k * Math.PI) * .5; A.root.rotation.y = (1 - k) * 10; A.root.scale.setScalar(.1 + .9 * k); A.face('shock'); } else A.face('happy'); }
    if (t > WINS + .4 && t < MOMI) { const s = Math.sin(t * Math.PI * 3); A.root.position.y += Math.abs(s) * .18; A.armL.rotation.set(-2.8 + s * .3, 0, .4); A.armR.rotation.set(-2.8 - s * .3, 0, -.4); A.face('happy'); }
    if (t > MOMI) { A.root.rotation.y = -2.2 * sm(seg(t, MOMI + .4, MOMI + 1.2)); A.face('sneaky'); A.armL.rotation.set(-.3, 0, .1); A.armR.rotation.set(-.3, 0, -.1); }
    if (t > ASH) { A.face('happy'); shades.visible = true; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); A.head.rotation.x = .2 * Math.max(0, Math.sin(t * Math.PI * 2)); }
    if (!(t > HIT && t < FART)) A.body.rotation.x = 0;
  } else {
    const ap = td(0, 0, 0); A.root.position.copy(ap); A.root.rotation.y = Math.PI; A.face('shock');
    if (t < LAND) { const k = seg(t, TDIN, LAND); A.root.position.y += 14 * (1 - k * k); A.root.rotation.y = Math.PI + (1 - k) * 12; A.armL.rotation.set(-2.8, 0, .5); A.armR.rotation.set(-2.8, 0, -.5); A.face('scared'); }
    else if (t < LAND + .4) { A.root.scale.set(1.2, .8, 1.2); A.face('shock'); }
    if (t > SWARM && t < FART2 - 1.2) { A.face('scared'); A.armL.rotation.set(-1.8, 0, .3); A.armR.rotation.set(-1.8, 0, -.3); A.root.position.x += Math.sin(t * 6) * .3; A.root.rotation.y = Math.PI + Math.sin(t * 6) * .6; }
    if (t > FART2 - 1.2 && t < FART2) { A.face('sneaky'); A.body.scale.set(1.06 + .03 * Math.sin(t * 40), 1, 1.1); }
    if (t > FART2 && t < POPS) { A.face('shock'); A.root.position.y += .5 * Math.sin(seg(t, FART2, FART2 + 1.2) * Math.PI); }
    if (t > POPS) { const s = Math.sin(t * Math.PI * 3); A.face('happy'); A.root.position.y += Math.abs(s) * .3; A.armL.rotation.set(-2.8 + s * .3, 0, .4); A.armR.rotation.set(-2.8 - s * .3, 0, -.4); }
    // balonlar
    const pr = (t - FART2) * 9; const apl = V3(0, 0, 0);
    tdBal.forEach(([m, bits], i) => { const d = (t - TDIN) * 3.0 - i * .52 + 8; m.visible = false; bits.forEach(b => b.visible = false); if (d < 0) return; const [x, z] = tdAt(Math.min(d, tdLen)); const off = (hash(i * 7) - .5) * .6; const p = V3(x + off, .9 + .15 * Math.sin(t * 3 + i), z + (hash(i * 9) - .5) * .6);
      const dist = Math.hypot(p.x - apl.x, p.z - apl.z); const popT = FART2 + dist / 9;
      if (t < popT) { m.visible = true; m.position.copy(p); const sc = t > popT - .12 ? 1 + 2 * (t - popT + .12) : 1; m.scale.set(.36 * sc, .44 * sc, .36 * sc); }
      else if (t < popT + .6) { const e = t - popT; bits.forEach((b, k) => { b.visible = true; const a = k * 1.57 + i; b.position.copy(p).add(V3(Math.cos(a) * e * 3, e * 2 - e * e * 6, Math.sin(a) * e * 3)); b.rotation.set(e * 9, e * 7 + k, 0); }); } });
    tdRing.visible = tdRing2.visible = t > FART2 && t < FART2 + 2.2; if (tdRing.visible) { const r = .5 + pr; tdRing.position.set(0, .4, 0); tdRing.scale.set(r, r, 1); tdRing.material.opacity = .9 * (1 - seg(t, FART2, FART2 + 2.2)); tdRing2.position.set(0, .6, 0); tdRing2.scale.set(r * .8, r * .8, 1); }
    // kuleler
    tdTow.forEach((p, i) => { p.rotation.y = t > TOWR && t < FART2 ? t * 14 + i : Math.atan2(Math.sin(t + i), Math.cos(t * .7 + i)); p.position.y = 1.3 + (t > TOWR && t < FART2 ? .05 * Math.sin(t * 40 + i) : 0); });
    let pi = 0; if (t > SWARM && t < FART2) tdTow.forEach((p, i) => { for (let k = 0; k < 4; k++) { const ph = ((t * 2.5 + k * .25 + i * .13) % 1); const a = p.rotation.y; const q = tdG.localToWorld(p.position.clone().add(V3(Math.sin(a) * (0.7 + ph * 9), .05 + ph * 1.5, Math.cos(a) * (0.7 + ph * 9)))); pk(pi++, q, '#222', .09, 1); } });
  }
  const bt = butt(A), hA = H2(A), fA = fw(A);
  if (t < TDIN) fartFX(FART, bt, 2.2, .9); else if (inTD) fartFX(FART2, bt, 4.5, 1);
  // anne
  let hM = null; if (t > MOMI) { const u = putS(mom, LQ(9, 0, 0, 0), 0); walkTo({ root: mom, walk: () => { u.lL.rotation.x = Math.sin(t * 14) * .8; u.lR.rotation.x = -Math.sin(t * 14) * .8; } }, LQ(9, -4.8, 0, -1.0), LQ(9, 1.0, 0, 1.8), MOMI, MOMI + 1.5, .93);
    if (t > MOMI + 1.5 && t < SAY) { u.aL.rotation.set(0, 0, 1.2); u.aR.rotation.set(0, 0, -1.2); }
    if (t > SAY && t < ASH - .2) { u.mo.scale.set(u.ms.x, u.ms.y * (Math.floor(t * 7) % 2 ? 4 : 1), u.ms.z); u.aR.rotation.set(-1.6 - (Math.floor(t * 6) % 2) * .3, 0, 0); u.aL.rotation.set(0, 0, 1.2); }
    hM = mom.position.clone().add(V3(0, 1.2, 0)); }
  // kamera
  const full = () => { cam.copy(LQ(9, 2.6, 1.3, 3.5)); look.copy(LQ(9, 2.6, 1.3, 4.02)); fov = 70; };
  const face = () => { cam.copy(hA).add(fA.clone().multiplyScalar(.75)).add(V3(-.3, -.3, 0)); look.copy(hA).add(V3(0, -.3, 0)); fov = 64; };
  const wide = () => { cam.copy(LQ(9, .4, 2.0, 1.4)); look.copy(LQ(9, 2.5, 1.0, 3.3)); fov = 58; };
  if (t < 2.4) { cam.copy(LQ(9, .6, 2.0, 1.2)); look.copy(LQ(9, 2.6, 1.0, 3.4)); fov = 56; }
  else if (t < 13.3) full();
  else if (t < 15.4) face();
  else if (t < 18.0) full();
  else if (t < 20.6) wide();
  else if (t < SUCK) full();
  else if (t < 23.9) { cam.copy(LQ(9, 1.3, 1.6, 3.2)); look.copy(LQ(9, 2.7, 1.15, 4.0)); fov = 60; }
  else if (t < TDIN) { cam.copy(LQ(9, .9, 1.5, 2.4)); look.copy(LQ(9, 2.6, 1.0, 3.6)); fov = 62; }
  else if (t < SWARM) { cam.copy(td(0, 13, 10)); look.copy(td(0, 0, -4)); fov = 60; }
  else if (t < TOWR) { cam.copy(td(1.0, 1.6, -4.5)); look.copy(td(-6, 1, -2)); fov = 58; }
  else if (t < 34.4) { cam.copy(td(-3.0, 2.6, -2.2)); look.copy(td(-5.5, 1.3, -4.5)); fov = 55; }
  else if (t < FART2) face();
  else if (t < POPS) { cam.copy(td(0, 15, 9)); look.copy(td(0, 0, -3)); fov = 62; }
  else if (t < BACK) { cam.copy(hA).add(V3(0, .6, -4.2)); look.copy(hA).add(V3(0, -.4, 0)); fov = 60; }
  else if (t < WINS) wide();
  else if (t < 43.0) full();
  else if (t < MOMI) face();
  else if (t < SAY - .1) { cam.copy(LQ(9, -1.0, 2.2, 3.8)); look.copy(LQ(9, 1.4, .9, 2.0)); fov = 60; }
  else if (t < ASH) { const yw = mom.rotation.y; cam.copy(hM).add(V3(Math.sin(yw), 0, Math.cos(yw)).multiplyScalar(1.4)); look.copy(hM).add(V3(0, -.05, 0)); fov = 52; }
  else face();
  if ((t > FART && t < FART + .6) || (t > FART2 && t < FART2 + .7)) shk = Math.max(shk, .12);
  if (t > PULL && t < TDIN) shk = Math.max(shk, .05);
  if (t > TDIN - .25 && t < TDIN + .3) { fl = Math.max(fl, 1 - Math.abs(t - TDIN) / .3); fcol = '#fff'; }
  if (t > BACK - .25 && t < BACK + .3) { fl = Math.max(fl, 1 - Math.abs(t - BACK) / .3); fcol = '#fff'; }
  if (t > SUCK - .3 && t < 24.0) fC.forEach(m => m.visible = false);
