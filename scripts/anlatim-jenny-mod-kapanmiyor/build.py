src=open('/home/user/video-s-k-t-r-c-/abdullah-jenny-dehset.html').read()
a=src.index("// --- ABDULLAH JENNY MOD DEHŞET ---"); b=src.index('function buildAudio(ac, T) {')
src=src[:a]+open('scene.js').read()+src[b:]
a=src.index('  const beat = (a, b, v) =>'); b=src.index('\n}\n',a)
src=src[:a]+open('audio.js').read().rstrip('\n').rstrip('}').rstrip()+src[b:]
assert "const DUR = CARD === null ? 56 :" in src
src=src.replace("const DUR = CARD === null ? 56 :","const DUR = CARD === null ? 55 :").replace("<title>Abdullah Jenny Mod Dehşeti</title>","<title>Jenny Mod Kapanmıyor</title>")
open('/home/user/video-s-k-t-r-c-/jenny-mod-kapanmiyor.html','w').write(src)
