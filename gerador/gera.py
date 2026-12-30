# Gera site/index.html a partir do conteúdo real do portfólio v4, do currículo e dos repositórios.
import os,html as H
os.chdir(os.path.dirname(os.path.abspath(__file__)))
GH='https://github.com/'
lk=lambda t,u:f'<a href="{u}">{t}</a>' if u else ''
CASO={'hindsight':'projetos/hindsight/','humanobill':'projetos/humanobill/','lina':'projetos/lina-responde/'}
ARTIGO='https://community.ibm.com/community/user/blogs/heitor-macedo/2026/11/09/measuring-context-waste-in-ibm-bob'
# id, peça, nome, imagem, alt, prêmio, texto, métricas, papel, ao vivo, código
P=[
('hindsight','Processador','Hindsight','hindsight.webp','Tela Compare do Hindsight com a redução de tokens e de custo entre as rodadas A e B','1º lugar no hackathon IBM TechXchange 2026','Encontra desperdício de contexto nas sessões do IBM Bob e compara o custo antes e depois de ajustar o agente.',[('−25,9%','overhead fixo de tokens'),('−19,7%','custo de API')],'Fiz o experimento A/B, a interface de comparação, três detectores e o deploy com CI. Equipe de cinco.','https://heitorm50.github.io/OsBiruBob/',GH+'HeitorM50/OsBiruBob'),
('krilltech','Olho','Krilltech','pmi-workspace.webp','Visão geral da carteira no workspace de crédito da Krilltech','1º lugar na avaliação técnica independente da IBM','Enxerga o risco antes da assinatura: reúne cliente, operação e evidências de crédito rural para apoiar a revisão humana. Demonstração com dados simulados.',[('1º lugar','no parecer técnico da IBM'),('5','pessoas na equipe Sleep 5')],'Concebi o produto e as regras de negócio, fiz o Product Model Canvas e o roteiro do pitch no Hackathon PMI-DF.','',GH+'guxvr/PMI-Sleep-5'),
('humanobill','Motor','HumanoBill','humanobill-capa.webp','Três telas do HumanoBill: entrada da fatura, análise e contestação pronta','Finalista do Hack Brasil 2026','Explica cada cobrança de uma fatura e prepara a contestação. A IA só lê; quem decide é um motor em Rust, com 24 regras e 874 testes.',[('9,5/10','no código, por jurados de IA'),('9,1/10','no produto no ar')],'Construção individual, do produto ao deploy. Na final, o Eduardo Dal Pizzol entrou no time e apresentou comigo.','https://humanobill.vercel.app',GH+'HeitorM50/humanobill'),
('lina','Voz','Lina Responde','lina-chat.webp','Chat da Lina Responde citando o regulamento vigente','Hacklab Glina 2026','Responde a investidores com fontes vigentes na data da pergunta. Sem evidência, encaminha a dúvida para uma pessoa. Cenário fictício.',[('23/23','citações verificadas'),('15/15','no holdout congelado')],'Em equipe de três, cuidei da segurança da API, dos prompts, dos testes E2E e da acessibilidade.','https://lina-responde.vercel.app',GH+'Edupizzol/lina-responde'),
('crianex','Barramento','Crianex Hub','crianex.webp','Página inicial do Crianex Hub, plataforma da software house Crianex','Cliente real, em produção','Liga o que o cliente pede ao que o sistema faz: requisitos levantados com a software house viraram uma plataforma administrativa e uma vitrine bilíngue.',[('No ar','plataforma no Render'),('66','commits meus')],'Levantei requisitos com o cliente e implementei em equipe, sob FDD e Kanban: API, permissões, CI e testes. O servidor leva uns 15 segundos para acordar.','https://crianex.onrender.com',GH+'mdsreq-fga-unb/REQ-2026.1-T02-Crianex-'),
('pibic','Amortecedor','PIBIC, dinâmica veicular','pibic.webp','Documentação das frentes de trabalho da pesquisa de dinâmica veicular','Iniciação científica na UnB','Simula como um veículo se move em terreno irregular: um modelo multicorpo em C++, validado contra o Project Chrono, com sandbox em Godot.',[('7','frentes mapeadas'),('5','já documentadas')],'Faço a pesquisa, a implementação e a documentação técnica, publicada a cada sprint.','https://interactivedynamics.github.io/heitor-docs/',''),
]
pecas=''
for i,(id,peca,nome,img,alt,pr,txt,ms,papel,live,src) in enumerate(P):
    pecas+=f'''<section class="peca{'' if i%2==0 else ' dir'}" id="{id}"{' data-fundo="azul"' if i==0 else ''}><div class="fixo"><article class="ficha"><div>
<figure><img src="{img}" alt="{alt}" loading="lazy" decoding="async"></figure><p class="premio">{pr}</p>
<div class="corpo"><p class="nome">{peca}</p><h2>{nome}</h2><p class="txt">{txt}</p>
<dl>{''.join(f'<div><dt>{b}</dt><dd>{a}</dd></div>' for a,b in ms)}</dl><p class="papel">{papel}</p><p class="links">{lk('Ler o caso',CASO.get(id))}{lk('Abrir' if id!='pibic' else 'Ler a documentação',live)}{lk('Código',src)}{lk('Artigo',ARTIGO if id=='hindsight' else '')}</p></div></div></article></div></section>
'''
mapa=''.join(f'<a href="#{p[0]}">{p[1]}</a>' for p in P)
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
# gaveta: os 26 projetos, cada um com a capa em site/capas. h hackathon, p pesquisa e faculdade, e embarcados, s pessoal, v processo seletivo
G=[
('hindsight','Hindsight','h','2026','Diagnóstico e teste A/B de sessões de agentes de IA. 1º lugar no IBM TechXchange.','https://heitorm50.github.io/OsBiruBob/','HeitorM50/OsBiruBob'),
('krilltech','Krilltech, PMI Sleep 5','h','2026','Workspace de análise de crédito rural. 1º lugar na avaliação técnica da IBM.','','guxvr/PMI-Sleep-5'),
('humanobill','HumanoBill','h','2026','Lê a fatura, aponta cobrança indevida e escreve a contestação. Finalista do Hack Brasil.','https://humanobill.vercel.app','HeitorM50/humanobill'),
('spendproof','SpendProof','h','2026','Servidor MCP com recibo verificável para cada número de gasto público.','https://6biegq1di8ull55kn3mfm97pq.nativelyai.app','Edupizzol/agent-stack-48'),
('dark-factory','Dark Factory','h','2026','Quatro agentes de IA que constroem um backend em quatro etapas, sem humano no meio.','https://youtu.be/pjwZXA7IecE',''),
('counterspec','CounterSpec','h','2026','Encontra leituras ambíguas de um requisito e exporta testes de aceitação.','','Edupizzol/fireworks-buildathon'),
('lina-responde','Lina Responde','h','2026','Assistente de compliance que cita a fonte vigente ou chama uma pessoa.','https://lina-responde.vercel.app','Edupizzol/lina-responde'),
('crianex','Crianex Hub','p','2026','Plataforma e vitrine bilíngue para uma software house, em produção. Leva uns 15 s para abrir.','https://crianex.onrender.com','mdsreq-fga-unb/REQ-2026.1-T02-Crianex-'),
('pibic','PIBIC, dinâmica veicular','p','2026','Modelo multicorpo em C++ validado contra o Project Chrono.','https://interactivedynamics.github.io/heitor-docs/',''),
('coops','CoOps','p','2025','Métricas de colaboração no GitHub. Pipeline de 4 h para 30 s.','https://unb-mds.github.io/2025-2-Squad-01/','unb-mds/2025-2-Squad-01'),
('unbaja','UnBaja, telemetria embarcada','e','2024 a 2026','Quatro nós em barramento CAN até o display do piloto.','',''),
('baja-api','baja-telemetry-api','e','2026','Guarda os dados do carro para análise depois de cada teste.','','UnBajaSAE/baja-telemetry-api'),
('fechadura','Fechadura eletrônica FR 201','e','2026','Trava com ESP32 e FreeRTOS que abre por PIN, RFID ou celular, via MQTT. Equipe de quatro.','https://youtu.be/8kNZCT5uKKQ',''),
('extracao-rda','ExtracaoRDA','s','2025','App desktop que transforma relatórios PADIS em planilhas validadas.','',''),
('orca-painel-runs','Painel de Runs','s','2026','Acompanha ao vivo a orquestração de agentes de IA no Orca e avisa quando um deles precisa de você.','projetos/orca-painel-runs/','HeitorM50/orca-painel-runs'),
('dev-second-brain','dev-second-brain','s','2026','Servidor MCP local que recupera decisões passadas de projeto.','projetos/dev-second-brain/','HeitorM50/dev-second-brain'),
('omapkdex','OmaPkDex','s','2026','Companheiro virtual na barra do Omarchy que evolui com o uso de tokens.','','HeitorM50/omapkdex'),
('omarchy-gcal','omarchy-gcal','s','2026','Google Calendar na barra do desktop, com cache offline e lembretes.','','HeitorM50/omarchy-gcal'),
('alugafacil','AlugaFacil','s','2026','Frota, disponibilidade e ciclo de aluguel para locadora de carros.','',''),
('logos','Logos','v','2026','Central de incidentes para uma frota de 5.000 caminhões. Case da AutoU.','https://logos-incidentes.vercel.app','HeitorM50/logos-incidentes'),
('loja-dev','Loja Dev','v','2026','Loja de produtos digitais com Pix e proteção contra cobrança duplicada.','https://lojadev.duckdns.org','HeitorM50/loja-dev-juntosefaz'),
('bloodmnist','BloodMNIST','p','2026','Regressão logística, CNN compacta e ResNet18 em células sanguíneas.','','HeitorM50/IA2-2026.2'),
('rbtree-db','rbtree-db','p','2026','Banco chave-valor em Rust sobre árvore rubro-negra.','','eda2-2026/G18_Arvore_EDA2-2026.1'),
('rusty-explorer','Rusty Explorer','p','2026','Explorador de arquivos que compara algoritmos de ordenação e busca.','','eda2-2026/G18_Ordenacao_EDA2-2026.1'),
('quadtree','Quadtree Compressor','p','2026','Compressor de imagens com quadtree e formato binário próprio.','','eda2-2026/G18_Busca_EDA2-2026.1'),
('crypto-arbitrage','CryptoArbitrageGraph','p','2026','Arbitragem triangular em cripto com Bellman-Ford.','','eda2-2026/G18_Grafos_EDA2-2026.1'),
]
N=len(G);assert N==26
VIDEO='<button type="button" data-video="spendproof.mp4">Ver vídeo</button>'
FI=[('','Todos'),('h','Hackathons'),('p','Pesquisa e faculdade'),('e','Embarcados'),('s','Pessoais'),('v','Processos seletivos')]
filtros=''.join(f'<button type="button" data-f="{k}" aria-pressed="{"true" if not k else "false"}">{n} <span>{sum(1 for g in G if not k or g[2]==k)}</span></button>' for k,n in FI)
lista=''.join(f'<li data-c="{c}"><img src="capas/{capa}.webp" alt="" width="960" height="480" loading="lazy" decoding="async"><h3>{lk(n,l) if l.startswith("projetos/") else n}</h3><p>{t}</p><span class="ano">{a}</span><span class="links">{VIDEO if n=="SpendProof" else ""}{lk("Ver vídeo" if "youtu" in l else "Abrir",l)}{lk("Código",GH+s if s else "")}</span></li>' for capa,n,c,a,t,l,s in G)
# comunidade: imagem, descrição, título, texto
M=[('hackbrasil-final.webp','Eduardo e Heitor em frente ao painel da final do Hack Brasil','Final do Hack Brasil','Com o Eduardo Dal Pizzol na FMUSP, em São Paulo, em 12 de dezembro de 2026.'),
('pmi-equipe.webp','Os cinco integrantes da equipe Sleep 5 no Hackathon PMI-DF','Hackathon PMI-DF','Equipe Sleep 5, 11 e 12 de setembro de 2026. 1º lugar na avaliação técnica da IBM.'),
('ibmz-watch-party.webp','Grupo de participantes da IBM Z Watch Party reunido numa sala','IBM Z Watch Party','Encontro sobre IBM Z com a comunidade de tecnologia, em Brasília.')]
mural=''.join(f'<figure><img src="{i}" alt="{a}" loading="lazy" decoding="async"><figcaption><b>{t}</b> {x}</figcaption></figure>' for i,a,t,x in M)
# fotos da dinâmica de cibersegurança: imagem, descrição, largura, altura
CS=[('codigo-seguro-premiacao.webp','Grupo com medalhas no palco, sob aplausos, na premiação do Código Seguro',800,1066),
('codigo-seguro-equipe.webp','Equipe trabalhando nos computadores do laboratório durante o Código Seguro',800,1067),
('codigo-seguro-turma.webp','Selfie com todos os participantes do Código Seguro reunidos no laboratório',1280,960)]
trio=''.join(f'<img src="{i}" alt="{a}" width="{w}" height="{h}" loading="lazy" decoding="async">' for i,a,w,h in CS)
IG='https://www.instagram.com/software_craftsmanship/reel/'
reels=''.join(f'<li><a href="{IG}{c}/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l15 9-15 9z"/></svg><span>{t}</span></a></li>' for c,t in [('DfahpvTGha3','De um hackathon ao IBM TechXchange'),('DffCGbzCm5-','Por que participar de uma comunidade'),('Dfhm6I4CMag','Labs práticos e certificação no evento')])
# certificações: as datas são dos documentos; PDF da UnB mostra o CPF e não vai ao ar
CR=[('IBM','Bob v2 Developer','IBM Certified, nível Associate','out. 2026','Verificar no Credly','https://www.credly.com/badges/53c438bf-46c1-45fe-a60f-ea814d571657'),
('IBM','Artificial Intelligence v1','IBM, nível Associate','out. 2026','Verificar no Credly','https://www.credly.com/badges/e7a5e5f2-6e71-4ee6-9f79-500b8f5bac4b')]
crachas=''.join(f'<article class="cracha"><div><p class="faixa"><b>{o}</b><span>{d}</span></p><h3>{n}</h3><p>{t}</p><a class="bt" href="{u}">{v}</a></div></article>' for o,n,t,d,v,u in CR)
PP=[('AI Agent Security &amp; Prompt Injection with IBM Bob','IBM SkillsBuild, curso de 3 horas','dez. 2026','Ver certificado','certificates/ibm-skillsbuild-ai-agent-security.pdf'),
('AI Agent Security &amp; Prompt Injection with IBM','ProoV, projeto prático do curso','dez. 2026','Verificar','https://goproov.com/verify/09878336eb2047f96fb88a51a2acf545cd0cb42023567712f78356d4c2125582'),
('Introduction to Model Context Protocol','Anthropic, curso','dez. 2026','Verificar','https://academy.claude.com/verify/4ad29ef77ff3baf5b0165e486f9db8de'),
('Claude Code in Action','Anthropic, curso','nov. 2026','Verificar','https://verify.skilljar.com/c/oc6455uh8n8t'),
('Agent Stack 48','lablab.ai, hackathon','dez. 2026','Ver certificado','certificates/agent-stack-48-hackathon.pdf'),
('Hacklab Glina 2026','Glina, hackathon','dez. 2026','Ver certificado','certificates/hacklab-glina-2026-participacao.pdf'),
('Hacklab Glina 2026: formação','Glina, curso de 4 horas','dez. 2026','Ver certificado','certificates/hacklab-glina-2026-formacao.pdf'),
('Hacklab Glina 2026: cerimônia de premiação','Glina, presença','dez. 2026','Ver certificado','certificates/hacklab-glina-2026-premiacao.pdf'),
('Hackathon PMI-DF','Student Club do PMI-DF, 11 horas','set. 2026','Ver certificado','certificates/hackathon-pmi-df-2026.pdf'),
('IBM Dev Day: Bob in Action','IBM, participação','ago. 2026','Ver certificado','certificates/ibm-dev-day-bob-in-action.pdf'),
('iFood CAMP','iFood, participação','','Ver certificado','certificates/ifood-camp.pdf'),
('Introdução ao Aprendizado Profundo com PyTorch','UnB, extensão, 8 horas','set. 2026','',''),
('Código Seguro: da Ideia à Produção','UnB, extensão, 4 horas. 2º lugar na dinâmica','set. 2026','',''),
('XIV Maratona UnB de Programação','UnB, extensão, 8 horas','set. 2026','','')]
# selos da IBM por contribuir com a comunidade: não são certificações, e o Heitor não é IBM Champion
SE=[('IBM Bob Advocate 2026','IBM, foco no IBM Bob','dez. 2026','Verificar','https://www.credly.com/badges/4df9e131-1c3f-47ae-bb27-10ca5ca852a7'),
('IBM Advocate 2026','IBM, contribuição contínua','dez. 2026','Verificar','https://www.credly.com/badges/d04c1441-9bcc-434a-8871-b88266cac956'),
('IBM Contributor 2026','IBM, primeiras contribuições','nov. 2026','Verificar','https://www.credly.com/badges/3b3b73b5-466d-47b9-9be7-7dffd2749161')]
papeis,selos=[''.join(f'<li><b>{n}</b><span>{o}</span><span>{d}</span>{lk(v,u)}</li>' for n,o,d,v,u in q) for q in(PP,SE)]
html=f'''<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>Heitor Ricardo | Software, IA e sistemas embarcados</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#ffffff"><meta name="description" content="Portfólio de Heitor Ricardo: 26 projetos de software, agentes de IA e sistemas embarcados, dentro de uma cabeça androide.">
<link rel="icon" type="image/svg+xml" href="favicon.svg">
<link rel="canonical" href="https://heitorm50.github.io/"><link rel="alternate" hreflang="pt-BR" href="https://heitorm50.github.io/"><link rel="alternate" hreflang="en" href="https://heitorm50.github.io/en/">
<meta property="og:type" content="website"><meta property="og:site_name" content="Heitor Ricardo"><meta property="og:locale" content="pt_BR"><meta property="og:url" content="https://heitorm50.github.io/"><meta property="og:title" content="Heitor Ricardo | Software, IA e sistemas embarcados"><meta property="og:description" content="26 projetos de software, agentes de IA e sistemas embarcados. 1º lugar no hackathon IBM TechXchange 2026."><meta property="og:image" content="https://heitorm50.github.io/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Cabeça androide aberta, com circuitos e cabos coloridos, entre as palavras Heitor e Ricardo"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="fontes/inter-tight.woff2" as="font" type="font/woff2" crossorigin><link rel="modulepreload" href="cena.js"><link rel="modulepreload" href="three.module.min.js"><link rel="modulepreload" href="three.core.min.js"><link rel="preload" href="pecas.gz" as="fetch" crossorigin>
<link rel="stylesheet" href="estilo.css"><noscript><style>#poster{{display:block;position:absolute;inset:0;margin:auto;height:100%;width:auto}}#cena,#guia,.filtros{{display:none}}.peca{{height:auto}}#abre,#inicio{{height:100svh}}</style></noscript></head>
<body><a class="pular" href="#hindsight">Pular para os projetos</a>
<header><a class="marca" href="#inicio">Heitor Ricardo</a><a class="idioma" href="en/" lang="en" hreflang="en" title="English"><span>English</span><span>EN</span></a><nav aria-label="Principal"><button id="abridor" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><svg viewBox="0 0 32 32" aria-hidden="true"><path d='M16 2C8 2 4 8 4 14v7c0 5 5 9 12 9s12-4 12-9v-7C28 8 24 2 16 2z' fill='#fff' stroke='#0b0b14' stroke-width='2'/><path d='M5 13h22v6c0 2-3 4-5 4H10c-2 0-5-2-5-4z' fill='#0b0b14'/><circle cx='11' cy='17' r='2.6' fill='#ff2a1c'/><circle cx='21' cy='17' r='2.6' fill='#ff2a1c'/></svg></button><div id="menu"><a class="volta" href="#inicio">Início</a><a href="#gaveta">{N} projetos</a><a href="#experiencia">Experiência</a><a href="#comunidade">Comunidade</a><a href="#certificacoes">Certificações</a><a href="cv.pdf">Currículo</a><a href="#contato">Contato</a><a class="idioma" href="en/" lang="en" hreflang="en">English</a></div></nav></header>
<canvas id="cena" aria-hidden="true"></canvas>
<svg id="guia" aria-hidden="true"><path/><circle r="6"/></svg>
<main>
<section id="inicio"><div class="cartaz"><img id="poster" src="poster.webp" alt="">
<h1 aria-label="Heitor Ricardo"><span class="par" aria-hidden="true"><span>Heitor</span><span>Ricardo</span></span></h1>
<div class="par meio"><p>Engenharia de Software na UnB, em Brasília</p><p>1º lugar no IBM TechXchange 2026</p></div>
<div class="par pe"><div><p>Construo software, agentes de IA e telemetria embarcada onde cada decisão é testada e medida.</p><p class="busca">Busco estágio em software e IA.</p></div><div class="acoes"><a class="bt" href="#abre">Abrir a cabeça</a><a class="bt dois" href="#contato">Falar comigo</a></div></div>
</div></section>
<section id="abre"><div class="fixo"><div><h2>Seis projetos em seis peças.</h2><p>Cada peça faz na máquina o que o projeto faz no mundo: o olho enxerga o risco, o motor aplica as regras, o amortecedor segura o terreno. Outros {N-len(P)} estão mais abaixo.</p><p class="links"><a href="#gaveta">Ir direto para os {N} projetos</a></p></div></div></section>
{pecas}{exp}<section id="baja" data-fundo="azul"><div class="fixo"><div class="col"><h2>No Baja, o código encontra a lama.</h2><p>A UnBaja projeta e corre com um off-road feito por estudantes da UnB. Eu lidero a eletrônica: quatro nós leem os sensores e o piloto vê tudo no painel, em tempo real.</p>
<ol class="can"><li><b>Sensores</b><span>dois Arduinos</span></li><li><b>Barramento CAN</b><span>quatro nós</span></li><li><b>ESP32</b><span>gateway</span></li><li><b>Display TFT</b><span>para o piloto</span></li></ol>
<figure class="foto"><img src="unbaja-prototipo.webp" alt="Protótipo Baja nº 54 da UnBaja na competição Baja SAE Brasil" loading="lazy" decoding="async"><figcaption>O nº 54 na competição Baja SAE Brasil. Próximo passo, em desenvolvimento: enviar os dados por Wi-Fi para uma API e analisar cada teste. <a href="{GH}UnBajaSAE/baja-telemetry-api">Ver a API</a></figcaption></figure></div></div></section>
<section id="atlanta"><div class="fixo"><div class="cab"><h2>O Hindsight nos levou a Atlanta.</h2><p>Vencemos o hackathon e o prêmio foi o IBM TechXchange 2026: quatro dias de conferência, labs e duas certificações.</p><p class="links"><a href="#certificacoes">Ver as certificações</a><a href="https://www.linkedin.com/feed/update/urn:li:activity:7520461731668635648/">Ler o diário no LinkedIn</a></p></div>
<div class="fotos" tabindex="0" role="region" aria-label="Fotos de Atlanta">{fotos}</div><div class="setas"><button type="button" data-anda="-1" aria-label="Foto anterior">←</button><button type="button" data-anda="1" aria-label="Próxima foto">→</button></div></div></section>
<section id="comunidade"><div class="dentro-g"><h2>Comunidade e eventos.</h2><p class="intro">Hackathons, encontros em Brasília e vídeos que gravei para a comunidade.</p>
<div class="mural">{mural}<a class="tv" href="https://www.youtube.com/watch?v=8E3xc8nFaFg"><span class="tela"><img src="unbtv-entrevista.webp" alt="Heitor em entrevista à UnBTV, com o microfone da emissora" width="1280" height="720" loading="lazy" decoding="async"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l15 9-15 9z"/></svg></span><span class="fala"><b>Entrevista na UnBTV</b><span>A TV da UnB contou a história da nossa vitória no hackathon da IBM. Dei entrevista junto com a equipe, em dezembro de 2026.</span><u>Assistir no YouTube</u></span></a><article class="ciber"><div class="trio">{trio}</div><div class="selo"><b>2º lugar</b><p>Dinâmica de cibersegurança, em grupo, no evento Código Seguro: da Ideia à Produção. UnB, 22 de setembro de 2026.</p></div></article></div>
<div class="vozes"><article><h3>Software Craftsmanship Brasília</h3><p>Faço parte da comunidade. Em Atlanta, gravei três vídeos para o Instagram dela.</p><ul>{reels}</ul></article>
<article><h3>Artigo na IBM Community</h3><p>Contei como medimos o desperdício de contexto no IBM Bob com o Hindsight, incluindo a hipótese que estava errada.</p><p class="links"><a href="{ARTIGO}">Ler o artigo, em inglês</a></p></article></div></div></section>
<section id="certificacoes" data-fundo="azul"><div class="dentro-g"><h2>Certificações.</h2><p class="intro">As duas da IBM são certificações profissionais. Elas e os selos de comunidade podem ser conferidos no Credly.</p>
<div class="crachas">{crachas}</div><h3 class="sub">Selos de comunidade da IBM</h3><p class="intro nota">Reconhecem quem compartilha conhecimento e participa da comunidade técnica da IBM.</p><ul class="papeis">{selos}</ul><h3 class="sub">Cursos, hackathons e eventos</h3><ul class="papeis">{papeis}</ul></div></section>
<section id="gaveta"><div class="dentro-g"><div class="tampa"><h2>Todos os {N} projetos.</h2><p class="atalhos"><button id="modo" type="button" hidden><span>Ver em lista</span><span>Ver em órbita</span></button><a class="salta" href="#sobre">Pular projetos</a></p></div><div class="filtros" role="group" aria-label="Filtrar projetos">{filtros}</div>
<div id="placa"><h3 id="nome"></h3><div id="lado"><div id="dados" aria-live="polite"></div><div class="passo"><button id="antes" type="button" aria-label="Projeto anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg></button><span id="conta"></span><button id="depois" type="button" aria-label="Próximo projeto"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg></button></div></div></div><div id="anda" aria-hidden="true"><i></i></div>
<ul id="lista">{lista}</ul></div><div id="capa" aria-hidden="true"><div></div></div></section>
<section id="sobre" data-fundo="azul"><div class="fixo"><h2>Quem montou.</h2><div class="quem"><img src="retrato.webp" alt="Retrato de Heitor Ricardo" loading="lazy" decoding="async"><p>Curso Engenharia de Software na UnB, com conclusão prevista para março de 2029. Quero levar LLMs e agentes para dentro de produtos reais e medir o que eles entregam.</p></div>
<ul><li><b>Linguagens</b><span>Python, TypeScript, C++ e Rust.</span></li><li><b>Produto e dados</b><span>React, Node.js, FastAPI, PostgreSQL, Docker e GitHub Actions.</span></li><li><b>Embarcados</b><span>ESP32, Arduino e barramento CAN.</span></li><li><b>Inglês</b><span>Avançado.</span></li></ul></div></section>
<section id="contato" data-fundo="azul"><div class="fixo"><div class="base"><h2>Busco estágio ou vaga em software e IA.</h2><p>Brasília, DF, ou remoto.</p><p><a class="mail" href="mailto:heitorm50@gmail.com">heitorm50@gmail.com</a></p><div class="acoes"><a class="bt" href="https://linkedin.com/in/heitor-ricardo">LinkedIn</a><a class="bt" href="https://github.com/HeitorM50">GitHub</a><a class="bt" href="cv.pdf">Currículo em PDF</a></div></div></div></section>
</main>
<nav id="mapa" aria-label="Peças">{mapa}</nav>
<dialog id="cinema" aria-label="Vídeo do projeto"><video controls playsinline preload="none"></video><button type="button">Fechar</button></dialog>
<script>{{
const r=document.documentElement,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],y=s=>$(s).getBoundingClientRect().top;
const f=()=>{{r.classList.toggle('dentro',y('#abre')<innerHeight*.7);r.classList.toggle('percurso',y('#hindsight')<innerHeight*.4&&y('#experiencia')>innerHeight*.95)}};addEventListener('scroll',f,{{passive:true}});f();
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
// a capa do projeto aparece ao lado da lista e acompanha o mouse; no teclado, acompanha o foco
{{const cx=$('#capa'),mo=cx.firstChild,ls=$('#lista'),calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;let li=null,alvo=0,yy=0,rodando=false,pre=false;
const lim=v=>Math.max(16,Math.min(innerHeight-cx.offsetHeight-16,v-cx.offsetHeight/2));
const passo=()=>{{yy+=(alvo-yy)*(calmo?1:.16);cx.style.transform=`translate3d(0,${{yy.toFixed(1)}}px,0)`;if(li&&Math.abs(alvo-yy)>.3)requestAnimationFrame(passo);else rodando=false}};
const anda=v=>{{alvo=lim(v);if(!cx.classList.contains('viva'))yy=alvo;if(!rodando){{rodando=true;requestAnimationFrame(passo)}}}};
const mostra=(n,v)=>{{if(innerWidth<860)return;if(!pre){{pre=true;ls.querySelectorAll('img').forEach(i=>new Image().src=i.src)}}
if(n!==li){{li=n;const b=ls.getBoundingClientRect(),i=new Image();i.alt='';i.src=n.querySelector('img').src;cx.style.left=b.right+24+'px';cx.style.width=Math.min(480,innerWidth-b.right-48)+'px';mo.append(i);while(mo.children.length>2)mo.firstChild.remove()}}anda(v);cx.classList.add('viva')}};
const some=()=>{{li=null;cx.classList.remove('viva')}};
ls.addEventListener('pointermove',e=>{{const n=e.target.closest('li');if(n&&e.pointerType==='mouse')mostra(n,e.clientY)}});ls.addEventListener('pointerleave',some);addEventListener('scroll',()=>{{if(li&&!li.matches(':hover,:focus-within'))some()}},{{passive:true}});
ls.addEventListener('focusin',e=>{{if(!e.target.matches(':focus-visible'))return;const n=e.target.closest('li'),b=n.getBoundingClientRect();mostra(n,b.top+b.height/2)}});ls.addEventListener('focusout',e=>{{if(!ls.contains(e.relatedTarget))some()}})}}
$$('[data-anda]').forEach(b=>b.addEventListener('click',()=>$('.fotos').scrollBy({{left:b.dataset.anda*$('.fotos figure').offsetWidth*1.05,behavior:'smooth'}})));
const d=$('#cinema'),v=d.querySelector('video');document.addEventListener('click',e=>{{const b=e.target.closest('[data-video]');if(b){{v.src=b.dataset.video;d.showModal();v.play().catch(()=>{{}})}}}});
d.querySelector('button').addEventListener('click',()=>d.close());d.addEventListener('close',()=>v.pause());d.addEventListener('click',e=>{{if(e.target===d)d.close()}});
}}</script>
<script type="module" src="cena.js"></script>
</body></html>'''
from ingles import traduz
from casos import gera_casos
from dsb import gera_dsb
from orca import gera_orca
import json
def ficha(en):
    u='https://heitorm50.github.io/'
    d={'@context':'https://schema.org','@type':'Person','name':'Heitor Ricardo','url':u+('en/' if en else ''),'image':u+'retrato.webp','description':'Software Engineering student at the University of Brasília. Software, AI agents and embedded systems.' if en else 'Estudante de Engenharia de Software na UnB. Software, agentes de IA e sistemas embarcados.','affiliation':{'@type':'CollegeOrUniversity','name':'Universidade de Brasília'},'address':{'@type':'PostalAddress','addressLocality':'Brasília','addressCountry':'BR'},'knowsLanguage':['pt-BR','en'],'sameAs':['https://github.com/HeitorM50','https://linkedin.com/in/heitor-ricardo',ARTIGO]}
    return '<script type="application/ld+json">'+json.dumps(d,ensure_ascii=False)+'</script></head>'
en=traduz(html);os.makedirs('../site/en',exist_ok=True)
open('../site/index.html','w').write(html.replace('</head>',ficha(0),1));open('../site/en/index.html','w').write(en.replace('</head>',ficha(1),1))
gera_casos();gera_dsb();gera_orca()
