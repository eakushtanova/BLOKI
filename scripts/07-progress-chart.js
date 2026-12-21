(() => {
  const chart=document.querySelector('#progress .progress-chart');
  if(!chart)return;
  const bars=[...chart.querySelectorAll('.bar-item')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  // Illustrative weekly distributions; not personal or clinical statistics.
  const weeks=[
    [159,71,277,134,445,181],
    [233,148,212,190,354,128],
    [310,246,157,257,220,184],
    [202,318,230,301,145,116],
    [275,188,336,176,278,236],
    [365,249,189,310,197,143]
  ];
  let index=0, visible=false, started=false, timer=null;
  function nextWeek(){
    if(!visible||document.hidden||reduced.matches)return;
    index=(index+1)%weeks.length;
    bars.forEach((bar,i)=>{
      const height=weeks[index][i];
      bar.style.setProperty('--bar',height+'px');
      if(i===0)bar.style.setProperty('--desktop-joy',Math.min(index===2?285:height,310)+'px');
    });
  }
  function sync(){
    if(!visible||document.hidden||reduced.matches){
      if(timer!==null){clearInterval(timer);timer=null;}
      if(reduced.matches)chart.classList.remove('animate');
      return;
    }
    if(!started){
      started=true;
      chart.classList.add('animate');
    }
    if(timer===null)timer=setInterval(nextWeek,2500);
  }
  // Release the entrance animation's fill so later heights transition naturally.
  chart.addEventListener('animationend',event=>{
    if(event.animationName==='progress-rise')chart.classList.remove('animate');
  });
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      visible=entries.some(entry=>entry.isIntersecting&&entry.intersectionRatio>=.28);
      sync();
    },{threshold:.28});
    observer.observe(chart);
  }else{visible=true;sync();}
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener?.('change',sync);
})();