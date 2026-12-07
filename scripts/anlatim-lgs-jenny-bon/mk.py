exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,2,.3),(3,6,.4),(7,10,.3),(11,14,.4),(15,20,.4),(21,28,.6),(29,33,.4),(34,37,.5),(38,41,.6),(42,43,.4),(44,46,.4),(47,49,.4),(50,52,.3),(53,58,.6),(59,60,.6),(61,62,.4),(63,65,.5),(66,67,.5),(68,71,.6),(72,73,.4),(74,75,.5),(76,76,.6),(77,83,.3)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (58,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
