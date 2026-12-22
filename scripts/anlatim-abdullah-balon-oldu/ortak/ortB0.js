  netA.visible = netB.visible = false; let roll = 0;
  A.root.rotation.order = 'YXZ'; A.body.scale.set(1, 1, 1); let ozel = false;
  const ES = (a, b) => sm(seg(t, a, b)), IN = (a, b) => t >= a && t < b, S7 = (f, p = 0) => Math.sin(t * f + p), blink = (f = 7) => Math.floor(t * f) % 2;
  const gun = (bg = '#8fd0ff') => lights(bg, fogS, 1.45, 1.0, V3(0, 9, 0), V3(0, 0, 0));
  const evde = () => { hom.visible = true; lights('#c8d8ff', null, 1.45, .8, V3(0, 9, 0), V3(0, 0, 0)); calP.material = calM[0]; tblG.visible = false; flw.forEach(([g]) => g.visible = false); };
  const aP = (p, yw, f = 'happy') => { A.root.visible = true; A.root.position.copy(p); A.root.rotation.set(0, yw, 0); A.face(f); };
  const kl = (l, r, z = .15) => { A.armL.rotation.set(l, 0, z); A.armR.rotation.set(r, 0, -z); };
  const yur = (sp = 14, a = .9) => A.walk(t, sp, a);
  const osur = (sp = 2.2, op = .9) => fartFX(FART, butt(A), sp, op);
  const kos = (u, k = 0, s = 14) => { u.lL.rotation.x = Math.sin(t * s + k) * .8; u.lR.rotation.x = -Math.sin(t * s + k) * .8; u.aL.rotation.x = -Math.sin(t * s + k) * .7; u.aR.rotation.x = Math.sin(t * s + k) * .7; };
  const agz = (u, on = true, k = 0) => u.mo.scale.set(u.ms.x * 1.2, u.ms.y * (on && (blink(8) ^ (k % 2)) ? 4 : 1.5), u.ms.z);
  const eller = u => { u.aL.rotation.set(-2.7, 0, .3); u.aR.rotation.set(-2.7, 0, -.3); };
  // çekimler: [bitiş, kamera, bakış, fov, hafif yaklaşma]
  const cek = (F, L, from = 0) => { let a = from; for (const [b, c, l, f, d = .06] of L) { if (t < b || L[L.length - 1][0] === b) { cam.copy(F(...c)); look.copy(F(...l)); cam.lerp(look, d * seg(t, a, b)); fov = f; return; } a = b; } };
  const yakinS = (g, d = 1.55) => { const y = g.rotation.y; const h = g.position.clone().add(V3(0, 1.28 * g.scale.y, 0)); cam.copy(h).add(V3(Math.sin(y - .25) * d, .05, Math.cos(y - .25) * d)); look.copy(h).add(V3(0, -.14, 0)); fov = 48; };
  const yakinC = (c, d = 1.9) => { const y = c.root.rotation.y, s = c.root.scale.y; const h = c.root.position.clone().add(V3(0, 1.72 * s, 0)); cam.copy(h).add(V3(Math.sin(y - .25) * d, .05, Math.cos(y - .25) * d)); look.copy(h).add(V3(0, -.2, 0)); fov = 48; };
  const fin = () => { if (t < ASH) return; A.face('happy'); shades.visible = true; A.head.rotation.x = .2 * Math.max(0, Math.sin(t * Math.PI * 2)); kl(-2.7 * ES(ASH, ASH + .3) * (1 - ES(ASH + .6, ASH + 1)), 0); };
