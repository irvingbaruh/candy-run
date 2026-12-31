#!/usr/bin/env python3
"""Bir oyunun dosyaları yenilendikten sonra Squizy World satırlarını geri ekler ve denetler.
Kullanım: python3 tools/world.py [racing|towns|lava]   (boşsa hepsi). İki kez çalıştırmak zarar vermez."""
import os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GAMES = {  # klasör: (ana ekran adı, renk, coin bağlantısı: (hangi satırdan önce/sonra, eklenecek satır, sonra mı))
    'racing': ('Squizy Racing', '#8b46ea', (r"if \(!IDS\.includes\(save\.me\)\)", "window.SQW?.wallet(save, 'coins'); ", False)),
    'towns': ('Mystery Towns', '#ff9a1f', (r"save\.pts \|= 0;", " window.SQW?.wallet(save, 'pts');", True)),
    'lava': ('Lava Jump', '#1590d0', None),
}
bad = 0
for g in sys.argv[1:] or GAMES:
    name, color, coin = GAMES[g]
    p = os.path.join(ROOT, g, 'index.html'); t = open(p, encoding='utf-8').read()
    lines = [('rel="manifest"', '<link rel="manifest" href="manifest.webmanifest">'),
             ('rel="apple-touch-icon"', '<link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" href="icon-192.png">'),
             ('apple-mobile-web-app-capable', '<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">'),
             ('apple-mobile-web-app-title', f'<meta name="apple-mobile-web-app-title" content="{name}"><meta name="theme-color" content="{color}">'),
             ('/world/sq.js', '<script src="/world/sq.js"></script>')]
    add = [l for k, l in lines if k not in t]
    if add:
        t, n = re.subn(r'(<meta name="viewport"[^>]*>)', lambda m: m[1] + '\n' + '\n'.join(add), t, count=1)
        if not n: print(g, 'HATA: index.html içinde viewport satırı yok'); bad = 1
        else: open(p, 'w', encoding='utf-8').write(t); print(g, 'index.html:', len(add), 'satır eklendi')
    if coin:
        at, line, after = coin
        p = os.path.join(ROOT, g, 'game.js'); t = open(p, encoding='utf-8').read()
        if 'SQW?.wallet' not in t:
            m = re.search(at, t)
            if not m: print(g, 'HATA: coin bağlanacak satır bulunamadı; game.js elle bağlanmalı'); bad = 1; continue
            i = m.end() if after else m.start()
            open(p, 'w', encoding='utf-8').write(t[:i] + line + t[i:]); print(g, 'game.js: ortak coin bağlandı')
    for f in ('manifest.webmanifest', 'icon-180.png', 'icon-192.png'):
        if not os.path.exists(os.path.join(ROOT, g, f)): print(g, 'HATA: eksik dosya', f); bad = 1
    print(g, 'tamam' if not bad else 'sorunlu')
sys.exit(bad)
