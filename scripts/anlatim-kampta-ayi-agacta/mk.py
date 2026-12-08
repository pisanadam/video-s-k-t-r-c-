exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,6,.4),(7,12,.5),(13,20,.7),(21,28,.6),(29,35,.4),(36,38,.3),(39,40,1.4),(41,44,.2),(45,49,1.0),(50,56,.2),(57,60,.8),(61,69,.4),(70,74,.8),(75,79,.2),(80,84,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (40,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
