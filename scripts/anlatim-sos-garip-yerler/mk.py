exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,11,.8),(12,12,.3),(13,15,.5),(16,21,1.0),(22,26,.2),(27,31,1.0),(32,32,.3),(33,38,.8),(39,44,1.0),(45,48,.2),(49,54,1.0),(55,55,.3),(56,62,.6),(63,69,.8),(70,73,.2),(74,78,1.0),(79,79,.3),(80,87,1.0),(88,91,.2),(92,94,1.0),(95,95,.3),(96,99,.2),(100,104,.8),(105,107,.6),(108,115,.2),(116,119,.8),(120,125,.7),(126,135,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (15,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
