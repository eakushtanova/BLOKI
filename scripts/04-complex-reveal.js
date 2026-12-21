(() => {
  const block=document.querySelector('#complex');
  if(!block)return;
  const site=document.querySelector('.site');
  const mobile=matchMedia('(max-width: 899px)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const lift=140;
  let shift=mobile.matches||reduced.matches?0:lift, pending=false;
  const clamp=x=>Math.min(1,Math.max(0,x));
  function update(){
    pending=false;
    if(mobile.matches||reduced.matches){
      shift=0;block.style.transform='';return;
    }
    const scale=site.getBoundingClientRect().width/site.offsetWidth||1;
    const sy=window.scrollY,vh=window.innerHeight;
    const top=block.getBoundingClientRect().top-shift*scale+sy;
    const start=top-vh*1.03;
    const nominalEnd=top-vh*.34;
    const maxScroll=document.documentElement.scrollHeight-vh;
    const end=block.nextElementSibling?nominalEnd:Math.min(nominalEnd,maxScroll);
    const raw=clamp((sy-start)/Math.max(1,end-start));
    const progress=raw*raw*(3-2*raw);
    shift=lift*(1-progress);
    block.style.transform='translate3d(0,'+shift+'px,0)';
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule,{passive:true});
  mobile.addEventListener?.('change',schedule);
  reduced.addEventListener?.('change',schedule);
  schedule();
})();
