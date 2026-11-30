import type { Locale } from './portfolio'

// Posts do Heitor no LinkedIn durante o IBM TechXchange 2026, do anúncio da vitória
// no hackathon ao último dia em Atlanta. O texto é o do próprio post; posts escritos
// só em inglês ganharam uma tradução fiel, sem fatos novos. A data é a de publicação.
type Text = Record<Locale, string>

type Photo = { name: string; width: number; height: number; alt: Text }

export type TechxchangePost = {
  id: string
  label: Text
  date: Text
  title: Text
  body: Record<Locale, string[]>
  url: string
  // a primeira foto é a principal; as demais viram miniaturas
  photos: Photo[]
}

const post = (activity: string) => `https://www.linkedin.com/feed/update/urn:li:activity:${activity}/`

export const techxchangePosts: TechxchangePost[] = [
  {
    id: 'vitoria',
    label: { pt: 'HACKATHON // VITÓRIA', en: 'HACKATHON // WIN' },
    date: { pt: '25 set. 2026', en: 'Sep 25, 2026' },
    title: { pt: 'Vencemos o Pre-conference Dev Day Hackathon', en: 'We won the Pre-conference Dev Day Hackathon' },
    body: {
      pt: [
        'O desafio era usar o IBM Bob, o agente de programação com IA da IBM, para melhorar um fluxo de desenvolvimento. Enquanto a maioria das equipes usou o Bob para construir ferramentas, nós decidimos construir uma ferramenta que deixa o próprio Bob melhor.',
        'Assim nasceu o Hindsight. Ele lê sessões exportadas do Bob, direto no navegador e sem nenhum dado sair da máquina, e aponta onde a configuração do agente está gerando desperdício: arquivos lidos várias vezes, novas tentativas depois de falhas, contexto que nunca foi documentado. Depois gera a configuração corrigida (AGENTS.md, .bobignore, modos customizados) e prova a melhoria rodando a mesma tarefa de novo e medindo a diferença.',
        'Minha parte favorita: os dados da nossa demo vieram das sessões que usamos para construir o próprio Hindsight. A ferramenta analisou os próprios criadores.',
        'Como parte do prêmio, fomos para o IBM TechXchange 2026 em Atlanta, de 26 a 29 de outubro.'
      ],
      en: [
        'The challenge was to use IBM Bob, IBM’s AI coding agent, to improve a development workflow. While most teams used Bob to build tools, we decided to build a tool that makes Bob itself better.',
        'That’s how Hindsight was born. It reads exported Bob sessions, right in the browser with no data leaving your machine, and pinpoints where the agent’s configuration is causing waste: files read over and over, retries after failures, context that was never documented. It then generates the corrected configuration (AGENTS.md, .bobignore, custom modes) and proves the improvement by running the same task again and measuring the difference.',
        'My favorite part: the data in our demo came from the sessions we used to build Hindsight itself. The tool analyzed its own creators.',
        'As part of the prize, we’re heading to IBM TechXchange 2026 in Atlanta, October 26–29.'
      ]
    },
    url: post('7509382788937285632'),
    photos: [{
      name: 'hindsight-winner', width: 1440, height: 1440,
      alt: { pt: 'Arte oficial de vencedor do IBM TechXchange 2026 Pre-conference Dev Day Hackathon, com troféu e a mensagem Our team won.', en: 'Official IBM TechXchange 2026 Pre-conference Dev Day Hackathon winner artwork, featuring a trophy and the words Our team won.' }
    }]
  },
  {
    id: 'chegada',
    label: { pt: 'ATLANTA // CHEGADA', en: 'ATLANTA // ARRIVAL' },
    date: { pt: '26 out. 2026', en: 'Oct 26, 2026' },
    title: { pt: 'Usamos o Bob para deixar o Bob melhor', en: 'We used Bob to make Bob better' },
    body: {
      pt: [
        'Algumas semanas atrás recebemos a notícia de que a nossa equipe, OsBiruBob, tinha vencido o IBM TechXchange 2026 Pre-conference Dev Day Hackathon. Hoje estamos em Atlanta para a conferência.',
        'O nosso projeto, o Hindsight, usa o IBM Bob para analisar as próprias sessões e logs e ajustar a configuração do agente (AGENTS.md, modos customizados e subagentes). Em resumo: usamos o Bob para deixar o Bob melhor.',
        'O que ficou de quem construiu: agentes de IA ficam muito melhores quando a configuração deles é tratada como algo a medir e melhorar, e não algo que se escreve uma vez e se esquece. É isso que mais quero explorar aqui nesta semana, com quatro dias de sessões e labs sobre o rumo do desenvolvimento assistido por IA.',
        'A foto é de casa, na UnB – Faculdade do Gama, onde tudo começou.'
      ],
      en: [
        'A few weeks ago, we got the news that our team OsBiruBob had won the IBM TechXchange 2026 Pre-conference Dev Day Hackathon. Today, we’re in Atlanta for the conference.',
        'Our project, Hindsight, uses IBM Bob to analyze its own sessions and logs and tune the agent’s configuration (AGENTS.md, custom modes, and subagents). In short, we used Bob to make Bob better.',
        'What stuck with me from building it: AI agents get much better when you treat their configuration as something to measure and improve, not something you write once and forget. That’s what I’m most curious to explore here this week, with four days of sessions and labs about where AI-assisted development is heading.',
        'The photo is from back home, at UnB – Faculdade do Gama, where it all started.'
      ]
    },
    url: post('7520461731668635648'),
    photos: [{
      name: 'hindsight-equipe', width: 900, height: 1200,
      alt: { pt: 'Os cinco integrantes da equipe OsBiruBob em frente a um prédio da Universidade de Brasília, segurando o banner de vencedores do IBM TechXchange 2026 Pre-conference Dev Day Hackathon.', en: 'The five members of the OsBiruBob team in front of a University of Brasília building, holding the IBM TechXchange 2026 Pre-conference Dev Day Hackathon winners banner.' }
    }, {
      name: 'techxchange-chegada-equipe', width: 1280, height: 960,
      alt: { pt: 'A equipe OsBiruBob reunida em volta de uma mesa com notebooks, em uma sala da UnB.', en: 'The OsBiruBob team gathered around a table with laptops in a room at UnB.' }
    }]
  },
  {
    id: 'dia-1',
    label: { pt: 'DIA 01 // NETWORKING', en: 'DAY 01 // NETWORKING' },
    date: { pt: '27 out. 2026', en: 'Oct 27, 2026' },
    title: { pt: 'Primeiro dia em Atlanta', en: 'Day one in Atlanta' },
    body: {
      pt: [
        'Primeiro dia do IBM TechXchange 2026 em Atlanta: concluído, e foi um ótimo começo.',
        'Conhecemos muita gente — IBMers, desenvolvedores e estudantes do mundo todo — e tivemos conversas que já fizeram a viagem valer a pena. Estar numa sala cheia de pessoas construindo com as mesmas ferramentas que você usa todo dia tem algo diferente.'
      ],
      en: [
        'Day one at IBM TechXchange 2026 in Atlanta: done, and it was a great start.',
        'We met a lot of people today, including IBMers, developers, and students from all over the world, and had conversations that already made the trip worth it. There’s something different about being in a room full of people building with the same tools you use every day.'
      ]
    },
    url: post('7520888018812030976'),
    photos: [{
      name: 'techxchange-dia-1', width: 800, height: 1066,
      alt: { pt: 'A equipe em frente às letras gigantes da IBM no saguão do centro de convenções do IBM TechXchange 2026, em Atlanta.', en: 'The team in front of the giant IBM letters in the IBM TechXchange 2026 convention center lobby in Atlanta.' }
    }]
  },
  {
    id: 'dia-2',
    label: { pt: 'DIA 02 // LABS', en: 'DAY 02 // LABS' },
    date: { pt: '27 out. 2026', en: 'Oct 27, 2026' },
    title: { pt: 'Um dia inteiro de mão na massa', en: 'All hands-on' },
    body: {
      pt: [
        'Participei de dois labs do time da IBM, incluindo sessões com Ahmed Azraq: “Shift Left Security with HashiCorp Vault and IBM Bob” e “Build AI agents through Launch Bob in watsonx Orchestrate”.',
        'O que levei: o Bob é mais útil quando está embutido no próprio fluxo de trabalho — pegando problemas de segurança cedo no desenvolvimento ou orquestrando agentes de ponta a ponta — em vez de ser algo que se abre ao lado.'
      ],
      en: [
        'I joined two labs from the IBM team, including sessions with Ahmed Azraq: “Shift Left Security with HashiCorp Vault and IBM Bob” and “Build AI agents through Launch Bob in watsonx Orchestrate.”',
        'My takeaway: Bob is most useful when it is built into the workflow itself, catching security issues early in development or orchestrating agents end to end, instead of being something you open on the side.'
      ]
    },
    url: post('7520946088443576320'),
    photos: [{
      name: 'techxchange-dia-2', width: 1280, height: 960,
      alt: { pt: 'Heitor em uma selfie com Ahmed Azraq, que segura um adesivo do IBM Bob, na área dos labs.', en: 'Heitor in a selfie with Ahmed Azraq, who holds an IBM Bob sticker, in the labs area.' }
    }, {
      name: 'techxchange-dia-2-equipe', width: 1280, height: 960,
      alt: { pt: 'Selfie da equipe com crachás do evento no pavilhão do IBM TechXchange.', en: 'Team selfie with event badges in the IBM TechXchange hall.' }
    }, {
      name: 'techxchange-dia-2-labs', width: 1280, height: 960,
      alt: { pt: 'Área dos labs no pavilhão do IBM TechXchange, com estações de computador montadas.', en: 'The labs area in the IBM TechXchange hall, with computer stations set up.' }
    }]
  },
  {
    id: 'dia-3',
    label: { pt: 'DIA 03 // SESSÕES', en: 'DAY 03 // SESSIONS' },
    date: { pt: '28 out. 2026', en: 'Oct 28, 2026' },
    title: { pt: 'Sessões, networking e Atlanta', en: 'Sessions, networking and Atlanta' },
    body: {
      pt: [
        'O terceiro dia foi de sessões e networking: ótimas palestras e conversas ainda melhores com IBMers e desenvolvedores do mundo todo.',
        'E o dia não terminou no centro de convenções: fechamos a noite no Georgia Aquarium e no World of Coca-Cola, dois dos lugares mais icônicos de Atlanta.'
      ],
      en: [
        'Today was all about sessions and networking: great talks, and even better conversations with IBMers and developers from all over the world.',
        'And the day didn’t end at the convention center. We closed the night at the Georgia Aquarium and the World of Coca-Cola, two of Atlanta’s most iconic spots.'
      ]
    },
    url: post('7521417380414275585'),
    photos: [{
      name: 'techxchange-dia-3', width: 1280, height: 960,
      alt: { pt: 'A equipe sentada em um banco no World of Coca-Cola, em Atlanta, sob um painel antigo da Coca-Cola.', en: 'The team sitting on a bench at the World of Coca-Cola in Atlanta, below a vintage Coca-Cola billboard.' }
    }]
  },
  {
    id: 'ultimo-dia',
    label: { pt: 'ÚLTIMO DIA // CERTIFICAÇÕES', en: 'LAST DAY // CERTIFICATIONS' },
    date: { pt: '30 out. 2026', en: 'Oct 30, 2026' },
    title: { pt: 'Duas certificações IBM', en: 'Two IBM certifications' },
    body: {
      pt: [
        'Último dia de IBM TechXchange 2026, e que semana.',
        'Encerrei o evento com duas certificações IBM: IBM Certified Bob v2 Developer – Associate e IBM Artificial Intelligence v1 – Associate. Sair de Atlanta com elas, depois de uma semana inteira de labs e palestras sobre exatamente esses temas, foi o fechamento perfeito.',
        'Agradeço à IBM pela oportunidade, a Dennis Bly pelo apoio ao longo da semana e ao meu time pela parceria do hackathon até aqui.'
      ],
      en: [
        'Last day of IBM TechXchange 2026, and what a week.',
        'I closed out the event with two IBM certifications: IBM Certified Bob v2 Developer – Associate and IBM Artificial Intelligence v1 – Associate. Earning them in Atlanta, after a full week of labs and sessions on these exact topics, was the perfect way to wrap up.',
        'Thanks to IBM for the opportunity, to Dennis Bly for the support throughout the week, and to my team for the partnership, from the hackathon all the way here.'
      ]
    },
    url: post('7522126063284477952'),
    photos: [{
      name: 'techxchange-ultimo-dia', width: 1280, height: 960,
      alt: { pt: 'Heitor e Philipe mostrando os crachás do IBM TechXchange com o adesivo I Got Certified.', en: 'Heitor and Philipe showing their IBM TechXchange badges with the I Got Certified sticker.' }
    }, {
      name: 'techxchange-ultimo-dia-bob', width: 800, height: 1066,
      alt: { pt: 'Heitor em uma selfie ao lado de uma estátua do mascote do IBM Bob, com capacete azul.', en: 'Heitor in a selfie next to a statue of the IBM Bob mascot wearing a blue hard hat.' }
    }, {
      name: 'techxchange-ultimo-dia-atlanta', width: 1280, height: 960,
      alt: { pt: 'A equipe em frente a um letreiro colorido de Atlanta, ao entardecer.', en: 'The team in front of a colourful Atlanta sign at dusk.' }
    }]
  }
]
