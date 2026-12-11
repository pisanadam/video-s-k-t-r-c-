  const sm = x => x * x * (3 - 2 * x);
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const H2 = c => c.headPos();
  const pk = (i, p, col, s, op) => { const m = prt[i]; m.visible = true; m.position.copy(p); m.scale.setScalar(s); m.material.color.set(col); m.material.opacity = op; };
  const place = (c, i, x, y, z, yw) => { c.root.visible = true; c.root.rotation.order = 'YXZ'; c.root.position.copy(LQ(i, x, y, z)); c.root.rotation.y = yw; };
  const fw = c => V3(Math.sin(c.root.rotation.y), 0, Math.cos(c.root.rotation.y));
  const nose = (c, on) => { c.armL.rotation.x = -2.4; c.armL.rotation.z = -.45; };
  const holdSos = (c, pT) => { c.armR.rotation.x = -1.4; c.armR.rotation.z = 0; sos.visible = true; c.root.updateMatrixWorld(true); sos.position.copy(c.armR.localToWorld(V3(0, -.8, .1))); sos.rotation.set(0, c.root.rotation.y, 0); const pr = t > pT && t < pT + .3; sosBtn.position.z = .07 - (pr ? .03 : 0); sosBtn.material.color.set(t > pT && Math.floor(t * 8) % 2 ? '#ff6060' : '#c01010'); c.face(t < pT ? 'angry' : 'sneaky'); };
  const sc = t < SB[1] ? 1 : t < SB[2] ? 2 : t < SB[3] ? 3 : t < SB[4] ? 4 : 5;
  const SOt = [SO1, SO2, SO3, SO4, SO5][sc - 1], Bt = [B1, B2, B3, B4, B5][sc - 1];
  const press = t > SOt && t < Bt + .7, PR = sc === 3 ? A : J;
  const D = doc; let camSet = false;
  A.face('happy'); J.face('happy');
  // =================== 1: ASANSÖR ===================
  if (sc === 1) {
    elv.visible = true; const es = t > STOP && t < STOP + .9 ? .05 * (1 - seg(t, STOP, STOP + .9)) : 0; elv.position.copy(LQ(1, Math.sin(t * 50) * es, Math.sin(t * 43) * es, 0));
    const flick = t > STOP && t < D1 + 1 ? (Math.floor(t * 9) % 3 ? 1 : .35) : 1; lights('#15181c', null, .9 * flick, .6 * flick, LQ(1, 2, 6, 4), LQ(1, 0, 0, 0));
    place(A, 1, -.5, 0, -.1, 0); place(J, 1, .5, 0, -.1, 0);
    if (t < N1) { A.face('happy'); A.head.rotation.y = Math.sin(t * 1.5) * .3; if (t > 2.0) { holdSos(J, 99); J.face('sneaky'); } }
    else if (t < FART) { A.face('happy'); A.head.rotation.x = -.2; }
    else { A.face(t < FART + .6 ? 'shock' : 'sneaky'); if (t < FART + 1) A.root.position.y += Math.abs(Math.sin(t * 30)) * .05 * (1 - seg(t, FART, FART + 1));
      if (t > FART + .8 && !press) { nose(J); J.face('shock'); J.head.rotation.y = .6; }
      if (t > STOP && t < STOP + .5) { A.body.rotation.z = Math.sin(t * 30) * .1; J.body.rotation.z = -Math.sin(t * 30) * .1; } }
    if (press) { holdSos(J, B1); nose(J); }
    if (t > FART) { const gf = seg(t, FART, GAS + 1.8), clr = 1 - seg(t, 17.4, 18.3) * .6; fC.forEach((m, j) => { if (j > 34) return; m.visible = true; m.position.copy(LQ(1, (hash(j) - .5) * 2.2 + Math.sin(t * .7 + j) * .1, .2 + hash(j * 3) * 2.7 * gf, -1.1 + hash(j * 5) * 1.5 + Math.cos(t * .6 + j) * .1)); m.scale.setScalar(.25 + .25 * hash(j * 7)); m.material.opacity = .17 * clr * Math.min(1, gf * 3); });
      const ee = t - FART; if (ee < .9) { const src = held(A, 0, .5, -.3); rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.3 + qq * 1.6); r.material.opacity = .8 * (1 - qq); }); } }
    if (t > STOP && t < STOP + .4) shk = Math.max(shk, .1);
    hatch.rotation.z = t > D1 ? -1.7 * sm(seg(t, D1, D1 + .35)) : 0;
    if (t > D1 + .7) { gmask.visible = true; const k = seg(t, 16.3, 16.75); place(D, 1, 0, lerp(3.3, 0, k * k), .6, Math.PI); D.face('angry');
      if (k < 1) { D.legL.rotation.x = -.6; D.legR.rotation.x = -.3; D.armL.rotation.z = -2.6; D.armR.rotation.z = 2.6; }
      else { const sq = t < 16.95 ? .12 * Math.sin(seg(t, 16.75, 16.95) * Math.PI) : 0; D.root.position.y -= sq; if (t > 17.0) { D.armL.rotation.z = .6; D.armR.rotation.z = -.6; D.armL.rotation.x = D.armR.rotation.x = -.3; } if (t > 16.75 && t < 16.9) shk = Math.max(shk, .06); } }
    const hA = H2(A);
    if (t < N1) { cam.copy(LQ(1, 1.0, 1.7, 3.8)); look.copy(LQ(1, 0, 1.3, -.2)); fov = 55; }
    else if (t < FART) { cam.copy(LQ(1, .7, 1.6, 2.8)); look.copy(LQ(1, -.1, 1.3, -.2)); fov = 55; }
    else if (t < GAS) { cam.copy(hA).add(V3(.45, -.15, 1.5)); look.copy(hA).add(V3(0, -.35, 0)); fov = 52; }
    else if (t < SOt) { cam.copy(LQ(1, 1.4, 2.0, 3.6)); look.copy(LQ(1, 0, 1.3, -.3)); fov = 62; }
    else if (!press || t > Bt + .5) { cam.copy(LQ(1, 1.5, 1.4, 3.8)); look.copy(LQ(1, 0, 1.8, 0)); fov = 66; camSet = true; }
  }
  // =================== 2: SICAK HAVA BALONU ===================
  else if (sc === 2) {
    bal.visible = true; const by = Math.sin(t * .8) * .15; bal.position.copy(LQ(2, 0, by, 0)); cloudsB.forEach((c, i) => c.position.x = ((hash(i * 7) - .5) * 40 + t * .8 + 20) % 40 - 20);
    lights('#8fd3ff', fogS, 1.1, .9, LQ(2, 10, 20, 10), LQ(2, 0, 0, 0));
    place(A, 2, -.45, .1 + by, .05, 0); place(J, 2, .45, .1 + by, .05, 0);
    if (t < 20.3) { A.face('happy'); A.armL.rotation.z = -.3; J.face('happy'); J.armR.rotation.z = .3; }
    else if (t < POO) { A.face('angry'); A.root.position.x += Math.sin(t * 45) * .015; A.body.rotation.x = .15; }
    else { A.face(t < POO + .5 ? 'relaxed' : 'sneaky'); if (t > POO + .4 && !press) { nose(J); J.face('shock'); J.head.rotation.y = .7; } }
    if (press) { holdSos(J, B2); nose(J); }
    if (t > POO && t < D2 + 3) for (let j = 0; j < 8; j++) { const q = (t * .9 + hash(j)) % 1; pk(j, LQ(2, -.45 + (hash(j * 3) - .5) * 1.2 + Math.sin(q * 9 + j) * .15, 1.0 + by + q * 1.6, .05 + (hash(j * 5) - .5) * .8), '#9ccf5a', .08 + q * .12, .5 * (1 - q)); }
    kaka.visible = t > FALL; const kk = seg(t, FALL, HIT); kaka.position.copy(LQ(2, lerp(-.45, 0, kk), lerp(-.1 + by, -58.25, kk * kk), lerp(.05, 1.05, kk))); kaka.rotation.set(0, t < HIT ? t * 6 : 0, t < HIT ? Math.sin(t * 9) * .4 : 0);
    if (t > HIT) { cow.rotation.y = Math.sin(t * 8) * .15 * (1 - seg(t, HIT + 1.2, HIT + 2)); for (let j = 8; j < 14; j++) { const q = (t * 1.1 + hash(j)) % 1; pk(j, LQ(2, (hash(j * 3) - .5) * .7, -58.0 + q * 1.2, 1.05 + (hash(j * 5) - .5) * .5), '#9ccf5a', .05 + q * .08, .55 * (1 - q)); } }
    if (t > D2) { const k = seg(t, D2, D2 + .75); place(D, 2, 1.55, lerp(16, .9, eo(k)) + by, .1, -Math.PI / 2); D.armL.rotation.x = D.armR.rotation.x = -3.0; D.face(t < PIN ? 'angry' : 'sneaky'); D.legL.rotation.x = .2; D.legR.rotation.x = -.2;
      if (t > 28.3 && t < PIN + .4) { D.armR.rotation.x = -3.0 + 1.4 * sm(seg(t, 28.3, PIN)); }
      pinM.visible = t > PIN; D.root.updateMatrixWorld(true); const hp = D.armL.localToWorld(V3(0, -.7, 0)); rope2.visible = true; rope2.position.set(hp.x, (hp.y + 40) / 2, hp.z); rope2.scale.set(1, 40 - hp.y, 1); rope2.rotation.set(0, 0, 0); }
    const hA = H2(A);
    if (t < 20.3) { cam.copy(LQ(2, 5.0, 2.6, 8.0)); look.copy(LQ(2, 0, 3.0, 0)); fov = 58; }
    else if (t < FALL) { cam.copy(hA).add(V3(.7, -.15, 1.7)); look.copy(hA).add(V3(.1, -.45, 0)); fov = 52; }
    else if (t < HIT) { const kp = kaka.position; cam.copy(kp).add(V3(1.7, .7, 2.4)); look.copy(kp); fov = 54; }
    else if (t < SOt) { cam.copy(LQ(2, 1.9, -57.5, 4.2)); look.copy(LQ(2, 0, -58.5, 1.0)); fov = 52; }
    else if (!press || t > Bt + .5) { cam.copy(LQ(2, 4.2, 2.4, 4.6)); look.copy(LQ(2, .8, 1.5, 0)); fov = 56; camSet = true; }
  }
  // =================== 3: DEV BUZDOLABI ===================
  else if (sc === 3) {
    frg.visible = true; lights('#e8f6ff', fogF, 1.15, .55, LQ(3, 2, 8, 6), LQ(3, 0, 0, 0));
    place(A, 3, -1.0, 0, .6, .35); place(J, 3, .9, 0, .4, -.35);
    const shiv = c => { c.root.position.x += Math.sin(t * 40 + (c === A ? 0 : 2)) * .01; c.armL.rotation.x = c.armR.rotation.x = -1.3; c.armL.rotation.z = .7; c.armR.rotation.z = -.7; };
    const frozen = t > ICE && t < 43.4;
    if (!press) shiv(A); if (!frozen && t < ICE) shiv(J);
    A.face(t < FRZ ? 'scared' : t < FRZ + .6 ? 'shock' : 'sneaky');
    if (t > FRZ - .2 && t < ICE) { J.face('shock'); J.head.rotation.y = .5; }
    if (frozen) { J.face('shock'); J.armL.rotation.x = J.armR.rotation.x = -2.6; J.armL.rotation.z = -.4; J.armR.rotation.z = .4; }
    if (t > 43.4) { shiv(J); J.face(t < 44.0 ? 'scared' : 'happy'); }
    if (press) holdSos(A, B3);
    const jc = LQ(3, .9, 1.05, .4);
    if (t > FRZ && t < ICE + .3) { const k = sm(seg(t, FRZ + .3, ICE)); const src = held(A, 0, .5, -.3); const p = src.clone().lerp(jc, k); for (let j = 0; j < 12; j++) { const a = j * .52 + t * 2; fC[j].visible = true; fC[j].position.copy(p).add(V3(Math.cos(a) * .25, Math.sin(a * 1.3) * .2, Math.sin(a) * .25)); fC[j].scale.setScalar(.18 + .1 * hash(j)); fC[j].material.opacity = .5; } }
    if (t > ICE && t < 43.4) { const g = eo(seg(t, ICE - .1, ICE + .4)), m = 1 - sm(seg(t, MELT + .2, 43.3)); iceC.visible = true; iceC.scale.set(1.0 * g * m + .001, 2.15 * g * m + .001, 1.0 * g * m + .001); iceC.position.copy(LQ(3, .9, 1.075 * g * m, .4)); iceC.rotation.y = -.35;
      if (t < ICE + .6) for (let j = 0; j < 12; j++) { const a = hash(j) * 6.28, q = seg(t, ICE, ICE + .6); pk(j, jc.clone().add(V3(Math.cos(a) * (.6 + q), (hash(j * 3) - .5) * 2, Math.sin(a) * (.6 + q))), '#ffffff', .05 * (1 - q), .9); } }
    if (t > MELT) { pud2.visible = true; const r = .2 + .9 * seg(t, MELT, 43.6); pud2.scale.set(r, 1, r); pud2.position.copy(LQ(3, .9, .02, .4)); }
    if (t > D3) { const k = seg(t, D3, D3 + .7); const yw = Math.atan2(.9 - .1, .4 - 1.8); place(D, 3, .1, 0, lerp(5.2, 1.8, k), k < 1 ? Math.PI : yw); if (k < 1) D.walk(t, 12, .7); D.face(t < 43.4 ? 'angry' : 'sneaky');
      D.armR.rotation.x = -1.5; dryer.visible = true; D.root.updateMatrixWorld(true); dryer.position.copy(D.armR.localToWorld(V3(0, -.75, .05))); dryer.rotation.set(0, D.root.rotation.y, 0);
      if (t > MELT && t < 43.4) { const nz = dryer.localToWorld(V3(0, 0, .35)); for (let j = 14; j < 34; j++) { const q = (t * 2.5 + hash(j * 3)) % 1; pk(j, nz.clone().lerp(jc, q).add(V3((hash(j) - .5) * q * .5, (hash(j * 5) - .5) * q * .7, 0)), q < .5 ? '#ffd0a0' : '#ff9a5a', .04 + q * .1, .7 * (1 - q * .5)); } } }
    if (t > D3 - .1 && t < D3 + .3) { fl = Math.max(fl, .5 * (1 - seg(t, D3 - .1, D3 + .3))); fcol = '#fffbe0'; }
    const hA = H2(A), hJ = H2(J);
    if (t < 33.0) { cam.copy(LQ(3, 0, 2.4, 6.2)); look.copy(LQ(3, 0, 1.3, -.8)); fov = 60; }
    else if (t < FRZ) { cam.copy(hA).add(fw(A).multiplyScalar(1.6)).add(V3(0, -.1, 0)); look.copy(hA).add(V3(0, -.35, 0)); fov = 52; }
    else if (t < ICE + 1.2) { cam.copy(LQ(3, -.1, 1.7, 3.8)); look.copy(LQ(3, 0, 1.0, .4)); fov = 56; }
    else if (t < SOt) { cam.copy(hJ).add(fw(J).multiplyScalar(1.9)).add(V3(0, -.2, 0)); look.copy(hJ).add(V3(0, -.5, 0)); fov = 54; }
    else if (!press || t > Bt + .5) { cam.copy(LQ(3, 2.4, 2.0, 4.6)); look.copy(LQ(3, .5, 1.0, .6)); fov = 58; camSet = true; }
  }
  // =================== 4: DENİZALTI ===================
  else if (sc === 4) {
    const EX = LQ(4, 60, 0, 0); const inside = t < OUTS || press;
    if (inside) { subI.visible = true; lights('#1a2228', null, .8, .35, LQ(4, 0, 5, 4), LQ(4, 0, 0, 0)); const sh = t > 47.0 && t < OUTS ? .04 : 0; subI.position.copy(LQ(4, Math.sin(t * 40) * sh, 0, 0));
      place(A, 4, -.6, 0, .2, 0); place(J, 4, .6, 0, .2, 0); A.face(t < BUB ? 'happy' : 'sneaky'); if (t > BUB + .3) { J.face('shock'); J.head.rotation.y = .6; }
      if (t > BUB && t < OUTS) for (let j = 0; j < 30; j++) { const q = (t * .8 + hash(j)) % 1, n = seg(t, BUB, OUTS); if (hash(j * 9) > n) continue; const src = held(A, 0, .5, -.3); pk(j, src.clone().add(V3((hash(j * 3) - .5) * 2.4 * q, q * 2.4, (hash(j * 5) - .5) * 1.4 * q)), '#bfe9ff', .06 + q * .16, .55); }
      if (press) { holdSos(J, B4); A.face('shock'); } }
    else { subX.visible = true; sea.visible = true; sand.visible = true; sea.position.copy(EX); sand.position.copy(EX).add(V3(0, -20.5, 0));
      let sy, tilt = 0; if (t < JUMP) { const k = seg(t, OUTS, JUMP); sy = lerp(-14, -.3, k * k); tilt = .45; } else if (t < JUMP + 1.2) { const e = t - JUMP; sy = 10 * e - 8.3 * e * e; tilt = .45 * (1 - e / 1.2); } else sy = Math.sin(t * 1.5) * .12;
      subX.position.copy(EX).add(V3(0, sy, 0)); subX.rotation.set(0, 0, tilt);
      if (t < JUMP + .3) for (let j = 0; j < 30; j++) { const q = (t * 1.6 + hash(j)) % 1; pk(j, subX.localToWorld(V3(-3.8 - q * 4, (hash(j * 3) - .5) * 1.2, (hash(j * 5) - .5) * 1.2)), '#d8f4ff', .08 + q * .18, .6 * (1 - q)); }
      [JUMP, JUMP + 1.2].forEach(s => { const e = t - s; if (e > 0 && e < 1.0) { rings.forEach((r, i) => { const qq = e + i * .12; if (qq > 1) return; r.visible = true; r.material.color.set('#ffffff'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(EX).add(V3(0, .05, 0)); r.scale.setScalar(1.5 + qq * 5); r.material.opacity = .9 * (1 - qq); }); for (let j = 30; j < 46; j++) { const a = hash(j) * 6.28, sp = 2 + hash(j * 3) * 3; pk(j, EX.clone().add(V3(Math.cos(a) * sp * e, Math.max(0, 5 * e - 6 * e * e) + .1, Math.sin(a) * sp * e)), '#ffffff', .2 * (1 - e), .9); } } });
      if (t > B4 + .6) { subX.updateMatrixWorld(true); place(A, 4, 0, 0, 0, 0); A.root.position.copy(subX.localToWorld(V3(.05, 1.2, 0))); place(J, 4, 0, 0, 0, 0); J.root.position.copy(subX.localToWorld(V3(.6, 1.2, 0)));
        A.face('happy'); A.armR.rotation.z = 2.6 + Math.sin(t * 10) * .3; J.face('sneaky'); J.armR.rotation.x = -1.5; J.armR.rotation.z = .3; J.root.rotation.y = .6;
        const k = seg(t, D4, 53.9); const p0 = EX.clone().add(V3(14, -.15, 9)), p1 = EX.clone().add(V3(2.6, -.15, 2.2)); const yw = Math.atan2(p1.x - p0.x, p1.z - p0.z);
        if (k < 1) { D.root.visible = true; D.root.rotation.order = 'YXZ'; D.root.position.copy(p0.clone().lerp(p1, k)); D.root.rotation.set(Math.PI / 2, yw, 0); D.armL.rotation.x = t * 9; D.armR.rotation.x = t * 9 + Math.PI; D.legL.rotation.x = Math.sin(t * 14) * .4; D.legR.rotation.x = -Math.sin(t * 14) * .4; D.face('angry'); for (let j = 30; j < 40; j++) { const q = (t * 3 + j / 10) % 1; pk(j, D.root.position.clone().add(V3(-Math.sin(yw) * q * 1.5, .1, -Math.cos(yw) * q * 1.5)), '#ffffff', .12 * (1 - q), .8 * (1 - q)); } }
        else { D.root.visible = true; D.root.rotation.order = 'YXZ'; D.root.position.copy(p1).add(V3(0, -1.05 + Math.sin(t * 3) * .05, 0)); D.root.rotation.set(0, yw + Math.PI * .1, 0); D.armR.rotation.z = 2.4 + Math.sin(t * 8) * .3; D.face('happy'); } } }
    const under = !inside && t < JUMP - .1;
    if (!inside) { if (under) lights('#0b3a5a', fogU, .9, .6, EX.clone().add(V3(5, 20, 5)), EX); else lights('#8fd3ff', null, 1.1, .9, EX.clone().add(V3(10, 20, 10)), EX); }
    const hA = H2(A);
    if (t < BUB) { cam.copy(LQ(4, .4, 1.7, 3.3)); look.copy(LQ(4, 0, 1.25, -.4)); fov = 60; }
    else if (t < OUTS) { cam.copy(hA).add(V3(.5, -.1, 1.6)); look.copy(hA).add(V3(0, -.6, 0)); fov = 56; }
    else if (t < JUMP - .1) { cam.copy(EX).add(V3(10, -5.5, 14)); look.copy(subX.position); fov = 55; }
    else if (t < SOt) { cam.copy(EX).add(V3(9, 2.5, 13)); look.copy(subX.position).add(V3(0, 1, 0)); fov = 55; }
    else if (!press || t > Bt + .5) { if (t > Bt + .6) { cam.copy(EX).add(V3(6.5, 2.8, 9.5)); look.copy(EX).add(V3(3.0, .7, 2.5)); fov = 58; camSet = true; } }
  }
  // =================== 5: HAYVANAT BAHÇESİ ===================
  else {
    zoo.visible = true; lights('#9fd8ff', fogZ, 1.05, .9, LQ(5, 10, 20, 10), LQ(5, 0, 0, 0));
    ele.position.set(1.6, 0, -1.2); ele.rotation.set(0, -.7, 0); ele.userData.hd.rotation.set(0, 0, 0); eleT.forEach((s, i) => s.rotation.set(.25 * Math.sin(t * 1.4 + i * .5), 0, 0));
    if (t > POP && t < FAINT) { ele.userData.hd.rotation.x = -.3; eleT.forEach((s, i) => s.rotation.set(-.55, 0, 0)); }
    if (t > FAINT) { const e = eo(seg(t, FAINT, FAINT + .7)); ele.rotation.set(0, -.7, -Math.PI / 2 * e, 'YXZ'); ele.position.y = 1.0 * e; eleT.forEach(s => s.rotation.set(.4, 0, 0)); if (t > FAINT + .7) { const hp = ele.userData.hd.localToWorld(V3(0, .6, .3)); starRing(t, hp, hp.y + .3, .5); } }
    place(A, 5, -1.2, 0, .8, 0); place(J, 5, -2.6, 0, 1.4, .5);
    if (t < STRN) { A.face('happy'); J.face('happy'); J.head.rotation.y = -.3; }
    else if (t < POP) { A.sit(); A.face('angry'); A.root.position.x += Math.sin(t * 50) * .02; A.armL.rotation.x = A.armR.rotation.x = -1.3; J.face('shock'); }
    else if (t < RUN) { const e = t - POP; if (e < 1.0) { A.root.position.y = 6 * e - 6 * e * e; A.root.rotation.x = e * 6.28; A.face('shock'); A.armL.rotation.z = -2.5; A.armR.rotation.z = 2.5; } else { A.sit(); A.face('shock'); if (t < AMB) starRing(t, H2(A), H2(A).y + .15, .3); } J.face('shock'); }
    else { A.face(t < DSAY ? 'shock' : t < ASH ? 'sneaky' : 'happy'); if (t > ASH) { shades.visible = true; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)); } }
    if (press) { holdSos(J, B5); if (t > Bt && t < Bt + .4) { shk = Math.max(shk, .16); fl = .5 * (1 - seg(t, Bt, Bt + .4)); fcol = '#ff3030'; } J.face('angry'); }
    if (t > JSAY) { talk(J, JSAY + .05, JSAY + 3.8); J.armR.rotation.x = -1.5; J.armR.rotation.z = .6; J.head.rotation.y = .2; }
    if (t > STRN && t < POP) { const r = .15 + .8 * sm(seg(t, STRN, POP)); blon.visible = true; blon.material.color.set('#ff5a7a'); blon.material.emissive.set('#3a0a10'); const wob = 1 + Math.sin(t * 30) * .05; A.root.updateMatrixWorld(true); blon.position.copy(held(A, 0, .5, -(.15 + r * .85))); blon.scale.set(r * wob, r / wob, r * wob); }
    if (t > POP && t < POP + 2.2) { const e = t - POP, src = LQ(5, -1.2, .4, .3); cnf.forEach((m, i) => { const a = hash(i) * Math.PI * 2, sp = 2 + hash(i * 3) * 5, up = 3 + hash(i * 5) * 6; m.visible = true; m.position.set(src.x + Math.cos(a) * sp * e * .6, Math.max(.02, src.y + up * e - 3 * e * e), src.z + Math.sin(a) * sp * e * .6); m.rotation.set(e * 9 + i, e * 7, i); m.material.color.set(['#ff5a7a', '#ffd84a', '#7dff5a', '#3bd1ff', '#ffffff'][i % 5]); });
      if (e < .9) rings.forEach((r, i) => { const qq = e / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#ff5a7a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.6 + qq * 6); r.material.opacity = .9 * (1 - qq); }); if (e < .6) shk = Math.max(shk, .14 * (1 - e / .6)); }
    bars2.forEach(b => { const x = b.userData.x; b.visible = true; b.rotation.set(0, 0, 0); b.position.copy(LQ(5, x, 1.8, 4)); if (Math.abs(x - 1.2) < 1.3 && t > AMB) { const e = Math.min(t - AMB, 1.4); b.position.copy(LQ(5, x + (x - 1.2) * 2 * e, Math.max(.06, 1.8 + 4 * e - 6 * e * e), 4 - (5 + hash(x * 9) * 4) * e)); b.rotation.set(e * 5 * hash(x * 3), 0, e * 4); if (b.position.y <= .07) b.rotation.set(Math.PI / 2, e * 2, 0); } });
    if (t > AMB - .5) { amb2.visible = true; const k = sm(seg(t, AMB - .5, AMB + .3)); amb2.position.copy(LQ(5, 1.2, 0, lerp(18, 6.6, k))); amb2.rotation.set(0, 0, 0); amL2.forEach((m, i) => m.material.color.set(Math.floor(t * 6 + i) % 2 ? (i ? '#2060ff' : '#ff2020') : '#333'));
      pmd.forEach((g, i) => { const u = g.userData; g.visible = true; const k2 = seg(t, AMB + .6, AMB + 1.6); g.position.copy(LQ(5, 2.9 + i * .8, 0, lerp(8, 5.0, k2))); g.rotation.set(0, Math.PI, 0); u.lL.rotation.set(k2 < 1 ? Math.sin(t * 10 + i * 3) * .6 : 0, 0, 0); u.lR.rotation.set(k2 < 1 ? -Math.sin(t * 10 + i * 3) * .6 : 0, 0, 0); u.aL.rotation.set(-.4, 0, 0); u.aR.rotation.set(-.4, 0, 0); u.hd.rotation.set(0, 0, 0); u.mo.scale.copy(u.ms); });
      strch.visible = true; strch.position.copy(LQ(5, 3.3, .78, lerp(8, 5.0, seg(t, AMB + .6, AMB + 1.6)))); }
    if (t > AMB + .3) { const k = sm(seg(t, RUN, 67.4)); const p0 = LQ(5, -.2, 0, 5.6), p1 = LQ(5, -.5, 0, 2.5); const yw0 = Math.atan2(p1.x - p0.x, p1.z - p0.z), yw1 = Math.atan2(-1.2 + .5, .8 - 2.5);
      place(D, 5, 0, 0, 0, k < 1 && t > RUN ? yw0 : yw1); D.root.position.copy(p0.clone().lerp(p1, k)); if (k > 0 && k < 1) D.walk(t, 14, .9); D.face('angry');
      if (t > 67.4) { talk(D, DSAY + .05, DSAY + .7, 'angry'); D.armL.rotation.z = .6; D.armR.rotation.z = -.6; D.armL.rotation.x = D.armR.rotation.x = -.3; } if (t > ASH) { D.face('shock'); D.armL.rotation.set(0, 0, 0); D.armR.rotation.set(0, 0, 0); } }
    const hA = H2(A), hJ = H2(J);
    if (t < 57.7) { cam.copy(LQ(5, 6.5, 4.0, 11.5)); look.copy(LQ(5, 0, 1.4, 0)); fov = 55; }
    else if (t < POP) { cam.copy(hA).add(V3(1.0, -.1, 1.8)); look.copy(hA).add(V3(0, -.5, -.3)); fov = 54; }
    else if (t < FAINT) { cam.copy(LQ(5, -.6, 2.4, 7.0)); look.copy(LQ(5, -.2, 1.6, 0)); fov = 62; }
    else if (t < SOt) { cam.copy(LQ(5, 5.0, 2.6, 4.6)); look.copy(LQ(5, 1.6, 1.0, -1.2)); fov = 58; }
    else if (press && t < Bt + .5) { }
    else if (t < RUN) { cam.copy(LQ(5, 6.0, 2.8, 10.0)); look.copy(LQ(5, 1.2, 1.4, 4.5)); fov = 60; camSet = true; }
    else if (t < DSAY) { cam.copy(LQ(5, -3.4, 2.3, 3.4)); look.copy(D.root.position).add(V3(0, 1, 0)); fov = 60; camSet = true; }
    else if (t < JSAY) { const h = H2(D); cam.copy(LQ(5, .9, 2.1, 1.0)); look.copy(h).add(V3(0, -.25, 0)); fov = 50; camSet = true; }
    else if (t < ASH) { cam.copy(hJ).add(fw(J).multiplyScalar(1.6)).add(V3(0, -.1, 0)); look.copy(hJ).add(V3(0, -.2, 0)); fov = 52; camSet = true; }
    else { cam.copy(hA).add(V3(.3, -.05, 1.5)); look.copy(hA).add(V3(0, -.15, 0)); fov = 50; camSet = true; }
  }
  // ===== ortak SOS kameraları =====
  if (press && !camSet) { const hP = H2(PR), f = fw(PR);
    if (t < Bt - .45) { cam.copy(hP).add(f.clone().multiplyScalar(1.6)).add(V3(0, -.2, 0)); look.copy(hP).add(V3(0, -.45, 0)); fov = 52; }
    else { cam.copy(sos.position).add(f.clone().multiplyScalar(.75)).add(V3(0, .08, 0)); look.copy(sos.position); fov = 46; } }
