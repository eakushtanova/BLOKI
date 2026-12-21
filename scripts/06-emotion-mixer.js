(()=>{const doc=document;
const emotions = {"joy":{"name":"радость","image":basicPortraits.joy,"color":"#f7d35c"},"calm":{"name":"спокойствие","image":basicPortraits.calm,"color":"#d4daa8"},"fear":{"name":"тревога","image":basicPortraits.fear,"color":"#d3bddd"},"sad":{"name":"грусть","image":basicPortraits.sad,"color":"#bad2ef"},"anger":{"name":"гнев","image":basicPortraits.anger,"color":"#f39179"},"interest":{"name":"интерес","image":basicPortraits.interest,"color":"#f5b2ba"}};
const combos={
'calm|joy':['Умиротворение','Радость может сочетаться с ощущением покоя.'],
'joy|sad':['Ностальгия','Радость от воспоминания и грусть о том, что прошло, могут соседствовать.'],
'anger|joy':['Азарт','Энергия и радость могут ощущаться вместе как азарт.'],
'fear|joy':['Трепет','Ожидание желанного события может быть одновременно радостным и тревожным.'],
'interest|joy':['Восторг','Радость и интерес могут ощущаться как воодушевление.'],
'calm|fear':['Сдержанное беспокойство','Беспокойство может сосуществовать с ощущением устойчивости.'],
'calm|sad':['Меланхолия','Грусть иногда ощущается тихо, без напряжения.'],
'anger|calm':['Сдержанное негодование','Можно испытывать недовольство и сохранять спокойствие.'],
'calm|interest':['Созерцательность','Интерес может проявляться в спокойном наблюдении.'],
'fear|sad':['Отчаяние','Грусть и тревога иногда переплетаются в тяжёлом переживании.'],
'anger|fear':['Напряжение','Тревога и гнев могут ощущаться одновременно.'],
'fear|interest':['Настороженное любопытство','Неизвестное может одновременно привлекать и пугать.'],
'anger|sad':['Обида','Боль и недовольство могут сочетаться в переживании обиды.'],
'interest|sad':['Задумчивость','Грусть может сопровождаться интересом к своему опыту.'],
'anger|interest':['Возмущённое любопытство','Недовольство может сочетаться с желанием разобраться в происходящем.']
};
let selected=[];const choices=[...doc.querySelectorAll('.mix-choice')], visual=doc.getElementById('mix-visual'), name=doc.getElementById('mix-name'), reset=doc.getElementById('mix-reset'), drop=doc.getElementById('mix-drop');
const mixedImages={"anger|sad":"assets/images/mix-anger-sad.webp","interest|joy":"assets/images/mix-interest-joy.webp","calm|interest":"assets/images/mix-calm-interest.webp","interest|sad":"assets/images/mix-interest-sad.webp","calm|fear":"assets/images/mix-calm-fear.webp","fear|interest":"assets/images/mix-fear-interest.webp","anger|joy":"assets/images/mix-anger-joy.webp","anger|interest":"assets/images/mix-anger-interest.webp","calm|sad":"assets/images/mix-calm-sad.webp","joy|sad":"assets/images/mix-joy-sad.webp","fear|sad":"assets/images/mix-fear-sad.webp","anger|calm":"assets/images/mix-anger-calm.webp","calm|joy":"assets/images/mix-calm-joy.webp","anger|fear":"assets/images/mix-anger-fear.webp","fear|joy":"assets/images/mix-fear-joy.png"};
const trepet=mixedImages["fear|joy"];
Object.values(mixedImages).forEach(src=>{const image=new Image();image.src=src;});
const mixFraming={"joy":[107.73,-53.779,-56.443],"calm":[114.14,-57.48,-65.807],"fear":[120.791,-62.081,-60.773],"sad":[114.064,-56.715,-61.945],"anger":[125.313,-63.755,-68.674],"interest":[128.074,-66.182,-66.861],"anger|sad":[96.326,-48.009,-48.47],"interest|joy":[124.688,-60.355,-64.332],"calm|interest":[130.94,-65.574,-66.41],"interest|sad":[114.623,-58.911,-56.717],"calm|fear":[108.28,-54.097,-62.473],"fear|interest":[135.678,-65.621,-70.057],"anger|joy":[109.123,-54.344,-56.998],"anger|interest":[116.729,-56.782,-58.551],"calm|sad":[115.713,-56.98,-64.777],"joy|sad":[106.94,-51.381,-54.28],"fear|sad":[116.202,-57.962,-62.596],"anger|calm":[123.525,-61.516,-65.653],"calm|joy":[112.344,-56.082,-59.89],"anger|fear":[125.619,-63.11,-68.77],"fear|joy":[82.504,-44.128,-49.141]};
function makeImage(src,alt,key){const im=new Image();im.src=src;im.alt=alt;const frame=mixFraming[key];if(frame){['--mix-width','--mix-left','--mix-top'].forEach((prop,i)=>im.style.setProperty(prop,frame[i]+'%'));}return im;}
let mixTimer=null;
function cancelMix(){if(mixTimer!==null){clearTimeout(mixTimer);mixTimer=null;}visual.classList.remove('mix-finishing','animate');}
function makePart(key,src,alt,animate=true){const part=doc.createElement('div');part.className='mix-part'+(animate?' enter':'');part.dataset.key=key;part.append(makeImage(src,alt,key));return part;}
function titleMix(key,title){name.replaceChildren();if(key.includes('|')){const [a,b]=key.split('|').map(k=>emotions[k]);const dot=doc.createElement('span');dot.className='mixed-dot';dot.style.background='linear-gradient(135deg,'+a.color+' 50%,'+b.color+' 50%)';name.append(dot,' '+title.toLowerCase());}else{name.textContent=title;}}
function showEmpty(){visual.classList.remove("pair","mix-finishing");name.replaceChildren();const empty=doc.createElement("div");empty.className="mix-empty";const q=doc.createElement("div");q.className="mix-question";q.textContent="?";q.setAttribute("aria-hidden","true");const hint=doc.createElement("p");hint.id="mix-instruction";hint.textContent="Выбери 2 эмоции, чтобы смешать";empty.append(q,hint);visual.replaceChildren(empty);}
function showSingle(key){const e=emotions[key];visual.classList.remove('pair','mix-finishing');visual.replaceChildren(makePart(key,e.image,e.name));titleMix(key,e.name);}
function showResult(key){const result=combos[key][0];visual.classList.remove('pair','mix-finishing');visual.replaceChildren(makePart(key,mixedImages[key],result));titleMix(key,result);}
function finishMix(key){
 mixTimer=null;
 showResult(key);
 selected=[];
 choices.forEach(b=>{b.setAttribute('aria-pressed','false');b.setAttribute('aria-disabled','false');});
 reset.hidden=true;
}
function renderMix(){
 cancelMix();
 choices.forEach(b=>b.setAttribute('aria-pressed',String(selected.includes(b.dataset.emotion))));
 reset.hidden=true;
 choices.forEach(b=>b.setAttribute('aria-disabled',String(selected.length===2)));
 if(selected.length===0){showEmpty();return;}
 if(selected.length===1){showSingle(selected[0]);return;}
 const [first,second]=selected,key=[first,second].sort().join('|');
 // Keep the first DOM node alive, so it actually moves rather than jumping to the side.
 let left=visual.querySelector('.mix-part');
 if(!left||left.dataset.key!==first){showSingle(first);left=visual.querySelector('.mix-part');}
 left.classList.remove('enter','second');
 const e=emotions[second],right=makePart(second,e.image,e.name);right.classList.add('second');
 // Commit the centered state before the pair transition begins.
 void visual.offsetWidth;
 visual.classList.add('pair');
 visual.append(right);
 name.textContent=emotions[first].name+' + '+emotions[second].name;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 mixTimer=setTimeout(()=>{
   if(reduced){finishMix(key);return;}
   visual.classList.add('mix-finishing');
   mixTimer=setTimeout(()=>finishMix(key),200);
 },1100);
}
function selectEmotion(key){if(!emotions[key]||selected.length===2||selected.includes(key))return;selected.push(key);renderMix();}
choices.forEach(b=>{b.addEventListener('click',()=>selectEmotion(b.dataset.emotion));b.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',b.dataset.emotion);e.dataTransfer.effectAllowed='copy';});});
drop.addEventListener('dragover',e=>{e.preventDefault();drop.classList.add('over');});drop.addEventListener('dragleave',()=>drop.classList.remove('over'));drop.addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('over');selectEmotion(e.dataTransfer.getData('text/plain'));});reset.addEventListener('click',()=>{selected=[];renderMix();});

})();