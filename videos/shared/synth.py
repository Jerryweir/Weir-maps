"""Tiny synth: every sound is generated, so there is no licensed audio."""
import numpy as np, wave
R=48000; rng=np.random.default_rng(3)
def init(D):
    global N,out
    N=int(R*D); out=np.zeros(N)
def add(t,s,g=1):
    i=int(t*R); s=s[:max(0,N-i)]; out[i:i+len(s)]+=g*s
tt=lambda d:np.arange(int(d*R))/R
def lp(x,f):
    X=np.fft.rfft(x); q=np.fft.rfftfreq(len(x),1/R); return np.fft.irfft(X/(1+(q/f)**4),len(x))
def pluck(f,d=.35): t=tt(d); return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)+.25*np.sin(6*np.pi*f*t))*np.exp(-t*13)*np.minimum(1,t*400)
def tink(f=2600,d=.5): t=tt(d); return (np.sin(2*np.pi*f*t)+.6*np.sin(2*np.pi*f*2.76*t))*np.exp(-t*16)
def thud(f=90): t=tt(.3); return np.sin(2*np.pi*f*t*np.exp(-t*3))*np.exp(-t*18)
def mumble(t0,syl,base,g=.2):
    for i,(d,b) in enumerate(syl):
        t=tt(d*.92); f=base*b*(1+.03*np.sin(2*np.pi*6*t)); ph=2*np.pi*np.cumsum(f)/R
        s=sum(np.sin(k*ph)/k*np.exp(-((k*base-(500+250*(i%3)))/600)**2) for k in range(1,14))
        add(t0,s*np.clip(np.sin(np.pi*t/t[-1]),0,1)**.6,g); t0+=d
def alarm(d): t=tt(d); f=np.where((t*2.5)%1<.5,960,720); return np.tanh(2.2*np.sin(2*np.pi*np.cumsum(f)/R))
def banjo(f,d=.7):
    p=int(R/f); buf=rng.uniform(-1,1,p); o=np.zeros(int(d*R))
    for i in range(0,len(o),p):
        n=min(p,len(o)-i); o[i:i+n]=buf[:n]; buf=.994*(.5*buf+.5*np.roll(buf,1))
    return o*np.minimum(1,(len(o)-np.arange(len(o)))/2000)
def save(path):
    assert np.isfinite(out).all()
    o=np.tanh(out*1.25); o*=.89/np.abs(o).max()
    w=wave.open(path,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((o*32767).astype('<i2').tobytes())
