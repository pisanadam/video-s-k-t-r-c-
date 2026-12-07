exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,1,.3),(2,5,.4),(6,8,.4),(9,13,.5),(14,14,.8),(15,17,.4),(18,21,.6),(22,23,.1),(24,30,.6),(31,35,.5),(36,38,.4),(39,43,.6),(44,46,.4),(47,49,.5),(50,53,.4),(54,57,.5),(58,60,.4),(61,65,.6),(66,70,.3)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (43,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
