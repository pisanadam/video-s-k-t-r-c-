exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0, 2, 0.15), (3, 12, 0.4), (13, 16, 0.15), (17, 20, 0.15), (21, 23, 0.4), (24, 27, 0.4), (28, 31, 1.2), (32, 38, 0.4), (39, 46, 0.4), (47, 50, 0.15), (51, 58, 1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (31,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
