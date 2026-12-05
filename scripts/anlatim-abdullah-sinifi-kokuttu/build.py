src=open('/home/user/video-s-k-t-r-c-/abdullah-fizik-hocasi.html').read()
a=src.index("// --- ABDULLAH FİZİK HOCASI ---"); b=src.index('function buildAudio(ac, T) {')
src=src[:a]+open('scene.js').read()+src[b:]
a=src.index('  const beat = (a, b, v) =>'); b=src.index('\n}\n',a)
src=src[:a]+open('audio.js').read().rstrip('\n').rstrip('}').rstrip()+src[b:]
assert "const DUR = CARD === null ? 51 :" in src
src=src.replace("const DUR = CARD === null ? 51 :","const DUR = CARD === null ? 44 :").replace("<title>Abdullah Fizik Hocası</title>","<title>Abdullah Sınıfı Kokuttu</title>")
open('/home/user/video-s-k-t-r-c-/abdullah-sinifi-kokuttu.html','w').write(src)
