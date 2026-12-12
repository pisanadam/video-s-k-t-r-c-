exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,2,.8),(3,12,.5),(13,15,.5),(90,94,.5),(95,99,.4),(100,102,.9),(16,20,.2),(21,28,1.2),(29,38,.8),(39,45,.9),(46,58,1.4),(59,69,.8),(70,72,.5),(73,80,1.0),(81,89,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (15,94):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
