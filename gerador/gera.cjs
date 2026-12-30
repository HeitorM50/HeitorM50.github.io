// Monta site/index.html (português) e site/en/index.html (inglês) a partir de base.html e dados.cjs: npm run gera
const fs=require('fs'),P=require('./dados.cjs'),SITE='https://heitorm50.github.io/';
const maior=s=>Math.max(...s.split(/[ -]/).map((k,i,a)=>k.length+(s.includes('-')&&i<a.length-1?1:0)));
const ics={lado:['lado','M4 12h15M12.5 5l7 7-7 7'],sai:['sai','M6 18L18 6M8 6h10v10'],baixo:['baixo','M12 4v15M5 12.5l7 7 7-7'],copia:['copia','M8 8h12v12H8zM4 15V4h11'],volta:['volta','M20 12H5M11.5 5l-7 7 7 7'],toca:['toca','M7 4.5v15l12-7.5z']};
const ic=k=>`<span class="ic" aria-hidden="true"><svg class="${ics[k][0]}" viewBox="0 0 24 24"><path d="${ics[k][1]}"${k==='toca'?' fill="currentColor"':''}/></svg></span>`;
const fora=u=>/^http|\.pdf$/.test(u)?' target="_blank" rel="noopener"':'';
const bt=(u,tx,k='lado',c='',x='')=>`<a class="bt${c}" href="${u}"${fora(u)}${x}><span class="tx">${tx}</span>${ic(k)}</a>`;
const botao=(tx,k,c)=>`<span class="bt${c}"><span class="tx">${tx}</span>${ic(k)}</span>`;
const link=(u,tx,x='')=>`<a href="${u}"${fora(u)}${x}>${tx}</a>`;
const cruz=[60,170,280,390,500].map(y=>[66,176,286,396,506,616].map(x=>`M${x} ${y}h28M${x+14} ${y-14}v28`).join('')).join('');

function pagina(l){
const T=s=>{const a=String(s).split('||');return a[l]??a[0]},outra=l?'/':'/en/';
const lingua=c=>`<a class="lingua${c}" href="${outra}" hreflang="${l?'pt-BR':'en'}" lang="${l?'pt-BR':'en'}">${l?'Português':'English'}</a>`;
const tec=p=>`<ul class="tec" aria-label="${T('Tecnologias||Technologies')}">${p.tec.split(', ').map(x=>`<li>${x}</li>`).join('')}</ul>`;
const gente=p=>`<ul class="gente" aria-label="${T('Contribuidores||Contributors')}">${p.gente.map(g=>{const m=g[0]==='+',n=T(m?g.slice(1):g);return`<li><i aria-hidden="true">${m?'+':n.split(' ').map(k=>k[0]).join('').slice(0,2).toUpperCase()}</i>${n}</li>`}).join('')}</ul>`;
const capa=(p,alt='',c='')=>`<img${c} src="/midia/capas/${p.id}.webp" alt="${alt}" width="960" height="600" loading="lazy" decoding="async">`;
const nome=p=>T(p.nome),n=s=>`style="--n:${maior(s)}"`,honra=p=>p.honra?`<p class="honra">${T(p.honra)}</p>`:'';
const caso=T('Ver estudo de caso||See case study');
const destaques=P.slice(0,6).map(p=>`   <article class="ficha"><h3 class="nome">${nome(p)}</h3>${capa(p,'',' class="so-parado"')}<div>${honra(p)}<p>${T(p.res)}</p>${tec(p)}${gente(p)}</div>${bt('#caso-'+p.id,caso,'lado','',` aria-label="${caso}: ${nome(p)}"`)}</article>`).join('\n')
 +`\n   <div class="resto"><h3 class="nome">${T(`E tem mais ${P.length-6} projetos||And ${P.length-6} more projects`)}</h3><p>${T('Cada caco é um projeto, com tecnologias, equipe e estudo de caso.||Every shard is a project, with technologies, team and case study.')}</p>${bt('#todos',T(`Ver os ${P.length} projetos||See all ${P.length} projects`))}</div>`;
const cats=[...new Set(P.map(p=>p.cat))];
const cards=P.map(p=>`   <li class="card" data-cat="${T(p.cat)}"><a href="#caso-${p.id}">${capa(p)}<span class="linha"><strong class="nome" ${n(nome(p))}>${nome(p)}</strong><span>${T(p.ano)}</span></span></a>${honra(p)}<p>${T(p.res)}</p>${tec(p)}${gente(p)}</li>`).join('\n');
const casos=P.map((p,i)=>{const x=P[(i+1)%P.length];return`  <article class="caso" id="caso-${p.id}" aria-labelledby="n-${p.id}">
   <header><p class="quando" data-chave="vertical">${T(p.cat)}, ${T(p.ano)}</p><h2 class="nome" id="n-${p.id}" tabindex="-1" ${n(nome(p))}>${nome(p)}</h2>${honra(p)}<p class="res">${T(p.res)}</p></header>
   <div class="vitrine">${capa(p,T(`Capa do projeto ||Cover of `)+nome(p))}</div>
   <div class="corpo"><div class="lado-a"><h3>${T('Feito com||Built with')}</h3>${tec(p)}<h3>${T('Feito por||Built by')}</h3>${gente(p)}${p.links.length?`<div class="acoes">${p.links.map(([t,u],k)=>bt(T(u),T(t),/youtu/.test(u)?'toca':'sai',k?' v':'')).join('')}</div>`:''}</div>
    <div class="texto">${p.txt.map(([t,c])=>`<h3 class="nome">${T(t)}</h3><p>${T(c)}</p>`).join('')}</div></div>${p.telas?`
   <div class="telas">${p.telas.map(([f,h,c,w=1100])=>`<figure><img src="/midia/telas/${f}.webp" alt="" width="${w}" height="${h}" loading="lazy" decoding="async"><figcaption>${T(c)}</figcaption></figure>`).join('')}</div>`:''}
   <div class="prova">${p.num?`<p><b class="nome" ${n(T(p.num).replace(/ /g,'_'))}>${T(p.num)}</b><span>${T(p.leg)}</span></p>`:''}<ol class="fluxo" aria-label="${T('Como funciona||How it works')}">${p.fluxo.map(f=>`<li>${T(f)}</li>`).join('')}</ol></div>
   <a class="prox" href="#caso-${x.id}">${capa(x)}<span>${T('Próximo projeto||Next project')}<strong class="nome" ${n(nome(x))}>${nome(x)}</strong></span></a>
  </article>`}).join('\n');
const area=`<div id="area">
 <div class="barra"><button type="button" class="bt v" id="volta"><span class="tx">${T('Voltar<span class="longo"> ao portfólio</span>||Back<span class="longo"> to portfolio</span>')}</span>${ic('volta')}</button><a href="#todos" class="para-todos">${T('Todos os projetos||All projects')}</a>${lingua('')}</div>
 <section id="todos" aria-labelledby="n-todos">
  <div class="cabeca"><h2 class="nome" id="n-todos" tabindex="-1">${P.length} ${T('projetos||projects')}</h2><div class="filtros" role="group" aria-label="${T('Filtrar projetos||Filter projects')}"><button type="button" aria-pressed="true" data-cat="">${T('Todos||All')} <b>${P.length}</b></button>${cats.map(c=>`<button type="button" aria-pressed="false" data-cat="${T(c)}">${T(c)} <b>${P.filter(p=>p.cat===c).length}</b></button>`).join('')}</div></div>
  <ul class="grade">
${cards}
  </ul>
 </section>
 <div id="casos">
${casos}
 </div>
</div>`;

const secs=[['inicio','Início||Home'],['sobre','Sobre||About'],['projetos','Projetos||Projects'],['experiencia','Carreira||Career'],['equipe','UnBaja'],['viagem','Atlanta'],['certificados','Certificados||Certificates'],['comunidade','Comunidade||Community'],['contato','Contato||Contact']];
const d=(...a)=>a.map(x=>`<span class="d" data-gl>${T(x)}</span>`).join(' ');
const foto=(f,alt,w,h)=>`<span class="foto"><img src="/midia/fotos/${f}-pb.webp" alt="${T(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"></span>`;
const placa=(f,alt,w,h)=>`<span class="foto gl2"><img data-chave="placa" data-ret="placa" src="/midia/fotos/${f}-pb.webp" alt="${T(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"></span>`;
const face=(svg,cls,q,h,marca,org,tx,num,leg)=>`<li class="face"><svg data-chave="${cls?'cruz':'bloco'}" class="bloco${cls}" viewBox="0 0 700 560" aria-hidden="true">${svg}</svg><span data-chave="vertical" class="quando">${T(q)}</span><h3 class="nome">${T(h)}</h3><div class="miolo"><div>${marca}<p><strong>${T(org)}</strong>${T(tx)}</p></div><p class="num"><b>${T(num)}</b><span>${T(leg)}</span></p></div></li>`;
const cert=(t,u,q)=>`<li><a href="${u}" target="_blank" rel="noopener"><span class="d" data-gl style="--n:${Math.max(24,T(t).length)}">${T(t)}</span><small>${T(q)}</small></a></li>`;
const selo=(f,t,q,u)=>`<li><a class="selo" href="${CR+u}" target="_blank" rel="noopener"><img src="/midia/selos/${f}.webp" alt="" width="560" height="560" loading="lazy" decoding="async"><strong>${t}</strong><span>${T(q)}</span><u>${T('Verificar no Credly||Verify on Credly')}</u></a></li>`;
const curso=(t,q,u)=>`<li><strong>${u?link(/^http/.test(u)?u:'/certificates/'+u+'.pdf',T(t)):T(t)}</strong><span>${T(q)}</span></li>`;
const cracha=(a,b,q,c)=>`<li class="cracha"><b class="nome">${T(a)}</b><strong>${T(b)}</strong><span>${T(q)}</span><p>${T(c)}</p></li>`;
const parada=(f,alt,w,h,t,c)=>`<figure>${foto(f,alt,w,h)}<figcaption><b class="nome">${T(t)}</b>${T(c)}</figcaption></figure>`;
// posição de cada cargo no eixo de jan. 2024 a dez. 2026
const AT={baja:[.056,1],mcti:[.5,.861],ic:[.861,1]};
const IG='https://www.instagram.com/software_craftsmanship/reel/',CR='https://www.credly.com/badges/';
// artigos: [data AAAA-MM, onde saiu, título, endereço]. A página mostra os 4 mais recentes; os outros abrem no botão
const AR='https://dwcorp.com.br/arandu/br/artigo/',ARTIGOS=[
['2026-11','IBM Community, em inglês||IBM Community','Como medimos o desperdício de contexto e erramos a hipótese||How we measured context waste and got the hypothesis wrong','https://community.ibm.com/community/user/blogs/heitor-macedo/2026/11/09/measuring-context-waste-in-ibm-bob'],
['2026-07','Arandu||Arandu, in Portuguese','Introdução a code katas||Introduction to code katas',AR+'introducao-a-code-katas'],
['2026-01','Arandu||Arandu, in Portuguese','Boas práticas de teste unitário||Unit testing best practices',AR+'boas-praticas-de-teste-unitario'],
['2025-05','Arandu||Arandu, in Portuguese','Ycatu, orquestração de pagamentos||Ycatu, payment orchestration',AR+'ycatu-orquestracao-de-pagamentos'],
].sort((a,b)=>b[0].localeCompare(a[0]));
const mes=d=>{const[a,m]=d.split('-');return T('jan. fev. mar. abr. mai. jun. jul. ago. set. out. nov. dez.||Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec').split(' ')[m-1]+' '+a};
const lista=v=>`<ul>${v.map(([d,o,t,u])=>`<li><a class="artigo" href="${u}" target="_blank" rel="noopener"><b class="nome">${T(t)}</b><span class="onde">${T(o)}<br>${mes(d)}</span>${botao(T('Ler||Read'),'sai',' p')}</a></li>`).join('')}</ul>`;
const corpo=`<nav class="guia" aria-label="${T('Seções||Sections')}"><button type="button" id="abre-guia" aria-expanded="false" aria-controls="lista-guia" aria-label="${T('Abrir menu de seções||Open section menu')}">${'<i></i>'.repeat(9)}</button>
 <ul id="lista-guia">${secs.map(([i,t])=>`<li><a href="#${i}">${T(t)}</a></li>`).join('')}<li>${lingua('')}</li></ul></nav>
<main>
<section id="inicio">
 <nav class="abertura" aria-label="${T('Atalhos||Shortcuts')}">${[1,2,3,7,8].map(i=>`<a href="#${secs[i][0]}">${T(secs[i][1])}</a>`).join('')}${lingua('')}</nav>
 <h1 data-chave="condensada">${d('Heitor','Ricardo')}</h1>
 <div class="pe">
  <p>${T('Engenharia de Software na UnB, em Brasília. Construo software, agentes de IA e telemetria embarcada onde cada decisão é testada e medida. <strong>Busco estágio em software e IA.</strong>||Software Engineering at the University of Brasília. I build software, AI agents and embedded telemetry where every decision is tested and measured. <strong>Looking for an internship in software and AI.</strong>')}</p>
  <div class="acoes">${bt('#projetos',T('Ver projetos||See projects'),'baixo')}${bt('#contato',T('Falar comigo||Contact me'),'lado',' v')}</div>
 </div>
</section>
<div data-chave="virada" class="virada" id="v1"></div>
<section id="sobre" class="lima">
 <div class="labirinto" data-lab></div>
 <h2>${d('Testar,||Test,','medir,||measure,','entregar||ship')}</h2>
 <div class="rosto"><div class="fixo"><img class="retrato so-parado" src="/midia/retrato-recorte.webp" alt="${T('Retrato de Heitor Ricardo||Portrait of Heitor Ricardo')}" width="1024" height="1024" loading="lazy" decoding="async">
  <div class="quadro"><p>${T('Sou o Heitor. Curso Engenharia de Software na UnB, em Brasília.||I am Heitor. I study Software Engineering at the University of Brasília (UnB).')}</p><p>${T('Quero levar LLMs e agentes para dentro de produtos reais e medir o que eles entregam.||I want to bring LLMs and agents into real products and measure what they deliver.')}</p></div>
  <ol class="quadro anos">
${[['Curso||Degree','Engenharia de Software, UnB||Software Engineering, UnB','Conclusão prevista para março de 2029.||Graduating in March 2029.'],['Código||Code','Python, TypeScript, C++ e Rust||Python, TypeScript, C++ and Rust',''],['Produto||Product','React, Node.js, FastAPI e PostgreSQL||React, Node.js, FastAPI and PostgreSQL','Com Docker e GitHub Actions.||With Docker and GitHub Actions.'],['Placa||Board','ESP32, Arduino e barramento CAN||ESP32, Arduino and CAN bus',''],['Inglês||English','Avançado||Advanced','']].map(([a,b,c])=>`   <li><b>${T(a)}</b><div><strong>${T(b)}</strong>${c?`<span>${T(c)}</span>`:''}</div></li>`).join('\n')}
  </ol>
 </div></div>
</section>
<section id="projetos">
 <h2>${d('Projetos||Projects')}</h2>
 <div class="palco"><div class="fixo"><p class="conta" data-chave="vertical" aria-hidden="true">${T('Destaque <b>1</b> de 6||Featured <b>1</b> of 6')}</p><span class="nomeia" aria-hidden="true"></span>
${destaques}
 </div></div>
</section>
<section id="experiencia"><div class="fixo"><div class="carreira"><h2><span class="d">${T('Minha carreira||My career')}</span></h2>
 <ol class="tempo">${[[AT.baja,'Líder de eletrônica||Electronics lead','UnBaja, desde mar. 2024||UnBaja, since Mar 2024','#4a5638'],[AT.mcti,'Product Owner Jr.','Ministério da Ciência e Tecnologia, jul. 2025 a jul. 2026||Ministry of Science and Technology, Jul 2025 to Jul 2026','var(--lima)'],[AT.ic,'Iniciação científica||Research at UnB','Universidade de Brasília, desde ago. 2026||University of Brasília, since Aug 2026','var(--claro)']].map(([[a,b],h,o,c],i)=>`<li${i===2?' class="fim-dir"':''} style="--a:${a};--b:${b};--cor:${c}"><b>${T(h)}</b><small>${T(o)}</small><i></i></li>`).join('')}<li class="anos-eixo" aria-hidden="true"><span>2024</span><span>2025</span><span>2026</span></li></ol></div>
 <div class="cresce" aria-hidden="true"></div><div class="trilho" aria-hidden="true"><b>${T('Minha carreira||My career')}</b><span>${[AT.baja,AT.mcti,AT.ic].map(([a,b])=>`<i style="--a:${a};--b:${b}"></i>`).join('')}</span></div><ol class="faces">${
face('<path d="M160-20V160H420V60H620V340H300V500H720"/>','','ago. 2026 até hoje||Aug 2026 to present','Iniciação científica||Research at UnB',`<img class="marca" src="/midia/marcas/unb.svg" alt="" width="1200" height="600">`,'Universidade de Brasília, pesquisador||University of Brasília, undergraduate researcher','Desenvolvo em C++ um modelo multicorpo de dinâmica veicular, visualizo em um sandbox no Godot e publico a documentação a cada sprint semanal.||I develop a multibody vehicle dynamics model in C++, visualize it in a Godot sandbox and publish the docs every weekly sprint.','C++','validação prevista contra o Project Chrono||validation against Project Chrono planned')}${
face('<path d="M700 40H360V200H560V400H200V260H60V520H420V640"/>','','jul. 2025 a jul. 2026||Jul 2025 to Jul 2026','Product Owner Jr.',`<img class="marca" src="/midia/marcas/mcti.png" alt="" width="760" height="189">`,'Ministério da Ciência, Tecnologia e Inovação, estágio||Ministry of Science, Technology and Innovation, Brazil, internship','Refinei regras de negócio e prioridades do NOVO SIGPLANI, plataforma do programa PADIS. Por iniciativa própria, criei um app que lê relatórios em PDF e gera planilhas validadas.||Refined business rules and priorities for NOVO SIGPLANI, the platform of the PADIS program. On my own initiative, built an app that reads PDF reports and generates validated spreadsheets.','Zero','transcrição manual dos relatórios||manual transcription of reports')}${
face(`<path d="${cruz}"/><path class="g" d="M430 90V470M240 280H620"/>`,' cruz','mar. 2024 até hoje||Mar 2024 to present','Líder de eletrônica||Electronics lead',`<img class="marca q" src="/midia/marcas/unbaja.png" alt="" width="240" height="240">`,'UnBaja, equipe Baja SAE da UnB||UnBaja, UnB\'s Baja SAE team','Coordeno quatro integrantes: tarefas, planejamento técnico e prestação de contas à universidade. Desenvolvi a telemetria do carro para o Baja SAE Nacional 2026.||I coordinate four members: tasks, technical planning and reporting to the university. I built the car\'s telemetry for the 2026 Baja SAE national competition.','4','nós trocando dados em tempo real por CAN||nodes exchanging data in real time over CAN')}</ol><div class="prisma" aria-hidden="true"></div></div></section>
<section id="equipe"><div class="fixo">
 <figure><img data-chave="reticula" data-ret="lima" src="/midia/fotos/equipe.webp" alt="${T('Protótipo Baja nº 54 da UnBaja na competição Baja SAE Brasil||UnBaja\'s Baja prototype no. 54 at the Baja SAE Brasil competition')}" width="640" height="640" loading="lazy" decoding="async"></figure>
 <div class="dito"><h2>${d('Código||Code meets','na lama||mud')}</h2>
 <p>${T('A UnBaja projeta e corre com um off-road feito por estudantes da UnB. Eu lidero a eletrônica: o piloto vê tudo no painel, em tempo real. O próximo passo é enviar os dados por Wi-Fi para uma API.||UnBaja designs and races an off-road car built by UnB students. I lead electronics: the driver sees everything on the dashboard, in real time. The next step is sending the data over Wi-Fi to an API.')}</p>
 <ol class="cadeia">${[['Sensores||Sensors','dois Arduinos||two Arduinos'],['Rede CAN||CAN bus','quatro nós||four nodes'],['ESP32','gateway'],['Display TFT||TFT display','para o piloto||for the driver']].map(([a,b])=>`<li><b>${T(a)}</b>${T(b)}</li>`).join('')}</ol></div>
</div></section>
<div data-chave="virada" class="virada" id="v5"></div>
<section id="viagem" class="lima"><div class="intro"><div class="escultura" data-esc data-chave="bruto"></div><h2>${d('Ganhamos||We won','a viagem||the trip')}</h2><p>${T('O Hindsight venceu o hackathon e nos levou a Atlanta: quatro dias de IBM TechXchange 2026, com labs e duas certificações.||Hindsight won the hackathon and took us to Atlanta: four days of IBM TechXchange 2026, with labs and two certifications.')}</p>${bt('https://www.linkedin.com/feed/update/urn:li:activity:7520461731668635648/',T('Ler o diário no LinkedIn||Read the diary on LinkedIn'),'sai',' p')}</div>
 <div class="corredor"><div class="fixo">${
parada('v1','A equipe OsBiruBob com o banner de vencedores do hackathon||Team OsBiruBob with the hackathon winners\' banner',800,1067,'Antes da viagem||Before the trip','A equipe OsBiruBob com o banner da vitória, na UnB Gama.||Team OsBiruBob with the winners\' banner, at UnB Gama.')}${
parada('v2','A equipe em frente às letras gigantes da IBM em Atlanta||The team in front of the giant IBM letters in Atlanta',720,960,'27 de outubro||October 27','Primeiro dia no centro de convenções.||First day at the convention center.')}${
parada('v3','Selfie da equipe com crachás no pavilhão do evento||Team selfie with badges in the event hall',960,720,'Labs da IBM||IBM labs','Um dia inteiro nos laboratórios.||A full day in the labs.')}${
parada('v4','A equipe sentada num banco no World of Coca-Cola||The team on a bench at the World of Coca-Cola',960,720,'28 de outubro||October 28','Sessões, networking e uma volta por Atlanta.||Sessions, networking and a stroll around Atlanta.')}${
parada('v5','Heitor e Philipe mostrando os crachás com o adesivo de certificado||Heitor and Philipe showing their badges with the certified sticker',960,720,'30 de outubro||October 30','Duas certificações IBM: Bob v2 Developer e AI v1.||Two IBM certifications: Bob v2 Developer and AI v1.')}${
parada('v6','A equipe em frente ao letreiro colorido de Atlanta||The team in front of the colorful Atlanta sign',960,720,'Despedida||Farewell','Fim de tarde no letreiro da cidade.||Late afternoon at the city sign.')}</div></div></section>
<section id="certificados">
 <h2>${d('Certificados||Certificates')}</h2>
 <ul class="cert">
  ${cert('Bob v2 Developer',CR+'53c438bf-46c1-45fe-a60f-ea814d571657','IBM Certified, Associate<br>out. 2026||IBM Certified, Associate<br>Oct 2026')}
  ${cert('Artificial Intelligence v1',CR+'e7a5e5f2-6e71-4ee6-9f79-500b8f5bac4b','IBM, Associate<br>out. 2026||IBM, Associate<br>Oct 2026')}
  ${cert('AI Agent Security','/certificates/ibm-skillsbuild-ai-agent-security.pdf','IBM SkillsBuild, 3 h<br>dez. 2026||IBM SkillsBuild, 3 h<br>Dec 2026')}
  ${cert('MCP: Advanced Topics','https://academy.claude.com/verify/c7008fa59eb55edc14e7f2894303ab54','Anthropic<br>dez. 2026||Anthropic<br>Dec 2026')}
  ${cert('Model Context Protocol','https://academy.claude.com/verify/4ad29ef77ff3baf5b0165e486f9db8de','Anthropic<br>dez. 2026||Anthropic<br>Dec 2026')}
  ${cert('LangGraph','/certificates/langchain-academy-langgraph.pdf','LangChain Academy<br>dez. 2026||LangChain Academy<br>Dec 2026')}
  ${cert('Fundamentals of Agents','/certificates/hugging-face-fundamentals-of-agents.webp','Hugging Face, unidade 1<br>dez. 2026||Hugging Face, Unit 1<br>Dec 2026')}
  ${cert('Claude Code in Action','https://verify.skilljar.com/c/oc6455uh8n8t','Anthropic<br>nov. 2026||Anthropic<br>Nov 2026')}
 </ul>
 <div class="mais"><h3 class="nome">${T('Selos oficiais da IBM||Official IBM badges')}</h3><ul class="selos">${selo('bob-advocate','IBM Bob Advocate 2026','Foco no IBM Bob, dez. 2026||Focused on IBM Bob, Dec 2026','4df9e131-1c3f-47ae-bb27-10ca5ca852a7')}${selo('advocate','IBM Advocate 2026','Contribuição contínua, dez. 2026||Sustained contribution, Dec 2026','d04c1441-9bcc-434a-8871-b88266cac956')}${selo('contributor','IBM Contributor 2026','Primeiras contribuições, nov. 2026||First contributions, Nov 2026','3b3b73b5-466d-47b9-9be7-7dffd2749161')}${selo('bob-v2','Bob v2 Developer','Certificação, out. 2026||Certification, Oct 2026','53c438bf-46c1-45fe-a60f-ea814d571657')}${selo('ai-v1','Artificial Intelligence v1','Certificação, out. 2026||Certification, Oct 2026','e7a5e5f2-6e71-4ee6-9f79-500b8f5bac4b')}</ul><h3 class="nome">${T('Cursos, hackathons e eventos||Courses, hackathons and events')}</h3><ul class="cursos">${[
['AI Agent Security, projeto prático||AI Agent Security, hands-on project','ProoV, dez. 2026||ProoV, Dec 2026','https://goproov.com/verify/09878336eb2047f96fb88a51a2acf545cd0cb42023567712f78356d4c2125582'],
['Agent Stack 48','lablab.ai, dez. 2026||lablab.ai, Dec 2026','agent-stack-48-hackathon'],
['Hacklab Glina 2026','Hackathon, dez. 2026||Hackathon, Dec 2026','hacklab-glina-2026-participacao'],
['Hacklab Glina 2026: formação||Hacklab Glina 2026: training','4 h, dez. 2026||4 h, Dec 2026','hacklab-glina-2026-formacao'],
['Hacklab Glina 2026: premiação||Hacklab Glina 2026: awards','Presença, dez. 2026||Attendance, Dec 2026','hacklab-glina-2026-premiacao'],
['Hackathon PMI-DF||PMI-DF Hackathon','11 h, set. 2026||11 h, Sep 2026','hackathon-pmi-df-2026'],
['IBM Dev Day: Bob in Action','IBM, ago. 2026||IBM, Aug 2026','ibm-dev-day-bob-in-action'],
['iFood CAMP','iFood','ifood-camp'],
['Aprendizado Profundo com PyTorch||Deep Learning with PyTorch','UnB, 8 h, set. 2026||UnB, 8 h, Sep 2026'],
['Código Seguro: da Ideia à Produção||Secure Code: From Idea to Production','UnB, 4 h, set. 2026||UnB, 4 h, Sep 2026'],
['XIV Maratona UnB de Programação||XIV UnB Programming Marathon','UnB, 8 h, set. 2026||UnB, 8 h, Sep 2026']].map(a=>curso(...a)).join('')}</ul></div>
</section>
<div data-chave="virada" class="virada" id="v3"></div>
<section id="comunidade" class="lima"><div class="cordoal"><div class="fixo">
 <svg id="cordoes" aria-hidden="true"></svg>
 <h2>${d('Comunidade||Community')}</h2>
 <ul class="crachas">${cracha('Venceu||Winner','IBM TechXchange 2026','Hackathon','1º lugar com o Hindsight, em equipe de cinco.||1st place with Hindsight, in a team of five.')}${cracha('Finalista||Finalist','Hack Brasil','São Paulo, dez. 2026||São Paulo, Dec 2026','Final na FMUSP, com o HumanoBill.||Final at FMUSP, with HumanoBill.')}${cracha('1º lugar||1st place','Hackathon PMI-DF||PMI-DF Hackathon','11 e 12 de set. 2026||Sep 11 and 12, 2026','Avaliação técnica da IBM, equipe Sleep 5.||IBM\'s technical review, team Sleep 5.')}${cracha('2º lugar||2nd place','Código Seguro||Secure Code','UnB, 22 de set. 2026||UnB, Sep 22, 2026','Dinâmica de cibersegurança, em grupo.||Cybersecurity team challenge.')}${cracha('Monitor||Mentor','Requisitos de Software||Software Requirements','UnB, 2026.2||UnB, 2026.2','Mentoria aos alunos da disciplina.||Teaching assistant, mentoring students.')}${cracha('Encontro||Meetup','IBM Z Watch Party','Brasília','IBM Z com a comunidade de tecnologia.||IBM Z with the tech community.')}</ul>
</div></div>
 <div class="mural">
  <figure class="tv"><img data-chave="reticula" data-ret="preto" src="/midia/fotos/entrevista.webp" alt="${T('Heitor em entrevista à UnBTV, com o microfone da emissora||Heitor being interviewed by UnBTV, with the channel\'s microphone')}" width="1000" height="545" loading="lazy" decoding="async"><figcaption><h3 class="nome">${T('Na UnBTV||On UnBTV')}</h3><p>${T('A TV da UnB contou a história da nossa vitória no hackathon da IBM. Dei entrevista junto com a equipe, em dezembro de 2026.||The University of Brasília\'s TV channel covered our win at the IBM hackathon. I was interviewed along with the team, in December 2026.')}</p>${bt('https://www.youtube.com/watch?v=8E3xc8nFaFg',T('Assistir||Watch, in Portuguese'),'toca',' p')}</figcaption></figure>
  <div class="eventos"><figure>${placa('e3','Grupo de participantes da IBM Z Watch Party reunido numa sala||Group of IBM Z Watch Party attendees gathered in a room',1100,734)}<figcaption><strong>IBM Z Watch Party</strong>${T('Encontro sobre IBM Z com a comunidade de tecnologia, em Brasília.||IBM Z meetup with the tech community, in Brasília.')}</figcaption></figure><figure>${foto('e1','Eduardo e Heitor em frente ao painel da final do Hack Brasil||Eduardo and Heitor in front of the Hack Brasil final banner',720,960)}<figcaption><strong>${T('Final do Hack Brasil||Hack Brasil final')}</strong>${T('Com o Eduardo Dal Pizzol na FMUSP, em 12 de dezembro de 2026.||With Eduardo Dal Pizzol at FMUSP, on December 12, 2026.')}</figcaption></figure><figure>${placa('e2','Os cinco integrantes da equipe Sleep 5 no Hackathon PMI-DF||The five members of team Sleep 5 at the PMI-DF Hackathon',960,720)}<figcaption><strong>${T('Hackathon PMI-DF||PMI-DF Hackathon')}</strong>${T('Equipe Sleep 5, 11 e 12 de setembro de 2026.||Team Sleep 5, September 11 and 12, 2026.')}</figcaption></figure><figure>${foto('e4','Grupo com medalhas no palco, sob aplausos, na premiação do Código Seguro||Group with medals on stage, being applauded, at the Secure Code award ceremony',720,959)}<figcaption><strong>${T('Código Seguro||Secure Code')}</strong>${T('2º lugar na dinâmica de cibersegurança, em grupo.||2nd place in the cybersecurity team challenge.')}</figcaption></figure></div>
  <div class="curtos"><div><h3 class="nome">${T('Meus vídeos||My videos')}</h3><p>${T('Três vídeos que gravei em Atlanta para a Software Craftsmanship Brasília, comunidade de que faço parte.||Three videos I recorded in Atlanta for Software Craftsmanship Brasília, a community I am part of. In Portuguese.')}</p></div>${[['v2','DfahpvTGha3',720,960,'De um hackathon ao IBM TechXchange||From a hackathon to IBM TechXchange'],['v3','DffCGbzCm5-',960,720,'Por que participar de uma comunidade||Why join a community'],['v5','Dfhm6I4CMag',960,720,'Labs práticos e certificação no evento||Hands-on labs and certification at the event']].map(([f,u,w,h,t])=>`<figure>${link(IG+u+'/',foto(f,'',w,h)+`<figcaption>${T(t)}${botao(T('Assistir||Watch'),'toca',' p')}</figcaption>`)}</figure>`).join('')}</div>
  <div class="artigos"><h3 class="nome">${T('Artigos||Articles')}</h3>${lista(ARTIGOS.slice(0,4))}${ARTIGOS.length>4?`<details><summary class="bt p"><span class="tx"><span class="mais-t">${T(`Ver mais ${ARTIGOS.length-4}||Show ${ARTIGOS.length-4} more`)}</span><span class="menos-t">${T('Mostrar menos||Show less')}</span></span>${ic('baixo')}</summary>${lista(ARTIGOS.slice(4))}</details>`:''}</div>
 </div></section>
<div data-chave="virada" class="virada" id="v4"></div>
<section id="contato">
 <h2>${d('Bora fazer||Let\'s work','junto?||together?')}</h2>
 <div class="fim">
  <div class="acoes boias"><button type="button" class="bt p" id="copiar"><span class="tx">heitorm50@gmail.com</span>${ic('copia')}</button>${bt('https://linkedin.com/in/heitor-ricardo','LinkedIn','sai',' p')}${bt('https://github.com/HeitorM50','GitHub','sai',' p')}${bt('/cv.pdf',T('Currículo||Résumé, in Portuguese'),'baixo',' p')}</div>
  <p><strong>${T('Busco estágio ou vaga em software e IA.||Looking for an internship or job in software and AI.')}</strong> ${T('Brasília, DF, ou remoto.||Brasília, Brazil, or remote.')}</p>
 </div>
</section>
</main>
${area}
`;
const desc=T('Engenharia de Software na UnB. Software, agentes de IA e telemetria embarcada. 1º lugar no hackathon IBM TechXchange 2026.||Software Engineering at the University of Brasília. Software, AI agents and embedded telemetry. 1st place, IBM TechXchange 2026 hackathon.');
const titulo=T('Heitor Ricardo, software e IA||Heitor Ricardo, software and AI'),cabeca=`<title>${titulo}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${SITE}${l?'en/':''}"><link rel="alternate" hreflang="pt-BR" href="${SITE}"><link rel="alternate" hreflang="en" href="${SITE}en/"><link rel="alternate" hreflang="x-default" href="${SITE}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Heitor Ricardo"><meta property="og:locale" content="${T('pt_BR||en_US')}"><meta property="og:url" content="${SITE}${l?'en/':''}"><meta property="og:title" content="${titulo}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${SITE}${T('og.jpg||og-en.jpg')}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${T('Heitor Ricardo em letras grandes, ao lado de uma gota de vidro com líquido verde-lima||Heitor Ricardo in large type, next to a glass drop filled with lime liquid')}"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Heitor Ricardo',url:SITE+(l?'en/':''),image:SITE+'retrato.webp',description:desc,affiliation:{'@type':'CollegeOrUniversity',name:'Universidade de Brasília'},address:{'@type':'PostalAddress',addressLocality:'Brasília',addressCountry:'BR'},knowsLanguage:['pt-BR','en'],sameAs:['https://github.com/HeitorM50','https://linkedin.com/in/heitor-ricardo',ARTIGOS[0][3]]})}</script>`;
let s=fs.readFileSync(__dirname+'/base.html','utf8');
for(const[k,v]of[['cabeca',cabeca],['corpo',corpo]]){const m=`<!-- ${k} -->`;if(!s.includes(m))throw Error('sem marca '+k);s=s.split(m).join(v)}
return s.replace(/⟦([^⟧]*?)\|\|([^⟧]*?)⟧/g,(_,a,b)=>l?b:a);
}
for(const[l,f]of[[0,'index.html'],[1,'en/index.html']]){const s=pagina(l);if(/\|\||⟦/.test(s.replace(/<script[^]*?<\/script>/g,'')))throw Error('texto sem traduzir em '+f);fs.writeFileSync(__dirname+'/../site/'+f,s);console.log(f,s.length)}
