/* ============ 秘招分享：大家把自己的小撇步寫下來（像論壇分類） ============ */
var TIPCATS=[['cook','🍳','煮飯料理'],['phone','📱','手機電腦'],['fix','🔧','修繕小撇步'],['craft','🧵','手作縫補'],['life','🏡','生活大小事'],['mood','☁️','心情故事']];
var TIPSEED=[
 {id:'s1',cat:'cook',title:'番茄炒蛋不出水的小秘訣',text:'番茄先用熱水燙一下去皮，切塊後先下鍋炒軟盛起來，蛋炒到八分熟再把番茄倒回去，最後才加鹽。這樣蛋會嫩、湯汁不會太多。',name:'陳阿姨',ts:0,seed:1},
 {id:'s2',cat:'fix',title:'紗窗破洞先別急著換',text:'小洞可以用透明指甲油塗在破洞周圍，乾了就不會越破越大。大一點的洞，剪一塊比洞大的紗網，用膠帶貼在兩面就可以撐好一陣子。',name:'陳伯伯',ts:0,seed:1},
 {id:'s3',cat:'cook',title:'醃蘿蔔脆脆的祕密',text:'蘿蔔切好先用鹽抓一抓，出水後用力擠乾，再拌糖和醋。水分擠得越乾，醃出來越脆，也比較耐放。',name:'林阿嬤',ts:0,seed:1}
];
var TP={cat:'all',list:null,open:null,busy:false,draft:{cat:'cook',title:'',text:''}};
function tpCat(id){for(var i=0;i<TIPCATS.length;i++)if(TIPCATS[i][0]===id)return TIPCATS[i];return['life','🏡','生活大小事']}
function tpCloud(){return typeof wbOn==='function'&&wbOn()}
function tpLocalGet(){try{return JSON.parse(localStorage.getItem('xb_tips')||'[]')}catch(e){return[]}}
function tpLocalSet(a){try{localStorage.setItem('xb_tips',JSON.stringify(a))}catch(e){}}
function tpMe(){return(S.reg&&S.reg.name)||'我'}
function tpLoad(){
 if(tpCloud())return apiCall('tip_list',{}).then(function(j){return j.items||[]});
 var me=myId();return Promise.resolve(tpLocalGet().map(function(t){t.mine=true;t.liked=(t.likes||[]).indexOf(me)>=0;t.nl=(t.likes||[]).length;return t}));
}
function bookGet(){if(!Array.isArray(S.tipBook))S.tipBook=[];return S.tipBook}
function bookHas(id){return bookGet().some(function(x){return x.id===id})}
function bookSet(t,on){
 var b=bookGet().filter(function(x){return x.id!==t.id});
 if(on)b.unshift({id:t.id,cat:t.cat,title:t.title,text:t.text,name:t.name||'里長伯精選',ts:t.ts||0,seed:!!t.seed});
 S.tipBook=b.slice(0,60);if(typeof saveProgress==='function')saveProgress();
}
function tpAll(){
 var mine=(TP.list||[]).slice().sort(function(a,b){return b.ts-a.ts});
 return mine.concat(TIPSEED.map(function(s){var o=Object.assign({},s);o.nl=o.nl||0;o.cm=o.cm||[];o.liked=bookHas(o.id);return o}));
}
function tpAgo(ts){return ts?wbAgoSafe(ts):'里長伯精選'}
function wbAgoSafe(ts){var m=Math.max(0,Math.round((Date.now()-ts)/60000));if(m<2)return'剛剛';if(m<60)return m+' 分鐘前';var h=Math.round(m/60);if(h<24)return h+' 小時前';return Math.round(h/24)+' 天前'}
function openTips(){
 TP.open=null;
 modal('<div class="mh"><span class="ic">🤫</span><div><h3>秘招分享</h3><small>讀取中…</small></div></div>');
 tpLoad().then(function(l){TP.list=l;tipsRender()}).catch(function(){TP.list=TP.list||[];tipsRender();toast('暫時讀不到最新的秘招')});
}
function tipsRender(){
 if(TP.open){tipDetail();return}
 var h='<div class="mh"><span class="ic">🤫</span><div><h3>秘招分享</h3><small>把你的小撇步寫下來，讓鄰居也學到</small></div></div>';
 h+='<div class="tabs"><button type="button" class="'+(TP.cat==='all'?'on':'')+'" onclick="TP.cat=\'all\';tipsRender()">全部</button><button type="button" class="'+(TP.cat==='book'?'on':'')+'" onclick="TP.cat=\'book\';tipsRender()">📒 我的秘招本'+(bookGet().length?'（'+bookGet().length+'）':'')+'</button>'+TIPCATS.map(function(c){return'<button type="button" class="'+(TP.cat===c[0]?'on':'')+'" onclick="TP.cat=\''+c[0]+'\';tipsRender()">'+c[2]+'</button>'}).join('')+'</div>';
 var L;
 if(TP.cat==='book'){var all=tpAll(),seen={};L=bookGet().map(function(b){seen[b.id]=1;return tipFind(b.id)}).filter(Boolean)}
 else L=tpAll().filter(function(t){return TP.cat==='all'||t.cat===TP.cat});
 h+=L.length?L.map(function(t){var c=tpCat(t.cat);
  return'<button type="button" class="tipc" onclick="tipOpen(\''+t.id+'\')"><span class="tag">'+c[1]+' '+c[2]+'</span><b>'+esc(t.title)+'</b><span class="tp">'+esc(t.text.slice(0,42))+(t.text.length>42?'…':'')+'</span><small>'+esc(t.name||'鄰居')+'・'+tpAgo(t.ts)+'　👍 '+(t.nl||0)+'　💬 '+((t.cm||[]).length)+'</small></button>'}).join(''):(TP.cat==='book'?'<div class="card"><p>秘招本還是空的。看到好用的秘招，按「👍 學到了」，就會收進來，想用的時候再翻出來看。</p></div>':'<div class="card"><p>這個分類還沒有秘招。你可以當第一個寫的人。</p></div>');
 h+='<div class="mf big"><button type="button" class="btn" onclick="tipWrite()">✍️ 寫一則秘招</button></div>';
 modal(h);
}
function tipFind(id){var l=tpAll();for(var i=0;i<l.length;i++)if(l[i].id===id)return l[i];var b=bookGet().filter(function(x){return x.id===id})[0];return b?Object.assign({gone:true,nl:0,cm:[],liked:true},b):null}
function tipOpen(id){TP.open=id;tipsRender()}
function tipDetail(){
 var t=tipFind(TP.open);if(!t){TP.open=null;tipsRender();return}
 var c=tpCat(t.cat),h='<button type="button" class="back" onclick="TP.open=null;tipsRender()">‹ 回列表</button>';
 h+='<span class="tag">'+c[1]+' '+c[2]+'</span><h3 class="tph">'+esc(t.title)+'</h3><p class="mp">'+esc(t.name||'鄰居')+'・'+tpAgo(t.ts)+'</p><div class="tpt">'+esc(t.text).replace(/\n/g,'<br>')+'</div>';
 if(t.gone){h+='<p class="mp">這則已經被作者收回了，但還留在你的秘招本裡。</p><div class="mf" style="justify-content:flex-start"><button type="button" class="btn ol" onclick="tipLike(\''+t.id+'\')">移出秘招本</button></div>';modal(h);return}
 h+='<div class="mf" style="justify-content:flex-start"><button type="button" class="btn '+(t.liked?'':'ol')+'" onclick="tipLike(\''+t.id+'\')">'+(t.liked?'✅ 已收進秘招本':'👍 學到了')+'　'+(t.nl||0)+'</button>'+(t.mine&&!t.seed?'<button type="button" class="btn ol" onclick="tipDel(\''+t.id+'\')">刪除這則</button>':'')+'</div>';
 h+='<label>留言</label>'+((t.cm||[]).length?(t.cm).map(function(m){return'<div class="vmi"><b>'+esc(m.name||'鄰居')+'</b>：'+esc(m.text)+'</div>'}).join(''):'<p class="mp">還沒有人留言。</p>');
 if(!t.seed)h+='<input id="tpCm" maxlength="60" placeholder="寫一句：我試過，真的有用！" onkeydown="if(event.key===\'Enter\')tipComment(\''+t.id+'\')"><div class="mf"><button type="button" class="btn sm" onclick="tipComment(\''+t.id+'\')">送出留言</button></div>';
 else h+='<p class="mp">這是示範的秘招。寫下你自己的，就能收到鄰居的「學到了」和留言。</p>';
 modal(h);
}
function tipReload(keepOpen){return tpLoad().then(function(l){TP.list=l;if(!keepOpen)TP.open=null;tipsRender()})}
function tipLike(id){
 var t=tipFind(id);if(!t)return;
 var willOn=!bookHas(id);
 if(t.gone){bookSet(t,false);toast('已移出秘招本');TP.open=null;tipsRender();return}
 if(t.seed){bookSet(t,willOn);toast(willOn?'📒 收進你的秘招本了':'已移出秘招本');tipDetail();return}
 bookSet(t,willOn);toast(willOn?'📒 收進你的秘招本了（在秘招分享最上面的「我的秘招本」）':'已移出秘招本');
 if(!!t.liked===willOn){tipReload(true);return}
 if(tpCloud()){apiCall('tip_like',{id:id}).then(function(){return tipReload(true)}).catch(function(e){if(!webAuthFail(e))toast('沒成功，請再試一次')});return}
 var a=tpLocalGet(),me=myId();a.forEach(function(x){if(x.id===id){x.likes=x.likes||[];var i=x.likes.indexOf(me);if(i>=0)x.likes.splice(i,1);else x.likes.push(me)}});tpLocalSet(a);tipReload(true);
}
function tipComment(id){
 var i=$('#tpCm'),v=i?i.value.trim():'';if(!v){toast('先寫一句話再送出');return}
 if(tpCloud()){apiCall('tip_comment',{id:id,text:v}).then(function(){return tipReload(true)}).catch(function(e){if(!webAuthFail(e))toast('留言沒送出去，請再試一次')});return}
 var a=tpLocalGet();a.forEach(function(x){if(x.id===id){x.cm=x.cm||[];x.cm.push({id:'m'+Date.now(),name:tpMe(),text:v,ts:Date.now()})}});tpLocalSet(a);tipReload(true);
}
function tipDel(id){
 if(tpCloud()){apiCall('tip_del',{id:id}).then(function(){toast('已刪除');return tipReload(false)}).catch(function(){toast('刪除失敗')});return}
 tpLocalSet(tpLocalGet().filter(function(x){return x.id!==id}));toast('已刪除');tipReload(false);
}
function tipWrite(){
 var d=TP.draft;
 var h='<button type="button" class="back" onclick="tipsRender()">‹ 回列表</button><div class="mh"><span class="ic">✍️</span><div><h3>寫一則秘招</h3><small>想到就寫，簡單幾句就好</small></div></div>';
 h+='<label>這是哪一類？</label><div class="chips big">'+TIPCATS.map(function(c){return'<button type="button" class="'+(d.cat===c[0]?'on':'')+'" onclick="TP.draft.cat=\''+c[0]+'\';tipWrite()">'+c[1]+' '+c[2]+'</button>'}).join('')+'</div>';
 h+='<label for="tpT">標題</label><input id="tpT" class="bigin" maxlength="24" value="'+esc(d.title)+'" placeholder="例如：番茄炒蛋不出水的小秘訣" oninput="TP.draft.title=this.value;tipOk()">';
 h+='<label for="tpX">內容</label><textarea id="tpX" rows="5" maxlength="300" placeholder="一步一步寫，越簡單越好懂" oninput="TP.draft.text=this.value;tipOk()">'+esc(d.text)+'</textarea><div id="tpSc"></div>';
 h+='<p class="mp">請不要寫電話、住址。醫療、金錢、法律的事，請問專業的人。</p>';
 h+='<div class="mf big"><button type="button" class="btn ol" onclick="tipsRender()">取消</button><button type="button" class="btn" id="tpGo" disabled onclick="tipPublish()">貼出去</button></div>';
 modal(h);tipOk();
}
function tipOk(){
 var d=TP.draft,r=typeof scopeCheck==='function'?scopeCheck(d.title+' '+d.text):null,box=$('#tpSc'),b=$('#tpGo');
 if(box)box.innerHTML=r?'<div class="warn">⚠️ 這看起來是「'+r.t+'」的事，不在這裡處理。建議問'+r.w+'。</div>':'';
 if(b)b.disabled=!(d.title.trim().length>=2&&d.text.trim().length>=6&&!r);
}
function tipPublish(){
 if(TP.busy)return;var d=TP.draft;TP.busy=true;
 var doc={cat:d.cat,title:d.title.trim().slice(0,24),text:d.text.trim().slice(0,300)};
 var done=function(){TP.busy=false;TP.draft={cat:d.cat,title:'',text:''};if(typeof gain==='function')gain(10,{});toast('🤫 貼出去了，謝謝你分享');TP.cat='all';return tipReload(false)};
 if(tpCloud()){apiCall('tip_post',doc).then(done).catch(function(e){TP.busy=false;if(!webAuthFail(e))toast('沒貼成功，請再試一次')});return}
 var a=tpLocalGet();doc.id='t'+Date.now();doc.name=tpMe();doc.ts=Date.now();doc.likes=[];doc.cm=[];a.push(doc);tpLocalSet(a);done();
}
/* 選單加入口；公佈欄在連上雲端時走真人版 */
(function(){
 var _om=openMenu;
 openMenu=function(){
  if(DL)return;
  modal('<h2 class="mh">選單</h2><p class="mp">想做什麼，點一下就好</p><div class="mcat one">'+
   '<button type="button" onclick="menuGroup(\'help\')"><b>🤝</b><span>互助<small>求助、幫忙、講心事</small></span></button>'+
   '<button type="button" onclick="menuGroup(\'talk\')"><b>💬</b><span>分享<small>生活小撇步、風景照片</small></span></button>'+
   '<button type="button" onclick="menuGroup(\'me\')"><b>🏠</b><span>我的<small>家、鄰居、地圖、澆水</small></span></button></div>'+
   '<button type="button" class="btn ol" style="width:100%;margin-top:10px" onclick="menuMore()">⋯ 更多（字的大小、說明）</button>');
 };
})();
/* 三個大分類的第二層 */
function menuGroup(g){
 var n=litCount(),B=function(fn,ic,t,s){return'<button type="button" onclick="'+fn+'"><b>'+ic+'</b><span>'+t+'<small>'+s+'</small></span></button>'};
 var G3={
  help:['🤝 互助',[
   B('closeModal();(WEB?openBoard():scrBoard())','📌','公佈欄','約真人見面：請人幫忙，或去幫別人'),
   B('closeModal();(typeof openMail===\'function\')&&openMail()','✉️','解憂明信片','寫下心事，等鄰居回信')]],
  talk:['💬 分享',[
   B('openTips()','🤫','秘招分享','大家的生活小撇步'),
   B('openPhotos()','📷','角落相簿','分享風景，寄風景明信片')]],
  me:['🏠 我的',[
   B('menuHome()','🏠','我的家','回家看看'),
   B('menuNeighbors()','👥','鄰居們','去串門子'),
   B('menuMap()','🗺️','巷子地圖','已亮 '+n+' 盞燈'),
   B('ciOpen()','💧','每日澆水','看它長出什麼')]]}[g];
 modal('<h2 class="mh">'+G3[0]+'</h2><div class="mcat one">'+G3[1].join('')+'</div><div class="mf"><button type="button" class="btn ol" onclick="openMenu()">← 回選單</button></div>');
}
/* 「更多」：把不常用的收在這裡 */
menuMore=function(){
 var n=litCount();
 modal('<h2 class="mh">更多</h2><div class="mcat one">'+
  '<button type="button" onclick="closeModal();openFS()"><b>Aa</b>字的大小<small>太小就調大</small></button>'+
  '<button type="button" onclick="menuLamps()"><b>💡</b>巷子的燈<small>'+n+' 盞亮著</small></button>'+
  '<button type="button" onclick="closeModal();mayorIntro()"><b>🧓</b>再聽一次里長說明</button></div>'+menuBack());
};
/* 第一次使用預設「大字」，長輩不用自己找；之後尊重自己的選擇 */
(function(){
 var _fs=setFS;
 setFS=function(n){try{localStorage.setItem('xb_fs_set','1')}catch(e){}_fs(n)};
 function init(){try{if(localStorage.getItem('xb_fs_set')!=='1'&&!S.fs){_fs(1)}}catch(e){}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
