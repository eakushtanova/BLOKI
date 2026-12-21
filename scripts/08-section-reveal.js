(() => {
  const site=document.querySelector('.site');
  const mobile=matchMedia('(max-width: 899px)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const items=['app','situations','manifesto-end'].map(id=>({el:document.getElementById(id),shift:140}));
  const phone=document.querySelector('#app>.phone');
  let pending=false;
  const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>x*x*(3-2*x);
  function update(){
    pending=false;
    if(mobile.matches||reduced.matches){
      items.forEach(item=>{item.shift=0;item.el.style.transform='none';});
      phone.style.transform='none';return;
    }
    const scale=site.getBoundingClientRect().width/site.offsetWidth||1;
    const sy=window.scrollY,vh=window.innerHeight;
    for(const item of items){
      const top=item.el.getBoundingClientRect().top-item.shift*scale+sy;
      const start=top-vh*1.03,end=top-vh*.34;
      const raw=clamp((sy-start)/Math.max(1,end-start));
      item.shift=140*(1-ease(raw));
      item.el.style.transform='translate3d(0,'+item.shift+'px,0)';
      if(item.el.id==='app'){
        const phoneProgress=clamp((sy-(top-vh*.95))/Math.max(1,vh*.88));
        phone.style.transform='translate3d(0,'+(180*(1-ease(phoneProgress)))+'px,0)';
      }
    }
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule,{passive:true});
  mobile.addEventListener?.('change',schedule);reduced.addEventListener?.('change',schedule);
  schedule();
})();