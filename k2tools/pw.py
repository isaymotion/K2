import json, subprocess, sys, time
from playwright.sync_api import sync_playwright
BASE='http://127.0.0.1:8130/'
ROUTES=['','chapters','review','drugs','tools','how-to-use','weak','bee','bee/plan','bee/weeks','bee/peer','bee/weak','bee/rapid/w1/mix','bee/team/all','exam','teach','mistakes','bookmarks','glossary','helpers','compare','updates','all-highyield','progress','whats-new','about','search/lithium','drugs/lithium','drugs/compare','drugs/drill','tools/phq9','c/ch05/guide']
srv=subprocess.Popen([sys.executable,'-m','http.server','8130','--bind','127.0.0.1','-d','/home/claude/k2'],stdout=subprocess.DEVNULL,stderr=open('/home/claude/k2tools/http.log','w'))
time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h in ((1280,800),(390,844)):
        ctx=b.new_context(viewport={'width':w,'height':h},color_scheme='light',service_workers='block')
        ctx.route(lambda u: not u.startswith(BASE), lambda r: r.abort())
        pg=ctx.new_page(); errs=[]
        pg.on('pageerror',lambda e: errs.append('PAGE '+str(e)))
        pg.on('console',lambda m: errs.append(m.type+' '+m.text+' '+str(m.location.get('url'))) if m.type in('error','warning') and 'ERR_FAILED' not in m.text else None)
        pg.goto(BASE); pg.wait_for_selector('.home2')
        for r in ROUTES:
            n=len(errs); pg.evaluate('h=>location.hash=h','#/'+r); time.sleep(0.5)
            t=pg.inner_text('main')[:90].replace('\n',' | ')
            over=pg.evaluate('document.documentElement.scrollWidth-window.innerWidth')
            print(w,r or 'home',('ERR %s'%errs[n:]) if errs[n:] else 'ok',('OVERFLOW %d'%over) if over>0 else '',t)
            pg.screenshot(path='/home/claude/k2shots/%d-%s.png'%(w,(r or 'home').replace('/','_')))
        pg.evaluate('location.hash="#/"'); time.sleep(0.4)
        for th in ('dark','light'):
            pg.evaluate('t=>document.documentElement.setAttribute("data-theme",t)',th); time.sleep(0.3)
            pg.screenshot(path='/home/claude/k2shots/%d-home-%s.png'%(w,th))
        # tours: quick and every topic
        pg.goto(BASE+'#/how-to-use'); pg.wait_for_selector('[data-howto-start]')
        ids=pg.eval_on_selector_all('[data-howto-start]','els=>els.map(e=>e.getAttribute("data-howto-start"))')
        print('tour topics',ids)
        for tid in ids:
            n=len(errs); pg.goto(BASE+'#/how-to-use'); pg.reload(); pg.wait_for_selector('[data-howto-start]')
            if tid: pg.eval_on_selector('#hw-'+tid,'d=>d.open=true')
            pg.eval_on_selector('[data-howto-start="%s"]'%tid,'e=>e.click()'); steps=0; miss=[]
            for i in range(30):
                try: pg.wait_for_selector('.hw-cap [data-hw]',timeout=4000)
                except Exception: break
                time.sleep(0.5)
                if 'not showing right now' in pg.inner_text('.hw-cap'): miss.append(pg.inner_text('.hw-cap h2'))
                nx=pg.query_selector('.hw-cap [data-hw="next"]')
                if not nx:
                    pg.click('.hw-cap [data-hw="end"]'); break
                nx.click(); steps+=1; time.sleep(0.4)
            print(w,'tour',tid or 'quick','steps',steps,'missing',miss,errs[n:])
        # backup round trip and rejection of a Kaplan Study file
        pg.goto(BASE+'#/progress'); pg.wait_for_selector('#bk-export')
        with pg.expect_download() as d: pg.click('#bk-export')
        path=d.value.path(); data=json.load(open(path)); print('backup',data['app'],d.value.suggested_filename)
        pg.on('dialog',lambda d:d.accept())
        pg.set_input_files('#bk-file',path); time.sleep(1.5); pg.wait_for_load_state(); pg.wait_for_selector('#bk-undo'); print('own import ok, undo visible',pg.is_visible('#bk-undo'))
        for obj in ({'app':'kaplan-study','format':1,'data':{'theme':'"dark"'}},{'format':'ks-study-companion-progress','version':1,'data':{'theme':'dark'}}):
            open('/home/claude/k2tools/foreign.json','w').write(json.dumps(obj)); pg.set_input_files('#bk-file','/home/claude/k2tools/foreign.json'); time.sleep(0.5); print('foreign ->',pg.inner_text('#bk-status'))
        open('/home/claude/k2tools/own2.json','w').write(json.dumps({'format':'k2-study-companion-progress','version':1,'data':{'theme':'light'}}))
        pg.set_input_files('#bk-file','/home/claude/k2tools/own2.json'); time.sleep(0.3); print('k2 progress file ->',pg.inner_text('#bk-status'))
        time.sleep(3); pg.wait_for_selector('.site-foot'); print('keys',pg.evaluate('Object.keys(localStorage).concat(Object.keys(sessionStorage))'))
        ctx.close()
    # service worker: install, cache names, foreign caches kept, offline
    ctx=b.new_context(); pg=ctx.new_page(); ctx.route(lambda u: not u.startswith(BASE), lambda r: r.abort())
    pg.goto(BASE+'manifest.webmanifest')
    pg.evaluate('Promise.all(["kaplan-study-90.13.4","ks-companion-1"].map(n=>caches.open(n)))')
    pg.goto(BASE); pg.wait_for_selector('.home2'); pg.evaluate('navigator.serviceWorker.ready.then(()=>1)'); time.sleep(2)
    print('caches',pg.evaluate('caches.keys()'), pg.evaluate('caches.open("k2-study-1.0.0").then(c=>c.keys()).then(k=>k.length)'))
    pg.reload(); pg.wait_for_selector('#off-state'); time.sleep(1); print('offline panel:',pg.inner_text('#off-state'))
    ctx.set_offline(True); pg.reload(); pg.wait_for_selector('.home2'); print('offline reload ok')
    b.close()
finally:
  srv.terminate()
