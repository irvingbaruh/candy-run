#!/usr/bin/env python3
"""world/hats.js dosyasını üretir: her karakterin her karesinde başın tepesi nerede, şapka ne kadar büyük.
run, a, t sayfaları Sweet Towns'ın ölçülerinden (towns/data.js, towns/hero.js), e (sevinme) sayfası görselden ölçülür."""
import json, os, re, sys
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); rd = lambda p: open(os.path.join(R, p), encoding='utf-8').read()
D = rd('towns/data.js'); dec = json.JSONDecoder(); get = lambda k: dec.raw_decode(D[D.index(k) + len(k):].lstrip(' ='))[0]
CH, HEAD = get('CHARS'), get('HEAD'); H = rd('towns/hero.js')
num = lambda k: {a: float(b) for a, b in re.findall(r'(\w+): ([\d.]+)', re.search(k + r' = \{([^}]*)\}', H)[1])}
HW, DROP = num('HW'), num('DROP'); TALL = 1.72
def top(im, i, cw, ch, sh):
    x0 = int(i * cw + cw / 2 - 40); a = im.crop((x0, 0, x0 + 80, int(ch * .5))).load()
    f = lambda y: [x for x in range(80) if a[x, y] > 120]
    y = next(y for y in range(int(ch * .5)) if len(f(y)) > sh * .055); xs = [x for r in range(y, y + int(sh * .09)) for x in f(r)]
    return [round(x0 + sum(xs) / len(xs) - i * cw - cw / 2, 1), y]
def hair(n, s, i, cw, ch, sh, cols):   # başı saç maskesinden bul (kollar havadayken de doğru): R - min(R,B) = saç
    im = Image.open(os.path.join(R, 'a', n + s + '.webp')).convert('RGBA'); mk = Image.open(os.path.join(R, 'a', n + s + '_m.webp')).convert('RGB').resize(im.size)
    x0, y0 = i % cols * cw, i // cols * ch; c = mk.crop((x0, y0, x0 + cw, y0 + ch)).load(); al = im.getchannel('A').crop((x0, y0, x0 + cw, y0 + ch)).load()
    on = lambda x, y: al[x, y] > 120 and c[x, y][0] - min(c[x, y][0], c[x, y][2]) > 110
    rows = [[x for x in range(cw) if on(x, y)] for y in range(int(ch * .8))]; t = next(y for y in range(len(rows)) if len(rows[y]) > sh * .04)
    xs = [x for r in rows[t:t + int(sh * .2)] for x in r]; m = (min(xs) + max(xs)) / 2 if n == 'c4' else sum(xs) / len(xs); w = sh * .07
    top = next(y for y in range(t, len(rows)) if sum(abs(x - m) < w for x in rows[y]) > w * .7); return [round(m - cw / 2, 1), top]
# şapkanın oturuşu (HW biriminde, saçın tepesinden): alındaki ön kenar, halkanın çapı, saç kesilsin mi
FIT = {'boy': (.67, 1.14, 1), 'man': (.40, 1.0, 1), 'girl': (.60, 1.02, 1), 'c4': (.36, .93, 0), 'c5': (.43, 1.09, 1), 'c6': (.53, 1.06, 1)}; DIP = .1   # DIP: halkanın önü yandan ne kadar aşağıda (hats.py eğimi)
out = {}
for n, C in CH.items():
    o = out[n] = {}
    for k in ('run', 'a', 't'):
        s = C[k]; h = HEAD[n][k]; o[k] = [s['cw'], s['ch'], s['cols'], round(HW[n] * s['sh'] / TALL, 1), round(DROP[n] * s['sh'] / TALL, 1), [v for i in range(0, len(h), 2) for v in ((round(h[i] * s['cw'], 1), round((1 - h[i + 1]) * s['ch'])) if h[i + 1] > 0 else (0, -1))]]
    im = Image.open(os.path.join(R, 'a', n + '_e.webp')).convert('RGBA').getchannel('A'); s = C['t']; cw = im.width // 8
    o['e'] = [cw, im.height, 8, o['t'][3], round(o['t'][4] * (.55 if n in ('c4', 'c5', 'c6') else 1), 1), [v for i in range(8) for v in top(im, i, cw, im.height, s['sh'])]]
    if n == 'c4':
        for k, s, N in (('run', '', 20), ('a', '_a', 18), ('t', '_t', C['t']['n'] if 'n' in C['t'] else 17)):
            q = C[k]; v = o[k][5]
            for i in range(N):
                if v[i * 2 + 1] < 0: continue
                v[i * 2 + 1] = hair(n, s, i if k != 't' else 7, q['cw'], q['ch'], q['sh'], q['cols'])[1]
    # Run'ın yakalama (b) ve üzülme (l) sayfaları
    s = C['a']; o['b'] = [*o['a'][:5], [v for i in range(19) for v in hair(n, '_b', i, s['cw'], s['ch'], s['sh'], 8)]]
    s = C['t']; o['l'] = [*o['e'][:5], []]
    im = Image.open(os.path.join(R, 'a', n + '_l.webp')).convert('RGBA').getchannel('A')
    for i in range(9): o['l'][5] += top(im.crop((0, i // 8 * s['ch'], im.width, (i // 8 + 1) * s['ch'])), i % 8, s['cw'], s['ch'], s['sh'])
    if 'dene' in sys.argv: print(n, [[round(a - b) for a, b in zip(hair(n, '_a', i, C['a']['cw'], C['a']['ch'], C['a']['sh'], 8), o['a'][5][i * 2:i * 2 + 2])] for i in range(18)])
    for i in range(4, 8): o['e'][5][i * 2 + 1] -= round({'girl': .19, 'c4': .07, 'man': .05}.get(n, 0) * o['e'][3] * (.5 if i == 4 else 1))   # sevinirken baş geriye yatıyor
    for k in o:   # [en, boy, sütun, halka çapı (piksel), halkanın yan hizası: tepeden kaç piksel, başın yerleri, saçı kes]
        f, w, cut = FIT[n]; u = o[k][3]; o[k][3] = round(u * w, 1); o[k][4] = round(u * (f - DIP * w), 1); o[k].append(cut)
js = '''/* Ortak şapkaların çizimi (tools/kit/heads.py üretir, elle değiştirme). Görseller: world/k/h2_<ad>.webp (önden), world/k/hats2.webp (24 açı).
   SQHATS.rect(karakter, sayfa, kare) -> {x, y, s, w, h, c}: şapka resminin karedeki yeri (piksel; w, h karenin ölçüsü).
   c: karakter karesinin üstünden bu kadar piksel ÇİZİLMEZ (şapkanın altında kalan saç taşmasın); 0 ise kesme. Kare aynalanıyorsa x = w - x - s.
   sayfa: run (boy.webp), a (_a), t (_t), e (_e), b (_b), l (_l). Baş görünmüyorsa null.
   SQHATS.yaw(karakter, kare) -> _t sayfasındaki karenin açısı.
   SQHATS.cell(ad, açı) -> [x, y, 144, 144]: hats2.webp içindeki kare. açı radyan: 0 önden, artı yönde şapkanın önü bakanın sağına döner. */
window.SQHATS=(()=>{const D=%s,N=['cowboy','party','crown','wizard'],yaw=(n,f)=>(n[0]=='c'?(f-7)/9*75:f<9?f*2.7:24+(f-9)/14*40)/57.3;return{
rect(n,k,i){const d=D[n]&&D[n][k];if(!d||!(d[5][i*2+1]>=0))return null;const u=d[3]*(k=='t'?1+.1*Math.abs(Math.sin(yaw(n,i))):1),y=d[5][i*2+1]+d[4];return{x:d[0]/2+d[5][i*2]-1.2*u,y:y-1.7*u,s:2.4*u,w:d[0],h:d[1],c:d[6]?Math.max(0,Math.round(y-.02*u)):0}},yaw,
cell(k,a){const f=((Math.round(a/Math.PI*12)%%24)+24)%%24;return[f%%12*144,(N.indexOf(k)*2+(f/12|0))*144,144,144]},
W:1728,H:1152,src:'/world/k/hats2.webp'}})();
''' % json.dumps(out, separators=(',', ':'))
open(os.path.join(R, 'world', 'hats.js'), 'w', encoding='utf-8').write(js); print(len(js), {n: out[n]['e'][5][:4] + ['t'] + out[n]['t'][5][:2] for n in out})
