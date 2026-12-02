// node render_intro.js stills <t...> | node render_intro.js full   (Monster aus episode.json)
const { chromium } = require('playwright'); const fs=require('fs'); const {spawn}=require('child_process');
(async()=>{
  const T=JSON.parse(fs.readFileSync('timing.json')), C=JSON.parse(fs.readFileSync(process.env.EP||'episode.json'));
  const html=fs.readFileSync('intro.html','utf8').replace('__TIMING__',JSON.stringify(T)).replace('__CFG__',JSON.stringify(C)).replace('__LINE__',fs.readFileSync('voice/line_align.json','utf8'));
  fs.writeFileSync('intro_built.html',html);
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920}});
  await p.goto('file://'+process.cwd()+'/intro_built.html'); await p.evaluate(()=>document.fonts.ready);
  if(process.argv[2]==='stills'){ const d=process.env.SD||'stills'; fs.mkdirSync(d,{recursive:true});
    for(const t of process.argv.slice(3).map(Number)){ await p.evaluate(t=>setTime(t),t); await p.screenshot({path:`${d}/t${t.toFixed(2)}.jpg`,type:'jpeg',quality:80}); }
  } else { const FPS=30,N=Math.round(FPS*T.intro);
    const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','intro_noaudio.mp4'],{stdio:['pipe','inherit','inherit']});
    for(let i=0;i<N;i++){ await p.evaluate(t=>setTime(t),i/FPS); const buf=await p.screenshot({type:'jpeg',quality:92}); if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r)); }
    ff.stdin.end(); await new Promise(r=>ff.on('close',r)); }
  await b.close();
})();
