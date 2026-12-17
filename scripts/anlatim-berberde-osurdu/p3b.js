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
  brb.visible = true; lights('#8fd8cc', null, .95, .7, LQ(15, -2, 4.5, 2), LQ(15, 0, 0, -1)); mirP.material = t > CRK ? mirM[1] : mirM[0]; pole.rotation.y = -t * 2.5;
  const CH = LQ(15, 0, 0, -1.1);
  // koltuk dönüşü
  let ang = 0, lift = 0;
  if (t > SPIN && t < STOP) { const k = seg(t, SPIN, STOP); ang = Math.PI * 2 * 6 * sm(k); lift = .45 * Math.sin(Math.PI * k); }
  if (t > ASH + .9) { const e = t - ASH - .9; ang = 9 * e * e + 4 * e; lift = .7 * e * e; }
  bch.visible = true; bch.position.copy(CH); bch.position.y += lift; bch.rotation.set(0, Math.PI + ang, 0);
  if (t > SPIN && t < STOP) bch.rotation.z = Math.sin(t * 25) * .04;
  // Abdullah
  A.root.visible = true; A.root.rotation.order = 'YXZ';
  if (t < 1.5) { walkTo(A, LQ(15, 2.8, 0, .8), CH, 0, 1.5, Math.PI); A.face('happy'); }
  else { A.root.position.copy(CH).add(V3(0, lift, 0)); A.root.rotation.y = Math.PI + ang; A.root.rotation.z = bch.rotation.z; A.sit(); cape.visible = true;
    A.armL.rotation.set(-.5, 0, 0); A.armR.rotation.set(-.5, 0, 0);
    if (t < FART - .7) A.face('happy'); else if (t < FART) A.face('sneaky');
    else if (t < SPIN) { A.face(t < FART + .7 ? 'shock' : 'sneaky'); if (t < FART + .8) A.root.position.y += Math.abs(Math.sin(t * 30)) * .06; }
    else if (t < STOP + .4) { A.face('scared'); A.armL.rotation.set(0, 0, -1.3); A.armR.rotation.set(0, 0, 1.3); }
    else if (t < KAZ) A.face('happy');
    else if (t < ASH) A.face(t < KAZ + 1.2 ? 'shock' : t < CRK + 1 && t > CRK ? 'shock' : 'scared');
    else { A.face('happy'); shades.visible = true; A.armL.rotation.x = -.5 - 2.2 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); if (t > ASH + .9) { A.armL.rotation.set(0, 0, -1.4); A.armR.rotation.set(0, 0, 1.4); } } }
  if (t > KAZ) stripe.visible = true;
  const bt = butt(A), hA = H2(A); fartFX(FART, bt, 2.2, 1);
  if ((t > SPIN && t < STOP) || t > ASH + .9) for (let j = 45; j < 60; j++) { const m = fC[j], ph = (t * 1.5 + hash(j)) % 1, a = -ang - j * .9; m.visible = true; m.position.copy(CH).add(V3(Math.cos(a) * (.5 + ph * 1.4), lift + .45 + ph * .5, Math.sin(a) * (.5 + ph * 1.4))); m.scale.setScalar(.15 + ph * .3); m.material.opacity = .35 * (1 - ph); }
  // saç kırpıntıları
  if (t > 2.9 && t < FART) for (let j = 40; j < 46; j++) { const ph = (t * 1.3 + hash(j)) % 1; pk(j, hA.clone().add(V3((hash(j * 3) - .5) * .5, .25 - ph * 1.4, (hash(j * 5) - .5) * .4 + .1)), '#2a1a0e', .03, 1); }
  // berber
  const O = osman; O.root.visible = true; O.root.rotation.order = 'YXZ'; clip.visible = true; const oP = LQ(15, .75, 0, -.4); O.root.position.copy(oP); O.root.rotation.y = Math.PI - .35; O.face('happy');
  if (t < FART) { if (t > 1.5) { O.armR.rotation.set(-2.1 + Math.sin(t * 14) * .12, 0, .25); O.armL.rotation.set(-1.4, 0, -.2); } }
  else if (t < SPIN) { O.face(t < FART + .5 ? 'shock' : 'scared'); nose(O); O.armR.rotation.set(-1.0, 0, .2); O.root.position.z += .3 * sm(seg(t, FART, FART + .6)); }
  else if (t < STOP) { O.face('scared'); O.root.position.z += .3 + .5 * sm(seg(t, SPIN, SPIN + .5)); O.armL.rotation.set(-2.8, 0, -.3); O.armR.rotation.set(-2.8, 0, .3); O.head.rotation.z = Math.sin(t * 6) * .25; O.root.rotation.z = Math.sin(t * 5) * .08; }
  else if (t < KAZ + .5) { const k = sm(seg(t, STOP, STOP + .5)); O.root.position.z += .8 * (1 - k); O.face(t < KAZ - .4 ? 'scared' : 'shock'); O.head.rotation.z = Math.sin(t * 6) * .25 * (1 - k); const sw = seg(t, KAZ - .5, KAZ + .1); O.armR.rotation.set(-2.1 - .6 * sw, 0, .25 + .25 * Math.sin(sw * Math.PI)); }
  else if (t < FOAM) { O.face('scared'); O.armL.rotation.set(-2.6, 0, -.6); O.armR.rotation.set(-2.6, 0, .6); if (t > CRK) O.face('shock'); }
  else if (t < SAY) { O.face(t < FOAM + 1 ? 'shock' : 'angry'); if (t > FOAM + .9) foamH.visible = true; O.root.rotation.y = lerp(Math.PI - .35, .9, sm(seg(t, FOAM + 1.6, FOAM + 2.2))); O.root.position.x += .4 * sm(seg(t, FOAM + 1.6, FOAM + 2.2)); }
  else { foamH.visible = true; O.root.rotation.y = .9; O.root.position.x += .4; talk(O, SAY, 24.6, 'angry'); O.armR.rotation.set(-1.6 - (Math.floor(t * 6) % 2) * .3, 0, 0); if (t > ASH + .9) { O.face('shock'); O.head.rotation.x = -.5; } }
  // köpük
  if (t > FOAM && t < FOAM + 4.2) { const e = t - FOAM, src = LQ(15, 1.3, 1.15, -2.8); for (let j = 0; j < 40; j++) { const vx = (hash(j) - .5) * 3.2, vy = 3 + hash(j * 3) * 2.5, vz = (hash(j * 5) - .2) * 2.6; const p = src.clone().add(V3(vx * e, Math.max(.05 - src.y, Math.min(3.85 - src.y, vy * e - 1.6 * e * e)), vz * e)); pk(j, p, '#ffffff', .07 + hash(j * 7) * .1, 1 - seg(t, FOAM + 3.5, FOAM + 4.2)); } }
  if (t > FOAM && t < FOAM + .4) shk = Math.max(shk, .1);
  if (t > CRK && t < CRK + .5) shk = Math.max(shk, .2 * (1 - (t - CRK) / .5));
  if (t > FART && t < FART + .5) shk = Math.max(shk, .08);
  // kamera
  O.root.updateMatrixWorld(true); const hO = H2(O);
  if (t < 1.9) { cam.copy(LQ(15, -2.2, 2.4, 3.2)); look.copy(LQ(15, .5, 1.0, -1.0)); fov = 58; }
  else if (t < 5.0) { cam.copy(LQ(15, .2, 1.75, -2.85)); look.copy(hA).add(V3(.3, -.3, 0)); fov = 56; }
  else if (t < 8.6) { cam.copy(LQ(15, -1.9, 1.35, -2.7)); look.copy(LQ(15, 0, .85, -.9)); fov = 58; }
  else if (t < STOP) { cam.copy(LQ(15, -2.4, 2.2, 1.6)); look.copy(LQ(15, 0, 1.1, -1.0)); fov = 58; }
  else if (t < 14.3) { cam.copy(LQ(15, -.25, 2.55, -1.95)); look.copy(hA).add(V3(0, -.3, 0)); fov = 55; }
  else if (t < 16.5) { cam.copy(LQ(15, -.9, 1.8, .9)); look.copy(LQ(15, 0, 2.0, -3.1)); fov = 55; }
  else if (t < 19.4) { cam.copy(LQ(15, -1.0, 2.2, 3.0)); look.copy(LQ(15, .6, 1.8, -1.8)); fov = 62; }
  else if (t < ASH) { cam.copy(hO).add(V3(Math.sin(O.root.rotation.y), 0, Math.cos(O.root.rotation.y)).multiplyScalar(1.5)); look.copy(hO).add(V3(0, -.05, 0)); fov = 52; }
  else if (t < 24.0) { cam.copy(hA).add(V3(.25, -.3, -1.45)); look.copy(hA).add(V3(0, -.35, 0)); fov = 50; }
  else { cam.copy(LQ(15, -2.3, 1.5, 2.0)); look.copy(hA).add(V3(0, -.2, 0)); fov = 60; }
  if (t > FART + .6 && t < FART + 3.2) filt += ` sepia(${.3 * seg(t, FART + .6, FART + 1.2) * (1 - seg(t, FART + 2.6, FART + 3.2))}) hue-rotate(${25 * seg(t, FART + .6, FART + 1.2) * (1 - seg(t, FART + 2.6, FART + 3.2))}deg)`;
