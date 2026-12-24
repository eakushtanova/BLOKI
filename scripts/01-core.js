document.documentElement.style.setProperty('--zoom',Math.min(1,document.documentElement.clientWidth/1920));window.addEventListener('resize',()=>document.documentElement.style.setProperty('--zoom',Math.min(1,document.documentElement.clientWidth/1920)));const dialog=document.getElementById('access-dialog');document.querySelectorAll('[data-open-form]').forEach(b=>b.onclick=()=>dialog.showModal());dialog.querySelector('.close').onclick=()=>dialog.close();
(function(){
const hero=document.querySelector('.hero-redesigned');if(!hero)return;
const subtitle=hero.querySelector('.hero-subtitle'), subtitleText=subtitle.querySelector('span');
function alignSubtitle(){if(subtitleText.offsetWidth)subtitleText.style.setProperty('--subtitle-scale',subtitle.clientWidth/subtitleText.offsetWidth);}
alignSubtitle();window.addEventListener('resize',alignSubtitle);document.fonts?.ready.then(alignSubtitle);
hero.querySelectorAll('.hero-character').forEach(button=>{
 const video=button.querySelector('video'), shape=button.querySelector('.hero-hit path');
 const rate=Number(button.dataset.rate)||1;let hovered=false,focused=false;
 function syncRate(){video.playbackRate=rate;}syncRate();video.addEventListener('loadedmetadata',syncRate);
 function play(){if(video.paused){video.currentTime=0;video.play().catch(()=>{});}}
 function update(){video.loop=hovered||focused;if(video.loop)play();}
 shape.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen'){hovered=true;update();}});
 shape.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen'){hovered=false;update();}});
 button.addEventListener('click',()=>play());
 button.addEventListener('pointerdown',e=>{
  button.classList.toggle('touch-activated',e.pointerType==='touch');
  if(e.pointerType==='touch'){focused=false;hovered=false;update();}
 });
 button.addEventListener('keydown',()=>button.classList.remove('touch-activated'));
 button.addEventListener('focus',()=>{if(button.matches(':focus-visible')&&!button.classList.contains('touch-activated')){focused=true;update();}});
 button.addEventListener('blur',()=>{focused=false;update();});
 video.addEventListener('ended',()=>{video.currentTime=0;});
});
})();
(() => {
  const source = document.querySelector('#manifesto-start .manifesto-photo');
  const target = document.querySelector('.scroll-photo-target');
  if (!source || !target) return;
  const labels = [...document.querySelectorAll('#manifesto-start .manifesto-text')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 899px)');
  const flying = document.createElement('div');
  flying.className = 'scroll-photo-fly';
  flying.setAttribute('aria-hidden', 'true');
  const from = document.createElement('img'), to = document.createElement('img');
  from.src = source.querySelector('img').src;
  to.src = target.querySelector('img').src;
  from.alt = to.alt = '';
  to.className = 'fly-target';
  flying.append(from, to);
  document.body.append(flying);
  const clamp = (x, a=0, b=1) => Math.min(b, Math.max(a, x));
  const ease = x => x*x*(3-2*x);
  const lerp = (a,b,t) => a+(b-a)*t;
  // Morph the two stepped corners into circular corners, using matching
  // cubic segments. Unlike shrinking a notch to zero, no radius collapses.
  function mask(w,h,t,rEnd) {
    if (mobile.matches) return 'inset(0 round '+lerp(26,rEnd,t)+'px)';
    const radius = Math.min(lerp(100*w/1756,rEnd,t),w/2,h/2);
    const cw=w*484/1756, ch=h*294/980;
    const r=Math.min(radius,cw/2,ch/2,(w-cw)/2,(h-ch)/2);
    const k=0.5522847498307936;
    const line=(a,b)=>[a.map((v,i)=>lerp(v,b[i],1/3)),a.map((v,i)=>lerp(v,b[i],2/3)),b];
    const start=[w,h-ch-r];
    const stepped=[
      [[w,h-ch-r+k*r],[w-r+k*r,h-ch],[w-r,h-ch]],
      line([w-r,h-ch],[w-cw+r,h-ch]),
      [[w-cw+r-k*r,h-ch],[w-cw,h-ch+r-k*r],[w-cw,h-ch+r]],
      line([w-cw,h-ch+r],[w-cw,h-r]),
      [[w-cw,h-r+k*r],[w-cw-r+k*r,h],[w-cw-r,h]]
    ];
    // Five pieces of a single circular 90-degree corner.
    const delta=Math.PI/10, q=4/3*Math.tan(delta/4);
    const point=a=>[w-radius+radius*Math.cos(a),h-radius+radius*Math.sin(a)];
    const arc=[];
    for(let i=0;i<5;i++){
      const a=i*delta,b=(i+1)*delta,p=point(a),n=point(b);
      arc.push([[p[0]-q*radius*Math.sin(a),p[1]+q*radius*Math.cos(a)],
        [n[0]+q*radius*Math.sin(b),n[1]-q*radius*Math.cos(b)],n]);
    }
    const m=ease(clamp(t/.78));
    const mix=(a,b)=>a.map((v,i)=>lerp(v,b[i],m));
    const startBR=mix(start,point(0));
    const curves=stepped.map((seg,i)=>seg.map((p,j)=>mix(p,arc[i][j])));
    const endBR=curves[4][2];
    const flip=p=>[w-p[0],h-p[1]];
    const f=n=>Number(n.toFixed(3));
    const xy=p=>p.map(f).join(' ');
    const cubic=(c,transform=p=>p)=>'C '+c.map(p=>xy(transform(p))).join(' ');
    const d='M '+xy(flip(endBR))+' H '+f(w-radius)
      +' A '+f(radius)+' '+f(radius)+' 0 0 1 '+xy([w,radius])
      +' V '+f(startBR[1])+' '+curves.map(c=>cubic(c)).join(' ')
      +' H '+f(radius)+' A '+f(radius)+' '+f(radius)+' 0 0 1 '+xy([0,h-radius])
      +' V '+f(h-startBR[1])+' '+curves.map(c=>cubic(c,flip)).join(' ')+' Z';
    return 'path("'+d+'")';
  }

  // A stronger unfolding, then a second, scroll-linked dispersal.
  // Exit is a horizontal expansion of the entire composition; the
  // photographs preserve their spacing and leave the viewport completely.
  const collage=document.querySelector('#collage');
  const nextSection=document.querySelector('#signal');
  const cards=[...collage.querySelectorAll('.collage-pic')];
  const horizontal={2:-98,3:-74,4:108,5:124,7:-116,8:84,10:90};
  let targetShiftX=0,targetShiftY=0;
  const signalLift=200;
  const signalGap=220;
  let signalShift=nextSection&&!mobile.matches&&!reduced.matches?signalLift:0;
  function collageMotion(vh,start,arrivalEnd=start){
    const sectionRect=collage.getBoundingClientRect();
    const sy=window.scrollY;
    const finish=Math.max(arrivalEnd,sy+sectionRect.top+sectionRect.height*.5-vh*.5);
    const raw=clamp((sy-start)/Math.max(1,finish-start));
    const scale=sectionRect.width/collage.offsetWidth||1;
    const nextTop=sy+(nextSection?nextSection.getBoundingClientRect().top-signalShift*scale:sectionRect.bottom);
    // Keep the approved collage timing, while leaving a little more
    // whitespace before the fourth screen in its final position.
    const timingTop=nextTop-(nextSection&&!mobile.matches&&!reduced.matches?signalGap*scale:0);
    const exitStart=Math.max(finish,timingTop-vh*1.02);
    const desiredExitEnd=Math.max(exitStart+vh*.48,timingTop-vh*.30);
    // Short standalone previews must still reach a complete dispersal.
    const maxScroll=document.documentElement.scrollHeight-vh;
    const exitEnd=nextSection&&!nextSection.nextElementSibling
      ?Math.max(exitStart+1,Math.min(desiredExitEnd,maxScroll)):desiredExitEnd;
    const exitRaw=clamp((sy-exitStart)/(exitEnd-exitStart));
    const exit=ease(exitRaw);
    // The following screen rises into the newly cleared space, but waits
    // for the lower photos to clear before advancing over their old positions.
    if(nextSection){
      signalShift=mobile.matches||reduced.matches?0:signalLift*(1-ease(clamp((exitRaw-.20)/.80)));
      nextSection.style.transform=mobile.matches||reduced.matches?'':'translate3d(0,'+signalShift+'px,0)';
    }
    for(const [i,el] of cards.entries()){
      el.style.opacity='';
      el.style.translate='';
      el.style.scale='';
      if(reduced.matches||mobile.matches){
        el.style.transform='';
        if(el===target)targetShiftX=targetShiftY=0;
        continue;
      }
      const row=clamp(el.offsetTop/1100);
      const delay=.035+.17*row;
      const p=ease(clamp((raw-delay)/(1-delay)));
      const remaining=el===target?0:1-p;
      const cx=el.offsetLeft+el.offsetWidth*.5;
      const cy=el.offsetTop+el.offsetHeight*.5;
      // A common radial expansion keeps neighbouring photo rectangles
      // separated even as the fastest outer images leave the page first.
      // Blend the radial trajectory with the actual distance to the edge:
      // the outer photos no longer shoot offscreen in the first few frames.
      const distanceToEdge=cx>=960?1920-el.offsetLeft+96:-(el.offsetLeft+el.offsetWidth+96);
      const travel=lerp(distanceToEdge,(cx-960)*7.2,.18);
      const dx=(horizontal[i]||0)*remaining+travel*exit;
      const dy=(45+88*row)*remaining+((cy-650)*.18-90)*exit;
      const z=lerp(.80,1,1-remaining);
      el.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+z+')';
      if(el===target){targetShiftX=dx;targetShiftY=dy;}
    }
  }
  let pending = false;
  function showNormal() {
    source.classList.remove('scroll-photo-hidden');
    target.classList.remove('scroll-photo-hidden');
    flying.style.visibility = 'hidden';
    labels.forEach(l => l.style.opacity = '');
  }
  function update() {
    pending = false;
    if (reduced.matches) { showNormal(); collageMotion(window.innerHeight,0); return; }
    if(mobile.matches){targetShiftX=0;targetShiftY=0;}
    const a=source.getBoundingClientRect(), visualB=target.getBoundingClientRect();
    const scale=collage.getBoundingClientRect().width/collage.offsetWidth||1;
    // Measure the unchanged landing anchor even when the target has flown out.
    const b={left:visualB.left-targetShiftX*scale,top:visualB.top-targetShiftY*scale,width:visualB.width,height:visualB.height};
    if (!a.width || !b.width) { showNormal(); return; }
    const sy=window.scrollY, vh=window.innerHeight;
    // Delay the shared transition until most of screen two has passed.
    // Preserve the 50% landing point, reserving a short continuous scroll
    // interval so the image still has enough room to shrink smoothly.
    // On mobile start when the source image reaches the upper third of the screen.
    // The destination is centered before the image settles into the first collage tile.
    // Desktop timing stays exactly as approved.
    const second=source.closest('.section').getBoundingClientRect();
    const start=mobile.matches?sy+a.top+a.height*.5-vh*.35:sy+second.top+second.height*.5;
    const naturalEnd=b.top+b.height*.5+sy-vh*.50;
    const end=Math.max(naturalEnd,start+vh*(mobile.matches?.30:.36));
    const collageStart=Math.max(start,Math.min(a.bottom+sy-vh*.30,end-vh*.27));
    const raw=clamp((sy-start)/(end-start));
    collageMotion(vh,collageStart,end);
    if (raw<=0) { showNormal(); return; }
    if (raw>=1) {
      source.classList.add('scroll-photo-hidden');
      target.classList.remove('scroll-photo-hidden');
      flying.style.visibility='hidden';
      labels.forEach(l=>l.style.opacity=mobile.matches?'':'0');
      return;
    }
    const t=ease(raw);
    const w=lerp(a.width,b.width,t), h=lerp(a.height,b.height,t);
    const left=lerp(a.left,b.left,t), top=lerp(a.top,b.top,raw);
    const targetRadius=mobile.matches?20:36*(b.width/230);
    flying.style.width=w+'px'; flying.style.height=h+'px';
    flying.style.transform=`translate3d(${left}px,${top}px,0)`;
    flying.style.clipPath=mask(w,h,t,targetRadius);
    to.style.opacity=ease(clamp((raw-.65)/.35));
    source.classList.add('scroll-photo-hidden');
    target.classList.add('scroll-photo-hidden');
    flying.style.visibility='visible';
    labels.forEach(l=>l.style.opacity=mobile.matches?'':String(1-ease(clamp(raw/.38))));
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(update);}}
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule,{passive:true});
  reduced.addEventListener?.('change',schedule);
  mobile.addEventListener?.('change',schedule);
  if(document.fonts) document.fonts.ready.then(schedule);
  addEventListener('load',schedule,{once:true});
  schedule();
})();
