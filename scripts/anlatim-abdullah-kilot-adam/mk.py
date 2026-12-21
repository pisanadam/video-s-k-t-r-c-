exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,7,.4),(8,11,.2),(12,15,.1),(16,19,0),(20,22,.5),(23,24,.1),(25,29,.3),(30,34,.1),(35,38,.1),(39,40,.3),(41,45,1.2),(46,49,.1),(50,53,.4),(54,55,.2),(56,59,.1),(60,62,.6),(63,66,0),(67,74,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (45,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
