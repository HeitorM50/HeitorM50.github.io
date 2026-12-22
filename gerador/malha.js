// Ferramentas de geometria: tudo vira poucas malhas com cor, id de contorno e tipo de material por vértice.
import * as T from './three.module.min.js';
import {META,DATA} from './cabeca.js';

let proximo=1;
export const novoId=()=>{proximo=proximo%254+1;return proximo};
// tipos de material lidos pelo shader
export const FOSCO=0,CABO=1,CROMO=2,LUZ=3,SINAL=4,VIDRO=5;

export const M=(x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),typeof s==='number'?new T.Vector3(s,s,s):new T.Vector3(...s));

export class Malha{
  constructor(){this.p=[];this.n=[];this.c=[];this.d=[];this.u=[];this.w=[];this.i=[]}
  add(geo,mat,cor,tipo=FOSCO,o={}){
    const base=this.p.length/3,P=geo.attributes.position,N=geo.attributes.normal,U=geo.attributes.uv,q=new T.Vector3(),nm=new T.Matrix3().getNormalMatrix(mat),c=new T.Color().setStyle(cor,T.LinearSRGBColorSpace),id=o.id??novoId();
    for(let k=0;k<P.count;k++){
      q.fromBufferAttribute(P,k).applyMatrix4(mat);this.p.push(q.x,q.y,q.z);
      q.fromBufferAttribute(N,k).applyMatrix3(nm).normalize();this.n.push(q.x,q.y,q.z);
      this.c.push(c.r,c.g,c.b);this.d.push(id/255,tipo);this.u.push(U?U.getX(k):0,U?U.getY(k):0);this.w.push(0,0);
    }
    if(geo.index)for(const k of geo.index.array)this.i.push(base+k);else for(let k=0;k<P.count;k++)this.i.push(base+k);
    return this;
  }
  // cabo: tubo ao longo de uma curva; placaA/placaB prendem as pontas às placas que se soltam
  cabo(pts,r,cor,o={}){
    const cur=new T.CatmullRomCurve3(pts.map(p=>p.isVector3?p:new T.Vector3(...p)),false,'centripetal'),S=o.seg??36,R=o.lados??7,fr=cur.computeFrenetFrames(S,false),base=this.p.length/3,c=new T.Color().setStyle(cor,T.LinearSRGBColorSpace),id=o.id??novoId(),q=new T.Vector3(),n=new T.Vector3(),tipo=o.tipo??CABO;
    for(let a=0;a<=S;a++){const t=a/S;cur.getPointAt(t,q);
      const wa=o.placaA?1-T.MathUtils.smoothstep(t,.02,.75):0,wb=o.placaB?T.MathUtils.smoothstep(t,.25,.98):0;
      for(let b=0;b<=R;b++){const f=b/R*Math.PI*2;n.copy(fr.normals[a]).multiplyScalar(Math.cos(f)).addScaledVector(fr.binormals[a],Math.sin(f));
        this.p.push(q.x+n.x*r,q.y+n.y*r,q.z+n.z*r);this.n.push(n.x,n.y,n.z);this.c.push(c.r,c.g,c.b);this.d.push(id/255,tipo);this.u.push(t,b/R);
        this.w.push(o.placaA??o.placaB??0,o.placaA?wa:wb);}}
    for(let a=0;a<S;a++)for(let b=0;b<R;b++){const i=base+a*(R+1)+b;this.i.push(i,i+1,i+R+1,i+1,i+R+2,i+R+1)}
    return cur;
  }
  geo(){const g=new T.BufferGeometry(),f=(k,a,s)=>g.setAttribute(k,new T.BufferAttribute(new Float32Array(a),s));
    f('position',this.p,3);f('normal',this.n,3);f('cor',this.c,3);f('dado',this.d,2);f('uv',this.u,2);f('prende',this.w,2);g.setIndex(new T.BufferAttribute(new Uint32Array(this.i),1));globalThis.__saida.push(['',g]);return g}
}

// caixa com chanfro: as quinas pegam o brilho, como no traço das referências
export function caixa(w,h,d,c=Math.min(w,h,d)*.14){
  const X=w/2,Y=h/2,Z=d/2,P=[],N=[],U=[];const S=[X,Y,Z];
  const face=(vs)=>{const a=new T.Vector3(...vs[0]),b=new T.Vector3(...vs[1]),e=new T.Vector3(...vs[2]),n=b.clone().sub(a).cross(e.clone().sub(a)).normalize();
    const m=vs.reduce((s,v)=>s.add(new T.Vector3(...v)),new T.Vector3());let o=vs;if(n.dot(m)<0){o=[...vs].reverse();n.negate()}
    for(let k=1;k<o.length-1;k++)for(const v of[o[0],o[k],o[k+1]]){P.push(...v);N.push(n.x,n.y,n.z);U.push(v[0]/w+.5,v[1]/h+.5)}};
  for(let a=0;a<3;a++){const b=(a+1)%3,e=(a+2)%3;
    for(const s of[-1,1]){const mk=(i,j)=>{const v=[0,0,0];v[a]=s*S[a];v[b]=i*(S[b]-c);v[e]=j*(S[e]-c);return v};face([mk(-1,-1),mk(1,-1),mk(1,1),mk(-1,1)])}
    for(const s of[-1,1])for(const t of[-1,1]){const mk=(k,l)=>{const v=[0,0,0];v[a]=k*(S[a]-c);v[b]=s*(S[b]-(l?c:0));v[e]=t*(S[e]-(l?0:c));return v};face([mk(-1,0),mk(1,0),mk(1,1),mk(-1,1)])}}
  for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1])face([[x*X,y*(Y-c),z*(Z-c)],[x*(X-c),y*Y,z*(Z-c)],[x*(X-c),y*(Y-c),z*Z]]);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));return g}

// sólido de revolução em torno de Y com quinas vivas entre os trechos do perfil [raio,y]
export function giro(perf,seg=28){
  const P=[],N=[],U=[],I=[];
  for(let k=0;k<perf.length-1;k++){const[r0,y0]=perf[k],[r1,y1]=perf[k+1];let nr=y1-y0,ny=r0-r1;const l=Math.hypot(nr,ny)||1;nr/=l;ny/=l;const b=P.length/3;
    for(let a=0;a<=seg;a++){const f=a/seg*Math.PI*2,co=Math.cos(f),si=Math.sin(f);P.push(r0*co,y0,r0*si,r1*co,y1,r1*si);N.push(nr*co,ny,nr*si,nr*co,ny,nr*si);U.push(a/seg,0,a/seg,1)}
    for(let a=0;a<seg;a++){const i=b+a*2;I.push(i,i+1,i+2,i+1,i+3,i+2)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);return g}
export const cil=(r,h,c=Math.min(r,h)*.15,seg=28)=>giro([[0,-h/2],[r-c,-h/2],[r,-h/2+c],[r,h/2-c],[r-c,h/2],[0,h/2]],seg);

export function engrenagem(r,dentes,esp,furos=5){
  const s=new T.Shape(),n=dentes*4;
  for(let k=0;k<n;k++){const a=(k+.5)/n*Math.PI*2,q=k%4,R=(q===1||q===2)?r:r*.86;s[k?'lineTo':'moveTo'](Math.cos(a)*R,Math.sin(a)*R)}s.closePath();
  for(let k=0;k<furos;k++){const a=k/furos*Math.PI*2,h=new T.Path();h.absarc(Math.cos(a)*r*.5,Math.sin(a)*r*.5,r*.17,0,Math.PI*2,true);s.holes.push(h)}
  const g=new T.ExtrudeGeometry(s,{depth:esp,bevelEnabled:true,bevelThickness:esp*.12,bevelSize:r*.02,bevelSegments:1,curveSegments:10});g.translate(0,0,-esp/2);return g}

export function placas(){
  const bin=Uint8Array.from(atob(DATA),c=>c.charCodeAt(0)).buffer,out={};
  for(const[k,[o,nv,b,nb,ni]]of Object.entries(META)){const g=new T.BufferGeometry(),q=new Int16Array(bin,o,nv*3),p=new Float32Array(nv*3);for(let i=0;i<p.length;i++)p[i]=q[i]/32767*3;
    g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(bin,o+b,nv*3),3,true));g.setIndex(new T.BufferAttribute(new Uint16Array(bin,o+b+nb,ni),1));out[k]=g;g.computeBoundingBox();globalThis.__saida.push([k,g])}
  return out}
export const sorte=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

export const esfera=(...a)=>new T.SphereGeometry(...a);
export const lamina=()=>{const s=new T.Shape();s.moveTo(0,0);s.lineTo(.115,-.02);s.absarc(0,0,.115,-.17,.95,false);s.closePath();const q=new T.ExtrudeGeometry(s,{depth:.004,bevelEnabled:false});q.translate(-.105,0,0);return q};
export const espiral=()=>{const h=[];for(let k=0;k<=150;k++){const f=k/150*Math.PI*2*6.5;h.push(new T.Vector3(Math.cos(f)*.112,k/150*.42,Math.sin(f)*.112))}return new T.TubeGeometry(new T.CatmullRomCurve3(h),260,.0185,9)};
