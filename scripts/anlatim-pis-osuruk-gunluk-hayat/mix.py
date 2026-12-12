import subprocess,sys
from lines import SEG
from sfx import SFX,D
f=[];lab=[]
for j,(t,a,b,_) in enumerate(SEG):
    s=max(0,a-40)/1000; e=min(54640,b+60)/1000; d=int(t*1000)
    f.append(f"[1:a]atrim={s}:{e},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={e-s-0.06:.3f}:d=0.06,adelay={d}|{d}[n{j}]"); lab.append(f"[n{j}]")
f.append(''.join(lab)+f"amix=inputs={len(SEG)}:normalize=0,aresample=44100,pan=stereo|c0=c0|c1=c0,volume=5.5,apad,asplit=2[nar][sc]")
ins=['-i',sys.argv[2],'-i',sys.argv[3]]; sl=[]
for k,(fn,at,ss,du,vol,tp,ex) in enumerate(SFX):
    ins+=['-i',D+fn+'.mp3']; i=k+2; d=int(at*1000)
    ch=f"[{i}:a]aresample=44100,aformat=channel_layouts=stereo,atrim={ss}:{ss+du},asetpts=PTS-STARTPTS"
    if ex: ch+=','+ex
    if tp!=1: ch+=f",atempo={tp}"
    import re as _re; m=_re.search(r'asetrate=(\d+)',ex); L=du/tp*(44100/int(m.group(1)) if m else 1); fd=min(0.25,L*0.4)
    ch+=f",afade=t=out:st={max(0,L-fd):.3f}:d={fd:.3f},volume={vol},adelay={d}|{d}[x{k}]"; f.append(ch); sl.append(f"[x{k}]")
f.append("[0:a]aresample=44100,aformat=channel_layouts=stereo[m0]")
f.append("[m0]"+''.join(sl)+f"amix=inputs={len(SFX)+1}:normalize=0:duration=first[mus]")
f.append("[mus][sc]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=300[duck]")
f.append("[duck][nar]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]")
subprocess.run(['ffmpeg','-v','error','-y']+ins+['-filter_complex',';'.join(f),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',sys.argv[1]],check=True)
