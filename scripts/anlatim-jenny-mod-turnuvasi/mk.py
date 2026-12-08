exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,8,.6),(9,17,.6),(18,21,.4),(22,28,.6),(29,33,.4),(34,37,.4),(38,39,.6),(40,44,.1),(45,46,.6),(47,51,.1),(52,56,.6),(57,60,.2),(61,63,.6),(64,66,.2),(67,71,.7),(72,74,.3),(75,76,.6),(77,78,.9),(79,81,.3),(82,85,.6),(86,88,.2),(89,93,.6),(94,96,.6),(97,100,.2),(101,104,.6),(105,107,.2),(108,108,.5)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (78,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
