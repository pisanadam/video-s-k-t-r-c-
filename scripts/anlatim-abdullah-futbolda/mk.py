exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,3,.5),(4,9,1.0),(10,11,.3),(12,13,.6),(14,17,.4),(18,19,.9),(20,23,.4),(24,24,1.2),(25,26,.4),(27,30,.6),(31,33,.3),(34,35,.9),(36,37,.6),(38,38,1.2),(39,40,.4),(41,42,.5),(43,45,.4),(46,48,1.0),(49,50,.5),(51,53,.7),(54,57,.4),(58,58,1.2),(59,60,.6),(61,63,.8),(64,67,.5)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (19,35,48):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
