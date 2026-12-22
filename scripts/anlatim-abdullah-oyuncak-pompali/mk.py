exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0, 10, 0.4), (11, 13, 0.15), (14, 16, 0.15), (17, 20, 0.4), (21, 25, 0.4), (26, 35, 0.4), (36, 38, 0.15), (39, 42, 1.2), (43, 46, 0.15), (47, 49, 0.15), (50, 53, 0.4), (54, 63, 0.4), (64, 67, 0.15), (68, 73, 1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (42,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
