exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,3,.3),(4,7,.4),(8,11,.4),(12,16,.6),(17,20,.4),(21,22,.1),(23,25,.4),(26,28,.3),(29,31,.5),(32,34,.4),(35,37,.4),(38,43,.6),(44,46,.1),(47,49,.4),(50,52,.3),(53,55,.4),(56,60,.6),(61,64,.4),(65,67,.6),(68,72,.4),(73,76,.4),(77,77,.6),(78,80,.6),(81,86,.3)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (60,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
