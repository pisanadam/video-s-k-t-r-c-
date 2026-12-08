exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,6,.4),(7,12,.5),(13,16,.2),(17,19,.5),(20,28,.5),(29,32,.4),(33,36,.5),(37,41,.5),(42,44,.2),(45,48,.5),(49,56,.5),(57,59,.3),(60,62,.9),(63,64,.5),(65,70,.5),(71,76,.5),(77,80,.2),(81,86,.5)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (62,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
