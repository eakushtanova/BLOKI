(() => {
  const carousel=document.querySelector('.phone-carousel');
  if(!carousel)return;
  const title=document.querySelector('.phone-title');
  const possessive=title.querySelector('.phone-possessive');
  const name=title.querySelector('.phone-emotion-name');
  const slides=[
    {key:'calm',word:'спокойствие',poss:'твоё',color:'#96A568',src:'assets/images/phone-calm.png'},
    {key:'anger',word:'гнев',poss:'твой',color:'#F39179',src:'assets/images/phone-anger.png'},
    {key:'sad',word:'грусть',poss:'твою',color:'#7FA4CE',src:'assets/images/phone-sad.png'},
    {key:'fear',word:'тревогу',poss:'твою',color:'#AB8BBE',src:'assets/images/phone-fear.png'},
    {key:'joy',word:'радость',poss:'твою',color:'#F7D35C',src:'assets/images/progress-joy.png'},
    {key:'interest',word:'интерес',poss:'твой',color:'#D98DA0',src:'assets/images/progress-interest.png'}
  ];
  slides.forEach(s=>{const img=new Image();img.src=s.src;});
  let index=1,visible=false,busy=false,timer=null;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const active=()=>visible&&!document.hidden&&!reduced.matches;
  const slot=s=>carousel.querySelector('[data-slot="'+s+'"]');
  // Narrower spacing only within the four lighter emotion characters.
  const tightSteps={'fear|joy':220,'joy|interest':196,'interest|calm':198};
  const step=(a,b)=>tightSteps[slides[a].key+'|'+slides[b].key]||240;
  const wrap=i=>(i+slides.length)%slides.length;
  const place=(card,x)=>{card.style.transform='translate3d('+x+'px,0,0)';};
  place(slot('left'),62-step(wrap(index-1),index));
  place(slot('center'),62);
  place(slot('right'),62+step(index,wrap(index+1)));
  function schedule(delay=2500){
    clearTimeout(timer);
    if(active()&&!busy)timer=setTimeout(advance,typeof delay==="number"?delay:2500);
  }
  function advance(){
    if(!active()||busy)return;
    const left=slot('left'),center=slot('center'),right=slot('right');
    if(!left||!center||!right)return;
    busy=true;
    const next=(index+1)%slides.length;
    const incoming=slides[(index+2)%slides.length];
    const card=document.createElement('div');
    card.className='phone-carousel-card';card.dataset.slot='far-right';card.dataset.emotion=incoming.key;
    const img=document.createElement('img');img.src=incoming.src;img.alt='';
    card.append(img);carousel.append(card);
    const stride=step(index,next);
    const following=wrap(index+2);
    const previous=wrap(index-1);
    place(card,62+stride+step(next,following));
    // Commit the starting position before advancing the track.
    void card.offsetWidth;
    requestAnimationFrame(()=>{
      left.dataset.slot='far-left';
      center.dataset.slot='left';
      right.dataset.slot='center';
      card.dataset.slot='right';
      // Every image slides the same distance at the same time.
      place(left,62-step(previous,index)-stride);
      place(center,62-stride);
      place(right,62);
      place(card,62+step(next,following));
      title.classList.add('phone-changing');
      setTimeout(()=>{
        possessive.textContent=slides[next].poss;
        name.textContent=slides[next].word;
        name.style.color=slides[next].color;
        title.classList.remove('phone-changing');
      },250);
      setTimeout(()=>{
        left.remove();index=next;busy=false;schedule(1880);
      },620);
    });
  }
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting;
      schedule();
    },{threshold:.35}).observe(carousel);
  }else{visible=true;schedule();}
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener?.('change',schedule);
})();
