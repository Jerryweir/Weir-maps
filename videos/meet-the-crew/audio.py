import sys,os; H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H,os.path.join(H,"..","shared")]
import synth; from synth import *; from voice import mix,finish; from dialogue import LINES,DUR
init(DUR); v,duck=mix(H,LINES,DUR)
def riff(a,b,g,k=1):
    n=[196,247,294,392,330,294,247,294,196,247,294,440,392,330,294,247]; t=a;i=0
    while t<b: add(t,banjo(n[i%16]*k),g); t+=.18; i+=1
riff(0,6.1,.085,.75); riff(6.2,10.2,.085,1.122); riff(10.3,17.5,.085); riff(17.6,22.6,.085,.89); riff(33.2,34.8,.12)
for f in(196,247,294,392): add(34.85,banjo(f,.8),.14)
for t0 in(6.2,10.3,17.6,22.7): u=tt(.28); add(t0-.14,lp(rng.normal(size=len(u)),2500)*np.sin(np.pi*u/.28),.12)
for k in np.arange(6.45,8.2,.32): add(k,tink(1500,.12),.05)
add(28.2,thud(90),.14); add(33.2,thud(80),.3)
for k in np.arange(10.4,17,.5): add(k,pluck(990,.12),.045)
for k in(10.55,10.85,11.15,11.45,11.75): u=tt(.12); add(k,lp(rng.normal(size=len(u)),700)*np.exp(-u*40),.2)
finish(v,duck,sys.argv[1])
