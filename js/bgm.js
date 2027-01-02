/* 背景音樂：預設關閉，按一下 🎵 才播；白天／晚上不同曲；錄音時自動暫停 */
(function(){
 var KEY='xb_bgm',VOL=.22,on=false,cur=null,au=null,fade=null;
 try{on=localStorage.getItem(KEY)==='on'}catch(e){}
 function hr(){try{return typeof SKY!=='undefined'&&SKY.h!=null?SKY.h:twHour()}catch(e){return 12}}
 function want(){var h=hr();return(h<6||h>=18.7)?'night':'day'}
 function busy(){return !!document.querySelector('.micb.rec,.vmdot')}
 function ramp(to,ms,done){clearInterval(fade);if(!au)return;var from=au.volume,t0=Date.now();fade=setInterval(function(){var k=Math.min(1,(Date.now()-t0)/ms);au.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k>=1){clearInterval(fade);done&&done()}},50)}
 function load(name){
  if(au){au.pause()}
  au=new Audio('audio/'+name+'.mp3');au.loop=true;au.volume=0;au.preload='auto';cur=name;
 }
 function play(){
  var n=want();if(!au||cur!==n)load(n);
  var p=au.play();if(p&&p.catch)p.catch(function(){armTap()});
  ramp(VOL,1500);
 }
 function pause(ms){if(!au)return;ramp(0,ms||600,function(){au&&au.pause()})}
 function armTap(){var f=function(){document.removeEventListener('pointerdown',f,true);if(on&&!document.hidden&&!busy())play()};document.addEventListener('pointerdown',f,true)}
 function paint(){var b=document.getElementById('bgmBtn');if(b){b.textContent=on?'🎵':'🔇';b.setAttribute('aria-label',on?'關閉背景音樂':'打開背景音樂');b.classList.toggle('off',!on)}}
 window.bgmToggle=function(){
  on=!on;try{localStorage.setItem(KEY,on?'on':'off')}catch(e){}
  paint();if(on){play();toast('🎵 背景音樂開了（再按一下可以關掉）')}else{pause();toast('背景音樂關掉了')}
  var m=document.getElementById('bgmMenu');if(m)m.querySelector('small').textContent=on?'目前：開':'目前：關';
 };
 function mk(){
  if(document.getElementById('bgmBtn'))return;
  var b=document.createElement('button');b.id='bgmBtn';b.type='button';b.onclick=window.bgmToggle;document.body.appendChild(b);paint();
 }
 /* 更多選單也放一顆 */
 var _mm=window.menuMore;
 if(_mm)window.menuMore=menuMore=function(){_mm();var c=document.querySelector('#mbox .mcat');if(!c)return;var d=document.createElement('button');d.type='button';d.id='bgmMenu';d.innerHTML='<b>🎵</b>背景音樂<small>'+(on?'目前：開':'目前：關')+'</small>';d.onclick=window.bgmToggle;c.insertBefore(d,c.firstChild)};
 /* 每分鐘檢查：換時段換曲、錄音暫停、分頁切走暫停 */
 var paused=false;
 setInterval(function(){
  if(!on)return;
  var stop=document.hidden||busy();
  if(stop&&!paused){paused=true;pause(300)}
  else if(!stop&&paused){paused=false;play()}
  else if(!stop&&au&&cur!==want()){ramp(0,1500,function(){play()})}
 },1500);
 document.addEventListener('visibilitychange',function(){if(document.hidden&&au)au.pause()});
 function init(){mk();if(on)armTap()}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
