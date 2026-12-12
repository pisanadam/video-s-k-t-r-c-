exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,3,.5),(4,5,.9),(6,8,.6),(9,12,.4),(13,18,.5),(19,22,.3),(23,27,1.1),(28,31,.6),(32,34,.3),(35,39,.5),(40,46,1.1),(47,49,.6),(50,56,.5),(57,61,.3),(62,65,1.1),(66,69,.6),(70,72,.3),(73,76,.5),(77,79,.3),(80,83,1.1),(84,87,.6),(88,93,.5),(94,100,.6),(101,104,.4),(105,107,.3),(108,114,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (18,39,56,76,95):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
