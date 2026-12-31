# Geht jede Erklärung (erklaeren.js) ganz durch: alle Schritte, alle Hilfen, falsche und richtige Antwort, alle Fragen, „Jetzt üben“
# Aufruf: Testserver auf Port 8765, dann python3 pruefe_erklaeren.py [Breite Höhe]
import sys
from playwright.sync_api import sync_playwright
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (390,844)
U='http://localhost:8765/basistraining/'
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]; g=b.new_page(viewport={'width':W,'height':H},reduced_motion='reduce'); g.on('pageerror',lambda e:er.append(str(e)))
    g.add_init_script("{const s=window.setTimeout; window.setTimeout=(f,ms,...a)=>s(f,(ms||0)/12,...a)}")     # Tipp-Pausen verkürzen
    g.goto(U); g.wait_for_selector('.menue'); E=g.evaluate("BT_ERKLAEREN")
    print('UNVOLLSTÄNDIG',g.evaluate("[...new Set(Object.keys(BT_ERKLAEREN).map(k=>k.split(':')[0]))].flatMap(i=>[i,...BT_THEMEN[i].EINHEITEN.filter(e=>e.name!=='Alles gemischt').map(e=>i+':'+e.nr)]).filter(k=>!BT_ERKLAEREN[k])"))
    def ansicht(k,wo):
        m=g.evaluate("(()=>{const r=[...document.querySelectorAll('.chat .chip')].map(x=>x.getBoundingClientRect()),c=document.querySelector('.chat').getBoundingClientRect();return [r.every(x=>x.left>=0&&x.right<=innerWidth),document.documentElement.scrollWidth<=innerWidth,[...document.querySelectorAll('.erk-b')].every(x=>x.scrollWidth<=x.clientWidth+1),[...document.querySelectorAll('.chat img')].every(x=>x.naturalWidth&&x.getBoundingClientRect().right<=innerWidth)]})()")
        if not all(m): print('ANSICHT',k,wo,m)
    def tippe(t): g.locator('.chat .chip').nth([x.startswith('Erklär') if t=='Erklär' else x==t for x in namen()].index(True)).click(); g.wait_for_timeout(60); g.wait_for_selector('.chat .chips, .chat .menue, .spur')
    namen=lambda: g.locator('.chat .chip').all_inner_texts()
    for k,x in E.items():
        i=k.split(':')[0]; g.goto(U+'?thema='+i); g.wait_for_selector('.menue')
        g.locator('.menue button',has_text='Thema erklären' if ':' not in k else g.evaluate("k=>BT_THEMEN[k[0]].EINHEITEN[k[1]].name",k.split(':'))).first.click(); g.wait_for_timeout(80); g.wait_for_selector('.chips')
        if ':' in k: tippe('Erklär')
        s=0
        while 'Weiter' in namen():
            for h in ('Noch ein Beispiel','Einfacher erklären'):
                if h in namen(): tippe(h)
            ansicht(k,s); s+=1; tippe('Weiter')
        if s!=len(x['s']): print('SCHRITTE',k,s)
        tippe(x['f'][1][1]); tippe(x['f'][1][0]); ansicht(k,'Frage')
        for f,_ in x['q']: tippe(f)
        ansicht(k,'Ende'); r=namen(); tippe('Jetzt üben'); g.wait_for_timeout(150); print(k,s,'Schritte',r,'Aufgabe' if g.locator('.spur').count() else 'Menü')
    print(W,er)
