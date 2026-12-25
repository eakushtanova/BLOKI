(() => {
  // Photos that come alive on hover. Every clip is a closed there-and-back loop of 193 frames which
  // starts and ends on the still picture, so it can be entered, looped and left without a jump.
  // data-rest is the source frame used as the still: the loop also passes it at frame rest*2.
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const FPS=24,LAST=192;
  for(const photo of document.querySelectorAll('.hover-photo')){
    const video=photo.querySelector('.hover-video');
    if(!video)continue;
    const rest=Number(video.dataset.rest)||0;
    let inside=false,stopFrame=null,watching=0;
    video.muted=true;
    const show=()=>{if(video.readyState>=2&&!video.error)video.classList.add('is-ready')};
    ['loadeddata','canplay','playing'].forEach(name=>video.addEventListener(name,show));
    video.addEventListener('error',()=>video.classList.remove('is-ready'));
    const frameNow=()=>Math.min(LAST,Math.floor(video.currentTime*FPS+.001));
    // The same picture in the opposite direction of movement.
    const mirrored=frame=>(rest*2-frame+LAST*2)%LAST;
    const nextStop=frame=>frame<=rest*2?rest*2:LAST;
    function stop(){
      stopFrame=null;video.pause();video.currentTime=0;
    }
    function watch(){
      watching=0;
      if(stopFrame===null)return;
      if(!video.seeking&&frameNow()>=stopFrame){stop();return;}
      watching=requestAnimationFrame(watch);
    }
    function start(){
      if(!video.currentSrc)return;
      stopFrame=null;video.loop=true;
      video.play().catch(()=>{});
    }
    function finish(){
      // Take the shorter way back to the still picture and stop there.
      if(video.paused)return;
      video.loop=false;
      let frame=frameNow();
      const other=mirrored(frame);
      if(nextStop(other)-other<nextStop(frame)-frame){
        frame=other;video.currentTime=(frame+.5)/FPS;
      }
      const target=nextStop(frame);
      if(target<LAST){
        stopFrame=target;
        if(!watching)watching=requestAnimationFrame(watch);
      }
    }
    photo.addEventListener('pointerenter',event=>{
      if(event.pointerType==='touch'||reduced.matches)return;
      inside=true;start();
    });
    photo.addEventListener('pointerleave',event=>{
      if(event.pointerType==='touch'||!inside)return;
      inside=false;finish();
    });
    // Touch screens have no hover: a tap plays the movement once.
    photo.addEventListener('click',()=>{
      if(inside||reduced.matches||!video.paused||!video.currentSrc)return;
      stopFrame=null;video.loop=false;video.play().catch(()=>{});
    });
    video.addEventListener('ended',stop);
    // Fetch the whole clip shortly before the block is reached. Playing it from memory makes
    // changing direction instant and independent of the hosting (no byte-range support needed).
    let loading=false;
    function load(){
      if(loading)return;
      loading=true;
      const attach=src=>{
        video.preload='auto';video.src=src;video.load();
        if(inside)start();
      };
      if(!location.protocol.startsWith('http')){attach(video.dataset.src);return;}
      fetch(video.dataset.src)
        .then(response=>{if(!response.ok)throw new Error(response.status);return response.blob()})
        .then(blob=>attach(URL.createObjectURL(blob)))
        .catch(()=>attach(video.dataset.src));
    }
    if('IntersectionObserver' in window){
      const observer=new IntersectionObserver(entries=>{
        if(entries.some(entry=>entry.isIntersecting)){load();observer.disconnect();}
      },{rootMargin:'1500px 0px'});
      observer.observe(photo);
    }else load();
  }
})();
