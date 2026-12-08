exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,5,.4),(6,13,.5),(14,18,.4),(19,22,.4),(23,25,.5),(26,29,.2),(30,32,.5),(33,36,.4),(37,38,.2),(39,40,.5),(41,44,.4),(45,48,.5),(49,51,.2),(52,56,.5),(57,59,.3),(60,61,.9),(62,66,.5),(67,70,.5),(71,76,.5),(77,80,.2),(81,85,.5)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (61,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
