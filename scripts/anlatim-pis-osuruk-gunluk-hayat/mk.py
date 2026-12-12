exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,2,.5),(3,6,.9),(7,9,.6),(10,13,.4),(14,18,.5),(19,22,.3),(23,28,1.1),(29,31,.6),(32,37,.6),(38,42,1.1),(43,45,.6),(46,48,.3),(49,50,.5),(51,56,1.1),(57,60,.6),(61,63,.4),(64,70,.6),(71,75,1.1),(76,78,.6),(79,84,.6),(85,90,1.0),(91,94,.3),(95,101,1.0)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (18,37,50,70,84):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
