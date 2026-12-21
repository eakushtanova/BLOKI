(() => {
  // 16 use the measured title-to-copy interval of the fourth section on desktop.
  const mobile=matchMedia('(max-width:899px)');
  const signal=document.querySelector('#signal');
  function alignCopy(){
    const anchor=signal.querySelector(':scope > .heading');
    const copy=signal.querySelector(':scope > .copy');
    const gap=copy.offsetTop-(anchor.offsetTop+anchor.offsetHeight);
    for(const id of ['app','situations','complex','progress']){
      const section=document.getElementById(id),body=section.querySelector(':scope > .copy');
      const heading=section.querySelector(':scope > .subheading')||section.querySelector(':scope > .heading');
      body.style.top=mobile.matches?'':(heading.offsetTop+heading.offsetHeight+gap)+'px';
    }
  }
  document.fonts?.ready.then(alignCopy);addEventListener('resize',alignCopy,{passive:true});mobile.addEventListener?.('change',alignCopy);alignCopy();
})();