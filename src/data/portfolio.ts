import type { OrganizationId } from './organizations'
import type { ContributorId } from './contributors'

export type Locale = 'pt' | 'en'
export type LocalizedText = Record<Locale, string>

export type ProjectLink = {
  live?: string
  source?: string
}

export type Project = {
  organizationId?: OrganizationId
  slug: string
  title: string
  year: string
  summary: LocalizedText
  role: LocalizedText
  stack: string[]
  cover?: string
  coverWidth?: number
  coverHeight?: number
  links: ProjectLink
  featured: boolean
  category: 'personal' | 'academic' | 'team' | 'embedded'
  collaboration?: 'solo' | 'pair' | 'team'
  contributors?: ContributorId[]
  status?: LocalizedText
  recognition?: LocalizedText
  metrics?: LocalizedText[]
}

export type Experience = {
  period: LocalizedText
  role: LocalizedText
  logo: string
  organizationId: OrganizationId
  company: string
  summary: LocalizedText
  detail: LocalizedText
  highlight: LocalizedText
  metricValue: LocalizedText
  metric: LocalizedText
  stack: string[]
}

export const site = {
  name: 'Heitor Ricardo',
  fullName: 'Heitor Macedo Ricardo',
  email: 'heitorm50@gmail.com',
  url: 'https://heitorm50.github.io',
  github: 'https://github.com/HeitorM50',
  linkedin: 'https://linkedin.com/in/heitor-ricardo',
  cv: '/cv.pdf'
} as const

export const copy = {
  pt: {
    nav: { work: 'Projetos', experience: 'Trajetória', about: 'Sobre', contact: 'Contato' },
    badge: 'FULL STACK → AI ENGINEER · BRASÍLIA OU REMOTO',
    eyebrow: 'ENGENHARIA DE SOFTWARE · UnB',
    headline: 'Construo sistemas que transformam complexidade em resultado.',
    intro: 'Desenvolvedor full stack com Python, TypeScript e React, avançando em AI Engineering. Gosto de problemas que pedem medição, automação e decisões técnicas claras.',
    primaryCta: 'Ver projetos',
    secondaryCta: 'Baixar CV',
    proof: ['4 produtos no ar', '4 pessoas lideradas'],
    selectedKicker: '01 — TRABALHO SELECIONADO',
    selectedTitle: 'Projetos com problema, papel e impacto.',
    selectedIntro: 'Uma seleção do que entreguei em equipes, pesquisa e projetos próprios. Cada case separa com clareza o contexto, minha contribuição e o resultado.',
    caseCta: 'Ler estudo de caso',
    liveCta: 'Ver produto',
    sourceCta: 'Código',
    archiveKicker: 'OUTROS PROJETOS',
    archiveTitle: 'Explorações técnicas e acadêmicas',
    experienceKicker: '02 — TRAJETÓRIA',
    experienceTitle: 'Responsabilidade crescente, do código à liderança.',
    aboutKicker: '03 — SOBRE',
    aboutTitle: 'Engenharia com curiosidade e prestação de contas.',
    aboutBody: 'Curso Engenharia de Software na UnB, com conclusão prevista para março de 2029, e Análise e Desenvolvimento de Sistemas no GRAN. Hoje lidero o subsistema de eletrônica da equipe Baja SAE e desenvolvo pesquisa em dinâmica veicular.',
    aboutBody2: 'Já atuei em produto, automação, dados, web e sistemas embarcados. Hoje atuo como desenvolvedor full stack e estou aprofundando os conhecimentos em AI Engineering: levar LLMs e agentes para dentro de produtos reais e medir o que eles entregam.',
    stackKicker: 'FERRAMENTAS USADAS NOS PROJETOS',
    contactKicker: '04 — CONTATO',
    contactTitle: 'Tem um problema interessante para resolver?',
    contactBody: 'Desenvolvedor full stack avançando em AI Engineering, em Brasília ou remoto.',
    contactCta: 'Enviar e-mail',
    back: 'Voltar aos projetos',
    contribution: 'Minha contribuição',
    projectLinks: 'Links do projeto',
    languageLabel: 'Ver versão em inglês',
    menuLabel: 'Abrir navegação',
    themeLabel: 'Alternar tema',
    footer: 'Projetado e desenvolvido em Brasília, DF.'
  },
  en: {
    nav: { work: 'Work', experience: 'Timeline', about: 'About', contact: 'Contact' },
    badge: 'FULL STACK → AI ENGINEER · BRASÍLIA OR REMOTE',
    eyebrow: 'SOFTWARE ENGINEERING · UnB',
    headline: 'I build systems that turn complexity into results.',
    intro: 'Full-stack developer working with Python, TypeScript and React, growing into AI Engineering. I enjoy problems that call for measurement, automation and clear technical decisions.',
    primaryCta: 'See my work',
    secondaryCta: 'Download résumé',
    proof: ['4 shipped products', '4 people led'],
    selectedKicker: '01 — SELECTED WORK',
    selectedTitle: 'Projects with a problem, a role and an impact.',
    selectedIntro: 'A selection of work shipped in teams, research and personal projects. Each case clearly separates the context, my contribution and the result.',
    caseCta: 'Read case study',
    liveCta: 'View product',
    sourceCta: 'Source',
    archiveKicker: 'OTHER PROJECTS',
    archiveTitle: 'Technical and academic explorations',
    experienceKicker: '02 — TIMELINE',
    experienceTitle: 'Growing responsibility, from code to leadership.',
    aboutKicker: '03 — ABOUT',
    aboutTitle: 'Engineering with curiosity and accountability.',
    aboutBody: 'I study Software Engineering at UnB, graduating in March 2029, and Systems Analysis and Development at GRAN. I currently lead the electronics subsystem of the Baja SAE team and research vehicle dynamics.',
    aboutBody2: 'I have worked across product, automation, data, web and embedded systems. Today I work as a full-stack developer and I am deepening my skills in AI Engineering: bringing LLMs and agents into real products and measuring what they deliver.',
    stackKicker: 'TOOLS USED IN THESE PROJECTS',
    contactKicker: '04 — CONTACT',
    contactTitle: 'Have an interesting problem to solve?',
    contactBody: 'Full-stack developer growing into AI Engineering, in Brasília or remotely.',
    contactCta: 'Send an email',
    back: 'Back to projects',
    contribution: 'My contribution',
    projectLinks: 'Project links',
    languageLabel: 'Ver versão em português',
    menuLabel: 'Open navigation',
    themeLabel: 'Toggle theme',
    footer: 'Designed and built in Brasília, Brazil.'
  }
} as const

export const projects: Project[] = [
  {
    slug: 'hindsight', organizationId: 'ibm', title: 'Hindsight', year: '2026', featured: true,
    contributors: ['guxvr', 'HeitorM50', 'HugoFreitass', 'PedroGTG', 'Phill-Chill'],
    recognition: { pt: '1º lugar · IBM TechXchange 2026', en: '1st place · IBM TechXchange 2026' },
    category: 'team', collaboration: 'team', status: { pt: 'Hackathon · IBM TechXchange', en: 'Hackathon · IBM TechXchange' },
    summary: {
      pt: 'Analisa sessões do IBM Bob, encontra desperdício de contexto e gera uma configuração corrigida para comparação A/B.',
      en: 'Analyses IBM Bob sessions, finds wasted context and generates a corrected configuration for an A/B comparison.'
    },
    role: {
      pt: 'Experimento A/B, interface de comparação, esqueleto React, três detectores e deploy estático com CI.',
      en: 'A/B experiment, comparison UI, React foundation, three detectors and static CI deployment.'
    },
    stack: ['TypeScript', 'React', 'Vite', 'Vitest', 'GitHub Actions'],
    cover: 'hindsight-banner', coverWidth: 1280, coverHeight: 640,
    links: { live: 'https://heitorm50.github.io/OsBiruBob/', source: 'https://github.com/HeitorM50/OsBiruBob' },
    metrics: [
      { pt: '−25,9% de overhead fixo', en: '−25.9% fixed overhead' },
      { pt: '−19,7% de custo de API', en: '−19.7% API cost' },
      { pt: '56 commits meus', en: '56 commits by me' }
    ]
  },
  {
    slug: 'humanobill', title: 'HumanoBill', year: '2026', featured: true,
    contributors: ['HeitorM50'],
    category: 'team', collaboration: 'solo', status: { pt: 'Hackathon · Hack Brasil 2026 · Pagamentos & finanças', en: 'Hackathon · Hack Brasil 2026 · Payments & finance' },
    recognition: { pt: 'Finalista · Hack Brasil 2026', en: 'Finalist · Hack Brasil 2026' },
    summary: {
      pt: 'Lê a fatura de telecom, luz, banco ou cartão, explica cada linha em português claro, aponta cobranças indevidas com a base legal e entrega a contestação pronta. A IA só lê; quem decide é um motor de regras em Rust.',
      en: 'Reads telecom, power, bank and credit card bills, explains each line in plain Portuguese, flags improper charges with their legal basis and hands over a ready-made dispute. The AI only reads; a Rust rules engine decides.'
    },
    role: {
      pt: 'Construção individual: produto, motor de regras em Rust com base legal, extração com Gemini, API em Axum, front em React, testes, deploy e pitch. Na final, apresentei com o Eduardo Dal Pizzol.',
      en: 'Built solo: product, Rust rules engine with legal basis, Gemini extraction, Axum API, React front end, tests, deployment and pitch. At the final, I presented with Eduardo Dal Pizzol.'
    },
    stack: ['Rust', 'Axum', 'React', 'TypeScript', 'PostgreSQL', 'Supabase', 'Gemini'],
    cover: 'humanobill-banner', coverWidth: 1280, coverHeight: 640,
    links: { live: 'https://humanobill.vercel.app', source: 'https://github.com/HeitorM50/humanobill' },
    metrics: [
      { pt: 'Final: 9,5/10 no código', en: 'Final: 9.5/10 on code' },
      { pt: '24 regras com base legal', en: '24 rules with legal basis' },
      { pt: '874 testes em Rust', en: '874 Rust tests' },
      { pt: '344 testes no front', en: '344 front-end tests' }
    ]
  },
  {
    slug: 'lina-responde', title: 'Lina Responde', year: '2026', featured: true,
    contributors: ['Edupizzol', 'HeitorM50', 'pedruck'],
    category: 'team', collaboration: 'team', status: { pt: 'Hackathon · Hacklab Glina 2026 · Desafio 07', en: 'Hackathon · Hacklab Glina 2026 · Challenge 07' },
    summary: {
      pt: 'Assistente de compliance que responde dúvidas de investidores em português simples, só com os documentos vigentes na data da pergunta, cita o item de cada resposta e encaminha a um humano o que não tem evidência. Cenário fictício.',
      en: 'A compliance assistant that answers investor questions in plain Portuguese using only the documents in force on the question’s date, cites the item behind every answer and hands anything without evidence to a human. Fictional scenario.'
    },
    role: {
      pt: 'Em equipe de três: segurança da API, triagem de incidentes com IA, prompts v3 e v4, segunda bateria de prompt injection, protocolo, voz, CI, testes E2E e acessibilidade.',
      en: 'In a three-person team: API security, AI incident triage, prompts v3 and v4, the second prompt-injection battery, protocol tracking, voice, CI, E2E tests and accessibility.'
    },
    stack: ['Python', 'FastAPI', 'BM25', 'Groq', 'Gemini', 'Redis', 'Playwright'],
    cover: 'lina-chat', coverWidth: 1440, coverHeight: 900,
    links: { live: 'https://lina-responde.vercel.app', source: 'https://github.com/Edupizzol/lina-responde' },
    metrics: [
      { pt: 'Holdout congelado: 15/15', en: 'Frozen holdout: 15/15' },
      { pt: 'Citação verificada: 23/23', en: 'Verified citations: 23/23' },
      { pt: 'Injection: 15/17 com quarentena', en: 'Injection: 15/17 with quarantine' }
    ]
  },
  {
    slug: 'coops', title: 'CoOps', year: '2025', featured: true,
    contributors: ['cadumotta', 'guxvr', 'HeitorM50', 'pedruck', 'pedrogrocha13'],
    category: 'team', collaboration: 'team',
    summary: {
      pt: 'Plataforma de métricas de colaboração no GitHub, com dashboards em D3 e síntese dos dados por IA.',
      en: 'A GitHub collaboration analytics platform with D3 dashboards and AI-assisted data summaries.'
    },
    role: {
      pt: 'Pipeline de dados em camadas, interface React, testes e seis pipelines de CI/CD em equipe Scrum.',
      en: 'Layered data pipeline, React UI, tests and six CI/CD pipelines in a Scrum team.'
    },
    stack: ['Python', 'React', 'TypeScript', 'D3.js', 'GitHub Actions'],
    cover: 'coops-banner', coverWidth: 1280, coverHeight: 640,
    links: { live: 'https://unb-mds.github.io/2025-2-Squad-01/', source: 'https://github.com/unb-mds/2025-2-Squad-01' },
    metrics: [{ pt: 'Pipeline: 4 h → 30 s', en: 'Pipeline: 4 h → 30 s' }, { pt: '47 commits meus', en: '47 commits by me' }]
  },
  {
    slug: 'logos-autou', title: 'Logos · Central de Incidentes', year: '2026', featured: true,
    contributors: ['HeitorM50'],
    category: 'personal', collaboration: 'solo', status: { pt: 'Case técnico · Processo seletivo AutoU', en: 'Technical case · AutoU hiring process' },
    summary: {
      pt: 'MVP da central que recebe incidentes de uma frota de 5.000 caminhões e ajuda o analista a decidir o que tratar primeiro: triagem por criticidade, concorrência otimista entre analistas e interface resiliente a falhas de rede.',
      en: 'An MVP of the control room that receives incidents from a 5,000-truck fleet and helps analysts decide what to handle first: triage by severity, optimistic concurrency between analysts and a UI that survives network failures.'
    },
    role: {
      pt: 'Projeto individual: API, interface, testes, deploy e documentação das decisões, entregues como case técnico do processo seletivo da AutoU.',
      en: 'Solo project: API, interface, tests, deployment and decision records, delivered as the technical case for AutoU’s hiring process.'
    },
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'TanStack Query'],
    cover: 'logos-banner', coverWidth: 1280, coverHeight: 640,
    links: { live: 'https://logos-incidentes.vercel.app', source: 'https://github.com/HeitorM50/logos-incidentes' },
    metrics: [
      { pt: '204 testes na API', en: '204 API tests' },
      { pt: '308 testes no front', en: '308 front-end tests' },
      { pt: '13 cenários ponta a ponta', en: '13 end-to-end scenarios' }
    ]
  },
  {
    slug: 'loja-dev', title: 'Loja Dev · Pix com Juntos Se Faz', year: '2026', featured: true,
    contributors: ['HeitorM50'],
    category: 'personal', collaboration: 'solo', status: { pt: 'Desafio técnico · Processo seletivo Full Stack Júnior (Node.js)', en: 'Technical challenge · Junior Full Stack (Node.js) hiring process' },
    summary: {
      pt: 'Loja de produtos digitais com pagamento Pix pelo gateway Juntos Se Faz (staging): o download só é liberado depois do pagamento aprovado, com máquina de estados própria, webhook assinado e nova tentativa que nunca arrisca cobrança duplicada.',
      en: 'A digital products store with Pix payments through the Juntos Se Faz gateway (staging): downloads unlock only after approval, backed by its own state machine, a signed webhook and retries that never risk a double charge.'
    },
    role: {
      pt: 'Projeto individual: API, telas, integração com o gateway, testes em TDD, deploy na AWS e documentação, entregues como desafio técnico de um processo seletivo.',
      en: 'Solo project: API, pages, gateway integration, test-driven development, AWS deployment and documentation, delivered as a hiring-process technical challenge.'
    },
    stack: ['Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Docker', 'AWS'],
    cover: 'lojadev-banner', coverWidth: 1280, coverHeight: 640,
    links: { live: 'https://lojadev.duckdns.org', source: 'https://github.com/HeitorM50/loja-dev-juntosefaz' },
    metrics: [
      { pt: '155 casos de teste em TDD', en: '155 test cases, test-first' },
      { pt: '14/14 verificações no staging real', en: '14/14 checks on the real staging' }
    ]
  },
  {
    slug: 'crianex-hub', title: 'Crianex Hub', year: '2026', featured: true,
    contributors: ['Camile0318', 'HeitorM50', 'HugoFreitass', 'LeoFacB', 'Bappoz', 'Phill-Chill'],
    category: 'team', collaboration: 'team',
    summary: {
      pt: 'Plataforma administrativa e vitrine bilíngue entregue para uma software house e colocada em produção.',
      en: 'An admin platform and bilingual showcase delivered to a software company and shipped to production.'
    },
    role: {
      pt: 'Levantamento de requisitos com o cliente e implementação em equipe sob FDD e Kanban.',
      en: 'Client requirements discovery and team implementation using FDD and Kanban.'
    },
    stack: ['SvelteKit', 'PostgreSQL', 'Supabase', 'Render'],
    cover: 'crianex', coverWidth: 1568, coverHeight: 780,
    links: { live: 'https://crianex.onrender.com', source: 'https://github.com/mdsreq-fga-unb/REQ-2026.1-T02-Crianex-' },
    metrics: [{ pt: 'Produto em produção', en: 'Production product' }, { pt: '66 commits meus', en: '66 commits by me' }]
  },
  {
    slug: 'pmi-sleep-5', organizationId: 'pmi-df', title: 'PMI Sleep 5 · Krilltech', year: '2026', featured: true,
    contributors: ['Edupizzol', 'guxvr', 'HeitorM50', 'Bappoz', 'pedruck'],
    category: 'team', collaboration: 'team', status: { pt: 'Hackathon · PMI-DF', en: 'Hackathon · PMI-DF' },
    recognition: { pt: '1º lugar · Avaliação técnica independente IBM', en: '1st place · Independent IBM technical evaluation' },
    summary: { pt: 'Workspace de análise de crédito que reúne cliente, operação e evidências para apoiar a revisão humana. 1º lugar na avaliação técnica independente da IBM, realizada após o hackathon. Demonstração com dados simulados.', en: 'A credit analysis workspace bringing together customers, operations and evidence to support human review. 1st place in IBM’s independent technical evaluation, held after the hackathon. Demonstration with simulated data.' },
    role: { pt: 'Concepção do produto e das regras de negócio, Product Model Canvas e roteiro do pitch, com participação na implementação em equipe.', en: 'Product concept and business rules, Product Model Canvas and pitch script, with contributions to implementation alongside the team.' },
    stack: ['Product Model Canvas', 'React', 'TypeScript', 'Python'],
    cover: 'pmi-workspace', coverWidth: 1536, coverHeight: 1616,
    links: { source: 'https://github.com/guxvr/PMI-Sleep-5' }
  },
  {
    slug: 'extracao-rda', organizationId: 'mcti', title: 'ExtracaoRDA', year: '2025', featured: true,
    contributors: ['HeitorM50'],
    category: 'personal', collaboration: 'solo',
    summary: {
      pt: 'Aplicação desktop que transforma relatórios PADIS em planilhas validadas e remove a transcrição manual do fluxo.',
      en: 'A desktop app that turns PADIS reports into validated spreadsheets and removes manual transcription from the workflow.'
    },
    role: {
      pt: 'Projeto individual concebido e desenvolvido durante o estágio no MCTI, fora do escopo do time.',
      en: 'A solo project conceived and built during my MCTI internship, outside the team scope.'
    },
    stack: ['Python', 'PyQt', 'PyInstaller', 'pytest'],
    cover: 'extracao-rda-banner', coverWidth: 1280, coverHeight: 640,
    links: {},
    metrics: [{ pt: '0 transcrição manual', en: '0 manual transcription' }, { pt: 'Validação cruzada', en: 'Cross-validation' }]
  },
  {
    slug: 'pibic-dinamica-veicular', organizationId: 'unb', title: 'PIBIC · Dinâmica Veicular', year: '2026', featured: false,
    category: 'academic',
    summary: { pt: 'Modelo multicorpo em C++ validado contra o Project Chrono, com sandbox em Godot.', en: 'A C++ multibody model validated against Project Chrono, with a Godot sandbox.' },
    role: { pt: 'Pesquisa, implementação e documentação técnica por sprint.', en: 'Research, implementation and technical documentation by sprint.' },
    stack: ['C++', 'Godot', 'Chrono'], cover: 'pibic', coverWidth: 1568, coverHeight: 780,
    links: { live: 'https://interactivedynamics.github.io/heitor-docs/' }
  },
  {
    slug: 'dev-second-brain', title: 'dev-second-brain', year: '2026', featured: false,
    contributors: ['HeitorM50'],
    category: 'personal', collaboration: 'solo',
    summary: { pt: 'Servidor MCP local que consulta notas e recupera decisões passadas de projeto.', en: 'A local MCP server that queries notes and retrieves past project decisions.' },
    role: { pt: 'Projeto pessoal, com busca e embeddings locais e sem chave de API.', en: 'Personal project with local search and embeddings and no API key.' },
    stack: ['TypeScript', 'RAG', 'MCP'], cover: 'dev-second-brain-banner', coverWidth: 1280, coverHeight: 640,
    links: { source: 'https://github.com/HeitorM50/dev-second-brain' }
  },
  {
    slug: 'spendproof', title: 'SpendProof', year: '2026', featured: false,
    contributors: ['Edupizzol', 'HeitorM50'],
    category: 'team', collaboration: 'pair', status: { pt: 'Hackathon · Agent Stack 48 (lablab.ai)', en: 'Hackathon · Agent Stack 48 (lablab.ai)' },
    summary: {
      pt: 'Servidor MCP e agente sobre dados oficiais de gasto público (EUA e Brasil): cada número sai com um recibo verificável, e um verificador confere a resposta final contra os recibos.',
      en: 'An MCP server and agent over official public-spending data (US and Brazil): every number comes with a verifiable receipt, and a checker matches the final answer against those receipts.'
    },
    role: {
      pt: 'Em dupla com o Eduardo Dal Pizzol, fiz o lado do agente: núcleo com aprovação humana do plano, cálculos no sandbox Sandcovery, backend HTTP com SSE, interface de apoio e Gemini via Vertex AI com troca de modelo quando a cota acaba.',
      en: 'Working as a pair with Eduardo Dal Pizzol, I built the agent side: the core with human approval of the plan, calculations in a Sandcovery sandbox, an HTTP backend with SSE, the fallback UI and Gemini via Vertex AI with model switching when quota runs out.'
    },
    stack: ['Python', 'FastAPI', 'MCP', 'Gemini', 'Sandcovery'],
    cover: 'spendproof-banner', coverWidth: 1280, coverHeight: 640,
    links: { live: 'https://6biegq1di8ull55kn3mfm97pq.nativelyai.app', source: 'https://github.com/Edupizzol/agent-stack-48' }
  },
  {
    slug: 'rbtree-db', title: 'rbtree-db', year: '2026', featured: false,
    contributors: ['HeitorM50', 'Bappoz'],
    category: 'academic', collaboration: 'pair',
    summary: { pt: 'Banco chave-valor em Rust sobre árvore Rubro-Negra, com range queries e REPL.', en: 'A Rust key-value store built on a Red-Black tree, with range queries and a REPL.' },
    role: { pt: 'Projeto em dupla com benchmarks Criterion.', en: 'Pair project with Criterion benchmarks.' },
    stack: ['Rust', 'Criterion'], cover: 'rbtree-bench', coverWidth: 916, coverHeight: 635,
    links: { source: 'https://github.com/eda2-2026/G18_Arvore_EDA2-2026.1' }
  },
  {
    slug: 'rusty-explorer', title: 'Rusty Explorer', year: '2026', featured: false,
    contributors: ['HeitorM50', 'Bappoz'],
    category: 'academic', collaboration: 'pair',
    summary: { pt: 'Explorador de arquivos usado para comparar algoritmos de ordenação e busca em cenários reais.', en: 'A file explorer used to compare sorting and search algorithms in real scenarios.' },
    role: { pt: 'Implementação e relatório em dupla.', en: 'Pair implementation and report.' },
    stack: ['Rust', 'Ordenação', 'Busca'], cover: 'rusty-explorer', coverWidth: 1041, coverHeight: 692,
    links: { source: 'https://github.com/eda2-2026/G18_Ordenacao_EDA2-2026.1' }
  },
  {
    slug: 'quadtree-compressor', title: 'Quadtree Compressor', year: '2026', featured: false,
    contributors: ['HeitorM50', 'Bappoz'],
    category: 'academic', collaboration: 'pair',
    summary: { pt: 'Compressor de imagens em tons de cinza com Quadtree e formato binário próprio.', en: 'A grayscale image compressor using a Quadtree and a custom binary format.' },
    role: { pt: 'Projeto em dupla com avaliação de compressão e PSNR.', en: 'Pair project evaluating compression and PSNR.' },
    stack: ['Python', 'NumPy', 'Pillow'], cover: 'quadtree', coverWidth: 671, coverHeight: 726,
    links: { source: 'https://github.com/eda2-2026/G18_Busca_EDA2-2026.1' }
  },
  {
    slug: 'crypto-arbitrage-graph', title: 'CryptoArbitrageGraph', year: '2026', featured: false,
    contributors: ['HeitorM50', 'Bappoz'],
    category: 'academic', collaboration: 'team',
    summary: { pt: 'Detecção de arbitragem triangular em cripto com Bellman-Ford e visualização interativa.', en: 'Triangular crypto arbitrage detection with Bellman-Ford and an interactive visualisation.' },
    role: { pt: 'Projeto acadêmico em equipe.', en: 'Academic team project.' },
    stack: ['Python', 'Bellman-Ford'], cover: 'crypto-arbitrage', coverWidth: 1200, coverHeight: 608,
    links: { source: 'https://github.com/eda2-2026/G18_Grafos_EDA2-2026.1' }
  },
  {
    slug: 'alugafacil', title: 'AlugaFacil', year: '2026', featured: false,
    category: 'personal',
    summary: { pt: 'Gerenciador de frota, disponibilidade e ciclo de aluguel para locadora de carros.', en: 'Fleet, availability and rental-cycle management for a car rental company.' },
    role: { pt: 'Frontend Next.js e API Node/Express; repositório privado.', en: 'Next.js frontend and Node/Express API; private repository.' },
    stack: ['Next.js', 'TypeScript', 'Node.js'], links: {}
  },
  {
    slug: 'unbaja-telemetria', organizationId: 'unbaja', title: 'UnBaja · Telemetria embarcada', year: '2024 — 2026', featured: false,
    category: 'embedded', collaboration: 'team',
    status: { pt: 'Sistema embarcado construído', en: 'Embedded system built' },
    summary: { pt: 'Quatro nós ECU em barramento CAN levam os dados dos sensores até o display TFT do piloto.', en: 'Four ECU nodes on a CAN bus carry sensor data to the driver’s TFT display.' },
    role: { pt: 'Leitura de sensores, comunicação entre nós, tratamento dos dados e interface de bordo. Liderança de quatro integrantes da eletrônica.', en: 'Sensor reading, communication between nodes, data processing and the on-board interface. Leadership of four electronics team members.' },
    stack: ['C++', 'ESP32', 'Arduino', 'CAN', 'TFT'], links: {}
  },
  {
    slug: 'baja-telemetry-api', organizationId: 'unbaja', title: 'baja-telemetry-api', year: '2026', featured: false,
    contributors: ['HeitorM50'],
    category: 'embedded', collaboration: 'solo',
    status: { pt: 'Em desenvolvimento', en: 'In development' },
    summary: { pt: 'A próxima etapa da telemetria: guardar o que hoje passa pelo display e permitir a análise após cada teste.', en: 'The next step for telemetry: retain what currently passes through the display and enable analysis after each test.' },
    role: { pt: 'Desenvolvimento do backend da equipe em Kotlin e Spring Boot, com arquitetura, contratos e ingestão inicial de frames CAN.', en: 'Development of the team’s Kotlin and Spring Boot backend, including architecture, contracts and initial CAN frame ingestion.' },
    stack: ['Kotlin', 'Spring Boot', 'PostgreSQL', 'TimescaleDB', 'Docker'],
    links: { source: 'https://github.com/UnBajaSAE/baja-telemetry-api' }
  },
  {
    slug: 'omapkdex', title: 'OmaPkDex', year: '2026', featured: false,
    contributors: ['HeitorM50'],
    category: 'personal', collaboration: 'solo',
    summary: { pt: 'Um companheiro virtual na barra do Omarchy que evolui com o uso de tokens, com coleção, histórico e progressão persistente.', en: 'A virtual companion in the Omarchy bar that evolves with token usage, with a collection, history and persistent progression.' },
    role: { pt: 'Implementação para Linux em Python e QML, lendo os registros locais de uso. Inspirado no PokeTokenBar.', en: 'Linux implementation in Python and QML, reading local usage records. Inspired by PokeTokenBar.' },
    stack: ['Python', 'QML', 'Quickshell'], cover: 'omapkdex', coverWidth: 544, coverHeight: 446,
    links: { source: 'https://github.com/HeitorM50/omapkdex' }
  },
  {
    slug: 'omarchy-gcal', title: 'omarchy-gcal', year: '2026', featured: false,
    contributors: ['HeitorM50'],
    category: 'personal', collaboration: 'solo',
    summary: { pt: 'Google Calendar integrado à barra do desktop, com agenda, cache offline e lembretes nativos.', en: 'Google Calendar integrated into the desktop bar, with an agenda, offline cache and native reminders.' },
    role: { pt: 'Interface QML, autenticação OAuth, sincronização em Python e agendamento de lembretes com systemd.', en: 'QML interface, OAuth authentication, Python synchronization and reminder scheduling with systemd.' },
    stack: ['QML', 'Python', 'OAuth', 'systemd'],
    links: { source: 'https://github.com/HeitorM50/omarchy-gcal' }
  },
  {
    slug: 'ia2-bloodmnist', title: 'IA2 · BloodMNIST', year: '2026', featured: false,
    contributors: ['guxvr', 'HeitorM50'],
    category: 'academic', collaboration: 'pair', status: { pt: 'Pesquisa acadêmica', en: 'Academic research' },
    summary: { pt: 'Comparação de regressão logística, CNN compacta e ResNet18 na classificação de células sanguíneas, sob o mesmo protocolo experimental.', en: 'Comparison of logistic regression, a compact CNN and ResNet18 for blood cell classification under the same experimental protocol.' },
    role: { pt: 'Pipeline de dados, linha de base e transfer learning; Metodologia, Resumo e Conclusão do artigo escrito em dupla.', en: 'Data pipeline, baseline and transfer learning; Methodology, Abstract and Conclusion of the paper written as a pair.' },
    stack: ['Python', 'PyTorch', 'scikit-learn', 'LaTeX'],
    links: { source: 'https://github.com/HeitorM50/IA2-2026.2' }
  }
]

export const projectGroups = [
  { id: 'personal', pt: 'Projetos pessoais', en: 'Personal projects', note: { pt: 'Ferramentas que nasceram de uma necessidade minha.', en: 'Tools that started with a need of my own.' } },
  { id: 'team', pt: 'Hackathons & equipes', en: 'Hackathons & teams', note: { pt: 'Da ideia de produto à construção em conjunto.', en: 'From product concept to building together.' } },
  { id: 'academic', pt: 'Pesquisa & trabalhos acadêmicos', en: 'Research & academic work', note: { pt: 'Algoritmos, experimentos e decisões documentadas.', en: 'Algorithms, experiments and documented decisions.' } }
] as const

export const collaborationLabels = {
  solo: { pt: 'Individual', en: 'Solo' },
  pair: { pt: 'Em dupla', en: 'Pair' },
  team: { pt: 'Em equipe', en: 'Team' }
} as const

export type BenchPhoto = { name: string; width: number; height: number; alt: LocalizedText; caption: LocalizedText }
export const benchPhotos: BenchPhoto[] = [
  {
    name: 'unbaja-prototipo', width: 640, height: 640,
    alt: { pt: 'Protótipo Baja nº 54 da UnBaja, com pintura azul e logo da UnB, estacionado em frente ao painel da competição Baja SAE Brasil.', en: 'UnBaja’s Baja prototype no. 54, with blue livery and the UnB logo, parked in front of the Baja SAE Brasil competition banner.' },
    caption: { pt: 'O protótipo nº 54 da UnBaja na competição Baja SAE Brasil.', en: 'UnBaja’s prototype no. 54 at the Baja SAE Brasil competition.' }
  }
]

export const experiences: Experience[] = [
  {
    period: { pt: '2024 — ATUAL', en: '2024 — NOW' },
    role: { pt: 'Líder de Eletrônica (Sistemas Embarcados)', en: 'Electronics Lead (Embedded Systems)' },
    logo: 'BAJA', organizationId: 'unbaja', company: 'UnBaja — Equipe Baja SAE UnB · Brasília, DF',
    summary: { pt: 'Desenvolvi o sistema de telemetria embarcado do Baja SAE Nacional 2026. São quatro nós ECU, dois Arduinos e um ESP32, comunicando por barramento CAN, com os dados exibidos ao piloto em tempo real num display TFT.', en: 'I built the embedded telemetry system for Baja SAE Nacional 2026. It has four ECU nodes, two Arduinos and one ESP32, communicating over a CAN bus, with data shown to the driver in real time on a TFT display.' },
    detail: { pt: 'Cuidei da cadeia inteira: leitura dos sensores, protocolo entre os nós, tratamento dos dados e a interface de bordo.', en: 'I handled the whole chain: sensor reading, the protocol between nodes, data processing and the on-board interface.' },
    highlight: { pt: 'Lidero quatro integrantes do subsistema de eletrônica, com distribuição de tarefas, planejamento técnico e prestação de contas à universidade.', en: 'I lead four members of the electronics subsystem, handling task distribution, technical planning and accountability to the university.' },
    metricValue: { pt: '4 ECUs', en: '4 ECUs' },
    metric: { pt: 'Nós independentes trocando dados em tempo real por barramento CAN.', en: 'Independent nodes exchanging data in real time over a CAN bus.' },
    stack: ['ESP32', 'Arduino', 'CAN', 'C++']
  },
  {
    period: { pt: '2025 — 2026', en: '2025 — 2026' },
    role: { pt: 'Estágio no MCTI — Product Owner Jr.', en: 'Internship at MCTI — Junior Product Owner' },
    logo: 'MCTI', organizationId: 'mcti', company: 'Ministério da Ciência, Tecnologia e Inovação · Brasília, DF',
    summary: { pt: 'Estágio no MCTI como Product Owner Jr. do NOVO SIGPLANI, plataforma que atende ao programa PADIS. O papel vinha da participação no Scrum semanal do produto.', en: "Internship at MCTI as Junior Product Owner for NOVO SIGPLANI, the platform serving the PADIS programme. The role came from taking part in the product's weekly Scrum." },
    detail: { pt: 'Refinamento de regras de negócio, reporte de erros e priorização junto ao Product Owner.', en: 'Business-rule refinement, bug reporting and prioritisation with the Product Owner.' },
    highlight: { pt: 'Por iniciativa própria, desenvolvi sozinho o ExtracaoRDA, automação em Python que lê PDFs de RDA e gera planilhas Excel.', en: 'On my own initiative, I single-handedly built ExtracaoRDA, a Python automation that reads RDA PDFs and generates Excel spreadsheets.' },
    metricValue: { pt: '0 manual', en: '0 manual' },
    metric: { pt: 'A transcrição manual dos relatórios saiu do fluxo dos analistas.', en: "Manual transcription of the reports left the analysts' workflow." },
    stack: ['Scrum', 'Python', 'regex', 'Excel']
  },
  {
    period: { pt: '2026 — ATUAL', en: '2026 — NOW' },
    role: { pt: 'Pesquisador — Iniciação Científica', en: 'Undergraduate Researcher' },
    logo: 'UnB', organizationId: 'unb', company: 'Universidade de Brasília (UnB) · Brasília, DF',
    summary: { pt: 'Pesquisa em dinâmica veicular. Modelo multicorpo em C++ validado contra o Project Chrono, com um sandbox na engine Godot para estudar powertrain, torque e suspensão. A entrega prevista inclui um artigo científico.', en: 'Research in vehicle dynamics. C++ multibody model validated against Project Chrono, with a sandbox in the Godot engine to study powertrain, torque and suspension. Deliverables include a scientific paper.' },
    detail: { pt: 'Modelagem da movimentação do veículo em terreno irregular, em C++ sobre a engine Godot.', en: 'Modelling vehicle movement over irregular terrain, in C++ on the Godot engine.' },
    highlight: { pt: 'Documentação técnica publicada em Docusaurus e atualizada a cada sprint semanal.', en: 'Technical documentation published in Docusaurus and updated each weekly sprint.' },
    metricValue: { pt: '7 frentes', en: '7 workstreams' },
    metric: { pt: 'Frentes de trabalho mapeadas, cinco já publicadas na documentação.', en: 'Workstreams mapped, five already published in the documentation.' },
    stack: ['C++', 'Godot', 'Chrono', 'Docusaurus']
  },
  {
    period: { pt: 'AGO — OUT 2026', en: 'AUG — OCT 2026' },
    role: { pt: '1º lugar · Hackathon IBM TechXchange 2026', en: '1st place · IBM TechXchange 2026 Hackathon' },
    logo: 'IBM', organizationId: 'ibm', company: 'IBM TechXchange 2026 · Pre-conference Dev Day Hackathon',
    summary: { pt: 'Com a equipe OsBiruBob, de cinco integrantes, conquistei o 1º lugar com o Hindsight: uma ferramenta que analisa sessões do IBM Bob e identifica desperdício de contexto e custo.', en: 'With the five-person OsBiruBob team, I won 1st place with Hindsight: a tool that analyses IBM Bob sessions and identifies wasted context and cost.' },
    detail: { pt: 'Executei o experimento A/B com a mesma tarefa, commit e prompt: 25,9% menos overhead fixo e 19,7% menos custo de API ao mudar a configuração do agente.', en: 'I ran the A/B experiment with the same task, commit and prompt: 25.9% less fixed overhead and 19.7% lower API cost after changing the agent configuration.' },
    highlight: { pt: 'Também entreguei o esqueleto React com Vite, três detectores de desperdício e o deploy estático com CI.', en: 'I also delivered the React skeleton with Vite, three waste detectors and the static CI deployment.' },
    metricValue: { pt: '1º lugar', en: '1st place' },
    metric: { pt: 'Equipe OsBiruBob · IBM TechXchange 2026 Pre-conference Dev Day Hackathon.', en: 'OsBiruBob team · IBM TechXchange 2026 Pre-conference Dev Day Hackathon.' },
    stack: ['TypeScript', 'React', 'Vite', 'Vitest']
  },
  {
    period: { pt: '2026 · PÓS-HACKATHON', en: '2026 · POST-HACKATHON' },
    role: { pt: '1º lugar · Avaliação técnica independente da IBM', en: '1st place · Independent IBM technical evaluation' },
    logo: 'PMI', organizationId: 'pmi-df', company: 'Sleep 5 · Desafio com IBM Bob · Hackathon PMI-DF',
    summary: { pt: 'Nossa equipe Sleep 5 ficou em primeiro lugar na avaliação técnica independente da IBM, baseada nos repositórios entregues para o desafio de risco de crédito no agronegócio da Krill Tech.', en: 'Our Sleep 5 team placed first in IBM’s independent technical evaluation of the repositories submitted for Krill Tech’s agricultural credit-risk challenge.' },
    detail: { pt: 'Parecer emitido após o hackathon, com critérios próprios: pitch e Project Canvas não foram considerados.', en: 'The review was issued after the hackathon, using separate criteria: the pitch and Project Canvas were not considered.' },
    highlight: { pt: 'Destaque do parecer: melhor rigor técnico e científico, com testes automatizados, scoring fundamentado e transparência sobre as limitações.', en: 'Review highlight: strongest technical and scientific rigor, with automated tests, grounded scoring and transparency about limitations.' },
    metricValue: { pt: '1º lugar', en: '1st place' },
    metric: { pt: 'Resultado da equipe na avaliação técnica da IBM — independente da classificação do hackathon.', en: 'Team result in IBM’s technical evaluation — separate from the hackathon ranking.' },
    stack: ['React', 'TypeScript', 'Python', 'Vitest', 'Playwright']
  }
]

export const stackGroups = [
  { pt: 'Linguagens', en: 'Languages', items: ['Python', 'TypeScript', 'C++', 'Rust', 'Kotlin', 'QML'] },
  { pt: 'Web & dados', en: 'Web & data', items: ['React', 'SvelteKit', 'Node.js', 'D3.js', 'PostgreSQL', 'Supabase', 'Spring Boot', 'PyTorch'] },
  { pt: 'Infra & testes', en: 'Infra & testing', items: ['Docker', 'GitHub Actions', 'pytest', 'Vitest', 'Git', 'Linux'] },
  { pt: 'Embarcados & simulação', en: 'Embedded & simulation', items: ['ESP32', 'Arduino', 'CAN', 'TFT', 'Godot', 'Chrono'] }
] as const

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function caseHref(project: Project, locale: Locale) {
  return locale === 'pt' ? `/projetos/${project.slug}/` : `/en/projects/${project.slug}/`
}
