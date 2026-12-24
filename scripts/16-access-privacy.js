(()=>{
 const counterId=115284134, key='bloki-analytics-consent-v1';
 const notice=document.getElementById('analytics-notice');
 const settings=document.getElementById('analytics-settings');
 let started=false;
 let choice=null;
 try {choice=localStorage.getItem(key);} catch{}
 function activate(){
  if(started)return;
  started=true;
  const url='https://mc.yandex.ru/metrika/tag.js?id='+counterId;
  window.ym=window.ym||function(){(window.ym.a=window.ym.a||[]).push(arguments)};
  window.ym.l=1*new Date();
  const script=document.createElement('script');
  script.async=true;script.src=url;
  document.head.appendChild(script);
  window.ym(counterId,'init',{ssr:true,webvisor:true,clickmap:true,ecommerce:'dataLayer',referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});
 }
 function choose(value){
  const wasActive=started;
  choice=value;
  let saved=false;
  try{localStorage.setItem(key,value);saved=true;}catch{}
  notice.hidden=true;
  if(value==='yes')activate();
  else if(wasActive){
   // Reload without loading the counter after consent has been withdrawn.
   if(saved)location.reload();
   else try{window.ym(counterId,'destruct');}catch{}
  }
 }
 if(choice==='yes')activate();
 else if(choice!=='no')notice.hidden=false;
 settings.addEventListener('click',()=>{notice.hidden=false;document.getElementById('analytics-reject').focus()});
 document.getElementById('analytics-reject').addEventListener('click',()=>choose('no'));
 document.getElementById('analytics-accept').addEventListener('click',()=>choose('yes'));
})();
(()=>{
 const form=document.getElementById('access-form'), status=document.getElementById('form-status');
 const submit=form.querySelector('button[type="submit"]'), label=submit.querySelector('.access-submit-text');
 let pending=false;
 function message(text,state){status.textContent=text;status.dataset.state=state;}
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(pending||!form.reportValidity())return;
  const email=form.elements.email.value.trim();
  if(!email||form.elements._honey.value)return;
  const data=Object.fromEntries(new FormData(form));
  data.email=email;
  pending=true;submit.disabled=true;form.setAttribute('aria-busy','true');
  label.textContent='Отправляем…';message('','');
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),25000);
  try{
   const response=await fetch(form.dataset.ajaxEndpoint,{
    method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
    body:JSON.stringify(data),signal:controller.signal
   });
   if(response.status>=400&&response.status<500&&response.status!==408){
    message('Не удалось отправить заявку. Попробуй чуть позже.','error');
    return;
   }
   const result=await response.json();
   if(response.ok&&(result.success===false||result.success==='false')){
    message('Не удалось отправить заявку. Попробуй чуть позже.','error');
    return;
   }
   if(!response.ok||!(result.success===true||result.success==='true'))throw new Error('Unconfirmed');
   // The provider confirms receipt, not delivery to the mailbox.
   form.reset();
   message('Спасибо! Заявка принята. Мы напишем тебе, когда будет доступна бета-версия.','success');
  }catch{
   message('Спасибо за интерес к БЛОКИ! Подтверждение пока не получено. Если заявка принята, мы пришлём приглашение на почту.','unconfirmed');
  }finally{
   clearTimeout(timer);pending=false;submit.disabled=false;form.removeAttribute('aria-busy');label.textContent='Жду запуска';
  }
 });
})();
