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
  clG.visible = true; lights('#e8e0c8', null, 1.0, .7, C3(-10, 12, 6), C3(0, 0, 0)); clkH.rotation.z = -Math.floor(t) * .3;
  deskG.forEach(g => { g.visible = true; g.position.set(SNX + g.userData.x, 0, g.userData.z); g.rotation.set(0, 0, 0); }); aSeat.forEach(m => m.visible = true);
  lgB[0].visible = t < LMAH; lgB[1].visible = t >= LMAH; lgKit.visible = lgOpt.visible = true;
  const laugh = t > LGUL && t < LMAH, sad = t >= LMAH && t < ASH;
  // Abdullah
  A.root.visible = true; A.root.rotation.order = 'YXZ'; A.root.position.copy(C3(-.9, 0, 1.0)); A.root.rotation.y = Math.PI; A.sit(); A.face('happy'); A.armR.rotation.set(-1.0 + .06 * Math.sin(t * 8), 0, 0); A.armL.rotation.set(-.9, 0, 0); A.head.rotation.x = .2;
  if (t > LGER && t < LBAS) { A.face('scared'); A.root.position.x += .01 * Math.sin(t * 60); }
  if (t > LLAH && t < LGUR) { A.face('happy'); A.head.rotation.x = -.15; A.armL.rotation.set(-.3, 0, .1); A.body.rotation.z = Math.sin(t * 3) * .05; }
  if (t > LGUR - .1 && t < FART) { const k = seg(t, LGUR, FART); A.face(t < 13.6 ? 'shock' : 'scared'); A.head.rotation.x = 0; A.body.scale.set(1 + .12 * k + .03 * Math.sin(t * 40), 1, 1 + .16 * k); A.armL.rotation.set(-.5, 0, .1); A.armR.rotation.set(-.5, 0, -.1); A.root.position.y += .03 * Math.sin(t * 50) * k; }
  else A.body.scale.set(1, 1, 1);
  if (t > FART && t < FART + 1.6) { A.face('shock'); A.root.position.y += .25 * Math.sin(seg(t, FART, FART + 1.6) * Math.PI) + .04 * Math.sin(t * 45); A.armL.rotation.set(-2.6, 0, .4); A.armR.rotation.set(-2.6, 0, -.4); A.head.rotation.x = -.2; }
  else if (t > FART + 1.6 && t < LGUL) A.face(t > LSOK ? 'shock' : 'sneaky');
  if (laugh) { A.face('talk'); const s = Math.sin(t * Math.PI * 6); A.root.position.y += Math.abs(s) * .05; A.head.rotation.x = -.35; A.armL.rotation.set(-.6, 0, .5); A.armR.rotation.set(-.6, 0, -.5); A.body.rotation.x = -.1 + .05 * s; }
  if (sad) { A.face(t > SAY ? 'sneaky' : 'scared'); A.head.rotation.x = .3; }
  if (t > ASH) { A.face('happy'); shades.visible = true; A.head.rotation.x = .2 * Math.max(0, Math.sin(t * Math.PI * 2)); A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); }
  const bt = butt(A), hA = H2(A), fA = fw(A); fartFX(FART, bt, 3.5, .45);
  // lahmacun balonu
  if (t > LLAH + .3 && t < LGUR - .2) { lgBub.visible = true; lgBub.position.copy(hA).add(V3(.35, .55, 0)); lgBub.rotation.set(0, Math.PI, 0); lgBub.scale.setScalar(sm(seg(t, LLAH + .3, LLAH + .6))); }
  // ishal fıskiyesi
  if (t > FART && t < FART + 1.6) for (let j = 0; j < 46; j++) { const ph = ((t - FART) * 1.6 + hash(j)) % 1, an = hash(j * 3) * 6.28; const v = V3(Math.cos(an) * (1.2 + 2 * hash(j * 5)), 4 + 2 * hash(j * 7), Math.sin(an) * (1.2 + 2 * hash(j * 5))); pk(j, bt.clone().add(v.clone().multiplyScalar(ph * .5)).add(V3(0, -4.9 * ph * ph * .25, 0)), LBR[j % 3].color, .06 + .05 * hash(j), 1); }
  // sıçramalar
  LSP.forEach(s => { if (t < s.land - s.dur) return; s.g.visible = true; s.g.rotation.set(0, 0, 0); if (t < s.land) { const k = seg(t, s.land - s.dur, s.land); s.g.position.copy(bt.clone().lerp(s.p, k)).add(V3(0, Math.sin(k * Math.PI) * (1.2 + s.d * .15), 0)); s.m.scale.setScalar(.06 + .04 * (s.r > .2)); }
    else { const k = sm(seg(t, s.land, s.land + .12)); s.g.position.copy(s.p); s.g.rotation.set(s.rx, 0, s.rz); s.m.scale.set(s.r * (.5 + .5 * k), .02 + .03 * (1 - k), s.r * (.6 + .4 * k)); } });
  // öğrenciler
  stud.forEach((g, i) => { const [x, z] = SPOS[i]; const u = putS(g, V3(SNX + x, -.3, z), Math.PI); seatS(u); const ph = i * .7; u.hd.rotation.x = .3; u.aR.rotation.set(-1.0 + .06 * Math.sin(t * 8 + ph), 0, 0); u.aL.rotation.set(-.8, 0, 0);
    if (t > LGER && t < LBAS) { g.position.x += .012 * Math.sin(t * 55 + i); u.hd.rotation.x = .1; }
    if (t > FART && t < LGUL) { u.hd.rotation.x = -.15; u.mo.scale.set(u.ms.x * 1.4, u.ms.y * 4, u.ms.z); u.aL.rotation.set(-2.5, 0, .3); u.aR.rotation.set(-2.5, 0, -.3); if (t > FART + 2.5) { u.aL.rotation.set(-1.0, 0, .2); u.aR.rotation.set(-1.0, 0, -.2); } }
    if (laugh) { const s = Math.sin(t * Math.PI * 6 + ph); g.position.y += Math.abs(s) * .08; u.hd.rotation.x = -.4 + .1 * s; u.mo.scale.set(u.ms.x * 1.6, u.ms.y * 5, u.ms.z); u.aL.rotation.set(-.5, 0, .6); u.aR.rotation.set(-.5, 0, -.6); g.rotation.z = .08 * s; if (i % 4 === 0) { u.aR.rotation.set(-1.7 + .3 * s, 0, 0); } }
    if (sad) { u.hd.rotation.x = .45; u.mo.scale.set(u.ms.x * .8, u.ms.y * .6, u.ms.z); u.aL.rotation.set(-.4, 0, 0); u.aR.rotation.set(-.4, 0, 0); } });
  // gözetmen
  const H = hoca; H.root.visible = true; H.root.rotation.order = 'YXZ'; H.root.position.copy(C3(1.8, 0, -4.3)); H.root.rotation.y = -.35; H.face('angry'); H.armL.rotation.set(-.2, 0, .1); H.armR.rotation.set(-.2, 0, -.1); lgGls.visible = true; lgGlsK.forEach(m => m.visible = t > FART + .7);
  if (t > LBAS - .2 && t < LBAS + 1.0) { talk(H, LBAS - .1, LBAS + .8, 'angry'); H.armR.rotation.set(-2.7, 0, 0); }
  if (t > FART && t < LGUL) { H.face(t < FART + .7 ? 'shock' : 'scared'); H.armL.rotation.set(-2.2, 0, .3); if (t > FART + .7) H.head.rotation.z = .1 * Math.sin(t * 6); }
  if (laugh) { H.face('scared'); H.armL.rotation.set(-2.3, 0, .5); }
  if (t > SAY) { talk(H, SAY, 37.8, 'angry'); H.armR.rotation.set(-1.6 - (Math.floor(t * 6) % 2) * .3, 0, 0); }
  H.root.updateMatrixWorld(true); const hH = H2(H), fH = fw(H);
  // kamera
  if (t < 2.4) { cam.copy(C3(.4, 1.9, -.4 - t * .25)); look.copy(C3(0, 2.15, -5.4)); fov = 55; }
  else if (t < 5.4) { cam.copy(C3(3.4, 2.5, -3.4)); look.copy(C3(-.5, .9, 1.4)); fov = 58; }
  else if (t < 7.4) { cam.copy(C3(-.9, 1.6, -3.9)); look.copy(C3(-1.3, .9, -1.3)); fov = 56; }
  else if (t < 9.0) { cam.copy(hH).add(fH.clone().multiplyScalar(1.9)).add(V3(0, -.35, 0)); look.copy(hH).add(V3(0, -.45, 0)); fov = 52; }
  else if (t < LGUR - .4) { cam.copy(hA).add(V3(.5, -.1, -2.1)); look.copy(hA).add(V3(.2, -.05, 0)); fov = 52; }
  else if (t < FART - .1) { cam.copy(hA).add(V3(.3, -.3, -1.5)); look.copy(hA).add(V3(0, -.45, 0)); fov = 50; }
  else if (t < 16.3) { cam.copy(C3(1.6, 3.2, -4.4)); look.copy(C3(-.9, 1.0, 1.0)); fov = 64; }
  else if (t < LKIT) { const a = (t - 16.3) * .35; cam.copy(C3(-.5 + Math.sin(a) * 5.5, 3.9, .5 - Math.cos(a) * 5.5)); look.copy(C3(-.5, .4, .5)); fov = 66; }
  else if (t < LOPT) { cam.copy(C3(-.85, 1.75, -1.85)); look.copy(C3(-.9, .84, -2.15)); fov = 46; }
  else if (t < LGOZ) { cam.copy(C3(-2.05, 1.75, .78)); look.copy(C3(-2.1, .84, .45)); fov = 46; }
  else if (t < LSOK) { const z = sm(seg(t, LGOZ, LGOZ + .5)); cam.copy(hH).add(fH.clone().multiplyScalar(1.9 - .9 * z)).add(V3(0, -.35 + .1 * z, 0)); look.copy(hH).add(V3(0, -.45 + .15 * z, 0)); fov = 52; }
  else if (t < LGUL) { cam.copy(C3(3.4, 2.5, -3.4)); look.copy(C3(-.5, .9, 1.4)); fov = 58; }
  else if (t < LMAH) { const a = -.6 + (t - LGUL) * .3; cam.copy(C3(-.5 + Math.sin(a) * 4.6, 2.2, .6 - Math.cos(a) * 4.6)); look.copy(C3(-.5, .9, .6)); fov = 62; }
  else if (t < SAY - .1) { cam.copy(C3(.3, 1.9, -1.0)); look.copy(C3(0, 2.15, -5.4)); fov = 55; }
  else if (t < ASH) { cam.copy(hH).add(fH.clone().multiplyScalar(1.6)).add(V3(0, -.33, 0)); look.copy(hH).add(V3(0, -.42, 0)); fov = 52; }
  else { cam.copy(hA).add(V3(.3, -.3, -1.45)); look.copy(hA).add(V3(0, -.4, 0)); fov = 50; }
  if (t > FART && t < FART + .8) shk = Math.max(shk, .13);
  if (laugh) shk = Math.max(shk, .02);
  if (t > FART + .6 && t < LMAH) filt += ` sepia(${.2 * seg(t, FART + .6, FART + 1.4)})`;
  if (sad && t < SAY) filt += ` grayscale(.8)`;
