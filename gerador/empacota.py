# Junta as placas geradas num módulo JS único.
import numpy as np,json,base64,glob,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
out={};blob=b''
pad=lambda b:b+b'\0'*(-len(b)%4)
for f in sorted(glob.glob('placas/*.npz')):
    z=np.load(f);b,n,t=(pad(z[k].tobytes()) for k in 'qnt');out[os.path.basename(f)[:-4]]=[len(blob),len(z['q']),len(b),len(n),z['t'].size];blob+=b+n+t
open('../site/cabeca.js','w').write('// Gerado por gen/head.py + empacota.py: posição int16, normal int8, índice uint16\nexport const META='+json.dumps(out)+';\nexport const DATA="'+base64.b64encode(blob).decode()+'";\n')
print(len(blob),list(out))
