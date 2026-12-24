(()=>{
 document.querySelectorAll('video[data-still-video]').forEach(video=>{
  const slot=video.parentElement;
  const still=()=>{
   video.classList.remove('video-playing');slot.classList.remove('video-live');
  };
  const showFrame=()=>{
   if(video.readyState<2||video.error)return;
   // Use one decoded video surface both at rest and during motion.
   // The separate, colour-matched image only covers loading and failures.
   video.removeAttribute('poster');
   video.classList.add('video-playing');slot.classList.add('video-live');
  };
  ['loadeddata','canplay','playing','seeked'].forEach(event=>video.addEventListener(event,showFrame));
  ['error','emptied'].forEach(event=>video.addEventListener(event,still));
  // Core and scenario handlers rewind to frame zero on animation completion.
  // Never switch back to a differently composited image on pause or ended.
  showFrame();
 });
})();
