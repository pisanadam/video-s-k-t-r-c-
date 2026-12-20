exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,5,0.5),(6,10,0.5),(11,13,0.3),(14,16,0.3),(17,19,0.6),(20,26,0.8),(27,34,1.6),(35,37,0.3),(38,40,0.4),(41,45,0.8),(46,51,0.4),(52,57,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (34,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
