exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,5,.4),(6,9,.3),(10,18,1.2),(19,22,1.6),(23,31,1.0),(32,37,.4),(38,43,.9),(44,47,1.2),(48,52,1.0),(53,56,.3),(57,59,1.3),(60,63,.2),(64,68,1.6),(69,77,2.6),(78,86,.6),(87,96,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (59,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
