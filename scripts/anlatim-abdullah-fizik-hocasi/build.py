src=open('/home/user/video-s-k-t-r-c-/abdullah-hussluyor.html').read()
a=src.index("// --- ABDULLAH HER YERDE HUSSLUYOR ---"); b=src.index('function buildAudio(ac, T) {')
src=src[:a]+open('scene.js').read()+src[b:]
a=src.index('  const beat = (a, b, v) =>'); b=src.index('\n}\n',a)
src=src[:a]+open('audio.js').read().rstrip('\n').rstrip('}').rstrip()+src[b:]
assert "const DUR = CARD === null ? 66 :" in src
src=src.replace("const DUR = CARD === null ? 66 :","const DUR = CARD === null ? 51 :").replace("<title>Abdullah Hussluyor</title>","<title>Abdullah Fizik Hocası</title>")
open('/home/user/video-s-k-t-r-c-/abdullah-fizik-hocasi.html','w').write(src)
