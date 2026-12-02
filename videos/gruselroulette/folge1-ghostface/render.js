const { chromium } = require('playwright');
const fs=require('fs'); const {spawn}=require('child_process');
(async()=>{
  const html=fs.readFileSync('scene.html','utf8').replace('__CHUNKS__',fs.readFileSync('chunks.json','utf8'));
  fs.writeFileSync('scene_built.html',html);
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920}});
  await p.goto('file://'+process.cwd()+'/scene_built.html'); await p.evaluate(()=>document.fonts.ready);
  const mode=process.argv[2];
  if(mode==='stills'){ fs.mkdirSync((process.env.SD||'stills'),{recursive:true});
    for(const t of process.argv.slice(3).map(Number)){ await p.evaluate(t=>setTime(t),t);
      await p.screenshot({path:`${process.env.SD||'stills'}/t${t.toFixed(2)}.jpg`,type:'jpeg',quality:80}); }
  } else { const FPS=30, DUR=Number(process.argv[3]||43.2), N=Math.round(FPS*DUR);
    const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','video_noaudio.mp4'],{stdio:['pipe','inherit','inherit']});
    for(let i=0;i<N;i++){ await p.evaluate(t=>setTime(t),i/FPS); const buf=await p.screenshot({type:'jpeg',quality:92});
      if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r)); if(i%150===0) console.log('frame',i,'/',N); }
    ff.stdin.end(); await new Promise(r=>ff.on('close',r)); }
  await b.close();
})();
