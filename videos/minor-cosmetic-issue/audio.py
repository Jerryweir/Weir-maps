import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","shared"))
from synth import *
init(25.8)
def tune(a,b,g=.13):
    notes=[147,0,175,0,220,208,196,0,147,0,175,0,139,0,110,0]; t=a;i=0
    while t<b:
        f=notes[i%16]
        if f: add(t,pluck(f),g)
        t+=.21;i+=1
tune(0,2.9); mumble(.05,[(.17,1),(.2,1.15),(.17,1),(.25,1.3),(.17,1.1),(.22,1.2),(.2,1),(.25,.85)],170)
add(3.05,pluck(330),.12); add(4.2,tink(),.22)
mumble(5.55,[(.28,1.35),(.22,1),(.25,.8)],170)
# marble roll: starts 6.75, speeds up until it leaves the house
t=tt(12.45-6.75); u=t/t[-1]; n=rng.normal(size=len(t)); lo,hi=lp(n,260),lp(n,1100)
rate=6+30*u**1.5; clk=np.maximum(0,np.sin(2*np.pi*np.cumsum(rate)/R))**6
r=(lo*2.2*(1-u)+hi*u)*(.35+.9*clk)*(.12+.88*u**1.2); add(6.75,r*np.minimum(1,(t[-1]-t)*20),.55)
for i,f in enumerate([196,220,247,262,294,330,349,392,440,494,523,587]): add(9.7+i*.2,pluck(f),.13)
for x,g in[(12.9,.3),(13.3,.24),(13.7,.2),(14.32,.2)]: add(x,tink(1900,.2),g*.6); add(x,thud(150),g)
add(14.6,tink(3000,.6),.38)
a=alarm(3.6); cut=int(1.9*R); add(15.1,a[:cut],.2); add(17.0,lp(a[cut:],420),.13)
add(15.8,tink(900,.5),.3); add(16.05,tink(1100,.4),.2)
t=tt(.75); add(17.95,(lp(rng.normal(size=len(t)),5000)-lp(rng.normal(size=len(t)),1500))*np.abs(np.sin(2*np.pi*5.5*t)),.07)
mumble(18.78,[(.22,1),(.2,1.08),(.24,.8)],105,.26)
t=tt(2.4); f=430+260*(t/2.4)+14*np.sin(2*np.pi*9*t); add(19.8,np.sin(2*np.pi*np.cumsum(f)/R)*np.minimum(1,t*4)*np.minimum(1,(2.4-t)*4)*(.6+.4*np.sin(2*np.pi*23*t)),.07)
mumble(20.08,[(.16,1.1),(.2,1.3),(.22,1.4),(.2,1.2),(.2,1.5)],175)
for f in(147,220,294,370): add(22.4,pluck(f,1.4)*1.0,.14)
for i,f in enumerate([294,370,440,587]): add(23.0+i*.14,pluck(f,.7),.13)
add(25.3,tink(2600,.45),.14)
save(sys.argv[1])
