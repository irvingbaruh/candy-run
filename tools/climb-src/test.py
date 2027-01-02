import sys,time,subprocess,json
from playwright.sync_api import sync_playwright
O=[json.loads(a) for a in sys.argv[1:]];s=subprocess.Popen(['python3','-m','http.server','8914','--bind','127.0.0.1','-d','/home/claude/cg/g'],stdout=-3,stderr=-3);time.sleep(.6)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_page(viewport={'width':390,'height':760})
    c.on('pageerror',lambda e:print('ERR',str(e)[:300],(e.stack or '')[:700]))
    c.goto('http://127.0.0.1:8914/');c.wait_for_selector('#ld',state='hidden',timeout=60000)
    c.evaluate("window.requestAnimationFrame=()=>0;const st=window.setTimeout;window.setTimeout=(f,t)=>{if(t==360||t==450){f();return 0}return st(f,t)}");c.wait_for_timeout(200);c.evaluate(open('bot.js').read()+';0')
    for o in O:t=time.time();print(json.dumps(c.evaluate('o=>__bot(o)',o)),round(time.time()-t,1),flush=True)
    b.close()
finally:s.kill()
