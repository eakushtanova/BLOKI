(() => {
  const photo=document.querySelector('#final .group-photo');
  const video=photo?.querySelector('.final-video');
  const replay=photo?.querySelector('.final-replay');
  if(!video||!replay)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false, autoStarted=false, phase='idle', pending=false, failed=false;
  video.muted=true;video.defaultMuted=true;
  const allowed=()=>visible&&!document.hidden&&!reduced.matches&&phase==='playing'&&!failed;
  function finish(keepFrame=false){
    phase='finished';pending=false;
    if(keepFrame)photo.classList.add('final-video-visible');
    else photo.classList.remove('final-video-visible');
    video.pause();
  }
  function sync(){
    if(!allowed()){
      video.pause();if(reduced.matches)photo.classList.remove('final-video-visible');return;
    }
    if(pending||!video.paused)return;
    pending=true;
    Promise.resolve(video.play()).then(()=>{pending=false;if(!allowed())video.pause();}).catch(()=>{pending=false;finish();});
  }
  function start(){
    if(reduced.matches||failed||phase==='playing')return;
    autoStarted=true;phase='playing';
    try{video.currentTime=0;}catch(e){}
    sync();
  }
  function onVisibility(ratio){
    visible=ratio>0;
    if(ratio>=.45&&!autoStarted&&!document.hidden&&!reduced.matches)start();
    else sync();
  }
  video.addEventListener('playing',()=>{if(allowed())photo.classList.add('final-video-visible');else video.pause();});
  video.addEventListener('ended',()=>finish(true));
  video.addEventListener('error',()=>{failed=true;finish();});
  replay.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&autoStarted){visible=true;start();}});
  replay.addEventListener('click',()=>{visible=true;start();});
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>onVisibility(entries[0].isIntersecting?entries[0].intersectionRatio:0),{threshold:[0,.45]});
    observer.observe(photo);
  }else{
    const check=()=>{const r=photo.getBoundingClientRect();onVisibility(Math.max(0,Math.min(r.bottom,innerHeight)-Math.max(r.top,0))/Math.max(1,r.height));};
    addEventListener('scroll',check,{passive:true});addEventListener('resize',check,{passive:true});check();
  }
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener?.('change',()=>{if(reduced.matches&&phase==='playing')finish();else sync();});
})();
