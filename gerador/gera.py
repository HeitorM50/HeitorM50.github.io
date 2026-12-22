# Gera site/index.html a partir do conteúdo real do portfólio v4, do currículo e dos repositórios.
import os,html as H
os.chdir(os.path.dirname(os.path.abspath(__file__)))
GH='https://github.com/'
lk=lambda t,u:f'<a href="{u}">{t}</a>' if u else ''
# id, peça, nome, imagem, alt, prêmio, texto, métricas, papel, ao vivo, código
P=[
('hindsight','Processador','Hindsight','hindsight.webp','Tela Compare do Hindsight com a redução de tokens e de custo entre as rodadas A e B','1º lugar no hackathon IBM TechXchange 2026','Encontra desperdício de contexto nas sessões do IBM Bob e compara o custo antes e depois de ajustar o agente.',[('−25,9%','overhead fixo de tokens'),('−19,7%','custo de API')],'Fiz o experimento A/B, a interface de comparação, três detectores e o deploy com CI. Equipe de cinco.','https://heitorm50.github.io/OsBiruBob/',GH+'HeitorM50/OsBiruBob'),
('krilltech','Olho','Krilltech','pmi-workspace.webp','Visão geral da carteira no workspace de crédito da Krilltech','1º lugar na avaliação técnica independente da IBM','Enxerga o risco antes da assinatura: reúne cliente, operação e evidências de crédito rural para apoiar a revisão humana. Demonstração com dados simulados.',[('1º lugar','no parecer técnico da IBM'),('5','pessoas na equipe Sleep 5')],'Concebi o produto e as regras de negócio, fiz o Product Model Canvas e o roteiro do pitch no Hackathon PMI-DF.','',GH+'guxvr/PMI-Sleep-5'),
('humanobill','Motor','HumanoBill','humanobill-capa.webp','Três telas do HumanoBill: entrada da fatura, análise e contestação pronta','Finalista do Hack Brasil 2026','Explica cada cobrança de uma fatura e prepara a contestação. A IA só lê; quem decide é um motor de regras em Rust.',[('24','regras com base legal'),('874','testes em Rust')],'Construção individual: produto, motor de regras, extração, API, front-end e deploy.','https://humanobill.vercel.app',GH+'HeitorM50/humanobill'),
('lina','Voz','Lina Responde','lina-chat.webp','Chat da Lina Responde citando o regulamento vigente','Hacklab Glina 2026','Responde a investidores com fontes vigentes na data da pergunta. Sem evidência, encaminha a dúvida para uma pessoa. Cenário fictício.',[('23/23','citações verificadas'),('15/15','no holdout congelado')],'Em equipe de três, cuidei da segurança da API, dos prompts, dos testes E2E e da acessibilidade.','https://lina-responde.vercel.app',GH+'Edupizzol/lina-responde'),
('crianex','Barramento','Crianex Hub','crianex.webp','Página inicial do Crianex Hub, plataforma da software house Crianex','Cliente real, em produção','Liga o que o cliente pede ao que o sistema faz: requisitos levantados com a software house viraram uma plataforma administrativa e uma vitrine bilíngue.',[('No ar','plataforma no Render'),('66','commits meus')],'Levantei requisitos com o cliente e implementei em equipe, sob FDD e Kanban: API, permissões, CI e testes.','https://crianex.onrender.com',GH+'mdsreq-fga-unb/REQ-2026.1-T02-Crianex-'),
('pibic','Amortecedor','PIBIC, dinâmica veicular','pibic.webp','Documentação das frentes de trabalho da pesquisa de dinâmica veicular','Iniciação científica na UnB','Simula como um veículo se move em terreno irregular: um modelo multicorpo em C++, validado contra o Project Chrono, com sandbox em Godot.',[('7','frentes mapeadas'),('5','já documentadas')],'Faço a pesquisa, a implementação e a documentação técnica, publicada a cada sprint.','https://interactivedynamics.github.io/heitor-docs/',''),
]
pecas=''
for i,(id,peca,nome,img,alt,pr,txt,ms,papel,live,src) in enumerate(P):
    pecas+=f'''<section class="peca{'' if i%2==0 else ' dir'}" id="{id}"{' data-fundo="azul"' if i==0 else ''}><div class="fixo"><article class="ficha"><div>
<figure><img src="{img}" alt="{alt}" loading="lazy" decoding="async"></figure><p class="premio">{pr}</p>
<div class="corpo"><p class="nome">{peca}</p><h2>{nome}</h2><p class="txt">{txt}</p>
<dl>{''.join(f'<div><dt>{b}</dt><dd>{a}</dd></div>' for a,b in ms)}</dl><p class="papel">{papel}</p><p class="links">{lk('Abrir projeto' if id!='pibic' else 'Ler a documentação',live)}{lk('Ver código',src)}</p></div></div></article></div></section>
'''
mapa=''.join(f'<a href="#{p[0]}">{p[1]}</a>' for p in P)
# hackathons entregues, resultado pendente
A=[
('SpendProof','Agent Stack 48, lablab.ai','spendproof-banner.webp','Capa do SpendProof com um recibo verificado','Agente e servidor MCP sobre gastos públicos dos EUA e do Brasil. Cada número sai com um recibo que qualquer um confere.','<button type="button" data-video="spendproof.mp4">Ver vídeo</button>'+lk('Abrir',"https://6biegq1di8ull55kn3mfm97pq.nativelyai.app")+lk('Código',GH+'Edupizzol/agent-stack-48')),
('Dark Factory','Dark Factory Hackathon, Starfield Labs e BAND','dark-factory.webp','Capa do time ChatBoys com quatro robôs numa linha de montagem','Uma fábrica de software com quatro agentes de IA: um coordena, um constrói, um testa e um otimiza. Uma mensagem por etapa, ninguém no meio.',lk('Ver vídeo','https://youtu.be/pjwZXA7IecE')),
('CounterSpec','Fireworks Ultra-fast Buildathon 2026','counterspec.webp','Capa do CounterSpec com duas leituras do mesmo requisito','Acha requisitos ambíguos, prova com um solver onde as leituras divergem, pergunta qual vale e exporta os testes.',lk('Código',GH+'Edupizzol/fireworks-buildathon')),
]
abertos=''.join(f'''<article class="cartao"><div><figure><img src="{i}" alt="{alt}" loading="lazy" decoding="async"></figure><div class="corpo"><h3>{n}</h3><p class="onde">{o}</p><p class="txt">{t}</p><p class="links">{l}</p></div></div></article>''' for n,o,i,alt,t,l in A)
# experiência: datas do currículo
E=[
('mcti','Product Owner Jr., estágio','Ministério da Ciência, Tecnologia e Inovação','jul. 2025 a jul. 2026',['Refinei regras de negócio e prioridades do NOVO SIGPLANI, plataforma do programa PADIS, nas cerimônias de Scrum.','Mapeei defeitos de um sistema em operação e os traduzi em pauta técnica com o Product Owner.','Por iniciativa própria, criei o ExtracaoRDA: um app em Python que lê relatórios em PDF e gera planilhas Excel validadas.'],'Zero','transcrição manual dos relatórios pela equipe'),
('pesquisa','Pesquisador, iniciação científica','Universidade de Brasília','ago. 2026 até hoje',['Desenvolvo em C++ um modelo multicorpo de dinâmica veicular.','Valido os resultados contra a engine de física Project Chrono e visualizo tudo num sandbox em Godot.','Publico a documentação técnica em Docusaurus a cada sprint semanal. A entrega prevista inclui um artigo.'],'C++','validado contra o Project Chrono'),
('lider','Líder de eletrônica, sistemas embarcados','UnBaja, equipe Baja SAE da UnB','mar. 2024 até hoje',['Coordeno quatro integrantes: distribuição de tarefas, planejamento técnico e prestação de contas à universidade.','Idealizei e desenvolvi a telemetria do carro para o Baja SAE Nacional 2026.','Cuidei da cadeia inteira: sensores, protocolo entre os nós, tratamento dos dados e interface de bordo.'],'4 nós','trocando dados em tempo real por CAN'),
]
exp=''
for i,(id,cargo,org,per,its,m,ml) in enumerate(E):
    exp+=f'''<section class="peca exp{'' if i%2==0 else ' dir'}" id="{id if i else 'experiencia'}"><div class="fixo"><article class="ficha larga"><div><p class="premio">Experiência<span>{per}</span></p><div class="corpo"><h2>{cargo}</h2><p class="org">{org}</p><ul>{''.join(f'<li>{t}</li>' for t in its)}</ul><dl><div><dt>{ml}</dt><dd>{m}</dd></div></dl></div></div></article></div></section>
'''
F=[('hindsight-equipe.webp','A equipe OsBiruBob com o banner de vencedores do hackathon','UnB Gama','A equipe OsBiruBob com o banner da vitória, antes da viagem.'),
('techxchange-dia-1.webp','A equipe em frente às letras gigantes da IBM em Atlanta','27 de outubro','Primeiro dia no centro de convenções.'),
('techxchange-dia-2-equipe.webp','Selfie da equipe com crachás no pavilhão do evento','27 de outubro','Um dia inteiro nos labs da IBM.'),
('techxchange-dia-3.webp','A equipe sentada num banco no World of Coca-Cola','28 de outubro','Sessões, networking e uma volta por Atlanta.'),
('techxchange-ultimo-dia.webp','Heitor e Philipe mostrando os crachás com o adesivo de certificado','30 de outubro','Duas certificações IBM: Bob v2 Developer e AI v1 Associate.'),
('techxchange-ultimo-dia-atlanta.webp','A equipe em frente ao letreiro colorido de Atlanta','Despedida','Fim de tarde no letreiro da cidade.')]
fotos=''.join(f'<figure><img src="{i}" alt="{a}" loading="lazy" decoding="async"><figcaption><b>{d}</b> {c}</figcaption></figure>' for i,a,d,c in F)
# gaveta: os 24 projetos. h hackathon, p pesquisa e faculdade, e embarcados, s pessoal, v processo seletivo
G=[
('Hindsight','h','2026','Diagnóstico e teste A/B de sessões de agentes de IA. 1º lugar no IBM TechXchange.','https://heitorm50.github.io/OsBiruBob/','HeitorM50/OsBiruBob'),
('Krilltech, PMI Sleep 5','h','2026','Workspace de análise de crédito rural. 1º lugar na avaliação técnica da IBM.','','guxvr/PMI-Sleep-5'),
('HumanoBill','h','2026','Lê a fatura, aponta cobrança indevida e escreve a contestação. Finalista do Hack Brasil.','https://humanobill.vercel.app','HeitorM50/humanobill'),
('SpendProof','h','2026','Servidor MCP com recibo verificável para cada número de gasto público.','https://6biegq1di8ull55kn3mfm97pq.nativelyai.app','Edupizzol/agent-stack-48'),
('Dark Factory','h','2026','Quatro agentes de IA que constroem um backend em quatro etapas, sem humano no meio.','https://youtu.be/pjwZXA7IecE',''),
('CounterSpec','h','2026','Encontra leituras ambíguas de um requisito e exporta testes de aceitação.','','Edupizzol/fireworks-buildathon'),
('Lina Responde','h','2026','Assistente de compliance que cita a fonte vigente ou chama uma pessoa.','https://lina-responde.vercel.app','Edupizzol/lina-responde'),
('Crianex Hub','p','2026','Plataforma e vitrine bilíngue para uma software house, em produção.','https://crianex.onrender.com','mdsreq-fga-unb/REQ-2026.1-T02-Crianex-'),
('PIBIC, dinâmica veicular','p','2026','Modelo multicorpo em C++ validado contra o Project Chrono.','https://interactivedynamics.github.io/heitor-docs/',''),
('CoOps','p','2025','Métricas de colaboração no GitHub. Pipeline de 4 h para 30 s.','https://unb-mds.github.io/2025-2-Squad-01/','unb-mds/2025-2-Squad-01'),
('UnBaja, telemetria embarcada','e','2024 a 2026','Quatro nós em barramento CAN até o display do piloto.','',''),
('baja-telemetry-api','e','2026','Guarda os dados do carro para análise depois de cada teste.','','UnBajaSAE/baja-telemetry-api'),
('ExtracaoRDA','s','2025','App desktop que transforma relatórios PADIS em planilhas validadas.','',''),
('dev-second-brain','s','2026','Servidor MCP local que recupera decisões passadas de projeto.','','HeitorM50/dev-second-brain'),
('OmaPkDex','s','2026','Companheiro virtual na barra do Omarchy que evolui com o uso de tokens.','','HeitorM50/omapkdex'),
('omarchy-gcal','s','2026','Google Calendar na barra do desktop, com cache offline e lembretes.','','HeitorM50/omarchy-gcal'),
('AlugaFacil','s','2026','Frota, disponibilidade e ciclo de aluguel para locadora de carros.','',''),
('Logos','v','2026','Central de incidentes para uma frota de 5.000 caminhões. Case da AutoU.','https://logos-incidentes.vercel.app','HeitorM50/logos-incidentes'),
('Loja Dev','v','2026','Loja de produtos digitais com Pix e proteção contra cobrança duplicada.','https://lojadev.duckdns.org','HeitorM50/loja-dev-juntosefaz'),
('BloodMNIST','p','2026','Regressão logística, CNN compacta e ResNet18 em células sanguíneas.','','HeitorM50/IA2-2026.2'),
('rbtree-db','p','2026','Banco chave-valor em Rust sobre árvore rubro-negra.','','eda2-2026/G18_Arvore_EDA2-2026.1'),
('Rusty Explorer','p','2026','Explorador de arquivos que compara algoritmos de ordenação e busca.','','eda2-2026/G18_Ordenacao_EDA2-2026.1'),
('Quadtree Compressor','p','2026','Compressor de imagens com quadtree e formato binário próprio.','','eda2-2026/G18_Busca_EDA2-2026.1'),
('CryptoArbitrageGraph','p','2026','Arbitragem triangular em cripto com Bellman-Ford.','','eda2-2026/G18_Grafos_EDA2-2026.1'),
]
N=len(G);assert N==24
FI=[('','Todos'),('h','Hackathons'),('p','Pesquisa e faculdade'),('e','Embarcados'),('s','Pessoais'),('v','Processos seletivos')]
filtros=''.join(f'<button type="button" data-f="{k}" aria-pressed="{"true" if not k else "false"}">{n} <span>{sum(1 for g in G if not k or g[1]==k)}</span></button>' for k,n in FI)
lista=''.join(f'<li data-c="{c}"><h3>{n}</h3><p>{t}</p><span class="ano">{a}</span><span class="links">{lk("Ver vídeo" if "youtu" in l else "Abrir",l)}{lk("Código",GH+s if s else "")}</span></li>' for n,c,a,t,l,s in G)
html=f'''<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>Heitor Ricardo | Software, IA e sistemas embarcados</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#ffffff"><meta name="description" content="Portfólio de Heitor Ricardo: 24 projetos de software, agentes de IA e sistemas embarcados, dentro de uma cabeça androide.">
<link rel="icon" type="image/svg+xml" href="favicon.svg">
<link rel="canonical" href="https://heitorm50.github.io/"><link rel="alternate" hreflang="pt-BR" href="https://heitorm50.github.io/"><link rel="alternate" hreflang="en" href="https://heitorm50.github.io/en/">
<meta property="og:type" content="website"><meta property="og:site_name" content="Heitor Ricardo"><meta property="og:locale" content="pt_BR"><meta property="og:url" content="https://heitorm50.github.io/"><meta property="og:title" content="Heitor Ricardo | Software, IA e sistemas embarcados"><meta property="og:description" content="24 projetos de software, agentes de IA e sistemas embarcados. 1º lugar no hackathon IBM TechXchange 2026."><meta property="og:image" content="https://heitorm50.github.io/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Cabeça androide aberta, com circuitos e cabos coloridos, entre as palavras Heitor e Ricardo"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="fontes/inter-tight.woff2" as="font" type="font/woff2" crossorigin><link rel="modulepreload" href="cena.js"><link rel="modulepreload" href="three.module.min.js"><link rel="modulepreload" href="three.core.min.js"><link rel="preload" href="pecas.gz" as="fetch" crossorigin>
<link rel="stylesheet" href="estilo.css"><noscript><style>#poster{{display:block;position:absolute;inset:0;margin:auto;height:100%;width:auto}}#cena,#guia,.filtros{{display:none}}.peca{{height:auto}}#abre,#inicio{{height:100svh}}</style></noscript></head>
<body><a class="pular" href="#hindsight">Pular para os projetos</a>
<header><a class="marca" href="#inicio">Heitor Ricardo</a><a class="idioma" href="en/" lang="en" hreflang="en" title="English"><span>English</span><span>EN</span></a><nav aria-label="Principal"><button id="abridor" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><svg viewBox="0 0 32 32" aria-hidden="true"><path d='M16 2C8 2 4 8 4 14v7c0 5 5 9 12 9s12-4 12-9v-7C28 8 24 2 16 2z' fill='#fff' stroke='#0b0b14' stroke-width='2'/><path d='M5 13h22v6c0 2-3 4-5 4H10c-2 0-5-2-5-4z' fill='#0b0b14'/><circle cx='11' cy='17' r='2.6' fill='#ff2a1c'/><circle cx='21' cy='17' r='2.6' fill='#ff2a1c'/></svg></button><div id="menu"><a class="volta" href="#inicio">Início</a><a href="#gaveta">{N} projetos</a><a href="#experiencia">Experiência</a><a href="#baja">Baja</a><a href="#atlanta">Atlanta</a><a href="#contato">Contato</a><a class="idioma" href="en/" lang="en" hreflang="en">English</a></div></nav></header>
<canvas id="cena" aria-hidden="true"></canvas>
<svg id="guia" aria-hidden="true"><path/><circle r="6"/></svg>
<main>
<section id="inicio"><div class="cartaz"><img id="poster" src="poster.webp" alt="">
<h1 aria-label="Heitor Ricardo"><span class="par" aria-hidden="true"><span>Heitor</span><span>Ricardo</span></span></h1>
<div class="par meio"><p>Engenharia de Software na UnB, em Brasília</p><p>1º lugar no IBM TechXchange 2026</p></div>
<div class="par pe"><p>Construo software, agentes de IA e telemetria embarcada onde cada decisão é testada e medida.</p><div class="acoes"><a class="bt" href="#abre">Abrir a cabeça</a><a class="bt dois" href="#contato">Falar comigo</a></div></div>
</div></section>
<section id="abre"><div class="fixo"><div><h2>Seis projetos em seis peças.</h2><p>Cada peça faz na máquina o que o projeto faz no mundo: o olho enxerga o risco, o motor aplica as regras, o amortecedor segura o terreno. Outros {N-len(P)} estão guardados na gaveta.</p><p class="links"><a href="#gaveta">Ir direto para os {N} projetos</a></p></div></div></section>
{pecas}<section id="aberto"><div class="fixo"><div class="cab"><h2>Entregues, esperando o resultado.</h2><p>Três hackathons de dezembro de 2026, em dupla com o Eduardo Dal Pizzol.</p></div><div class="cartoes">{abertos}</div></div></section>
{exp}<section id="baja" data-fundo="azul"><div class="fixo"><div class="col"><h2>No Baja, o código encontra a lama.</h2><p>A UnBaja projeta e corre com um off-road feito por estudantes da UnB. Eu lidero a eletrônica: quatro nós leem os sensores e o piloto vê tudo no painel, em tempo real.</p>
<ol class="can"><li><b>Sensores</b><span>dois Arduinos</span></li><li><b>Barramento CAN</b><span>quatro nós</span></li><li><b>ESP32</b><span>gateway</span></li><li><b>Display TFT</b><span>para o piloto</span></li></ol>
<figure class="foto"><img src="unbaja-prototipo.webp" alt="Protótipo Baja nº 54 da UnBaja na competição Baja SAE Brasil" loading="lazy" decoding="async"><figcaption>O nº 54 na competição Baja SAE Brasil. Próximo passo, em desenvolvimento: enviar os dados por Wi-Fi para uma API e analisar cada teste. <a href="{GH}UnBajaSAE/baja-telemetry-api">Ver a API</a></figcaption></figure></div></div></section>
<section id="atlanta"><div class="fixo"><div class="cab"><h2>O Hindsight nos levou a Atlanta.</h2><p>Vencemos o hackathon e o prêmio foi o IBM TechXchange 2026: quatro dias de conferência, labs e duas certificações.</p><p class="links"><a href="https://www.linkedin.com/feed/update/urn:li:activity:7520461731668635648/">Ler o diário no LinkedIn</a></p></div>
<div class="fotos" tabindex="0" role="region" aria-label="Fotos de Atlanta">{fotos}</div><div class="setas"><button type="button" data-anda="-1" aria-label="Foto anterior">←</button><button type="button" data-anda="1" aria-label="Próxima foto">→</button></div></div></section>
<section id="gaveta"><div class="dentro-g"><h2>A gaveta: todos os {N} projetos.</h2><div class="filtros" role="group" aria-label="Filtrar projetos">{filtros}</div><ul id="lista">{lista}</ul></div></section>
<section id="sobre" data-fundo="azul"><div class="fixo"><h2>Quem montou.</h2><div class="quem"><img src="retrato.webp" alt="Retrato de Heitor Ricardo" loading="lazy" decoding="async"><p>Curso Engenharia de Software na UnB, com conclusão prevista para março de 2029. Quero levar LLMs e agentes para dentro de produtos reais e medir o que eles entregam.</p></div>
<ul><li><b>Certificações</b><span>IBM Certified Bob v2 Developer e IBM Artificial Intelligence v1, ambas Associate.</span></li><li><b>Linguagens</b><span>Python, TypeScript, C++ e Rust.</span></li><li><b>Produto e dados</b><span>React, Node.js, FastAPI, PostgreSQL, Docker e GitHub Actions.</span></li><li><b>Embarcados</b><span>ESP32, Arduino e barramento CAN.</span></li><li><b>Inglês</b><span>Avançado.</span></li></ul></div></section>
<section id="contato" data-fundo="azul"><div class="fixo"><h2>Busco estágio ou vaga em software e IA.</h2><p>Brasília, DF, ou remoto.</p><p><a class="mail" href="mailto:heitorm50@gmail.com">heitorm50@gmail.com</a></p><div class="acoes"><a class="bt" href="https://linkedin.com/in/heitor-ricardo">LinkedIn</a><a class="bt" href="https://github.com/HeitorM50">GitHub</a><a class="bt" href="cv.pdf">Currículo em PDF</a></div></div></section>
</main>
<nav id="mapa" aria-label="Peças">{mapa}</nav>
<dialog id="cinema" aria-label="Vídeo do projeto"><video controls playsinline preload="none"></video><button type="button">Fechar</button></dialog>
<script>{{
const r=document.documentElement,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],y=s=>$(s).getBoundingClientRect().top;
const f=()=>{{r.classList.toggle('dentro',y('#abre')<innerHeight*.7);r.classList.toggle('percurso',y('#hindsight')<innerHeight*.4&&y('#aberto')>innerHeight*.95)}};addEventListener('scroll',f,{{passive:true}});f();
// trocar de idioma mantém a seção em que a pessoa está
$$('.idioma').forEach(li=>{{const lh=li.getAttribute('href');li.addEventListener('click',()=>{{const s=$$('main>section').filter(e=>e.getBoundingClientRect().top<innerHeight*.5).pop();li.href=lh+(s&&s.id!=='inicio'?'#'+s.id:'')}})}});
// menu recolhido num símbolo: abre com o mouse, com toque e com o teclado
const nav=$('header nav'),ab=$('#abridor');let sai;const abre=v=>{{clearTimeout(sai);nav.classList.toggle('aberto',v);ab.setAttribute('aria-expanded',v)}};
nav.addEventListener('pointerenter',e=>{{if(e.pointerType==='mouse')abre(true)}});nav.addEventListener('pointerleave',e=>{{if(e.pointerType==='mouse')sai=setTimeout(abre,220,false)}});
ab.addEventListener('click',e=>abre(e.pointerType==='mouse'||!nav.classList.contains('aberto')));
$('#menu').addEventListener('click',e=>{{if(e.target.closest('a'))abre(false)}});
nav.addEventListener('focusout',e=>{{if(e.relatedTarget&&!nav.contains(e.relatedTarget))abre(false)}});
addEventListener('keydown',e=>{{if(e.key==='Escape'&&nav.classList.contains('aberto')){{abre(false);ab.focus()}}}});addEventListener('pointerdown',e=>{{if(!nav.contains(e.target))abre(false)}});
$$('.filtros button').forEach(b=>b.addEventListener('click',()=>{{$$('.filtros button').forEach(o=>o.setAttribute('aria-pressed',o===b));$$('#lista li').forEach(l=>l.hidden=!!b.dataset.f&&l.dataset.c!==b.dataset.f)}}));
$$('[data-anda]').forEach(b=>b.addEventListener('click',()=>$('.fotos').scrollBy({{left:b.dataset.anda*$('.fotos figure').offsetWidth*1.05,behavior:'smooth'}})));
const d=$('#cinema'),v=d.querySelector('video');$$('[data-video]').forEach(b=>b.addEventListener('click',()=>{{v.src=b.dataset.video;d.showModal();v.play().catch(()=>{{}})}}));
d.querySelector('button').addEventListener('click',()=>d.close());d.addEventListener('close',()=>v.pause());d.addEventListener('click',e=>{{if(e.target===d)d.close()}});
}}</script>
<script type="module" src="cena.js"></script>
</body></html>'''
open('../site/index.html','w').write(html)
from ingles import traduz
en=traduz(html);os.makedirs('../site/en',exist_ok=True);open('../site/en/index.html','w').write(en)
