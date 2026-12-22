// O androide: placas esculpidas, miolo eletrônico, cabos e as seis peças que viram projetos.
import * as T from './three.module.min.js';
import {Malha,M,caixa,giro,cil,engrenagem,placas,sorte,novoId,FOSCO,CABO,CROMO,LUZ,SINAL,VIDRO} from './malha.js';
import {material,uni} from './tinta.js';
// inscrições das placas no idioma da página
const L=(pt,en)=>document.documentElement.lang==='en'?en:pt;

export const COR={branco:'#eef1f6',preto:'#14141f',vermelho:'#ff2a1c',azul:'#1f5cff',verde:'#18b53c',amarelo:'#ffc21a',laranja:'#ff7a14',cinza:'#a9afbd',grafite:'#2b2c3a',cobre:'#d9793a',rosa:'#ff5f8a',osso:'#fbfaf4'};
const C=COR,FIOS=[C.vermelho,C.amarelo,C.verde,C.azul];

// ---------- desenhos impressos nas placas ----------
const tela=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const textura=(c,aniso=8)=>{const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.anisotropy=aniso;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;return t};
const F=(p,s)=>`${p} ${s}px "Chakra Petch","Arial Narrow",sans-serif`;
function parafuso(x,X,Y,r){x.fillStyle='#8d94a6';x.strokeStyle='#0b0b14';x.lineWidth=r*.22;x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(X-r*.6,Y-r*.25);x.lineTo(X+r*.6,Y+r*.25);x.lineWidth=r*.34;x.stroke()}
function raio(x,X,Y,s){x.fillStyle='#ffc21a';x.strokeStyle='#0b0b14';x.lineWidth=s*.07;x.lineJoin='round';x.beginPath();x.moveTo(X,Y-s*.55);x.lineTo(X+s*.6,Y+s*.5);x.lineTo(X-s*.6,Y+s*.5);x.closePath();x.fill();x.stroke();x.fillStyle='#0b0b14';x.beginPath();x.moveTo(X+s*.06,Y-s*.25);x.lineTo(X-s*.18,Y+s*.14);x.lineTo(X-.0*s,Y+s*.12);x.lineTo(X-s*.06,Y+s*.4);x.lineTo(X+s*.2,Y+s*.02);x.lineTo(X+s*.02,Y+s*.04);x.closePath();x.fill()}
function decalLado(){
  const W=1536,H=1600,[c,x]=tela(W*2,H);
  for(let l=0;l<2;l++){
    x.save();x.translate(l*W,0);
    // (z,y) da cabeça → pixel; do lado direito o desenho é espelhado para o texto continuar legível
    const X=z=>l?W-(z+1.3)/2.6*W:(z+1.3)/2.6*W,Y=y=>H-(y+1.2)/2.7*H,u=W/2.6;
    const txt=(s,z,y,tam,rot=0,cor='#0d0d18',peso=600,al='left')=>{x.save();x.translate(X(z),Y(y));x.rotate(l?-rot:rot);x.font=F(peso,tam);x.fillStyle=cor;x.textAlign=al;x.fillText(s,0,0);x.restore()};
    const risco=(pts,cor,w)=>{x.strokeStyle=cor;x.lineWidth=w;x.lineJoin='round';x.beginPath();pts.forEach(([z,y],i)=>x[i?'lineTo':'moveTo'](X(z),Y(y)));x.stroke()};
    const area=(pts,cor)=>{x.fillStyle=cor;x.beginPath();pts.forEach(([z,y],i)=>x[i?'lineTo':'moveTo'](X(z),Y(y)));x.closePath();x.fill()};
    // têmpora
    txt(L('NÃO ABRIR','DO NOT OPEN'),l?.12:-.46,.74,50,0);txt(L('CONTÉM 24 PROJETOS','24 PROJECTS INSIDE'),l?.12:-.46,.69,22,0,'#0d0d18',500);
    raio(x,X(.04),Y(.5),58);
    risco([[-.46,.62],[-.1,.62],[-.04,.56],[-.04,.36]],'#0b0b14',4);
    [[-.44,.83],[.1,.84],[.25,.4],[-.44,.0],[.22,.13]].forEach(([z,y])=>parafuso(x,X(z),Y(y),13));
    // nuca
    area([[-1.3,.2],[-.75,.2],[-.68,.12],[-.68,-.2],[-1.3,-.2]],'#ff7a14');
    txt('HR-2026',l?-.66:-.98,.44,54,-.12);txt(L('BRASÍLIA / DF','BRASÍLIA / BR'),l?-.66:-.98,.36,26,-.12,'#0d0d18',500);
    parafuso(x,X(-.62),Y(.66),13);parafuso(x,X(-.62),Y(.1),13);
    // queixo
    area([[.3,-.62],[.72,-.7],[.72,-1.2],[.2,-1.2]],'#1f5cff');
    txt(L('UNIDADE HR','UNIT HR'),l?.5:.14,-.27,34,.1);txt(L('FALA PORTUGUÊS','SPEAKS ENGLISH'),l?.5:.14,-.33,20,.1,'#0d0d18',500);
    // testa e topo
    risco([[.3,.62],[.44,.62],[.5,.7]],'#0b0b14',4);txt(L('ENG. DE SOFTWARE','SOFTWARE ENG.'),l?.62:.24,.66,24,0,'#0d0d18',600);
    txt(L('SÉRIE 01','SERIES 01'),l?-.2:-.5,1.0,40,0,'#eef1f6');
    x.restore();
  }
  return textura(c);
}
function decalFrente(){
  const W=2048,H=854,[c,x]=tela(W,H),X=v=>(v+1.8)/3.6*W,Y=v=>H-(v+2.9)/1.5*H;
  const txt=(s,a,b,t,r=0,cor='#0d0d18',p=600)=>{x.save();x.translate(X(a),Y(b));x.rotate(r);x.font=F(p,t);x.fillStyle=cor;x.fillText(s,0,0);x.restore()};
  txt(L('TELEMETRIA CAN','CAN TELEMETRY'),-1.0,-2.42,38,-.1);txt(L('UNBAJA SAE Nº 54','UNBAJA SAE NO. 54'),-1.0,-2.49,24,-.1,'#0d0d18',500);
  txt(L('ALTA TENSÃO','HIGH VOLTAGE'),.55,-2.42,38,.1);raio(x,X(.98),Y(-2.33),50);
  txt('UnB',-.12,-2.42,64,0,'#eef1f6');
  x.fillStyle='#ff7a14';x.beginPath();x.moveTo(X(-1.8),Y(-2.55));x.lineTo(X(-.3),Y(-2.55));x.lineTo(X(-.3),Y(-2.9));x.lineTo(X(-1.8),Y(-2.9));x.fill();
  [[-.62,-2.2],[.62,-2.2],[-.9,-2.32],[-.26,-2.5],[.26,-2.5]].forEach(([a,b])=>parafuso(x,X(a),Y(b),12));
  return textura(c);
}
function placaCircuito(w,h,semente,base,trilha,nome){
  const [c,x]=tela(w,h),r=sorte(semente);x.fillStyle=base;x.fillRect(0,0,w,h);x.lineCap='round';x.lineJoin='round';
  for(let k=0;k<150;k++){let X=Math.round(r()*w/16)*16,Y=Math.round(r()*h/16)*16,a=Math.floor(r()*8);x.strokeStyle=trilha;x.lineWidth=r()<.2?7:3.5;x.beginPath();x.moveTo(X,Y);const x0=X,y0=Y;
    for(let j=0;j<4;j++){const L=(2+Math.floor(r()*7))*16;X+=Math.round(Math.cos(a*Math.PI/4))*L;Y+=Math.round(Math.sin(a*Math.PI/4))*L;x.lineTo(X,Y);a+=r()<.5?1:-1}x.stroke();
    for(const[p,q]of[[x0,y0],[X,Y]]){x.fillStyle='#ffd45a';x.beginPath();x.arc(p,q,7,0,7);x.fill();x.fillStyle='#0b2a12';x.beginPath();x.arc(p,q,3,0,7);x.fill()}}
  for(let k=0;k<26;k++){const X=r()*w,Y=r()*h,n=3+Math.floor(r()*8);x.fillStyle='#ffd45a';for(let j=0;j<n;j++)x.fillRect(X+j*13,Y,8,18);if(r()<.6){x.strokeStyle='#f4fff2';x.lineWidth=2.5;x.strokeRect(X-6,Y-6,n*13+7,30);x.fillStyle='#f4fff2';x.font=F(600,17);x.fillText('RCUL'[k%4]+(10+k),X-4,Y-11)}}
  x.fillStyle='#f4fff2';x.font=F(700,38);x.fillText(nome,34,58);x.strokeStyle='#ffd45a';x.lineWidth=10;x.strokeRect(8,8,w-16,h-16);
  return textura(c);
}
function rotulo(linhas,fundo='#1b1b27',cor='#dfe5f2',w=512,h=512){const[c,x]=tela(w,h);x.fillStyle=fundo;x.fillRect(0,0,w,h);x.fillStyle=cor;let y=70;for(const[s,t,p=600]of linhas){x.font=F(p,t);y+=t*.8;x.fillText(s,44,y);y+=t*.45}x.beginPath();x.arc(w-60,60,14,0,7);x.fill();return textura(c)}

export function montar(){
  const raiz=new T.Group(),anim={},pl={};
  const mat=material(),ger=new Malha(),r=sorte(7);
  const solta=(g,grupo=raiz,m=mat)=>{const o=new T.Mesh(g,m);o.frustumCulled=false;grupo.add(o);return o};

  // ---------- placas ----------
  const geos=placas(),lado=decalLado(),frente=decalFrente();
  const def={testa:[C.branco],topo:[C.preto],nuca:[C.branco],temporaE:[C.branco],temporaD:[C.branco],rosto:[C.preto],queixo:[C.branco],base:[C.preto],orelhaE:[C.vermelho],orelhaD:[C.vermelho],chassi:[C.grafite],mandibula:['#ffffff',2],maxila:['#ffffff',2],ombroE:[C.branco,0,1],ombroD:[C.branco,0,1],peito:[C.preto,0,1],costas:[C.preto,0,1],juntaE:[C.preto,0,1],juntaD:[C.preto,0,1]};
  for(const[k,[cor,tipo=0,proj=0]]of Object.entries(def)){
    const m=material({PLACA:1});m.uniforms.uCor.value=new T.Color().setStyle(cor,T.LinearSRGBColorSpace);m.uniforms.uTipo.value=tipo;m.uniforms.uProj.value=proj;m.uniforms.uMapa.value=proj?frente:lado;m.uniforms.uId.value=novoId()/255;
    pl[k]=solta(geos[k],raiz,m);
  }
  // dentes
  const dente=(y,sy,n,R,zc,ab)=>{for(let k=0;k<n;k++){const a=(k-(n-1)/2)/(n-1)*ab,w=.062-Math.abs(a)*.008;ger.add(caixa(w,.1,.055,.018),M(Math.sin(a)*R*.86,y-Math.cos(a)*.012*sy,zc+Math.cos(a)*R,0,a,0),C.osso)}};
  dente(-.315,1,12,.44,.2,2.3);dente(-.52,-1,12,.42,.17,2.3);

  // ---------- processador (Hindsight) ----------
  const cpu=new T.Group();cpu.position.set(-.2,.58,-.05);cpu.rotation.set(0,-Math.PI/2,0);raiz.add(cpu); // +z local aponta para -x
  const b=new Malha();
  const pcb=(w,h,x,y,z,tex)=>{const m=material({MAPA:1});m.uniforms.uMapa.value=tex;const g=new Malha().add(caixa(w,h,.024,.004),M(),'#ffffff');const o=solta(g.geo(),cpu,m);o.position.set(x,y,z);return o};
  pcb(1.02,.84,0,0,0,placaCircuito(1224,1008,3,'#12913a','#0b6a28',L('NÚCLEO HR-01','CORE HR-01')));
  pcb(.94,.76,.05,-.02,-.2,placaCircuito(1128,912,9,'#0e7a30','#075a20',L('MEMÓRIA','MEMORY')));
  pcb(.8,.62,.08,-.02,-.38,placaCircuito(960,744,14,'#1b1d2b','#3b4160',L('ENTRADA','INPUT')));
  for(const[x,y]of[[-.42,.34],[.42,.34],[-.42,-.34],[.42,-.34]])b.add(cil(.018,.36,.004,10),M(x,y,-.19,Math.PI/2),'#ffffff',CROMO);
  b.add(caixa(.44,.44,.03,.01),M(.02,.03,.03),'#0c5c22');b.add(caixa(.4,.4,.05,.018),M(.02,.03,.065),'#ffffff',CROMO);
  for(let k=0;k<11;k++)for(const s of[-1,1]){b.add(caixa(.018,.05,.014,.003),M(-.18+k*.04,.03+s*.24,.022),'#ffd45a');b.add(caixa(.05,.018,.014,.003),M(.02+s*.24,-.17+k*.04,.022),'#ffd45a')}
  for(let k=0;k<6;k++)b.add(caixa(.09,.085,.075,.014),M(-.4,-.24+k*.1,.05),k%2?C.cobre:'#e98a45');
  for(let k=0;k<5;k++){b.add(cil(.034,.11,.008,16),M(.36,-.2+k*.085,.065,Math.PI/2),C.azul);b.add(cil(.03,.004,.001,16),M(.36,-.2+k*.085,.122,Math.PI/2),'#dfe5f2')}
  for(let k=0;k<4;k++)b.add(caixa(.4,.03,.12,.006),M(.0,.29+k*.034,.07),k%2?C.preto:C.grafite);
  for(let k=0;k<3;k++){b.add(caixa(.17,.075,.09,.012),M(-.24+k*.2,-.37,.05),C.osso);for(let j=0;j<4;j++)b.add(caixa(.02,.03,.02,.003),M(-.3+k*.2+j*.04,-.335,.1),C.preto)}
  for(let k=0;k<34;k++)b.add(caixa(.02+r()*.045,.018+r()*.03,.018+r()*.016,.004),M(-.32+r()*.64,(r()<.5?-1:1)*(.24+r()*.05),.022),[C.preto,'#d8c08a',C.cinza,C.cobre][k%4]);
  for(let k=0;k<9;k++)b.add(caixa(.13,.1,.03,.006),M(-.3+(k%4)*.2,-.24+Math.floor(k/4)*.2,-.175),C.preto);
  solta(b.geo(),cpu);
  {const m=material({MAPA:1});m.uniforms.uMapa.value=rotulo([['HINDSIGHT',74,700],[L('1º LUGAR','1ST PLACE'),46],['IBM TECHXCHANGE 2026',34,500],[L('CONTEXTO −25,9%','CONTEXT −25.9%'),40],[L('CUSTO DE API −19,7%','API COST −19.7%'),34,500]]);
   anim.cpu=solta(new Malha().add(caixa(.31,.31,.024,.006),M(),'#ffffff').geo(),cpu,m);anim.cpu.position.set(.02,.03,.1)}
  // tubos de calor
  for(let k=0;k<3;k++)ger.cabo([[-.25,.845,.16-k*.1],[-.36,.9,.14-k*.1],[-.36,1.03+k*.05,.02-k*.12],[-.14,1.1+k*.03,-.3-k*.1],[.08,.95,-.62-k*.05],[.12,.6,-.7]],.045,C.azul,{seg:50,lados:14});
  for(let k=0;k<9;k++)ger.add(caixa(.34,.36,.012,.003),M(.1,.52,-.62-k*.028),k%2?C.cinza:'#cfd6e4');

  // ---------- olhos (Logos) ----------
  const olho=(sx)=>{const g=new T.Group();g.position.set(sx*.27,.17,.68);raiz.add(g);const m=new Malha(),R=Math.PI/2;
    m.add(cil(.15,.2,.016,32),M(0,0,-.13,R),C.grafite);m.add(giro([[.1,.02],[.125,.02],[.14,.0],[.14,-.06],[.1,-.06],[.1,.02]],36),M(0,0,0,R),'#ffffff',CROMO);
    m.add(giro([[.115,.032],[.13,.032],[.13,.01],[.115,.01],[.115,.032]],36),M(0,0,0,R),C.vermelho);
    m.add(cil(.09,.12,.01,24),M(0,0,-.28,R),'#ffffff',CROMO);m.add(caixa(.2,.13,.1,.016),M(0,0,-.38),C.preto);m.add(caixa(.15,.05,.05,.01),M(0,.085,-.36),C.amarelo);
    for(let k=0;k<8;k++){const a=k/8*Math.PI*2;m.add(cil(.011,.016,.003,8),M(Math.cos(a)*.128,Math.sin(a)*.128,-.02,R),'#ffffff',CROMO)}
    for(let k=0;k<5;k++)m.add(giro([[.152,-.008],[.162,-.004],[.162,.004],[.152,.008]],32),M(0,0,-.06-k*.032,R),C.cinza);
    solta(m.geo(),g);
    const l=new Malha().add(new T.SphereGeometry(.1,28,14,0,7,0,1.2),M(0,0,-.075,R),'#ff3322',VIDRO);solta(l.geo(),g);
    const lam=[];for(let k=0;k<7;k++){const s=new T.Shape();s.moveTo(0,0);s.lineTo(.115,-.02);s.absarc(0,0,.115,-.17,.95,false);s.closePath();const q=new T.ExtrudeGeometry(s,{depth:.004,bevelEnabled:false});q.translate(-.105,0,0);const o=new Malha().add(q,M(.105,0,0),C.grafite);const e=solta(o.geo(),g);const p=new T.Group();p.rotation.z=k/7*Math.PI*2;p.add(e);p.position.z=.012+k*.0012;g.add(p);lam.push(e)}
    return lam};
  anim.iris=[...olho(-1),...olho(1)];
  ger.add(caixa(.62,.05,.06,.012),M(0,.31,.55),C.cinza,CROMO);ger.add(caixa(.16,.12,.14,.02),M(0,.2,.5),C.azul);

  // ---------- motor da mandíbula (HumanoBill) ----------
  const mt=new Malha(),R=Math.PI/2;
  for(const s of[-1,1]){mt.add(cil(.115,.3,.014,28),M(s*.3,-.27,.12,0,0,R),C.preto);for(let k=0;k<6;k++)mt.add(giro([[.115,-.008],[.124,-.004],[.124,.004],[.115,.008]],28),M(s*(.2+k*.03),-.27,.12,0,0,R),C.cinza);
    mt.add(cil(.03,.2,.005,14),M(s*.5,-.27,.12,0,0,R),'#ffffff',CROMO);mt.add(caixa(.05,.3,.2,.014),M(s*.475,-.2,.0,.3),C.azul);mt.add(cil(.05,.05,.01,18),M(s*.6,-.27,-.12,0,0,R),'#ffffff',CROMO);
    mt.add(cil(.034,.26,.006,16),M(s*.4,-.42,.36,.5),'#ffffff',CROMO);mt.add(cil(.018,.36,.004,12),M(s*.4,-.24,.46,.5),'#ffffff',CROMO);mt.add(cil(.045,.05,.01,16),M(s*.4,-.52,.305,.5),C.laranja)}
  solta(mt.geo());
  anim.eng=[];for(const s of[-1,1]){const g1=solta(new Malha().add(engrenagem(.19,22,.05),M(0,0,0,0,R),C.laranja).geo());g1.position.set(s*.55,-.27,-.12);const g2=solta(new Malha().add(engrenagem(.075,9,.055,0),M(0,0,0,0,R),'#ffffff',CROMO).geo());g2.position.set(s*.55,-.27,.12);anim.eng.push([g1,g2])}

  // ---------- voz (Lina) ----------
  const vz=new T.Group();vz.position.set(0,-1.12,.16);vz.rotation.x=.12;raiz.add(vz);const vm=new Malha();
  vm.add(caixa(.46,.46,.16,.03),M(0,0,0),C.verde);vm.add(giro([[.175,.09],[.2,.11],[.215,.09],[.215,.06],[.175,.06],[.175,.09]],40),M(0,0,0,R),'#ffffff',CROMO);
  for(const x of[-1,1])for(const y of[-1,1])vm.add(cil(.022,.03,.006,12),M(x*.19,y*.19,.085,R),'#ffffff',CROMO);
  vm.add(cil(.13,.12,.02,28),M(0,0,-.14,R),C.preto);vm.add(caixa(.3,.07,.06,.012),M(0,-.27,.03),C.osso);for(let k=0;k<6;k++)vm.add(caixa(.02,.04,.03,.003),M(-.11+k*.044,-.27,.065),C.preto);
  solta(vm.geo(),vz);
  anim.cone=solta(new Malha().add(giro([[.05,.045],[.1,.04],[.15,.075],[.165,.09],[.178,.085]],40),M(0,0,.05,R),C.preto).add(new T.SphereGeometry(.055,24,10,0,7,0,1.5),M(0,0,.09,R),C.vermelho).geo(),vz);
  anim.ondas=[0,1,2].map(k=>{const o=solta(new Malha().add(giro([[.2,-.006],[.212,0],[.2,.006],[.19,0],[.2,-.006]],48),M(0,0,0,R),C.vermelho,LUZ).geo(),vz);return o});

  // ---------- pescoço e barramento (CoOps) ----------
  for(let k=0;k<11;k++){const y=-.36-k*.155,z=-.22-Math.sin(k/10*Math.PI)*.05;ger.add(cil(.15,.085,.02,26),M(0,y,z),'#ffffff',CROMO);ger.add(cil(.115,.07,.01,20),M(0,y-.078,z),C.preto);ger.add(caixa(.07,.06,.2,.014),M(0,y-.02,z-.19,-.35),C.cinza);for(const s of[-1,1])ger.add(caixa(.1,.045,.07,.012),M(s*.18,y,z-.03,0,0,s*.3),C.azul)}
  const bus=[C.vermelho,C.laranja,C.amarelo,C.verde,C.azul,C.osso,C.preto,C.vermelho,C.amarelo,C.verde];
  bus.forEach((cor,k)=>{const x=(k-4.5)*.046;ger.cabo([[x*.6,.1,-.6],[x,-.3,-.62],[x,-.7,-.6],[x,-1.2,-.63],[x,-1.7,-.6],[x*1.1,-2.15,-.5],[x*1.4,-2.7,-.45]],.02,cor,{seg:60,lados:8,tipo:SINAL})});
  for(const y of[-.42,-.98,-1.54]){ger.add(caixa(.54,.1,.09,.018),M(0,y,-.62),C.osso);for(const s of[-1,1])ger.add(cil(.02,.02,.004,12),M(s*.225,y,-.67,R),'#ffffff',CROMO)}
  ger.add(caixa(.62,.24,.07,.016),M(0,-1.26,-.6),C.preto);for(let k=0;k<6;k++)ger.add(caixa(.05,.05,.03,.008),M(-.2+k*.08,-1.26,-.645),FIOS[k%4],LUZ);

  // músculos vermelhos
  for(const s of[-1,1]){
    for(let k=0;k<8;k++){const a=k/8*Math.PI*2,q=.055;ger.cabo([[s*.36+Math.cos(a)*.02,-.22,-.3+Math.sin(a)*.02],[s*.33+Math.cos(a)*q,-.8,-.26+Math.sin(a)*q*1.4],[s*.4+Math.cos(a)*q*1.3,-1.5,-.24+Math.sin(a)*q*1.6],[s*.72+Math.cos(a)*.04,-2.2,-.16+Math.sin(a)*.05]],.034,k%3?C.vermelho:'#d8160c',{seg:30,lados:8})}
    for(let k=0;k<5;k++){const a=k/5*Math.PI*2,q=.04;ger.cabo([[s*.4+Math.cos(a)*.015,-.3,-.08+Math.sin(a)*.02],[s*.36+Math.cos(a)*q,-.9,.02+Math.sin(a)*q],[s*.26+Math.cos(a)*q,-1.55,.14+Math.sin(a)*q],[s*.14+Math.cos(a)*.02,-2.12,.26+Math.sin(a)*.02]],.028,k%2?C.vermelho:'#d8160c',{seg:28,lados:7})}
    ger.cabo([[s*.2,-.4,-.05],[s*.24,-1,-.02],[s*.2,-1.6,.02],[s*.3,-2.3,0]],.06,C.azul,{lados:12});
    ger.cabo([[s*.1,-.45,-.02],[s*.13,-1.3,-.02],[s*.1,-2.4,0]],.045,C.verde,{lados:10});
  }

  // ---------- amortecedor (PIBIC, dinâmica veicular) ----------
  const am=new T.Group();am.position.set(-.04,-1.8,.27);am.rotation.z=.16;raiz.add(am);const ab=new Malha();
  {const m=material({MAPA:1});m.uniforms.uMapa.value=placaCircuito(840,600,21,'#1746d8','#0c2f9e',L('MULTICORPO C++','MULTIBODY C++'));const o=solta(new Malha().add(caixa(.7,.5,.024,.004),M(),'#ffffff').geo(),raiz,m);o.position.set(-.02,-1.8,.09)}
  ab.add(cil(.074,.34,.012,30),M(0,-.13,0),'#ffffff',CROMO).add(cil(.135,.028,.008,34),M(0,-.21,0),C.azul).add(cil(.09,.05,.01,30),M(0,-.31,0),C.preto)
    .add(giro([[.03,-.035],[.07,-.035],[.07,.035],[.03,.035],[.03,-.035]],24),M(0,-.385,0,R),'#ffffff',CROMO).add(cil(.03,.1,.006,16),M(0,-.385,0,R),C.preto)
    .add(cil(.034,.2,.006,18),M(.125,-.1,0),C.azul).add(cil(.03,.03,.006,16),M(.125,.01,0),C.amarelo).add(caixa(.07,.04,.05,.008),M(.09,-.16,0),'#ffffff',CROMO);
  solta(ab.geo(),am);
  const helice=[];for(let k=0;k<=150;k++){const f=k/150*Math.PI*2*6.5;helice.push(new T.Vector3(Math.cos(f)*.112,k/150*.42,Math.sin(f)*.112))}
  anim.mola=solta(new Malha().add(new T.TubeGeometry(new T.CatmullRomCurve3(helice),260,.0185,9),M(),C.laranja,CABO).geo(),am);anim.mola.position.y=-.195;
  anim.haste=solta(new Malha().add(cil(.027,.34,.005,18),M(0,.11,0),'#ffffff',CROMO).add(cil(.135,.028,.008,34),M(0,.24,0),C.azul).add(cil(.075,.05,.01,28),M(0,.275,0),C.preto).add(giro([[.03,-.035],[.07,-.035],[.07,.035],[.03,.035],[.03,-.035]],24),M(0,.355,0,R),'#ffffff',CROMO).add(cil(.03,.1,.006,16),M(0,.355,0,R),C.preto).geo(),am);

  // ---------- chicotes de fios ----------
  const N=Object.keys(def),idx=k=>N.indexOf(k)+1;
  const feixe=(pts,n,esp,raioFio,cores,o={})=>{const q=new T.Vector3();for(let k=0;k<n;k++){const a=r()*7,d=Math.sqrt(r())*esp,dx=Math.cos(a)*d,dy=Math.sin(a)*d;ger.cabo(pts.map((p,i)=>{const f=(i===0||i===pts.length-1)?.45:1;return[p[0]+dx*f+(r()-.5)*esp*.5*f,p[1]+dy*f+(r()-.5)*esp*.5*f,p[2]+(r()-.5)*esp*f]}),raioFio,cores[k%cores.length],{seg:26,lados:6,...o})}};
  const abraca=(x,y,z,rx,rz,s=.075)=>ger.add(giro([[s*.8,-.03],[s,-.022],[s,.022],[s*.8,.03]],18),M(x,y,z,rx,0,rz),C.osso);
  feixe([[-.27,.24,-.3],[-.38,.02,-.32],[-.34,-.2,-.42],[-.2,-.5,-.45],[-.12,-1,-.44]],13,.07,.0145,[C.amarelo,'#ffd95c','#e6a50c']);abraca(-.36,-.06,-.36,.3,0,.09);
  feixe([[-.27,.24,-.1],[-.42,.05,-.02],[-.36,-.1,.2],[-.22,-.05,.42],[-.25,.12,.45]],11,.055,.0145,[C.verde,'#0f9430','#3ed05c']);
  feixe([[-.27,.24,.12],[-.36,.12,.32],[-.28,-.02,.4],[-.05,-.1,.4],[.1,.1,.35]],10,.05,.0145,[C.amarelo,C.verde]);
  feixe([[-.24,.62,.4],[-.34,.72,.58],[-.2,.5,.66],[-.24,.3,.5],[-.27,.19,.34]],14,.06,.015,[C.vermelho,'#ff5a48','#d8160c']);abraca(-.3,.62,.62,.9,.5,.085);
  feixe([[-.24,.9,-.1],[-.25,1.08,-.1],[-.05,1.12,-.3],[.15,.95,-.45],[.2,.6,-.5]],10,.05,.0145,[C.azul,C.amarelo,C.verde]);
  feixe([[.2,.8,.3],[.42,.6,.35],[.42,.2,.2],[.35,-.1,-.1],[.2,-.6,-.35]],12,.07,.0145,FIOS);
  feixe([[.2,.8,-.3],[.46,.6,-.3],[.44,.15,-.35],[.3,-.2,-.4],[.1,-.8,-.42]],12,.07,.0145,FIOS);
  feixe([[-.1,-1.24,.05],[-.24,-1.4,.1],[-.2,-1.55,.12],[-.16,-1.62,.18]],8,.03,.013,[C.amarelo,C.preto,C.vermelho]);
  feixe([[-.45,-.27,.12],[-.5,-.5,.05],[-.36,-.72,.1],[-.12,-.8,.1]],7,.03,.013,[C.verde,C.amarelo]);
  // ligações com as placas: esticam quando elas se soltam
  const liga=(k,a,b,n,cores=FIOS,esp=.05,rf=.0135)=>{const m=[(a[0]+b[0])/2+(r()-.5)*.1,(a[1]+b[1])/2+.06,(a[2]+b[2])/2];feixe([a,m,b],n,esp,rf,cores,{placaB:idx(k),seg:30})};
  liga('testa',[-.2,.85,.25],[-.18,.95,.62],7,[C.vermelho,C.rosa]);liga('testa',[.1,.7,.3],[.2,.72,.7],6,[C.verde,C.amarelo]);
  liga('topo',[-.1,.98,-.2],[-.15,1.22,-.3],8,FIOS);liga('topo',[.1,.95,-.3],[.2,1.15,-.5],5,[C.verde]);
  liga('nuca',[-.1,.4,-.75],[-.2,.35,-1.04],7,[C.azul,C.verde]);liga('temporaE',[-.35,.45,-.15],[-.66,.4,-.25],8,FIOS);liga('temporaD',[.35,.45,-.15],[.66,.4,-.25],8,FIOS);
  liga('rosto',[-.12,.05,.5],[-.14,-.1,.78],7,[C.vermelho,C.amarelo]);liga('rosto',[.1,.3,.5],[.12,.38,.74],6,[C.verde,C.azul]);liga('queixo',[-.1,-.45,.3],[-.12,-.72,.55],6,[C.vermelho,C.rosa]);
  liga('orelhaE',[-.42,.1,-.12],[-.68,.1,-.12],5,[C.preto,C.vermelho],.03,.018);liga('orelhaD',[.42,.1,-.12],[.68,.1,-.12],5,[C.preto,C.vermelho],.03,.018);
  liga('peito',[.05,-2.1,.1],[.1,-2.4,.36],6,FIOS);liga('ombroE',[-.4,-2.2,-.1],[-.9,-2.25,-.05],8,[C.vermelho,C.verde]);liga('ombroD',[.4,-2.2,-.1],[.9,-2.25,-.05],8,[C.vermelho,C.azul]);

  // ---------- mangueiras externas ----------
  const mang=(p,ra,cor,o={})=>ger.cabo(p,ra,cor,{seg:64,lados:14,...o});
  mang([[-.12,.95,-.42],[-.12,1.45,-.44],[-.16,1.8,-.75],[-.26,1.35,-1.3],[-.42,.4,-1.5],[-.6,-.6,-1.3],[-.66,-1.4,-.95],[-.6,-2.15,-.5]],.062,C.vermelho);
  mang([[.0,.95,-.36],[0,1.5,-.34],[.04,1.98,-.7],[.12,1.5,-1.45],[.4,.4,-1.7],[.62,-.8,-1.4],[.66,-1.7,-.9],[.5,-2.3,-.5]],.05,C.preto);
  mang([[.12,.95,-.44],[.14,1.35,-.5],[.2,1.55,-.85],[.34,1.05,-1.28],[.52,.1,-1.35],[.62,-.8,-1.1],[.6,-1.6,-.8],[.55,-2.2,-.5]],.062,C.azul);
  mang([[-.3,-.12,-.86],[-.58,-.4,-1.12],[-.8,-.9,-1.1],[-.84,-1.5,-.85],[-.75,-2.1,-.5]],.07,C.azul);
  mang([[-.42,-.05,-.7],[-.62,-.35,-.8],[-.62,-.95,-.72],[-.5,-1.4,-.5],[-.3,-1.7,-.3]],.05,C.verde);
  mang([[.3,-.12,-.86],[.58,-.5,-1.1],[.8,-1.1,-1.05],[.76,-1.8,-.7],[.7,-2.2,-.4]],.07,C.vermelho);
  mang([[-.5,-.3,-.05],[-.68,-.6,.1],[-.6,-1.1,.18],[-.34,-1.6,.12],[-.3,-2.15,.12]],.042,C.preto);
  mang([[.5,-.3,-.05],[.68,-.6,.1],[.6,-1.1,.18],[.34,-1.6,.12],[.3,-2.15,.12]],.042,C.amarelo);
  for(const[x,y,z,s,rx]of[[-.12,1.22,-.43,.085,0],[0,1.22,-.35,.072,0],[.12,1.2,-.46,.085,.1],[-.3,-.16,-.88,.095,.8],[.3,-.16,-.88,.095,.8]])ger.add(giro([[s*.7,-.07],[s,-.055],[s,.02],[s*.88,.04],[s*.88,.07],[s*.7,.07]],20),M(x,y,z,rx),'#ffffff',CROMO);
  for(let k=0;k<4;k++)ger.add(giro([[.066,-.012],[.078,0],[.066,.012]],18),M(-.42,.4-k*.04,-1.5,0),C.osso);
  // pontas soltas na base
  for(let k=0;k<22;k++){const x=(r()-.5)*1.5,z=-.35+r()*.45,L=.35+r()*.75;ger.cabo([[x*.7,-2.25,z*.6],[x,-2.6,z],[x*1.08,-2.75-L*.4,z+.04],[x*(1+r()*.25),-2.72-L,z+(r()-.5)*.2]],[.02,.034,.026,.045][k%4],[C.vermelho,C.verde,C.azul,C.preto,C.amarelo,C.vermelho][k%6],{seg:24,lados:9})}

  solta(ger.geo());
  // ---------- vista explodida ----------
  const EXP={testa:[-.1,.42,.62,-.3,.1,0],topo:[0,.85,-.2,.22,0,.12],nuca:[-.05,.12,-.85,0,.15,0],temporaE:[-1.15,.18,-.1,0,.45,.1],temporaD:[1.15,.18,-.1,0,-.45,-.1],rosto:[.25,.0,1.05,0,.3,0],queixo:[.1,-.42,.85,.25,.2,0],base:[0,-.25,-.7,-.3,0,0],orelhaE:[-1.7,-.1,.15,0,0,0],orelhaD:[1.7,-.1,.15,0,0,0],ombroE:[-.6,-.12,.05,0,0,.12],ombroD:[.6,-.12,.05,0,0,-.12],peito:[0,-.2,.75,.2,0,0],costas:[0,-.1,-.65,-.2,0,0],juntaE:[-.95,-.3,.1,0,0,0],juntaD:[.95,-.3,.1,0,0,0]};
  // centro de cada placa, para girar no próprio eixo
  const cen={};for(const k in EXP){geos[k].computeBoundingBox();cen[k]=geos[k].boundingBox.getCenter(new T.Vector3())}
  const v=new T.Vector3(),e=new T.Euler(),qn=new T.Quaternion();
  const explodir=(f,t,extra={})=>{for(const k in EXP){const x=EXP[k],g=f*(extra[k]??1),o=pl[k],i=idx(k),b=Math.sin(t*.7+i)*.018*Math.min(g,1)*uni.uBalanco.value;
      e.set(x[3]*g,x[4]*g,x[5]*g);qn.setFromEuler(e);o.quaternion.copy(qn);v.copy(cen[k]).applyQuaternion(qn);
      o.position.set(cen[k].x-v.x+x[0]*g,cen[k].y-v.y+x[1]*g+b,cen[k].z-v.z+x[2]*g);uni.uPlaca.value[i].set(x[0]*g,x[1]*g+b,x[2]*g)}};
  return{raiz,anim,explodir,pl};
}
