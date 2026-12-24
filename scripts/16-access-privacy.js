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
 const dialog=document.getElementById('access-dialog');
 const submit=form.querySelector('button[type="submit"]'), label=submit.querySelector('.access-submit-text');
 let pending=false;
 function message(text,state){status.textContent=text;status.dataset.state=state;}
 function unlock(){
  pending=false;submit.disabled=false;form.removeAttribute('aria-busy');label.textContent='Жду запуска';
 }
 form.addEventListener('submit',e=>{
  if(pending||!form.reportValidity()||form.elements._honey.value){e.preventDefault();return;}
  form.elements.email.value=form.elements.email.value.trim();
  if(!form.reportValidity()){e.preventDefault();return;}
  pending=true;submit.disabled=true;form.setAttribute('aria-busy','true');
  label.textContent='Отправляем…';message('','');
  // Let the browser submit the form normally. FormSubmit redirects to _next
  // only on its successful submission flow. No guess based on a network timeout.
 });
 window.addEventListener('pageshow',unlock);
 const url=new URL(location.href);
 if(url.searchParams.get('application')==='accepted'){
  url.searchParams.delete('application');
  history.replaceState(history.state,'',url.pathname+url.search+url.hash);
  form.reset();
  message('Спасибо! Заявка принята. Мы напишем тебе, когда будет доступна бета-версия.','success');
  if(!dialog.open)dialog.showModal();
 }
 dialog.addEventListener('close',()=>{if(!pending)message('','');});
})();
