# Vorstellung vor dem Start: jedes Thema und jedes Unterthema hat ein Lernziel, jede Zeile im Menü führt über „Los geht's“ zur Aufgabe
# Aufruf: Testserver auf Port 8765, dann python3 pruefe_lernziele.py [Breite Höhe [Themen mit Komma]]
import sys
from playwright.sync_api import sync_playwright
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (390,844)
U='http://localhost:8765/basistraining/'
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]; g=b.new_page(viewport={'width':W,'height':H}); g.on('pageerror',lambda e:er.append(str(e)))
    g.goto(U+'?x=1'); g.wait_for_selector('.menue')
    r=g.evaluate("""(()=>{const out=[];let n=0;for(const i of Object.keys(BT_THEMEN)){const B=BT_THEMEN[i];const z=(BT_ZIELE.Z[i]||'').split('\\n').filter(Boolean),soll=B.EINHEITEN?B.EINHEITEN.length-1:1;if(z.length!==soll)out.push(i+' '+z.length+' statt '+soll);z.forEach(t=>{n++;const [a,c]=t.split('|');if(!a||!c||!/[.“]$/.test(a.trim())||!/[.]$/.test(c.trim())||t.length>230)out.push(i+': '+t)})}return [n,out]})()""")
    print(r[0],'Lernziele',r[1]); n=0
    for i in (sys.argv[3].split(',') if len(sys.argv)>3 else g.evaluate("Object.keys(BT_THEMEN).filter(i=>BT_THEMEN[i].MENUE)")):
        g.goto(U+'?thema='+i); g.wait_for_selector('.menue'); z=g.locator('.menue button b').all_inner_texts()
        for k,t in enumerate(z):
            g.goto(U+'?thema='+i); g.wait_for_selector('.menue'); g.locator('.menue button').nth(k).click(); g.wait_for_selector('.chip.haupt',timeout=5000)
            m=g.evaluate("(()=>{const r=document.querySelector('.chip.haupt').getBoundingClientRect();return [r.bottom<=innerHeight,document.documentElement.scrollWidth<=innerWidth,[...document.querySelectorAll('.msg.ich, .msg')].some(x=>x.textContent.includes('Danach'))]})()")
            if not all(m): print('ANSICHT',i,t,m)
            if t not in ('Check In','Thema erklären'):
                g.locator('.chip.haupt').click(); g.wait_for_timeout(450)
                if g.locator('#b-los').count(): g.locator('#b-los').click(); g.wait_for_timeout(100)
                if not g.locator('.spur').count() and 'schreiben' not in t: print('KEIN START',i,t)
            n+=1
    print(W,n,'Zeilen gestartet',er)
