exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,5,.4),(6,9,1.0),(10,11,.4),(12,14,.5),(15,18,.4),(19,20,.5),(21,23,1.0),(24,25,.4),(26,27,.4),(28,31,.5),(32,34,.4),(35,36,1.0),(37,38,.4),(39,41,.4),(42,45,.5),(46,48,1.0),(49,50,.4),(51,53,.6),(54,56,.5),(57,58,.6),(59,61,1.2),(62,63,.4),(64,65,.4),(66,67,.6),(68,73,.3),(74,75,1.0),(76,79,.5),(80,82,.6),(83,87,.5)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (58,72):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
