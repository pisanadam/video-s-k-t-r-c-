exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,3,0.6),(4,13,0.5),(14,19,0.4),(20,23,0.3),(24,30,0.6),(31,34,0.7),(35,39,1.6),(40,43,0.4),(44,46,0.5),(47,50,1.2),(51,56,1.4),(57,60,0.4),(61,66,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (39,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
