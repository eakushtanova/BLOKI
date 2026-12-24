(()=>{
 document.querySelectorAll('video[data-still-video]').forEach(video=>{
  const slot=video.parentElement;
  const still=()=>{video.classList.remove('video-playing');slot.classList.remove('video-live');};
  const playing=()=>{if(video.paused)return;video.classList.add('video-playing');slot.classList.add('video-live');};
  video.addEventListener('playing',playing);
  ['pause','ended','error','emptied'].forEach(event=>video.addEventListener(event,still));
  if(!video.paused&&video.readyState>=2)playing();
 });
})();
