exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,6,.5),(7,9,.6),(10,15,1.2),(16,20,.5),(21,27,.6),(28,30,.2),(31,35,1.0),(36,38,.3),(39,40,1.4),(41,44,.2),(45,47,1.0),(48,54,.3),(55,58,.8),(59,63,.2),(64,68,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (40,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
