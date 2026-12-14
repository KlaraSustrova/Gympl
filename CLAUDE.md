# Web s výukovými materiály z chemie

Statický web (GitHub Pages z větve `main`, kořen repozitáře) pro třídy sekunda, tercie, kvarta, kvinta.
Adresa: https://klarasustrova.github.io/Gympl/

## Přidání nového materiálu
Klára (učitelka) chce, aby se nové materiály připravené v projektu rovnou přidávaly na web a pushovaly do `main` (souhlasila s pushem do main).

1. Na web patří JEN pracovní listy a PDF prezentací. NIKDY testy, klíče, řešení, verze s odpověďmi ani učitelské verze
   (názvy obsahující Test, klic/klíč, KLIC, reseni/řešení, s_odpovedmi, s_resenim, UČITEL/Učitel). Ani materiály se jmény žáků.
2. Jen PDF. Když existuje jen .docx/.pptx, převeď na PDF (`soffice --headless --convert-to pdf`).
3. PDF nad ~15 MB zmenši: `python3 tools/zmensi_pdf.py vstup.pdf materialy/<trida>/<soubor>.pdf` (limit GitHubu je 100 MB, build odmítne > 50 MB).
4. Zkopíruj do `materialy/<sekunda|tercie|kvarta|kvinta>/` s jednoduchým názvem bez diakritiky a mezer (např. `7-kyseliny-pl.pdf`).
5. Přidej záznam do `tools/materialy.json` k tématu se správným číslem (pořadí podle čísel v názvech souborů / tematického plánu).
   Typ je `Prezentace`, `Pracovní list` nebo `Aktivita`. Nové téma vlož na správné místo podle čísla.
6. Spusť `python3 tools/build.py` (přegeneruje `index.html`), commitni a pushni do `main`.
7. Stránky `sekunda.html` atd. jsou jen přesměrování na `index.html#<trida>`.
8. build.py přidává k CSS/JS ?v=<čas>, aby prohlížeče nenačítaly starou verzi z cache.
