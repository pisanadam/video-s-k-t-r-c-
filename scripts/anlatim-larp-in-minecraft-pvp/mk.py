exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,1,0.3),(2,5,0.4),(6,15,0.4),(16,18,0.2),(19,24,0.15),(25,30,0.15),(31,33,0.15),(34,38,0.15),(39,44,0.15),(45,48,0.15),(49,55,0.5),(56,57,0.4),(58,67,0.6),(68,70,1.4),(71,75,0.4),(76,78,0.5),(79,81,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in ():
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
