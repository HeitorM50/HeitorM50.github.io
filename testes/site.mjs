// Confere o site como ele vai ao ar: links, imagens, acessibilidade, larguras, menu, redirecionamentos e a cena 3D.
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
const parte=process.argv[2];
if(parte!=='cena'){
// conteúdo, em celular e desktop
for(const lg of['','en/'])for(const [w,h] of[[320,700],[390,844],[768,1024],[1440,900]]){
  const p=await abre({viewport:{width:w,height:h}});await p.goto(U+lg);await p.waitForSelector('html.parada');
  ok(`sem rolagem lateral em ${w}px /${lg}`,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(w===390||w===1440){await p.addScriptTag({path:axe});for(const id of['inicio','hindsight','experiencia','baja','atlanta','comunidade','certificacoes','gaveta','sobre','contato']){await p.evaluate(i=>document.getElementById(i).scrollIntoView(),id);await p.waitForTimeout(120);const v=await p.evaluate(()=>axe.run().then(r=>r.violations.map(v=>v.id+' '+v.nodes[0].target)));ok(`axe ${w}px /${lg}#${id}`,!v.length,v.join('; '))}}
  if(w<860)ok(`contato: o texto fica sobre a faixa azul em ${w}px /${lg}`,await p.evaluate(()=>{const b=document.querySelector('#contato .base'),f=b.getBoundingClientRect(),h=b.querySelector('h2').getBoundingClientRect();return h.top>=f.top&&getComputedStyle(b).backgroundColor==='rgb(20, 0, 214)'}));
  ok(`sem erros em ${w}px /${lg}`,!p.erros.length,p.erros.join('; '));await p.context().close();
}
// links internos e imagens
for(const lg of['','en/']){const p=await abre({viewport:{width:1440,height:900}});await p.goto(U+lg);
  const q=await p.evaluate(async()=>{const r=[];for(const i of document.images){i.loading='eager';await i.decode().catch(()=>r.push(i.src))}for(const a of document.links){const h=a.getAttribute('href');if(h[0]==='#'){if(!document.getElementById(h.slice(1)))r.push(h)}else if(a.origin===location.origin&&!(await fetch(a.href,{method:'HEAD'})).ok)r.push(h)}return r});ok('links internos e imagens /'+lg,!q.length,q.join(', '));
  for(const u of['cv.pdf','og.jpg','og-en.jpg','favicon.svg','sitemap.xml','omarchy-gcal/','omarchy-gcal/privacy.html','unb-prazos/','unb-prazos/privacidade.html','unb-prazos/termos.html'])ok('existe '+u,(await p.request.get(U+u)).ok());
  ok('cada projeto tem a sua capa',await p.evaluate(()=>{const c=[...document.querySelectorAll('#lista img')].map(i=>i.src);return c.length===26&&new Set(c).size===26}));
  await p.locator('#lista li').nth(4).hover();await p.waitForTimeout(350);ok('a capa aparece com o mouse, sem cobrir a lista',await p.evaluate(()=>{const c=document.querySelector('#capa'),b=c.getBoundingClientRect(),l=document.querySelector('#lista').getBoundingClientRect();return c.classList.contains('viva')&&c.querySelector('img:last-child').src.endsWith('dark-factory.webp')&&b.left>=l.right&&b.right<=innerWidth&&b.top>=0&&b.bottom<=innerHeight}));
  await p.mouse.move(5,5);await p.waitForTimeout(300);ok('a capa some ao sair da lista',!await p.evaluate(()=>document.querySelector('#capa').classList.contains('viva')));
  await p.locator('#lista a').first().focus();await p.keyboard.press('Tab');await p.waitForTimeout(200);ok('a capa acompanha o teclado',await p.evaluate(()=>document.querySelector('#capa').classList.contains('viva')));
  ok('certificações com link de verificação',await p.locator('#certificacoes a[href*="credly.com/badges/"]').count()===5&&await p.locator('#certificacoes a[href$=".pdf"]').count()===8&&await p.locator('#certificacoes a[href*="goproov.com/verify/"]').count()===1);
  await p.click('.filtros [data-f=h]');ok('filtro de hackathons',await p.locator('#lista li:visible').count()===7);
  await p.evaluate(()=>document.getElementById('contato').scrollIntoView());await p.waitForTimeout(200);await p.hover('#abridor');ok('menu abre com o mouse',await p.locator('#menu a[href="#gaveta"]').isVisible());await p.context().close()}
// botão de idioma: vai e volta mantendo a seção
{const p=await abre({viewport:{width:1440,height:900}});await p.goto(U);ok('botão English visível na abertura',await p.locator('header>.idioma').isVisible());await p.click('header>.idioma');ok('abre o inglês',p.url()===U+'en/'&&await p.evaluate(()=>document.documentElement.lang)==='en');
  await p.waitForSelector('html.parada');await p.evaluate(()=>document.getElementById('baja').scrollIntoView());await p.waitForTimeout(200);await p.hover('#abridor');await p.click('#menu .idioma');await p.waitForURL(U+'#baja',{timeout:5000}).then(()=>ok('volta ao português na mesma seção',true),()=>ok('volta ao português na mesma seção',false,p.url()));await p.context().close()}
// endereços do site anterior
for(const[de,para]of[['projetos/logos-autou/','#gaveta'],['en/projects/pmi-sleep-5/','en/#krilltech'],['techxchange/','#atlanta']]){const p=await abre({});await p.goto(U+de).catch(()=>{});await p.waitForURL(U+para,{timeout:8000}).then(()=>ok('/'+de+' leva a '+para,true),()=>ok('/'+de+' leva a '+para,false,p.url()));await p.context().close()}
// páginas de caso, nos dois idiomas
for(const c of['hindsight','humanobill','lina-responde','dev-second-brain','orca-painel-runs'])for(const d of['projetos/','en/projects/'])for(const w of[320,1440]){const p=await abre({viewport:{width:w,height:860}});await p.goto(U+d+c+'/');await p.addScriptTag({path:axe});
  const r=await p.evaluate(async()=>{const q=[];for(const i of document.images){i.loading='eager';await i.decode().catch(()=>q.push(i.src))}for(const a of document.links)if(a.origin===location.origin&&!a.hash&&!(await fetch(a.href,{method:'HEAD'})).ok)q.push(a.href);if(document.documentElement.scrollWidth>innerWidth)q.push('rolagem lateral');for(const v of(await axe.run()).violations)q.push(v.id+' '+v.nodes[0].target);return q});ok(`caso /${d}${c} em ${w}px`,!r.length&&!p.erros.length,[...r,...p.erros].join('; '));await p.context().close()}
// dev-second-brain: só abre pelo clique, com a cena, as perguntas e a volta para o portfólio
for(const[lg,d]of[['','projetos/'],['en/','en/projects/']]){const p=await abre({viewport:{width:1440,height:900},reducedMotion:'no-preference'},true),n='dev-second-brain /'+lg;await p.emulateMedia({reducedMotion:'reduce'});await p.goto(U+lg);await p.locator('#lista h3 a[href*="dev-second-brain"]').click();await p.waitForURL(U+d+'dev-second-brain/');
  await p.emulateMedia({reducedMotion:'no-preference'});await p.reload();ok('cena '+n,await p.waitForSelector('html.gl',{timeout:60000}).then(()=>true,()=>false)&&!p.erros.length,p.erros.join('; '));
  await p.evaluate(()=>scrollTo(0,document.querySelector('#a3').offsetTop+innerHeight*.8));await p.locator('.pergs button').nth(4).click();ok('pergunta sem registro '+n,await p.waitForFunction(()=>!document.querySelector('.carta a')&&/registro|record/.test(document.querySelector('.carta h3').textContent),null,{timeout:20000}).then(()=>true,()=>false));
  await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(500);await p.click('.topo nav a:nth-child(2)');ok('volta ao portfólio '+n,p.url().endsWith('/'+lg+'#gaveta'));await p.context().close()}
// Painel de Runs: abre pelo clique, a cena sobe, aprovar e responder levam adiante, e há volta para o portfólio
for(const[lg,d]of[['','projetos/'],['en/','en/projects/']]){const p=await abre({viewport:{width:480,height:640}},true),n='Painel de Runs /'+lg,fase=x=>p.waitForFunction(x=>window.__cena?.fase>x-.05&&__cena.fase<x+.6,x,{timeout:25000}).then(()=>true,()=>false);await p.goto(U+lg);await p.locator('#lista h3 a[href*="orca-painel-runs"]').click();await p.waitForURL(U+d+'orca-painel-runs/');
  await p.emulateMedia({reducedMotion:'no-preference'});await p.reload();ok('cena '+n,await p.waitForSelector('html.gl',{timeout:60000}).then(()=>true,()=>false)&&!p.erros.length,p.erros.join('; '));
  const ir=i=>p.evaluate(i=>scrollTo({top:document.querySelector('#s'+i).offsetTop+innerHeight*.4,behavior:'instant'}),i);await ir(1);await fase(1);await p.click('#aprova');ok('aprovar solta o bando '+n,await fase(2));
  await p.waitForFunction(()=>{const y=scrollY,i=window.__y===y;window.__y=y;return i},null,{polling:400,timeout:25000});await ir(3);await fase(3);await p.click('#escolha button');ok('responder segue a Run '+n,await fase(4));
  await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await p.waitForTimeout(500);await p.click('.topo nav a:nth-child(2)');ok('volta ao portfólio '+n,p.url().endsWith('/'+lg+'#gaveta'));await p.context().close()}
{const c=await b.newContext({javaScriptEnabled:false}),p=await c.newPage();await p.goto(U+'projetos/dev-second-brain/');ok('dev-second-brain sem JavaScript',await p.locator('.qa').last().isVisible()&&!await p.locator('.dica').isVisible());await c.close()}
// sem JavaScript o texto continua na página
{const c=await b.newContext({javaScriptEnabled:false}),p=await c.newPage();await p.goto(U);ok('sem JavaScript',await p.locator('#krilltech h2').isVisible());await c.close()}
}
if(parte!=='conteudo'){
// a cena 3D sobe sem erro
for(const lg of['','en/']){const p=await abre({viewport:{width:480,height:360}},true);await p.addInitScript(()=>{window.__forca3d=1}); // no CI não há placa de vídeo
  await p.goto(U+lg,{waitUntil:'commit'});const v=await p.waitForSelector('html.viva',{timeout:60000}).then(()=>true,()=>false);ok('cena 3D /'+lg,v&&!p.erros.length,p.erros.join('; '));await p.context().close()}
// a órbita: uma volta só com a rolagem, e a página segue; arrasto, clique, teclado, filtro e lista
// sem placa de vídeo (CI), uma tela só, com mais tempo e sem desenhar a cabeça, que o teste de cima já cobre
const X=process.env.CI?6:1;
await Promise.all((process.env.CI?[[390,844,'en/']]:[[320,640,''],[390,844,'en/'],[1024,700,'en/'],[1440,900,'']]).map(async([w,h,lg])=>{const p=await abre({viewport:{width:w,height:h},reducedMotion:'no-preference'},true),n=`${w}px /${lg}`,de=lg?'of':'de';p.setDefaultTimeout(3e4*X);await p.addInitScript(ci=>{window.__forca3d=1;if(ci){window.__semVigia=1;window.__ab={cena:1,pos:1,sombra:1}}},!!process.env.CI);await p.goto(U+lg,{waitUntil:'commit'});
  if(!await p.waitForSelector('html.com-orbita',{timeout:60000*Math.min(X,3)}).then(()=>true,()=>false)){ok('órbita em '+n,false,p.erros.join('; '));return p.context().close()}
  const conta=(t,ms=6000)=>p.waitForFunction(t=>document.querySelector('#conta').textContent===t,t.replace('de',de),{timeout:ms*X}).then(()=>true,()=>false),calma=()=>p.waitForFunction(()=>{const y=scrollY,c=__cena.orbita.cartao,k=y+'|'+Math.round(c.x)+'|'+Math.round(c.y/3),i=(window.__k===k?window.__i+1:0);window.__k=k;window.__i=i;return i>12&&Math.abs(c.x-innerWidth/2)<innerWidth*.06},null,{timeout:15000*X}).then(()=>true,()=>false);
  await p.evaluate(()=>window.__cena.ir(15));ok('órbita: começa no primeiro projeto em '+n,await conta('1 de 26'));const q=await calma();
  ok('órbita: cartão, nome e botões cabem sem se cobrir em '+n,q&&await p.evaluate(()=>{const c=__cena.orbita.cartao,r=s=>document.querySelector(s).getBoundingClientRect(),n=r('#nome'),l=r('#lado'),f=r('#gaveta .filtros button'),tx=document.createRange();tx.selectNodeContents(document.querySelector('#gaveta h2'));return c.base<=Math.min(n.top,l.top)+6&&c.topo>f.bottom&&c.larg>innerWidth*.23&&l.bottom<=innerHeight&&tx.getBoundingClientRect().right<=r('#abridor').left&&document.documentElement.scrollWidth<=innerWidth}),JSON.stringify(await p.evaluate(()=>[__cena.orbita.cartao,document.querySelector('#nome').getBoundingClientRect().top,document.querySelector('#lado').getBoundingClientRect().top])));
  await p.addScriptTag({path:axe});const v=await p.evaluate(()=>axe.run('#gaveta').then(r=>r.violations.map(v=>v.id+' '+v.nodes[0].target)));ok('órbita: axe em '+n,!v.length,v.join('; '));
  const antes=await p.locator('#conta').textContent();await p.evaluate(()=>window.__cena.ir(15));await conta('1 de 26');await p.click('#depois');ok('órbita: botão de próximo em '+n,await conta('2 de 26'),`${antes}, ${await p.locator('#conta').textContent()}`);await calma();await p.keyboard.press('ArrowRight');ok('órbita: seta do teclado em '+n,await conta('3 de 26'));await calma();
  const y=await p.evaluate(()=>__cena.orbita.cartao.y);await p.mouse.move(w*.6,y);await p.mouse.down();await p.mouse.move(w*.45,y,{steps:4});await p.mouse.move(w*.15,y,{steps:6});await p.mouse.up();await calma();ok('órbita: arrastar gira em '+n,await p.evaluate(()=>__cena.orbita.frente>2));
  await p.click('.filtros [data-f=h]');ok('órbita: o filtro recomeça a volta em '+n,await conta('1 de 7'));await p.click('.filtros [data-f=""]');ok('órbita: volta a ter todos em '+n,await conta('1 de 26'));
  await p.mouse.move(w/2,h/2);let g=0,viu=0;for(;g<70;g++){await p.mouse.wheel(0,100);await p.waitForTimeout(40);await p.evaluate(()=>new Promise(requestAnimationFrame));const r=await p.evaluate(()=>[__cena.orbita.frente,document.querySelector('#sobre').getBoundingClientRect().top<innerHeight*.4]);viu=Math.max(viu,r[0]);if(r[1])break}
  ok('órbita: a roda do mouse passa por todos e sai para a próxima seção em '+n,g<70&&viu===25,`${g} giros, até o ${viu+1}º`);
  await p.evaluate(()=>window.__cena.ir(15));await conta('1 de 26');await p.click('.salta');ok('órbita: o atalho pula os projetos em '+n,await p.waitForFunction(()=>Math.abs(document.querySelector('#sobre').getBoundingClientRect().top)<4,null,{timeout:8000*X}).then(()=>true,()=>false));
  await p.evaluate(()=>window.__cena.ir(15));await conta('1 de 26');await p.click('#modo');await p.waitForTimeout(200);ok('órbita: volta para a lista em '+n,await p.locator('#lista li:visible').count()===26&&await p.locator('#gaveta h2').evaluate(e=>{const b=e.getBoundingClientRect();return b.top<innerHeight&&b.bottom>0}));
  ok('órbita: sem erros em '+n,!p.erros.length,p.erros.join('; '));await p.context().close()}));
}
await b.close();srv.close();console.log(falhas.length?`\n${falhas.length} falha(s)`:'\ntudo certo');process.exit(falhas.length?1:0);
