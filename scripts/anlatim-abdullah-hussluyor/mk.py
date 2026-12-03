exec(open('words.py').read())
import json
txt=json.load(open('wtext.json'))
SCN=[[(0,1,.5),(2,3,1.0)],[(4,10,1.2)],[(11,16,1.2)],[(17,19,.4),(20,27,1.2)],[(28,31,.4),(32,37,1.2)],[(38,47,1.2)],[(48,55,1.2)],[(56,58,.4),(59,64,1.2)],[(65,72,1.0)],[(73,78,1.4)],[(79,82,.6),(83,86,.5)]]
t=.4; SEG=[]; starts=[]; huss=[]; marks={}
for sc in SCN:
    starts.append(round(t-.3,2))
    for a,b,gap in sc:
        s=W[a][0]-60; e=W[b][1]+60; SEG.append((round(t,2),s,e,f'w{a}-{b}'))
        for i in range(a,b+1):
            vt=round(t+(W[i][0]-s)/1000,2); marks[i]=vt
            if txt[i]=='Huss.': huss.append(vt)
        t+=(e-s)/1000+gap
open('lines.py','w').write('SEG='+repr(SEG)+'\n')
json.dump({'starts':starts,'huss':huss,'marks':marks,'end':t},open('tl.json','w'))
print('starts',starts); print('huss',huss); print('end',t)
for i in [4,6,11,17,20,28,32,38,48,56,59,65,73,76,78,79,81,83]: print(i,txt[i],marks[i])
