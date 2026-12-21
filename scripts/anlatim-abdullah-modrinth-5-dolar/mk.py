exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0, 4, 0.4), (5, 8, 0.4), (9, 19, 0.4), (20, 21, 0.1), (22, 26, 0.4), (27, 31, 0.4), (32, 34, 0.15), (35, 37, 0.15), (38, 40, 0.4), (41, 43, 0.15), (44, 47, 0.4), (48, 50, 1.2), (51, 53, 0.15), (54, 58, 0.4), (59, 64, 0.4), (65, 67, 0.15), (68, 75, 1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (50,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
