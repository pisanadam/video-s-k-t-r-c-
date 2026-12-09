exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,8,.5),(9,14,.5),(15,24,.5),(25,30,.6),(31,35,.3),(36,37,1.4),(38,40,.2),(41,48,1.0),(49,52,.2),(53,57,.8),(58,61,.3),(62,65,.8),(66,70,.2),(71,74,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (37,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
