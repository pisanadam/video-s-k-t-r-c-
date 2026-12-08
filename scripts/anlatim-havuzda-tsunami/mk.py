exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,5,.4),(6,11,.4),(12,19,.6),(20,23,.3),(24,28,.6),(29,35,1.4),(36,39,.2),(40,44,1.6),(45,49,.6),(50,54,.2),(55,58,1.0),(59,61,1.2),(62,67,.6),(68,76,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (35,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
