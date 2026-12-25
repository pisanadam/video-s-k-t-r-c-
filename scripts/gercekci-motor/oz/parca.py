import sys; f=sys.argv[1]; s=open(f+'/ses.py').read(); s=s[:s.index('# miks')]; exec(s)
import numpy as np
np.savez('oz/ses_%s.npz'%sys.argv[1], fx=fx.astype(np.float16), amb=amb.astype(np.float16)); print(sys.argv[1],fx.shape,SR,abs(fx).max(),abs(amb).max())
