// Fotografa a cena do Painel de Runs: a capa do projeto (site/capas) e as imagens sociais em português e inglês.
// uso: node gerador/capa-orca.mjs. Precisa do ImageMagick (magick) e de placa de vídeo.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import {execFileSync} from 'node:child_process';import {chromium} from 'playwright';
const site=path.resolve(import.meta.dirname,'../site'),tipo={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2','.webp':'image/webp'};let capa=false;
// na capa, o nome do projeto entra no lugar do título e a orca chega mais perto
const troca=[['[.49,.5,-.80,.36]','[.53,.74,-.84,.02]'],['mix(.15,2.05,q)','2.25'],['mix(.15,-.12,q)','.12'],['mix(-7.3,-5.15,q)','-4.75'],['prox=T+5.5;K=.001','']];
const srv=http.createServer((q,r)=>{let f=path.join(site,new URL(q.url,'http://x').pathname);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f+='/index.html';if(!fs.existsSync(f))return r.writeHead(404).end();let d=fs.readFileSync(f);
  if(capa&&f.endsWith('orca-painel-runs/cena.js')){d=String(d);for(const[a,b]of troca){if(!d.includes(a))throw Error('a cena mudou: '+a);d=d.replace(a,b)}}
  if(capa&&f.endsWith('.html'))d=String(d).replace('<span>Precisa</span> <span>de você</span>','<span>Painel</span> <span>de Runs</span>');
  r.writeHead(200,{'content-type':tipo[path.extname(f)]||'application/octet-stream'}).end(d)}).listen(0);
const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist']}),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'capa-'));
const foto=async(url,w,h,ato,esconde,saida,q)=>{const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});await p.goto(`http://localhost:${srv.address().port}/${url}`);await p.waitForSelector('html.gl');await p.addStyleTag({content:esconde+'{visibility:hidden!important}'});await p.waitForTimeout(3000);
  if(ato){await p.evaluate(a=>scrollTo({top:document.querySelector('#s'+a).offsetTop+innerHeight*.4,behavior:'instant'}),ato);await p.waitForTimeout(2600)}
  const t=path.join(tmp,'a.png');await p.screenshot({path:t});execFileSync('magick',[t,'-resize',`${w}x${h}`,'-quality',q,path.join(site,saida)]);await p.close()};
const D='projetos/orca-painel-runs/';
capa=true;await foto(D,960,480,3,'body>*:not(canvas):not(main),.corpo','capas/orca-painel-runs.webp','88');
capa=false;for(const[u,s]of[[D,'og.jpg'],['en/projects/orca-painel-runs/','og-en.jpg']])await foto(u,1200,630,0,'.topo,.corpo',D+s,'86');
await b.close();srv.close();fs.rmSync(tmp,{recursive:true});
