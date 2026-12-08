exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
G=[(0,1,.4),(2,8,.6),(9,17,.2),(18,20,.7),(21,24,.2),(25,31,.6),(32,34,.2),(35,37,.3),(38,40,.6),(41,46,.4),(47,49,.4),(50,52,.3),(53,55,.5),(56,58,.3),(59,63,.8),(64,69,.6),(70,73,.3),(74,75,.6),(76,79,.4),(80,85,.6),(86,87,.4),(88,90,.5),(91,94,.4),(95,97,.2),(98,105,.7),(106,111,.7),(112,117,.4),(118,119,.9),(120,121,.4),(122,125,.4)]
t=.4; SEG=[]; out=[]
for a,b,gap in G:
    s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}')); out.append((a,b,round(t,2),round(t+(e-s)/1000,2)))
    for f in (119,):
        if a<=f<=b: print('fart',f,round(t+(W[f][0]-s)/1000,2), round(t+(W[f][1]-s)/1000,2))
    t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n'); json.dump(out,open('groups.json','w'))
for a,b,s,e in out: print(f'{s:6.2f}-{e:6.2f}',' '.join(txt[a:b+1]))
print('end',t)
