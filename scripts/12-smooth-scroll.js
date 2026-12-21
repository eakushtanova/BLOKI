(() => {
  // Gentle easing for discrete mouse-wheel notches only; native touchpad/touch scroll remains intact.
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const fine=matchMedia('(hover: hover) and (pointer: fine)');
  let frame=0,target=0,last=0;
  function cancel(){if(frame)cancelAnimationFrame(frame);frame=0;last=0;}
  const maxScroll=()=>Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
  function step(now){
    const y=window.scrollY;
    target=Math.max(0,Math.min(maxScroll(),target));
    const distance=target-y;
    if(Math.abs(distance)<1){window.scrollTo({top:target,behavior:'instant'});frame=0;last=0;return;}
    const dt=last?Math.min(32,now-last):16;
    last=now;
    const next=y+distance*(1-Math.exp(-dt/78));
    // Guarantee progression even when the browser rounds scroll positions.
    window.scrollTo({top:Math.abs(next-y)<1?y+Math.sign(distance):next,behavior:'instant'});
    frame=requestAnimationFrame(step);
  }
  function isNotch(event){
    if(event.deltaMode===1)return true;
    if(event.deltaMode!==0)return false;
    const value=Math.abs(event.deltaY);
    return value>=80&&Number.isInteger(value)&&(value%80===0||value%100===0||value%120===0);
  }
  function nestedScroll(target){
    if(!(target instanceof Element))return false;
    if(target.closest('input,textarea,select,[contenteditable],dialog'))return true;
    for(let n=target;n&&n!==document.body&&n!==document.documentElement;n=n.parentElement){
      if(n.scrollHeight>n.clientHeight+1&&/^(auto|scroll|overlay)$/.test(getComputedStyle(n).overflowY))return true;
    }
    return false;
  }
  function wheel(event){
    if(!fine.matches||reduced.matches||event.defaultPrevented||!event.cancelable||event.ctrlKey||event.metaKey||event.shiftKey||!event.deltaY||Math.abs(event.deltaX)>Math.abs(event.deltaY)*.18||!isNotch(event)||document.querySelector('dialog[open]')||nestedScroll(event.target)){
      cancel();return;
    }
    const y=window.scrollY,base=frame?target:y;
    const delta=event.deltaY*(event.deltaMode===1?36:1);
    const next=Math.max(0,Math.min(maxScroll(),base+delta));
    if(!frame&&Math.abs(next-y)<1)return;
    event.preventDefault();target=next;
    if(!frame){last=0;frame=requestAnimationFrame(step);}
  }
  addEventListener('wheel',wheel,{passive:false});
  for(const name of ['pointerdown','touchstart','keydown','resize','blur'])addEventListener(name,cancel,{passive:true});
  document.addEventListener('visibilitychange',cancel);
  reduced.addEventListener?.('change',cancel);
  fine.addEventListener?.('change',cancel);
})();
