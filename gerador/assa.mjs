// Roda pecas.js com as ferramentas de geometria reais e grava tudo pronto em pecas.gz (quantizado e reordenado para a placa)
import http from 'http';import fs from 'fs';import path from 'path';import zlib from 'zlib';import {fileURLToPath} from 'url';import {chromium} from 'playwright';
import {MeshoptEncoder} from 'meshoptimizer';await MeshoptEncoder.ready;
const aqui=path.dirname(fileURLToPath(import.meta.url)),site=path.join(aqui,'../site');
const srv=http.createServer((q,r)=>{const u=q.url;if(u==='/')return r.writeHead(200,{'content-type':'text/html'}).end('<html lang=pt>');
 let f=u==='/malha.js'?aqui+'/malha.js':u==='/cabeca.js'?aqui+'/cabeca.js':path.join(site,u);if(!fs.existsSync(f))return r.writeHead(404).end();r.writeHead(200,{'content-type':'text/javascript'}).end(fs.readFileSync(f))}).listen(0);
const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined}),p=await b.newPage();await p.goto(`http://localhost:${srv.address().port}/`);
const L=await p.evaluate(async()=>{globalThis.__saida=[];const{montar}=await import('/pecas.js');montar();return __saida.map(([n,g])=>[n,Array.from(g.index.array),Object.fromEntries(Object.entries(g.attributes).map(([k,a])=>{const o=[];for(let i=0;i<a.count;i++)for(let c=0;c<a.itemSize;c++)o.push(a.getComponent(i,c));return[k,o]}))])});
await b.close();srv.close();
const E=4,lim=(v,a,z)=>Math.max(a,Math.min(z,Math.round(v))),meta=[],pedacos=[];let at=0,va=0,vd=0;
// bytes altos e baixos separados: comprime bem melhor
const separa=a=>{const n=a.BYTES_PER_ELEMENT,b=new Uint8Array(a.buffer,a.byteOffset,a.byteLength),o=new Uint8Array(b.length),m=a.length;for(let i=0;i<m;i++)for(let k=0;k<n;k++)o[k*m+i]=b[i*n+k];return o};
const poe=x=>{const a=separa(x);const pad=(4-a.byteLength%4)%4;const o=at;pedacos.push(Buffer.from(a.buffer,a.byteOffset,a.byteLength),Buffer.alloc(pad));at+=a.byteLength+pad;return o};
const delta=(a,n)=>{const m=a.length/n,o=new a.constructor(a.length);for(let c=0;c<n;c++)for(let i=0;i<m;i++)o[c*m+i]=a[i*n+c]-(i?a[(i-1)*n+c]:0);return o};
for(const[nome,idx,A]of L){const nv=A.position.length/3;va+=nv;
 const q={p:[3,Int16Array.from(A.position,v=>{if(Math.abs(v)>E)throw Error('fora da escala '+v);return lim(v/E*32767,-32767,32767)})],n:[3,Int8Array.from(A.normal,v=>lim(v*127,-127,127))]};
 if(A.cor){q.c=[3,Uint8Array.from(A.cor,v=>lim(v*255,0,255))];q.d=[2,Uint8Array.from(A.dado,(v,i)=>i%2?v:lim(v*255,0,255))];q.u=[2,Uint16Array.from(A.uv,v=>lim(v*65535,0,65535))];q.w=[2,Uint16Array.from(A.prende,(v,i)=>i%2?lim(v*65535,0,65535):v)]}
 // só cabos usam uv nas malhas grandes; zerar o resto solda mais vértices
 if(q.u&&nv>600)for(let i=0;i<nv;i++){const t=q.d[1][i*2+1];if(t!==1&&t!==4)q.u[1][i*2]=q.u[1][i*2+1]=0;else q.u[1][i*2+1]=0}
 // solda vértices iguais e descarta triângulos sem área
 const mapa=new Map(),re=new Uint32Array(nv),orig=[];for(let i=0;i<nv;i++){let k='';for(const[s,a]of Object.values(q))for(let c=0;c<s;c++)k+=a[i*s+c]+',';let j=mapa.get(k);if(j===undefined){j=orig.length;mapa.set(k,j);orig.push(i)}re[i]=j}
 let I=[];for(let k=0;k<idx.length;k+=3){const[a,b,c]=[re[idx[k]],re[idx[k+1]],re[idx[k+2]]];if(a!==b&&b!==c&&a!==c)I.push(a,b,c)}
 I=Uint32Array.from(I);const[rm,un]=MeshoptEncoder.reorderMesh(I,true,false);vd+=un;
 const g={k:nome,v:un,i:I.length};let mn=[9,9,9],mx=[-9,-9,-9];
 for(const[k,[s,a]]of Object.entries(q)){const o=new a.constructor(un*s);orig.forEach((i,j)=>{const t=rm[j];if(t<un)for(let c=0;c<s;c++)o[t*s+c]=a[i*s+c]});
  if(k==='p')for(let i=0;i<o.length;i++){const v=o[i]/32767*E;mn[i%3]=Math.min(mn[i%3],v);mx[i%3]=Math.max(mx[i%3],v)}
  g[k]=poe(delta(o,s))}
 g.x=poe(delta(un>65535?I:Uint16Array.from(I),1));g.b=[...mn,...mx].map(v=>+v.toFixed(5));meta.push(g)}
const j=Buffer.from(JSON.stringify(meta)),h=Buffer.alloc(4);const J=Buffer.concat([j,Buffer.alloc((4-j.length%4)%4,32)]);h.writeUInt32LE(J.length);
const bruto=Buffer.concat([h,J,...pedacos]),gz=zlib.gzipSync(bruto,{level:9});fs.writeFileSync(site+'/pecas.gz',gz);
console.log(L.length,'malhas | vértices',va,'->',vd,'| índices',meta.reduce((s,m)=>s+m.i,0),'| bruto',bruto.length,'| gz',gz.length);
