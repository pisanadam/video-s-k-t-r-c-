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
  hom.visible = true; lights('#141428', null, .45, .3, LQ(9, -2, 4.5, -2), LQ(9, 0, 0, 2)); calP.material = calM[0];
  if (typeof tblG !== 'undefined') tblG.visible = false; flw.forEach(([sg]) => sg.visible = false);
  gmDraw(t); tvL.position.copy(LQ(9, 0, 1.5, 3.6)); tvL.intensity = (t > GGRN && t < GWIN ? 1.6 : 1.2) + .3 * Math.sin(t * 13); tvL.color.set(t > GGRN && t < GWIN ? '#7aff5a' : t > GWIN ? '#ffe08a' : '#6aa0ff');
  // Abdullah
  A.root.visible = true; A.root.rotation.order = 'YXZ'; A.root.position.copy(LQ(9, 0, 0, .6)); A.root.rotation.y = 0; A.sit(); A.face('happy');
  const padOn = t > GOPN; A.armL.rotation.set(-1.1, 0, .25); A.armR.rotation.set(-1.1, 0, -.25);
  if (t < GOUT) { A.face('sneaky'); A.head.rotation.x = .25; A.body.rotation.x = -.15; A.armL.rotation.set(0, 0, .1); A.armR.rotation.set(0, 0, -.1); }
  else if (t < GOPN) { A.face('happy'); const k = Math.sin(seg(t, GOUT, GOPN) * Math.PI); A.root.position.y += .5 * k; A.armL.rotation.set(-2.9, 0, .3); A.armR.rotation.set(-2.9, 0, -.3); }
  else if (t < FART) { A.face(t > GPOL ? 'scared' : 'happy'); A.body.rotation.x = t > GGAS ? .2 : .05; A.armR.rotation.x += .08 * Math.sin(t * 30); A.armL.rotation.x += .08 * Math.sin(t * 27 + 1); if (t > GPOL) A.body.rotation.z = Math.sin(t * 8) * .08; if (t > 13.8) A.face('shock'); }
  else if (t < GINT) { A.face('shock'); A.root.position.y += .3 * Math.sin(seg(t, FART, FART + 1.2) * Math.PI) + (t < FART + 1 ? .03 * Math.sin(t * 50) : 0); }
  else if (t < GWIN) { A.face(t > GPF ? 'happy' : 'sneaky'); A.body.rotation.x = .1; }
  else if (t < GMOM) { A.face('happy'); const s = Math.sin(t * Math.PI * 3); A.root.position.y += Math.abs(s) * .25; A.armL.rotation.set(-2.8 + s * .3, 0, .4); A.armR.rotation.set(-2.8 - s * .3, 0, -.4); }
  else { A.face('sneaky'); A.head.rotation.y = -.5 * sm(seg(t, GMOM + .5, GMOM + 1.2)); }
  if (t > ASH) { A.face('happy'); shades.visible = true; A.head.rotation.y = -.5; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); A.head.rotation.x = .2 * Math.max(0, Math.sin(t * Math.PI * 2)); }
  const bt = butt(A), hA = H2(A); fartFX(FART, bt, 2.2, .9);
  if (padOn && t < GWIN) { gmPad.visible = true; gmPad.position.copy(held(A, 0, 1.0 + (A.body.rotation.x > .15 ? -.05 : 0), .55)); gmPad.rotation.set(-.4, 0, 0); }
  // osuruk TV'ye giriyor
  if (t > GINT - .3 && t < GINT + 3.0) { const scr = LQ(9, 0, 1.5, 4.4); for (let j = 0; j < 40; j++) { const ph = ((t - GINT) * .8 + hash(j)) % 1; const p = bt.clone().lerp(scr, ph); p.y += Math.sin(ph * Math.PI) * .6 + Math.sin(t * 3 + j) * .08; p.x += (hash(j * 3) - .5) * .5 * (1 - ph); pk(j, p, j % 2 ? '#9ccf5a' : '#7aa83a', .09 + .08 * (1 - ph), .7); } }
  // anne
  let hm = null;
  if (t > GMOM) { const u = putS(mom, LQ(9, 0, 0, 0), 0); walkTo({ root: mom, walk: () => { u.lL.rotation.x = Math.sin(t * 14) * .8; u.lR.rotation.x = -Math.sin(t * 14) * .8; } }, LQ(9, -4.8, 0, -1.0), LQ(9, -1.5, 0, 1.6), GMOM, GMOM + 1.4, Math.PI * .7);
    if (t > GMOM + 1.4 && t < SAY) noseS(u); if (t > SAY && t < 37.1) { u.mo.scale.set(u.ms.x, u.ms.y * (Math.floor(t * 7) % 2 ? 4 : 1), u.ms.z); u.aR.rotation.set(-1.6 - (Math.floor(t * 6) % 2) * .3, 0, 0); u.aL.rotation.set(0, 0, .5); }
    hm = mom.position.clone().add(V3(0, 1.35, 0)); }
  // kamera
  const full = () => { cam.copy(LQ(9, 0, 1.5, 3.0)); look.copy(LQ(9, 0, 1.5, 4.42)); fov = 47; };
  if (t < GOUT - .1) { cam.copy(LQ(9, 1.7, 2.0, -1.2)); look.copy(LQ(9, 0, 1.4, 4.4)); fov = 50; }
  else if (t < GOPN - .1) { cam.copy(hA).add(V3(.3, -.3, 1.6)); look.copy(hA).add(V3(0, -.45, 0)); fov = 54; }
  else if (t < GCAR - .1) { cam.copy(LQ(9, 1.7, 2.0, -1.2)); look.copy(LQ(9, 0, 1.4, 4.4)); fov = 50; }
  else if (t < 10.4) full();
  else if (t < 11.9) { full(); }
  else if (t < 13.3) { cam.copy(hA).add(V3(.35, -.3, 1.5)); look.copy(hA).add(V3(0, -.45, 0)); fov = 52; }
  else if (t < FART - .1) full();
  else if (t < GINT - .2) { cam.copy(LQ(9, 3.4, 2.2, 1.0)); look.copy(LQ(9, 0, 1.0, 2.0)); fov = 58; }
  else if (t < 21.9) { cam.copy(LQ(9, 2.8, 1.8, 2.2)); look.copy(LQ(9, -.2, 1.2, 3.4)); fov = 58; }
  else if (t < GMOM - .2) full();
  else if (t < SAY - .1) { cam.copy(LQ(9, 2.4, 2.3, 4.0)); look.copy(LQ(9, -.7, .9, .9)); fov = 60; }
  else if (t < ASH) { const yw = mom.rotation.y; cam.copy(hm).add(V3(Math.sin(yw), 0, Math.cos(yw)).multiplyScalar(1.4)); look.copy(hm).add(V3(0, -.1, 0)); fov = 52; }
  else { const yw = -.5; cam.copy(hA).add(V3(Math.sin(yw) * 1.6, -.22, Math.cos(yw) * 1.6)); look.copy(hA).add(V3(0, -.32, 0)); fov = 50; }
  if (t > FART && t < FART + .6) shk = Math.max(shk, .12);
