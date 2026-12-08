exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,7,.4),(8,13,.5),(14,20,.8),(21,26,.4),(27,34,.3),(35,36,1.4),(37,40,.2),(41,46,.8),(47,50,.2),(51,57,1.2),(58,64,.3),(65,67,.8),(68,72,.2),(73,77,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (36,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
