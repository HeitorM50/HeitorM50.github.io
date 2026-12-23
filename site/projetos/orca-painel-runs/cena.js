// O mergulho: cada agente é uma orca, da superfície ao fundo do mar e de volta. Os textos vêm do HTML.
import Lenis from '../../lenis.js';
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const nrm=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];

// ---------- shaders ----------
const COMUM=`#version 300 es
precision highp float;
uniform float T,cy,K,FAR,PX;uniform mat3 R;uniform vec2 D;
#define SOL normalize(vec3(.12,.16,-1.))
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
// luz dançando: a mesma malha no casco, nas letras e na superfície
float ca(vec2 p){vec2 i=p;float c=1.,t=T*.55;for(int n=0;n<4;n++){float a=t*(1.-3.5/float(n+1));i=p+vec2(cos(a-i.x)+sin(a+i.y),sin(a-i.y)+cos(a+i.x));c+=1./length(vec2(p.x/(sin(i.x+a)*200.),p.y/(cos(i.y+a)*200.)));}c/=4.;return clamp(pow(abs(1.17-pow(c,1.4)),8.),0.,1.6);}
float luz(float y){return exp(min(y+2.,0.)*.066);}
vec3 agua(vec3 d,float y){float L=luz(y);vec3 c=d.y>0.?mix(vec3(.05,.66,.74),vec3(.62,1.02,.93),pow(d.y,.62)):mix(vec3(.05,.66,.74),vec3(0.,.30,.46),pow(-d.y,.7));return c*pow(vec3(L),vec3(1.3,1.,.86))+vec3(.002,.011,.02);}
vec3 ceu(vec3 d){float t=clamp(d.y,0.,1.);vec3 c=mix(vec3(1.,.76,.5),vec3(1.,.52,.42),smoothstep(0.,.22,t));c=mix(c,vec3(.36,.5,.72),smoothstep(.15,.85,t));float s=dot(d,SOL);c+=vec3(1.,.72,.4)*pow(max(s,0.),18.)*.45;return mix(c,vec3(1.,.96,.82),smoothstep(.9835,.9850,s));}
`;
const VO=COMUM+`
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in float k;
uniform vec4 A[27];uniform vec4 X[9];
out vec3 o,N,W;flat out float kk;flat out vec4 ex;
void main(){int i=gl_InstanceID*3;vec4 e=X[gl_InstanceID];vec3 q=p,m=n;
 float u=clamp((3.2-q.z)/6.4,0.,1.25),a=.035+.62*u*u,f=u*3.9-e.x;
 float y=a*sin(f)*e.y,dy=(a*cos(f)*3.9+1.24*u*sin(f))*e.y/6.4;
 q.y+=y;m=normalize(m+vec3(0,0,m.y*dy));q.x+=e.z*u*u*1.7;m=normalize(m+vec3(0,0,m.x*e.z*u*.5));
 if(k>1.5&&k<2.5){q.y+=(abs(q.x)-.5)*sin(e.x*.5)*.18;}
 vec4 a0=A[i],a1=A[i+1],a2=A[i+2];
 W=vec3(dot(a0,vec4(q,1)),dot(a1,vec4(q,1)),dot(a2,vec4(q,1)));N=normalize(vec3(dot(a0.xyz,m),dot(a1.xyz,m),dot(a2.xyz,m)));
 vec3 v=R*W;gl_Position=vec4(v.xy*D,v.z*-1.0007-.1,-v.z);o=p;kk=k;ex=e;}`;
const FO=COMUM+`
in vec3 o,N,W;flat in float kk;flat in vec4 ex;uniform float LAMP;uniform vec2 OLHO;out vec4 c;
void main(){
 float wy=cy+W.y;bool ar=cy>.0;if(ar&&wy<sin(W.x*1.3+T*1.7)*.07-.02)discard;
 vec3 V=normalize(-W),n=normalize(N);if(!gl_FrontFacing)n=-n;
 n=normalize(n+(vec3(ns(o.zy*9.),ns(o.xz*9.),ns(o.yx*9.))-.5)*.10);
 float z=o.z,y=o.y,x=abs(o.x),w=0.;
 if(kk<.5){
  float b=mix(-.10,-.44,smoothstep(2.35,1.35,z));b=mix(b,-.60,smoothstep(.9,.1,z));b=mix(b,.02+.20*sin(z*2.2),smoothstep(-.35,-.95,z)*smoothstep(-2.35,-1.75,z));b=mix(b,-.62,smoothstep(-1.95,-2.35,z));
  w=smoothstep(.022,-.022,y-b);
  vec2 e=vec2(z-1.93,y-.27-(1.93-z)*.16);e=vec2(e.x/.46,e.y/.165);w=max(w,smoothstep(1.06,.94,length(e))*step(.08,x));
 }else if(kk>2.5)w=smoothstep(.0,-.02,o.y)*.85;
 vec3 pele=mix(vec3(.018,.026,.034),vec3(.93,.95,.93),w);
 if(kk<.5){float s=smoothstep(.25,.5,y+.12*sin(z*7.))*smoothstep(-.15,-.45,z)*smoothstep(-1.55,-1.05,z);pele=mix(pele,vec3(.27,.31,.34),s*(1.-w)*.9);
  pele*=1.-.75*smoothstep(.016,.0,abs(y+.115+.03*sin(z*6.)))*smoothstep(2.35,2.5,z);}
 float r=length(vec2(z-2.36,(y-.055)*1.12)),olho=kk<.5?smoothstep(.088,.076,r):0.;
 vec3 col;float fr=pow(1.-max(dot(n,V),0.),3.);
 if(ar){vec3 l=SOL;float s=max(dot(n,normalize(vec3(.35,.45,-.6))),0.);col=pele*(vec3(.52,.42,.46)+vec3(1.1,.72,.45)*s)+fr*vec3(1.,.62,.4)*.75+pow(max(dot(reflect(-V,n),normalize(vec3(.3,.6,-.5))),0.),30.)*vec3(1.,.85,.65)*.7;}
 else{float L=luz(wy);
  float t=ca(W.xz*.75+vec2(W.y*.3,0.));
  col=pele*(agua(n,wy)*.85+vec3(.6,.95,.9)*L*(max(n.y*.75+.25,0.)*.9+t*max(n.y+.15,0.)*1.5));
  col+=fr*agua(vec3(0,1,0),wy)*.8+pele*0.+vec3(.0,.035,.045)*L*(1.-w)+pow(max(dot(reflect(-V,n),vec3(.1,.97,.2)),0.),24.)*L*vec3(.7,1.,.95)*.35;
  // farol: no escuro, só o que chega perto aparece
  float at=1./(1.+dot(W,W)*.035);vec3 lp=normalize(vec3(-1.6,1.6,1.2)-W);
  col+=LAMP*at*(pele*(max(dot(n,lp),0.)*1.75+.05)*vec3(.82,1.,1.)+pow(max(dot(reflect(-lp,n),V),0.),34.)*vec3(.7,.95,1.)*.8+fr*vec3(.1,.5,.62)*.7);
  col=mix(col,agua(-V,cy),1.-exp(-dot(W,W)*.0009-length(W)*.010));
 }
 if(olho>0.){vec2 g=vec2(z-2.36,y-.055)-vec2(OLHO.x*sign(o.x)*-.018,OLHO.y*.018);float ir=length(g);vec3 q=mix(vec3(.13,.062,.022),vec3(.003),smoothstep(.040,.030,ir));q+=vec3(.9,1.,1.)*smoothstep(.016,.009,length(g-vec2(.022,.026)));q*=.22+LAMP*1.1+luz(wy)*.6;col=mix(col,q,olho);}
 float l=length(W),s=exp(-pow(l-K*46.,2.)*.35)*(1.-K)*step(.001,K);col+=s*vec3(.35,.95,1.)*(.25+fr*1.6+w*.5);
 c=vec4(col/(1.+max(max(col.r,max(col.g,col.b))-.92,0.)),1.);}`;
const VF=COMUM+`out vec3 d;void main(){vec2 q=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);d=vec3(q/D,-1.)*R;gl_Position=vec4(q,FAR,1.);}`;
const FF=COMUM+`in vec3 d;out vec4 c;
void main(){vec3 e=normalize(d),col;
 float linha=cy+e.y*1.1+sin(e.x*7.+T*1.6)*.035+sin(e.x*17.-T*2.3)*.014;
 if(cy>1.1||(cy>-1.1&&linha>0.)){
  float h=max(cy,.25);
  if(e.y>0.)col=ceu(e);
  else{float t=h/max(-e.y,.004);vec2 p=e.xz*t;float q=1./(1.+t*.05);
   vec2 g=vec2(ns(p*1.9+T*.6)-ns(p*1.9+vec2(.5,0)+T*.6),ns(p*1.9-T*.5)-ns(p*1.9+vec2(0,.5)-T*.5))*q+vec2(ns(p*3.+T)-.5,ns(p*3.3-T)-.5)*.22*q;
   vec3 n=normalize(vec3(g.x*.9,1.,g.y*.9)),r=reflect(e,n);r.y=abs(r.y);float f=.06+.94*pow(1.-max(dot(-e,n),0.),4.);
   col=mix(vec3(.02,.27,.33),ceu(r)*.92,f);col+=vec3(1.,.8,.5)*pow(max(dot(r,SOL),0.),160.)*1.4;col=mix(col,ceu(normalize(vec3(e.x,.004,e.z))),smoothstep(60.,240.,t)*.8);}
  col=mix(col,vec3(1.),smoothstep(.03,.0,abs(linha))*step(cy,1.1)*.6);
 }else{
  col=agua(e,cy);float L=luz(cy);
  if(e.y>0.03){float t=-min(cy,-.4)/e.y;vec2 p=e.xz*t;float a=exp(-t*.055);
   float jan=smoothstep(.45,.85,e.y);col+=a*(ca(p*.42)*vec3(.65,1.,.95)*(.35+jan*.8)+jan*vec3(.35,.45,.4));}
  // feixes de sol
  vec2 g=vec2(e.x+.22,e.y-1.25);float an=atan(g.x,-g.y);
  float f=ns(vec2(an*9.+T*.10,T*.13))*ns(vec2(an*23.-T*.16,3.+T*.1));f=smoothstep(.16,.75,f);
  col+=f*vec3(.5,.95,.85)*L*.75*smoothstep(-.75,.75,e.y);
 }
 col+=(hs(gl_FragCoord.xy+fract(T))-.5)*.012;
 c=vec4(col,1.);}`;
const VQ=COMUM+`uniform vec3 C;uniform vec2 S;out vec2 u;out vec3 W;
void main(){int i=gl_VertexID;vec2 q=vec2(float((i/2)%25)/24.,float(i%2));int f=i/50;q.y=(float(f)+q.y)/8.;u=q;q=q*2.-1.;
 W=C+vec3(q*S,sin(q.x*2.6+T*.9)*.38+cos(q.y*2.+T*.7)*.16);W.y+=sin(q.x*3.+T*.8)*.10;
 vec3 v=R*W;gl_Position=vec4(v.xy*D,v.z*-1.0007-.1,-v.z);}`;
const FQ=COMUM+`in vec2 u;in vec3 W;uniform sampler2D X;uniform vec4 I;uniform float M;out vec4 c;
void main(){vec4 t=texture(X,vec2(u.x,1.-u.y));float wy=cy+W.y,L=luz(wy);vec3 q;
 float ct=ca(W.xy*.62+vec2(0.,W.z));
 if(M>.5)q=t.rgb*1.05+ct*.05*L;
 else{vec3 b=I.rgb;q=cy>0.?b:b*mix(.84,1.,L)+vec3(.55,1.,.92)*ct*L*(.22+.5*b.g);q=cy>0.?q:mix(q,agua(normalize(W),cy),.10);}
 float l=length(W),s=exp(-pow(l-K*46.,2.)*.2)*(1.-K)*step(.001,K);q+=s*vec3(.3,.8,.9);
 c=vec4(q,1.)*t.a*I.a;}`;
const VP=COMUM+`layout(location=0) in vec4 s;uniform float G,MODO,FASE;out float a;out float tp;
void main(){vec3 p;float z;
 if(MODO<.5){float bo=step(.86,s.w);vec3 b=vec3(44.,24.,34.);p=vec3(s.x*b.x+sin(T*.3+s.y*20.)*.7+T*G*(1.+s.z),s.y*b.y-cy+T*(bo>.5?2.6+s.z*2.:.06),s.z*b.z);p=mod(p,b)-vec3(22.,12.,34.);
  z=mix(.022,.07,s.w*s.w)*(1.+bo);tp=bo;a=smoothstep(34.,22.,-p.z)*smoothstep(.6,2.5,-p.z)*step(cy+p.y,-.2)*mix(.55,.85,bo);if(cy>0.)a=0.;}
 else{ // borrifo do salto: nasce na saída e na queda
  float q=step(.5,s.w),t=(FASE-mix(.07,.72,q))*4.9;vec2 o=mix(vec2(-5.6,-13.),vec2(4.6,-12.),q);vec3 v=vec3((s.x-.5)*7.+mix(1.6,-.4,q),2.+s.y*7.5*(1.-abs(s.x-.5)),(s.z-.5)*4.);
  p=vec3(o.x,-cy,o.y)+v*max(t,0.);p.y-=4.9*t*t;z=.03+.17*s.y*s.z*s.z;tp=2.;a=step(0.,t)*smoothstep(1.7,.9,t)*step(-.05,cy+p.y)*step(0.5,cy);}
 vec3 v=R*p;gl_Position=vec4(v.xy*D,v.z*-1.0007-.1,-v.z);gl_PointSize=clamp(z*PX/max(-v.z,.3),1.,46.);}`;
const FP=COMUM+`in float a;in float tp;out vec4 c;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float k=tp>1.5?1.-r*.5:tp>.5?smoothstep(.45,.95,r)*.8+smoothstep(.12,.0,length(q-vec2(-.35,-.4)))*.9:1.-r;
 vec3 b=tp>1.5?vec3(1.,.95,.88):vec3(.8,1.,.97)*(.12+luz(cy));c=vec4(b,1.)*k*a;}`;

// ---------- a orca, esculpida por seções ----------
const orca=()=>{
  const P=[],Ks=[],I=[];
  const curva=t=>u=>{let i=0;while(i<t.length-2&&u>t[i+1][0])i++;const p=k=>t[cl(k,0,t.length-1)],x=(u-p(i)[0])/(p(i+1)[0]-p(i)[0]),a=p(i-1)[1],b=p(i)[1],c=p(i+1)[1],d=p(i+2)[1];return .5*(2*b+(c-a)*x+(2*a-5*b+4*c-d)*x*x+(3*b-a-3*c+d)*x*x*x)};
  const larg=curva([[0,0],[.03,.24],[.08,.40],[.15,.56],[.25,.74],[.38,.83],[.5,.78],[.62,.62],[.74,.42],[.85,.24],[.94,.13],[1,.06]]);
  const cima=curva([[0,-.02],[.03,.17],[.08,.32],[.15,.50],[.25,.68],[.38,.80],[.5,.78],[.62,.64],[.74,.47],[.85,.32],[.94,.20],[1,.10]]);
  const baixo=curva([[0,.02],[.03,.20],[.08,.31],[.15,.44],[.25,.62],[.38,.74],[.5,.73],[.62,.60],[.74,.44],[.85,.30],[.94,.19],[1,.10]]);
  const n=72,m=44;for(let i=0;i<=n;i++){const u=Math.pow(i/n,1.35);for(let j=0;j<m;j++){const a=j/m*Math.PI*2,s=Math.sin(a),c=Math.cos(a);P.push(larg(u)*Math.sign(c)*Math.pow(Math.abs(c),.94),(s>0?cima(u):baixo(u))*s,3.2-6.4*u);Ks.push(0)}}
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*m+j,b=i*m+(j+1)%m;I.push(a,a+m,b,b,a+m,b+m)}
  // nadadeira: raiz, direção, espessura e contorno (frente e trás em função da altura)
  const nada=(k,raiz,dir,nor,alt,fr,tr,esp)=>{const b=P.length/3,h=18,r=16,f=[0,0,1];for(let i=0;i<=h;i++){const v=i/h,x=fr(v),y=tr(v);for(let j=0;j<r;j++){const a=j/r*Math.PI*2,q=(Math.cos(a)+1)/2,z=mix(y,x,q),g=esp*Math.sin(a)*Math.pow(1-v,.5)*(.35+.65*Math.sqrt(q))*(x-y);for(let c=0;c<3;c++)P.push(raiz[c]+dir[c]*alt*v+nor[c]*g+f[c]*z);Ks.push(k)}}
    for(let i=0;i<h;i++)for(let j=0;j<r;j++){const a=b+i*r+j,c=b+i*r+(j+1)%r;I.push(a,a+r,c,c,a+r,c+r)}};
  nada(1,[0,.66,.15],[0,1,0],[1,0,0],1.62,v=>.62-1.02*v-.12*v*v,v=>-.62-.16*v+.42*Math.sin(v*2.4)*(1-v)-.36*v*v*v,.11);
  for(const l of[-1,1]){
    nada(2,[l*.50,-.36,1.25],nrm([l*.80,-.52,-.50]),nrm([l*.50,.80,.25]),1.26,v=>.32*Math.sqrt(Math.max(0,1-Math.pow(v,3.2)))+.10*Math.sin(v*3.1),v=>-.34*Math.sqrt(Math.max(0,1-Math.pow(v,3.6)))-.12*Math.sin(v*3.1),.17);
    nada(3,[l*.02,0,-3.02],nrm([l,.02,-.22]),[0,1,0],1.52,v=>.34-.86*v*v-.05*v,v=>-.42+.26*Math.sin(v*3.1)-.52*v*v,.15)}
  const pos=new Float32Array(P),nor=new Float32Array(P.length),A=k=>[pos[k*3],pos[k*3+1],pos[k*3+2]];
  for(let i=0;i<I.length;i+=3){const a=A(I[i]),b=A(I[i+1]),c=A(I[i+2]),q=cruz(b.map((x,k)=>x-a[k]),c.map((x,k)=>x-a[k]));for(let j=0;j<3;j++)for(let k=0;k<3;k++)nor[I[i+j]*3+k]+=q[k]}
  // garante que as normais apontem para fora do corpo
  let fora=0;for(let i=m*20;i<m*21;i++)fora+=nor[i*3]*pos[i*3]+nor[i*3+1]*pos[i*3+1];if(fora<0){for(let i=0;i<nor.length;i++)nor[i]*=-1;for(let i=0;i<I.length;i+=3)[I[i+1],I[i+2]]=[I[i+2],I[i+1]]}
  for(let j=0;j<m;j++){nor[j*3]=nor[j*3+1]=0;nor[j*3+2]=1}
  return{pos,nor,k:new Float32Array(Ks),i:new Uint16Array(I)}};

const TIT=$$('h1,h2').map(h=>$$('span',h).map(x=>x.textContent));
const NOMES=document.body.dataset.tarefas.split('|').map(t=>t.split('/'));
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,cv=document.createElement('canvas'),gl=!calmo&&cv.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});
const folga=()=>new Promise(f=>requestAnimationFrame(()=>setTimeout(f)));
const liga=async()=>{
  const img=$('#s5 img');
  await Promise.all([document.fonts.load('400 100px "Dela Gothic One"','SÊÉ'),img.decode().catch(()=>{})]).catch(()=>{});
  const ext=gl.getExtension('KHR_parallel_shader_compile'),pend=[];
  const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(p,o)}gl.linkProgram(p);const r={p,u:{}};pend.push(r);return r};
  const PO=prog(VO,FO),PF=prog(VF,FF),PQ=prog(VQ,FQ),PP=prog(VP,FP);
  for(const r of pend){if(ext)while(!gl.getProgramParameter(r.p,ext.COMPLETION_STATUS_KHR))await folga();
    if(!gl.getProgramParameter(r.p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(r.p)+gl.getAttachedShaders(r.p).map(s=>gl.getShaderInfoLog(s)).join(''));
    for(let i=0,n=gl.getProgramParameter(r.p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(r.p,i);r.u[a.name.replace('[0]','')]=gl.getUniformLocation(r.p,a.name)}}
  await folga();
  const g=orca(),buf=(d,l,n)=>{gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,0,0)};
  const vO=gl.createVertexArray();gl.bindVertexArray(vO);buf(g.pos,0,3);buf(g.nor,1,3);buf(g.k,2,1);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,g.i,gl.STATIC_DRAW);
  let sem=11;const R=()=>{sem=sem*16807%2147483647;return sem/2147483647};
  const NP=1200,vP=gl.createVertexArray();gl.bindVertexArray(vP);buf(Float32Array.from({length:NP*4},R),0,4);const v0=gl.createVertexArray();
  await folga();
  const textura=(c,mip)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t};
  // cada título vira uma placa de letras; a largura de cada linha se ajusta à mais larga
  const placas=[];for(const ls of TIT){const c=document.createElement('canvas'),x=c.getContext('2d'),F='400 200px "Dela Gothic One","Arial Black"';x.font=F;
    const L=ls.map(l=>x.measureText(l.toUpperCase()).width),mx=Math.max(...L),E=1960/mx,es=L.map(w=>Math.min(mx/w,1.5));let al=es.map(e=>200*e*E);c.width=2048;c.height=Math.ceil(al.reduce((s,a)=>s+a*1.02,0)+al[0]*.24);
    x.fillStyle='#fff';let y=al[0]*.12;ls.forEach((l,i)=>{const tam=200*es[i]*E;x.font=F.replace('200px',tam+'px');y+=tam*.93;x.fillText(l.toUpperCase(),44,y);y+=tam*.09});
    placas.push({t:textura(c),r:c.width/c.height});await folga()}
  let tela=null;try{if(img.naturalWidth)tela={t:textura(img),r:1280/800}}catch(e){console.warn('sem a tela do painel na cena',e)}

  document.body.prepend(cv);cv.setAttribute('aria-hidden','true');document.documentElement.classList.add('gl');
  const secs=$$('section'),corpos=$$('.corpo'),rumo=$('#rumo'),ets=$$('li',rumo);
  const nomes=NOMES.map(([a,b])=>{const e=document.createElement('p');e.className='nome';e.setAttribute('aria-hidden','true');e.append(a);const i=document.createElement('i');i.textContent=b;e.append(i);document.body.append(e);return e});
  let W,H,asp,tops;const mede=()=>{W=innerWidth;H=innerHeight;asp=W/H;const k=Math.min(devicePixelRatio||1,2,Math.sqrt(1.7e6/(W*H)));cv.width=W*k|0;cv.height=H*k|0;gl.viewport(0,0,cv.width,cv.height);tops=secs.map(s=>[s.offsetTop,s.offsetHeight])};mede();addEventListener('resize',mede);
  const lenis=new Lenis({lerp:.085,autoRaf:false}),vai=(y,d=2.4)=>lenis.scrollTo(y,{duration:d});
  $('.pula').onclick=e=>{e.preventDefault();scrollTo(0,tops[3][0]+H*.9);$('#escolha button').focus({preventScroll:true})};

  const pt={x:0,y:0,X:0,Y:0};let K=0,resp=0,quando=0,solta=0;
  const ping=()=>{K=.001};
  addEventListener('pointermove',e=>{pt.x=e.clientX/W-.5;pt.y=.5-e.clientY/H},{passive:true});
  addEventListener('pointerdown',ping,{passive:true});
  $('#aprova').onclick=()=>{solta=1;ping();vai(tops[2][0]+H*.35,2.2)};
  $$('#escolha button').forEach((b,i)=>b.onclick=()=>{resp=i?-1:1;quando=performance.now();ping();$('#pergunta').textContent=b.textContent+'.';$('#resposta').textContent=b.dataset.r;setTimeout(()=>{if(F>2.6&&F<3.4)vai(tops[4][0]+H*.3,3.4)},1900)});

  const N=innerWidth<760?6:8,O=Array.from({length:N},(_,i)=>({p:[0,0,-40],f:[0,0,1],v:[0,0,0],n:0,fa:R()*6,r:R(),esc:[1,.84,.92,.74,.88,.7,.8,.66][i]}));
  const PROF=[-3.6,-9,-17,-46,-19,-9,1.7];
  const lx=()=>Math.min(1,asp/1.6);
  // onde cada orca fica em cada ato: posição, direção
  const ato=(a,i,T)=>{const q=lx(),o=O[i];
    if(a===0){const g=T*.23+i*6.283/N*1.0+(i%2)*.35,rx=(7.4+i%3*2.2)*mix(.55,1,q),rz=5.2+i%2*2.6;return[[Math.cos(g)*rx,-1.6+Math.sin(g*2+i)*1.3+(i%3-1)*2.3,-13.5+Math.sin(g)*rz],[-Math.sin(g)*rx,Math.cos(g*2+i)*1.1,Math.cos(g)*rz]]}
    if(a===1){const l=i-(N-1)/2,s=Math.abs(l);return[[l*2.1*mix(.62,1,q)+mix(0,3.1,q),-2.5-s*.16+Math.sin(T*.9+i*1.7)*.22+mix(2,0,q),-9.4-mix(3,0,q)-s*1.5],[-l*.07+pt.X*.5,.05+pt.Y*.3,1]]}
    if(a===2){const y=[-.6,-1.0,-2.9,.7,-6,6.5,1.6,-2.6][i],z=[-9.6,-11,-11.5,-17,-19,-24,-25,-27][i],x=[1.1,-4.6,5.2,9,-3,5,-13,-9][i]*mix(.42,1,q);return[[x+Math.sin(T*.42+i*2)*1.1,y*mix(.8,1,q)+Math.sin(T*.7+i)*.25+mix(.5,0,q),z*mix(1.5,1,q)],[1,Math.cos(T*.7+i)*.05,.16-.1*i%.3]]}
    if(a===3){if(!i){const s=Math.sin(T*.5);return[[mix(.15,2.05,q)+s*.05,mix(.15,-.12,q)+Math.sin(T*.8)*.06,mix(-7.3,-5.15,q)+Math.sin(T*.37)*.12],[-.62+pt.X*.35,.02+pt.Y*.22,1]]}const g=T*.12+i;return[[Math.cos(g)*15,Math.sin(g*1.3)*5-1,-27+Math.sin(g)*5],[-Math.sin(g),0,Math.cos(g)]]}
    if(a===4){if(i<2){const g=T*.62+i*Math.PI,rr=mix(1.9,3.5,q);return[[Math.cos(g)*rr*mix(.8,1.35,q)+mix(0,-1.6,q),Math.sin(g*1)*1.2-2.5,-10.6-mix(3,0,q)+Math.sin(g)*rr],[-Math.sin(g)*1.35,Math.cos(g)*.45,Math.cos(g)]]}const g=-T*.15+i*1.3;return[[Math.cos(g)*13,Math.sin(g+i)*4,-22+Math.sin(g)*5],[Math.sin(g),0,-Math.cos(g)]]}
    if(a===5){const g=-T*.2+i*6.283/N,rx=(9.5+i%2*2)*mix(.5,1,q),rz=5.5;return[[Math.cos(g)*rx,Math.sin(g*2+i*2)*1.2+.9+(i%3-1)*1.9,-13+Math.sin(g)*rz],[Math.sin(g)*rx,0,-Math.cos(g)*rz]]}
    // salto para fora da água
    const c=i?5.4+i*.7:5.6,t=((T+(i?i*2.3:0))/c)%1,u=t/.8,dx=mix(.62,1,q),z=i?-24-i*5:-12.6,am=i?3.4:5.7,x0=i?-9+i*3.4:-.6;return[[x0+(u-.5)*(i?6:11.5)*dx*(i%2?-1:1),-cam.y-3.2+am*1.18*Math.sin(cl(u)*Math.PI)-(u>1?(u-1)*9:0),z],[(i%2?-1:1)*(i?6:11.5)*dx,am*1.18*Math.PI*Math.cos(cl(u)*Math.PI),.6]];
  };
  const cam={y:PROF[0]};let F=0,y=scrollY,ya=y,vel=0,ini=performance.now(),ant=ini,lamp=0,morno=0,et=-1,prox=0;
  const M=new Float32Array(27*4),XX=new Float32Array(9*4);
  const comum=(r,T,Rm,fx,fy,far)=>{gl.useProgram(r.p);const u=r.u;gl.uniform1f(u.T,T);gl.uniform1f(u.cy,cam.y);gl.uniform1f(u.K,K);gl.uniform1f(u.FAR,far);gl.uniform1f(u.PX,cv.height*fy*.5);gl.uniformMatrix3fv(u.R,false,Rm);gl.uniform2f(u.D,fx,fy)};
  const quadro=t=>{
    requestAnimationFrame(quadro);if(document.hidden){ant=t;return}
    const dt=Math.min(.05,(t-ant)/1000);ant=t;lenis.raf(t);y=scrollY;vel=mix(vel,(y-ya)/Math.max(dt,.008)/H,1-Math.exp(-dt*6));ya=y;
    const T=(t-ini)/1000+20,k=1-Math.exp(-dt*4);pt.X=mix(pt.X,pt.x,k);pt.Y=mix(pt.Y,pt.y,k);
    F=0;for(let i=1;i<7;i++)F+=ss(tops[i][0]-H*1.02,tops[i][0]+H*.12,y);
    const a0=Math.min(5,Math.floor(F)),fr=F-a0,dentro=cl((y-tops[Math.round(F)][0])/(tops[Math.round(F)][1]-H));
    const intro=1-Math.pow(1-cl((t-ini)/2600),3);
    cam.y=mix(PROF[a0],PROF[a0+1],fr)-(1-intro)*-3.4+Math.sin(T*.5)*.08;
    // sonar: toca sozinho no escuro, e a cada clique
    if(F>2.55&&F<3.2&&T>prox&&!K){prox=T+5.5;K=.001}if(K){K+=dt*.62;if(K>=1)K=0}
    lamp=ss(2.45,2.95,F)*(1-ss(3.1,3.7,F));
    const yaw=pt.X*-.10,pit=pt.Y*.05-.07*(1-ss(0,1,F))-cl(vel*.03,-.1,.1)*(F>5?-1:1),cx=Math.cos(yaw),sx=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
    const Rm=[cx,sx*sp,-sx*cp,0,cp,sp,sx,-cx*sp,cx*cp],fy=1/Math.tan(mix(.436,.5,cl(Math.abs(vel)*.4))),fx=fy/asp;
    for(let i=0;i<N;i++){const o=O[i],A=ato(a0,i,T),B=fr>0?ato(a0+1,i,T):A,s=ss(o.r*.28,.72+o.r*.28,fr);
      const c=A[0].map((x,j)=>mix(x,B[0][j],s)),arco=Math.sin(s*Math.PI);c[0]+=arco*(o.r-.5)*7;c[1]+=arco*(o.r-.4)*3;c[2]-=arco*2.4;
      if(intro<1){c[2]-=(1-intro)*(20+i*3);c[0]+=(1-intro)*6}
      if(!i&&resp){const q=ss(0,1.5,(t-quando)/1000)*(F<3.5?1:0);c[1]+=resp>0?Math.sin(Math.min(1,(t-quando)/900)*Math.PI*2)*-.22:0;c[0]+=resp<0?Math.sin(Math.min(1,(t-quando)/900)*Math.PI*2)*.25:0;c[2]-=ss(.55,1,q)*2.2}
      const v=c.map((x,j)=>(x-o.p[j])/Math.max(dt,.008)),kv=1-Math.exp(-dt*5);o.v=o.v.map((x,j)=>mix(x,cl(v[j],-22,22),kv));o.p=c;
      let d=nrm(A[1]).map((x,j)=>mix(x,nrm(B[1])[j],s));const m=Math.hypot(...o.v),pv=arco*cl(m/9);d=nrm(d.map((x,j)=>x*(1-pv*.8)+o.v[j]/(m||1)*pv+(j===2?.02:0)));
      const kf=1-Math.exp(-dt*6),ff=nrm(o.f.map((x,j)=>mix(x,d[j],kf))),gira=o.f[0]*ff[2]-o.f[2]*ff[0];o.f=ff;o.n=mix(o.n,cl(gira/Math.max(dt,.008)*.55,-.9,.9),kf);
      // base: frente, direita, cima, com inclinação na curva
      let r=nrm(cruz([0,1,0],ff)),up=cruz(ff,r);const ro=o.n+(F>5.4&&!i?Math.sin(T*.9)*.5+.5:0),cr=Math.cos(ro),sr=Math.sin(ro),r2=r.map((x,j)=>x*cr+up[j]*sr);up=up.map((x,j)=>x*cr-r[j]*sr);const e=i?o.esc:mix(1,1.12,lamp);
      for(let j=0;j<3;j++){M[i*12+j*4]=r2[j]*e;M[i*12+j*4+1]=up[j]*e;M[i*12+j*4+2]=ff[j]*e;M[i*12+j*4+3]=c[j]}
      o.fa+=dt*(2.3+cl(m*.35,0,5)+(a0===2?1.2:0));XX[i*4]=o.fa;XX[i*4+1]=i||lamp<.5?1:.55;XX[i*4+2]=-o.n*.8}
    gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);gl.clear(gl.DEPTH_BUFFER_BIT);
    comum(PO,T,Rm,fx,fy,0);gl.uniform4fv(PO.u.A,M);gl.uniform4fv(PO.u.X,XX);gl.uniform1f(PO.u.LAMP,lamp);gl.uniform2f(PO.u.OLHO,pt.X*2,pt.Y*2);gl.bindVertexArray(vO);gl.drawElementsInstanced(gl.TRIANGLES,g.i.length,gl.UNSIGNED_SHORT,0,N);
    gl.depthFunc(gl.LEQUAL);comum(PF,T,Rm,fx,fy,.99999);gl.bindVertexArray(v0);gl.drawArrays(gl.TRIANGLES,0,3);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
    // placas de letras: cada uma parada na sua profundidade; é a câmera que passa por elas
    comum(PQ,T,Rm,fx,fy,0);gl.activeTexture(gl.TEXTURE0);
    const poe=(q,z,lar,alt,x,yy,cor,al,img)=>{const hh=-z/fy,hw=hh*asp;let w=hw*lar,h=w/q.r;if(h>hh*alt){h=hh*alt;w=h*q.r}gl.uniform3f(PQ.u.C,x*(hw-w),yy*hh,z);gl.uniform2f(PQ.u.S,w,h);gl.uniform4f(PQ.u.I,...cor,al);gl.uniform1f(PQ.u.M,img?1:0);gl.bindTexture(gl.TEXTURE_2D,q.t);gl.drawArrays(gl.TRIANGLE_STRIP,0,0);for(let f=0;f<8;f++)gl.drawArrays(gl.TRIANGLE_STRIP,f*50,50)};
    for(let i=0;i<7;i++){const dF=F-i;if(Math.abs(dF)>.8&&morno)continue;const al=i===6?1-ss(.10,.30,Math.abs(dF)):1-ss(.34,.6,Math.abs(dF)),dy=i===6?ss(0,.8,Math.abs(dF))*-9:dF*(F<3?15:-15);const cor=i===6?[.004,.10,.135]:i===3?[1,.69,.13]:[.965,1,.99];
      const z=-13.6+dF*3,hh=13.6/fy,e=asp<1;const lay=[[.93,.66,0,.13],[.93,.62,0,.24],[.93,.5,0,.44],[.49,.5,-.80,.36],[.93,.54,0,.38],[.80,.16,0,.80],[.93,.40,0,.36]][i],mob=[[.92,.5,0,.36],[.92,.4,0,.42],[.92,.4,0,.44],[.92,.4,0,.70],[.92,.4,0,.44],[.92,.2,0,.66],[.92,.3,0,.60]][i],l=e?mob:lay;
      poe(placas[i],z,l[0],l[1],l[2],l[3]+dy/hh-(i===3?(1-ss(0,.4,1-Math.abs(dF)))*.0:0),cor,al*(i?1:intro));
      if(i===5&&tela)poe(tela,z+.05,e?.92:.86,e?.4:.60,0,(e?.12:-.02)+dy/hh,[1,1,1],al,1)}
    morno=1; // no primeiro quadro todas as texturas passam pela placa, para não engasgar depois
    comum(PP,T,Rm,fx,fy,0);gl.bindVertexArray(vP);gl.uniform1f(PP.u.G,mix(.12,3.4,ss(1.6,2,F)*(1-ss(2.2,2.7,F))));gl.uniform1f(PP.u.MODO,0);gl.uniform1f(PP.u.FASE,0);gl.drawArrays(gl.POINTS,0,900);
    if(F>5.5){gl.uniform1f(PP.u.MODO,1);gl.uniform1f(PP.u.FASE,(T/5.6)%1);gl.drawArrays(gl.POINTS,0,1200)}
    gl.depthMask(true);
    // HTML por cima
    corpos.forEach((c,i)=>{const d=Math.abs(F-i),v=1-ss(.03,.2,d);c.style.opacity=i===0?v*intro:v;c.style.visibility=v>.01?'visible':'hidden';c.style.transform=`translate3d(0,${((F-i)*-60).toFixed(1)}px,0)`});
    const vn=1-ss(.12,.4,Math.abs(F-2));nomes.forEach((e,i)=>{const p=O[i].p,z=Rm[2]*p[0]+Rm[5]*p[1]+Rm[8]*p[2],sx=(Rm[0]*p[0]+Rm[3]*p[1]+Rm[6]*p[2])*fx/-z,sy=(Rm[1]*p[0]+Rm[4]*(p[1]-1.15*O[i].esc)+Rm[7]*p[2])*fy/-z;e.style.opacity=vn;e.style.transform=`translate3d(${cl((sx*.5+.5)*W-60,12,W-170).toFixed(1)}px,${((.5-sy*.5)*H).toFixed(1)}px,0)`});
    const q=F<.5?-1:F<1.45?(dentro>.45||solta?1:0):F<3.5?2:F<4.5?(dentro<.4?3:4):5;if(q!==et){et=q;rumo.classList.toggle('fora',q<0||F>5.6);ets.forEach((l,i)=>{l.className=i<q?'ja':i===q?'aqui':''})}rumo.classList.toggle('fora',q<0||F>5.55);
  };
  requestAnimationFrame(quadro);window.__cena={get fase(){return F}};
};
if(gl)liga().catch(e=>{console.error(e);cv.remove();document.documentElement.classList.remove('gl')});
