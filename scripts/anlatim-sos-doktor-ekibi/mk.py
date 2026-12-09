exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,4,.5),(5,12,.6),(13,19,.5),(20,22,.3),(23,24,1.2),(25,29,.2),(30,34,.9),(35,38,.8),(39,44,.2),(45,48,1.0),(49,56,1.0),(57,62,.2),(63,67,.8),(68,72,.2),(73,77,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (24,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
