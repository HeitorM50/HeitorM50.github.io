// Fotografa a cena do dev-second-brain: a capa do projeto (site/capas) e as imagens sociais em português e inglês.
// uso: node gerador/capa-dsb.mjs. Precisa do ImageMagick (magick) e de placa de vídeo.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {execFileSync} from 'node:child_process';import os from 'node:os';import {chromium} from 'playwright';
const site=path.resolve(import.meta.dirname,'../site'),tipo={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{let f=path.join(site,new URL(q.url,'http://x').pathname);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f+='/index.html';if(!fs.existsSync(f))return r.writeHead(404).end();r.writeHead(200,{'content-type':tipo[path.extname(f)]||'application/octet-stream'}).end(fs.readFileSync(f))}).listen(0);
const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist']}),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'capa-'));
const foto=async(url,w,h,rola,css,titulo,saida,q)=>{
  const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});await p.goto(`http://localhost:${srv.address().port}/${url}`);await p.waitForSelector('html.gl');await p.waitForTimeout(3200);
  await p.addStyleTag({content:'.topo,#a1 h2{visibility:hidden}h1 span{transform:none!important}'+css});
  if(titulo)await p.evaluate(t=>{document.querySelector('h1').innerHTML=t.map(x=>`<span>${x}</span>`).join('')},titulo);
  // o texto fica parado enquanto a rolagem começa a explodir o "?"
  await p.addStyleTag({content:'#a0{position:fixed!important;inset:0;width:100%;height:100%!important;min-height:0!important}#a1{margin-top:100svh}'});
  await p.evaluate(()=>dispatchEvent(new Event('resize')));await p.evaluate(y=>scrollTo(0,innerHeight*y),rola);await p.waitForTimeout(1500);
  const t=path.join(tmp,'a.png');await p.screenshot({path:t});execFileSync('magick',[t,'-resize',`${w}x${h}`,'-quality',q,path.join(site,saida)]);await p.close()};
const D='projetos/dev-second-brain/';
const so=process.argv[2];
await foto(D,960,480,.385,'canvas{transform:translate(12.5%,0) rotate(8deg) scale(1.04)}h1{inset:24px 34px!important;font-size:166px!important;justify-content:space-between!important}h1 span{font-variation-settings:"wdth" 78!important}.lide{display:none}',['dev-','second-','brain'],'capas/dev-second-brain.webp','88');
const og='h1{inset:36px 44px 130px!important}.lide{left:44px;bottom:30px;font-size:22px;width:660px}';
if(so!=='capa'){await foto(D,1200,630,.42,og,null,D+'og.jpg','86');await foto('en/projects/dev-second-brain/',1200,630,.42,og,null,D+'og-en.jpg','86')}
await b.close();srv.close();fs.rmSync(tmp,{recursive:true});
