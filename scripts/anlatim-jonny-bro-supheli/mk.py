exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,2,.4),(3,8,.4),(9,12,.1),(13,17,.5),(18,22,.4),(23,27,.4),(28,32,.4),(33,36,.4),(37,43,.4),(44,45,.1),(46,49,.4),(50,53,.1),(54,56,.5),(57,62,.6),(63,68,.6),(69,72,.4),(73,79,.6),(80,86,.4),(87,89,.4),(90,94,.1),(95,97,.6),(98,104,.4)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (68,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
