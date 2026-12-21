exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0, 7, 0.4), (8, 10, 0.15), (11, 14, 0.4), (15, 18, 0.15), (19, 22, 0.4), (23, 28, 0.4), (29, 38, 1.2), (39, 43, 0.15), (44, 48, 0.4), (49, 55, 0.4), (56, 60, 0.15), (61, 66, 1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (38,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
