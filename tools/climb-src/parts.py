from PIL import Image,ImageDraw,ImageFilter
import numpy as np,json
C='/home/claude/candy-run/a/'
A=Image.open(C+'boy_b.webp').convert('RGBA').crop((768,0,1024,432));B=Image.open(C+'boy_a.webp').convert('RGBA').crop((768,0,1024,432))
def cut(im,poly,sub=None):
    m=Image.new('L',(im.width*4,im.height*4),0);d=ImageDraw.Draw(m);d.polygon([(x*4,y*4) for x,y in poly],fill=255)
    if sub:d.polygon([(x*4,y*4) for x,y in sub],fill=0)
    m=m.resize(im.size,Image.LANCZOS);a=np.array(im);a[...,3]=(a[...,3].astype(float)*np.array(m)/255).astype(np.uint8);return Image.fromarray(a)
arm=cut(A,[(176,70),(174,55),(178,36),(216,36),(216,64),(205,100),(199,140),(182,174),(174,173),(163,162),(150,153),(160,145),(172,137),(179,129),(178.5,108),(172,101),(176,84)])
# kol rozetini beyazla ört
p=np.array(arm);yy,xx=np.mgrid[0:432,0:256];bad=(p[...,3]>0)&(p[...,:3].max(-1)<150)&(yy>128)&(yy<150)&(xx<175);p[bad,:3]=(238,232,226);near=(p[...,3]>0)&(yy>126)&(yy<152)&(xx<176);q=np.array(Image.fromarray(p).filter(ImageFilter.GaussianBlur(1.2)));p[near,:3]=np.maximum(p[near,:3],q[near,:3]);arm=Image.fromarray(p)
arm=arm.rotate(15.9,Image.BICUBIC,center=(166,160),expand=False)   # dik
# omuz (166,160), el ~ (166,54)
armc=arm.crop((136,24,196,184))
head=cut(A,[(50,0),(174,0),(174,62),(177.5,69),(174,84),(172,100),(174,110),(177,116),(177,124),(172,132),(164,135),(156,145),(150,152),(146,157),(110,158),(90,146),(60,140)])
tor=cut(B,[(112,150),(146,150),(160,161),(166,172),(171,190),(165,205),(171,246),(170,313),(86,313),(87,246),(92,205),(86,190),(90,172),(97,162)])
# omuzlara yuvarlak beyaz kol başı yok: kollar üstte çizilir
legL=cut(B,[(76,300),(124,300),(124,345),(120,412),(74,412)]);legR=cut(B,[(132,300),(180,300),(180,412),(130,412),(130,350)])
P=dict(head=(head,(50,0,184,162)),tor=(tor,(80,146,176,318)),legL=(legL,(76,296,124,412)),legR=(legR,(130,296,178,412)))
W=Image.new('RGBA',(512,256),(0,0,0,0));J={};x=2
for k,(im,b) in P.items():
    c=im.crop(b);W.paste(c,(x,2));J[k]=dict(r=[x,2,c.width,c.height],o=[b[0],b[1]]);x+=c.width+6
W.paste(armc,(x,2));J['arm']=dict(r=[x,2,60,160],o=[136,24]);print(J)
W.save('g/a/boy.webp',quality=92);json.dump(J,open('src/boy.json','w'))
v=Image.new('RGB',W.size,(120,150,190));v.paste(W,(0,0),W);v.resize((1536,768),Image.LANCZOS).save('/tmp/s/12.jpg')
