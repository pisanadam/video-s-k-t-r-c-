exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,2,.3),(3,7,.4),(8,10,.4),(11,18,.3),(19,20,.6),(21,22,.1),(23,25,.4),(26,28,.1),(29,34,.5),(35,38,.3),(39,44,.5),(45,47,.3),(48,50,.3),(51,54,.5),(55,61,.4),(62,66,.4),(67,72,.6),(73,77,.4),(78,80,.4),(81,84,.4),(85,88,.1),(89,95,.6),(96,101,.4)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (72,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
