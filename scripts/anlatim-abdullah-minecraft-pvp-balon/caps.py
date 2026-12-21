import json
exec(open('words.py').read())
wt=json.load(open('wtext.json')); G=json.load(open('groups.json'))
up=lambda s:s.replace('i','İ').replace('ı','I').upper()
out=[]
for a,b,s,e in G:
    idx=list(range(a,b+1))
    chunks=[idx] if True else [list(range(52,56)),list(range(56,62))]
    for ch in chunks:
        txt=' '.join(wt[i] for i in ch if wt[i]); txt=up(txt).replace('HAYATTA OSURDU!','HAYATTA OSSSSURDU 💨').replace('DAHA OSURDU','DAHA OSSSSURDU 💨').replace('OSURUR','OSSSSURUR 💨')
        o=W[a][0]-60; out.append([s+(W[ch[0]][0]-o)/1000, s+(W[ch[-1]][1]-o)/1000, txt])
for i in range(len(out)):
    nx=out[i+1][0] if i+1<len(out) else 99
    out[i][1]=round(min(out[i][1]+.25,nx),2); out[i][0]=round(out[i][0],2)
open('caps.js','w').write('const CAPS2 = '+json.dumps(out,ensure_ascii=False)+';')
print(out)
