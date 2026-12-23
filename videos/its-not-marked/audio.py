import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","shared"))
from synth import *
init(28.6)

def riff(a,b,g=.2):
    notes=[196,247,294,392,330,294,247,294, 196,247,294,440,392,330,294,247]; t=a; i=0
    while t<b: add(t,banjo(notes[i%16]),g); t+=.17; i+=1
riff(0,3.5)
mumble(.05,[(.2,1.1),(.17,1.3),(.2,1),(.2,1.15),(.17,.95),(.17,1.1),(.3,.8)],135,.26)
add(3.6,banjo(147),.2)
mumble(4.45,[(.2,1),(.17,1.1),(.2,1.3),(.18,1.1),(.28,.85)],135,.26)
# going underground
t=tt(4.6); f=520*np.exp(-t*.42)+8*np.sin(2*np.pi*6*t); add(6.9,np.sin(2*np.pi*np.cumsum(f)/R)*np.minimum(1,t*5)*np.minimum(1,(4.6-t)*3),.07)
t=tt(6.4); add(6.7,lp(rng.normal(size=len(t)),110)*np.minimum(1,t)*np.minimum(1,(6.4-t)*4),1.3)
for i,f in enumerate([392,349,330,294,262,220,175]): add(7.3+i*.52,pluck(f,.5),.2)
mumble(11.75,[(.12,1),(.12,1.2),(.16,1.1),(.12,1.3),(.12,1.2),(.2,1.5)],400,.3)
mumble(13.35,[(.18,1),(.2,1.2),(.18,1.05),(.18,1.1),(.3,.85)],135,.26)
for i in range(4):
    t=tt(.3); add(14.9+i*.6,np.tanh(3*np.sin(2*np.pi*1180*t))*np.minimum(1,(.3-t)*60),.13)
t=tt(.3); add(17.5,lp(rng.normal(size=len(t)),900)*t/.3,.35)
add(17.85,tink(2300,.8),.45); add(17.85,thud(140),.3)
t=tt(.55); add(18.75,lp(rng.normal(size=len(t)),90)*(t/.55),2.6)
t=tt(2.4); n=rng.normal(size=len(t)); add(19.2,(lp(n,3500)*.5+lp(n,300))*np.minimum(1,t*25)*np.minimum(1,(2.4-t)*2.5),.42)
t=tt(.8); f=380+900*(t/.8)**.7; add(19.25,np.sin(2*np.pi*np.cumsum(f)/R)*np.minimum(1,(.8-t)*8),.16)
for i in range(9):
    t=tt(.12); f=700+500*(i%3)*.3+t*3500; add(21.55+i*.29,np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-t*30),.1)
mumble(21.75,[(.24,.9),(.2,1),(.2,.95),(.32,1.35)],135,.26)
for i in range(4): add(22.95+i*.17,thud(120),.13)
add(23.85,pluck(880,.2),.3); add(23.85,thud(200),.2)
mumble(24.15,[(.2,1),(.2,.95),(.28,.8)],90,.32)
riff(25.4,27.7,.2)
for f in(196,247,294,392): add(27.75,banjo(f,.8),.18)
save(sys.argv[1])
