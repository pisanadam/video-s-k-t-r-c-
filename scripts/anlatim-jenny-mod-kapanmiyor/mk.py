exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,4,.4),(5,8,.8),(9,10,.3),(11,12,.5),(13,17,1.0),(18,19,.3),(20,21,.5),(22,25,.2),(26,27,.9),(28,29,.3),(30,31,.6),(32,34,.9),(35,36,.3),(37,39,.8),(40,41,.5),(42,44,.9),(45,46,.3),(47,48,.5),(49,51,.9),(52,53,.3),(54,55,.6),(56,58,.5),(59,60,.8),(61,62,.6),(63,67,.3),(68,70,.9),(71,74,.6),(75,79,.9),(80,84,.5)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (66,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
