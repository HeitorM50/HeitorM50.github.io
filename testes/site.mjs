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
  ok('cada projeto tem a sua capa',await p.evaluate(()=>{const c=[...document.querySelectorAll('#lista img')].map(i=>i.src);return c.length===25&&new Set(c).size===25}));
  await p.locator('#lista li').nth(4).hover();await p.waitForTimeout(350);ok('a capa aparece com o mouse, sem cobrir a lista',await p.evaluate(()=>{const c=document.querySelector('#capa'),b=c.getBoundingClientRect(),l=document.querySelector('#lista').getBoundingClientRect();return c.classList.contains('viva')&&c.querySelector('img:last-child').src.endsWith('dark-factory.webp')&&b.left>=l.right&&b.right<=innerWidth&&b.top>=0&&b.bottom<=innerHeight}));
  await p.mouse.move(5,5);await p.waitForTimeout(300);ok('a capa some ao sair da lista',!await p.evaluate(()=>document.querySelector('#capa').classList.contains('viva')));
  await p.locator('#lista a').first().focus();await p.keyboard.press('Tab');await p.waitForTimeout(200);ok('a capa acompanha o teclado',await p.evaluate(()=>document.querySelector('#capa').classList.contains('viva')));
  ok('certificações com link de verificação',await p.locator('#certificacoes a[href*="credly.com/badges/"]').count()===2&&await p.locator('#certificacoes a[href$=".pdf"]').count()===4);
  await p.click('.filtros [data-f=h]');ok('filtro de hackathons',await p.locator('#lista li:visible').count()===7);
  await p.evaluate(()=>document.getElementById('contato').scrollIntoView());await p.waitForTimeout(200);await p.hover('#abridor');ok('menu abre com o mouse',await p.locator('#menu a[href="#gaveta"]').isVisible());await p.context().close()}
// botão de idioma: vai e volta mantendo a seção
{const p=await abre({viewport:{width:1440,height:900}});await p.goto(U);ok('botão English visível na abertura',await p.locator('header>.idioma').isVisible());await p.click('header>.idioma');ok('abre o inglês',p.url()===U+'en/'&&await p.evaluate(()=>document.documentElement.lang)==='en');
  await p.waitForSelector('html.parada');await p.evaluate(()=>document.getElementById('baja').scrollIntoView());await p.waitForTimeout(200);await p.hover('#abridor');await p.click('#menu .idioma');await p.waitForURL(U+'#baja',{timeout:5000}).then(()=>ok('volta ao português na mesma seção',true),()=>ok('volta ao português na mesma seção',false,p.url()));await p.context().close()}
// endereços do site anterior
for(const[de,para]of[['projetos/logos-autou/','#gaveta'],['en/projects/pmi-sleep-5/','en/#krilltech'],['techxchange/','#atlanta']]){const p=await abre({});await p.goto(U+de).catch(()=>{});await p.waitForURL(U+para,{timeout:8000}).then(()=>ok('/'+de+' leva a '+para,true),()=>ok('/'+de+' leva a '+para,false,p.url()));await p.context().close()}
// páginas de caso, nos dois idiomas
for(const c of['hindsight','humanobill','lina-responde'])for(const d of['projetos/','en/projects/'])for(const w of[320,1440]){const p=await abre({viewport:{width:w,height:860}});await p.goto(U+d+c+'/');await p.addScriptTag({path:axe});
  const r=await p.evaluate(async()=>{const q=[];for(const i of document.images){i.loading='eager';await i.decode().catch(()=>q.push(i.src))}for(const a of document.links)if(a.origin===location.origin&&!a.hash&&!(await fetch(a.href,{method:'HEAD'})).ok)q.push(a.href);if(document.documentElement.scrollWidth>innerWidth)q.push('rolagem lateral');for(const v of(await axe.run()).violations)q.push(v.id+' '+v.nodes[0].target);return q});ok(`caso /${d}${c} em ${w}px`,!r.length&&!p.erros.length,[...r,...p.erros].join('; '));await p.context().close()}
// sem JavaScript o texto continua na página
{const c=await b.newContext({javaScriptEnabled:false}),p=await c.newPage();await p.goto(U);ok('sem JavaScript',await p.locator('#krilltech h2').isVisible());await c.close()}
}
if(parte!=='conteudo'){
// a cena 3D sobe sem erro
for(const lg of['','en/']){const p=await abre({viewport:{width:480,height:360}},true);await p.addInitScript(()=>{window.__forca3d=1}); // no CI não há placa de vídeo
  await p.goto(U+lg,{waitUntil:'commit'});const v=await p.waitForSelector('html.viva',{timeout:60000}).then(()=>true,()=>false);ok('cena 3D /'+lg,v&&!p.erros.length,p.erros.join('; '));await p.context().close()}
}
await b.close();srv.close();console.log(falhas.length?`\n${falhas.length} falha(s)`:'\ntudo certo');process.exit(falhas.length?1:0);
