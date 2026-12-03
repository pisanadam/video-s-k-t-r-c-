src=open('base49.html').read()
a=src.index('// --- ABDULLAH\'IN NORMAL BİR GÜNÜ ---'); b=src.index('function buildAudio(ac, T) {')
src=src[:a]+open('scene.js').read()+src[b:]
a=src.index('  const beat = (a, b, v) =>'); b=src.index('\n}\n',a)
src=src[:a]+open('audio.js').read().rstrip('\n').rstrip('}').rstrip()+src[b:]
src=src.replace("const DUR = CARD === null ? 49 :","const DUR = CARD === null ? 118 :")
open('/home/user/video-s-k-t-r-c-/abdullahin-normal-gunu.html','w').write(src)
