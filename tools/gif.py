import sys,subprocess,os,shutil
from playwright.sync_api import sync_playwright as P
N=sys.argv[1].split(','); FPS=int(sys.argv[2]) if len(sys.argv)>2 else 25; os.makedirs('/tmp/gif',exist_ok=True)
with P() as p:
    b=p.chromium.launch()
    for n in N:
        g=b.new_page(viewport={'width':640,'height':480}); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:200])); g.goto('http://localhost:8907/gif.html?g='+n); ok=g.evaluate('tayyor()'); D=g.evaluate('D'); d='/tmp/gif/'+n; shutil.rmtree(d,ignore_errors=True); os.makedirs(d); M=int(D*FPS)
        for i in range(M): g.evaluate('t=>kadr(t)',i/FPS); g.screenshot(path='%s/%04d.jpg'%(d,i),type='jpeg',quality=94)
        subprocess.run(['ffmpeg','-v','error','-y','-framerate',str(FPS),'-i',d+'/%04d.jpg','-c:v','libx264','-pix_fmt','yuv420p','-crf','25','-preset','slow','-movflags','+faststart','/tmp/gif/%s.mp4'%n]); print(n,ok,M,er[:2],os.path.getsize('/tmp/gif/%s.mp4'%n)//1024,'KB',flush=True); g.close()
    b.close()
