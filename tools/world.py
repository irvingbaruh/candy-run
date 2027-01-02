#!/usr/bin/env python3
"""Bir oyunun dosyaları yenilendikten sonra Squizy World satırlarını geri ekler ve denetler.
Kullanım: python3 tools/world.py [klasör ...]   (boşsa hepsi). İki kez çalıştırmak zarar vermez.
Yeni oyun (önce dosyaları <klasör>/index.html olarak koy):
  python3 tools/world.py --yeni parkour "Squizy Parkour" --renk "#2fbf5f" "#14793a" --baslat play [--ikon ikon.png] [--kapak kapak.jpg]"""
import argparse, glob, hashlib, json, os, re, shutil, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SQ = os.path.join(ROOT, 'world', 'sq.js')
# ortak coin yalnızca veritabanı o oyunu tanıyorsa bağlanır: (aranan satır, eklenecek satır, sonra mı)
COIN = {
    'racing': (r"if \(!IDS\.includes\(save\.me\)\)", "window.SQW?.wallet(save, 'coins'); ", False),
    'towns': (r"save\.pts \|= 0;", " window.SQW?.wallet(save, 'pts');", True),
    'fizz': (r"const nextLv = ", "window.SQW?.wallet(save, 'coins');\n", False),
}
SITE = 'https://squizy.playablecloud.com'
def share(g):   # linki paylaşınca çıkan görsel
    return next((u for u in (f'/world/og/{g}.jpg', f'/{g}/cover.jpg') if os.path.exists(ROOT + u)), '/world/og/world.jpg')
def registry(): return json.loads(open(SQ, encoding='utf-8').read().split('/*GAMES*/')[1].split('/*END*/')[0])
def add_game(a):
    ap = argparse.ArgumentParser(); ap.add_argument('id'); ap.add_argument('ad')
    ap.add_argument('--renk', nargs=2, default=['#ff5fa8', '#d81e74']); ap.add_argument('--baslat', required=True)
    ap.add_argument('--aciklama', default=''); ap.add_argument('--kayit', nargs='*', default=[]); ap.add_argument('--ikon'); ap.add_argument('--kapak'); o = ap.parse_args(a)
    if not re.fullmatch(r'[a-z][a-z0-9-]{1,19}', o.id) or o.id in ('world', 'run', 'tools', 'sunucu', 'a'): sys.exit('HATA: geçersiz klasör adı')
    d = os.path.join(ROOT, o.id)
    if not os.path.exists(os.path.join(d, 'index.html')): sys.exit(f'HATA: önce {o.id}/index.html dosyasını koy')
    if not re.search(r'id="%s"' % re.escape(o.baslat), open(os.path.join(d, 'index.html'), encoding='utf-8').read()):
        print('UYARI: başlangıç düğmesi index.html içinde bulunamadı:', o.baslat)
    G = registry(); world = G.pop('world')
    G[o.id] = {'name': o.ad, 'url': f'/{o.id}/', 'c': o.renk, 'anchor': o.baslat, 'plays': [o.baslat], 'saves': o.kayit, 'desc': o.aciklama}; G['world'] = world
    body = '{\n' + ',\n'.join(f'{json.dumps(k)}:{json.dumps(v, ensure_ascii=False, separators=(",", ":"))}' for k, v in G.items()) + '\n}'
    t = open(SQ, encoding='utf-8').read(); x, rest = t.split('/*GAMES*/'); _, y = rest.split('/*END*/')
    open(SQ, 'w', encoding='utf-8').write(x + '/*GAMES*/' + body + '/*END*/' + y)
    for n in (180, 192, 512):
        out = os.path.join(d, f'icon-{n}.png')
        if o.ikon:
            from PIL import Image
            Image.open(o.ikon).convert('RGB').resize((n, n)).save(out)
        elif not os.path.exists(out): shutil.copy(os.path.join(ROOT, 'world', f'icon-{n}.png'), out)
    if o.kapak:
        from PIL import Image
        im = Image.open(o.kapak).convert('RGB'); im.thumbnail((720, 720)); im.save(os.path.join(d, 'cover.jpg'), quality=82)
    m = {'name': o.ad, 'short_name': o.ad.replace('Squizy ', ''), 'start_url': f'/{o.id}/?app=1', 'scope': f'/{o.id}/',
         'display': 'fullscreen', 'background_color': o.renk[1], 'theme_color': o.renk[0],
         'icons': [{'src': f'icon-{n}.png', 'sizes': f'{n}x{n}', 'type': 'image/png'} for n in (192, 512)]}
    json.dump(m, open(os.path.join(d, 'manifest.webmanifest'), 'w', encoding='utf-8'), ensure_ascii=False)
    return o.id
# Sitenin önündeki Cloudflare .js dosyalarını 4 saat saklıyor (.htaccess'i dinlemiyor).
# index.html saklanmıyor; bu yüzden her js adresine içeriğinden üretilen ?v= eklenir ve yeni sürüm hemen gelir.
def read(p): return open(p, encoding='utf-8').read()
def write(p, t):
    if t != read(p): open(p, 'w', encoding='utf-8').write(t)
def digest(files): return hashlib.sha256(''.join(re.sub(r'\?v=[0-9a-f]+', '', read(f)) for f in sorted(files)).encode()).hexdigest()[:8]
def stamp():
    sq = digest([SQ])
    for g in registry():
        d = os.path.join(ROOT, g); js = glob.glob(os.path.join(d, '*.js'))
        if g == 'world': js = [f for f in js if f != SQ]
        v = digest(js) if js else sq
        for f in js:   # modüller birbirini de sürümlü çağırmalı, yoksa aynı modül iki kez yüklenir
            write(f, re.sub(r"""((?:from|import)\s*\(?\s*['"]\./[^'"?]+\.js)(?:\?v=[0-9a-f]+)?(['"])""", lambda m: f'{m[1]}?v={v}{m[2]}', read(f)))
        for f in ([os.path.join(ROOT, 'index.html')] if g == 'world' else []) + glob.glob(os.path.join(d, 'index.html')) + glob.glob(os.path.join(d, '*', 'index.html')):
            def ver(m):
                src = m[2]
                if src.startswith(('http', '//')): return m[0]
                if src.startswith('/') and src != '/world/sq.js': return f'{m[1]}{src}?v={digest([ROOT + src])}{m[3]}'
                return f'{m[1]}{src}?v={sq if src == "/world/sq.js" else digest([os.path.join(os.path.dirname(f), src)])}{m[3]}' \
                    if os.path.dirname(f) != d else f'{m[1]}{src}?v={sq if src == "/world/sq.js" else v}{m[3]}'
            write(f, re.sub(r'(<script[^>]*?\ssrc=")([^"?]+\.js)(?:\?v=[0-9a-f]+)?(")', ver, read(f)))
HOME = os.path.join(ROOT, 'world', 'home.css'); KIT = os.path.join(ROOT, 'world', 'k', 'home')
def home(g):   # ortak ana ekran: world/home.css oyunun sayfasına gömülür, görselleri a/sqh/ içine kopyalanır
    p = os.path.join(ROOT, g, 'index.html'); t = read(p)
    if 'class="sqh"' not in t: print(g, 'HATA: ortak ana ekran silinmiş (CLAUDE.md, "Ana ekran"). git diff ile bak, <section id="home"> bölümünü geri koy'); return 1
    css = '<style id="sqhcss">' + re.sub(r'\n+', '\n', re.sub(r'/\*.*?\*/', '', read(HOME), flags=re.S)).strip() + '</style>'
    t = re.sub(r'<style id="sqhcss">.*?</style>\n?', '', t, flags=re.S); write(p, t.replace('</head>', css + '\n</head>', 1))
    d = os.path.join(ROOT, g, 'a', 'sqh'); os.makedirs(d, exist_ok=True)
    for f in os.listdir(KIT): shutil.copy(os.path.join(KIT, f), d)
    return 0
HATS = {'racing', 'fizz', 'blast', 'towns', 'lava'}   # ortak dolaptaki şapkayı SQW.hatKit ile çizen oyunlar
args = sys.argv[1:]
if args[:1] == ['--yeni']: args = [add_game(args[1:])]
GAMES = registry()
bad = 0
for g in args or [k for k in GAMES if k not in ('run', 'world')]:
    name, color, coin = GAMES[g]['name'], GAMES[g]['c'][0], COIN.get(g)
    if name in ('Racing',): name = 'Squizy Racing'
    desc = GAMES[g].get('desc') or 'A candy game from Squizy World.'; title = name if 'Squizy' in name else 'Squizy ' + name
    p = os.path.join(ROOT, g, 'index.html'); t = open(p, encoding='utf-8').read()
    lines = [('rel="manifest"', '<link rel="manifest" href="manifest.webmanifest">'),
             ('rel="apple-touch-icon"', '<link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" href="icon-192.png">'),
             ('apple-mobile-web-app-capable', '<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">'),
             ('apple-mobile-web-app-title', f'<meta name="apple-mobile-web-app-title" content="{name}"><meta name="theme-color" content="{color}">'),
             ('name="description"', f'<meta name="description" content="{desc}">'),
             ('og:image', f'<meta property="og:type" content="website"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">'
                          f'<meta property="og:url" content="{SITE}/{g}/"><meta property="og:image" content="{SITE}{share(g)}"><meta name="twitter:card" content="summary_large_image">'),
             ('/world/sq.js', '<script src="/world/sq.js"></script>'),
             ('/world/rec.js', '<script src="/world/rec.js"></script>')]   # video kaydı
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
    if g in HATS and 'hatKit' not in ''.join(read(f) for f in glob.glob(os.path.join(ROOT, g, '*.js'))):
        print(g, 'HATA: ortak şapka kodu silinmiş (eski dosyalar üstüne yazılmış). git diff ile bak, şapka satırlarını geri koy'); bad = 1
    bad = home(g) or bad
    for f in ('manifest.webmanifest', 'icon-180.png', 'icon-192.png'):
        if not os.path.exists(os.path.join(ROOT, g, f)): print(g, 'HATA: eksik dosya', f); bad = 1
    print(g, 'tamam' if not bad else 'sorunlu')
if not bad: stamp()
sys.exit(bad)
