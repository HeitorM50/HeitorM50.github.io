// Confere o site como ele vai ao ar: links, imagens, acessibilidade, larguras, menu, projetos, redirecionamentos e a cena.
import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {createRequire} from 'node:module';
import path from 'node:path';
import {chromium} from 'playwright';
const raiz=path.resolve(import.meta.dirname,'../site'),tipo={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.mp4':'video/mp4','.pdf':'application/pdf','.xml':'text/xml','.txt':'text/plain'};
const srv=http.createServer(async(q,r)=>{let f=path.join(raiz,decodeURIComponent(new URL(q.url,'http://x').pathname));try{if((await stat(f)).isDirectory())f=path.join(f,'index.html');const d=await readFile(f);r.writeHead(200,{'content-type':tipo[path.extname(f)]||'application/octet-stream'}).end(d)}catch{r.writeHead(404,{'content-type':'text/html'}).end(await readFile(path.join(raiz,'404.html')))}});
await new Promise(f=>srv.listen(0,f));const U=`http://localhost:${srv.address().port}/`;
const falhas=[];const ok=(n,c,x='')=>{console.log(c?'ok   ':'FALHA',n,x);if(!c)falhas.push(n)};
const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:process.env.CI?['--enable-unsafe-swiftshader']:['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist']});
const semGL=()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return/webgl/.test(t)?null:g.call(this,t,...a)}};
const axe=createRequire(import.meta.url).resolve('axe-core/axe.min.js');
const abre=async(o,gl)=>{const c=await b.newContext({reducedMotion:'reduce',...o}),p=await c.newPage();p.erros=[];p.on('pageerror',e=>p.erros.push(e.message));p.on('response',r=>r.status()>399&&p.erros.push(r.status()+' '+r.url()));if(!gl)await p.addInitScript(semGL);return p};

// uso: npm test (tudo), npm test -- conteudo, npm test -- cena

// uso: npm test (tudo) ou npm test -- inicio | casos | telas | cena
const parte=process.argv[2],faz=n=>!parte||parte===n,espera=(p,f,a,ms=8000)=>p.waitForFunction(f,a,{timeout:ms}).then(()=>true,()=>false);
const SECOES=['inicio','sobre','projetos','experiencia','equipe','viagem','certificados','comunidade','contato'];
if(faz('inicio')){
// conteúdo, em celular e desktop
for(const lg of['','en/'])for(const[w,h]of[[320,700],[390,844],[768,1024],[1440,900]]){
  const p=await abre({viewport:{width:w,height:h}});await p.goto(U+lg);
  ok(`sem rolagem lateral em ${w}px /${lg}`,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  ok(`abertura legível sem rolar em ${w}px /${lg}`,await p.evaluate(()=>{const n=document.querySelector('#inicio h1').getBoundingClientRect(),t=document.querySelector('#inicio .pe').getBoundingClientRect();return t.top>=n.bottom-2&&t.bottom<=innerHeight+1}));
  if(w===390||w===1440){await p.addScriptTag({path:axe});
    for(const id of SECOES){await p.evaluate(i=>document.getElementById(i).scrollIntoView(),id);await p.waitForTimeout(120);const v=await p.evaluate(()=>axe.run().then(r=>r.violations.map(v=>v.id+' '+v.nodes[0].target)));ok(`axe ${w}px /${lg}#${id}`,!v.length,v.join('; '))}}
  ok(`sem erros em ${w}px /${lg}`,!p.erros.length,p.erros.join('; '));await p.context().close();
}
// links internos, imagens e arquivos que não podem sumir
for(const lg of['','en/']){const p=await abre({viewport:{width:1440,height:900}});await p.goto(U+lg);
  const q=await p.evaluate(async()=>{const r=[];for(const i of document.images){i.loading='eager';await i.decode().catch(()=>r.push(i.src))}for(const a of document.links){const h=a.getAttribute('href');if(h[0]==='#'){if(!document.getElementById(h.slice(1)))r.push(h)}else if(a.origin===location.origin&&!a.pathname.startsWith('/OsBiruBob')&&!(await fetch(a.href,{method:'HEAD'})).ok)r.push(h)}return r});ok('links internos e imagens /'+lg,!q.length,q.join(', '));
  if(!lg)for(const u of['cv.pdf','og.jpg','og-en.jpg','retrato.webp','favicon.svg','favicon.ico','apple-touch-icon.png','sitemap.xml','omarchy-gcal/','omarchy-gcal/privacy.html','unb-prazos/','unb-prazos/privacidade.html','unb-prazos/termos.html'])ok('existe '+u,(await p.request.get(U+u)).ok());
  ok('cada projeto tem capa e estudo de caso /'+lg,await p.evaluate(()=>{const c=[...document.querySelectorAll('.card')];return c.length===26&&new Set(c.map(x=>x.querySelector('img').src)).size===26&&c.every(x=>document.querySelector(x.querySelector('a').getAttribute('href')))}));
  ok('certificações com link de verificação /'+lg,await p.locator('a[href*="credly.com/badges/"]').count()>=5&&await p.locator('a[href^="/certificates/"]').count()>=8);
  await p.context().close()}
// projetos: abre a lista, filtra, entra no caso e volta ao ponto exato
for(const[w,h]of[[390,844],[1440,900]]){const p=await abre({viewport:{width:w,height:h}}),n=`em ${w}px`;await p.goto(U);await p.evaluate(()=>document.querySelector('#projetos a[href="#todos"]').scrollIntoView({block:'center'}));await p.waitForTimeout(200);const y=await p.evaluate(()=>scrollY);
  await p.locator('#projetos a[href="#todos"]').first().click();ok('abre todos os projetos '+n,await espera(p,()=>location.hash==='#todos'&&document.querySelector('#todos.on')));
  await p.click('.filtros [data-cat=Hackathons]');ok('filtro de projetos '+n,await espera(p,()=>[...document.querySelectorAll('.card')].filter(c=>!c.hidden).length===7));
  await p.addScriptTag({path:axe});const eixo=()=>p.evaluate(()=>axe.run('#area').then(r=>r.violations.map(v=>v.id+' '+v.nodes[0].target)));let v=await eixo();ok('axe na lista '+n,!v.length,v.join('; '));
  await p.locator('.card:visible a').nth(1).click();ok('abre o estudo de caso '+n,await espera(p,()=>location.hash.startsWith('#caso-')&&document.querySelector('.caso.on')));await p.waitForTimeout(400);v=await eixo();ok('axe no caso '+n,!v.length,v.join('; '));
  await p.goBack();ok('voltar do navegador cai na lista '+n,await espera(p,()=>document.querySelector('#todos.on')));await p.waitForTimeout(400);await p.click('#volta');ok('volta ao ponto exato '+n,await espera(p,y=>!document.querySelector('#area.aberta')&&Math.abs(scrollY-y)<2,y));
  ok('sem erros nos projetos '+n,!p.erros.length,p.erros.join('; '));await p.context().close()}
// menu e idioma
{const p=await abre({viewport:{width:1440,height:900}});await p.goto(U);ok('botão English visível na abertura',await p.locator('.abertura .lingua').isVisible());await p.click('.abertura .lingua');await p.waitForURL(U+'en/');ok('abre o inglês',await p.evaluate(()=>document.documentElement.lang)==='en');
  await p.evaluate(()=>document.getElementById('comunidade').scrollIntoView());await p.waitForTimeout(400);await p.hover('.guia');await p.waitForTimeout(400);ok('menu abre com o mouse',await p.locator('.guia a[href="#viagem"]').isVisible());await p.click('.guia .lingua');await p.waitForURL(U+'#comunidade',{timeout:8000}).then(()=>ok('volta ao português na mesma seção',true),()=>ok('volta ao português na mesma seção',false,p.url()));
  await p.waitForTimeout(300);await p.focus('#abre-guia');await p.keyboard.press('Enter');ok('menu abre com o teclado',await p.locator('.guia a[href="#viagem"]').isVisible());await p.context().close()}
// endereços do site anterior
for(const[de,para]of[['projetos/','#todos'],['projetos/logos-autou/','#caso-logos'],['en/projects/pmi-sleep-5/','en/#caso-krilltech'],['techxchange/','#viagem'],['#gaveta','#todos'],['en/#lina','en/#caso-lina-responde'],['#baja','#equipe'],['#certificacoes','#certificados']]){const p=await abre({});await p.goto(U+de).catch(()=>{});await p.waitForURL(U+para,{timeout:8000}).then(()=>ok('/'+de+' leva a '+para,true),()=>ok('/'+de+' leva a '+para,false,p.url()));await p.context().close()}
// sem JavaScript o texto continua na página
{const c=await b.newContext({javaScriptEnabled:false}),p=await c.newPage();await p.goto(U);ok('sem JavaScript',await p.locator('#certificados h2').isVisible()&&await p.locator('.card').first().isVisible());await c.close()}
}
if(faz('casos')){
// páginas de caso, nos dois idiomas
for(const c of['hindsight','humanobill','lina-responde','dev-second-brain','orca-painel-runs'])for(const d of['projetos/','en/projects/'])for(const w of[320,1440]){const p=await abre({viewport:{width:w,height:860}});await p.goto(U+d+c+'/');await p.addScriptTag({path:axe});
  const r=await p.evaluate(async()=>{const q=[];for(const i of document.images){i.loading='eager';await i.decode().catch(()=>q.push(i.src))}for(const a of document.links)if(a.origin===location.origin&&!a.hash&&!(await fetch(a.href,{method:'HEAD'})).ok)q.push(a.href);if(document.documentElement.scrollWidth>innerWidth)q.push('rolagem lateral');for(const v of(await axe.run()).violations)q.push(v.id+' '+v.nodes[0].target);return q});ok(`caso /${d}${c} em ${w}px`,!r.length&&!p.erros.length,[...r,...p.erros].join('; '));await p.context().close()}
// dev-second-brain: só abre pelo clique, com a cena, as perguntas e a volta para o portfólio
for(const[lg,d]of[['','projetos/'],['en/','en/projects/']]){const p=await abre({viewport:{width:1440,height:900},reducedMotion:'no-preference'},true),n='dev-second-brain /'+lg;await p.emulateMedia({reducedMotion:'reduce'});await p.goto(U+lg+'#caso-dev-second-brain');await p.locator('.caso.on a[href$="dev-second-brain/"]').click();await p.waitForURL(U+d+'dev-second-brain/');
  await p.emulateMedia({reducedMotion:'no-preference'});await p.reload();ok('cena '+n,await p.waitForSelector('html.gl',{timeout:60000}).then(()=>true,()=>false)&&!p.erros.length,p.erros.join('; '));
  await p.evaluate(()=>scrollTo(0,document.querySelector('#a3').offsetTop+innerHeight*.8));await p.locator('.pergs button').nth(4).click();ok('pergunta sem registro '+n,await p.waitForFunction(()=>!document.querySelector('.carta a')&&/registro|record/.test(document.querySelector('.carta h3').textContent),null,{timeout:20000}).then(()=>true,()=>false));
  await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(500);await p.click('.topo nav a:nth-child(2)');ok('volta ao portfólio '+n,p.url().endsWith('/'+lg+'#todos'));await p.context().close()}
// Painel de Runs: abre pelo clique, a cena sobe, aprovar e responder levam adiante, e há volta para o portfólio
for(const[lg,d]of[['','projetos/'],['en/','en/projects/']]){const p=await abre({viewport:{width:480,height:640}},true),n='Painel de Runs /'+lg,fase=x=>p.waitForFunction(x=>window.__cena?.fase>x-.05&&__cena.fase<x+.6,x,{timeout:25000}).then(()=>true,()=>false);await p.goto(U+lg+'#caso-orca-painel-runs');await p.locator('.caso.on a[href$="orca-painel-runs/"]').click();await p.waitForURL(U+d+'orca-painel-runs/');
  await p.emulateMedia({reducedMotion:'no-preference'});await p.reload();ok('cena '+n,await p.waitForSelector('html.gl',{timeout:60000}).then(()=>true,()=>false)&&!p.erros.length,p.erros.join('; '));
  const ir=i=>p.evaluate(i=>scrollTo({top:document.querySelector('#s'+i).offsetTop+innerHeight*.4,behavior:'instant'}),i);await ir(1);await fase(1);await p.click('#aprova');ok('aprovar solta o bando '+n,await fase(2));
  await p.waitForFunction(()=>{const y=scrollY,i=window.__y===y;window.__y=y;return i},null,{polling:400,timeout:25000});await ir(3);await fase(3);await p.click('#escolha button');ok('responder segue a Run '+n,await fase(4));
  await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await p.waitForTimeout(500);await p.click('.topo nav a:nth-child(2)');ok('volta ao portfólio '+n,p.url().endsWith('/'+lg+'#todos'));await p.context().close()}
{const c=await b.newContext({javaScriptEnabled:false}),p=await c.newPage();await p.goto(U+'projetos/dev-second-brain/');ok('dev-second-brain sem JavaScript',await p.locator('.qa').last().isVisible()&&!await p.locator('.dica').isVisible());await c.close()}
}
if(faz('telas')){
// com a cena ligada, em tela pequena, em pé, deitada e baixa: nada cobre texto nem sai da tela
const cruza=(a,b,f=0)=>a.left<b.right-f&&b.left<a.right-f&&a.top<b.bottom-f&&b.top<a.bottom-f;
for(const[lg,w,h]of[['en/',320,640],['',390,844],['',768,1024],['',844,390],['',1366,650]]){const p=await abre({viewport:{width:w,height:h},reducedMotion:'no-preference',hasTouch:w<1000,isMobile:w<1000},true),n=`em ${w}x${h} /${lg}`;await p.addInitScript(()=>{window.__forca3d=1});
  await p.goto(U+lg,{waitUntil:'commit'});const gl=await p.waitForSelector('html.gl',{timeout:90000}).then(()=>true,()=>false);ok('cena ligada '+n,gl);if(!gl){await p.context().close();continue}
  const cx=s=>p.$$eval(s,l=>l.map(e=>{const{left,right,top,bottom}=e.getBoundingClientRect();return{left,right,top,bottom}})),ir=async(f,ms=900)=>{await p.evaluate(f);await p.waitForTimeout(ms)};
  const setas=()=>p.evaluate(()=>[...document.querySelectorAll('.bt')].filter(e=>e.getClientRects().length&&e.querySelector('.ic svg')).filter(e=>{const r=document.createRange();r.selectNodeContents([...e.childNodes].find(q=>q.nodeName!=='svg'&&q.textContent.trim()));return e.querySelector('.ic svg').getBoundingClientRect().left-r.getBoundingClientRect().right<3}).map(e=>e.textContent.trim()));
  let s=await setas();ok('texto dos botões não encosta na seta '+n,!s.length,s.join(', '));
  await ir(()=>scrollTo({top:document.querySelector('.palco').getBoundingClientRect().top+scrollY+40,behavior:'instant'}),1500);const f=(await cx('.ficha.on'))[0],bt=(await cx('.ficha.on .bt'))[0];ok('destaque inteiro na tela '+n,!!f&&f.top>=0&&bt.bottom<=h,JSON.stringify([f,bt]));
  await p.evaluate(()=>document.querySelector('#abre-guia').click());const m=(await cx('.guia ul'))[0];ok('menu cabe na tela '+n,m.bottom<=h);await p.evaluate(()=>document.querySelector('#abre-guia').click());
  await ir(()=>{const e=document.querySelector('#comunidade .fixo');scrollTo({top:e.getBoundingClientRect().top+scrollY+4,behavior:'instant'})},0);
  // a cena avança no máximo 34 ms por quadro: conta 4 s do tempo dela, porque sem placa de vídeo ela anda em câmera lenta
  await p.evaluate(()=>new Promise(f=>{let s=0,a=performance.now();requestAnimationFrame(function r(t){s+=Math.min(34,Math.max(0,t-a));a=t;s<4000?requestAnimationFrame(r):f()})}));
  const c=await cx('.cracha'),t=(await cx('#comunidade h2'))[0];
  ok('crachás dentro da tela '+n,c.every(q=>q.left>-12&&q.right<w+12),JSON.stringify(c.map(q=>[Math.round(q.left),Math.round(q.right)])));ok('crachás não cobrem o título '+n,c.every(q=>!cruza(q,t,14)));
  ok('crachás não se cobrem '+n,c.every((q,i)=>c.every((z,j)=>i===j||!cruza(q,z,30))),JSON.stringify(c.map(q=>[q.left,q.right,q.top,q.bottom].map(Math.round))));
  await ir(()=>scrollTo({top:1e7,behavior:'instant'}),2500);const j=(await cx('#contato h2 .d')).at(-1);ok('botões de contato não cobrem o título '+n,(await cx('.boias .bt')).every(q=>!cruza(q,j,8)));
  await p.goto(U+lg+'#caso-krilltech');await p.reload({waitUntil:'load'});await p.waitForTimeout(800);s=await setas();ok('barra do estudo de caso '+n,!s.length,s.join(', '));
  ok('sem erros com a cena '+n,!p.erros.length,p.erros.join('; '));await p.context().close()}
}
if(faz('cena')){
// a cena sobe sem erro e atravessa a página; no CI não há placa de vídeo
for(const lg of['','en/']){const p=await abre({viewport:{width:480,height:360},reducedMotion:'no-preference'},true);await p.addInitScript(()=>{window.__forca3d=1});
  await p.goto(U+lg,{waitUntil:'commit'});const v=await p.waitForSelector('html.gl',{timeout:90000}).then(()=>true,()=>false);
  for(const id of SECOES){await p.evaluate(i=>document.getElementById(i).scrollIntoView({behavior:'instant'}),id);await p.waitForTimeout(500)}
  ok('cena /'+lg,v&&!p.erros.length,p.erros.join('; '));await p.context().close()}
}
await b.close();srv.close();console.log(falhas.length?`\n${falhas.length} falha(s)`:'\ntudo certo');process.exit(falhas.length?1:0);
