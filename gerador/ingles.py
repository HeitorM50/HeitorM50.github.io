# Versão em inglês: cada texto da página em português tem aqui a sua tradução.
# Texto novo sem tradução interrompe a geração, para as duas versões nunca ficarem diferentes.
import re
IGUAIS=set('''Menu|Heitor Ricardo|Baja|Atlanta|Heitor|Ricardo|Hindsight|Krilltech|HumanoBill|Lina Responde|Crianex Hub|SpendProof|Dark Factory|CounterSpec|Agent Stack 48, lablab.ai|Fireworks Ultra-fast Buildathon 2026|Hacklab Glina 2026|C++|ESP32|gateway|Hackathons|Krilltech, PMI Sleep 5|CoOps|baja-telemetry-api|ExtracaoRDA|dev-second-brain|OmaPkDex|omarchy-gcal|AlugaFacil|Logos|Loja Dev|BloodMNIST|rbtree-db|Rusty Explorer|Quadtree Compressor|CryptoArbitrageGraph|heitorm50@gmail.com|LinkedIn|GitHub'''.split('|'))
T={}
for l in '''Heitor Ricardo | Software, IA e sistemas embarcados => Heitor Ricardo | Software, AI and embedded systems
Portfólio de Heitor Ricardo: 24 projetos de software, agentes de IA e sistemas embarcados, dentro de uma cabeça androide. => Heitor Ricardo's portfolio: 24 projects in software, AI agents and embedded systems, inside an android head.
24 projetos de software, agentes de IA e sistemas embarcados. 1º lugar no hackathon IBM TechXchange 2026. => 24 projects in software, AI agents and embedded systems. 1st place at the IBM TechXchange 2026 hackathon.
Cabeça androide aberta, com circuitos e cabos coloridos, entre as palavras Heitor e Ricardo => Open android head with circuits and colorful cables, between the words Heitor and Ricardo
Pular para os projetos => Skip to projects
Principal => Main
Peças => Parts
Início => Home
24 projetos => 24 projects
Experiência => Experience
Contato => Contact
Engenharia de Software na UnB, em Brasília => Software Engineering at UnB, in Brasília, Brazil
1º lugar no IBM TechXchange 2026 => 1st place at IBM TechXchange 2026
Construo software, agentes de IA e telemetria embarcada onde cada decisão é testada e medida. => I build software, AI agents and embedded telemetry where every decision is tested and measured.
Abrir a cabeça => Open the head
Falar comigo => Get in touch
Seis projetos em seis peças. => Six projects in six parts.
Cada peça faz na máquina o que o projeto faz no mundo: o olho enxerga o risco, o motor aplica as regras, o amortecedor segura o terreno. Outros 18 estão guardados na gaveta. => Each part does in the machine what the project does in the world: the eye spots risk, the motor applies the rules, the shock absorber handles the terrain. Another 18 are waiting in the drawer.
Ir direto para os 24 projetos => Jump to all 24 projects
Tela Compare do Hindsight com a redução de tokens e de custo entre as rodadas A e B => Hindsight's Compare screen showing the drop in tokens and cost between runs A and B
1º lugar no hackathon IBM TechXchange 2026 => 1st place, IBM TechXchange 2026 hackathon
Processador => Processor
Encontra desperdício de contexto nas sessões do IBM Bob e compara o custo antes e depois de ajustar o agente. => Finds wasted context in IBM Bob sessions and compares the cost before and after tuning the agent.
−25,9% => −25.9%
−19,7% => −19.7%
overhead fixo de tokens => fixed token overhead
custo de API => API cost
Fiz o experimento A/B, a interface de comparação, três detectores e o deploy com CI. Equipe de cinco. => I built the A/B experiment, the comparison interface, three detectors and the CI deploy. Team of five.
Abrir projeto => Open project
Ver código => View code
Visão geral da carteira no workspace de crédito da Krilltech => Portfolio overview in Krilltech's credit workspace
1º lugar na avaliação técnica independente da IBM => 1st place in IBM's independent technical review
Olho => Eye
Enxerga o risco antes da assinatura: reúne cliente, operação e evidências de crédito rural para apoiar a revisão humana. Demonstração com dados simulados. => Sees the risk before anyone signs: brings together client, operation and evidence for rural credit to support human review. Demo with simulated data.
1º lugar => 1st place
no parecer técnico da IBM => in IBM's technical review
pessoas na equipe Sleep 5 => people on team Sleep 5
Concebi o produto e as regras de negócio, fiz o Product Model Canvas e o roteiro do pitch no Hackathon PMI-DF. => I shaped the product and its business rules, and wrote the Product Model Canvas and the pitch script at Hackathon PMI-DF.
Três telas do HumanoBill: entrada da fatura, análise e contestação pronta => Three HumanoBill screens: bill upload, analysis and finished dispute letter
Finalista do Hack Brasil 2026 => Hack Brasil 2026 finalist
Motor => Motor
Explica cada cobrança de uma fatura e prepara a contestação. A IA só lê; quem decide é um motor de regras em Rust. => Explains every charge on a bill and drafts the dispute. The AI only reads; a rules engine in Rust makes the decisions.
regras com base legal => rules backed by law
testes em Rust => tests in Rust
Construção individual: produto, motor de regras, extração, API, front-end e deploy. => Built solo: product, rules engine, extraction, API, front end and deploy.
Chat da Lina Responde citando o regulamento vigente => Lina Responde chat citing the regulation in force
Voz => Voice
Responde a investidores com fontes vigentes na data da pergunta. Sem evidência, encaminha a dúvida para uma pessoa. Cenário fictício. => Answers investors using sources in force on the date of the question. With no evidence, it hands the question to a person. Fictional scenario.
citações verificadas => verified citations
no holdout congelado => on the frozen holdout
Em equipe de três, cuidei da segurança da API, dos prompts, dos testes E2E e da acessibilidade. => In a team of three, I handled API security, prompts, E2E tests and accessibility.
Página inicial do Crianex Hub, plataforma da software house Crianex => Home page of Crianex Hub, the platform of software house Crianex
Cliente real, em produção => Real client, in production
Barramento => Bus
Liga o que o cliente pede ao que o sistema faz: requisitos levantados com a software house viraram uma plataforma administrativa e uma vitrine bilíngue. => Connects what the client asks for to what the system does: requirements gathered with the software house became an admin platform and a bilingual showcase.
No ar => Live
plataforma no Render => platform on Render
commits meus => commits of mine
Levantei requisitos com o cliente e implementei em equipe, sob FDD e Kanban: API, permissões, CI e testes. => I gathered requirements with the client and built it with the team, using FDD and Kanban: API, permissions, CI and tests.
Documentação das frentes de trabalho da pesquisa de dinâmica veicular => Documentation of the vehicle dynamics research work streams
Iniciação científica na UnB => Undergraduate research at UnB
Amortecedor => Shock absorber
PIBIC, dinâmica veicular => Vehicle dynamics research
Simula como um veículo se move em terreno irregular: um modelo multicorpo em C++, validado contra o Project Chrono, com sandbox em Godot. => Simulates how a vehicle moves over rough terrain: a multibody model in C++, validated against Project Chrono, with a sandbox in Godot.
frentes mapeadas => work streams mapped
já documentadas => already documented
Faço a pesquisa, a implementação e a documentação técnica, publicada a cada sprint. => I do the research, the implementation and the technical docs, published every sprint.
Ler a documentação => Read the docs
Entregues, esperando o resultado. => Submitted, awaiting results.
Três hackathons de dezembro de 2026, em dupla com o Eduardo Dal Pizzol. => Three hackathons from December 2026, paired with Eduardo Dal Pizzol.
Capa do SpendProof com um recibo verificado => SpendProof cover with a verified receipt
Agente e servidor MCP sobre gastos públicos dos EUA e do Brasil. Cada número sai com um recibo que qualquer um confere. => Agent and MCP server for US and Brazilian public spending. Every number comes with a receipt anyone can check.
Ver vídeo => Watch video
Abrir => Open
Código => Code
Capa do time ChatBoys com quatro robôs numa linha de montagem => ChatBoys team cover with four robots on an assembly line
Dark Factory Hackathon, Starfield Labs e BAND => Dark Factory Hackathon, Starfield Labs and BAND
Uma fábrica de software com quatro agentes de IA: um coordena, um constrói, um testa e um otimiza. Uma mensagem por etapa, ninguém no meio. => A software factory with four AI agents: one leads, one builds, one tests and one optimizes. One message per stage, nobody in the loop.
Capa do CounterSpec com duas leituras do mesmo requisito => CounterSpec cover with two readings of the same requirement
Acha requisitos ambíguos, prova com um solver onde as leituras divergem, pergunta qual vale e exporta os testes. => Finds ambiguous requirements, uses a solver to prove where the readings diverge, asks which one holds and exports the tests.
jul. 2025 a jul. 2026 => Jul 2025 to Jul 2026
Product Owner Jr., estágio => Junior Product Owner, internship
Ministério da Ciência, Tecnologia e Inovação => Ministry of Science, Technology and Innovation, Brazil
Refinei regras de negócio e prioridades do NOVO SIGPLANI, plataforma do programa PADIS, nas cerimônias de Scrum. => Refined business rules and priorities for NOVO SIGPLANI, the platform of the PADIS program, in Scrum ceremonies.
Mapeei defeitos de um sistema em operação e os traduzi em pauta técnica com o Product Owner. => Mapped defects in a live system and turned them into a technical agenda with the Product Owner.
Por iniciativa própria, criei o ExtracaoRDA: um app em Python que lê relatórios em PDF e gera planilhas Excel validadas. => On my own initiative, built ExtracaoRDA: a Python app that reads PDF reports and generates validated Excel spreadsheets.
Zero => Zero
transcrição manual dos relatórios pela equipe => manual transcription of reports by the team
ago. 2026 até hoje => Aug 2026 to present
Pesquisador, iniciação científica => Undergraduate researcher
Universidade de Brasília => University of Brasília
Desenvolvo em C++ um modelo multicorpo de dinâmica veicular. => I develop a multibody vehicle dynamics model in C++.
Valido os resultados contra a engine de física Project Chrono e visualizo tudo num sandbox em Godot. => I validate results against the Project Chrono physics engine and visualize everything in a Godot sandbox.
Publico a documentação técnica em Docusaurus a cada sprint semanal. A entrega prevista inclui um artigo. => I publish technical docs in Docusaurus every weekly sprint. The planned deliverables include a paper.
validado contra o Project Chrono => validated against Project Chrono
mar. 2024 até hoje => Mar 2024 to present
Líder de eletrônica, sistemas embarcados => Electronics lead, embedded systems
UnBaja, equipe Baja SAE da UnB => UnBaja, UnB's Baja SAE team
Coordeno quatro integrantes: distribuição de tarefas, planejamento técnico e prestação de contas à universidade. => I coordinate four members: task assignment, technical planning and reporting to the university.
Idealizei e desenvolvi a telemetria do carro para o Baja SAE Nacional 2026. => Designed and built the car's telemetry for the 2026 Baja SAE national competition.
Cuidei da cadeia inteira: sensores, protocolo entre os nós, tratamento dos dados e interface de bordo. => Handled the whole chain: sensors, protocol between nodes, data processing and the onboard display.
4 nós => 4 nodes
trocando dados em tempo real por CAN => exchanging data in real time over CAN
No Baja, o código encontra a lama. => At Baja, code meets mud.
A UnBaja projeta e corre com um off-road feito por estudantes da UnB. Eu lidero a eletrônica: quatro nós leem os sensores e o piloto vê tudo no painel, em tempo real. => UnBaja designs and races an off-road car built by UnB students. I lead electronics: four nodes read the sensors and the driver sees everything on the dashboard, in real time.
Sensores => Sensors
dois Arduinos => two Arduinos
Barramento CAN => CAN bus
quatro nós => four nodes
Display TFT => TFT display
para o piloto => for the driver
Protótipo Baja nº 54 da UnBaja na competição Baja SAE Brasil => UnBaja's Baja prototype no. 54 at the Baja SAE Brasil competition
O nº 54 na competição Baja SAE Brasil. Próximo passo, em desenvolvimento: enviar os dados por Wi-Fi para uma API e analisar cada teste. => No. 54 at the Baja SAE Brasil competition. Next step, in development: sending the data over Wi-Fi to an API and analyzing every test.
Ver a API => View the API
O Hindsight nos levou a Atlanta. => Hindsight took us to Atlanta.
Vencemos o hackathon e o prêmio foi o IBM TechXchange 2026: quatro dias de conferência, labs e duas certificações. => We won the hackathon and the prize was IBM TechXchange 2026: four days of conference, labs and two certifications.
Ler o diário no LinkedIn => Read the diary on LinkedIn
Fotos de Atlanta => Photos from Atlanta
A equipe OsBiruBob com o banner de vencedores do hackathon => Team OsBiruBob with the hackathon winners' banner
UnB Gama => UnB, Gama campus
A equipe OsBiruBob com o banner da vitória, antes da viagem. => Team OsBiruBob with the winners' banner, before the trip.
A equipe em frente às letras gigantes da IBM em Atlanta => The team in front of the giant IBM letters in Atlanta
27 de outubro => October 27
Primeiro dia no centro de convenções. => First day at the convention center.
Selfie da equipe com crachás no pavilhão do evento => Team selfie with badges in the event hall
Um dia inteiro nos labs da IBM. => A full day in the IBM labs.
A equipe sentada num banco no World of Coca-Cola => The team on a bench at the World of Coca-Cola
28 de outubro => October 28
Sessões, networking e uma volta por Atlanta. => Sessions, networking and a stroll around Atlanta.
Heitor e Philipe mostrando os crachás com o adesivo de certificado => Heitor and Philipe showing their badges with the certified sticker
30 de outubro => October 30
Duas certificações IBM: Bob v2 Developer e AI v1 Associate. => Two IBM certifications: Bob v2 Developer and AI v1 Associate.
A equipe em frente ao letreiro colorido de Atlanta => The team in front of the colorful Atlanta sign
Despedida => Farewell
Fim de tarde no letreiro da cidade. => Late afternoon at the city sign.
Foto anterior => Previous photo
Próxima foto => Next photo
A gaveta: todos os 24 projetos. => The drawer: all 24 projects.
Filtrar projetos => Filter projects
Todos => All
Pesquisa e faculdade => Research and university
Embarcados => Embedded
Pessoais => Personal
Processos seletivos => Hiring challenges
Diagnóstico e teste A/B de sessões de agentes de IA. 1º lugar no IBM TechXchange. => Diagnosis and A/B testing of AI agent sessions. 1st place at IBM TechXchange.
Workspace de análise de crédito rural. 1º lugar na avaliação técnica da IBM. => Rural credit analysis workspace. 1st place in IBM's technical review.
Lê a fatura, aponta cobrança indevida e escreve a contestação. Finalista do Hack Brasil. => Reads the bill, flags improper charges and writes the dispute. Hack Brasil finalist.
Servidor MCP com recibo verificável para cada número de gasto público. => MCP server with a verifiable receipt for every public spending figure.
Quatro agentes de IA que constroem um backend em quatro etapas, sem humano no meio. => Four AI agents that build a backend in four stages, with no human in the loop.
Encontra leituras ambíguas de um requisito e exporta testes de aceitação. => Finds ambiguous readings of a requirement and exports acceptance tests.
Assistente de compliance que cita a fonte vigente ou chama uma pessoa. => Compliance assistant that cites the source in force or calls a person.
Plataforma e vitrine bilíngue para uma software house, em produção. => Platform and bilingual showcase for a software house, in production.
Modelo multicorpo em C++ validado contra o Project Chrono. => Multibody model in C++ validated against Project Chrono.
Métricas de colaboração no GitHub. Pipeline de 4 h para 30 s. => GitHub collaboration metrics. Pipeline cut from 4 h to 30 s.
UnBaja, telemetria embarcada => UnBaja, onboard telemetry
Quatro nós em barramento CAN até o display do piloto. => Four nodes on a CAN bus, all the way to the driver's display.
2024 a 2026 => 2024 to 2026
Guarda os dados do carro para análise depois de cada teste. => Stores the car's data for analysis after every test.
App desktop que transforma relatórios PADIS em planilhas validadas. => Desktop app that turns PADIS reports into validated spreadsheets.
Servidor MCP local que recupera decisões passadas de projeto. => Local MCP server that retrieves past project decisions.
Companheiro virtual na barra do Omarchy que evolui com o uso de tokens. => Virtual companion in the Omarchy bar that evolves with token usage.
Google Calendar na barra do desktop, com cache offline e lembretes. => Google Calendar in the desktop bar, with offline cache and reminders.
Frota, disponibilidade e ciclo de aluguel para locadora de carros. => Fleet, availability and rental cycle for a car rental company.
Central de incidentes para uma frota de 5.000 caminhões. Case da AutoU. => Incident center for a fleet of 5,000 trucks. AutoU hiring challenge.
Loja de produtos digitais com Pix e proteção contra cobrança duplicada. => Digital goods store with Pix payments and double-charge protection.
Regressão logística, CNN compacta e ResNet18 em células sanguíneas. => Logistic regression, a compact CNN and ResNet18 on blood cells.
Banco chave-valor em Rust sobre árvore rubro-negra. => Key-value store in Rust on a red-black tree.
Explorador de arquivos que compara algoritmos de ordenação e busca. => File explorer that compares sorting and search algorithms.
Compressor de imagens com quadtree e formato binário próprio. => Image compressor with a quadtree and its own binary format.
Arbitragem triangular em cripto com Bellman-Ford. => Triangular crypto arbitrage with Bellman-Ford.
Quem montou. => Who built it.
Retrato de Heitor Ricardo => Portrait of Heitor Ricardo
Curso Engenharia de Software na UnB, com conclusão prevista para março de 2029. Quero levar LLMs e agentes para dentro de produtos reais e medir o que eles entregam. => I study Software Engineering at the University of Brasília (UnB), graduating in March 2029. I want to bring LLMs and agents into real products and measure what they deliver.
Certificações => Certifications
IBM Certified Bob v2 Developer e IBM Artificial Intelligence v1, ambas Associate. => IBM Certified Bob v2 Developer and IBM Artificial Intelligence v1, both Associate.
Linguagens => Languages
Python, TypeScript, C++ e Rust. => Python, TypeScript, C++ and Rust.
Produto e dados => Product and data
React, Node.js, FastAPI, PostgreSQL, Docker e GitHub Actions. => React, Node.js, FastAPI, PostgreSQL, Docker and GitHub Actions.
ESP32, Arduino e barramento CAN. => ESP32, Arduino and CAN bus.
Inglês => English
Avançado. => Advanced.
Busco estágio ou vaga em software e IA. => Looking for an internship or job in software and AI.
Brasília, DF, ou remoto. => Brasília, Brazil, or remote.
Currículo em PDF => Résumé, in Portuguese
Vídeo do projeto => Project video
Fechar => Close'''.split('\n'):
    a,b=l.split(' => ');T[a]=b
SITE='https://heitorm50.github.io/'
def traduz(html):
    falta=[]
    def tr(t):
        n=' '.join(t.split())
        if not re.search('[A-Za-zÀ-ú]',n) and n not in T or n in IGUAIS:return t
        if n not in T:falta.append(n);return t
        return t[:len(t)-len(t.lstrip())]+T[n]+t[len(t.rstrip()):]
    def tag(m):
        x=m[0]
        if re.match(r'<meta (charset|name="(viewport|theme-color|twitter:card)"|property="og:(type|locale|url|image|image:width|image:height)")',x) and 'og:title' not in x:return x
        x=re.sub(r'\b(alt|aria-label|content)="([^"]+)"',lambda a:f'{a[1]}="{tr(a[2])}"',x)
        return re.sub(r'\b(src|href|data-video)="(?!https?:|mailto:|#|en/)([^"]+)"',r'\1="../\2"',x)
    partes=re.split(r'(<script>.*?</script>|<style>.*?</style>|<a class="idioma".*?</a>)',html,flags=re.S);out=[]
    for i,p in enumerate(partes):
        if i%2:out.append(p);continue
        out.append(re.sub(r'<[^>]+>|[^<]+',lambda m:tag(m) if m[0][0]=='<' else tr(m[0]),p))
    s=''.join(out)
    if falta:raise SystemExit('Falta traduzir em gerador/ingles.py:\n'+'\n'.join(dict.fromkeys(falta)))
    for a,b in(('<html lang="pt-BR">','<html lang="en">'),(f'rel="canonical" href="{SITE}"',f'rel="canonical" href="{SITE}en/"'),(f'property="og:url" content="{SITE}"',f'property="og:url" content="{SITE}en/"'),('content="pt_BR"','content="en_US"'),(SITE+'og.jpg',SITE+'og-en.jpg'),
      ('<a class="idioma" href="en/" lang="en" hreflang="en" title="English"><span>English</span><span>EN</span></a>','<a class="idioma" href="../" lang="pt-BR" hreflang="pt-BR" title="Português"><span>Português</span><span>PT</span></a>'),
      ('<a class="idioma" href="en/" lang="en" hreflang="en">English</a>','<a class="idioma" href="../" lang="pt-BR" hreflang="pt-BR">Português</a>')):
        assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
    return s
