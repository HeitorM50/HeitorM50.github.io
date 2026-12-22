# Esculpe as placas da cabeça como SDF, extrai malhas e grava um módulo JS compacto.
import numpy as np, openvdb as vdb, bpy, base64, json, sys
F=np.float32
def v(*a): return np.array(a,F)
def length(p): return np.sqrt((p*p).sum(-1))
def ell(p,c,r):
    q=p-v(*c); r=v(*r); k0=length(q/r); k1=length(q/(r*r)); return k0*(k0-1)/np.maximum(k1,1e-5)
def sph(p,c,r): return length(p-v(*c))-r
def cap(p,a,b,ra,rb=None):
    rb=ra if rb is None else rb; a=v(*a);b=v(*b);pa=p-a;ba=b-a
    h=np.clip((pa@ba)/(ba@ba),0,1); return length(pa-h[...,None]*ba)-(ra+(rb-ra)*h)
def smin(a,b,k): h=np.maximum(k-np.abs(a-b),0)/k; return np.minimum(a,b)-h*h*k*.25
def smax(a,b,k): return -smin(-a,-b,k)
def cyl(p,c,ax,r,h):
    q=p-v(*c); ax=v(*ax); ax=ax/np.linalg.norm(ax); t=q@ax; rad=length(q-t[...,None]*ax)
    dx=rad-r; dy=np.abs(t)-h; return np.minimum(np.maximum(dx,dy),0)+np.sqrt(np.maximum(dx,0)**2+np.maximum(dy,0)**2)
def poly(x,y,pts):
    pts=np.array(pts,F); n=len(pts); d=np.full(x.shape,1e9,F); s=np.ones(x.shape,F); j=n-1
    for i in range(n):
        ex,ey=pts[j]-pts[i]; wx=x-pts[i,0]; wy=y-pts[i,1]
        t=np.clip((wx*ex+wy*ey)/(ex*ex+ey*ey),0,1); bx=wx-ex*t; by=wy-ey*t
        d=np.minimum(d,bx*bx+by*by)
        c1=y>=pts[i,1]; c2=y<pts[j,1]; c3=ex*wy>ey*wx
        s=np.where((c1&c2&c3)|(~c1&~c2&~c3),-s,s); j=i
    return s*np.sqrt(d)
def mir(p): q=p.copy(); q[...,0]=np.abs(q[...,0]); return q

def head(p):
    m=mir(p)
    d=ell(p,(0,.5,-.2),(.75,.85,.97))
    d=smin(d,ell(p,(0,.55,.22),(.6,.62,.62)),.18)
    d=smin(d,ell(p,(0,-.12,.3),(.55,.78,.54)),.16)
    d=smin(d,sph(m,(.34,-.04,.5),.21),.12)
    d=smin(d,ell(p,(0,-.58,.32),(.44,.36,.44)),.12)
    d=smin(d,sph(p,(0,-.78,.64),.16),.16)
    d=smin(d,cap(m,(.42,-.46,-.02),(.16,-.76,.56),.13,.11),.16)
    d=smin(d,cap(m,(.09,.37,.8),(.42,.36,.6),.065,.05),.1)
    d=smax(d,-ell(m,(.27,.17,.9),(.17,.12,.2)),.09)
    d=smin(d,cap(p,(0,.27,.78),(0,-.13,.99),.05,.075),.09)
    d=smin(d,sph(m,(.075,-.17,.9),.062),.05)
    d=smin(d,ell(p,(0,-.385,.82),(.17,.05,.075)),.05)
    d=smin(d,ell(p,(0,-.485,.81),(.145,.055,.075)),.05)
    d=smax(d,-ell(p,(0,-.435,.93),(.2,.012,.12)),.03)
    return d
def torso(p):
    m=mir(p)
    d=ell(p,(0,-2.75,-.12),(1.45,.72,.66))
    d=smin(d,cap(m,(.25,-1.75,-.2),(1.25,-2.3,-.12),.2,.3),.3)
    return d
def shell(d,t): return np.abs(d+t/2)-t/2
R=.035
def plate(pts,t=.06,gap=.018,extra=None,base=head):
    def f(p):
        d=shell(base(p),t); c=poly(p[...,2],p[...,1],pts)+gap
        d=smax(d,c,R)
        return d if extra is None else extra(p,d)
    return f
def holes(*hs):
    def e(p,d):
        for h in hs: d=smax(d,-h(p),.03)
        return d
    return e
neck=lambda p: cyl(p,(0,-1.2,-.14),(0,1,-.0),.36,.95)
ear=lambda p: cyl(p,(0,.1,-.12),(1,0,0),.235,2)
eye=lambda p: ell(mir(p),(.27,.17,.8),(.15,.095,.5))
def half(sign,g=.018): # separa esquerda/direita
    return lambda p,d: smax(d,-sign*p[...,0]+.1+g,R)
def comb(*fs):
    def e(p,d):
        for f in fs: d=f(p,d)
        return d
    return e
TEMPLE=[(-.5,.88),(-.1,.88),(.02,1.0),(.17,.88),(.17,.58),(.31,.46),(.31,.1),(.08,-.06),(-.36,-.06),(-.5,.1)]
P={}
P['testa']=plate([(.05,2),(.05,1.06),(.2,.92),(.2,.6),(.42,.5),(2,.5),(2,2)],
   extra=holes(lambda p: cap(mir(p),(.12,.86,.75),(.3,.8,.7),.022)))
P['topo']=plate([(.02,2),(.02,1.04),(-.1,.92),(-.55,.92),(-.7,.8),(-2,.8),(-2,2)],
   extra=holes(lambda p: cyl(p,(0,1.35,-.42),(0,1,0),.13,.3)))
P['nuca']=plate([(-2,.77),(-.68,.77),(-.54,.62),(-.54,.05),(-.7,-.12),(-2,-.12)])
P['temporaE']=plate(TEMPLE,extra=comb(half(-1),holes(ear)))
P['temporaD']=plate(TEMPLE,extra=comb(half(1),holes(ear)))
P['rosto']=plate([(2,.47),(.44,.47),(.34,.42),(.34,.08),(.3,-.1),(.42,-.34),(.7,-.435),(2,-.435)],extra=holes(eye))
P['queixo']=plate([(2,-.44),(.7,-.44),(.42,-.38),(.27,-.12),(.08,-.1),(-.12,-.18),(-.2,-.34),(-.02,-.62),(.1,-2),(2,-2)],
   extra=holes(neck,lambda p: cap(mir(p),(.5,-.38,.1),(.43,-.46,.32),.028)))
P['base']=plate([(-2,-.16),(-.68,-.16),(-.5,0),(-.38,-.1),(-.24,-.2),(-.24,-1),(-2,-1)],extra=holes(neck))
def orelha(p):
    m=mir(p); d=cyl(m,(.70,.1,-.12),(1,0,0),.18,.075)-.02
    d=smax(d,-(cyl(m,(.82,.1,-.12),(1,0,0),.115,.05)),.02)
    d=np.minimum(d,cyl(m,(.75,.1,-.12),(1,0,0),.06,.06)-.01)
    return d
P['orelhaE']=lambda p: np.maximum(orelha(p),p[...,0])
P['orelhaD']=lambda p: np.maximum(orelha(p),-p[...,0])
# crânio interno em costelas, visível pelas frestas
def chassi(p):
    d=shell(head(p)+.13,.045); y=p[...,1]; z=p[...,2]; x=np.abs(p[...,0])
    ribs=np.minimum(np.abs(z+.62)-.05,np.abs(y-.42-(z*.12))-.05)
    ribs=np.minimum(ribs,np.abs(x-.04)-.035)
    ribs=np.minimum(ribs,np.abs(y+.02-(z*-.1))-.045)
    d=smax(d,ribs,.02); d=smax(d,z-.6,.02); d=smax(d,-(y+.35),.02)
    return smax(d,-(cyl(p,(0,.55,.1),(1,0,0),.55,2)),.03)
P['chassi']=chassi
def mand(p):
    m=mir(p); d=cap(m,(.43,-.1,-.08),(.42,-.44,-.02),.06,.085)
    d=smin(d,cap(m,(.42,-.44,-.02),(.27,-.64,.44),.085,.09),.08)
    d=smin(d,cap(m,(.27,-.64,.44),(0,-.7,.63),.09,.1),.08)
    d=smax(d,-sph(m,(.5,-.36,.1),.07),.03)
    return d
P['mandibula']=mand
def maxila(p):
    m=mir(p); d=cap(m,(.36,-.12,.2),(.24,-.22,.52),.055,.065)
    d=smin(d,cap(m,(.24,-.22,.52),(0,-.2,.68),.065,.065),.06)
    d=smin(d,cap(m,(.36,-.12,.2),(.44,.06,.3),.055,.04),.06)
    return d
P['maxila']=maxila
def colar(sel):
    def f(p):
        x=p[...,0];y=p[...,1];z=p[...,2]
        d=shell(torso(p),.075); d=smax(d,-cyl(p,(0,-1.7,-.14),(0,1,0),.44,1.2),.03)
        d=smax(d,-(y+2.62),.03) if sel!='peito' else smax(d,-(y+2.8),.03)
        d=smax(d,sel_f(sel,x,y,z)+.016,R)
        d=smax(d,-sph(mir(p),(1.36,-2.36,-.1),.33),.03)
        return d
    return f
def sel_f(s,x,y,z):
    front=poly(x,y,[(-.36,-1),(-.36,-2.2),(-.52,-2.38),(-.3,-4),(.3,-4),(.52,-2.38),(.36,-2.2),(.36,-1)])
    if s=='peito': return np.maximum(front,-z-.0)
    if s=='ombroE': return np.maximum(np.maximum(-front,x),-1e3)
    if s=='ombroD': return np.maximum(-front,-x)
    return np.maximum(front,z)
for s in ('ombroE','ombroD','peito','costas'): P[s]=colar(s)
def junta(sign):
    def f(p):
        q=p.copy(); q[...,0]*=sign
        d=sph(q,(1.36,-2.36,-.1),.27); d=smax(d,-cyl(q,(1.66,-2.36,-.1),(1,0,0),.13,.08),.02)
        return np.minimum(d,cyl(q,(1.58,-2.36,-.1),(1,0,0),.075,.04)-.01)
    return f
P['juntaE']=junta(-1);P['juntaD']=junta(1)
BOX={k:((-.95,-1.15,-1.3),(.95,1.5,1.2)) for k in P}
for k in ('ombroE','ombroD','peito','costas','juntaE','juntaD'): BOX[k]=((-1.8,-2.95,-.95),(1.8,-1.4,.75))
TGT=dict(rosto=11000,queixo=6000,testa=4500,topo=4500,nuca=4500,temporaE=4000,temporaD=4000,chassi=6000,base=3000,mandibula=2600,maxila=1500,orelhaE=2200,orelhaD=2200)
def grid(lo,hi,h):
    ax=[np.arange(a,b,h,dtype=F) for a,b in zip(lo,hi)]; return np.stack(np.meshgrid(*ax,indexing='ij'),-1)
import os
QUAIS=sys.argv[sys.argv.index('--')+1].split(',')
for name,f in P.items():
    if QUAIS!=['tudo'] and name not in QUAIS: continue
    lo,hi=BOX[name]; g=grid(lo,hi,.06); d=f(g); idx=g[d<.11]
    lo2=np.maximum(idx.min(0)-.05,lo); hi2=np.minimum(idx.max(0)+.05,hi)
    h=.0125; g=grid(lo2,hi2,h)
    d=np.concatenate([f(g[i:i+12]) for i in range(0,g.shape[0],12)]).astype(F); del g
    vg=vdb.FloatGrid(1.0); vg.copyFromArray(d); pts,quads=vg.convertToQuads(0.0) ; del d,vg
    pts=pts*h+lo2
    me=bpy.data.meshes.new(name); me.from_pydata(pts.tolist(),[],quads.tolist()); ob=bpy.data.objects.new(name,me)
    bpy.context.collection.objects.link(ob)
    n=len(quads)*2; t=TGT.get(name,3000); mod=ob.modifiers.new('d','DECIMATE'); mod.ratio=min(1,t/n); mod.use_collapse_triangulate=True
    ev=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
    V=np.zeros(len(ev.vertices)*3,F); ev.vertices.foreach_get('co',V); V=V.reshape(-1,3)
    ev.calc_loop_triangles(); T=np.zeros(len(ev.loop_triangles)*3,np.int32); ev.loop_triangles.foreach_get('vertices',T); T=T.reshape(-1,3)
    e=.006; N=np.stack([f(V+v(*(e if i==j else 0 for j in range(3))))-f(V-v(*(e if i==j else 0 for j in range(3)))) for i in range(3)],-1)
    N/=np.maximum(length(N)[:,None],1e-6)
    # orientação dos triângulos conferida contra a normal do volume
    fn=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); fl=(fn*N[T].mean(1)).sum(-1)<0; T[fl]=T[fl][:,::-1]
    q=np.round((V/3)*32767).astype(np.int16); nn=np.round(N*127).astype(np.int8)
    b=q.tobytes(); b+=b'\0'*(-len(b)%4); nb=nn.tobytes(); nb+=b'\0'*(-len(nb)%4); tb=T.astype(np.uint16).tobytes(); tb+=b'\0'*(-len(tb)%4)
    np.savez(os.path.join(os.path.dirname(os.path.abspath(__file__)),'placas',name+'.npz'),q=q,n=nn,t=T.astype(np.uint16))
    print('PLACA',name,n,'->',len(T),'v',len(V),flush=True)
    bpy.data.objects.remove(ob); bpy.data.meshes.remove(me)
