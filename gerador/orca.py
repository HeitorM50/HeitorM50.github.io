# Gera a página do Painel de Runs: site/projetos/orca-painel-runs/ em português e site/en/projects/orca-painel-runs/ em inglês.
# Cada texto é um par (português, inglês). A cena e o visual ficam em cena.js e pagina.css, na pasta em português.
# As tarefas, a pergunta e a tela do painel são as do exemplo de testes do plugin.
import os
from html import escape
U='https://heitorm50.github.io/';REPO='https://github.com/HeitorM50/orca-painel-runs'
PT,EN='projetos/orca-painel-runs/','en/projects/orca-painel-runs/'
ETAPAS=[('Planejar','Plan'),('Aprovar','Approve'),('Executar','Execute'),('Verificar','Verify'),('Revisar','Review'),('Entregar','Deliver')]
def pagina(e):
    L=lambda a,b:escape(b if e else a,quote=False)
    r='../../../' if e else '../../';b=r+PT if e else '';home=r+('en/' if e else '');aqui,outra=(EN,PT) if e else (PT,EN)
    titulo=L('Painel de Runs | Heitor Ricardo','Painel de Runs | Heitor Ricardo');desc=L('Um plugin do Orca que mostra, ao vivo, o que cada agente de IA está fazendo e quando um deles precisa de você.','An Orca plugin that shows, live, what each AI agent is doing and when one of them needs you.')
    T=lambda n,*ls:f'<{n}>'+' '.join(f'<span>{L(*l)}</span>' for l in ls)+f'</{n}>'
    ato=lambda i,tit,corpo,extra='',at='':f'\n<section id="s{i}"><div class="fixo">{tit}{extra}<div class="corpo"{at}>{corpo}</div></div></section>'
    atos=[
     ato(0,T('h1',('Solte o','Release'),('bando','the pod')),f"<p>{L('Vários agentes de IA trabalhando ao mesmo tempo. Um painel que mostra o que cada um está fazendo.','Several AI agents working at the same time. One panel that shows what each of them is doing.')}</p>"),
     ato(1,T('h2',('Um plano.','One plan.'),('O seu sim.','Your yes.')),f"<p>{L('O coordenador divide o objetivo em tarefas e escolhe um agente para cada uma. Ninguém sai antes de você aprovar.','The coordinator splits the goal into tasks and picks an agent for each one. Nobody leaves before you approve.')}</p><p class=\"acoes\"><button class=\"bt\" type=\"button\" id=\"aprova\">{L('Aprovar o plano','Approve the plan')}</button></p>"),
     ato(2,T('h2',('Cada um','Each in'),('na sua raia','its own lane')),f"<p>{L('Uma tarefa por agente, cada um na sua própria cópia do repositório.','One task per agent, each in its own copy of the repository.')}</p>"),
     ato(3,T('h2',('Precisa','Waiting'),('de você','for you')),f"<p id=\"pergunta\">{L('Breakpoint em 768px?','Breakpoint at 768px?')}</p><p id=\"resposta\">{L('A tarefa 1 parou numa decisão. O painel chama, e o agente espera.','Task 1 stopped at a decision. The panel calls you, and the agent waits.')}</p><p class=\"acoes\" id=\"escolha\"><button class=\"bt\" type=\"button\" data-r=\"{L('Respondido. O agente volta ao trabalho com o seu sim.','Answered. The agent goes back to work with your yes.')}\">{L('Sim','Yes')}</button><button class=\"bt dois\" type=\"button\" data-r=\"{L('Respondido. O agente vai propor outro valor.','Answered. The agent will suggest another value.')}\">{L('Não','No')}</button></p>",at=' aria-live="polite"'),
     ato(4,T('h2',('Ninguém','No one'),('se revisa','self-reviews')),f"<p>{L('Quem revisa é um agente de outro fornecedor, nunca o autor. Depois, o diff chega até você.','The reviewer is an agent from another vendor, never the author. Then the diff reaches you.')}</p>"),
     ato(5,T('h2',('Tudo numa janela','All in one window')),f"<p>{L('Etapas, tarefas, decisões e a arquitetura antes e depois, dentro do Orca.','Stages, tasks, decisions and the architecture before and after, inside Orca. The interface is in Portuguese.')}</p>",
       extra=f"<img src=\"{b}painel.webp\" width=\"1280\" height=\"800\" alt=\"{L('Tela do Painel de Runs: uma de quatro tarefas pronta, duas esperando você, as seis etapas da Run e a arquitetura antes e depois, com o Menu mobile em verde','Painel de Runs screen: one of four tasks done, two waiting for you, the six stages of the Run and the architecture before and after, with the new mobile menu in green')}\">"),
     ato(6,T('h2',('Entregue','Delivered')),f"<p>{L('O painel é aberto e funciona com qualquer Run do Orca. O motor que comanda os agentes é meu e, por enquanto, privado.','The panel is open source and works with any Orca Run. The engine that commands the agents is mine and, for now, private.')}</p><p class=\"acoes\"><a class=\"bt\" href=\"{REPO}\">{L('Ver como foi feito','See how it was built')}</a><a class=\"bt dois\" href=\"{home or './'}\">{L('Conhecer o Heitor','Meet Heitor')}</a></p><p class=\"nota\">{L('Feito por Heitor Ricardo. O exemplo da página é o dos testes do plugin.','Made by Heitor Ricardo. The example on this page comes from the plugin tests.')}</p>")]
    return f'''<!DOCTYPE html>
<html lang="{L('pt-BR','en')}"><head><meta charset="utf-8"><title>{titulo}</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#8ff5ec"><meta name="description" content="{desc}">
<link rel="icon" type="image/svg+xml" href="{b}favicon.svg"><link rel="canonical" href="{U}{aqui}"><link rel="alternate" hreflang="pt-BR" href="{U}{PT}"><link rel="alternate" hreflang="en" href="{U}{EN}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Heitor Ricardo"><meta property="og:locale" content="{L('pt_BR','en_US')}"><meta property="og:url" content="{U}{aqui}"><meta property="og:title" content="{titulo}"><meta property="og:description" content="{desc}"><meta property="og:image" content="{U}{PT}{L('og.jpg','og-en.jpg')}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{L('Orcas nadando em volta das palavras Solte o bando, debaixo da água','Orcas swimming around the words Release the pod, under water')}"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="{b}dela.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="{b}pagina.css"><script type="module" src="{b}cena.js"></script></head>
<body data-tarefas="{L('1 Header responsivo/antigravity|2 Testes do CV/antigravity|3 Sitemap/copilot|4 Docs/na fila','1 Responsive header/antigravity|2 Résumé tests/antigravity|3 Sitemap/copilot|4 Docs/queued')}">
<a class="pula" href="#s3">{L('Ir para a parte interativa','Skip to the interactive part')}</a>
<header class="topo"><b>Painel de Runs</b><nav aria-label="{L('Principal','Main')}"><a class="codigo" href="{REPO}">{L('Código no GitHub','Code on GitHub')}</a><a href="{home}#gaveta">{L('Portfólio','Portfolio')}</a><a href="{r}{outra}" lang="{L('en','pt-BR')}" hreflang="{L('en','pt-BR')}">{L('English','Português')}</a></nav></header>
<main>{''.join(atos)}
</main>
<aside aria-label="{L('Etapas da Run','Run stages')}"><ol id="rumo" class="fora">{''.join(f'<li><span>{L(*x)}</span></li>' for x in ETAPAS)}</ol></aside>
</body></html>
'''
def gera_orca():
    for e,d in enumerate((PT,EN)):
        os.makedirs('../site/'+d,exist_ok=True);open('../site/'+d+'index.html','w').write(pagina(e))
