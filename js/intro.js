
(function(){
 var el=document.getElementById('intro');
 if(!el)return;
 var logo=el.querySelector('xiangban-logo'),tag=document.getElementById('introTag'),hint=document.getElementById('introHint');
 var guard=[document.getElementById('game')];
 var closed=false,ended=false,safe=0,first=true;
 function setGuard(on){guard.forEach(function(n){if(n)n.inert=on})}
 function arm(ms){clearTimeout(safe);safe=setTimeout(close,ms)}
 function close(){
  if(closed)return;closed=true;clearTimeout(safe);
  el.classList.add('out');el.classList.remove('ready');setGuard(false);
  setTimeout(function(){if(closed)el.style.display='none'},700);
  if(first){first=false;setTimeout(function(){if(window.xbOnIntro)window.xbOnIntro()},450)}
 }
 function reset(){ended=false;tag.classList.remove('on');hint.classList.remove('on');el.classList.remove('ready')}
 function open(){
  if(!closed)return;
  closed=false;reset();el.style.display='';el.classList.remove('out');
  setGuard(true);logo.play();arm(14000);setTimeout(checkAudio,1100);
 }
 var sndBtn=document.getElementById('introSound');
 function checkAudio(){
  if(closed)return;
  var a=logo._audio,blocked=!a||a.paused;
  sndBtn.textContent=blocked?'🔇 點這裡開聲音':'🔊 有聲重播';
  sndBtn.classList.toggle('pulse',blocked);
 }
 logo.addEventListener('ended',function(){
  if(closed)return;ended=true;tag.classList.add('on');hint.classList.add('on');el.classList.add('ready');arm(20000);
 });
 el.addEventListener('click',function(e){if(ended&&!(e.target.closest&&e.target.closest('.ctl')))close()});
 document.getElementById('introSkip').addEventListener('click',close);
 sndBtn.addEventListener('click',function(){reset();logo.setAttribute('sound','');logo.play();arm(14000);setTimeout(checkAudio,1100)});
 document.addEventListener('keydown',function(e){
  if(closed)return;
  if(e.key==='Escape'||(ended&&(e.key==='Enter'||e.key===' ')))close();
 });
 window.xbIntro={open:open};
 setGuard(true);
 if(!customElements.get('xiangban-logo')){close();return}
 function whenVisible(fn){
  if(document.visibilityState==='visible'){fn();return}
  document.addEventListener('visibilitychange',function f(){if(document.visibilityState==='visible'){document.removeEventListener('visibilitychange',f);fn()}});
 }
 var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(reduce){
  whenVisible(function(){
   if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){if(es.some(function(x){return x.isIntersecting})){io.disconnect();logo.play();arm(14000);setTimeout(checkAudio,1100)}},{threshold:.4});
    io.observe(logo);
   }else{logo.play();arm(14000);setTimeout(checkAudio,1100)}
  });
 }else{
  whenVisible(function(){arm(14000);setTimeout(checkAudio,1100)});
 }
})();

