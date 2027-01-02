/* ============ 角落相簿：匿名分享社區的好地方；也能把照片寄成匿名明信片 ============ */
var PH={tab:'all',items:[],full:{},tag:'',draft:null,likedK:'xb_ph_liked',pc:[],pcLoaded:false};
var PHTAGS=[['🏡','我喜歡的角落'],['🌸','花開了'],['🍜','好吃好逛'],['🌤️','好風景'],['🐱','可愛的小動物']];
function phCloud(){return typeof wbOn==='function'&&wbOn()}
function phLiked(){try{return JSON.parse(localStorage.getItem(PH.likedK)||'[]')}catch(e){return[]}}
function phLoadLocal(){try{return JSON.parse(localStorage.getItem('xb_photos')||'[]')}catch(e){return[]}}
function phSaveLocal(a){try{localStorage.setItem('xb_photos',JSON.stringify(a.slice(0,12)))}catch(e){}}
function openPhotos(tab){
 PH.tab=tab||'all';
 var tb='<div class="tabs"><button type="button" class="'+(PH.tab==='all'?'on':'')+'" onclick="openPhotos(\'all\')">大家的照片</button><button type="button" class="'+(PH.tab==='pc'?'on':'')+'" onclick="openPhotos(\'pc\')">風景明信片'+(PH.pc.length?' '+PH.pc.length:'')+'</button></div>';
 modal('<div class="mh"><span class="ic">📷</span><div><h3>角落相簿</h3><small>匿名分享社區裡的好地方</small></div></div>'+tb+'<div id="phBody"><p class="mp">讀取中…</p></div>');
 if(PH.tab==='pc'){phPcLoad();return}
 if(phCloud()){apiCall('photo_list',{}).then(function(j){PH.items=j.items||[];phListRender()}).catch(function(e){if(!webAuthFail(e))phBody('<p class="mp">現在讀不到，請晚一點再試。</p>')})}
 else{PH.items=phLoadLocal();phListRender()}
}
function phBody(h){var b=document.getElementById('phBody');if(b)b.innerHTML=h}
function phListRender(){
 var L=PH.items,h='<button type="button" class="btn" style="width:100%;margin:4px 0 10px" onclick="phNew()">📷 分享一張照片</button>';
 if(!L.length)h+='<p class="mp">還沒有照片。你是第一個，拍下巷子裡你喜歡的角落吧。</p>';
 else h+='<div class="phg">'+L.map(function(p,i){return'<button type="button" class="pht" onclick="phOpen('+i+')"><img src="'+p.th+'" alt=""><span>'+esc(p.tag||'')+' '+esc(p.cap||'')+'</span></button>'}).join('')+'</div>';
 phBody(h+'<div class="mf"><button type="button" class="btn ol" onclick="openMenu()">← 回選單</button></div>');
}
function phOpen(i){
 var p=PH.items[i];if(!p)return;PH.cur=i;
 var liked=phLiked().indexOf(p.id)>=0,adm=typeof FB!=='undefined'&&FB.isAdmin;
 function draw(img){
  modal('<div class="mh"><span class="ic">'+esc((PHTAGS.filter(function(t){return t[1]===p.tag})[0]||['📷'])[0])+'</span><div><h3>'+esc(p.tag||'照片')+'</h3><small>匿名鄰居分享'+(p.place?'・'+esc(p.place):'')+'</small></div></div>'+
   '<img class="phbig" src="'+(img||p.th)+'" alt="">'+(p.cap?'<p class="mp" style="font-weight:600">'+esc(p.cap)+'</p>':'')+
   '<div class="mf big"><button type="button" class="btn ol" onclick="phLike('+i+')">'+(liked?'❤️ ':'🤍 ')+((p.likes|0)+0)+'</button><button type="button" class="btn" onclick="pcStart('+i+')">💌 寄明信片</button></div>'+
   '<div class="mf"><button type="button" class="btn ol" onclick="openPhotos(\'all\')">← 回相簿</button>'+(p.mine?'':'<button type="button" class="btn ol" onclick="phReport('+i+')">🚩 回報</button>')+((p.mine||adm)?'<button type="button" class="btn ol" onclick="phDel('+i+')">🗑️ 刪除</button>':'')+'</div>');
 }
 draw(PH.full[p.id]||p.th);
 if(phCloud()&&!PH.full[p.id])apiCall('photo_img',{id:p.id}).then(function(j){if(j.img){PH.full[p.id]=j.img;if(modalOpen&&PH.cur===i&&document.querySelector('.phbig'))document.querySelector('.phbig').src=j.img}}).catch(function(){});
 else if(!phCloud()&&p.img){PH.full[p.id]=p.img;draw(p.img)}
}
function phLike(i){
 var p=PH.items[i],L=phLiked();if(!p||L.indexOf(p.id)>=0){toast('你已經喜歡過了');return}
 L.push(p.id);try{localStorage.setItem(PH.likedK,JSON.stringify(L))}catch(e){}
 p.likes=(p.likes|0)+1;if(phCloud())apiCall('photo_like',{id:p.id}).catch(function(){});else phSaveLocal(PH.items);
 phOpen(i);
}
function phDel(i){
 var p=PH.items[i];if(!p||!confirm('確定要刪除這張照片嗎？'))return;
 if(phCloud())apiCall('photo_del',{id:p.id}).then(function(){toast('已刪除');openPhotos('all')}).catch(function(){toast('刪除失敗，請再試一次')});
 else{PH.items.splice(i,1);phSaveLocal(PH.items);toast('已刪除');openPhotos('all')}
}
/* ---- 分享一張照片 ---- */
function phResize(file,max,q){
 return new Promise(function(ok,no){
  var fr=new FileReader();fr.onerror=no;fr.onload=function(){var im=new Image();im.onerror=no;im.onload=function(){
   var k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
   c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',q))};im.src=fr.result};fr.readAsDataURL(file);
 });
}
function phNew(){
 PH.draft={tag:PHTAGS[0][1],cap:'',place:'',cv:null,ok:false,edit:false,undo:[],st:''};phNewRender();
}
function phNewRender(){
 var d=PH.draft;
 modal('<div class="mh"><span class="ic">📷</span><div><h3>分享一張照片</h3><small>不會顯示你的名字</small></div></div>'+
  '<div class="phwarn">📌 請不要拍到：<b>人的臉、小孩、車牌、門牌號碼</b>。拍花、拍景、拍角落就好。</div>'+
  (d.cv?'<div id="phEd" class="phed"></div><div class="phtools"><button type="button" class="btn ol'+(d.edit?' on':'')+'" onclick="phEditToggle()">🫥 '+(d.edit?'完成塗抹':'塗抹模糊')+'</button><button type="button" class="btn ol" onclick="phUndo()">↩ 還原</button><label class="btn ol" style="margin:0">換一張<input type="file" accept="image/*" onchange="phPicked(this)" hidden></label></div>'+
    '<p class="mp phst">'+esc(d.st)+(d.edit?'　用手指在照片上拉一個框，框住的地方會變模糊。':'')+'</p>':
   '<label class="phpick"><span>📷<br>點這裡拍照或選照片</span><input type="file" accept="image/*" onchange="phPicked(this)" hidden></label>')+
  '<label>這是什麼？</label><div class="chips">'+PHTAGS.map(function(t){return'<button type="button" class="'+(d.tag===t[1]?'on':'')+'" onclick="PH.draft.tag=\''+t[1]+'\';phNewRender()">'+t[0]+' '+t[1]+'</button>'}).join('')+'</div>'+
  '<label>一句話（可以不寫）</label><input class="bigin" maxlength="30" value="'+esc(d.cap)+'" placeholder="例：轉角的桂花開了，很香" oninput="PH.draft.cap=this.value">'+
  '<label>大概在哪裡（可以不寫）</label><input class="bigin" maxlength="16" value="'+esc(d.place)+'" placeholder="例：市場旁的小公園" oninput="PH.draft.place=this.value">'+
  '<label class="ckl"><input type="checkbox" '+(d.ok?'checked':'')+' onchange="PH.draft.ok=this.checked"> 我確認照片裡沒有清楚的人臉、車牌或門牌</label>'+
  '<div class="mf big"><button type="button" class="btn ol" onclick="openPhotos(\'all\')">取消</button><button type="button" class="btn" onclick="phPost()">分享</button></div>');
 if(d.cv){var ed=document.getElementById('phEd');if(ed){ed.appendChild(d.cv);phBind(d)}}
}
/* 自動找人臉 → 模糊；失敗就請使用者自己塗抹 */
var PHMP=null;
function phWithTimeout(pr,ms){return Promise.race([pr,new Promise(function(_,no){setTimeout(function(){no(new Error('timeout'))},ms)})])}
function phFaces(cv){
 if('FaceDetector' in window){
  try{return new FaceDetector({fastMode:true,maxDetectedFaces:12}).detect(cv).then(function(r){return r.map(function(f){var b=f.boundingBox;return[b.x,b.y,b.width,b.height]})})}catch(e){}
 }
 if(!PHMP){
  var B=(window.PH_MP_BASE||'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14');
  PHMP=import(B+'/vision_bundle.mjs').then(function(m){return m.FilesetResolver.forVisionTasks(B+'/wasm').then(function(fs){
   return m.FaceDetector.createFromOptions(fs,{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite'},runningMode:'IMAGE',minDetectionConfidence:.35})})});
 }
 return PHMP.then(function(det){return det.detect(cv).detections.map(function(x){var b=x.boundingBox;return[b.originX,b.originY,b.width,b.height]})});
}
function phMosaic(cv,x,y,w,h){
 var c=cv.getContext('2d');x=Math.max(0,Math.round(x));y=Math.max(0,Math.round(y));w=Math.min(cv.width-x,Math.round(w));h=Math.min(cv.height-y,Math.round(h));if(w<4||h<4)return;
 var n=Math.max(6,Math.round(Math.min(w,h)/9)),t=document.createElement('canvas');t.width=Math.max(2,Math.round(w/n));t.height=Math.max(2,Math.round(h/n));
 var tc=t.getContext('2d');tc.drawImage(cv,x,y,w,h,0,0,t.width,t.height);
 c.imageSmoothingEnabled=false;c.drawImage(t,0,0,t.width,t.height,x,y,w,h);c.imageSmoothingEnabled=true;
}
function phPicked(inp){
 var f=inp.files&&inp.files[0];if(!f)return;toast('處理照片中…');
 var fr=new FileReader();fr.onerror=function(){toast('這張照片打不開，換一張試試')};
 fr.onload=function(){var im=new Image();im.onerror=fr.onerror;im.onload=function(){
  var k=Math.min(1,960/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);
  cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
  var d=PH.draft;d.cv=cv;d.undo=[];d.edit=false;d.st='正在檢查有沒有人臉…';phNewRender();
  phWithTimeout(phFaces(cv),12000).then(function(bs){
   if(PH.draft!==d)return;
   if(bs.length){d.undo.push(cv.getContext('2d').getImageData(0,0,cv.width,cv.height));bs.forEach(function(b){var px=b[2]*.25,py=b[3]*.25;phMosaic(cv,b[0]-px,b[1]-py,b[2]+px*2,b[3]+py*2)});d.st='找到 '+bs.length+' 張臉，已自動模糊。車牌和門牌要請你自己確認。'}
   else d.st='沒有找到人臉。車牌和門牌要請你自己確認，需要的話可以塗抹模糊。';
   var s=document.querySelector('.phst');if(s&&PH.draft===d)s.textContent=d.st;
  }).catch(function(){if(PH.draft!==d)return;d.st='自動檢查沒有成功，請自己確認照片；需要的話可以塗抹模糊。';var s=document.querySelector('.phst');if(s)s.textContent=d.st});
 };im.src=fr.result};fr.readAsDataURL(f);
}
function phEditToggle(){PH.draft.edit=!PH.draft.edit;var cv=PH.draft.cv;if(cv)cv.style.touchAction=PH.draft.edit?'none':'';phNewRender()}
function phUndo(){var d=PH.draft;if(!d.undo.length){toast('沒有可以還原的');return}cvPut(d.cv,d.undo.pop())}
function cvPut(cv,img){cv.getContext('2d').putImageData(img,0,0)}
function phBind(d){
 var cv=d.cv;cv.style.touchAction=d.edit?'none':'';cv.classList.toggle('edit',!!d.edit);
 if(cv._bound)return;cv._bound=true;var sx=0,sy=0,box=null,ed=null;
 function pos(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height,e.clientX-r.left,e.clientY-r.top]}
 cv.addEventListener('pointerdown',function(e){if(!PH.draft||!PH.draft.edit)return;var q=pos(e);sx=q[0];sy=q[1];ed=[q[2],q[3]];cv.setPointerCapture(e.pointerId);box=document.createElement('div');box.className='phbox';cv.parentNode.appendChild(box);e.preventDefault()});
 cv.addEventListener('pointermove',function(e){if(!box)return;var q=pos(e);box.style.left=Math.min(ed[0],q[2])+'px';box.style.top=Math.min(ed[1],q[3])+'px';box.style.width=Math.abs(q[2]-ed[0])+'px';box.style.height=Math.abs(q[3]-ed[1])+'px'});
 function up(e){if(!box)return;var q=pos(e);box.remove();box=null;var x=Math.min(sx,q[0]),y=Math.min(sy,q[1]),w=Math.abs(q[0]-sx),h=Math.abs(q[1]-sy);if(w<8||h<8)return;
  var u=PH.draft.undo;u.push(cv.getContext('2d').getImageData(0,0,cv.width,cv.height));if(u.length>6)u.shift();phMosaic(cv,x,y,w,h)}
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',function(){if(box){box.remove();box=null}});
}
function phPost(){
 var d=PH.draft;if(!d.cv){toast('先選一張照片');return}
 if(!d.ok){toast('請先勾選確認沒有拍到人臉或車牌');return}
 var t=d.cap+' '+d.place,sc=typeof scopeCheck==='function'&&scopeCheck(t);if(sc){toast('這裡不談'+(sc.n||'醫療、金錢、法律')+'，請換個寫法');return}
 var th=document.createElement('canvas'),k=260/Math.max(d.cv.width,d.cv.height);th.width=Math.round(d.cv.width*k);th.height=Math.round(d.cv.height*k);th.getContext('2d').drawImage(d.cv,0,0,th.width,th.height);
 var rec={tag:d.tag,cap:d.cap.trim(),place:d.place.trim(),th:th.toDataURL('image/jpeg',.7),img:d.cv.toDataURL('image/jpeg',.72)};
 if(phCloud())apiCall('photo_post',rec).then(function(){toast('📷 分享出去了，謝謝你');openPhotos('all')}).catch(function(e){if(!webAuthFail(e))toast('沒成功，請再試一次')});
 else{rec.id='l'+Date.now();rec.likes=0;rec.mine=true;rec.ts=Date.now();var a=phLoadLocal();a.unshift(rec);phSaveLocal(a);toast('📷 分享出去了（練習模式）');openPhotos('all')}
}
/* ---- 寄成匿名明信片 ---- */
function pcStart(i){
 var p=PH.items[i];if(!p)return;
 if(!phCloud()){toast('連上網路、建立了家，才能寄風景明信片');return}
 PH.pcd={i:i,to:'any',text:'看到這裡，想到你。'};pcRender();
}
function pcRender(){
 var d=PH.pcd,p=PH.items[d.i],R=DBX.residents||{},me=myId();
 var ppl=Object.keys(R).filter(function(id){return id!==me}).map(function(id){return R[id]});
 modal('<div class="mh"><span class="ic">💌</span><div><h3>寄風景明信片</h3><small>對方只會看到「來自一位鄰居」</small></div></div>'+
  '<div class="phcard mini"><img src="'+(PH.full[p.id]||p.th)+'" alt=""><div class="pct">'+esc(d.text||'　')+'</div></div>'+
  '<label>寄給誰？</label><div class="chips big"><button type="button" class="'+(d.to==='any'?'on':'')+'" onclick="PH.pcd.to=\'any\';pcRender()">🎲 隨機一位鄰居</button>'+ppl.map(function(r){return'<button type="button" class="'+(d.to===r.id?'on':'')+'" onclick="PH.pcd.to=\''+r.id+'\';pcRender()">'+esc(r.name)+'</button>'}).join('')+'</div>'+
  '<label>寫一句話</label><input class="bigin" maxlength="30" value="'+esc(d.text)+'" oninput="PH.pcd.text=this.value;var t=document.querySelector(\'.pct\');if(t)t.textContent=this.value||\'　\'">'+
  '<div class="mf big"><button type="button" class="btn ol" onclick="phOpen('+d.i+')">取消</button><button type="button" class="btn" onclick="pcSend()">💌 寄出</button></div>');
}
function pcSend(){
 var d=PH.pcd,p=PH.items[d.i],t=(d.text||'').trim();if(!t){toast('寫一句話再寄');return}
 var sc=typeof scopeCheck==='function'&&scopeCheck(t);if(sc){toast('這裡不談醫療、金錢、法律');return}
 function go(img){apiCall('pc_send',{to:d.to,img:img,text:t,place:p.place||''}).then(function(){toast('💌 風景明信片寄出了');phOpen(d.i)}).catch(function(e){if(!webAuthFail(e))toast('沒寄成功，請再試一次')})}
 var img=PH.full[p.id];if(img){go(img);return}
 apiCall('photo_img',{id:p.id}).then(function(j){PH.full[p.id]=j.img||p.th;go(PH.full[p.id])}).catch(function(){go(p.th)});
}
/* ---- 收到的明信片 ---- */
function phPcLoad(){
 if(!phCloud()){phBody('<p class="mp">連上網路、建立了家，就能收到鄰居寄來的風景明信片。</p><div class="mf"><button type="button" class="btn ol" onclick="openMenu()">← 回選單</button></div>');return}
 apiCall('pc_list',{}).then(function(j){PH.pc=j.items||[];PH.pcLoaded=true;pcRecvRender();pcSeen()}).catch(function(e){if(!webAuthFail(e))phBody('<p class="mp">現在讀不到。</p>')})
}
function pcRecvRender(){
 var h=PH.pc.length?PH.pc.map(function(c,i){return'<div class="phcard" style="--r:'+((i%2?1:-1)*1.2)+'deg"><img src="'+c.img+'" alt=""><div class="pcb"><div class="pct">'+esc(c.text)+'</div><div class="pcs"><span class="stamp">📮</span><small>'+(c.re?'一位鄰居的回信':'來自一位鄰居')+''+(c.place?'・'+esc(c.place):'')+'</small></div></div><button type="button" class="pcx" onclick="pcDel('+i+')" aria-label="刪除">✕</button><button type="button" class="btn ol pcre" onclick="pcReply('+i+')">💌 回一句話</button></div>'}).join(''):'<p class="mp">還沒收到明信片。分享照片、也去看看別人的照片，有人也會寄給你。</p>';
 phBody(h+'<div class="mf"><button type="button" class="btn ol" onclick="openMenu()">← 回選單</button></div>');
}
function pcDel(i){var c=PH.pc[i];if(!c||!confirm('不要這張明信片了嗎？'))return;apiCall('pc_del',{id:c.id}).then(function(){PH.pc.splice(i,1);pcRecvRender()}).catch(function(){toast('刪除失敗')})}
function pcSeen(){try{localStorage.setItem('xb_pc_seen_'+myId(),String(PH.pc.length))}catch(e){}}
function pcPull(){
 if(!phCloud())return;
 apiCall('pc_list',{}).then(function(j){var n=(j.items||[]).length,k='xb_pc_seen_'+myId(),s=null;PH.pc=j.items||[];
  try{s=localStorage.getItem(k)}catch(e){}
  if(s!==null&&n>(parseInt(s,10)||0)){toast('💌 你收到一張風景明信片！到「角落相簿」看看');try{localStorage.setItem(k,String(n))}catch(e){}}
  else if(s===null){try{localStorage.setItem(k,String(n))}catch(e){}}
 }).catch(function(){});
}
(function(){var t=setInterval(function(){if(phCloud()){clearInterval(t);pcPull();setInterval(function(){if(!document.hidden)pcPull()},180000)}},3000)})();

function pcReply(i){
 var c=PH.pc[i];if(!c)return;PH.rp={i:i,text:'謝謝你，收到很開心。'};
 modal('<div class="mh"><span class="ic">💌</span><div><h3>回一句話</h3><small>對方也不會知道你是誰</small></div></div>'+
  '<div class="phcard mini"><img src="'+c.img+'" alt=""><div class="pct">'+esc(c.text)+'</div></div>'+
  '<label>想說什麼？</label><div class="chips">'+['謝謝你，收到很開心。','我也喜歡那個地方。','下次一起去走走吧。','你也要保重身體喔。'].map(function(t){return'<button type="button" onclick="PH.rp.text=this.textContent;document.getElementById(\'rpIn\').value=PH.rp.text">'+t+'</button>'}).join('')+'</div>'+
  '<input id="rpIn" class="bigin" maxlength="30" value="'+esc(PH.rp.text)+'" oninput="PH.rp.text=this.value">'+
  '<div class="mf big"><button type="button" class="btn ol" onclick="openPhotos(\'pc\')">取消</button><button type="button" class="btn" onclick="pcReplySend()">💌 寄出</button></div>');
}
function pcReplySend(){
 var r=PH.rp,c=PH.pc[r.i],t=(r.text||'').trim();if(!t){toast('寫一句話再寄');return}
 var sc=typeof scopeCheck==='function'&&scopeCheck(t);if(sc){toast('這裡不談醫療、金錢、法律');return}
 apiCall('pc_reply',{id:c.id,text:t}).then(function(){toast('💌 回信寄出了');openPhotos('pc')}).catch(function(e){if(!webAuthFail(e))toast('沒寄成功，請再試一次')});
}

function phReport(i){
 var p=PH.items[i];if(!p)return;var k='xb_ph_rep',L=[];try{L=JSON.parse(localStorage.getItem(k)||'[]')}catch(e){}
 if(L.indexOf(p.id)>=0){toast('你已經回報過了');return}
 if(!confirm('這張照片有拍到人臉、車牌，或內容不適合嗎？回報後會先暫時隱藏，由牽線人確認。'))return;
 L.push(p.id);try{localStorage.setItem(k,JSON.stringify(L))}catch(e){}
 if(phCloud())apiCall('photo_report',{id:p.id}).then(function(){toast('已回報，謝謝你');openPhotos('all')}).catch(function(){toast('回報失敗，請再試一次')});
 else{PH.items.splice(i,1);phSaveLocal(PH.items);toast('已回報，謝謝你');openPhotos('all')}
}
