exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,3,.5),(4,6,.5),(7,9,.6),(10,14,.6),(15,17,.4),(18,20,.8),(21,24,.3),(25,26,.9),(27,31,.8),(32,34,.4),(35,38,.8),(39,41,.4),(42,43,.2),(44,46,.6),(47,50,.8),(51,53,.4),(54,56,.3),(57,58,.5),(59,62,.3),(63,64,.6),(65,66,.6),(67,69,.5),(70,71,.6),(72,74,.5)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (26,46,64):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
