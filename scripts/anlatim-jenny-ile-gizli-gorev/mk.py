exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,7,.5),(8,11,.5),(12,17,.7),(18,20,.5),(21,24,.7),(25,27,.4),(28,29,.5),(30,33,.5),(34,38,.4),(39,39,.5),(40,40,.5),(41,41,.6),(42,49,.6),(50,52,.3),(53,54,.4),(55,56,.4),(57,62,.6),(63,65,.5),(66,69,.4),(70,73,.5),(74,75,.7),(76,82,.4)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (49,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
