# Gera as páginas próprias de projeto e o sitemap. Uso: npm run gera
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
from casos import gera_casos
from dsb import gera_dsb
from orca import gera_orca
gera_casos();gera_dsb();gera_orca()
