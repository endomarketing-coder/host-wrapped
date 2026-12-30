# HOST Wrapped 2026
1. `pip install -r requirements.txt`
2. Publique a pasta `site` na Vercel (`cd site && npx vercel --prod`) e anote o domínio.
3. `python gerar.py https://seu-dominio.vercel.app` e publique `site` de novo.
4. Abra `privado/painel.html`: links, prévias, QR individuais e ZIP.

Atualizar dados: substitua `base/colaboradores.xlsx` e repita os passos 3 e 2. Os links se mantêm enquanto `privado/tokens.json` for preservado.
Nunca publique `privado/` nem `base/`.
