// Paralleles Rendern: node render_par.js <DAUER> [WORKER=4] -> video_noaudio.mp4
const { chromium } = require('playwright'); const fs=require('fs'); const {spawn,execFileSync}=require('child_process');
const DUR=Number(process.argv[2]), W=Number(process.argv[3]||4), FPS=30, N=Math.round(FPS*DUR);
fs.writeFileSync('scene_built.html',fs.readFileSync('scene.html','utf8').replace('__CHUNKS__',fs.readFileSync('chunks.json','utf8')));
async function part(k){ const a=Math.floor(N*k/W), b=Math.floor(N*(k+1)/W);
  const br=await chromium.launch(); const p=await br.newPage({viewport:{width:1080,height:1920}});
  await p.goto('file://'+process.cwd()+'/scene_built.html'); await p.evaluate(()=>document.fonts.ready);
  const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',`part${k}.mp4`],{stdio:['pipe','inherit','inherit']});
  for(let i=a;i<b;i++){ await p.evaluate(t=>setTime(t),i/FPS); const buf=await p.screenshot({type:'jpeg',quality:92});
    if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r)); if((i-a)%300===0) console.log('worker',k,i-a,'/',b-a); }
  ff.stdin.end(); await new Promise(r=>ff.on('close',r)); await br.close(); }
(async()=>{ await Promise.all([...Array(W).keys()].map(part));
  fs.writeFileSync('parts.txt',[...Array(W).keys()].map(k=>`file 'part${k}.mp4'`).join('\n'));
  execFileSync('ffmpeg',['-y','-v','error','-f','concat','-safe','0','-i','parts.txt','-c','copy','video_noaudio.mp4']);
  for(let k=0;k<W;k++) fs.unlinkSync(`part${k}.mp4`); console.log('fertig'); })();
