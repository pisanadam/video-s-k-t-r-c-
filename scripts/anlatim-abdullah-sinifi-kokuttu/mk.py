exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,1,.4),(2,3,.5),(4,6,1.2),(7,8,.6),(9,11,.8),(12,14,.5),(15,16,.5),(17,18,.6),(19,21,.6),(22,24,.5),(25,27,.3),(28,29,.9),(30,31,.4),(32,32,.8),(33,34,.7),(35,37,.9),(38,40,.7),(41,44,.6),(45,47,.9),(48,51,.4),(52,53,.5),(54,56,1.3),(57,60,.5)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (6,56):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
