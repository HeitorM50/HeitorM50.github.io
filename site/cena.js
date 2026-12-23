// Câmera, rolagem e quadro a quadro. O progresso t vai de 0 (abertura) a 17 (contato); cada inteiro é uma parada.
import * as T from './three.module.min.js';
import Lenis from './lenis.js';
import {montar} from './pecas.js';
import {carregar} from './malha.js';
import {uni,posfx,soProfundidade,material} from './tinta.js';

const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
const V=(...a)=>new T.Vector3(...a);
// t, posição, alvo, lente, deslocamento lateral do assunto (+ direita), abertura das placas, deslocamento vertical (+ sobe)
const NOS=[
 [0,  [-6.0,1.0,6.6],  [0,-.56,-.1],  30, 0,   .3],
 [.5, [-6.6,1.2,5.0],  [0,-.6,0],     30, .03, .75],
 [1,  [-7.2,1.5,5.2],  [0,-.45,0],    31, .15, 1.15],
 [1.55,[-3.0,1.2,2.4], [-.1,.45,.05], 38, .05, 1.9],
 [2,  [-2.35,.95,.95], [-.12,.56,-.08],40,.17, 2.4],
 [2.5,[-1.35,.75,1.05],[-.2,.35,.45], 50, 0,   2.7],
 [3,  [-1.15,.42,2.05],[-.12,.12,.55],42,-.17, 2.7],
 [3.5,[-1.6,.05,1.6],  [-.4,-.15,.1], 46, 0,   2.7],
 [4,  [-2.35,-.1,1.15],[-.4,-.34,.12],38, .17, 2.7],
 [4.5,[-1.5,-.6,1.6],  [-.2,-.7,.1],  46, 0,   2.7],
 [5,  [-1.0,-1.42,1.95],[0,-1.06,.12], 42,-.17, 2.7],
 [5.45,[-1.75,-.8,-.5],[-.1,-1.0,-.3],50, 0,   2.7],
 [6,  [-.75,-.8,-2.35],[0,-1.02,-.55],40, .15, 2.7],
 [6.5,[-2.1,-1.35,-.3],[0,-1.5,-.1],  46, 0,   2.7],
 [7,  [-1.0,-1.5,1.95],[-.02,-1.78,.2],40,-.17,2.5],
 [7.35,[-3.6,-.3,2.9],  [-.1,-1.0,0],  38, .0,  1.9],
 [7.7,[-3.3,.5,-2.1],   [0,-.3,-.3],   42, .1,  2.1],
 [8,  [-.25,-.1,-2.15],[0,-.42,-.5],  44, .18, 2.3],
 [9, [.3,-1.15,-2.1], [0,-1.08,-.5], 42,-.2,  2.3],
 [10, [-.45,-1.95,-2.1],[0,-1.75,-.4],42,.18, 1.6],
 [10.45,[-4.4,-1.3,.8],[-.3,-1.6,0],  36, .27, .9],
 [11, [-3.0,-1.55,3.3],[-.62,-2.12,.1],36,.27, .3],
 [11.5,[-2.2,-.2,4.6], [-.1,-.6,.1],  34, .2,  .3],
 [12, [-1.5,.55,4.6],  [0,.2,.2],     32, .21, .16,.2],
 [12.5,[2.2,.7,5.9],   [0,-.2,.1],    32, .26, .5],
 [13, [5.0,.7,5.6],    [0,-.45,0],    31, .3,  .9],
 [13.55,[3.4,-.3,5.2], [0,-1.0,0],    32, .3,  .7],
 [14, [1.5,-1.5,4.7],  [-.1,-1.55,.1],33, .3,  .25],
 [14.35,[-2.2,-.2,6.0],[0,-.9,0],     32, .3,  .6],
 [14.6,[-5.2,.8,6.2],  [0,-.4,0],     32, .3,  1.0],
 [15.4,[-6.2,.6,4.6],  [0,-.7,0],     32, .3,  1.2],
 [16, [-6.2,.5,6.0],   [0,-.7,0],     31, .19, .5],
 [16.6,[-3.4,.3,7.6],  [0,-.72,0],    30, .1,  .12],
 [17, [-1.5,.12,7.9],  [0,-.66,0],    29, .17, 0]
].map(([t,p,a,f,s,e,v=0])=>[t,...p,...a,f,s,e,v]);
// com a órbita de projetos, a câmera fica de longe e contorna a cabeça enquanto a volta acontece: a parada 15 vai de 15 a 15+GIRO
const SEM=[...NOS],GIRO=.3,OD=10.7,OE=.15,AZ=[.62,-.72],comOrbita=v=>{NOS.length=0;if(!v){NOS.push(...SEM);return}
  const no=(t,u)=>{const z=AZ[0]+(AZ[1]-AZ[0])*u,c=Math.cos(OE)*OD;return[t,Math.sin(z)*c,-.78+Math.sin(OE)*OD,Math.cos(z)*c,0,-.78,0,32,0,.3,.035]};
  NOS.push(...SEM.filter(n=>n[0]<=14),[14.5,3.6,-.4,6.9,0,-1.05,0,32,.17,.7,.03],...[0,.25,.5,.75,1].map(u=>no(15+GIRO*u,u)),[15.65,-6.6,.7,7.2,0,-.74,0,31.5,.1,.6,.04],...SEM.filter(n=>n[0]>=16))};
const FIM=NOS.at(-1)[0];const no=new Float32Array(10);
function amostra(t){
  let i=0;while(i<NOS.length-2&&t>NOS[i+1][0])i++;const A=NOS[i],B=NOS[i+1],P=NOS[Math.max(i-1,0)],Q=NOS[Math.min(i+2,NOS.length-1)],h=B[0]-A[0],u=T.MathUtils.clamp((t-A[0])/h,0,1),u2=u*u,u3=u2*u;
  for(let k=1;k<11;k++){const m0=i?(B[k]-P[k])/(B[0]-P[0]):0,m1=Q!==B?(Q[k]-A[k])/(Q[0]-A[0]):0;
    no[k-1]=(2*u3-3*u2+1)*A[k]+(u3-2*u2+u)*h*m0+(-2*u3+3*u2)*B[k]+(u3-u2)*h*m1}
  return no}

const ANC=[null,null,V(-.33,.62,-.05),V(-.27,.17,.72),V(-.6,-.27,-.12),V(0,-1.12,.28),V(-.1,-1.26,-.66),V(-.1,-1.8,.4)];

const respira=()=>new Promise(r=>setTimeout(r));
export async function iniciar(){
  const cv=$('#cena');
  let rd;try{rd=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'high-performance'})}catch{return false}
  rd.outputColorSpace=T.LinearSRGBColorSpace;rd.setClearColor(0,0);rd.autoClear=true;
  await carregar();await respira();
  const cena=new T.Scene(),{raiz,anim,explodir}=montar();cena.add(raiz);
  const cam=new T.PerspectiveCamera(30,1,.06,40),solC=new T.OrthographicCamera(-1,1,1,-1,.1,16);
  const alvo=new T.WebGLRenderTarget(4,4,{count:2,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthTexture:new T.DepthTexture(4,4,T.UnsignedIntType)});
  alvo.textures[1].minFilter=alvo.textures[1].magFilter=T.NearestFilter;
  const S=1536,sombra=new T.WebGLRenderTarget(S,S,{depthTexture:new T.DepthTexture(S,S,T.UnsignedIntType)});
  const fx=posfx(),prof=soProfundidade();fx.mat.uniforms.tCor.value=alvo.textures[0];fx.mat.uniforms.tInfo.value=alvo.textures[1];fx.mat.uniforms.tProf.value=alvo.depthTexture;fx.mat.uniforms.uPerto.value=cam.near;fx.mat.uniforms.uLonge.value=cam.far;
  const AB=window.__ab??={};
  let W=1,H=1,dpr=1,estreito=false,traco=1.2,esc=1,piso=1,chao=.75;
  // custo da GPU por pixel, medido ao abrir; define uma escala só, a mesma rolando e parada
  let porPx=0,alvoMs=16.7,teto=1,nativo=1;
  const planeja=()=>{if(!porPx)return;const c=porPx*W*H*dpr*dpr,cabe=ms=>Math.sqrt(ms/c);
    nativo=Math.min(1,Math.max(1,devicePixelRatio||1)/dpr);if(nativo>.96)nativo=1;chao=Math.max(.6,.75*nativo);teto=1;piso=T.MathUtils.clamp(cabe(alvoMs*.75),chao,1);if(piso>.96)piso=1};
  const medir=()=>{W=innerWidth;H=innerHeight;estreito=W<860;// tela pequena ganha pixels extras para o traço ficar liso; tela grande tem teto, senão 4K custaria 14 milhões por quadro
    dpr=Math.min(Math.max(1.3,Math.min(devicePixelRatio||1,1.6)),Math.max(Math.sqrt(3.7e6/(W*H)),Math.min(devicePixelRatio||1,Math.sqrt(5e6/(W*H)))));rd.setPixelRatio(dpr);rd.setSize(W,H,false);const w=Math.round(W*dpr),h=Math.round(H*dpr);if(alvo.width!==w||alvo.height!==h)alvo.setSize(w,h);fx.mat.uniforms.uPx.value.set(1/w,1/h);traco=Math.max(1.15,1.25*dpr);cam.aspect=W/H;planeja();paradas()};
  // paradas de rolagem: onde cada seção fica centrada
  const sec=$$('main>section');let par=[],saida=[],ritmo=[],orb=null,usaO=false;
  const paradas=()=>{const y=scrollY;par=sec.map((s,i)=>{const b=s.getBoundingClientRect();return i===0?0:Math.min(b.top+y+Math.max(0,(b.height-innerHeight)/2),document.documentElement.scrollHeight-innerHeight)});saida=[...par];
    // a órbita é uma parada comprida: vai de quando a seção gruda no topo até quando solta
    if(usaO){const b=orb.sec.getBoundingClientRect();par[15]=b.top+y;saida[15]=b.bottom+y-innerHeight}
    // velocidade ao cruzar cada peça: 45% da média dos trechos vizinhos
    const v=par.slice(1).map((p,i)=>1/Math.max(1,p-saida[i]));ritmo=par.map((_,i)=>.45*(i===0?v[0]:i===par.length-1?v[i-1]:2*v[i-1]*v[i]/(v[i-1]+v[i])));if(usaO)ritmo[15]=GIRO/Math.max(1,saida[15]-par[15])};
  const progresso=()=>{const y=scrollY;let i=0;while(i<par.length-2&&y>=par[i+1])i++;// curva monótona: a câmera desacelera em cada peça sem parar, e a velocidade nunca dá salto entre seções
    if(usaO&&i===15&&y<=saida[15])return 15+GIRO*T.MathUtils.clamp((y-par[15])/Math.max(1,saida[15]-par[15]),0,1);
    const f=usaO&&i===15?GIRO:0,h=Math.max(1,par[i+1]-saida[i]),u=T.MathUtils.clamp((y-saida[i])/h,0,1),m0=ritmo[i]*h,m1=ritmo[i+1]*h,u2=u*u,u3=u2*u;
    return i+f+(u3-2*u2+u)*m0+(-2*u3+3*u2)*(1-f)+(u3-u2)*m1};
  let lenis=null;if(!quieto){lenis=new Lenis({lerp:.13,wheelMultiplier:.9,anchors:true,autoRaf:false})}
  medir();addEventListener('resize',medir);new ResizeObserver(paradas).observe(document.body);

  let mx=0,my=0,sx=0,sy=0;if(!quieto&&matchMedia('(pointer:fine)').matches)addEventListener('pointermove',e=>{mx=e.clientX/W*2-1;my=e.clientY/H*2-1},{passive:true});
  const linha=$('#guia'),tr=$('#guia path'),bola=$('#guia circle'),mapa=$$('#mapa a'),pain=$$('.ficha');
  cv.style.transformOrigin='0 100%';let feito='',escala='';let t=quieto?Math.round(progresso()):progresso(),ant=0,tempo=0,ativo=-1;const pos=V(),al=V(),q=V(),d=V(),up=V(0,1,0);
  const sl=V(),sa=V();let idade=9,sr=0,se=0;uni.uSombra.value=sombra.depthTexture;uni.uBalanco.value=quieto?0:1;
  const refl=new T.TextureLoader().load(new URL('estudio.png',import.meta.url).href);refl.generateMipmaps=false;refl.minFilter=T.LinearFilter;refl.colorSpace=T.NoColorSpace;uni.uReflexo.value=refl;
  // o metal reflete a cor da página: branco ou azul, conforme a seção no meio da tela
  const azul=sec.map(s=>s.dataset.fundo==='azul'),pBranco=V(1,1,1),pAzul=V(.08,0,.84);
  const pulso=(c,l)=>Math.max(0,1-Math.abs(t-c)/l);

  function quadro(ms){
    const dt=Math.min(.05,(ms-ant)/1000||.016);ant=ms;if(!quieto)tempo+=dt;
    lenis?.raf(ms);
    const tv=progresso();t=quieto?Math.round(tv):t+(tv-t)*(1-Math.exp(-dt*15));
    sx+=(mx-sx)*(1-Math.exp(-dt*4));sy+=(my-sy)*(1-Math.exp(-dt*4));
    const a=amostra(t),longe=T.MathUtils.smoothstep(Math.min(Math.abs(t),Math.abs(t-FIM),Math.abs(t-FIM+1.5)*.7+.5,9),1.6,.4);
    pos.set(a[0],a[1],a[2]);al.set(a[3],a[4],a[5]);
    // tela estreita: afasta e sobe o assunto, porque a ficha ocupa a metade de baixo
    const asp=W/H,rec=asp<1?T.MathUtils.lerp(1.55,1,T.MathUtils.clamp((asp-.45)/.55,0,1)):1;
    const no15=usaO?T.MathUtils.smoothstep(t,14.55,15)*(1-T.MathUtils.smoothstep(t,15+GIRO,15.7)):0; // o quanto a câmera está na órbita
    // na órbita, o anel cabe entre os filtros (137 px) e o nome do projeto (200 px), em qualquer altura de tela
    const zona=Math.max(200,H-337);d.copy(pos).sub(al).multiplyScalar(rec*(estreito?1+.22*longe:1+(T.MathUtils.clamp(H*.625/zona,.92,1.6)-1)*no15));
    const gira=sx*(.05+.12*longe)+(quieto?0:Math.sin(tempo*.35)*.05*longe);d.applyAxisAngle(up,-gira);d.y+=sy*.12*d.length()*.3;
    pos.copy(al).add(d);cam.position.copy(pos);cam.lookAt(al);cam.fov=a[6];
    const lat=estreito?0:a[7];let alt=estreito?T.MathUtils.lerp(T.MathUtils.lerp(-.125,.21,T.MathUtils.smoothstep(t,.1,1)),.16,T.MathUtils.smoothstep(t,FIM-1.8,FIM-1)):a[9];alt+=no15*(estreito?-.1:.465-(137+zona/2)/H);cam.setViewOffset(W,H,-lat*W,alt*H,W,H);cam.updateProjectionMatrix();cam.updateMatrixWorld();
    const po=orb?orb.quadro(dt,tempo,Math.atan2(d.x,d.z)+gira*.6,cam,W,H):0;
    explodir(a[8],tempo,{temporaE:t<.8?1.5:1});
    // sol acompanha o lado da câmera, então as faces vistas sempre têm luz e sombra
    const az=Math.atan2(d.x,d.z)-.75;uni.uLuz.value.set(Math.sin(az)*.8,.85,Math.cos(az)*.8).normalize();uni.uTempo.value=tempo;uni.uPapel.value.lerp(azul[Math.min(sec.length-1,Math.round(t))]?pAzul:pBranco,1-Math.exp(-dt*5));
    const raio=T.MathUtils.clamp(d.length()*.45,1.5,3.3);q.copy(al);solC.left=solC.bottom=-raio;solC.right=solC.top=raio;solC.position.copy(q).addScaledVector(uni.uLuz.value,7);solC.lookAt(q);solC.updateProjectionMatrix();solC.updateMatrixWorld();
    // cada peça tem o seu acontecimento
    const ab=.55+.45*Math.sin(tempo*.9)*pulso(3,.6)-.3*pulso(3,.35);anim.iris.forEach(o=>o.rotation.z=-1.05*T.MathUtils.clamp(1-ab,0,1));
    const gi=tempo*.7*1+t*3;anim.eng.forEach(([g,h])=>{g.rotation.x=gi;h.rotation.x=-gi*22/9+.17});
    const vz=pulso(5,.8);anim.cone.position.z=Math.sin(tempo*21)*.012*vz;anim.ondas.forEach((o,i)=>{const f=quieto?(i+1)/3.4:(tempo*.55+i/3)%1;o.visible=vz>.05;o.position.z=.1+f*.5;o.scale.setScalar((.85+f*.9)*Math.min(1,vz*2)*(f>.92?(1-f)/.08:1)+.001)});
    const cp=pulso(7,.9)*(quieto?.04:.055+.05*Math.sin(tempo*3.1)+.018*Math.sin(tempo*7.7));anim.mola.scale.y=(.42-cp)/.42;anim.haste.position.y=-cp;
    anim.cpu.position.z=.1+(quieto?0:.004*Math.sin(tempo*3));

    // sombra: refaz quando a luz, o enquadramento ou as placas mudam; parada, basta de vez em quando
    idade++;const mexeu=uni.uLuz.value.distanceTo(sl)>.004||al.distanceTo(sa)>.004||Math.abs(raio-sr)>.004||Math.abs(a[8]-se)>.004;
    if(uni.uTemSombra.value&&!AB.sombra&&(idade>=6||mexeu&&idade>=2)){idade=0;sl.copy(uni.uLuz.value);sa.copy(al);sr=raio;se=a[8];uni.uMatSombra.value.multiplyMatrices(solC.projectionMatrix,solC.matrixWorldInverse);uni.uTemSombra.value=0;uni.uSombra.value=null;rd.setRenderTarget(sombra);rd.clear();const go=orb?.grupo.visible;if(go)orb.grupo.visible=false;cena.overrideMaterial=prof;rd.render(cena,solC);cena.overrideMaterial=null;if(go)orb.grupo.visible=true;uni.uTemSombra.value=1;uni.uSombra.value=sombra.depthTexture}
    // a nitidez não depende da rolagem: só muda se a máquina não der conta, e devagar para não aparecer
    const quer=AB.esc??piso;esc+=(quer-esc)*(1-Math.exp(-dt*(quer<esc?4:1.5)));if(Math.abs(quer-esc)<.004)esc=quer;
    const ew=Math.max(1,Math.round(alvo.width*esc)),eh=Math.max(1,Math.round(alvo.height*esc)),f=fx.mat.uniforms;f.uEsc.value=ew/alvo.width;f.uTraco.value=Math.max(.8,traco*esc);
    alvo.viewport.set(0,0,ew,eh); // sem scissor: recortar a limpeza impede o caminho rápido da placa
    rd.setRenderTarget(alvo);rd.clear();if(!AB.cena)rd.render(cena,cam);
    // o contorno também usa só essa fração do canvas; o CSS amplia, sem realocar nada
    rd.setRenderTarget(null);rd.setViewport(0,0,ew/dpr,eh/dpr);if(!AB.pos)rd.render(fx.cena,fx.cam);
    const tf=ew===alvo.width&&eh===alvo.height?'':`scale(${(alvo.width/ew).toFixed(5)},${(alvo.height/eh).toFixed(5)})`;if(tf!==escala){escala=tf;cv.style.transform=tf}

    // linha de chamada: liga a ficha à peça
    const k=Math.round(t),an=ANC[k],per=Math.abs(t-k),fic=an&&pain[k-2];
    if(fic&&!estreito&&per<.2){q.copy(an).project(cam);const X=(q.x*.5+.5)*W,Y=(-q.y*.5+.5)*H,b=fic.getBoundingClientRect(),esq=b.left<W/2,x0=esq?b.right-2:b.left+2,y0=T.MathUtils.clamp(b.top+b.height*.3,90,H-60),xm=x0+(X-x0)*.45;
      const cam2=`M${x0.toFixed(0)} ${y0.toFixed(0)}H${xm.toFixed(0)}L${X.toFixed(1)} ${Y.toFixed(1)}`;if(cam2!==feito){feito=cam2;tr.setAttribute('d',cam2);bola.setAttribute('cx',X.toFixed(1));bola.setAttribute('cy',Y.toFixed(1))}linha.style.opacity=T.MathUtils.smoothstep(.2-per,0,.1)}else linha.style.opacity=0;
    if(k!==ativo){ativo=k;mapa.forEach((m,i)=>i===k-2?m.setAttribute('aria-current','true'):m.removeAttribute('aria-current'))}
  }
  // rede de segurança: só a escala interna muda, nada é realocado; se subir não der certo, a próxima tentativa demora o dobro
  let vis=!document.hidden,ult=0,jan=[],calma=0,lenta=0,espera=0,pausa=8000,subiu=false,hz=[];
  const vigia=ms=>{const g=ms-ult;ult=ms;if(g>200){jan.length=0;return}
    // ritmo do monitor: em 120 ou 144 Hz a meta aperta, se a placa der conta sem perder nitidez
    if(hz&&hz.push(g)>=40){hz.sort((x,y)=>x-y);const p=T.MathUtils.clamp(hz[12],6.6,16.7);hz=null;if(p<14&&porPx*W*H*dpr*dpr<p*.7)alvoMs=p}
    jan.push(g);if(jan.length<16)return;
    const m=jan.sort((x,y)=>x-y)[9];jan.length=0; // percentil 60: ignora engasgo isolado de outro programa
    if(m>alvoMs*1.25){calma=0;if(++lenta<3)return;lenta=0; // três janelas seguidas: é a cena, não um pico passageiro
      const grave=m>alvoMs*1.8;if(piso<=.6&&m>40){uni.uTemSombra.value=0;uni.uMicro.value=0}
      piso=Math.min(piso,Math.max(grave?Math.max(.5,.6*nativo):chao,piso-(grave?.12:.05)));if(subiu){subiu=false;pausa=Math.min(12e4,pausa*2)}espera=ms+pausa}
    else{lenta=0;if(++calma>3&&ms>espera&&piso<teto){calma=0;subiu=true;piso=Math.min(teto,piso+.04)}}};
  const roda=ms=>{if(vis){quadro(ms);if(!window.__semVigia)vigia(ms)}requestAnimationFrame(roda)};
  document.addEventListener('visibilitychange',()=>vis=!document.hidden);
  // o material dos cartões da órbita já é desenhado aqui: a placa só o prepara de fato no primeiro uso, e isso travaria a rolagem lá embaixo
  const ensaio=new T.Mesh(anim.cpu.geometry,material({MAPA:1}));cena.add(ensaio);
  {rd.setRenderTarget(alvo);const a=rd.compileAsync(cena,cam);rd.setRenderTarget(sombra);const ex=new T.Scene();ex.add(new T.Mesh(anim.cpu.geometry,prof));const b=rd.compileAsync(ex,solC);rd.setRenderTarget(null);const c=rd.compileAsync(fx.cena,fx.cam);
    await Promise.all([a,b,c]);}
  const fc=[];cena.traverse(o=>{if(o.isMesh){fc.push([o,o.visible]);o.frustumCulled=false;o.visible=true}});quadro(performance.now());fc.forEach(([o,v])=>{o.frustumCulled=true;o.visible=v});
  await respira();quadro(performance.now());cena.remove(ensaio);
  // calibra com a cena ainda invisível: espera a GPU terminar 4 quadros e guarda o menor, porque outro programa só pode atrasar a medida
  {const gl=rd.getContext(),px=new Uint8Array(4),a=[];esc=1;piso=1;for(let k=0;k<5;k++){await respira();const u=performance.now();quadro(u);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);if(k)a.push(performance.now()-u);if(a[0]>250)break}
    rd.resetState();a.sort((x,y)=>x-y);const c=a[0];porPx=c/(W*H*dpr*dpr);planeja();esc=piso;
    // sem placa de vídeo o navegador desenha pelo processador: melhor a imagem parada que uma página travada
    if(c*.36>60&&!window.__forca3d){lenis?.destroy();rd.dispose();return false}}
  document.documentElement.classList.add('viva');requestAnimationFrame(roda);
  window.__cena={get t(){return t},get orbita(){return orb},ir:i=>{(lenis?lenis.scrollTo(par[i],{immediate:true}):scrollTo(0,par[i]));t=i},info:rd.info,get esc(){return esc},get piso(){return piso},get nativo(){return nativo},get alvo(){return alvoMs},get custo(){return porPx*W*H*dpr*dpr},quadro};
  // a órbita chega depois, com a página já rodando; sem ela, a seção continua sendo a lista
  (window.requestIdleCallback??(f=>setTimeout(f,300)))(async()=>{try{ // com prazo: em máquina lenta a folga nunca chega
    const{criar}=await import('./orbita.js'),vai=(y,s)=>lenis?lenis.scrollTo(y,s?{duration:.9,force:true}:{immediate:true,force:true}):scrollTo(0,y);
    const nova=await criar({quieto,estreito,rolagem:{inicio:()=>par[15],fim:()=>saida[15],mede:()=>{lenis?.resize();paradas()},vai}});await nova.pronto;
    // manda imagens e programa para a placa agora, e não no meio da rolagem
    for(const x of nova.texturas){rd.initTexture(x);await respira()}
    // cada cartão é desenhado uma vez num canto de 1 pixel, um por quadro
    {const so=new T.Scene();so.add(nova.grupo);const cs=nova.grupo.children;for(const c of cs){cs.forEach(o=>o.visible=o===c);alvo.viewport.set(0,0,1,1);rd.setRenderTarget(alvo);rd.render(so,cam);rd.setRenderTarget(null);await new Promise(r=>requestAnimationFrame(r))}}
    nova.grupo.visible=false;cena.add(nova.grupo);orb=nova;
    const troca=v=>{const s=orb.sec,b=s.getBoundingClientRect(),dentro=b.top<H*.5&&b.bottom>H*.5,fim=b.bottom;usaO=v;s.classList.toggle('orb',v);orb.liga(v);comOrbita(v);lenis?.resize();paradas();
      // a altura da seção muda: quem já passou dela, ou está nela, não pode sair do lugar
      if(dentro)vai(scrollY+s.getBoundingClientRect().top);else if(fim<=H*.5)vai(scrollY+s.getBoundingClientRect().bottom-fim)};
    orb.modo.hidden=false;orb.modo.addEventListener('click',()=>troca(!usaO));if(!quieto)troca(true);
    document.documentElement.classList.add('com-orbita')}catch(e){console.warn('sem a órbita',e)}},{timeout:2500});
  return true}

// cor do menu conforme o fundo da seção que está sob ele
const topo=$('header');
{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)topo.dataset.fundo=e.target.dataset.fundo||'branco'}),{rootMargin:'-4% 0px -95% 0px'});$$('main>section').forEach(s=>io.observe(s))}
Promise.race([Promise.all([document.fonts.load('600 40px "Chakra Petch"'),document.fonts.load('700 40px "Chakra Petch"')]),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}).then(async()=>{try{if(!await iniciar())document.documentElement.classList.add('parada')}catch(e){console.error(e);document.documentElement.classList.add('parada')}});
