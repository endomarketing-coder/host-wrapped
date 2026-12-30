import sys,re,json,secrets,datetime as dt,collections,zipfile,pathlib,openpyxl,qrcode
from PIL import Image
url=(sys.argv[1] if len(sys.argv)>1 else 'https://SEU-DOMINIO.vercel.app').rstrip('/')
REF=dt.date(2026,12,30); M='janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'.split()
P=pathlib.Path; [P(d).mkdir(parents=True,exist_ok=True) for d in ('site/d','site/img','privado/qr')]
def data(v):
    if isinstance(v,dt.datetime): return v.date()
    try: return dt.datetime.strptime(str(v).strip(),'%d/%m/%Y').date()
    except ValueError: return None
ws=openpyxl.load_workbook('base/colaboradores.xlsx',data_only=True).worksheets[0]
L=[]
for r in ws.iter_rows(min_row=2,values_only=True):
    if not r[0]: continue
    r=[str(x).strip() if isinstance(x,str) else x for x in r]+['']*8
    L.append(dict(nome=r[1] or r[0],chave=r[0],adm=data(r[2]),fundador='fundador' in str(r[2]).lower(),nasc=data(r[3]),cargo=r[5],hist=r[6] or '',obs=(r[7] or '').lower()))
meses=collections.Counter(p['nasc'].month for p in L if p['nasc'])
tf=P('privado/tokens.json'); T=json.loads(tf.read_text()) if tf.exists() else {}
for f in P('site/d').glob('*.json'): f.unlink()
for f in P('privado/qr').glob('*.png'): f.unlink()
linhas=''
for p in L:
    a,n=p['adm'],p['nasc']; t=T.setdefault(p['chave'],secrets.token_urlsafe(9))
    o=dict(nome=p['nome'],fundador=p['fundador'])
    if a:
        dias=(REF-a).days; meses_casa=(REF.year-a.year)*12+REF.month-a.month-(REF.day<a.day); anos,m=divmod(meses_casa,12)
        tempo=' e '.join(x for x in [f"{anos} {'ano' if anos==1 else 'anos'}" if anos else '',f"{m} {'mês' if m==1 else 'meses'}" if m else ''] if x) or f'{dias} dias'
        turma=[q['nome'] for q in L if q is not p and q['adm'] and q['adm'].year==a.year]
        titulo='Raiz das conexões' if anos>=8 else 'Patrimônio do HOST' if anos>=4 else 'Coleção de histórias' if anos>=2 else 'Conexão em alta' if anos>=1 else 'Nova frequência'
        o.update(inicio=f'{M[a.month-1]} de {a.year}',ano=a.year,dias=dias,tempo=tempo,turma=turma)
    else: titulo='Onde a conexão começou' if p['fundador'] else 'Sintonia própria'
    o['titulo']=titulo
    if n:
        iguais=[q['nome'] for q in L if q is not p and q['nasc'] and (q['nasc'].day,q['nasc'].month)==(n.day,n.month)]
        c=meses[n.month]; pos=1+len({v for v in meses.values() if v>c})
        o['niver']=dict(dia=f'{n.day} de {M[n.month-1]}',mes=M[n.month-1],iguais=iguais,qtd=c,pos=pos)
    h=re.match(r'[Dd]e (.+?) (?:pra|gerente) ',p['hist'])
    if h: o['anterior']=h[1][0].upper()+h[1][1:].replace('cmv','CMV')
    o['cargo']=p['cargo']
    o['conquistas']=[txt for k,txt in [('destaque do mês','Destaque do mês em uma convenção mensal'),('destaque do ano','Destaque do ano na Convenção Anual'),('revelação do ano','Revelação do ano na Convenção Anual')] if k in p['obs']]
    P(f'site/d/{t}.json').write_text(json.dumps(o,ensure_ascii=False))
    link=f'{url}/p/{t}'; arq=re.sub(r'\W+','-',p['nome'])+'.png'
    qrcode.make(link,box_size=16,border=3).save('privado/qr/'+arq)
    linhas+=f'<li><b>{p["nome"]}</b> <a href="{link}">abrir retrospectiva</a> <a href="qr/{arq}" download>baixar QR</a></li>'
tf.write_text(json.dumps(T,ensure_ascii=False,indent=1))
with zipfile.ZipFile('privado/qrcodes.zip','w') as z:
    for f in P('privado/qr').glob('*.png'): z.write(f,f.name)
P('privado/painel.html').write_text(f'<meta charset="utf-8"><body style="font:16px/2 sans-serif"><h1>HOST Wrapped: {len(L)} colaboradores</h1><a href="qrcodes.zip">Baixar todos os QR Codes (ZIP)</a><ul>{linhas}</ul>')
im=Image.open('base/identidade.png').convert('RGB'); k=im.width/2296
for nome,box in [('host',(155,580,500,685)),('conexoes',(80,1115,575,1310))]:
    c=im.crop([int(v*k) for v in box])
    al=c.split()[2].point(lambda v:max(0,min(255,(v-90)*3)))
    s=Image.new('RGBA',c.size,(245,246,236,0)); s.putalpha(al); s.save(f'site/img/{nome}.png')
com=[p for p in L if p['adm']]
print(len(L),'pessoas |',len(com),'com data |',sum(p['adm'].year==2026 for p in com),'em 2026 | meses adm',collections.Counter(p['adm'].month for p in com).most_common(2),'| niver',meses.most_common(4),'| históricos',sum(bool(p['hist']) for p in L),'| futuras',[p['nome'] for p in com if p['adm']>REF])
