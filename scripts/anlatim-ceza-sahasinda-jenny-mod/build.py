src=open('/home/user/video-s-k-t-r-c-/abdullah-jenny-dehset.html').read()
a=src.index("// --- ABDULLAH JENNY MOD DEHŞET ---"); b=src.index('function buildAudio(ac, T) {')
scene=open('head.js').read()+open('stad.js').read()+open('body.js').read().replace('CAPS_PLACEHOLDER',open('caps.js').read())
open('scene.js','w').write(scene)
src=src[:a]+scene+src[b:]
a=src.index('  const beat = (a, b, v) =>'); b=src.index('\n}\n',a)
src=src[:a]+open('audio.js').read().rstrip('\n').rstrip('}').rstrip()+src[b:]
assert "const DUR = CARD === null ? 56 :" in src
src=src.replace("const DUR = CARD === null ? 56 :","const DUR = CARD === null ? 44.2 :").replace("<title>Abdullah Jenny Mod Dehşeti</title>","<title>Ceza Sahasında Jenny Mod</title>")
open('/home/user/video-s-k-t-r-c-/ceza-sahasinda-jenny-mod.html','w').write(src)
