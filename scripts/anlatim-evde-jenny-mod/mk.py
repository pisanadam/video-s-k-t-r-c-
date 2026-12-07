exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,5,.4),(6,8,.3),(9,12,.6),(13,17,.4),(18,20,.5),(21,23,.4),(24,27,.4),(28,34,.6),(35,37,.5),(38,40,.5),(41,45,.6),(46,47,.1),(48,50,.5),(51,53,.1),(54,56,.5),(57,58,.3),(59,61,.4),(62,66,.6),(67,69,.4),(70,71,.6),(72,73,.6),(74,78,.4),(79,81,.4),(82,82,.4),(83,86,.6),(87,92,.3)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (66,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
