// Render one slice of an episode's video (headless Chromium -> JPEG frames -> ffmpeg/x264).
// usage: node tools/render_seg.js <episode_dir> <fps> <index> <count> <out.mp4> [page.html]
// The episode page must define window.render(t), window.INFO.TEND and (optionally) window.ready.
const {chromium}=require('playwright');const {spawn}=require('child_process');const path=require('path');
(async()=>{const [dir,fpsS,iS,nS,out,page]=process.argv.slice(2);const fps=+fpsS,i=+iS,n=+nS;
  const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('pageerror',e=>console.log('ERR',e.message));
  await p.goto('file://'+path.resolve(dir,page||'index.html'));await p.evaluate(()=>window.ready);
  const TEND=(await p.evaluate(()=>window.INFO)).TEND;const NF=Math.round(TEND*fps);
  const f0=Math.floor(NF*i/n),f1=Math.floor(NF*(i+1)/n);console.log(`TEND ${TEND}s, frames ${f0}..${f1-1} of ${NF}`);
  const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
  for(let f=f0;f<f1;f++){const buf=Buffer.from(await p.evaluate(t=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',0.95).split(',')[1];},f/fps),'base64');if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if((f-f0)%60===0)console.log(`frame ${f}`);}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();})();
