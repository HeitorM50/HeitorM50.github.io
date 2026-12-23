# heitorm50.github.io

Meu portfólio: uma cabeça androide em 3D que se abre conforme a página rola. A câmera percorre os circuitos, e cada peça apresenta um projeto.

No ar em https://heitorm50.github.io

## Como funciona

- `site/` é o que vai ao ar, sem etapa de build. HTML, CSS e módulos JavaScript nativos.
- `site/cena.js`: câmera, rolagem e resolução dinâmica. `pecas.js`: as peças. `tinta.js`: material e contorno a nanquim. `malha.js`: lê `pecas.gz`, a geometria já calculada. `orbita.js`: os projetos em volta da cabeça.
- `site/pecas.gz`: gerado por `gerador/assa.mjs`, que roda `pecas.js` com as formas de `gerador/malha.js`.
- `gerador/cabeca.js`: placas da cabeça, esculpidas como campo de distância em `gerador/head.py` (Blender) e compactadas por `gerador/empacota.py`.
- `gerador/gera.py`: todo o conteúdo. Gera `site/index.html` e, com as traduções de `gerador/ingles.py`, `site/en/index.html`.

## Comandos

```bash
npm install
npm run dev    # http://localhost:8123
npm run gera   # depois de mudar o conteúdo em gerador/gera.py
npm run assa   # depois de mudar a forma das peças em site/pecas.js
npm test       # links, acessibilidade, larguras, menu, redirecionamentos e 3D
```

Refazer a escultura:

```bash
blender -b --factory-startup --python gerador/head.py -- tudo
python3 gerador/empacota.py
npm run assa
```

O deploy sai da branch `main`, pelo GitHub Actions, depois dos testes.

Three.js e Lenis são distribuídos sob licença MIT.
