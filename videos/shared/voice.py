import json, synth
from synth import *
def load(p):
    w=wave.open(p); return np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768,w.getframerate()
def res(x,sr,p): n=int(len(x)*R/sr/p); return np.interp(np.arange(n)*sr*p/R,np.arange(len(x)),x)
def lips(x):
    h=R//60; F=[]
    for i in range(0,len(x),h):
        w=x[max(0,i-h):i+h]; S=np.abs(np.fft.rfft(w*np.hanning(len(w)),2048))**2; q=np.fft.rfftfreq(2048,1/R)
        lo=S[(q>200)&(q<1000)].sum()+1e-9; hi=S[(q>1500)&(q<3500)].sum(); hiss=S[q>4500].sum()
        F.append((np.sqrt((w*w).mean())*(1-.6*min(1,hiss/(lo+hi+1e-9))),np.log10(hi/lo+1e-4)))
    F=np.array(F); e=np.clip(F[:,0]/np.percentile(F[:,0],92),0,1)**.8; e=np.convolve(e,[.2,.6,.2],'same'); w=np.convolve(np.clip((F[:,1]+2)/2,0,1),np.ones(5)/5,'same')
    return [[round(float(a),2),round(float(b),2)] for a,b in zip(e,w)]
def mix(H,LINES,DUR):
    """Place voices on the timeline and write lipsync.js. Returns (voice track, duck curve)."""
    out_l=[]; duck=np.ones(synth.N)
    for id,who,t,p,caps,bx in LINES:
        x,sr=load(f'{H}/voice/{id}.wav'); x=res(x,sr,p); x*=.13/np.sqrt((x[np.abs(x)>.02]**2).mean())
        out_l.append(dict(id=id,who=who,t=t,d=len(x)/R,bx=bx,caps=[[a.split('|'),b] for a,b in caps],lip=lips(x)))
        i=int(t*R); duck[max(0,i-4000):i+len(x)+4000]=.45
        if id=='o4': add(t+.95,x*.8)
        add(t,x,1.5 if who!='mole' else 1.3)
    open(f'{H}/lipsync.js','w').write('window.LINES='+json.dumps(out_l,ensure_ascii=False)+';window.DUR='+str(DUR)+';\n')
    v=synth.out.copy(); synth.out[:]=0
    return v,duck
def finish(v,duck,path):
    synth.out[:]=synth.out*np.convolve(duck,np.ones(4800)/4800,'same')+v; save(path)
