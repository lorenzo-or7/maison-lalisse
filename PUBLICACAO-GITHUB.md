# Publicar no GitHub

1. Crie um repositório público vazio: `maison-lalisse` (sem README).
2. Extraia o ZIP e abra PowerShell na pasta extraída.
3. Rode:

```powershell
git init
git branch -M main
git add .
git commit -m "Initial commit: Maison Lalisse showcase"
git remote add origin https://github.com/lorenzo-or7/maison-lalisse.git
git push -u origin main
```

4. No GitHub, abra Settings > Pages > Build and deployment > Source: GitHub Actions.
5. Veja Actions; após o deploy: https://lorenzo-or7.github.io/maison-lalisse/

O projeto tem base relativa (`./`) e suporta hospedagem em subpasta.

Aviso: confirme autorização para publicar a marca, fotos, depoimentos, endereços e valores. Não inclui backend.
