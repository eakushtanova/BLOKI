(() => {
  const mobile=matchMedia('(max-width:899px)');
  const sections=['signal','app','situations','complex','mix','progress','manifesto-end','final'].map(id=>document.getElementById(id));
  const picks={
    signal:':scope > .heading,:scope > .copy,:scope > .picture',
    app:':scope > .phone,:scope > .heading,:scope > .subheading,:scope > .copy,:scope > .app-cta',
    situations:':scope > .heading,:scope > .copy,.chat-message,.scenario-item',
    complex:':scope > .heading,:scope > .copy,:scope > .picture',
    mix:':scope > .heading,:scope > .subheading,.mix-item,.mix-result',
    progress:':scope > .heading,:scope > .copy,:scope > .progress-visual',
    'manifesto-end':':scope > .manifesto-photo,:scope > .manifesto-text',
    final:':scope > .group-photo,:scope > .final-copy,:scope > .final-cta,:scope > .final-note'
  };
  function logicalTop(node,section){
    let top=0,el=node;
    while(el && el!==section){top+=el.offsetTop;el=el.offsetParent;}
    return top;
  }
  function bounds(section){
    const nodes=[...section.querySelectorAll(picks[section.id])];
    let top=Infinity,bottom=0;
    for(const node of nodes){
      let y=logicalTop(node,section);
      const end=y+node.offsetHeight;
      // The final photograph has a neutral outer margin before the characters.
      if(section.id==='final'&&node.classList.contains('group-photo'))y+=90;
      top=Math.min(top,y);bottom=Math.max(bottom,end);
    }
    return {top,bottom};
  }
  function margin(section){return parseFloat(getComputedStyle(section).marginTop)||0;}
  function setRhythm(){
    if(mobile.matches){sections.slice(1,-1).forEach(s=>s.style.height='');return;}
    const reference=sections[0],app=sections[1];
    const target=Math.max(150,Math.min(290,reference.offsetHeight+margin(app)+bounds(app).top-bounds(reference).bottom));
    // Keep an unchanging section height during selection and scroll animations.
    for(let i=1;i<sections.length-1;i++){
      const section=sections[i],next=sections[i+1];
      const b=bounds(section),n=bounds(next);
      let h=b.bottom+target+60-margin(next)-n.top;
      if(section.id==='manifesto-end')h=Math.max(h,1040);
      section.style.height=Math.round(h)+'px';
    }
  }
  setRhythm();
  document.fonts?.ready.then(setRhythm);
  addEventListener('resize',setRhythm,{passive:true});
  mobile.addEventListener?.('change',setRhythm);
})();