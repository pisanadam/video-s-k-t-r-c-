exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,4,.5),(5,10,.2),(11,15,.6),(16,21,.5),(22,24,.2),(25,28,.5),(29,36,1.2),(37,41,.1),(42,47,.3),(48,51,.3),(52,57,.4),(58,61,.3),(62,63,.4),(64,68,1.2),(69,72,.4),(73,76,0),(77,78,.3),(79,84,0),(85,90,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (36,68):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
