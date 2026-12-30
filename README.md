# heitorm50.github.io

Meu portfólio. Uma gota de vidro com líquido verde-lima atravessa a página, distorce o texto e muda de papel a cada seção: vira tinta, estilhaça as capas dos projetos, monta um troféu e enche a tela no contato.

No ar em https://heitorm50.github.io, em português e inglês.

## Como funciona

- `site/` é o que vai ao ar. HTML, CSS e JavaScript nativos, com a cena em WebGL2 escrita à mão, sem biblioteca 3D.
- `gerador/base.html`: estilo, cena e interações.
- `gerador/dados.cjs`: os projetos, com capa, tecnologias, contribuidores e estudo de caso.
- `gerador/gera.cjs`: os demais textos. Junta tudo e grava `site/index.html` e `site/en/index.html`.
- `gerador/paginas.py`: páginas próprias de alguns projetos (`casos.py`, `dsb.py`, `orca.py`) e o sitemap.
- `site/midia/`: imagens da página inicial.

Sem JavaScript, sem WebGL2 ou com movimento reduzido, entra uma versão estática com o mesmo conteúdo.

## Comandos

```bash
npm install
npm run dev    # http://localhost:8123
npm run gera   # depois de mudar conteúdo ou estilo em gerador/
npm test       # ou só uma parte: npm test -- inicio | casos | cena
```

O deploy sai da branch `main`, pelo GitHub Actions, depois dos testes.

Lenis é distribuído sob licença MIT. Big Shoulders e Geologica, sob a SIL Open Font License 1.1.
