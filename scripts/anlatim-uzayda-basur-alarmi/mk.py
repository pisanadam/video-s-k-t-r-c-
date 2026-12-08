exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,7,.5),(8,14,.5),(15,17,.4),(18,18,.6),(19,24,.5),(25,28,.4),(29,34,.5),(35,38,.2),(39,40,.4),(41,46,.5),(47,49,.2),(50,51,.4),(52,54,.4),(55,58,.3),(59,61,.5),(62,66,.4),(67,70,.2),(71,75,.6),(76,79,.4),(80,82,.2),(83,85,.2),(86,89,.5),(90,93,.5),(94,95,.9),(96,100,.5),(101,104,.5),(105,107,.3),(108,110,.5)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (95,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
