exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,3,.3),(4,7,.5),(8,12,.4),(13,18,.5),(19,24,.6),(25,26,.4),(27,31,.3),(32,36,.4),(37,41,.5),(42,46,.6),(47,48,.3),(49,55,.4),(56,59,.6),(60,62,.4),(63,67,.6),(68,69,.4),(70,71,.4),(72,73,.5),(74,76,.3),(77,79,.3),(80,81,.5),(82,86,.4),(87,89,.6),(90,95,.3)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (67,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
