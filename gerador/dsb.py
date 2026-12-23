# Gera a página do dev-second-brain: site/projetos/dev-second-brain/ em português e site/en/projects/dev-second-brain/ em inglês.
# Cada texto é um par (português, inglês). A cena e o visual ficam em cena.js e pagina.css, na pasta em português.
# As decisões e os números vêm dos repositórios citados em cada resposta.
import os
from html import escape
U='https://heitorm50.github.io/';GH='https://github.com/HeitorM50/'
PT,EN='projetos/dev-second-brain/','en/projects/dev-second-brain/'
# pergunta, origem, decisão antiga, resposta, detalhe, fonte
Q=[
(('Por que a IA não decide sozinha no HumanoBill?',"Why doesn't the AI decide alone in HumanoBill?"),('HumanoBill, decisão C03','HumanoBill, decision C03'),None,
 ('A IA extrai e explica. O motor de regras decide.','AI extracts and explains. The rules engine decides.'),('É determinístico e testável.','It is deterministic and testable.'),'humanobill/blob/main/docs/09-decisoes.md'),
(('E se dois analistas mexerem no mesmo incidente?','What if two analysts edit the same incident?'),('Logos, 18 de outubro de 2026','Logos, October 18, 2026'),None,
 ('Cada incidente tem uma versão. Quem chega depois é avisado.','Every incident has a version. Whoever comes second is told.'),('Descartado: travar o registro durante a edição. A trava ficaria presa se a aba fechasse.','Rejected: locking the record while editing. The lock would get stuck if the tab closed.'),'logos-incidentes/blob/main/docs/decisoes/0002-concorrencia-otimista.md'),
(('Qual é o visual do HumanoBill?','What does HumanoBill look like?'),('HumanoBill, 16 de novembro de 2026','HumanoBill, November 16, 2026'),('Fintech, limpo e confiante','Fintech, clean and confident'),
 ('Marca-texto em blocos.','Highlighter blocks.'),('A decisão mudou. A antiga continua guardada, marcada como revista.','The decision changed. The old one is still kept, marked as revised.'),'humanobill/blob/main/docs/09-decisoes.md'),
(('O Hindsight envia meus dados?','Does Hindsight upload my data?'),('Hindsight','Hindsight'),None,
 ('Não. Tudo roda no navegador.','No. Everything runs in the browser.'),('Código, caminhos e prompts nunca saem da máquina.','Code, paths and prompts never leave the machine.'),'OsBiruBob/blob/main/README.md'),
(('Quando adotamos o Kubernetes?','When did we adopt Kubernetes?'),('Nenhuma ficha','No card'),None,
 ('Não encontrei registro.','I found no record.'),('Se a decisão não existe, ele diz isso. Não inventa.','If the decision does not exist, it says so. It does not make one up.'),None),
]
V=[(('A sessão fecha.','The session ends.'),('A conversa com o agente é resumida sozinha.','The conversation with the agent is summarized automatically.')),
(('O dia vira registro.','The day goes on record.'),('O projeto passa a saber onde parou.','The project now knows where it stopped.')),
(('Um revisor decide.','A reviewer decides.'),('Outro agente aprova ou descarta cada decisão, com o motivo escrito.','Another agent approves or discards each decision, with the reason in writing.')),
(('Nada se perde.','Nothing gets lost.'),('Na próxima sessão, o agente já começa sabendo.','In the next session, the agent already knows.'))]
FICHAS=('Sem login|Centavos, nunca float|A IA lê, a regra decide|Um incidente, um responsável|Arquivo nunca salvo|Web primeiro|Versão é número|Lista, não cards|Licença MIT|Sem domínio próprio|Uma chamada de IA|Mapa fica para depois|JSON por projeto|Tudo no navegador|Por quê?|Decidido',
 'No login|Cents, never floats|AI reads, rules decide|One incident, one owner|File never saved|Web first|Version is a number|List, not cards|MIT license|No custom domain|A single AI call|Map comes later|JSON per project|All in the browser|Why?|Decided')
def pagina(e):
    L=lambda a,b:escape(b if e else a,quote=False);t=lambda p:L(*p)
    r='../../../' if e else '../../';b=r+PT if e else '';home=r+('en/' if e else '');aqui,outra=(EN,PT) if e else (PT,EN)
    titulo='dev-second-brain | Heitor Ricardo';desc=L('Uma memória que guarda as decisões dos projetos e responde por que cada coisa foi feita.','A memory that keeps project decisions and answers why each thing was done.')
    voos=''.join(f'\n  <p>{t(a)}<small>{t(d)}</small></p>' for a,d in V)
    qas=''.join(f'\n  <article class="qa"><h3>{t(p)}</h3><div><small>{t(o)}</small>{f"<s>{t(v)}</s>" if v else ""}<h3>{t(a)}</h3><p>{t(d)}</p>'+(f'<a href="{GH}{f}">{L("Fonte","Source")}: {f.split("/")[-1]}</a>' if f else '')+'</div></article>' for p,o,v,a,d,f in Q)
    linhas=lambda ls:' '.join(f'<span>{x}</span>' for x in ls)
    return f'''<!DOCTYPE html>
<html lang="{L('pt-BR','en')}"><head><meta charset="utf-8"><title>{titulo}</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#ff4a26"><meta name="description" content="{desc}">
<link rel="icon" type="image/svg+xml" href="{b}favicon.svg"><link rel="canonical" href="{U}{aqui}"><link rel="alternate" hreflang="pt-BR" href="{U}{PT}"><link rel="alternate" hreflang="en" href="{U}{EN}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Heitor Ricardo"><meta property="og:locale" content="{L('pt_BR','en_US')}"><meta property="og:url" content="{U}{aqui}"><meta property="og:title" content="{titulo}"><meta property="og:description" content="{desc}"><meta property="og:image" content="{U}{PT}{L('og.jpg','og-en.jpg')}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{L('Um ponto de interrogação gigante feito de fichas, ao lado da frase Por que eu fiz assim','A giant question mark made of cards, next to the words Why did I do this')}"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="{b}anybody.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="{b}pagina.css"><script type="module" src="{b}cena.js"></script></head>
<body data-fichas="{L(*FICHAS)}">
<a class="pula" href="#a3">{L('Ir para as perguntas','Skip to the questions')}</a>
<header class="topo"><b>dev-second-brain</b><nav aria-label="{L('Principal','Main')}"><a class="codigo" href="{GH}dev-second-brain">{L('Código no GitHub','Code on GitHub')}</a><a href="{home}#gaveta">{L('Portfólio','Portfolio')}</a><a href="{r}{outra}" lang="{L('en','pt-BR')}" hreflang="{L('en','pt-BR')}">{L('English','Português')}</a></nav></header>
<main>
<section class="ato" id="a0">
  <h1>{linhas([L('Por que','Why did'),L('eu fiz','I do'),L('assim','this')+'<i>?</i>'])}</h1>
  <p class="lide">{L('Construí uma memória que guarda as decisões dos meus projetos e responde essa pergunta por mim.','I built a memory that keeps the decisions of my projects and answers that question for me.')}</p>
</section>
<section class="ato" id="a1"><div class="fixo tras"><h2>{linhas([L('Você sabia.','You knew.'),L('Esqueceu.','You forgot.')])}</h2></div></section>
<section class="ato" id="a2"><div class="voo">{voos}
</div></section>
<section class="ato" id="a3">
  <div class="fixo tras"><h2>{L('Pergunte','Ask why')}</h2></div>{qas}
  <div class="fixo frente"><div class="balcao"><div class="pergs" role="group" aria-label="{L('Perguntas','Questions')}"></div><div class="lugar" aria-live="polite"><div class="carta"></div></div></div>
  <p class="dica">{L('Decisões reais, respostas prontas para esta demonstração. Arraste para girar o arquivo.','Real decisions, answers prepared for this demo. Drag to spin the archive.')}</p></div>
</section>
<section class="ato" id="a4">
  <div class="fixo tras"><h2>{linhas([L('Porque','Because'),L('está',"it's on"),L('anotado','record')+'<i class="sr">!</i>'])}</h2></div>
  <div class="fixo frente"><div class="fecho"><p>{L('Em 97% das perguntas de teste, a nota certa aparece entre as cinco primeiras. A busca roda inteira na minha máquina.','In 97% of the test questions, the right note is in the top five. The search runs entirely on my machine.')}</p><div><a href="{GH}dev-second-brain">{L('Ver como foi feito','See how it was built')}</a><a href="{home}">{L('Conhecer o Heitor','Meet Heitor')}</a></div><small>{L('Feito por Heitor Ricardo. Medição de 14/08/2026.','Made by Heitor Ricardo. Measured on August 14, 2026.')}</small></div></div>
</section>
</main>
</body></html>
'''
def gera_dsb():
    for e,d in enumerate((PT,EN)):
        os.makedirs('../site/'+d,exist_ok=True);open('../site/'+d+'index.html','w').write(pagina(e))
