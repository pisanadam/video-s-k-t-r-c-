exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,3,.5),(4,8,.3),(9,13,.2),(14,18,.4),(19,21,.2),(22,25,.1),(26,29,.6),(30,36,1.2),(37,41,.1),(42,45,.4),(46,49,.3),(50,51,.2),(52,55,.4),(56,59,0),(60,61,.5),(62,67,.1),(68,71,1.0),(72,77,0),(78,83,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (36,71):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
