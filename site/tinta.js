// Aparência: cel shading com sombra azulada e contorno a nanquim calculado em tela.
import * as T from './three.module.min.js';
function texRuido(){const n=32,d=new Uint8Array(n*n*n*4);let s=7;for(let i=0;i<d.length;i++){s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0;d[i]=(s^s>>>14)>>>24}
  const t=new T.Data3DTexture(d,n,n,n);t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.unpackAlignment=1;t.needsUpdate=true;return t}
export const uni={
  uLuz:{value:new T.Vector3(-.5,.7,.5)},uTempo:{value:0},uSombra:{value:null},uMatSombra:{value:new T.Matrix4()},uTemSombra:{value:1},
  uPlaca:{value:Array.from({length:20},()=>new T.Vector3())},uBalanco:{value:1},
  uReflexo:{value:null},uPapel:{value:new T.Vector3(1,1,1)},uMicro:{value:1},uRuido:{value:texRuido()}
};
const vert=/*glsl*/`
in vec3 cor;in vec2 dado;in vec2 prende;const float ESCALA=4.;
uniform vec3 uPlaca[20];uniform float uTempo,uBalanco;
out vec3 vN,vW,vO,vC;out vec2 vU;flat out vec2 vD;
void main(){
  vec3 p=position*ESCALA,p0=p;vec2 dd=vec2(dado.x/255.,dado.y);int k=int(prende.x+.5);
  if(k>0)p+=uPlaca[k]*prende.y/65535.;
  if(dd.y==1.||dd.y==4.){float b=uv.x*(1.-uv.x)*4.;p+=vec3(sin(uTempo*.9+dd.x*90.),cos(uTempo*.7+dd.x*60.)*.6,sin(uTempo*.8+dd.x*140.))*.009*b*uBalanco;}
  vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vO=p0;vN=mat3(modelMatrix)*normal;vC=cor;vU=uv;vD=dd;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
const frag=/*glsl*/`
precision highp float;precision highp sampler2D;
layout(location=0) out vec4 oCor;layout(location=1) out vec4 oInfo;
in vec3 vN,vW,vO,vC;in vec2 vU;flat in vec2 vD;
uniform vec3 uLuz;uniform float uTempo,uTemSombra,uId,uTipo;uniform vec3 uCor;
uniform sampler2D uSombra,uMapa;uniform mat4 uMatSombra;uniform int uProj;
uniform mediump sampler3D uRuido;
vec3 ruido3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return texture(uRuido,(i+f+.5)/32.).rgb;}
float ruido(vec3 x){return ruido3(x).r;}
uniform sampler2D uReflexo;uniform vec3 uPapel;uniform float uMicro;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 lin(vec3 c){return pow(max(c,0.),vec3(2.2));}
vec3 tela(vec3 c){return pow(aces(c*1.18),vec3(1./2.2));}
// esfera do estúdio: metade esquerda polida, direita acetinada; R luz clara, G preenchimento, B destaque
float verm=1.;
vec3 estudio(vec3 r,float asp){vec2 p=normalize(r+vec3(0.,0.,1.0001)).xy*.482+.5;
  vec3 e=pow(mix(texture(uReflexo,vec2(p.x*.5,p.y)).rgb,texture(uReflexo,vec2(p.x*.5+.5,p.y)).rgb,smoothstep(.02,.32,asp)),vec3(2.2))*3.03;
  return e.r*vec3(1.,.98,.95)+e.g*vec3(.1,.26,1.)*1.3+e.b*vec3(1.,.13,.05)*1.6*verm;}
float corte(float e,float x){float w=max(fwidth(x),.002);return smoothstep(e-w,e+w,x);}
vec2 oct(vec3 n){n/=abs(n.x)+abs(n.y)+abs(n.z);if(n.z<0.)n.xy=(1.-abs(n.yx))*vec2(n.x<0.?-1.:1.,n.y<0.?-1.:1.);return n.xy*.5+.5;}
void main(){
  vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;
  vec3 V=normalize(cameraPosition-vW),H=normalize(V+uLuz);
  float tipo=vD.y,id=vD.x,vinco=1.;vec3 c=vC;
  #ifdef PLACA
    c=uCor;tipo=uTipo;id=uId;vinco=.8;
    vec2 q;float forca;
    if(uProj==0){q=vec2((vO.z+1.3)/2.6,(vO.y+1.2)/2.7);float lado=step(0.,vO.x);q.x=mix(q.x,1.-q.x,lado)*.5+lado*.5;forca=smoothstep(.12,.3,vN.x*sign(vO.x));}
    else{q=vec2((vO.x+1.8)/3.6,(vO.y+2.9)/1.5);forca=smoothstep(.0,.15,vN.z);}
    vec4 m=texture(uMapa,q);if(gl_FrontFacing)c=mix(c,m.rgb,m.a*forca);
    c=gl_FrontFacing?c:c*.5;
  #endif
  #ifdef MAPA
    vec4 m=texture(uMapa,vU);c=m.rgb;vinco=1.;
  #endif
  float escuro=1.-smoothstep(.02,.3,dot(c,vec3(.3,.6,.1)));
  float nl=dot(N,uLuz)+(ruido(vO*vec3(7.,9.,7.))-.5)*.16;
  float som=1.;
  if(uTemSombra>.5){vec4 s=uMatSombra*vec4(vW+N*.012,1.);vec3 u=s.xyz/s.w*.5+.5;
    if(all(greaterThan(u,vec3(0.)))&&all(lessThan(u,vec3(1.)))){float a=0.;vec2 px=1./vec2(textureSize(uSombra,0));
      for(int i=0;i<4;i++){vec2 o=vec2(float(i&1),float(i>>1))*2.-1.;a+=step(u.z-.0022,texture(uSombra,u.xy+o*px*.7).r);}som=corte(.5,a*.25);}}
  float luz=min(corte(.12,nl),som),meia=corte(-.28,nl);
  float mx=max(c.r,max(c.g,c.b)),sat=(mx-min(c.r,min(c.g,c.b)))/max(mx,.05);sat=smoothstep(.3,.8,sat);
  vec3 sombra=c*mix(vec3(.42,.5,.88),vec3(.76,.56,.74),sat)+vec3(.0,.005,.05),fundo=c*mix(vec3(.2,.24,.56),vec3(.46,.32,.5),sat)+vec3(.0,.004,.05);
  vec3 col=mix(mix(fundo,sombra,meia),c,luz);
  float esp=dot(N,H),rim=1.-max(dot(N,V),0.);
  // microtextura e zonas polidas/acetinadas, só onde há reflexo
  vec3 Nm=N;float asp=.07;
  if(uMicro>.5&&(tipo<.5&&escuro>.5||tipo>1.5&&tipo<2.5)){vec3 q=vO*vec3(16.,46.,16.);Nm=normalize(N+(ruido3(q)-.5)*.05);asp+=.2*smoothstep(.45,.75,ruido(vO*2.3+3.));}
  vec3 Rw=reflect(-V,Nm),Rv=normalize(mat3(viewMatrix)*Rw);
  vec3 papel=lin(uPapel)*smoothstep(.62,.05,abs(Rw.y-.08))*smoothstep(-.5,.4,Rv.z+.45);
  if(tipo<.5){ // plástico pintado
    col+=luz*corte(.955,esp+ (ruido(vO*14.)-.5)*.02)*mix(vec3(.22),vec3(.62,.72,.9),escuro);
    if(escuro>.01){ // placa preta: verniz líquido, com o reflexo do estúdio por cima
      verm=0.;float F=.12+.88*pow(rim,5.);vec3 env=(estudio(Rv,asp)*1.6+papel*.35)*mix(.35,1.,som);
      col=mix(col,tela(lin(c)*(.4+.8*luz)*(1.-F)+env*F),escuro);}
  }else if(tipo<1.5||(tipo>3.5&&tipo<4.5)){ // cabo de borracha brilhante
    col=mix(col,min(c*1.25+.12,1.),luz*corte(.72,esp));
    col=mix(col,vec3(1.),luz*corte(.955,esp)*.9);
    if(tipo>3.5){float a=fract(vU.x*2.-uTempo*.35+id*3.7);float b=corte(.86,a);col=mix(col,vec3(1.,.95,.35),b);}
  }else if(tipo<2.5){ // cromo: reflexo real do estúdio, em luz linear
    vec3 F0=lin(c)*.86,F=F0+(1.-F0)*pow(rim,5.);
    vec3 env=estudio(Rv,asp)*1.9+papel*.62+vec3(.018,.022,.05);
    float vao=mix(.3,1.,smoothstep(-.35,.5,nl))*mix(.42,1.,som); // dobras e sombra escurecem o reflexo
    col=tela(env*F*vao);
  }else if(tipo<3.5){col=c;vinco=.0;} // luz própria
  else{ // vidro da lente
    float F=.08+.92*pow(rim,5.);col=tela(lin(c)*mix(2.2,.6,rim)*(1.-F)+(estudio(Rv,.03)*1.5+papel*.12)*F);vinco=0.;}
  oCor=vec4(clamp(col,0.,1.),1.);
  if(tipo>.5&&tipo<1.5||tipo>3.5)vinco=0.;
  oInfo=vec4(oct(normalize(mat3(viewMatrix)*N)),id,vinco);
}`;
export function material(defs={},extra={},op={}){return new T.ShaderMaterial({glslVersion:T.GLSL3,vertexShader:vert,fragmentShader:frag,defines:defs,uniforms:{...uni,uCor:{value:new T.Color(1,1,1)},uId:{value:0},uTipo:{value:0},uMapa:{value:null},uProj:{value:0},...extra},side:T.DoubleSide,...op})}
// só profundidade: usado na passada da sombra
export const soProfundidade=()=>new T.ShaderMaterial({glslVersion:T.GLSL3,vertexShader:vert,fragmentShader:'precision lowp float;out vec4 o;void main(){o=vec4(1.);}',uniforms:uni,side:T.DoubleSide,colorWrite:false});
const vTela=`out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const contorno=/*glsl*/`
precision highp float;in vec2 u;out vec4 o;
uniform sampler2D tCor,tInfo,tProf;uniform vec2 uPx;uniform float uPerto,uLonge,uTraco,uEsc;
float lin(float d){float z=d*2.-1.;return 2.*uPerto*uLonge/(uLonge+uPerto-z*(uLonge-uPerto));}
vec3 nor(vec2 e){e=e*2.-1.;vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));if(n.z<0.)n.xy=(1.-abs(n.yx))*vec2(n.x<0.?-1.:1.,n.y<0.?-1.:1.);return normalize(n);}
void main(){
  vec2 lim=vec2(uEsc)-uPx*.5,v=min(u*uEsc,lim);vec4 a=texture(tInfo,v),cor=texture(tCor,v);float e=0.;
  // fora do androide e longe da borda não há traço: a maior parte da tela sai aqui
  if(cor.a<=0.){float viz=0.;for(int i=0;i<12;i+=2){float g=float(i)*.5235988;viz+=texture(tCor,min(v+vec2(cos(g),sin(g))*uTraco*uPx,lim)).a;}if(viz<=0.){o=vec4(0.);return;}}
  float da=lin(texture(tProf,v).r);vec3 na=nor(a.xy);
  for(int i=0;i<12;i++){float g=float(i)*.5235988,r=i%2==0?uTraco:uTraco*.55;vec2 q=min(v+vec2(cos(g),sin(g))*r*uPx,lim);
    vec4 b=texture(tInfo,q);if(abs(a.z-b.z)>=.002){e+=1.;continue;}
    float k=step(.05+da*.02,abs(da-lin(texture(tProf,q).r)));
    float vi=min(a.w,b.w);if(vi>.1&&k<.5)k=max(k,smoothstep(.55,.8,(1.-dot(na,nor(b.xy)))*vi)*.8);
    e+=k;}
  float t=smoothstep(1.6,5.2,e);
  vec3 ink=mix(vec3(.027,.027,.055),cor.rgb*.16,.35*cor.a);
  float al=max(cor.a,t);
  o=vec4(mix(cor.rgb*cor.a,ink,t),al);
}`;
export function posfx(){const mat=new T.ShaderMaterial({glslVersion:T.GLSL3,vertexShader:vTela,fragmentShader:contorno,depthTest:false,depthWrite:false,transparent:false,uniforms:{tCor:{value:null},tInfo:{value:null},tProf:{value:null},uPx:{value:new T.Vector2()},uPerto:{value:.05},uLonge:{value:40},uTraco:{value:1.6},uEsc:{value:1}}});
  const cena=new T.Scene();cena.add(new T.Mesh(new T.PlaneGeometry(2,2),mat));return{cena,mat,cam:new T.OrthographicCamera(-1,1,1,-1,0,1)}}
