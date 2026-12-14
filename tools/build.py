"""Vygeneruje index.html z tools/materialy.json. Spuštění: python3 tools/build.py"""
import os, html, json, time
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=ROOT
PREZ='Prezentace'; PL='Pracovní list'; AKT='Aktivita'
D=json.load(open(os.path.join(ROOT,'tools','materialy.json'),encoding='utf-8'))
C=[(g['slug'],g['nazev'],g['popis'],[(t['cislo'],t['nazev'],[(m['typ'],m['nazev'],None,m['soubor']) for m in t['materialy']]) for t in g['temata']]) for g in D]
for g in D:
    for t in g['temata']:
        for m in t['materialy']:
            p=os.path.join(ROOT,'materialy',g['slug'],m['soubor'])
            assert os.path.exists(p), 'Chybí soubor: '+p
            assert os.path.getsize(p)<50*1048576, 'Soubor je větší než 50 MB, nejdřív ho zmenši: '+p
def size(n): return f'{n/1048576:.1f} MB'.replace('.',',') if n>1048576 else f'{round(n/1024)} kB'
E=html.escape
ART={
'sekunda':'''<svg viewBox="0 0 200 200" class="art"><g fill="none" stroke="currentColor" stroke-width="1"><circle cx="100" cy="95" r="34"/><circle cx="52" cy="140" r="20"/><circle cx="148" cy="140" r="20"/><line x1="78" y1="120" x2="66" y2="127"/><line x1="122" y1="120" x2="134" y2="127"/></g><g fill="currentColor" font-family="Cormorant Garamond,serif" font-size="22" text-anchor="middle"><text x="100" y="103">O</text><text x="52" y="148">H</text><text x="148" y="148">H</text></g><path d="M60 92 A48 48 0 0 1 140 92" fill="none" stroke="currentColor" stroke-dasharray="2 5"/><text x="100" y="40" fill="currentColor" font-size="11" text-anchor="middle" font-family="Jost,sans-serif" letter-spacing="3">104,5°</text></svg>''',
'tercie':'''<svg viewBox="0 0 200 200" class="art"><g stroke="currentColor" stroke-width="1" fill="none">'''+''.join(f'<line x1="{40+i*40}" y1="40" x2="{40+i*40}" y2="160"/><line x1="40" y1="{40+i*40}" x2="160" y2="{40+i*40}"/>' for i in range(4))+'</g>'+''.join(f'<circle cx="{40+x*40}" cy="{40+y*40}" r="{9 if (x+y)%2 else 5}" fill="{"currentColor" if (x+y)%2 else "#0a0f17"}" stroke="currentColor"/>' for x in range(4) for y in range(4))+'</svg>',
'kvarta':'''<svg viewBox="0 0 200 200" class="art"><g fill="none" stroke="currentColor" stroke-width="1.2"><polygon points="100,40 152,70 152,130 100,160 48,130 48,70"/><circle cx="100" cy="100" r="34" stroke-dasharray="3 4"/><line x1="100" y1="40" x2="100" y2="12"/><line x1="152" y1="70" x2="176" y2="56"/><line x1="152" y1="130" x2="176" y2="144"/><line x1="100" y1="160" x2="100" y2="188"/><line x1="48" y1="130" x2="24" y2="144"/><line x1="48" y1="70" x2="24" y2="56"/></g></svg>''',
'kvinta':'''<svg viewBox="0 0 200 200" class="art"><g fill="none" stroke="currentColor" stroke-width="1"><ellipse cx="100" cy="100" rx="80" ry="28"/><ellipse cx="100" cy="100" rx="80" ry="28" transform="rotate(60 100 100)"/><ellipse cx="100" cy="100" rx="80" ry="28" transform="rotate(120 100 100)"/></g><circle cx="100" cy="100" r="9" fill="currentColor"/><circle cx="180" cy="100" r="4" fill="currentColor"/><circle cx="60" cy="31" r="4" fill="currentColor"/><circle cx="60" cy="169" r="4" fill="currentColor"/></svg>''',
}
V=time.strftime('%Y%m%d%H%M')
secs=[];nav=[]
for k,(slug,name,desc,topics) in enumerate(C,1):
    tl=[];cnt=0
    for num,title,items in topics:
        li=[]
        for typ,label,src,dest in items:
            sz=os.path.getsize(f'{OUT}/materialy/{slug}/{dest}');cnt+=1
            cls={PREZ:'prez',PL:'pl',AKT:'akt'}.get(typ,'akt')
            li.append(f'<li><a href="materialy/{slug}/{dest}" target="_blank" rel="noopener"><span class="tag {cls}">{typ}</span><span class="label">{E(label)}</span><span class="size">PDF · {size(sz)}</span><span class="arrow" aria-hidden="true">↗</span></a></li>')
        n='<span class="tnum">✦</span>' if num=='+' else f'<span class="tnum">{num.zfill(2) if num.isdigit() else num}</span>'
        tl.append(f'<article class="topic">{n}<div><h3>{E(title)}</h3><ul>{"".join(li)}</ul></div></article>')
    nav.append(f'<a href="#{slug}">{name}</a>')
    secs.append(f'''<section class="grade" id="{slug}">
<div class="ghost" aria-hidden="true">{name}</div>
<div class="wrap grid">
 <div class="intro"><p class="kicker">Třída {k:02d}</p><h2>{name}</h2><p class="desc">{E(desc)}</p><p class="count">{cnt} materiálů</p>{ART[slug]}</div>
 <div class="topics">{"".join(tl)}</div>
</div></section>''')
doc=f'''<!DOCTYPE html>
<html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Chemie – výukové materiály</title>
<meta name="description" content="Prezentace a pracovní listy z chemie pro sekundu, tercii, kvartu a kvintu.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css?v={V}">
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚗️</text></svg>"></head>
<body>
<nav class="topbar" id="topbar"><a class="brand" href="#top">Chemie</a><div class="links">{"".join(nav)}</div></nav>
<header class="hero" id="top">
 <canvas id="particles" aria-hidden="true"></canvas>
 <div class="hero-in">
  <p class="eyebrow">Výukové materiály · gymnázium</p>
  <h1>CHEMIE</h1>
  <p class="sub">Prezentace a pracovní listy z hodin</p>
  <div class="pick">{"".join(nav)}</div>
 </div>
 <a class="scroll" href="#{C[0][0]}"><span>Dolů</span><svg viewBox="0 0 24 24" width="14" height="14"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></a>
</header>
<blockquote class="quote wrap"><p>„Nic v životě není třeba se bát, je to jen třeba pochopit.“</p><cite>Marie Curie-Skłodowská</cite></blockquote>
{"".join(secs)}
<footer class="wrap"><span>Chemie · výukové materiály</span><a href="#top">Nahoru ↑</a></footer>
<script src="particles.js?v={V}"></script>
</body></html>
'''
open(f'{OUT}/index.html','w',encoding='utf-8').write(doc)
for slug,name,*_ in C:
    open(f'{OUT}/{slug}.html','w',encoding='utf-8').write(f'<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=index.html#{slug}"><title>{name}</title></head><body><a href="index.html#{slug}">{name}</a></body></html>\n')
