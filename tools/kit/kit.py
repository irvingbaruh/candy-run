#!/usr/bin/env python3
"""Platformun 3D arayüz parçalarını çizer: tools/kit/kit.html (three.js) -> world/k/*.webp
Kullanım: python3 tools/kit/kit.py <three paketi klasörü>   (npm pack three@0.160.0)
Görsellerin kenarı kırpılır; index.html içindeki border-image dilimleri bu kırpılmış ölçülere göredir."""
import asyncio, base64, functools, http.server, io, os, sys, threading
from PIL import Image
from playwright.async_api import async_playwright
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, '..', '..', 'world', 'k'); THREE = os.path.abspath(sys.argv[1])
SIZE = {'coin': 160, 'yildiz': 160, 'ev': 128, 'kup': 128, 'kupa': 240, 'lolipop': 320, 'hediye': 320, 'cerceve': 720}
SKIP = {'ben'}
class Q(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, p): p = p.split('?')[0]; return os.path.join(THREE, p[5:]) if p.startswith('/lib/') else os.path.join(H, p.lstrip('/'))
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Q); threading.Thread(target=srv.serve_forever, daemon=True).start()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); g = await b.new_page()
        await g.goto(f'http://127.0.0.1:{srv.server_port}/kit.html'); await g.wait_for_function('window.ready', timeout=60000)
        for n in await g.evaluate('names'):
            if n in SKIP: continue
            im = Image.open(io.BytesIO(base64.b64decode((await g.evaluate('n=>shot(n)', n)).split(',')[1]))).convert('RGBA')
            im = im.resize((im.width // 2, im.height // 2), Image.LANCZOS); im = im.crop(im.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox())
            if n in SIZE: im.thumbnail((SIZE[n], SIZE[n]), Image.LANCZOS)
            im.save(os.path.join(OUT, n + '.webp'), quality=88, method=6); print(n, im.size)
        await b.close()
asyncio.run(main())
