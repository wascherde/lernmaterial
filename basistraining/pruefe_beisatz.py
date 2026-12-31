# Jeder Menüpunkt (außer der Fächerwahl) hat einen Beisatz in einer Zeile. Aufruf: Testserver auf Port 8765, dann python3 pruefe_beisatz.py [Breite Höhe]
import sys
from playwright.sync_api import sync_playwright
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (390,844)
U='http://localhost:8765/basistraining/'; n=0
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]; g=b.new_page(viewport={'width':W,'height':H},reduced_motion='reduce'); g.on('pageerror',lambda e:er.append(str(e)))
    def gehe(pfad):
        g.goto(U+'?fach='+pfad[0]); g.wait_for_selector('.menue')
        for i in pfad[1:]: g.locator('.menue button').nth(i).click(); g.wait_for_timeout(30)
    def pruefe(pfad,wo):
        global n
        gehe(pfad); g.evaluate('document.fonts.ready.then(()=>1)'); g.wait_for_timeout(60); r=g.evaluate("[...document.querySelectorAll('.menue button')].map(b=>{const s=b.querySelector('small');return [b.querySelector('b').textContent,s?s.textContent:'',s?Math.round(s.getBoundingClientRect().height/parseFloat(getComputedStyle(s).lineHeight||20)):0,s?s.getClientRects().length&&s.offsetHeight:0,!!b.querySelector('.pf')]})")
        for i,(t,k,_,h,tief) in enumerate(r):
            n+=1
            if not k: print('OHNE',wo,t)
            elif h>26: print('ZWEI ZEILEN',wo,t,'|',k)
            if k and k==t: print('GLEICH',t)
            if tief:
                gehe(pfad+[i])
                if g.locator('.menue').count() and g.locator('.menue button b').first.inner_text()!=r[0][0] and len(pfad)<5: pruefe(pfad+[i],wo+' › '+t)
    for f in ('mathe','deutsch','englisch'): pruefe([f],f)
    print(W,n,'Zeilen',er)
