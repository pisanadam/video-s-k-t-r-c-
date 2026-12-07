exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,1,.5),(2,3,.6),(4,5,1.3),(6,9,1.7),(10,12,1.7),(13,14,.4),(15,15,1.8),(16,17,.4),(18,18,1.8),(19,21,1.2),(22,24,.4),(25,27,1.8),(28,31,.4)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (14,17):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
