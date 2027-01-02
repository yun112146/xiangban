/* 語音留言：在別人家的留言板錄一段話（最長 30 秒），對方按一下就能聽 */
(function(){
 var MAXS=30,rec=null,stream=null,chunks=[],t0=0,tick=null,VM={blob:null,url:null,mime:'',dur:0,to:null};
 function can(){return !!(window.MediaRecorder&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)}
 function pickMime(){var l=['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus'];for(var i=0;i<l.length;i++)if(MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(l[i]))return l[i];return''}
 function cloudOn(id){var r=findRes(id);return typeof WEB!=='undefined'&&WEB&&typeof dbOn==='function'&&dbOn()&&r&&!r.demo&&typeof FBOPS!=='undefined'}
 function box(){return document.getElementById('vmRec')}
 function ui(state){
  var b=box();if(!b)return;
  if(state==='idle')b.innerHTML='<button type="button" class="micb vmr" onclick="vmStart()">🎙 錄一段語音留言（最長 '+MAXS+' 秒）</button>';
  else if(state==='rec')b.innerHTML='<div class="vmbar"><span class="vmdot"></span><b id="vmT">0</b> 秒　<button type="button" class="btn sm" onclick="vmStop()">⏹ 錄好了</button></div>';
  else if(state==='done')b.innerHTML='<div class="vmbar"><audio controls src="'+VM.url+'" preload="auto"></audio><div class="mf" style="justify-content:flex-start"><button type="button" class="btn ol sm" onclick="vmReset()">🔄 重錄</button><button type="button" class="btn sm" onclick="vmSend()">📤 送出語音（'+VM.dur+' 秒）</button></div></div>';
 }
 window.vmReset=function(){if(VM.url)URL.revokeObjectURL(VM.url);VM.blob=null;VM.url=null;ui('idle')};
 window.vmStart=function(){
  if(!can()){toast('這個瀏覽器不能錄音，請改用文字留言');return}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){
   stream=s;chunks=[];VM.mime=pickMime();
   try{rec=new MediaRecorder(s,VM.mime?{mimeType:VM.mime,audioBitsPerSecond:24000}:{audioBitsPerSecond:24000})}catch(e){rec=new MediaRecorder(s)}
   VM.mime=rec.mimeType||VM.mime||'audio/mp4';
   rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
   rec.onstop=function(){clearInterval(tick);stream&&stream.getTracks().forEach(function(t){t.stop()});
    VM.dur=Math.max(1,Math.round((Date.now()-t0)/1000));VM.blob=new Blob(chunks,{type:VM.mime});
    if(VM.blob.size<800){toast('沒有錄到聲音，再試一次');ui('idle');return}
    if(VM.blob.size>140000){toast('這段太長了，請錄短一點');ui('idle');return}
    VM.url=URL.createObjectURL(VM.blob);ui('done')};
   t0=Date.now();rec.start();ui('rec');
   tick=setInterval(function(){var s=Math.round((Date.now()-t0)/1000),e=document.getElementById('vmT');if(e)e.textContent=s;if(s>=MAXS)vmStop()},300);
  }).catch(function(e){toast(e&&e.name==='NotAllowedError'?'要允許使用麥克風，才能錄音':'麥克風沒有打開，請再試一次')});
 };
 window.vmStop=function(){try{rec&&rec.state!=='inactive'&&rec.stop()}catch(e){}};
 window.vmSend=function(){
  if(!VM.blob||!VM.to)return;var to=VM.to,fr=new FileReader();toast('送出中…');
  fr.onload=function(){apiCall('say_au',{to:to,b64:String(fr.result),mime:VM.mime,dur:VM.dur}).then(function(){toast('🎙 語音留言送出了');gain(5,{});vmReset();loadMsgs(to)}).catch(function(e){if(webAuthFail(e))return;toast(e.status===429?'慢一點喔，隔幾秒再留言':'語音沒送出去，請再試一次')})};
  fr.readAsDataURL(VM.blob);
 };
 var _ov=openVisit;
 openVisit=function(id){
  _ov(id);var r=findRes(id);vmReset&&0;
  if(!r||isMine(r)||!cloudOn(id)||!can())return;
  var inp=document.getElementById('vmMsg');if(!inp)return;VM.to=id;VM.blob=null;
  var d=document.createElement('div');d.id='vmRec';var anchor=inp.nextElementSibling&&inp.nextElementSibling.classList.contains('micb')?inp.nextElementSibling:inp;anchor.insertAdjacentElement('afterend',d);ui('idle');
 };
 var _mh=msgsHTML;
 msgsHTML=function(list){
  var au={};list.forEach(function(m){if(m.au)au[m.id]=m});
  var h=_mh(list.map(function(m){return m.au?Object.assign({},m,{text:'🎙 語音留言'}):m}));
  if(!Object.keys(au).length)return h;
  var parts=h.split('</div>');return parts.map(function(p,i){var m=list[i];return m&&m.au&&i<list.length?p+'<br><button type="button" class="btn ol sm vmplay" data-id="'+m.id+'" onclick="vmPlay(this)">▶ 聽語音（'+(m.dur||'?')+' 秒）</button>':p}).join('</div>');
 };
 window.vmPlay=function(btn){
  var old=document.querySelector('audio.vmA');if(old){old.pause();old.remove()}
  btn.textContent='載入中…';
  apiCall('msgau',{id:btn.dataset.id}).then(function(j){
   var a=document.createElement('audio');a.className='vmA';a.src=j.b64;a.onended=function(){btn.textContent='▶ 再聽一次'};document.body.appendChild(a);
   a.play().then(function(){btn.textContent='🔊 播放中…'}).catch(function(){btn.textContent='▶ 按一下播放'});
  }).catch(function(){btn.textContent='▶ 聽不到，再試一次';toast('語音讀不到，請再試一次')});
 };
 /* 雲端端點 */
 function addOps(){
  if(typeof FBOPS==='undefined'){return setTimeout(addOps,300)}
  FBOPS.say_au=function(b){
   if(FB.lastSay&&fbNow()-FB.lastSay<4000)return Promise.reject(fbErr(429,{}));
   var s=String(b.b64||'');if(s.length>190000||s.indexOf('data:audio')!==0)return Promise.reject(fbErr(400,{error:'bad'}));
   return fbMyRid().then(function(rid){FB.lastSay=fbNow();var ref=FB.db.collection('msgs').doc(),bt=FB.db.batch();
    bt.set(ref,{to:b.to,from:rid,text:'🎙 語音留言',au:true,dur:Math.min(60,+b.dur||0),ts:fbNow()});
    bt.set(FB.db.collection('msgau').doc(ref.id),{to:b.to,from:rid,b64:s,mime:String(b.mime||'').slice(0,40),ts:fbNow()});
    return bt.commit()}).then(function(){return{ok:true}});
  };
  FBOPS.msgau=function(b){return FB.db.collection('msgau').doc(b.id).get().then(function(d){if(!d.exists)throw fbErr(404,{});return d.data()})};
 }
 addOps();
})();
