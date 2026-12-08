exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,5,.4),(6,13,.5),(14,19,.5),(20,23,.2),(24,26,.4),(27,28,.4),(29,33,.5),(34,37,.5),(38,40,.2),(41,42,.4),(43,47,.4),(48,51,.5),(52,55,.2),(56,58,.5),(59,61,.2),(62,64,.3),(65,67,.2),(68,70,.5),(71,74,.5),(75,76,.9),(77,80,.5),(81,87,.5),(88,91,.5),(92,95,.2),(96,100,.5)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (76,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
