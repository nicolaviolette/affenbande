css=open('src/style.css').read()
js='\n'.join(open('src/'+f).read() for f in ['data.js','art.js','app1.js','app2.js','app3.js','app4.js'])
html=f'''<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Affenbande</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
{css}
</style></head><body>
<header class="top" id="top"></header>
<main id="main"><div class="wrap page"><h1>Affenbande</h1><p>Lade …</p></div></main>
<nav class="bnav" id="bnav" aria-label="Navigation"></nav>
<div id="sheet"></div><div id="toast" aria-live="polite"></div>
<script>
(()=>{{'use strict';
{js}
}})();
</script></body></html>'''
open('index.html','w').write(html)
print(len(html))
