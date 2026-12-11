exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,10,.8),(11,11,.3),(12,20,1.3),(21,25,.3),(26,29,1.0),(30,30,.3),(31,37,1.0),(38,41,.2),(42,47,1.3),(48,48,.3),(49,56,1.0),(57,60,.2),(61,64,1.0),(65,65,.3),(66,69,1.0),(70,73,.2),(74,77,1.0),(78,78,.3),(79,80,.5),(81,84,.8),(85,92,.2),(93,97,.8),(98,103,.7),(104,113,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (80,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
