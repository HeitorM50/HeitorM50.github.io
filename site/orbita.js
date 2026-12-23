// Órbita de projetos: cada projeto é um cartão que gira em volta da cabeça do androide.
// A rolagem dá uma volta só. Arrastar, clicar e usar as setas movem a própria rolagem, então depois do último projeto a página sempre segue.
import * as T from './three.module.min.js';
import {LUZ} from './malha.js';
import {material} from './tinta.js';

const VOLTA=Math.PI*2,CORES={h:'#e3170a',p:'#1400d6',e:'#ff7a14',s:'#109a3a',v:'#0b0b14'};
// cartão: largura, altura da capa (2:1), altura da faixa do nome e corte dos cantos, em unidades da cena
const CL=1.55,CC=CL/2,CN=.25,CA=CC+CN,CO=.1;
export const CENTRO=new T.Vector3(0,-.78,0);
const lim=(v,a,b)=>Math.min(b,Math.max(a,v)),suave=u=>{u=lim(u,0,1);return u*u*(3-2*u)},envolve=a=>{a%=VOLTA;return a>Math.PI?a-VOLTA:a<-Math.PI?a+VOLTA:a};

// retângulo com dois cantos cortados, no formato de vértice que o material espera
function face(){const x=CL/2,y=CA/2,v=[[-x,y],[x-CO,y],[x,y-CO],[x,-y],[CO-x,-y],[-x,CO-y]],g=new T.BufferGeometry(),a=(k,s,f)=>g.setAttribute(k,new T.BufferAttribute(Float32Array.from({length:v.length*s},(_,i)=>f(i%s,v[Math.floor(i/s)])),s));
  a('position',3,(c,p)=>c<2?p[c]/4:0);a('normal',3,c=>c===2?1:0);a('uv',2,(c,p)=>c?p[1]/CA+.5:p[0]/CL+.5);a('cor',3,()=>1);a('dado',2,c=>c?LUZ:200);a('prende',2,()=>0);g.setIndex([0,5,4,0,4,3,0,3,2,0,2,1]);return g}
// o cartão é desenhado numa imagem: capa em cima, nome embaixo, com a cor do tipo do projeto
function desenha(tex,nome,cor,im){const c=tex.image,x=c.getContext('2d'),L=c.width,A=c.height,h=L/2,k=L/768;x.fillStyle='#fff';x.fillRect(0,0,L,A);
  if(im)x.drawImage(im,0,0,L,h);else{x.fillStyle='#dfe5f2';x.fillRect(0,0,L,h)}
  x.fillStyle='#0b0b14';x.fillRect(0,h,L,5*k);x.fillStyle=cor;x.fillRect(L-22*k,h+5*k,22*k,A);
  let t=76;const f=()=>x.font=`600 ${t*k}px "Inter Tight","Helvetica Neue",Arial,sans-serif`;f();x.letterSpacing=-2*k+'px';while(x.measureText(nome).width>L-104*k&&t>40){t--;f()}
  x.fillStyle='#0b0b14';x.textBaseline='middle';x.fillText(nome,54*k,h+(A-h)/2+4*k);tex.needsUpdate=true}

// mapa: {inicio(), fim(), vai(y, suave)} são as medidas e o comando da rolagem, que ficam em cena.js
export async function criar({quieto,estreito,rolagem}){
  await document.fonts.load('600 40px "Inter Tight"').catch(()=>{});
  const sec=document.getElementById('gaveta'),q$=s=>sec.querySelector(s),palco=q$('.dentro-g'),nome=q$('#nome'),dados=q$('#dados'),conta=q$('#conta'),barra=q$('#anda i'),seta=[q$('#antes'),q$('#depois')],modo=q$('#modo');
  const grupo=new T.Group(),geo=face(),TX=estreito?512:768,v=new T.Vector3(),v2=new T.Vector3();grupo.position.copy(CENTRO);
  const g=[...sec.querySelectorAll('#lista li')].map((li,i,t)=>{const cv=document.createElement('canvas');cv.width=TX;cv.height=Math.round(TX*CA/CL);const tex=new T.CanvasTexture(cv);tex.colorSpace=T.NoColorSpace;tex.anisotropy=4;tex.minFilter=T.LinearMipmapLinearFilter;
    const n=li.querySelector('h3').textContent.split(',')[0],cor=CORES[li.dataset.c],im=new Image();desenha(tex,n,cor);im.src=li.querySelector('img').src;const pronto=im.decode().then(()=>desenha(tex,n,cor,im),()=>{});
    const m=material({MAPA:1},{uId:{value:(60+i*7)/255}});m.uniforms.uMapa.value=tex;const o=new T.Mesh(geo,m);o.frustumCulled=false;o.visible=false;grupo.add(o);const a=i/t.length*VOLTA;
    return{li,n,o,tex,pronto,a,alvo:a,v:1,tem:1,p:0,sx:0,sy:0,sw:0,sh:0,z:9,cima:0}});
  const de=document.documentElement.lang==='en'?'of':'de';let vistos=g,frente=-1,giro=0,raio=4.4,sobre=null,parado=0,yAnt=0,ultimo=0,ativo=false;
  const reparte=()=>{vistos=g.filter(q=>!q.li.hidden);const n=vistos.length;g.forEach(q=>q.tem=q.li.hidden?0:1);vistos.forEach((q,i)=>{q.p=i;const a=i/n*VOLTA;q.alvo=q.a+envolve(a-q.a)});sec.style.setProperty('--n',n);frente=-1};
  sec.querySelector('.filtros').addEventListener('click',e=>{if(!e.target.closest('button'))return;reparte();if(ativo){giro=envolve(giro);rolagem.mede();rolagem.vai(rolagem.inicio())}});
  // posição da rolagem em que cada projeto fica na frente
  const onde=k=>{const a=rolagem.inicio(),n=vistos.length;return a+(rolagem.fim()-a)*(n>1?lim(k,0,n-1)/(n-1):0)},vaiAte=k=>rolagem.vai(onde(k),true);
  seta[0].addEventListener('click',()=>vaiAte(frente-1));seta[1].addEventListener('click',()=>vaiAte(frente+1));
  sec.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!ativo||!d||e.target.closest('.filtros'))return;e.preventDefault();vaiAte(frente+d)});
  function mostra(k){frente=k;const q=vistos[k],f=document.createDocumentFragment(),s=document.createElement('span'),l=document.createElement('span');s.className='oculto';s.textContent=q.n;l.ariaHidden='true';
    // as letras sobem uma a uma; cada palavra fica inteira na mesma linha
    const ps=q.n.split(' ');let i=0,corta=0,c=q.n.length;
    // nome comprido vai em duas linhas, na divisão mais equilibrada
    if(c>14&&ps.length>1)for(let j=1;j<ps.length;j++){const m=Math.max(ps.slice(0,j).join(' ').length,ps.slice(j).join(' ').length);if(m<c){c=m;corta=j}}
    ps.forEach((p,j)=>{if(j)l.append(j===corta?document.createElement('br'):' ');const w=document.createElement('span');for(const x of p){const b=document.createElement('i');b.textContent=x;b.style.animationDelay=i++*14+'ms';w.append(b)}l.append(w)});
    f.append(s,l);nome.style.setProperty('--c',Math.max(9,c));nome.classList.toggle('duas',corta>0);nome.replaceChildren(f);dados.replaceChildren(q.li.querySelector('p').cloneNode(true),q.li.querySelector('.links').cloneNode(true));conta.textContent=`${k+1} ${de} ${vistos.length}`;seta[0].disabled=k===0;seta[1].disabled=k===vistos.length-1}
  // mouse e toque: que cartão está sob o ponteiro, e arrasto para os lados
  const acha=(x,y)=>{let r=null;for(const q of g)if(q.tem&&q.o.visible&&Math.abs(x-q.sx)<q.sw&&Math.abs(y-q.sy)<q.sh&&(!r||q.z<r.z))r=q;return r};
  let pega=null,andou=0,vel=0,tp=0;const fora=e=>e.target.closest('a,button');
  palco.addEventListener('pointerdown',e=>{if(!ativo||e.button||fora(e))return;pega=e.clientX;andou=vel=0;tp=e.timeStamp});
  addEventListener('pointermove',e=>{if(!ativo)return;if(pega===null){if(e.pointerType==='mouse'){sobre=palco.contains(e.target)&&!fora(e)?acha(e.clientX,e.clientY):null;palco.style.cursor=sobre?'pointer':''}return}
    const d=e.clientX-pega;pega=e.clientX;andou+=Math.abs(d);if(andou<6)return;palco.classList.add('pega');sobre=null;const passo=(onde(1)-onde(0))/(estreito?120:210),dt=Math.max(1,e.timeStamp-tp);tp=e.timeStamp;vel=.7*vel+.3*(-d*passo/dt);rolagem.vai(lim(scrollY-d*passo,onde(0),onde(1e3)))},{passive:true});
  const solta=e=>{if(pega===null)return;pega=null;palco.classList.remove('pega');if(e.type==='pointercancel')return;
    if(andou>=6){const y=lim(scrollY+(e.timeStamp-tp<80?vel*260:0),onde(0),onde(1e3)),p=onde(1)-onde(0)||1;rolagem.vai(onde(Math.round((y-onde(0))/p)),true);return}
    const q=acha(e.clientX,e.clientY);if(!q)return;if(q.p===frente)dados.querySelector('a,button')?.click();else vaiAte(q.p)};
  addEventListener('pointerup',solta);addEventListener('pointercancel',solta);
  reparte();
  return{grupo,sec,modo,texturas:g.map(q=>q.tex),pronto:Promise.all(g.map(q=>q.pronto)),vaiAte,get frente(){return frente},get cartao(){const q=vistos[frente];return q&&{x:q.sx,y:q.sy,topo:q.sy-q.sh,base:q.sy+q.sh,larg:q.sw*2}},get total(){return vistos.length},
    liga(x){ativo=x;grupo.visible=x;frente=-1;if(!x)sobre=null},
    // az: lado da câmera; devolve o quanto a órbita está presente, de 0 a 1
    quadro(dt,tempo,az,cam,W,H){if(!ativo)return 0;const b=sec.getBoundingClientRect(),entra=suave(1-(b.top-H*.06)/(H*.72)),sai=suave((H*.98-b.bottom)/(H*.3)),p=entra*(1-sai);grupo.visible=p>.002;if(!grupo.visible)return 0;
      const n=vistos.length,k=lim(-b.top/Math.max(1,b.height-H),0,1)*(n-1),perto=Math.round(k);
      // rolando, o anel acompanha; parou, o projeto mais próximo se encaixa na frente
      const anda=Math.abs(scrollY-yAnt)>.4;yAnt=scrollY;parado=anda?0:parado+dt;const f=k-Math.floor(k),enc=Math.floor(k)+suave((f-.2)/.6),kk=parado>.12?perto:enc,kr=quieto?1:1-Math.exp(-dt*9),ks=quieto?1:1-Math.exp(-dt*6);
      if(perto!==frente)mostra(perto);if(k!==ultimo){ultimo=k;barra.style.transform=`scaleX(${n>1?(k/(n-1)).toFixed(4):1})`}
      const passo=VOLTA/n;giro+=envolve(kk*passo-giro)*kr;const Rq=lim(n*.3,estreito?2.7:3.2,estreito?3.3:4.4);raio+=(Rq-raio)*ks;const R=raio*(1+(1-entra)*1.1+sai*.9);grupo.rotation.y=az;
      const extra=quieto?0:(1-entra)*1.5-sai*1.1,abre=estreito?.1:.16;
      for(const q of g){q.a+=(q.alvo-q.a)*ks;q.v+=(q.tem-q.v)*ks;q.o.visible=q.v>.02;if(!q.o.visible)continue;
        let a=envolve(q.a-giro+extra);const m=Math.abs(a),fr=Math.max(0,1-m/(passo*.9))*p;a+=Math.sign(a)*Math.min(1,m/passo)*abre*(1-m/Math.PI);
        q.cima+=((q===sobre?1:0)-q.cima)*kr;const z=Math.cos(a),bal=quieto?0:Math.sin(tempo*.9+q.a*5)*.035*(1-fr),e=q.v*(.25+.75*p)*(.9+fr*.24+q.cima*.06);
        q.o.position.set(Math.sin(a)*R,bal+fr*.1+q.cima*.09-(1-q.v)*1.4,z*R);q.o.rotation.y=-Math.sin(a)*.42;q.o.scale.setScalar(Math.max(.001,e))}
      grupo.updateMatrixWorld();
      for(const q of g){if(!q.o.visible)continue;v.setFromMatrixPosition(q.o.matrixWorld);q.z=v2.copy(v).sub(cam.position).length();const s=H/(2*q.z*Math.tan(cam.fov*Math.PI/360))*q.o.scale.x;v.project(cam);q.sx=(v.x*.5+.5)*W;q.sy=(.5-v.y*.5)*H;q.sw=CL/2*s;q.sh=CA/2*s}
      return p}}}
