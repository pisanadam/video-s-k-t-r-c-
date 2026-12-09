  const sm = x => x * x * (3 - 2 * x);
  const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const H2 = c => c.headPos();
  clG.visible = true; lights('#e8e0c8', null, 1.0, .7, C3(-10, 12, 6), C3(0, 0, 0));
  clkH.rotation.z = -Math.floor(t) * .3;
  const on1 = t > AL1 && t < FART + .15, on2 = t > AL2 && t < FART + .15, dead = t > FART + .15;
  // ===== A & J =====
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy');
  stand(A, SNX - .9, 1.0, Math.PI); A.sit(); stand(J, SNX + .9, 1.0, Math.PI); J.sit();
  const write = (c, o) => { c.armR.rotation.x = -.9 + Math.sin(t * 9 + o) * .08; c.armL.rotation.x = -.7; c.head.rotation.x = .35; };
  if (t < AL1) { write(A, 0); write(J, 1); }
  else if (t < SHAME) { A.face(t < TURN ? 'shock' : 'scared'); A.root.position.x += on1 ? Math.sin(t * 50) * .015 : 0; J.face('shock'); J.head.rotation.y = .9;
    if (t > JSAY1 && t < MORE) { talk(J, JSAY1 + .05, 13.8, 'angry'); J.armR.rotation.x = -1.6; J.armR.rotation.z = .5; }
    if (t > AL2) { A.face('shock'); A.head.rotation.x = -.4; } }
  else if (t < FART) { A.face('scared'); A.head.rotation.x = .5; A.armL.rotation.x = A.armR.rotation.x = -2.0; A.armL.rotation.z = .4; A.armR.rotation.z = -.4; J.face('shock'); J.head.rotation.y = .9; }
  else if (t < PRIN) { A.face(t < FART + .6 ? 'shock' : 'sneaky'); A.root.position.y += Math.abs(Math.sin(t * 30)) * .04 * (1 - seg(t, FART, FART + 1)); J.face(t < HUSH ? 'shock' : 'sneaky'); J.head.rotation.y = .9; if (t > FART + 1) { J.armR.rotation.x = -2.2; J.armR.rotation.z = .45; } }
  else if (t < JSAY) { A.face('scared'); J.face('shock'); A.head.rotation.y = J.head.rotation.y = -.7; }
  else { talk(J, JSAY + .05, 36.0); J.head.rotation.y = .9; J.armR.rotation.x = -1.5; J.armR.rotation.z = .5; A.face(t < ASH ? 'sneaky' : 'happy'); A.head.rotation.y = -.4;
    if (t > ASH) { shades.visible = true; A.armL.rotation.x = -2.7; } }
  // ===== alarmlar =====
  bcn1.visible = t > AL1 - .3; bcn1.scale.setScalar(1.6 * easeOutBack(clamp(seg(t, AL1 - .3, AL1)))); bcn2.visible = t > AL2 - .2; bcn2.scale.setScalar(easeOutBack(clamp(seg(t, AL2 - .2, AL2 + .1))));
  [[bcn1, on1, '#ff2020'], [bcn2, on2, '#2060ff']].forEach(([b, on, col], i) => { const u = b.userData; u.piv.rotation.y = t * 12 + i; u.piv.visible = on; u.d.material.color.set(on ? (Math.floor(t * 8 + i) % 2 ? col : '#ffffff') : '#444'); });
  bLt.position.copy(A.root.position).add(V3(0, 1.8, -1)); bLt.color.set(on2 && Math.floor(t * 4) % 2 ? '#2060ff' : '#ff2020'); bLt.intensity = on1 ? 8 * (.5 + .5 * Math.abs(Math.sin(t * 12))) : 0;
  // ===== öğrenciler =====
  const ap = C3(-.9, 1.2, 1.0);
  stud.forEach((g, i) => { const [x, z] = SPOS[i]; const u = g.userData; g.visible = true; g.position.set(SNX + x, -.3, z); g.rotation.set(0, Math.PI, 0); u.lL.rotation.set(-Math.PI / 2, 0, 0); u.lR.rotation.set(-Math.PI / 2, 0, 0); u.aL.rotation.set(-.7, 0, 0); u.aR.rotation.set(-.9 + Math.sin(t * 9 + i) * .08, 0, 0); u.hd.rotation.set(.35, 0, 0); u.mo.scale.copy(u.ms);
    if (t > TURN + hash(i) * .5) { const dx = ap.x - g.position.x, dz = ap.z - g.position.z; let hy = Math.atan2(dx, dz) - Math.PI; while (hy < -Math.PI) hy += 2 * Math.PI; while (hy > Math.PI) hy -= 2 * Math.PI; u.hd.rotation.set(0, clamp(hy, -1.5, 1.5), 0); if (Math.abs(hy) > 1.5) { g.rotation.y = Math.PI + (hy - clamp(hy, -1.5, 1.5)); } u.aR.rotation.x = -.3; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); }
    if (t > FART + .8 + hash(i * 3) * .6) { u.aR.rotation.set(-2.3, 0, .55); u.aL.rotation.set(-.3, 0, 0); u.mo.scale.copy(u.ms); if (t > HUSH && hash(i * 5) > .6) { u.hd.rotation.x = .7; } } });
  // ===== öğretmen =====
  const TC = hoca; TC.root.visible = true; TC.face('relaxed');
  if (t < FAINT) { const w = Math.sin(t * .6); stand(TC, SNX - 2.5 + w * .8, -4.1, 0); if (t > AL1) { TC.face(t < TURN ? 'shock' : 'angry'); TC.root.rotation.y = .25; } if (t > FART + .6) { TC.face('shock'); TC.armR.rotation.x = -2.2; TC.armR.rotation.z = .5; } }
  else { const k = sm(seg(t, FAINT, FAINT + .7)); stand(TC, SNX - 2.5 + Math.sin(FAINT * .6) * .8, -4.1, .25); TC.root.rotation.order = 'YXZ'; TC.root.rotation.z = k * Math.PI / 2; TC.face('shock'); TC.armL.rotation.x = TC.armR.rotation.x = -2.8 * k;
    if (t > FAINT + .7) { const hp = TC.headPos(); stars.forEach((s, i) => { const a = t * 5 + i * 1.57; s.visible = true; s.position.set(hp.x + Math.cos(a) * .4, hp.y + .4, hp.z + Math.sin(a) * .4); s.scale.setScalar(.2); }); } }
  // ===== müdür =====
  door.rotation.y = t > PRIN ? -1.4 * sm(seg(t, PRIN, PRIN + .5)) : 0;
  if (t > PRIN) { U.root.visible = true; tie.visible = gls.visible = true; const k = seg(t, PRIN + .3, 28.9); stand(U, SNX + lerp(6.8, 3.4, k), -3.7 + k * .4, k < 1 ? -Math.PI / 2 : Math.atan2(-4.3, 4.7)); if (k < 1) U.walk(t, 8, .55);
    U.face('angry'); if (k >= 1) { talk(U, PSAY + .05, 30.7, 'angry'); U.armL.rotation.z = .7; U.armR.rotation.z = -.7; U.armL.rotation.x = U.armR.rotation.x = -.3; } if (t > ASH) { U.face('shock'); U.armL.rotation.set(0, 0, 0); U.armR.rotation.set(0, 0, 0); } }
  // ===== osuruk =====
  if (t > FART && t < PRIN) { const src = C3(-.9, .5, 1.3); const ee = t - FART; fC.forEach((m, j) => { const q = (t / 2.2 + hash(j)) % 1; const sp = Math.min(1, ee * .25); m.visible = true; const a = hash(j * 3) * Math.PI * 2, r = q * (1 + hash(j * 5) * 5) * sp + q * .5;
      m.position.set(src.x + Math.cos(a) * r, src.y + q * 1.5 * (.5 + hash(j * 7)), src.z + Math.sin(a) * r); m.scale.setScalar(.2 + q * .8); m.material.opacity = .55 * (1 - q) * (1 - seg(t, 26.2, PRIN)); });
    if (ee < .9) rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.4 + qq * 4); r.material.opacity = .8 * (1 - qq); }); }
  if (on1) shk = Math.max(shk, .012);
  // ===== kamera =====
  if (t < QUIET0) { cam.copy(C3(5, 3.3, -4.6)); look.copy(C3(-.5, .8, 1.8)); fov = 58; }
  else if (t < 5.3) { cam.copy(C3(-2.8, 1.5, -.9)); look.copy(C3(-.6, 1.0, 1.2)); fov = 52; }
  else if (t < AL1 + .3) { const h = H2(A); cam.copy(h).add(V3(.3, -.05, -1.5)); look.copy(h).add(V3(0, -.2, 0)); fov = 50; }
  else if (t < TURN) { cam.copy(C3(-2.2, 1.9, 3.0)); look.copy(C3(-.9, 1.1, 1.0)); fov = 50; }
  else if (t < JSAY1) { cam.copy(C3(0, 2.6, -4.6)); look.copy(C3(0, .9, 1.4)); fov = 62; }
  else if (t < MORE) { const h = H2(J); cam.copy(h).add(V3(-.5, -.05, -1.5)); look.copy(h).add(V3(-.1, -.2, 0)); fov = 50; }
  else if (t < AL2) { cam.copy(C3(-2.2, 2.0, -2.8)); look.copy(C3(-.6, .9, 1.0)); fov = 55; }
  else if (t < SHAME) { const h = H2(A); cam.copy(h).add(V3(.2, .3, -1.8)); look.copy(h).add(V3(0, .1, 0)); fov = 52; }
  else if (t < FART) { const h = H2(A); cam.copy(h).add(V3(.3, -.1, -1.4)); look.copy(h).add(V3(0, -.25, 0)); fov = 50; }
  else if (t < HUSH) { cam.copy(C3(-4.6, 2.8, 4.6)); look.copy(C3(-.9, .8, 1.0)); fov = 50; }
  else if (t < FAINT) { cam.copy(C3(0, 3.2, -4.8)); look.copy(C3(0, .7, 1.5)); fov = 62; }
  else if (t < PRIN) { cam.copy(C3(-3, 1.7, -1.5)); look.copy(C3(-3.2, .3, -4.1)); fov = 56; }
  else if (t < PSAY) { cam.copy(C3(-2.5, 2.0, .2)); look.copy(C3(5.2, 1.5, -3.6)); fov = 56; }
  else if (t < JSAY) { const h = H2(U); const yw = U.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.9, -.1, Math.cos(yw) * 1.9)); look.copy(h).add(V3(0, -.2, 0)); fov = 52; }
  else if (t < ASH) { const h = H2(J); cam.copy(h).add(V3(-.5, -.05, -1.5)); look.copy(h).add(V3(-.1, -.2, 0)); fov = 50; }
  else { const h = H2(A); cam.copy(h).add(V3(.3, -.05, -1.5)); look.copy(h).add(V3(0, -.15, 0)); fov = 50; }
