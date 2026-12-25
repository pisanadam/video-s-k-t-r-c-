exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0, 9, 0.15), (10, 12, 0.4), (13, 18, 0.4), (19, 21, 0.15), (22, 24, 0.15), (25, 27, 0.4), (28, 31, 0.15), (32, 36, 0.4), (37, 42, 0.4), (43, 48, 1.2), (49, 53, 0.15), (54, 56, 0.4), (57, 61, 0.4), (62, 64, 0.15), (65, 71, 1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (48,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
