import sys; sys.path.insert(0,sys.argv[1]+'/py')
import sherpa_onnx as so, numpy as np, wave, glob, os
S=sys.argv[1]; M=glob.glob(S+'/m/kokoro*')[0]; A=glob.glob(S+'/a/*whisper*')[0]
k=so.OfflineTtsKokoroModelConfig(model=M+'/model.onnx',voices=M+'/voices.bin',tokens=M+'/tokens.txt',data_dir=M+'/espeak-ng-data',lexicon=S+'/lexicon-extra.txt,'+M+'/lexicon-us-en.txt')
t=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=k,num_threads=4)))
r=so.OfflineRecognizer.from_whisper(encoder=A+'/base.en-encoder.int8.onnx',decoder=A+'/base.en-decoder.int8.onnx',tokens=A+'/base.en-tokens.txt')
V=dict(adam=11,echo=12,eric=13,fenrir=14,liam=15,michael=16,onyx=17,puck=18,santa=19)
def f0(x,sr):
    v=[]
    for i in range(0,len(x)-2048,1024):
        w=x[i:i+2048]
        if np.sqrt((w*w).mean())<.03: continue
        a=np.correlate(w,w,'full')[2047:]; l,h=sr//350,sr//60; p=l+np.argmax(a[l:h])
        if a[p]>.4*a[0]: v.append(sr/p)
    return (round(np.median(v)),round(np.std(v))) if v else 0
L=[l.split('|') for l in open(sys.argv[2]).read().strip().splitlines()]
os.makedirs(sys.argv[3],exist_ok=True)
for name,voice,speed,text in L:
    a=t.generate(text,sid=V[voice],speed=float(speed)); x=np.array(a.samples); sr=a.sample_rate
    e=np.where(np.abs(x)>.01)[0]; x=x[max(0,e[0]-480):e[-1]+1500]
    s=r.create_stream(); s.accept_waveform(sr,x); r.decode_stream(s)
    print(f"{name:10}{voice:8}{len(x)/sr:5.2f}s f0={f0(x,sr)} heard: {s.result.text}")
    w=wave.open(f'{sys.argv[3]}/{name}.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((x/np.abs(x).max()*.9*32767).astype('<i2').tobytes())
