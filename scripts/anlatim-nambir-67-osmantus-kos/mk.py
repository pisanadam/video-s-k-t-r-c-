exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,2,.5),(3,3,.3),(4,4,.4),(5,5,.3),(6,6,.4),(7,7,.5),(8,10,.2),(11,11,.6),(12,13,.4),(14,19,.2),(20,22,.2),(23,24,.6),(25,30,.3),(31,34,.4),(35,38,.5),(39,44,.4),(45,46,.6),(47,52,.2),(53,55,.4),(56,58,.6),(59,61,.3),(62,70,.5),(71,74,.4),(75,77,.4),(78,80,.5),(81,83,.4),(84,84,.4),(85,86,.8),(87,91,.3)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (66,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
