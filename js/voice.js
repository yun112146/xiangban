/* 語音輸入：所有「寫字」的欄位旁邊加一顆 🎤，按一下用說的 */
(function(){
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 var STANDALONE=(window.navigator.standalone===true)||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
 var rec=null,cur=null,btn=null;
 function skip(el){
  var ty=(el.getAttribute('type')||'text').toLowerCase();
  if(el.tagName==='INPUT'&&['text','search',''].indexOf(ty)<0)return true;
  var im=(el.getAttribute('inputmode')||'').toLowerCase();if(im==='numeric'||im==='tel'||im==='decimal')return true;
  if(el.hasAttribute('data-nomic')||el.dataset.mic)return true;
  var ml=+el.getAttribute('maxlength')||0;if(ml&&ml<=8)return true;
  return false;
 }
 function stop(){try{rec&&rec.stop()}catch(e){}}
 function reset(){if(btn){btn.classList.remove('rec');btn.textContent='🎤 用說的'}cur=null;btn=null;rec=null}
 function start(el,b){
  if(!SR){toast('這個瀏覽器不能用這顆鈕。請點鍵盤右下角的 🎤 來聽寫');return}
  if(STANDALONE){toast('從主畫面開啟的版本不能用語音。請改用 Safari 開啟，或點鍵盤上的 🎤');return}
  if(cur===el){stop();return}
  stop();
  cur=el;btn=b;var r=new SR();rec=r;r.lang='zh-TW';r.interimResults=true;r.continuous=false;
  var got=false,errd=false,base=el.value,ml=+el.getAttribute('maxlength')||999;
  if(base&&!/[\s，。！？、]$/.test(base))base+='，';
  b.classList.add('rec');b.textContent='🎙 請說話…（說完點一下）';
  r.onstart=function(){b.dataset.on='1'};r.onresult=function(e){got=true;var s='';for(var i=0;i<e.results.length;i++)s+=e.results[i][0].transcript;el.value=(base+s).slice(0,ml);el.dispatchEvent(new Event('input',{bubbles:true}))};
  r.onerror=function(e){errd=true;setTimeout(reset,0);if(e.error==='service-not-allowed')toast('手機的 Siri／聽寫沒開，語音用不了（service-not-allowed）');else if(e.error==='not-allowed')toast('麥克風或語音辨識被擋住了（not-allowed）');else if(e.error==='no-speech')toast('沒有聽到聲音，再按一次試試');else if(e.error!=='aborted')toast('語音沒成功（'+e.error+'）。可以點鍵盤上的 🎤 聽寫')};
  r.onend=function(){if(!got&&!errd)toast(b.dataset.on?'沒聽到聲音，再按一次試試':'語音沒有啟動。請點鍵盤右下角的 🎤 聽寫');reset()};
  try{r.start()}catch(e){toast('語音沒有啟動（'+(e.name||'error')+'）。請點鍵盤上的 🎤');reset()}
 }
 function attach(){
  var box=document.getElementById('mbox');if(!box)return;
  box.querySelectorAll('input,textarea').forEach(function(el){
   if(el.dataset.mic||skip(el))return;el.dataset.mic='1';
   var b=document.createElement('button');b.type='button';b.className='micb';b.textContent='🎤 用說的';
   b.onclick=function(){start(el,b)};el.insertAdjacentElement('afterend',b);
  });
 }
 var mo=new MutationObserver(function(){clearTimeout(mo.t);mo.t=setTimeout(attach,30)});
 function init(){var box=document.getElementById('mbox');if(!box){setTimeout(init,500);return}mo.observe(box,{childList:true,subtree:false});attach()}
 init();
})();
