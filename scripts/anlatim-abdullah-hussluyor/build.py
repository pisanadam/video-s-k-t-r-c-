src=open('/home/user/video-s-k-t-r-c-/abdullah-gizli-hamle.html').read()
a=src.index("// --- ABDULLAH'IN 3 GİZLİ HAMLESİ: 7 SENARYO ---"); b=src.index('function buildAudio(ac, T) {')
src=src[:a]+open('scene.js').read()+src[b:]
a=src.index('  const beat = (a, b, v) =>'); b=src.index('\n}\n',a)
src=src[:a]+open('audio.js').read().rstrip('\n').rstrip('}').rstrip()+src[b:]
assert "const DUR = CARD === null ? 119 :" in src
src=src.replace("const DUR = CARD === null ? 119 :","const DUR = CARD === null ? 66 :").replace("<title>Abdullah Gizli Hamle</title>","<title>Abdullah Hussluyor</title>")
open('/home/user/video-s-k-t-r-c-/abdullah-hussluyor.html','w').write(src)
