(() => {
  const section=document.querySelector('#situations');
  if(!section)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let active=null,generation=0;
  function rewind(entry){
    entry.video.pause();
    entry.video.currentTime=0;
  }
  for(const item of section.querySelectorAll('.scenario-item')){
    const thought=item.querySelector('.thought');
    const video=item.querySelector('.scenario-video video');
    if(!thought||!video)continue;
    const entry={thought,video};
    thought.setAttribute('aria-pressed','false');
    thought.addEventListener('click',()=>{
      const turn=++generation;
      if(active&&active!==entry){
        rewind(active);
        active.thought.setAttribute('aria-pressed','false');
      }
      active=entry;
      thought.setAttribute('aria-pressed','true');
      if(reduced.matches)return;
      rewind(entry);
      video.play().catch(()=>{if(generation===turn&&active===entry)rewind(entry)});
    });
    video.addEventListener('ended',()=>{
      // Keep the choice selected; only another thought may deselect it.
      rewind(entry);
    });
  }
})();
