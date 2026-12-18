CAPS_PLACEHOLDER
const LIGHT = 6.6, ROSE = 8.5, LOVE = 10.52, DEAD = 12.92, FART = 16.47, PRIZ = 19.66, ON = 21.46, MOMR = 22.0, SAY = 24.1, ASH = 26.1, ENDC = 27.9;
const FARTS = [FART]; const SB = [];
const STAMPS2 = [[1.0, 'AŞK ❤️❤️', '#ff5a8a'], [LIGHT + .1, 'ROMANTİK 🕯️🕯️', '#ffd84a'], [ROSE + .1, 'GÜL 🌹', '#ff3a5a'], [LOVE + .2, 'SENİ SEVİYORUM 💌', '#ff8ac8'], [DEAD + .05, 'ŞARJ: %0 🪫', '#ff3b3b'], [14.8, 'KALBİ KIRILDI 💔', '#9ab'], [FART + .3, 'OSSSSS 💨', '#9ccf5a'], [PRIZ, 'PRİZE ÇARPTI ⚡', '#ffe14a'], [ON + .05, 'ŞARJ: %100 🔋', '#7dff5a'], [ASH + 1.0, 'ŞARJ ALETİ 🔌😎', '#ffd84a']];
const HTX = pixTex(9, 8, g => { const P = ['.##...##.', '####.####', '#########', '#########', '.#######.', '..#####..', '...###...', '....#....']; P.forEach((r, y) => [...r].forEach((c, x) => { if (c === '#') { g.fillStyle = '#ff3a7a'; g.fillRect(x, y, 1, 1); } })); });
const hrt = []; for (let i = 0; i < 10; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: HTX, transparent: true, depthWrite: false })); scene.add(s); hrt.push(hid(s)); }
const scrM = [], phn = hid(new THREE.Group()); scene.add(phn); let phS;
{ const sc = (k) => pixTex(120, 220, (g, w, h) => { g.fillStyle = '#111'; g.fillRect(0, 0, w, h);
    if (k === 0) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ff8ac8'); gr.addColorStop(1, '#ff3a8a'); g.fillStyle = gr; g.fillRect(4, 4, w - 8, h - 8); g.fillStyle = '#fff'; g.font = '900 30px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.fillText('JENNY', w / 2, 70); g.fillText('MOD', w / 2, 104);
      g.drawImage(HTX.image, w / 2 - 27, 128, 54, 48); }
    else { g.strokeStyle = k === 1 ? '#ff3b3b' : '#4aff5a'; g.lineWidth = 6; g.strokeRect(30, 80, 56, 60); g.fillStyle = g.strokeStyle; g.fillRect(86, 98, 8, 24); if (k === 1) g.fillRect(36, 86, 8, 48); else { g.fillRect(36, 86, 44, 48); g.fillStyle = '#ffe14a'; g.beginPath(); g.moveTo(64, 84); g.lineTo(48, 112); g.lineTo(60, 112); g.lineTo(52, 136); g.lineTo(70, 106); g.lineTo(58, 106); g.fill(); } } }, true);
  scrM.push(new THREE.MeshBasicMaterial({ map: sc(0) }), new THREE.MeshBasicMaterial({ map: sc(1) }), new THREE.MeshBasicMaterial({ map: sc(2) }));
  block(phn, C('#222'), .34, .62, .05, 0, .31, 0); phS = plane(phn, scrM[0], .3, .56, 0, .31, .03); block(phn, C('#444'), .2, .04, .25, 0, .02, -.08); }
const rose = hid(new THREE.Group()); scene.add(rose); { block(rose, C('#2f8f2a'), .03, .03, .45, 0, 0, 0); const b = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), C('#e0102a')); b.position.set(0, .02, .24); rose.add(b); block(rose, C('#2f8f2a'), .1, .02, .05, .04, 0, .05); }
const cndl = []; for (let i = 0; i < 2; i++) { const g = hid(new THREE.Group()); scene.add(g); block(g, C('#fff4dc'), .08, .3, .08, 0, .15, 0); const f = new THREE.Mesh(new THREE.SphereGeometry(.035, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffb52a' })); f.scale.y = 1.7; f.position.y = .36; g.add(f); cndl.push([g, f]); }
const sock = hid(new THREE.Group()); scene.add(sock); { block(sock, C('#f4f4f4'), .05, .3, .3, 0, 0, 0); block(sock, C('#222'), .02, .05, .05, .03, 0, -.06); block(sock, C('#222'), .02, .05, .05, .03, 0, .06); }
const cab = []; for (let i = 0; i < 4; i++) { const m = hid(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), C('#1a1a1a'))); scene.add(m); cab.push(m); }
const seg3 = (m, a, b, th) => { m.visible = true; m.position.copy(a).lerp(b, .5); m.scale.set(th, th, a.distanceTo(b)); m.lookAt(b); };
