import sys,os,json; H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H,os.path.join(H,"..","shared")]
import synth; from synth import *; from dialogue import LINES,DUR
init(DUR)
from voice import mix,finish
v,duck=mix(H,LINES,DUR)
def riff(a,b,g):
    n=[196,247,294,392,330,294,247,294,196,247,294,440,392,330,294,247]; t=a;i=0
    while t<b: add(t,banjo(n[i%16]),g); t+=.18; i+=1
riff(0,7.3,.075); riff(18.7,20.5,.075); riff(37.3,41.4,.085)
for a,b in((0,13.1),(18.6,25),(29.4,37.2)): # outdoor air and birds
    t=tt(b-a); add(a,lp(rng.normal(size=len(t)),500)*np.minimum(1,t*3)*np.minimum(1,(b-a-t)*3),.012)
    for k in np.arange(a+1,b-1,2.7):
        for j in range(3): u=tt(.09); add(k+j*.13,np.sin(2*np.pi*np.cumsum(3300+900*np.sin(u*60))/R)*np.sin(np.pi*u/.09),.012)
def step(t): u=tt(.12); add(t,lp(rng.normal(size=len(u)),700)*np.exp(-u*40),.22)
for a,b in((22.45,25),(31.05,32.6),(31.6,33.3)):
    for k in np.arange(a+.2,b,.27): step(k)
t=tt(3.6); f=520*np.exp(-t*.5); add(13.4,np.sin(2*np.pi*np.cumsum(f)/R)*np.minimum(1,t*5)*np.minimum(1,(3.6-t)*3),.05)
t=tt(5.4); add(13.1,lp(rng.normal(size=len(t)),110)*np.minimum(1,t)*np.minimum(1,(5.4-t)*4),.7)
for i,f in enumerate([392,349,330,294,262,220,175]): add(13.8+i*.4,pluck(f,.5),.14)
for i in range(4): t=tt(.3); add(22.6+i*.6,np.tanh(3*np.sin(2*np.pi*1180*t))*np.minimum(1,(.3-t)*60),.07)
t=tt(.3); add(25.35,lp(rng.normal(size=len(t)),900)*t/.3,.3); add(25.65,tink(2300,.8),.35); add(25.65,thud(140),.3)
t=tt(.5); add(26.5,lp(rng.normal(size=len(t)),90)*(t/.5),1.8)
t=tt(2.5); n=rng.normal(size=len(t)); add(26.95,(lp(n,3500)*.5+lp(n,300))*np.minimum(1,t*25)*np.minimum(1,(2.5-t)*2),.2)
for i in range(18): t=tt(.12); f=700+500*(i%3)*.3+t*3500; add(29.5+i*.4,np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-t*30),.045)
add(33.3,pluck(880,.2),.22); add(33.3,thud(200),.2)
finish(v,duck,sys.argv[1])
