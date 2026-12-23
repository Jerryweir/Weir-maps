// node shared/render.js <episode>                       -> <episode>/<episode>.mp4
// node shared/render.js <episode> --stills dir 1 2.5     preview frames
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path');
const EP=path.resolve(process.argv[2]);
(async()=>{const wav=path.join(os.tmpdir(),`toon-${process.pid}.wav`);execFileSync('python3',['-B',path.join(EP,'audio.py'),wav]); // also writes lipsync.js
const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});
await p.goto('file://'+path.join(EP,'scene.html'));await p.evaluate(()=>Promise.all(['Bebas','Hand','Playfair'].map(f=>document.fonts.load('40px '+f))));
const shot=async t=>Buffer.from((await p.evaluate(t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.95)},t)).split(',')[1],'base64');
const a=process.argv.slice(3);
if(a[0]=='--stills'){for(const t of a.slice(2))fs.writeFileSync(path.join(a[1],String(t).padStart(5,'0')+'.jpg'),await shot(+t))}
else{const D=await p.evaluate(()=>DUR);
const f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-i',wav,'-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','17','-preset','medium','-af','loudnorm=I=-15:TP=-1.5','-ar','48000','-ac','2','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',String(D),path.join(EP,path.basename(EP)+'.mp4')],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<Math.round(D*30);i++){if(!f.stdin.write(await shot(i/30)))await new Promise(r=>f.stdin.once('drain',r))}f.stdin.end();const code=await new Promise(r=>f.on('close',r));if(code)process.exit(code)}
fs.unlinkSync(wav);await b.close()})();
