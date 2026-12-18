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
  hom.visible = true; lights('#2a1a20', null, .7, .5, LQ(9, -2, 4.5, -2), LQ(9, 0, 0, 2)); calP.material = calM[0];
  // masa üstü
  flw.forEach(([sg]) => sg.visible = false); tblG.children.forEach(m => { if (m.geometry && m.geometry.type === 'CylinderGeometry' && m.geometry.parameters.radiusTop === .1) m.visible = false; });
  phn.visible = true; phn.position.copy(LQ(9, 0, .86, 2.05)); phn.rotation.set(-.15, Math.PI, 0);
  phS.material = t < DEAD ? scrM[0] : t < PRIZ + .4 ? scrM[1] : t < ON ? scrM[2] : scrM[0]; if (t > DEAD && t < DEAD + .15) phS.material = scrM[0];
  if (t > ROSE) { rose.visible = true; rose.position.copy(LQ(9, .32, .88, 1.85)); rose.rotation.set(0, -.6, 0); rose.scale.setScalar(Math.max(.01, easeOutBack(seg(t, ROSE, ROSE + .3)))); }
  cndl.forEach(([g, f], i) => { g.visible = true; g.position.copy(LQ(9, i ? .75 : -.75, .86, 1.75)); f.visible = t > LIGHT + i * .25; f.scale.set(1 + Math.sin(t * 23 + i) * .15, 1.7 + Math.sin(t * 17 + i) * .3, 1); });
  const glowK = t > LIGHT ? 1 : 0; if (glowK) { hemi.intensity = .55; }
  sock.visible = true; sock.position.copy(LQ(9, -4.93, .45, 2.0));
  const CP = [LQ(9, -4.9, .45, 2.0), LQ(9, -4.85, .03, 2.0), LQ(9, -1.3, .03, 2.0), LQ(9, -1.3, .84, 2.0), LQ(9, 0, .88, 2.18)];
  for (let i = 0; i < 4; i++) seg3(cab[i], CP[i], CP[i + 1], .025);
  // Abdullah
  place(A, 9, 0, 0, .55, 0); A.sit(); A.face('happy');
  if (t < LIGHT - .4) { A.armR.rotation.set(-1.3 + Math.sin(t * 3) * .1, 0, .1); A.head.rotation.z = Math.sin(t * 3) * .1; }
  else if (t < ROSE + .5) { A.armR.rotation.set(-1.5, 0, (t < ROSE - .4 ? .3 : -.2)); }
  else if (t < DEAD) { A.face(t > LOVE - .2 ? (Math.floor(t * 7) % 2 ? 'talk' : 'happy') : 'happy'); A.root.rotation.x = .15 * seg(t, LOVE - .5, LOVE); A.armL.rotation.set(-1.4, 0, -.3); A.armR.rotation.set(-1.4, 0, .3); }
  else if (t < FART) { A.face(t < DEAD + .8 ? 'shock' : 'scared'); A.head.rotation.x = .35 * seg(t, DEAD + .8, DEAD + 1.3); A.body.rotation.z = Math.sin(t * 25) * .03 * seg(t, DEAD + 1, DEAD + 1.5); }
  else if (t < ON) { A.face(t < FART + .7 ? 'shock' : 'sneaky'); if (t < FART + .8) A.root.position.y += Math.abs(Math.sin(t * 30)) * .06; }
  else if (t < ASH) { A.face('happy'); A.armL.rotation.set(-2.8, 0, -.3); A.armR.rotation.set(-2.8, 0, .3); A.root.position.y += Math.abs(Math.sin(t * 8)) * .06 * (1 - seg(t, MOMR + 1, MOMR + 1.5)); if (t > MOMR + 1.5) { A.armL.rotation.set(-.5, 0, 0); A.armR.rotation.set(-.5, 0, 0); A.face(t < SAY ? 'scared' : 'sneaky'); } }
  else { A.face('happy'); shades.visible = true; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); }
  const bt = butt(A), hA = H2(A); fartFX(FART, bt, 1.8, 1);
  // gözyaşı
  if (t > DEAD + 1.3 && t < FART) for (let j = 40; j < 46; j++) { const ph = (t * 1.6 + hash(j)) % 1, sd = j % 2 ? 1 : -1; pk(j, hA.clone().add(V3(sd * (.16 + ph * .15), -.3 - ph * .7, .26)), '#5ab4ff', .04, 1 - ph); }
  // kalpler
  const hOn = (t < DEAD) || (t > ON && t < MOMR + 1.2); const hSrc = LQ(9, 0, 1.2, 2.05);
  hrt.forEach((s, i) => { const ph = (t * .45 + hash(i)) % 1; if (hOn) { s.visible = true; s.position.copy(hSrc).add(V3((hash(i * 3) - .5) * 1.6, ph * 1.6, (hash(i * 5) - .5) * 1.2 - .5)); s.scale.setScalar(.12 + .1 * Math.sin(ph * Math.PI)); s.material.opacity = Math.sin(ph * Math.PI); s.material.color.set('#fff'); }
    else if (t < DEAD + 1.2) { const e = t - DEAD; s.visible = true; s.position.copy(hSrc).add(V3((hash(i * 3) - .5) * 1.6, Math.max(-.3, .8 * hash(i) - 2 * e * e), (hash(i * 5) - .5) * 1.2 - .5)); s.scale.setScalar(.15); s.material.color.set('#556'); s.material.opacity = 1 - e / 1.2; } });
  // osuruk prize uçuyor + şimşek
  const sockP = LQ(9, -4.85, .45, 2.0);
  if (t > PRIZ - .7 && t < PRIZ) { const k = sm(seg(t, PRIZ - .7, PRIZ)); for (let j = 45; j < 52; j++) { const m = fC[j]; m.visible = true; m.position.copy(bt).lerp(sockP, k).add(V3(Math.sin(t * 9 + j) * .15, Math.cos(t * 7 + j) * .15, Math.sin(t * 5 + j * 2) * .15)); m.scale.setScalar(.2); m.material.opacity = .5; } }
  if (t > PRIZ && t < ON) { const k = seg(t, PRIZ, ON - .2); const tot = 4; const u = Math.min(.999, k) * tot, si = Math.floor(u); const p = CP[si].clone().lerp(CP[si + 1], u - si);
    for (let j = 0; j < 6; j++) pk(j, p.clone().add(V3((hash(j + Math.floor(t * 20)) - .5) * .25, (hash(j * 3 + Math.floor(t * 20)) - .5) * .25, (hash(j * 7 + Math.floor(t * 20)) - .5) * .25)), j % 2 ? '#ffe14a' : '#ffffff', .05 + .04 * hash(j), 1);
    pk(6, p, '#fff6a0', .14, .8); }
  if (t > PRIZ && t < PRIZ + .5) { shk = Math.max(shk, .15); for (let j = 7; j < 16; j++) { const a = hash(j) * 6.28, e = t - PRIZ; pk(j, sockP.clone().add(V3(.1 + e * 1.5 * hash(j * 3), Math.sin(a) * e * 1.5, Math.cos(a) * e * 1.5)), '#ffe14a', .04, 1 - e * 2); } }
  // anne
  if (t > MOMR) { const u = putS(mom, LQ(9, 0, 0, 0), 0); const k = walkTo({ root: mom, walk: () => { u.lL.rotation.x = Math.sin(t * 14) * .8; u.lR.rotation.x = -Math.sin(t * 14) * .8; } }, LQ(9, -4.8, 0, -1.0), LQ(9, -1.3, 0, 1.3), MOMR, MOMR + 1.4, Math.PI * .65);
    if (k >= 1) { u.aR.rotation.set(-1.6 - (Math.floor(t * 6) % 2) * .3, 0, 0); u.aL.rotation.set(0, 0, -.4); if (t > SAY && t < 27.7 && Math.floor(t * 7) % 2) u.mo.scale.set(u.ms.x, u.ms.y * 4, u.ms.z); } }
  // kamera
  const phP = LQ(9, 0, 1.17, 2.05);
  if (t < 2.7) { cam.copy(LQ(9, .45, 1.55, .0)); look.copy(phP); fov = 50; }
  else if (t < 6.3) { cam.copy(LQ(9, 2.8, 2.4, 4.2)); look.copy(LQ(9, 0, .9, 1.2)); fov = 56; }
  else if (t < 9.6) { cam.copy(LQ(9, 1.5, 1.35, .9)); look.copy(LQ(9, 0, .95, 1.9)); fov = 52; }
  else if (t < 12.8) { cam.copy(hA).add(V3(.55, -.3, 1.5)); look.copy(hA).add(V3(0, -.4, 0)); fov = 50; }
  else if (t < 14.6) { cam.copy(LQ(9, .2, 1.35, 1.15)); look.copy(phP); fov = 45; }
  else if (t < 16.3) { cam.copy(hA).add(V3(.55, -.3, 1.5)); look.copy(hA).add(V3(0, -.45, 0)); fov = 50; }
  else if (t < 18.9) { cam.copy(LQ(9, 2.3, 1.0, .6)); look.copy(LQ(9, 0, .7, .45)); fov = 58; }
  else if (t < 21.0) { cam.copy(LQ(9, 1.6, 2.5, -2.4)); look.copy(LQ(9, -2.4, .6, 1.4)); fov = 62; }
  else if (t < 22.6) { cam.copy(LQ(9, .2, 1.35, 1.15)); look.copy(phP); fov = 50; }
  else if (t < 24.0) { cam.copy(LQ(9, 1.4, 1.8, 3.4)); look.copy(mom.position.clone().add(V3(0, 1.1, 0))); fov = 58; }
  else if (t < ASH) { const hm = mom.position.clone().add(V3(0, 1.35, 0)); cam.copy(hm).add(V3(Math.sin(mom.rotation.y), 0, Math.cos(mom.rotation.y)).multiplyScalar(1.4)); look.copy(hm).add(V3(0, -.1, 0)); fov = 52; }
  else { cam.copy(hA).add(V3(.4, -.35, 1.45)); look.copy(hA).add(V3(0, -.4, 0)); fov = 50; }
  if (t > FART + .6 && t < FART + 2.6) filt += ` sepia(${.3 * seg(t, FART + .6, FART + 1.2) * (1 - seg(t, FART + 2.0, FART + 2.6))}) hue-rotate(${25 * seg(t, FART + .6, FART + 1.2) * (1 - seg(t, FART + 2.0, FART + 2.6))}deg)`;
  if (t > LIGHT && (t < DEAD || t > ON)) filt += ' saturate(1.15) hue-rotate(-8deg)';
  if (t > DEAD + .8 && t < FART) filt += ` grayscale(${.7 * seg(t, DEAD + .8, DEAD + 1.4)})`;
