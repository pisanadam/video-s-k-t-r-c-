CAPS_PLACEHOLDER
const FART = 3.15, BRACE = 3.5, NORM = 7.0, CHK1 = 8.92, CHK2 = 10.54, CHK3 = 12.16, SHOK = 14.18, CLAP = 16.0, MED = 18.72, SAY = 22.16, ASH = 24.26, ENDC = 26.1;
const FARTS = []; const SB = [];
const STAMPS2 = [[1.0, 'ÇITIR ÇITIR 🥪', '#ffd23a'], [FART + .15, 'pıt. 💨', '#9ccf5a'], [BRACE + .2, 'HERKES SİPER! 🫣', '#ff5a7a'], [NORM + .5, 'NORMAL 😐', '#ffffff'], [CHK1, 'BASUR: SAĞLAM ✅', '#7dff5a'], [CHK2, 'BAYILAN: 0 ✅', '#7dff5a'], [CHK3, 'UÇAN: YOK ✅', '#7dff5a'], [SHOK, 'ŞOK 😱', '#ff8ac8'], [CLAP + .2, 'ALKIŞ 👏👏', '#ffd84a'], [MED + .1, 'MADALYA 🥇', '#ffd84a'], [ASH + 1.1, 'EFSANE 😎', '#ffd84a']];
const medal = hid(new THREE.Group()); sen.body.add(medal);
{ block(medal, C('#d0001a'), .07, .34, .03, -.1, 1.36, .15).rotation.z = -.45; block(medal, C('#d0001a'), .07, .34, .03, .1, 1.36, .15).rotation.z = .45; const d = new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, .03, 20), new THREE.MeshLambertMaterial({ color: '#ffd23a', emissive: '#6a4a00' })); d.rotation.x = Math.PI / 2; d.position.set(0, 1.16, .16); medal.add(d); block(medal, C('#fff6b0'), .06, .06, .02, 0, 1.16, .18); }
