exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,2,0.3),(3,5,0.3),(6,8,0.6),(9,11,1.6),(12,16,0.5),(17,20,0.5),(21,26,1.3),(27,34,0.8),(35,39,0.8),(40,45,0.9),(46,49,0.4),(50,55,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (11,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
