exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,9,.5),(10,17,.4),(18,18,.35),(19,19,.35),(20,20,.6),(21,27,.6),(28,30,.3),(31,32,1.4),(33,40,1.4),(41,44,.2),(45,48,.8),(49,52,.8),(53,60,.4),(61,64,.8),(65,69,.2),(70,74,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (32,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
