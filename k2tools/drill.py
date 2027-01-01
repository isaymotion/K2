import subprocess,sys,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,'-m','http.server','8130','--bind','127.0.0.1','-d','/home/claude/kaplanstudy'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':390,'height':844},service_workers='block')
    pg.route(lambda u: not u.startswith('http://127.0.0.1:8130/'), lambda r: r.abort())
    pg.goto('http://127.0.0.1:8130/#/drugs/drill'); time.sleep(6)
    print('source overflow', pg.evaluate('document.documentElement.scrollWidth-window.innerWidth'))
    b.close()
finally: srv.terminate()
