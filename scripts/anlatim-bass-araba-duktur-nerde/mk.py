exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,14,.4),(15,25,3.4),(26,36,.4),(37,43,2.0),(44,49,1.2),(50,53,.3),(54,64,2.4),(65,69,.1),(70,72,.6),(73,75,.4),(76,79,1.0),(80,87,.5),(88,89,8.0),(90,93,.2),(94,98,.5)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (79,57,70,88):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
