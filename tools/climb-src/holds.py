exec(open('bake.py').read());setup(40);PX=200
W=H=90;U=50;mts=[];hit=None
def proj(p):return [0,0]
def hold_src():
    a=W0.index("MT={};HE=[]");return W0[a:W0.index("out=[]\nfor h in",a)]
exec(hold_src())
TS=dict(cookie=(1.05,2.),choco=(1.05,2.),wafer=(1.0,2.),jelly=(1.05,2.),gum=(1.0,2.),cane=(1.5,2.4),donut=(1.25,2.2),marsh=(1.,3.4))
W_META={}
for k,(s,w) in TS.items():
    n0=set(bpy.data.objects);hold(k,45,45,s);bpy.context.view_layer.update()
    PX=200;p=int(w*PX);setcam(0,0,p,p if k!='marsh' else 340);f='/home/claude/cg/b/'
    D,ok=depth(f+f'h_{k}.exr',0);np.savez_compressed(f+f'h_{k}.npz',D=D.astype(np.float32),ok=ok);shot(f+f'h_{k}.png');print(k,D[ok].min(),D[ok].max(),flush=True)
    for o in set(bpy.data.objects)-n0:bpy.data.objects.remove(o)
