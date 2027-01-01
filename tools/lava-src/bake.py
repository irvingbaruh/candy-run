# a/isles2.bin üretir: npx esbuild + tarayıcı
import asyncio,base64,http.server,os,subprocess,threading,functools
from playwright.async_api import async_playwright
subprocess.run('npx esbuild bake.js --bundle --format=iife --outfile=/tmp/bake.out.js --log-level=error',shell=True,check=True)
open('bake.tmp.html','w').write('<body><script>'+open('/tmp/bake.out.js').read().replace('</script>','<\\/script>')+'</script>')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8831),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();pg.on('pageerror',lambda e:print('HATA',e))
        await pg.goto('http://127.0.0.1:8831/bake.tmp.html');r=await pg.evaluate('()=>bakeAll()')
        d=base64.b64decode(r['b']);import gzip;open('a/isles2.bin','wb').write(gzip.compress(d,9));print('\n'.join(r['stat']));print(len(d)//1024,'KB ->',os.path.getsize('a/isles2.bin')//1024,'KB, palet',r['pal']);await b.close()
asyncio.run(main());os.remove('bake.tmp.html')
