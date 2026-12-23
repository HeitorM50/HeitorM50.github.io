// A cena: as mesmas fichas formam o "?", a tempestade, o túnel, o arquivo e o "!". Os textos vêm do HTML.
import Lenis from '../../lenis.js';
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const VS=`#version 300 es
precision highp float;
layout(location=0) in vec2 q;
layout(location=1) in vec3 p0;layout(location=2) in vec3 p1;layout(location=3) in vec3 p2;layout(location=4) in vec3 p3;layout(location=5) in vec3 p4;
layout(location=6) in vec4 s;
uniform mat4 V;uniform float T,F,Z,G,A,K,E;uniform vec3 M,O;uniform vec2 D;
out vec2 u;out vec3 n;out float d;flat out vec4 id;
mat3 R(vec3 a){float x=sin(a.x),X=cos(a.x),y=sin(a.y),Y=cos(a.y),z=sin(a.z),W=cos(a.z);
 return mat3(W,z,0,-z,W,0,0,0,1)*mat3(Y,0,-y,0,1,0,y,0,Y)*mat3(1,0,0,0,X,x,0,-x,X);}
float et(float k){float t=clamp((F-k)*1.55-s.x*.55,0.,1.);return t*t*t*(t*(t*6.-15.)+10.);}
void main(){
 vec3 j=(s.xyz-.5);
 // ? e !: quase de frente, respirando
 vec3 a0=p0+vec3(0,0,sin(T*1.1+s.y*6.)*.12),r0=j*vec3(1.1,1.3,1.6)+vec3(sin(T+s.z*9.)*.18,sin(T*.8+s.y*7.)*.22,0);
 // tempestade: gira em volta da câmera
 float w=p1.x+T*(.22+.5*s.y)+p1.z*.03;
 vec3 a1=vec3(cos(w)*p1.y*1.3,sin(w)*p1.y,p1.z+sin(T*.7+s.z*30.)*1.2),r1=j*12.+T*(j*3.2);
 // túnel: anda sem fim na direção da câmera
 float z=mod(p2.z+Z,96.)-88.,b=p2.x+z*.035+T*.05;
 float r=p2.y*(1.+.1*sin(z*.16+T));
 vec3 a2=vec3(cos(b)*r,sin(b)*r,z),r2=vec3(0,-1.5708+j.x*.5,b);
 // arquivo: cilindro em volta
 float g=p3.x+G*(1.+.12*sin(floor(p3.y)*2.1));
 vec3 a3=vec3(sin(g)*p3.z,p3.y,-cos(g)*p3.z),r3=vec3(j.x*.12,-g,j.y*.08);
 vec3 a4=p4+vec3(0,0,sin(T*1.1+s.y*6.)*.12),r4=r0;
 float t1=et(0.),t2=et(1.),t3=et(2.),t4=et(3.);
 vec3 c=mix(mix(mix(mix(a0,a1,t1),a2,t2),a3,t3),a4,t4),e=mix(mix(mix(mix(r0,r1,t1),r2,t2),r3,t3),r4,t4);
 float m=4.*(t1*(1.-t1)+t2*(1.-t2)+t3*(1.-t3)+t4*(1.-t4));
 e+=j*m*7.;c+=j*m*2.5;
 // vento do ponteiro e onda do clique
 float f=max(1.-t1,t4);
 vec3 v=c-M;float l=length(v.xy);float h=exp(-l*l*.32)*A*f;c+=vec3(normalize(v.xy+.001)*h*1.7,h*(2.+3.*s.y));e+=(j*5.+1.)*h;
 vec3 o=c-O;float lo=length(o);float k=exp(-pow(lo-K*24.,2.)*.09)*(1.-K)*step(.001,K);c+=normalize(o+.001)*k*3.4;e+=j*k*7.;
 float S=(.2+.17*s.w)*mix(1.,1.6,max(t1*(1.-t4),0.));
 vec3 P=vec3(q*vec2(1.42,1.),0.);P.z=-(q.x*q.x)*.22;
 mat3 B=R(e);vec3 W=c+B*(P*S);vec4 Q=V*vec4(W,1.);
 gl_Position=vec4(Q.x*D.x,Q.y*D.y,Q.z*-1.0007-.1,-Q.z);
 u=q*.5+.5;n=mat3(V)*B*normalize(vec3(q.x*.42,0,1));d=-Q.z;id=s;}`;
const FS=`#version 300 es
precision highp float;
in vec2 u;in vec3 n;in float d;flat in vec4 id;uniform sampler2D X;uniform vec3 C,H;uniform vec2 N;uniform float I;out vec4 c;
void main(){
 vec3 m=normalize(n);bool fr=!gl_FrontFacing;if(!fr)m=-m;
 float k=floor(id.z*15.99);vec2 w=vec2(fr?u.x:1.-u.x,1.-u.y);
 float ink=texture(X,(vec2(mod(k,4.),floor(k/4.))+clamp(w,.004,.996))*.25).r;
 vec3 papel=mix(vec3(1.,.99,.965),H,step(.84,id.y));papel=mix(papel,mix(C*.5,C*1.02+.03,step(.7,dot(C,vec3(.33)))),I*(1.-step(.88,id.y)));papel=mix(papel,vec3(.05,.04,.07),step(.95,id.y));
 float esc=max(step(.95,id.y),I*step(dot(C,vec3(.33)),.7)*(1.-step(.84,id.y)));
 vec3 a=mix(papel,esc>.5?vec3(1.):vec3(.05,.04,.07),(fr?ink:ink*.12)*mix(1.,.3,I));
 float L=.44+.62*max(dot(m,normalize(vec3(-.4,.75,.55))),0.)+.1*m.x;
 a*=mix(L,1.,.12);a+=pow(max(dot(reflect(vec3(0,0,-1),m),normalize(vec3(-.3,.6,.75))),0.),22.)*.22;
 float f=smoothstep(N.x,N.y,d);
 c=vec4(mix(a,C,f),1.);}`;

// ---------- conteúdo das perguntas (vem do HTML) ----------
const qas=$$('.qa'),pergs=$('.pergs'),carta=$('.carta');
qas.forEach((q,i)=>{const b=document.createElement('button');b.textContent=$('h3',q).textContent;b.setAttribute('aria-pressed',!i);b.onclick=()=>pergunta(i);pergs.append(b)});
carta.innerHTML=$('div',qas[0]).innerHTML;
let vez=0,pergunta=i=>{};

const cv=document.createElement('canvas');cv.dataset.fichas=document.body.dataset.fichas;
const gl=!matchMedia('(prefers-reduced-motion:reduce)').matches&&cv.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'});
const folga=()=>new Promise(f=>requestAnimationFrame(()=>setTimeout(f)));
const liga=async()=>{
  await Promise.all([document.fonts.load('900 100px Anybody','?!'),document.fonts.load('700 20px "Hanken Grotesk"','a')]).catch(()=>{});
  const pequeno=innerWidth<821,N=pequeno?3200:7600;
  // sorteio fixo, para a cena ser sempre a mesma
  let sem=7;const R=()=>{sem=sem*16807%2147483647;return sem/2147483647};
  const glifo=(ch,alt)=>{
    const c=document.createElement('canvas');c.width=360;c.height=460;const x=c.getContext('2d',{willReadFrequently:true});
    x.font='900 440px Anybody,"Arial Black"';x.textAlign='center';x.textBaseline='alphabetic';x.fillText(ch,180,395);
    const D=x.getImageData(0,0,360,460).data,pts=[];let y0=460,y1=0,x0=360,x1=0;
    for(let j=0;j<460;j+=2)for(let i=0;i<360;i+=2)if(D[(j*360+i)*4+3]>128){pts.push([i,j]);y0=Math.min(y0,j);y1=Math.max(y1,j);x0=Math.min(x0,i);x1=Math.max(x1,i)}
    const e=alt/(y1-y0);return()=>{const p=pts[R()*pts.length|0];return[(p[0]+R()*2-(x0+x1)/2)*e*.8,((y0+y1)/2-p[1]-R()*2)*e,(R()-.5)*1.9]};
  };
  const P=[0,1,2,3,4].map(()=>new Float32Array(N*3)),S=new Float32Array(N*4),qm=glifo('?',9.6),ex=glifo('!',9.6);
  await folga();
  const lin=pequeno?16:22;
  for(let i=0;i<N;i++){
    P[0].set(qm(),i*3);P[4].set(ex(),i*3);
    const so=R()<.006,zt=so?-9-R()*12:-3-R()*46;P[1].set([R()*6.283,so?2+R()*3:2.2-zt*.36+R()*R()*15,zt],i*3);
    P[2].set([R()*6.283,4.6+R()*R()*4,R()*96],i*3);
    const l=i%lin,y=(l<lin/2?-1:1)*(1.1+(l%(lin/2))*.92),n=Math.ceil(N/lin);P[3].set([Math.floor(i/lin)/n*6.283+(l%2)*.02,y,10.5+(R()<.08?-1.6:0)],i*3);
    S.set([R(),R(),R(),R()],i*4);
  }
  await folga();
  // 16 fichas desenhadas: texto de decisões reais + linhas
  const at=document.createElement('canvas');at.width=at.height=1024;const x=at.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1024,1024);
  cv.dataset.fichas.split('|').forEach((t,i)=>{
    const X=i%4*256,Y=(i>>2)*256;x.fillStyle='#fff';x.fillRect(X+18,Y+22,44,16);
    x.font='900 40px Anybody,"Arial Black"';let ln='',yy=Y+92;t.split(' ').forEach(w=>{if(x.measureText(ln+w).width>215){x.fillText(ln,X+18,yy,220);yy+=40;ln=''}ln+=w+' '});x.fillText(ln,X+18,yy,220);
    x.fillStyle='#999';for(let k=yy+24;k<Y+236;k+=20)x.fillRect(X+18,k,90+(k*37+i*61)%125,7);
  });
  await folga();
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
  const pr=gl.createProgram(),v=sh(gl.VERTEX_SHADER,VS),f=sh(gl.FRAGMENT_SHADER,FS);gl.attachShader(pr,v);gl.attachShader(pr,f);gl.linkProgram(pr);
  // compila em paralelo: a página continua respondendo enquanto a placa prepara os shaders
  const par=gl.getExtension('KHR_parallel_shader_compile');if(par)while(!gl.getProgramParameter(pr,par.COMPLETION_STATUS_KHR))await folga();
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getShaderInfoLog(v)+gl.getShaderInfoLog(f)+gl.getProgramInfoLog(pr));
  gl.useProgram(pr);const U={};for(const k of ['V','T','F','Z','G','A','K','E','M','O','D','X','C','H','N','I'])U[k]=gl.getUniformLocation(pr,k);
  const seg=6,quad=[];for(let i=0;i<=seg;i++)quad.push(i/seg*2-1,-1,i/seg*2-1,1);
  const buf=(d,l,n,div)=>{gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(l,div)};
  buf(new Float32Array(quad),0,2,0);P.forEach((p,i)=>buf(p,i+1,3,1));buf(S,6,4,1);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,at);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);

  cv.setAttribute('aria-hidden','true');const cor=document.createElement('div');cor.id='cor';cor.style.backgroundColor='#ff4a26';document.body.append(cor,cv);document.documentElement.classList.add('gl');
  // letras que o vento leva
  $$('#a1 h2>span').forEach(l=>{const t=l.textContent;l.innerHTML=`<b class="sr">${t}</b>`+[...t].map(c=>`<span aria-hidden="true">${c===' '?'&nbsp;':c}</span>`).join('')});
  const letras=$$('#a1 h2 span span').map((e,i)=>({e,x:(R()-.5)*150,y:-30-R()*90,r:(R()-.5)*500,a:R()*.45}));
  const voos=$$('.voo p'),h1=$$('h1 span'),fim=$$('#a4 h2 span');
  let tops=[],W,H,asp;
  const mede=()=>{W=innerWidth;H=innerHeight;asp=W/H;const k=Math.min(devicePixelRatio||1,2,Math.sqrt(1.8e6/(W*H)));cv.width=W*k|0;cv.height=H*k|0;gl.viewport(0,0,cv.width,cv.height);tops=$$('.ato').map(a=>[a.offsetTop,a.offsetHeight])};
  mede();addEventListener('resize',mede);
  const lenis=new Lenis({lerp:.09,autoRaf:false});
  $('.pula').onclick=e=>{e.preventDefault();scrollTo(0,tops[3][0]+H*.8);$('button',pergs).focus({preventScroll:true})};

  // ponteiro, clique e arrasto
  const pt={x:0,y:0,X:0,Y:0,a:0,al:0};let K=0,O=[0,0,0],giro=0,vg=0,extra=0,pega=null;
  const mundo=(x,y,cz)=>{const h=Math.tan(.436)*cz;return[(x/W*2-1)*h*asp,(1-y/H*2)*h]};
  addEventListener('pointermove',e=>{pt.x=e.clientX;pt.y=e.clientY;pt.al=1;if(pega!==null){vg=(e.clientX-pega)*.0042;giro+=vg;pega=e.clientX}},{passive:true});
  addEventListener('pointerdown',e=>{pt.x=e.clientX;pt.y=e.clientY;K=.001;O=[...mundo(e.clientX,e.clientY,camz||8),camz?0:-8];if(!e.target.closest('button,a,.carta'))pega=e.clientX},{passive:true});
  for(const ev of ['pointerup','pointercancel'])addEventListener(ev,()=>{pega=null});
  document.addEventListener('pointerleave',()=>{pt.al=0});

  // a ficha escolhida vem do fundo do arquivo até a mão
  pergunta=i=>{if(i===vez)return;vez=i;$$('button',pergs).forEach((b,k)=>b.setAttribute('aria-pressed',k===i));extra+=i%2?7.5:-7.5;K=.001;O=[0,0,-9];
    carta.getAnimations().forEach(a=>a.cancel());
    carta.animate([{transform:'none',opacity:1},{transform:'translate3d(30vw,-40vh,-900px) rotateY(-200deg) rotateZ(30deg)',opacity:0}],{duration:300,easing:'cubic-bezier(.6,0,1,.5)'}).onfinish=()=>{
      carta.innerHTML=$('div',qas[i]).innerHTML;
      carta.animate([{transform:'translate3d(-45vw,-30vh,-2600px) rotateY(620deg) rotateX(50deg)',opacity:0},{opacity:1,offset:.25},{transform:'translate3d(0,0,90px) rotateY(-9deg)',offset:.78},{transform:'none',opacity:1}],{duration:1150,easing:'cubic-bezier(.16,1,.3,1)'})};
  };
  const lugar=$('.lugar');lugar.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=lugar.getBoundingClientRect();carta.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*16}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*14}deg)`});
  lugar.addEventListener('pointerleave',()=>{carta.style.transform=''});

  const COR=[[255,74,38],[12,10,16],[91,43,255],[233,230,242],[201,255,47]],TX=['#0c0a10','#fffdf7','#fffdf7','#0c0a10','#0c0a10'],REAL=[[.05,.04,.07],[1,.29,.15],[.79,1,.18],[.36,.17,1],[.36,.17,1]];
  let y=scrollY,ya=y,ini=performance.now(),ant=ini,camz=16,vel=0,F=1,uz=0,ultC='',corT=-1;
  const quadro=t=>{
    requestAnimationFrame(quadro);if(document.hidden){ant=t;return}
    const dt=Math.min(.05,(t-ant)/1000);ant=t;lenis.raf(t);
    const k=1-Math.exp(-dt*9);y=scrollY;const dv=(y-ya)/Math.max(dt,.008)/H;ya=y;vel=mix(vel,dv,1-Math.exp(-dt*7));
    const pg=i=>cl((y-tops[i][0]+H)/(tops[i][1])),dentro=i=>cl((y-tops[i][0])/(tops[i][1]-H||1));
    // fase: 0 "?", 1 tempestade, 2 túnel, 3 arquivo, 4 "!"
    const e=(i,a,b)=>ss(tops[i][0]+a*H,tops[i][0]+b*H,y);
    const alvo=e(1,-.85,.35)+e(2,-.55,.35)+e(3,-.8,.35)+e(4,-.85,.4);
    const intro=1-Math.pow(1-cl((t-ini-150)/2300),4);F=Math.max(alvo,1-intro);
    const T=t/1000,abre=1-ss(0,1,alvo),fecha=ss(3,4,alvo);
    // fundo, com virada rápida entre atos
    const s0=Math.min(3,Math.floor(alvo)),mt=ss(.3,.62,alvo-s0),c=COR[s0].map((v,i)=>mix(v,COR[s0+1][i],mt)),cs=`rgb(${c.map(Math.round)})`;
    if(cs!==ultC){cor.style.backgroundColor=ultC=cs}
    const ct=Math.round(alvo);if(ct!==corT){corT=ct;document.body.style.color=TX[ct]}
    // câmera
    const largo=asp>1,cx=largo?-mix(4.7,5.2,fecha)*Math.min(1,asp/1.6):0,cy=largo?0:mix(2.5,1.6,fecha),dist=largo?14.5:cl(mix(10.8,13,fecha)/asp,16,30);
    camz=dist*Math.max(abre,fecha);
    pt.X=mix(pt.X,pt.x/W-.5,k*.6);pt.Y=mix(pt.Y,pt.y/H-.5,k*.6);pt.a=mix(pt.a,pt.al,k*.5);
    const foco=Math.max(abre,fecha),yaw=pt.X*(.12+.42*foco)+Math.sin(T*.35)*.1*foco,pit=pt.Y*.22*(.4+foco)-vel*.02,rol=cl(vel*.05,-.22,.22)*(1-foco)+Math.sin(T*.3)*.05*(1-foco)*(1-e(3,-.8,.3));
    const a=Math.cos(yaw),b=Math.sin(yaw),p=Math.cos(pit),q=Math.sin(pit),u=Math.cos(rol),w=Math.sin(rol);
    // rotação Z*X*Y; com foco, gira o objeto em volta do centro dele
    const r=[u*a-w*q*b,w*a+u*q*b,-p*b,-w*p,u*p,q,u*b+w*q*a,w*b-u*q*a,p*a];
    const V=[r[0],r[1],r[2],0,r[3],r[4],r[5],0,r[6],r[7],r[8],0,-cx*foco,(largo?mix(.45,1.35,fecha):-cy)*foco,-camz,1];
    uz+=dt*(5+Math.min(60,Math.abs(vel)*26));
    extra*=Math.exp(-dt*2.6);if(pega===null)vg*=Math.exp(-dt*2.5);giro+=(pega===null?vg:0)+dt*(.05+extra*.9)+vel*dt*.35;
    if(K>0){K+=dt*.85;if(K>=1)K=0}
    const m=mundo(pt.x,pt.y,camz||8);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const fl=1/Math.tan(.436+cl(Math.abs(vel)*.03,0,.2)*(1-foco));
    gl.uniformMatrix4fv(U.V,false,V);gl.uniform2f(U.D,fl/asp,fl);gl.uniform1f(U.T,T);gl.uniform1f(U.F,F);gl.uniform1f(U.Z,uz);gl.uniform1f(U.G,giro);gl.uniform1f(U.A,pt.a);gl.uniform1f(U.K,K);gl.uniform1f(U.E,cl(Math.abs(vel)));
    gl.uniform3f(U.M,m[0]-cx,m[1]+(largo?0:cy),0);gl.uniform3f(U.O,O[0]+(foco>.5?-cx:0),O[1],O[2]);gl.uniform3f(U.C,c[0]/255,c[1]/255,c[2]/255);
    const hr=REAL[s0].map((v,i)=>mix(v,REAL[s0+1][i],mt));gl.uniform3f(U.H,...hr);
    const bib=ss(2.3,3,alvo)*(1-ss(3,3.5,alvo));gl.uniform1f(U.I,ss(1.35,1.8,alvo)*(1-ss(3.05,3.5,alvo))*.88);gl.uniform2f(U.N,mix(mix(12,9,bib),dist+5,foco),mix(mix(50,17,bib),dist+34,foco));
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,quad.length/2,N);

    // tipografia ligada à rolagem
    if(alvo<1){const o=cl(y/H);h1.forEach((l,i)=>{l.style.transform=`translate3d(${[-1,1,-1][i]*o*70}vw,0,0) skewX(${cl(vel*-7,-24,24)}deg)`})}
    const pa=dentro(1);if(alvo>.05&&alvo<2)letras.forEach(l=>{const z=cl((pa-.42-l.a*.5)/.33),n=z*z;l.e.style.transform=`translate3d(${l.x*n}vw,${l.y*n}vh,0) rotate(${l.r*n}deg) scale(${1+n*1.6})`});
    const pb=dentro(2)*4.25-.1;voos.forEach((l,i)=>{const z=pb-i,vis=z>-.35&&z<1.02&&alvo>1.2&&alvo<2.75;l.style.visibility=vis?'visible':'hidden';if(!vis)return;const esc=z<.18?mix(.02,.9,Math.pow(cl((z+.35)/.53),2.4)):z<.7?mix(.9,1.06,(z-.18)/.52):1.06+Math.pow((z-.7)/.32,2.6)*6;l.style.transform=`scale(${esc}) rotate(${(z-.44)*(i%2?-5:5)}deg)`;l.style.opacity=z>.86?cl((1.02-z)/.16):1});
    if(alvo>3){const o=1-e(4,-.7,.45);fim.forEach((l,i)=>{l.style.transform=`translate3d(${[1,-1,1][i]*o*80}vw,0,0) skewX(${cl(vel*-6,-20,20)}deg)`})}
  };
  requestAnimationFrame(quadro);
  window.__cena={get fase(){return F}};
};
if(gl)liga().catch(e=>{console.error(e);cv.remove();document.documentElement.classList.remove('gl')});
