exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,3,.3),(4,5,.4),(6,9,.5),(10,12,.1),(13,14,.2),(15,20,.6),(21,27,.4),(28,32,.3),(33,35,.4),(36,38,.4),(39,43,.6),(44,46,.4),(47,48,.4),(49,51,.3),(52,61,.6),(62,62,.6),(63,66,.3),(67,69,.4),(70,73,.5),(74,77,.6),(78,82,.3)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (55,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
