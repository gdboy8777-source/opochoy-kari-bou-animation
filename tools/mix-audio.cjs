// Mixes voice-over (assets-source/Opochoy-kari-bou.wav) + SFX cues + ambience -> src/assets/narration.mp3
// usage: npm i --no-save ffmpeg-static && node tools/mix-audio.cjs
const fs=require('fs');const {execFileSync}=require('child_process');
const SR=24000,FPS=30;
const wav=fs.readFileSync(__dirname+'/../assets-source/Opochoy-kari-bou.wav');
// find data chunk
let off=12,dataOff=0,dataLen=0;
while(off<wav.length){const id=wav.toString('ascii',off,off+4),sz=wav.readUInt32LE(off+4);if(id==='data'){dataOff=off+8;dataLen=sz;break}off+=8+sz}
const n=Math.floor(dataLen/2);
const voice=new Float32Array(n);for(let i=0;i<n;i++)voice[i]=wav.readInt16LE(dataOff+i*2)/32768;
let pk=0;for(let i=0;i<n;i++)pk=Math.max(pk,Math.abs(voice[i]));console.log('voice samples',n,'peak',pk);
const total=Math.ceil(33703/FPS*SR)+SR;
const out=new Float32Array(total);
const g=1/Math.max(pk,.001)*0.85; for(let i=0;i<n;i++)out[i]=voice[i]*g;
let seed=12345;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296*2-1};
const mk=(sec)=>new Float32Array(Math.floor(sec*SR));
const lp=(x,a)=>{let y=0;for(let i=0;i<x.length;i++){y+=a*(x[i]-y);x[i]=y}return x};
const hp=(x,a)=>{let y=0;for(let i=0;i<x.length;i++){y+=a*(x[i]-y);x[i]-=y}return x};
const env=(x,att,dec)=>{for(let i=0;i<x.length;i++){const t=i/SR;x[i]*=Math.min(1,t/att)*Math.exp(-t/dec)}return x};
const noise=(sec)=>{const x=mk(sec);for(let i=0;i<x.length;i++)x[i]=rnd();return x};
const tone=(sec,f,dec,fn)=>{const x=mk(sec);for(let i=0;i<x.length;i++){const t=i/SR;const ff=fn?fn(t):f;x[i]=Math.sin(2*Math.PI*ff*t)*Math.exp(-t/dec)}return x};
const add=(a,b,g=1)=>{const r=new Float32Array(Math.max(a.length,b.length));r.set(a);for(let i=0;i<b.length;i++)r[i]+=b[i]*g;return r};
const S={
 door:()=>add(env(lp(noise(.5),.08),.002,.07),tone(.5,62,.09),1.2),
 paper:()=>env(hp(lp(noise(.7),.5),.3),.03,.18),
 cloth:()=>env(lp(noise(.5),.12),.06,.15),
 notes:()=>add(env(hp(lp(noise(.5),.6),.4),.01,.07),env(hp(lp(noise(.5),.6),.4),.01,.07).map((v,i)=>i>SR*.12?v:0),.8),
 hen:()=>{let x=mk(.9);for(const [t0,f] of [[0,700],[.18,820],[.34,760],[.5,900]]){const c=tone(.12,f,.05,t=>f+80*Math.sin(t*60));const o=Math.floor(t0*SR);for(let i=0;i<c.length;i++)x[o+i]+=c[i]*.6}return x},
 metal:()=>add(tone(.6,1850,.12),tone(.6,2760,.07),.6),
 zap:()=>env(hp(noise(.4),.2),.002,.08),
 pot:()=>add(tone(.8,420,.2),tone(.8,830,.1),.5),
 thud:()=>add(tone(.5,70,.1),env(lp(noise(.3),.05),.002,.04),.8),
 stamp:()=>add(tone(.35,95,.05),env(hp(noise(.2),.3),.001,.015),.5),
 cough:()=>{const a=env(lp(noise(.25),.25),.01,.07);const b=env(lp(noise(.25),.25),.01,.09);const x=mk(.7);for(let i=0;i<a.length;i++){x[i]+=a[i];x[i+Math.floor(.3*SR)]+=b[i]}return x},
 horn:()=>{const x=mk(.7);for(let i=0;i<x.length;i++){const t=i/SR;x[i]=(Math.sin(2*Math.PI*420*t)+Math.sin(2*Math.PI*530*t))*.4*Math.min(1,t/.02)*Math.min(1,(.7-t)/.05)}return x},
 skid:()=>{const x=hp(noise(.8),.35);for(let i=0;i<x.length;i++){x[i]*=Math.min(1,i/SR/.05)*Math.max(0,1-i/x.length)}return x},
 crash:()=>add(add(env(noise(1.2),.002,.25),tone(1.2,48,.3),1.5),env(hp(noise(1.2),.3),.001,.1),.6),
 bike:(dur)=>{const sec=(dur||120)/FPS;const x=mk(sec);for(let i=0;i<x.length;i++){const t=i/SR;const f=75+8*Math.sin(t*2);const ph=(t*f)%1;x[i]=((ph*2-1)*.5+Math.sin(2*Math.PI*f*2*t)*.3)*(0.5+0.5*Math.sin(2*Math.PI*18*t))*Math.min(1,t/.3)*Math.min(1,(sec-t)/.4)}return lp(x,.2)},
 monitor:(dur)=>{const sec=(dur||180)/FPS;const x=mk(sec);for(let t0=0;t0<sec-.2;t0+=1.1){const c=tone(.12,1000,.2);const o=Math.floor(t0*SR);for(let i=0;i<c.length;i++)x[o+i]+=c[i]*.35*Math.min(1,i/200)}return x},
};
const scenes=JSON.parse(fs.readFileSync(__dirname+'/scenes_audio.json'));
let cnt=0;
for(const sc of scenes)for(const c of sc.cues){const f=S[c.sfx];if(!f){console.log('no sfx',c.sfx);continue}
  const buf=f(c.dur);let pkb=0;for(const v of buf)pkb=Math.max(pkb,Math.abs(v));const gain=(c.vol??1)*0.22/Math.max(pkb,.01);
  const o=Math.floor(c.f/FPS*SR);for(let i=0;i<buf.length&&o+i<total;i++)out[o+i]+=buf[i]*gain;cnt++}
console.log('sfx placed',cnt);
// ambience
const amb=(kind,len)=>{const x=noise(len/SR);
 if(kind==='hospital'){lp(x,.02);for(let i=0;i<x.length;i++)x[i]=x[i]*4+Math.sin(2*Math.PI*118*i/SR)*.01}
 else if(kind==='night'){lp(x,.01);for(let i=0;i<x.length;i++){x[i]=x[i]*3;const t=i/SR;if(Math.sin(t*1.7)>.9)x[i]+=Math.sin(2*Math.PI*4200*t)*.004*Math.sin(2*Math.PI*14*t)}}
 else if(kind==='road'){lp(x,.03);for(let i=0;i<x.length;i++)x[i]*=5}
 else if(kind==='kitchen'||kind==='bank'){lp(x,.02);for(let i=0;i<x.length;i++)x[i]*=3}
 else {lp(x,.015);for(let i=0;i<x.length;i++)x[i]*=3}
 return x};
const AG=0.02;
for(const sc of scenes){const o=Math.floor(sc.start/FPS*SR),len=Math.floor((sc.end-sc.start)/FPS*SR);const a=amb(sc.amb,len);const fade=Math.floor(.5*SR);
 let p=0;for(const v of a)p=Math.max(p,Math.abs(v));
 for(let i=0;i<len&&o+i<total;i++){const e=Math.min(1,i/fade,(len-i)/fade);out[o+i]+=a[i]/Math.max(p,.001)*AG*Math.max(0,e)}}
// soft clip + write
const pcm=Buffer.alloc(44+total*2);
pcm.write('RIFF',0);pcm.writeUInt32LE(36+total*2,4);pcm.write('WAVEfmt ',8);pcm.writeUInt32LE(16,16);pcm.writeUInt16LE(1,20);pcm.writeUInt16LE(1,22);pcm.writeUInt32LE(SR,24);pcm.writeUInt32LE(SR*2,28);pcm.writeUInt16LE(2,32);pcm.writeUInt16LE(16,34);pcm.write('data',36);pcm.writeUInt32LE(total*2,40);
for(let i=0;i<total;i++){const v=Math.tanh(out[i]*1.0);pcm.writeInt16LE(Math.round(v*32767*0.95),44+i*2)}
fs.writeFileSync(__dirname+'/master.wav',pcm);
let ff;
try { ff = require('ffmpeg-static'); } catch { ff = null; }
if (ff) {
  execFileSync(ff,['-y','-i',__dirname+'/master.wav','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','96k',__dirname+'/../src/assets/narration.mp3'],{stdio:'inherit'});
} else {
  execFileSync('npx',['remotion','ffmpeg','-y','-i',__dirname+'/master.wav','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','96k',__dirname+'/../src/assets/narration.mp3'],{stdio:'inherit'});
}
console.log(fs.statSync(__dirname+'/../src/assets/narration.mp3').size);
// narration-only
