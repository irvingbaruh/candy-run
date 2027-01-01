import base64,subprocess
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_page();c.goto('about:blank');c.evaluate(open('bake_mus.js').read()+';0')
    for i,k in enumerate(('base','lead','rush')):
        d=c.evaluate("""async k=>{const b=await composeClimb(k),L=b.getChannelData(0),R=b.getChannelData(1),n=L.length,o=new Int16Array(n*2);let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(L[i]),Math.abs(R[i]));for(let i=0;i<n;i++){o[i*2]=Math.tanh(L[i]*.9)*30000;o[i*2+1]=Math.tanh(R[i]*.9)*30000}const u=new Uint8Array(o.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return[btoa(s),n,b.sampleRate,m]}""",k)
        raw=base64.b64decode(d[0]);print(k,d[1],d[2],round(d[3],2),round(d[1]/d[2],3));r=d[2]*4//5*1;pad=int(d[2]*.2)*4;raw=raw[-pad:]+raw+raw[:pad]
        open('/tmp/m.raw','wb').write(raw);subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(d[2]),'-ac','2','-i','/tmp/m.raw','-ar','44100','-b:a','96k' if i==0 else '64k',f'g/a/mus{i}.mp3'],check=True)
    b.close()
