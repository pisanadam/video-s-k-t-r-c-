  const sm = x => x * x * (3 - 2 * x);
  const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const H2 = c => c.headPos();
  tdG.visible = true; logs.visible = true; lights('#c8d8e8', new THREE.Fog('#dfe8f0', 25, 140), .85, .7, T3(15, 30, 25), T3(0, 0, 0));
  furA.visible = furJ.visible = true;
  // kar
  const SC = T3(0, 0, 4); snowP.forEach((m, i) => { m.visible = true; const q = (t * .25 + hash(i)) % 1; m.position.set(SC.x + (hash(i * 3) - .5) * 22 + Math.sin(t + i) * .3, 9 * (1 - q), SC.z + 1 + hash(i * 7) * 9); });
  // ateş
  const f1 = seg(t, FIRE1, FIRE1 + .6), fb = sm(seg(t, BIG - .1, BIG + .3)), burst = t > BIG && t < BIG + 1.2 ? Math.sin(seg(t, BIG, BIG + 1.2) * Math.PI) : 0;
  const fs = f1 * (.35 + .65 * fb) * (1 + burst * 1.5);
  if (fs > 0) fireT.forEach((m, i) => { const a = i * 2.1 + t * 3, r = (.12 + hash(i) * .3) * (1 + burst), fl = .7 + .3 * Math.sin(t * 17 + i * 3); m.visible = true; m.position.set(TDX + Math.cos(a) * r, .25 + .35 * fl * fs, .2 + Math.sin(a) * r); m.scale.set(fs * 1.2, fl * fs * (1.6 + hash(i * 5)), fs * 1.2); m.rotation.z = Math.sin(t * 9 + i) * .15; });
  tLt.position.copy(T3(0, 1.4, .4)); tLt.intensity = fs * 14 * (.85 + .15 * Math.sin(t * 23));
  const cold = 1 - seg(t, BIG, WARM);
  if (cold > .5) filt = 'saturate(.85) contrast(1.05) hue-rotate(-8deg) brightness(.97)';
  // ===== karakterler =====
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy');
  const shiver = c => { c.root.position.x += Math.sin(t * 45 + c.root.position.z) * .02; c.armL.rotation.x = c.armR.rotation.x = -.6; c.armL.rotation.z = .9; c.armR.rotation.z = -.9; };
  if (t < BEND) { stand(A, TDX - 1.3, 1.0, .6); stand(J, TDX + 1.3, 1.0, -.6);
    if (t > COLD) { shiver(A); A.face('scared'); J.face('scared'); }
    if (t > COLD && t < BANG) shiver(J);
    if (t > BANG) { stoneH.forEach(s => s.visible = true); const hit = Math.abs(Math.sin(t * 7.5)); J.armL.rotation.x = J.armR.rotation.x = -1.4; J.armL.rotation.z = -.35 * hit; J.armR.rotation.z = .35 * hit; J.face(t < 9.3 ? 'angry' : 'shock'); J.head.rotation.x = .3; }
    if (t > JSAY1) { talk(J, JSAY1 + .05, 12.9, 'scared'); J.head.rotation.x = 0; J.armL.rotation.x = J.armR.rotation.x = -.6; J.armL.rotation.z = .9; J.armR.rotation.z = -.9; J.root.position.x += Math.sin(t * 45) * .02; } }
  else { stoneG.forEach((s, i) => { s.visible = true; s.position.copy(T3(.55 + i * .3, .11, .95 - i * .2)); });
    // abdullah eğilir
    if (t < BIG + .6) { stand(A, TDX - .75, .55, -Math.PI / 2 - .2); const b = .95 * sm(seg(t, BEND, BEND + .6)) * (1 - sm(seg(t, BIG, BIG + .6))); A.body.rotation.x = b; A.body.position.set(0, .75 - .75 * Math.cos(b), -.75 * Math.sin(b)); A.armL.rotation.x = A.armR.rotation.x = -b * 1.2; A.head.rotation.x = -b * .6;
      A.face(t < FART ? 'sneaky' : t < FART + .6 ? 'shock' : t < BIG ? 'sneaky' : 'shock'); }
    else stand(A, TDX - 1.3, 1.2, .6);
    if (t < BIG + .6) { stand(J, TDX + 1.4, 1.1, -.6); J.face(t < FART ? 'scared' : 'shock'); if (t < FART) shiver(J); }
    else stand(J, TDX + 1.3, 1.2, -.6);
    if (t > BIG + .6) { if (t < CHIEF) { A.face('relaxed'); J.face('happy'); A.armL.rotation.x = A.armR.rotation.x = J.armL.rotation.x = J.armR.rotation.x = -1.3; } else { A.face('happy'); J.face('happy'); }
      if (t > JSAY) { talk(J, JSAY + .05, 36.3); J.root.rotation.y = -1.4; J.armR.rotation.x = -1.5; J.armR.rotation.z = -.3; A.face(t < ASH ? 'sneaky' : 'happy'); A.root.rotation.y = 1.0; if (t > ASH) { shades.visible = true; A.armL.rotation.x = -2.7; } } } }
  // ===== kabile =====
  if (t > BIG + .4) { const ps = [[-1.6, -1.2], [1.7, -1.1], [-.6, -1.9], [.8, -1.9]]; tribe.forEach((g, i) => { const [x, z] = ps[i]; const k = seg(t, BIG + .4 + i * .25, BIG + 1.6 + i * .25); g.visible = true; const sx = x * 3, sz = -3.6;
      g.position.set(TDX + lerp(sx, x, k), 0, lerp(sz, z, k)); g.rotation.set(0, Math.atan2(-x, -(z - .2)), 0); const u = g.userData; u.lL.rotation.set(0, 0, 0); u.lR.rotation.set(0, 0, 0); u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0);
      if (k < 1) { const s = Math.sin(t * 10 + i); u.lL.rotation.x = s * .6; u.lR.rotation.x = -s * .6; } else { u.aL.rotation.x = u.aR.rotation.x = -1.3 + Math.sin(t * 2 + i) * .1; if (t > ASH) { u.aL.rotation.x = u.aR.rotation.x = -2.8; } } }); }
  // ===== mamut =====
  if (t > MAMT) { mam.visible = true; const k = seg(t, MAMT, 28.0); mam.position.set(TDX + lerp(14, 6.2, k), 0, lerp(9, 4.6, k)); mam.rotation.set(0, lerp(-2.2, -1.9, k), 0); mamL.forEach((g, i) => g.rotation.x = k < 1 ? Math.sin(t * 6 + (i % 3 ? 0 : Math.PI)) * .4 : 0);
    mamT.forEach((s, i) => s.rotation.x = (k < 1 ? .1 : -.45) + Math.sin(t * 2 + i) * .06); }
  // ===== şef =====
  if (t > WARM) { U.root.visible = true; furU.visible = bone.visible = true; const k = seg(t, WARM, 26.0); stand(U, TDX + lerp(-3.5, .2, k), lerp(-3.6, -2.6, k), lerp(.8, 0, k)); if (k < 1) U.walk(t, 7, .5);
    U.face('relaxed'); if (t > CHIEF) { talk(U, CSAY + .05, 31.7, 'shock'); U.armR.rotation.x = -1.6; U.armR.rotation.z = -.2; if (t < CSAY) U.face('shock'); } if (t > ASH) { U.face('shock'); U.armR.rotation.x = 0; } }
  // ===== osuruk + kıvılcım =====
  if (t > FART && t < SPARK + .5) { const src = held(A, 0, .75, -.25); const ee = t - FART; const tg = T3(.7, .2, .85), drift = seg(t, HIT - .3, SPARK);
    fC.forEach((m, j) => { if (j > 40) return; const q = (t / 1.4 + hash(j)) % 1; m.visible = true; const bx = src.x + .3 + q * .8 + (hash(j * 3) - .5) * q, by = src.y - q * .3 + (hash(j * 5) - .5) * q * .6, bz = src.z + (hash(j * 7) - .5) * q * 1.2;
      m.position.set(lerp(bx, tg.x + (hash(j * 3) - .5) * .5, drift), lerp(by, tg.y + q * .4, drift), lerp(bz, tg.z + (hash(j * 7) - .5) * .5, drift)); m.scale.setScalar(.12 + q * .5); m.material.opacity = .65 * (1 - q * .6) * (1 - seg(t, SPARK, SPARK + .5)); });
    if (ee < .9) rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, Math.PI / 2, 0); r.position.copy(src); r.scale.setScalar(.3 + qq * 2); r.material.opacity = .8 * (1 - qq); }); }
  if (t > SPARK && t < FIRE1 + .8) { const e = t - SPARK; sprT.forEach((s, i) => { const a = hash(i) * Math.PI * 2, sp = 1 + hash(i * 3) * 2; const ee = (e * 1.5 + hash(i * 5)) % 1.2; s.visible = true; s.position.copy(T3(.65 + Math.cos(a) * sp * ee * .4, .25 + ee * 1.2 - ee * ee, .8 + Math.sin(a) * sp * ee * .4)); s.scale.setScalar(.25 * (1.2 - ee)); }); }
  if (t > BIG && t < BIG + .5) shk = Math.max(shk, .1 * (1 - (t - BIG) / .5));
  // ===== kamera =====
  if (t < COLD) { cam.copy(T3(4, 3, 14)); look.copy(T3(0, 2.2, 0)); fov = 56; }
  else if (t < BANG) { cam.copy(T3(.3, 1.8, 5.2)); look.copy(T3(0, 1.1, .6)); fov = 54; }
  else if (t < JSAY1) { const h = H2(J); cam.copy(h).add(V3(-1.2, -.3, 1.8)); look.copy(h).add(V3(0, -.6, 0)); fov = 52; }
  else if (t < BEND) { const h = H2(J); cam.copy(h).add(V3(-.9, -.1, 1.3)); look.copy(h).add(V3(0, -.25, 0)); fov = 50; }
  else if (t < FART) { cam.copy(T3(-.4, 1.4, 4.2)); look.copy(T3(-.3, .8, .4)); fov = 52; }
  else if (t < HIT) { cam.copy(T3(.2, 1.3, 4.0)); look.copy(T3(-.1, .7, .5)); fov = 56; }
  else if (t < 20.5) { cam.copy(T3(1.4, .8, 2.6)); look.copy(T3(.6, .2, .8)); fov = 50; }
  else if (t < WARM) { cam.copy(T3(0, 2.0, 5.8)); look.copy(T3(0, 1.0, 0)); fov = 56; }
  else if (t < MAMT) { cam.copy(T3(0, 3.4, 8.5)); look.copy(T3(0, 1.0, -.5)); fov = 56; }
  else if (t < CHIEF) { cam.copy(T3(-2, 3, 14)); look.copy(T3(3.8, 2.2, 3.6)); fov = 60; }
  else if (t < JSAY) { const h = H2(U); cam.copy(h).add(V3(0, -.1, 1.9)); look.copy(h).add(V3(0, -.2, 0)); fov = 52; }
  else if (t < ASH) { const h = H2(J); const yw = J.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.5 + .4, -.1, Math.cos(yw) * 1.5 + .5)); look.copy(h).add(V3(0, -.25, 0)); fov = 50; }
  else { const h = H2(A); const yw = A.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.5, -.05, Math.cos(yw) * 1.5)); look.copy(h).add(V3(0, -.15, 0)); fov = 50; }
