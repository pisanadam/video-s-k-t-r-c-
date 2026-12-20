exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,3,0.5),(4,9,0.5),(10,12,0.5),(13,14,0.6),(15,21,0.6),(22,26,1.6),(27,31,0.5),(32,34,0.3),(35,38,0.3),(39,43,0.6),(44,47,0.3),(48,51,0.2),(52,52,0.6),(53,56,0.6),(57,59,0.4),(60,65,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (26,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
