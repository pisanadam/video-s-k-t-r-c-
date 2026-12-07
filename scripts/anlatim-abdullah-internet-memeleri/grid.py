import sys
from PIL import Image
pre, cols = sys.argv[1], int(sys.argv[2]); ts=sys.argv[3:]
ims=[Image.open(f'{pre}{t}.png') for t in ts]; W,H=ims[0].size; rows=(len(ims)+cols-1)//cols
g=Image.new('RGB',(W*cols,H*rows))
for i,im in enumerate(ims): g.paste(im,((i%cols)*W,(i//cols)*H))
g.save(pre+'grid.png')
