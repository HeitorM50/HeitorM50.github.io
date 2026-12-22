// Peças 3D já prontas: posição, cor e índices vêm calculados de pecas.gz (ver gerador/assa.mjs).
// Aqui as funções de forma são vazias, só para pecas.js servir também ao gerador; cada geo() entrega a próxima malha do arquivo.
import * as T from './three.module.min.js';

let proximo=1;
export const novoId=()=>{proximo=proximo%254+1;return proximo};
// tipos de material lidos pelo shader
export const FOSCO=0,CABO=1,CROMO=2,LUZ=3,SINAL=4,VIDRO=5;
export const M=()=>null;
export const caixa=M,giro=M,cil=M,engrenagem=M,esfera=M,lamina=M,espiral=M;
export const sorte=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

const E=4; // escala da posição quantizada, igual à do shader
let fila=[];
export async function carregar(){
  const r=await fetch(new URL('pecas.gz',import.meta.url));if(!r.ok)throw Error('peças 3D não carregaram');
  const buf=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),n=new DataView(buf).getUint32(0,true),base=4+n;
  // desfaz a separação de bytes e as diferenças; s componentes no arquivo viram e na placa (múltiplo de 4 bytes)
  const le=(Tipo,at,m,s,e=s)=>{const o=new Tipo(m*e),k=Tipo.BYTES_PER_ELEMENT,t=m*s,b=new Uint8Array(buf,base+at,t*k);
    for(let c=0;c<s;c++){let v=0;const d=c*m;for(let i=0;i<m;i++){const j=d+i;v+=k===1?b[j]:k===2?b[j]|b[t+j]<<8:b[j]|b[t+j]<<8|b[2*t+j]<<16|b[3*t+j]<<24;o[i*e+c]=v}}return o};
  fila=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))).map(m=>{
    const g=new T.BufferGeometry(),a=(k,v,s,nz)=>g.setAttribute(k,new T.BufferAttribute(v,s,nz));
    a('position',le(Int16Array,m.p,m.v,3,4),4,true);a('normal',le(Int8Array,m.n,m.v,3,4),4,true);
    if(m.c!==undefined){a('cor',le(Uint8Array,m.c,m.v,3,4),4,true);a('dado',le(Uint8Array,m.d,m.v,2,4),4,false);a('uv',le(Uint16Array,m.u,m.v,2),2,true);a('prende',le(Uint16Array,m.w,m.v,2),2,false)}
    g.setIndex(new T.BufferAttribute(le(m.v>65535?Uint32Array:Uint16Array,m.x,m.i,1),1));
    g.boundingBox=new T.Box3(new T.Vector3(...m.b.slice(0,3)),new T.Vector3(...m.b.slice(3)));g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere());
    return[m.k,g]});
}
const tira=()=>fila.shift()[1];
export class Malha{add(){return this}cabo(){return this}geo(){return tira()}}
export function placas(){const o={};while(fila[0][0]){const[k,g]=fila.shift();o[k]=g}return o}
