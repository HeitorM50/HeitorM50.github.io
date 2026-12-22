# heitorm50.github.io

Meu portfólio: uma cabeça androide em 3D que se abre conforme a página rola. A câmera percorre os circuitos, e cada peça apresenta um projeto.

No ar em https://heitorm50.github.io

## Como funciona

- `site/` é o que vai ao ar, sem etapa de build. HTML, CSS e módulos JavaScript nativos.
- `site/cena.js`: câmera, rolagem e resolução dinâmica. `pecas.js`: as peças. `tinta.js`: material e contorno a nanquim. `malha.js`: geometria.
- `site/cabeca.js`: placas da cabeça, esculpidas como campo de distância em `gerador/head.py` (Blender) e compactadas por `gerador/empacota.py`.
- `gerador/gera.py`: todo o conteúdo. Gera `site/index.html` e, com as traduções de `gerador/ingles.py`, `site/en/index.html`.

## Comandos

```bash
npm install
npm run dev    # http://localhost:8123
npm run gera   # depois de mudar o conteúdo em gerador/gera.py
npm test       # links, acessibilidade, larguras, menu, redirecionamentos e 3D
```

Refazer a escultura:

```bash
blender -b --factory-startup --python gerador/head.py -- tudo
python3 gerador/empacota.py
```

O deploy sai da branch `main`, pelo GitHub Actions, depois dos testes.

Three.js e Lenis são distribuídos sob licença MIT.
