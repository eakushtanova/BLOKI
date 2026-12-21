(() => {
  const root=document.documentElement;
  const fine=matchMedia('(hover: hover) and (pointer: fine)');
  const release=()=>root.classList.remove('bloki-cursor-pressed');
  addEventListener('pointerdown',event=>{
    if(fine.matches&&event.pointerType==='mouse'&&event.button===0)root.classList.add('bloki-cursor-pressed');
  },{passive:true,capture:true});
  for(const name of ['pointerup','pointercancel','blur','dragend','contextmenu'])addEventListener(name,release,{passive:true,capture:true});
  addEventListener('pointermove',event=>{if(event.pointerType==='mouse'&&!(event.buttons&1))release();},{passive:true});
  document.addEventListener('visibilitychange',release);
  fine.addEventListener?.('change',release);
})();