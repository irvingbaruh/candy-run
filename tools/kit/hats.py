#!/usr/bin/env python3
"""Ortak dolabın şapka görselleri: world/k/h2_<ad>.webp (önden, platform ve 2D oyunlar) ve world/k/hats2.webp
(bütün şapkalar, 24 açıdan: 12 sütun, şapka başına 2 satır; 3D oyunlar). Kullanım: python3 tools/kit/hats.py <three paketi klasörü>
Ölçü: kare 2.4 halka çapı, halkanın yan hizası karenin altından 0.7/2.4. 0. açı önden, sonra 15'er derece."""
import asyncio, base64, http.server, io, math, os, sys, threading
from PIL import Image
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); OUT = os.path.join(ROOT, 'world', 'k'); THREE = os.path.abspath(sys.argv[1]); Z = 144
class Q(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, p): p = p.split('?')[0]; return os.path.join(THREE, p[5:]) if p.startswith('/lib/') else os.path.join(ROOT, p.lstrip('/'))
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Q); threading.Thread(target=srv.serve_forever, daemon=True).start()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); g = await b.new_page(); g.on('pageerror', lambda e: print('HATA', e))
        await g.goto(f'http://127.0.0.1:{srv.server_port}/tools/kit/hats.html'); await g.wait_for_function('window.ready', timeout=60000)
        async def shot(k, yaw, tilt, z):
            im = Image.open(io.BytesIO(base64.b64decode((await g.evaluate('a=>shot(...a)', [k, yaw, tilt, z * 2])).split(',')[1]))).convert('RGBA'); return im.resize((z, z), Image.LANCZOS)
        N = await g.evaluate('names'); print(N); A = Image.new('RGBA', (Z * 12, Z * 2 * len(N)))
        for i, k in enumerate(N):
            (await shot(k, 0, .2, 400)).save(os.path.join(OUT, f'h2_{k}.webp'), quality=90, method=6)
            for a in range(24): A.paste(await shot(k, a * math.pi / 12, .2, Z), (a % 12 * Z, (i * 2 + a // 12) * Z))
        A.save(os.path.join(OUT, 'hats2.webp'), quality=86, method=6); await b.close()
asyncio.run(main())
