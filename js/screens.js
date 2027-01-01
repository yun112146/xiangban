/* ============ 新版流程的三個畫面（先給大家確認，確認後再接上真正的功能） ============
   1. 選角色（11 位，點一下就完成）
   2. 蓋房子（樣式 → 門口小物 → 門牌 → 稱呼 → 我會什麼 → 想請人幫什麼 → 方便時段）
   3. 公佈欄（我需要幫忙／我可以幫忙 + 巷子裡的紙條）
   這裡的資料都是示範用的；字大、按鈕大、一個畫面只做一件事。 */
var NEW={av:'xiaoqi',style:0,decor:'flower',sign:'',name:'',skills:[],wants:[],time:''};
var CAST=[['xiaoqi','小琪','年輕志工'],['boss','陳伯伯','戴圓眼鏡'],['aunt','陳阿姨','捲髮粉外套'],['gpa','王阿公','拄著拐杖'],['grandma','林阿嬤','圍著圍裙'],['postman','郵差小哥','背著郵包'],['baker','麵包阿姨','手捧麵包'],['girl','背包小妹','雙丸子頭'],['carpenter','木工師傅','橘色毛帽'],['granny','灰髮奶奶','紅色背心'],['boy','黃帽衫小弟','綠色帽子']];
var STYLE_NAMES=['粉紅小屋','薄荷小屋','紫藤小屋'];
var DECORS=[['flower','🌼','小花園'],['tree','🌳','小樹'],['bench','🪑','小長椅'],['lamp','🏮','燈籠'],['none','—','都不要']];
var SKILL_CH=['教手機','縫補衣服','煮菜','種菜','陪人聊天','修小東西','帶路買菜','寫字讀信'];
var WANT_CH=['學用手機','搬重物','陪我走一段','換燈泡','幫忙看信件','教我煮一道菜','載我一程','修小東西'];

function scrBackBtn(fn){return '<button type="button" class="back" onclick="'+fn+'">‹ 上一步</button>'}
function scrBackChar(){if(NEW.av==='pd')scrDress();else if(typeof MASKED!=='undefined'&&MASKED.indexOf(NEW.av)>=0)scrLook(NEW.av);else scrPick()}
function scrHead(icon,title,sub,step,total){
 var dots='';if(total){dots='<div class="steps">';for(var i=1;i<=total;i++)dots+='<i class="'+(i<=step?'on':'')+'"></i>';dots+='</div>'}
 return '<div class="mh"><span class="ic">'+icon+'</span><div><h3>'+title+'</h3><small>'+sub+'</small></div></div>'+dots;
}

/* ---------- 畫面 1：選角色 ---------- */
function scrPick(){
 var h=scrHead('🙂','選一位代表你的角色','點一下就完成，不用想太久');
 h+='<div class="cast">';
 CAST.forEach(function(c){var pdc=c[0]==='pd';h+='<button type="button" class="cc'+(pdc?' wide':'')+(NEW.av===c[0]?' on':'')+'" data-id="'+c[0]+'" onclick="scrPicked(\''+c[0]+'\')" aria-label="'+(pdc?'自己搭配：髮型、衣服都自己選':'角色')+'"><img src="'+(pdc&&typeof avUrl==='function'?avUrl('pd',{}):IMG[c[0]].u)+'" alt="">'+(pdc?'<span class="pdw"><b>✨ 自己搭配</b><small>髮型、衣服、顏色，都由你決定</small></span>':'')+'</button>'});
 h+='</div>';
 if(ONB)h+='<div class="mf"><button type="button" class="btn ol" onclick="ONB=false;openLogin()">🔑 我已經有家了（換手機）</button></div>';
 modal(h);
}
function scrPicked(id){
 NEW.av=id;S.av.id=id;S.av.skin=S.av.hair=S.av.shirt=null;if(typeof applyAv==='function'&&G.player)applyAv();
 var c=CAST.filter(function(x){return x[0]===id})[0];
 var b=document.querySelector('.cast');if(b){[].forEach.call(b.children,function(e){e.classList.toggle('on',e.getAttribute('data-id')===id)})}
 toast('好！就選這一位');
 setTimeout(function(){scrHouse(1)},650);
}

/* ---------- 畫面 2：蓋房子 ---------- */
var HSTEPS=7;
function decorSVG(d){
 if(d==='flower'){var cs=['#F28B9B','#FFD45A','#fff','#8EC5F0','#F59A4A'],o='';for(var i=0;i<5;i++)o+='<span class="df" style="left:'+(i*22)+'px;bottom:'+(i%2?6:0)+'px">'+flowerSVG(cs[i])+'</span>';return '<span class="dd" style="width:112px;height:30px">'+o+'</span>'}
 if(d==='tree')return '<span class="dd">'+tree(1).replace('width="90" height="112"','width="64" height="80"')+'</span>';
 if(d==='bench')return '<span class="dd">'+bench().replace(/width="(\d+)" height="(\d+)"/,function(m,w,hh){return 'width="'+Math.round(w*.62)+'" height="'+Math.round(hh*.62)+'"'})+'</span>';
 if(d==='lamp')return '<span class="dd"><svg viewBox="0 0 40 90" width="40" height="90" style="overflow:visible"><ellipse cx="20" cy="86" rx="12" ry="4" fill="rgba(20,70,40,.14)"/><rect x="18" y="30" width="4" height="56" fill="#9AA79F"/><circle cx="20" cy="22" r="22" fill="#FFE9A3" opacity=".45"/><rect x="10" y="10" width="20" height="24" rx="8" fill="#E8505B" stroke="#5FAF82" stroke-width="1.2"/><rect x="14" y="6" width="12" height="5" fill="#16452B"/><rect x="14" y="33" width="12" height="4" fill="#16452B"/></svg></span>';
 return '';
}
function housePrev(){
 var sign=NEW.sign||(NEW.name?NEW.name+'的家':'你的家'),d=NEW.decor;
 return '<div class="hp2"><div class="hsg">'+esc(sign)+'</div><div class="hh">'+house(HOUSE_WALLS[NEW.style],144,54,4).replace(/width="(\d+)" height="(\d+)"/,function(m,w,hh){return 'width="'+Math.round(w*1.35)+'" height="'+Math.round(hh*1.35)+'"'})+'</div>'+(d&&d!=='none'?'<div class="hd">'+decorSVG(d)+'</div>':'')+'</div>';
}
function scrNav(back,nextLabel,nextFn,dis){
 return '<div class="mf big">'+(back?'<button type="button" class="btn ol" onclick="scrHouse('+(back)+')">‹ 上一步</button>':'<button type="button" class="btn ol" onclick="scrBackChar()">‹ 上一步</button>')+'<button type="button" class="btn" id="scrNext" '+(dis?'disabled':'')+' onclick="'+nextFn+'">'+nextLabel+'</button></div>';
}
function tglIn(arr,v){var i=arr.indexOf(v);if(i>=0)arr.splice(i,1);else if(arr.length<3)arr.push(v);else toast('最多選 3 個，先取消一個吧')}
function scrHouse(n){
 var T=['選房子樣式','選門口的小東西','寫門牌','怎麼稱呼你','你會什麼','想請人幫什麼','方便的時段'],h=scrHead('🏠','蓋你的家','第 '+n+' 步，共 '+HSTEPS+' 步・'+T[n-1],n,HSTEPS);
 if(n===1){
  h+=housePrev()+'<div class="hcards">';
  HOUSE_WALLS.forEach(function(w,i){h+='<button type="button" class="hc'+(NEW.style===i?' on':'')+'" onclick="NEW.style='+i+';scrHouse(1)" aria-pressed="'+(NEW.style===i)+'"><span class="hsv">'+house(w,100,40,0)+'</span><span>'+STYLE_NAMES[i]+'</span></button>'});
  h+='</div>'+scrNav(0,'下一步 ›','scrHouse(2)');
 }else if(n===2){
  h+=housePrev()+'<div class="opts">';
  DECORS.forEach(function(d){h+='<button type="button" class="op'+(NEW.decor===d[0]?' on':'')+'" onclick="NEW.decor=\''+d[0]+'\';scrHouse(2)"><span class="oe">'+d[1]+'</span>'+d[2]+'</button>'});
  h+='</div>'+scrNav(1,'下一步 ›','scrHouse(3)');
 }else if(n===3){
  h+=housePrev()+'<label for="scSign">門牌上要寫什麼？</label><input id="scSign" class="bigin" maxlength="10" value="'+esc(NEW.sign)+'" placeholder="例如：阿嬤的小屋" oninput="NEW.sign=this.value;var e=document.querySelector(\'.hsg\');e.textContent=this.value||\'你的家\'">'+scrNav(2,'下一步 ›','scrHouse(4)');
 }else if(n===4){
  h+='<label for="scName">大家怎麼叫你？</label><input id="scName" class="bigin" maxlength="12" value="'+esc(NEW.name)+'" placeholder="例如：王阿嬤、小明" oninput="NEW.name=this.value;document.getElementById(\'scrNext\').disabled=!this.value.trim()"><p class="mp">鄰居會看到這個稱呼。不用寫全名，也不用寫電話和住址。</p>'+scrNav(3,'下一步 ›','scrHouse(5)',!NEW.name.trim());
 }else if(n===5||n===6){
  var key=n===5?'skills':'wants',ch=n===5?SKILL_CH:WANT_CH;
  h+='<p class="mp big">'+(n===5?'點一下就加進去，最多 3 個。每個人都有本事可以給別人。':'有想請人幫的事嗎？沒有也可以跳過。')+'</p><div class="chips big">';
  ch.forEach(function(t){h+='<button type="button" class="'+(NEW[key].indexOf(t)>=0?'on':'')+'" onclick="tglIn(NEW.'+key+',\''+t+'\');scrHouse('+n+')">'+t+'</button>'});
  h+='</div><label for="scOwn">想自己寫？</label><input id="scOwn" class="bigin" maxlength="14" placeholder="'+(n===5?'例如：做粿':'例如：陪我去銀行外面等')+'" onkeydown="if(event.key===\'Enter\'){var v=this.value.trim();if(v){tglIn(NEW.'+key+',v);scrHouse('+n+')}}">'+scrNav(n-1,n===5?'下一步 ›':'下一步 ›','scrHouse('+(n+1)+')',n===5&&!NEW.skills.length);
 }else{
  h+='<p class="mp big">鄰居會在這些時間來找你。第一次見面約在社區據點。</p><div class="opts t">';
  [['平日上午','🌅'],['平日下午','☀️'],['週末','🎈'],['都可以','👍']].forEach(function(t){h+='<button type="button" class="op'+(NEW.time===t[0]?' on':'')+'" onclick="NEW.time=\''+t[0]+'\';scrHouse(7)"><span class="oe">'+t[1]+'</span>'+t[0]+'</button>'});
  h+='</div>'+scrNav(6,'🏠 蓋好了！','scrBuilt()',!NEW.time);
 }
 modal(h);
 if(n===3||n===4){var e=document.querySelector('.bigin');if(e&&!window.__noFocus)e.focus()}
}
function scrBuilt(){closeModal();confetti&&confetti();toast('🏠 你的家蓋好了（示範：還沒有真的存起來）')}

/* ---------- 畫面 3：公佈欄 ---------- */
var DEMO_POSTS=[
 {k:'need',who:'陳阿姨',av:'aunt',t:'想學用手機視訊，看孫子',st:'等人回應',lv:0},
 {k:'offer',who:'木工師傅',av:'carpenter',t:'可以幫忙修紗窗、鬆掉的椅子',st:'牽線人安排中',lv:1},
 {k:'need',who:'林阿嬤',av:'grandma',t:'想找人陪我去市場買菜',st:'等人回應',lv:0},
 {k:'offer',who:'小琪',av:'xiaoqi',t:'可以教 LINE、拍照和傳照片',st:'已完成 💡',lv:2}
];
function scrBoard(){
 var h=scrHead('📌','公佈欄','今天你幫我，明天我幫你');
 h+='<div class="lights"><span>💡 巷子裡亮了 <b>3</b> 盞燈</span><span>🏠 <b>2</b> 位新鄰居</span></div>';
 h+='<div class="bigbtns"><button type="button" class="bb need" onclick="scrPost(\'need\')"><span>🙋</span>我需要幫忙</button><button type="button" class="bb offer" onclick="scrPost(\'offer\')"><span>🤝</span>我可以幫忙</button></div>';
 h+='<h4 class="sec">巷子裡的紙條</h4>';
 DEMO_POSTS.forEach(function(p,i){
  h+='<div class="pcard '+p.k+'"><img src="'+IMG[p.av].u+'" alt=""><div class="pt"><span class="pk">'+(p.k==='need'?'需要幫忙':'可以幫忙')+'</span><b>'+p.who+'</b><p>'+p.t+'</p><span class="pst s'+p.lv+'">'+p.st+'</span></div>'+(p.lv<2?'<button type="button" class="btn sm" onclick="scrRespond('+i+')">'+(p.k==='need'?'我來幫忙':'我想請你幫忙')+'</button>':'')+'</div>';
 });
 h+='<p class="mp">回應之後，據點的牽線人會跟你確認時間，第一次約在據點見面。</p>';
 modal(h);
}
function scrRespond(i){
 var p=DEMO_POSTS[i];
 modal(scrHead('✋','謝謝你願意回應','接下來由據點牽線人跟你聯絡')+'<div class="pcard '+p.k+'"><img src="'+IMG[p.av].u+'" alt=""><div class="pt"><span class="pk">'+(p.k==='need'?'需要幫忙':'可以幫忙')+'</span><b>'+p.who+'</b><p>'+p.t+'</p></div></div><ol class="how"><li>牽線人會跟你們兩位確認時間</li><li>第一次約在社區據點見面</li><li>見面互相幫忙後，牽線人按「完成」，兩個人的房子都會亮一盞燈 💡</li></ol><div class="mf big"><button type="button" class="btn ol" onclick="scrBoard()">‹ 回公佈欄</button><button type="button" class="btn" onclick="closeModal();toast(\'已送出，等牽線人聯絡你\')">好，就這麼做</button></div>');
}
var POSTCH={need:['教我用手機','陪我走一段','幫我修小東西','幫我搬重物','教我煮一道菜'],offer:['教手機','縫補衣服','陪人聊天','修小東西','煮一道菜']};
function scrPost(kind){
 var need=kind==='need';
 modal(scrHead(need?'🙋':'🤝',need?'我需要幫忙':'我可以幫忙',need?'選一件最想請人幫忙的事':'選一件你可以幫的事')+'<div class="opts post">'+POSTCH[kind].map(function(t){return '<button type="button" class="op" onclick="scrPostPick(\''+kind+'\',\''+t+'\')">'+t+'</button>'}).join('')+'<button type="button" class="op own" onclick="scrPostPick(\''+kind+'\',\'\')">✏️ 自己寫</button></div><div class="mf big"><button type="button" class="btn ol" onclick="scrBoard()">‹ 回公佈欄</button></div><p class="mp">醫療、金錢、法律的事，不在這裡處理，請找專業的人。</p>');
}
function scrPostPick(kind,t){
 modal(scrHead('📌','貼上公佈欄','確認一下就可以貼出去')+'<div class="pcard '+kind+'"><img src="'+IMG[NEW.av].u+'" alt=""><div class="pt"><span class="pk">'+(kind==='need'?'需要幫忙':'可以幫忙')+'</span><b>'+esc(NEW.name||'我')+'</b><p>'+(t||'（自己寫）')+'</p></div></div><div class="mf big"><button type="button" class="btn ol" onclick="scrPost(\''+kind+'\')">‹ 上一步</button><button type="button" class="btn" onclick="closeModal();toast(\'📌 已貼上公佈欄（示範）\')">貼上去</button></div>');
}

/* 審稿用：左下角的小選單（確認版面之後會移除） */
(function(){
 function add(){
  if(document.getElementById('scrDev'))return;
  var d=document.createElement('div');d.id='scrDev';
  d.innerHTML='<b>畫面預覽</b><button type="button" onclick="scrPick()">① 選角色</button><button type="button" onclick="scrHouse(1)">② 蓋房子</button><button type="button" onclick="scrBoard()">③ 公佈欄</button><button type="button" onclick="lightNext()">💡 點亮一盞</button><button type="button" onclick="lightAll()">💡 全部點亮</button><button type="button" onclick="demoResident()">👥 加一位居民</button>';
  document.body.appendChild(d);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
})();

/* ============ 傳統小物（門口配件） ============ */
DECORS=[['flower','🌼','小花園'],['tree','🌳','小樹'],['lantern','🏮','紅燈籠'],['couplet','🧧','春聯福字'],['bamboo','🪑','竹椅'],['lotus','🌸','蓮花水缸'],['shrine','⛩️','土地公小廟'],['sieve','🥕','曬蘿蔔乾'],['none','—','都不要']];
function decorSVG(d){
 var sh='<ellipse cx="35" cy="86" rx="24" ry="6" fill="rgba(20,70,40,.14)"/>',ln='#5FAF82',W=function(b){return '<svg viewBox="0 0 70 90" width="70" height="90" style="overflow:visible">'+sh+b+'</svg>'};
 if(d==='flower'){var cs=['#F28B9B','#FFD45A','#fff','#8EC5F0','#F59A4A'],o='';for(var i=0;i<5;i++)o+='<g transform="translate('+(i*14-6)+','+(i%2?6:0)+')">'+flowerSVG(cs[i]).replace('<svg ','<svg x="0" y="62" ')+'</g>';return W(o)}
 if(d==='tree')return tree(1);
 if(d==='lantern'||d==='lamp')return W('<rect x="33" y="30" width="4" height="56" fill="#9AA79F"/><path d="M35 4 v8" stroke="#16452B" stroke-width="2"/><ellipse cx="35" cy="26" rx="24" ry="22" fill="#FFE9A3" opacity=".45"/><rect x="22" y="12" width="26" height="30" rx="12" fill="#E8505B" stroke="'+ln+'" stroke-width="1.5"/><path d="M29 14 v26 M35 12 v30 M41 14 v26" stroke="#B83944" stroke-width="1.2"/><rect x="26" y="9" width="18" height="5" rx="2" fill="#16452B"/><rect x="26" y="40" width="18" height="5" rx="2" fill="#16452B"/><path d="M35 45 v10 M32 55 h6" stroke="#E5B800" stroke-width="2"/>');
 if(d==='couplet')return W('<rect x="8" y="14" width="12" height="62" fill="#E8505B" stroke="#B83944" stroke-width="1.2"/><rect x="50" y="14" width="12" height="62" fill="#E8505B" stroke="#B83944" stroke-width="1.2"/><path d="M14 24 v10 M14 44 v10 M56 24 v10 M56 44 v10" stroke="#FFD45A" stroke-width="3" stroke-linecap="round"/><rect x="26" y="26" width="18" height="18" transform="rotate(45 35 35)" fill="#E8505B" stroke="#B83944" stroke-width="1.2"/><text x="35" y="41" text-anchor="middle" font-size="16" font-weight="900" fill="#FFD45A" font-family="\'Noto Sans TC\',sans-serif">福</text><rect x="12" y="72" width="46" height="8" fill="#DDE2DE" stroke="'+ln+'"/>');
 if(d==='bamboo')return W('<path d="M18 52 L52 52 L58 62 L12 62Z" fill="#E6C48F" stroke="#B88A50" stroke-width="1.4"/><path d="M20 52 L22 20 M50 52 L48 20 M20 22 H50 M21 32 H49 M21 42 H49" stroke="#C9A06A" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M16 62 L14 84 M54 62 L56 84 M24 62 L24 80 M46 62 L46 80" stroke="#C9A06A" stroke-width="3.5" stroke-linecap="round"/>');
 if(d==='lotus')return W('<path d="M12 40 Q10 80 35 84 Q60 80 58 40Z" fill="#C4BEB2" stroke="#8E887C" stroke-width="1.5"/><ellipse cx="35" cy="40" rx="23" ry="7" fill="#9ED0E6" stroke="#8E887C" stroke-width="1.5"/><ellipse cx="26" cy="40" rx="8" ry="3" fill="#3FA766"/><path d="M38 40 q-8 -8 -4 -22 q8 8 4 22 M38 40 q6 -4 14 -12 q-2 10 -14 12 M38 40 q-8 -2 -16 -10 q10 -2 16 10" fill="#F6A0B4" stroke="#D9728C" stroke-width="1"/><circle cx="38" cy="30" r="3" fill="#FFD45A"/><path d="M12 52 h46" stroke="#8E887C" stroke-width="1.2"/>');
 if(d==='shrine')return W('<rect x="12" y="68" width="46" height="14" fill="#DDE2DE" stroke="'+ln+'" stroke-width="1.4"/><rect x="16" y="40" width="38" height="28" fill="#F4F6F4" stroke="'+ln+'" stroke-width="1.4"/><path d="M8 42 L35 18 L62 42Z" fill="#D9473E" stroke="#A8322A" stroke-width="1.5" stroke-linejoin="round"/><path d="M16 42 L35 26 L54 42" fill="none" stroke="#FFD45A" stroke-width="2.5"/><rect x="28" y="48" width="14" height="20" rx="7" fill="#3B2B25"/><circle cx="35" cy="20" r="3" fill="#FFD45A"/><path d="M12 36 q-4 -6 0 -10 M58 36 q4 -6 0 -10" stroke="#A8322A" stroke-width="2" fill="none"/>');
 if(d==='sieve')return W('<path d="M18 64 L12 84 M52 64 L58 84 M35 66 L35 84" stroke="#B88A50" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="35" cy="52" rx="30" ry="14" fill="#E6C48F" stroke="#B88A50" stroke-width="1.6"/><ellipse cx="35" cy="50" rx="25" ry="10" fill="#F3DDB1"/><g fill="#F59A4A"><rect x="18" y="47" width="7" height="3" rx="1.5"/><rect x="29" y="44" width="7" height="3" rx="1.5"/><rect x="40" y="48" width="7" height="3" rx="1.5"/><rect x="24" y="53" width="7" height="3" rx="1.5"/><rect x="36" y="53" width="7" height="3" rx="1.5"/><rect x="46" y="44" width="6" height="3" rx="1.5"/></g>');
 return '';
}
function decorPrevHTML(d){return d&&d!=='none'?'<div class="hd">'+decorSVG(d)+'</div>':''}
housePrev=function(){
 var sign=NEW.sign||(NEW.name?NEW.name+'的家':'你的家');
 return '<div class="hp2"><div class="hsg">'+esc(sign)+'</div><div class="hh">'+house(HOUSE_WALLS[NEW.style],144,54,4).replace(/width="(\d+)" height="(\d+)"/,function(m,w,hh){return 'width="'+Math.round(w*1.35)+'" height="'+Math.round(hh*1.35)+'"'})+'</div>'+decorPrevHTML(NEW.decor)+'</div>';
};

/* ============ 第一次來：里長伯站在社區大門迎接 ============ */
var ONB=false;
function firstWelcome(){
 ONB=true;G.busy=true;NOCLOSE=false;
 var P=G.player,mi=NPCS.mayor.c;
 P.x=900;P.y=1160;P.path=[];P.el.style.visibility='hidden';cam.focus=[900,1060];cam.offY=0;applyCam(true);var dv=document.getElementById('scrDev');if(dv)dv.style.display='none';
 mi.el.style.visibility='hidden';
 var gm=mkChar('mayorGate',1040,1100,LOOK.mayor,'里長伯',{flip:true});
 window.__gm=gm;
 setTimeout(function(){
  say([{n:'里長伯',t:'歡迎來到巷仔口，我是里長伯。'},
   {n:'里長伯',t:'我們這裡講「相放伴」，今天你幫我，明天我幫你。'},
   {n:'里長伯',t:'先選一個像你的角色，我再帶你進巷子。'}],function(){NOCLOSE=true;scrPick();var x=document.querySelector('#mbox .mx');if(x)x.style.display='none'});
 },500);
}
function onbPicked(c){
 ONB=false;NOCLOSE=false;closeModal();
 var P=G.player,gm=window.__gm,mi=NPCS.mayor.c;
 P.el.style.visibility='';cam.focus=null;applyCam(true);applyAv();walkTo(900,960);var dv=document.getElementById('scrDev');if(dv)dv.style.display='';
 toast('好！就選這一位');
 setTimeout(function(){
  say([{n:'里長伯',t:'好，歡迎你，'+(NEW.name||'')+'。你的家蓋好了，等一下我帶你看。'},
   {n:'里長伯',t:'巷子裡頭上有 ❗ 的鄰居，想找人幫個小忙。三位任你選，先幫哪一位都可以。'}],function(){
   if(gm){walkChar(gm,1000,1040,function(){walkChar(gm,NPCS.mayor.x,NPCS.mayor.y+30,function(){gm.el.remove();G.chars.splice(G.chars.indexOf(gm),1);mi.el.style.visibility='';window.__gm=null})})}
   S.introSeen=true;$('#hint').textContent='👆 點頭上有 ❗ 的鄰居，或點下面的按鈕';$('#hint').classList.remove('off');S.hintShown=false;refreshMarks();setTimeout(showMyHouse,600);
  });
 },500);
}
scrPicked=function(id){
 var c=CAST.filter(function(x){return x[0]===id})[0];
 NEW.av=id;S.av.id=id;S.av.skin=S.av.hair=S.av.shirt=null;
 var b=document.querySelector('.cast');if(b){[].forEach.call(b.children,function(e){e.classList.toggle('on',e.getAttribute('data-id')===id)})}
 if(ONB){setTimeout(function(){onbPicked(c)},350);return}
 if(G.player)applyAv();
 toast('好！就選這一位');setTimeout(function(){scrHouse(1)},650);
};
/* 不再有「居民／管理者」選項：新來的直接由里長伯迎接；管理者用專用網址（網址後面加 #mgr）進入 */
openChooser=function(){
 if(/mgr/i.test(location.hash+location.search)){NOCLOSE=false;openMgrLogin(false);return}
 firstWelcome();
};
openResidentEntry=function(){ONB=true;NOCLOSE=true;scrPick()};

/* ============ 示範用：全部點亮、加一位居民 ============ */
function lightAll(){if(modalOpen)closeModal();S.lights=LAMPS.length;applyLamps(true);toast('💡 整條巷子都亮了')}
var DEMON=0;
function demoResident(){
 var list=[['郵差小哥','postman','平日上午',['送東西','騎車載人'],'手機設定'],['麵包阿姨','baker','週末',['做麵包','煮年菜'],'台語'],['木工師傅','carpenter','平日下午',['修椅子','搬重物'],'電腦文書'],['背包小妹','girl','週末',['拍照','手機設定'],'老故事'],['灰髮奶奶','granny','平日上午',['縫補','醃漬'],'手機設定'],['黃帽衫小弟','boy','週末',['跑腿','玩遊戲'],'老故事']];
 var d=list[DEMON%list.length];DEMON++;
 DBX.residents['demo_'+DEMON]={name:d[0],job:'',skills:d[3],wants:[d[4]],time:d[2],av:d[1],style:DEMON%3,sign:d[0]+'的家',greet:'歡迎來坐坐。',about:'',decor:['lantern','couplet','bamboo','lotus','shrine','sieve'][DEMON%6],slot:DEMON-1,ts:Date.now()};
 renderResidents();
 var h=DBX.houses['demo_'+DEMON];if(h){if(modalOpen)closeModal();walkTo(h.x,h.y+84)}
}

/* ============ 主選單：功能分成不同畫面，一次只看一件事 ============ */
function menuBack(){return '<div class="mf"><button type="button" class="btn ol" onclick="openMenu()">← 回選單</button></div>'}
function openMenu(){
 if(DL)return;
 var n=litCount(),next=null;POIS.forEach(function(p){if(!next&&n<p.unlock)next=p});
 modal('<h2 class="mh">☰ 選單</h2><p class="mp">想做什麼，點一下就好</p><div class="mcat">'+
  '<button type="button" onclick="menuHome()"><b>🏠</b>我的家</button>'+
  '<button type="button" onclick="closeModal();scrBoard()"><b>📌</b>公佈欄<small>我需要幫忙／我可以幫忙</small></button>'+
  '<button type="button" onclick="menuNeighbors()"><b>👥</b>鄰居們</button>'+
  '<button type="button" onclick="menuMap()"><b>🗺️</b>地圖與地點</button>'+
  '<button type="button" onclick="menuLamps()"><b>💡</b>巷子的燈<small>'+n+' 盞亮著</small></button>'+
  '<button type="button" onclick="menuMore()"><b>⚙️</b>設定與說明</button></div>');
}
function menuHome(){
 var h=DBX.houses[myId()];
 if(h){closeModal();goMyHouse()}
 else modal('<h2 class="mh">🏠 我的家</h2><p class="mp">你還沒有自己的家。蓋一間房子，你就是巷子裡的鄰居了。</p><div class="mf"><button type="button" class="btn" onclick="NOCLOSE=false;scrHouse(1)">去蓋房子</button></div>'+menuBack());
}
function menuNeighbors(){
 var l=allResidents(),h='<h2 class="mh">👥 鄰居們</h2><p class="mp">點一位，去他家看看</p><div class="mlist">';
 [['mayor','🧓','里長伯','里辦公處'],['aunt','👩','陳阿姨','愛聊天，想學視訊'],['uncle','👨','陳伯伯','電費單看不懂'],['grandma','👵','林阿嬤','老照片整理']].forEach(function(p){h+='<button type="button" onclick="closeModal();goTo(\''+(p[0]==='mayor'?'office':p[0]==='aunt'?'h1':p[0]==='uncle'?'h2':'h3')+'\')"><b>'+p[1]+'</b><span>'+p[2]+'<small>'+p[3]+'</small></span></button>'});
 l.forEach(function(r){h+='<button type="button" onclick="closeModal();openVisit(\''+r.id+'\')"><b>🏠</b><span>'+esc(r.name||'')+'<small>'+esc((r.skills||[]).slice(0,3).join('、')||'新鄰居')+'</small></span></button>'});
 modal(h+'</div>'+menuBack());
}
function menuMap(){
 var n=litCount(),h='<h2 class="mh">🗺️ 地圖與地點</h2><p class="mp">巷子越亮，能去的地方越多</p><div class="mlist">';
 [['office','🏛️','里辦公處'],['board','📌','公佈欄'],['banyan','🌳','大榕樹']].forEach(function(p){h+='<button type="button" onclick="closeModal();goTo(\''+p[0]+'\')"><b>'+p[1]+'</b><span>'+p[2]+'</span></button>'});
 POIS.forEach(function(p){var ok=n>=p.unlock;h+=ok?'<button type="button" onclick="closeModal();goTo(\'poi:'+p.id+'\')"><b>📍</b><span>'+POIINFO[p.id][0]+'</span></button>':'<button type="button" class="lock" disabled><b>🔒</b><span>'+POIINFO[p.id][0]+'<small>再亮 '+(p.unlock-n)+' 盞燈</small></span></button>'});
 modal(h+'</div>'+menuBack());
}
function menuLamps(){
 var n=litCount(),tot=LAMPS.length,next=null;POIS.forEach(function(p){if(!next&&n<p.unlock)next=p});
 modal('<h2 class="mh">💡 巷子的燈</h2><div class="lampbig"><b>'+n+'</b><span>／ '+tot+' 盞</span></div><div class="lbar"><i style="width:'+Math.round(n/tot*100)+'%"></i></div>'+
  '<p class="mp">每一次真的有人互相幫忙、並且完成，巷子就會多亮一盞燈。<br>只是練習不會亮。</p>'+
  (next?'<p class="mp"><b>下一處：'+POIINFO[next.id][0]+'</b>（再亮 '+(next.unlock-n)+' 盞）</p>':'<p class="mp"><b>所有地點都開放了 ✨</b></p>')+menuBack());
}
function menuMore(){
 modal('<h2 class="mh">⚙️ 設定與說明</h2><div class="mcat one">'+
  '<button type="button" onclick="closeModal();openFS()"><b>Aa</b>字的大小</button>'+
  '<button type="button" onclick="closeModal();mayorIntro()"><b>🧓</b>再聽一次里長說明</button>'+
  '<button type="button" onclick="closeModal();openPocket()"><b>📱</b>口袋手機</button></div>'+menuBack());
}
(function(){
 function add(){
  if(document.getElementById('menuBtn'))return;
  var b=document.createElement('button');b.id='menuBtn';b.type='button';b.setAttribute('aria-label','開啟選單');b.innerHTML='<b>☰</b><span>選單</span>';
  b.addEventListener('click',function(){if(G.busy&&!modalOpen)return;ac();openMenu()});
  document.getElementById('game').appendChild(b);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
})();

/* ============ 選角色後：可以換膚色、髮色、衣服顏色（點一下「就這樣」也可以直接完成） ============ */
var MASKED=['xiaoqi','boss','aunt','gpa','grandma','postman','baker','girl','carpenter','granny','boy'];
function scrLook(id){
 var c=CAST.filter(function(x){return x[0]===id})[0],lk=S.av;
 var h=scrBackBtn('scrPick()')+scrHead('🎨','調成像你','不想調，直接按「就這樣」也可以');
 h+='<div class="lkprev"><img src="'+avUrl(id,lk)+'" alt="你的角色"></div>';
 h+='<div class="mf" style="margin:0 0 6px"><button type="button" class="btn ol" onclick="scrLookRand()">🎲 隨機</button><button type="button" class="btn big" onclick="scrLookDone()">就這樣 ✓</button></div>';
 h+=swRow('膚色',AV_SKIN,lk.skin,'scrSkin')+swRow('髮色',AV_HAIR,lk.hair,'scrHair')+swRow('衣服顏色',AV_SHIRT,lk.shirt,'scrShirt');
 modal(h);
}
function scrSkin(v){S.av.skin=v;scrLook(NEW.av)}
function scrHair(v){S.av.hair=v;scrLook(NEW.av)}
function scrShirt(v){S.av.shirt=v;scrLook(NEW.av)}
function scrLookRand(){var r=function(a){return a[Math.floor(Math.random()*a.length)]};S.av.skin=r(AV_SKIN)[0];S.av.hair=r(AV_HAIR)[0];S.av.shirt=r(AV_SHIRT)[0];scrLook(NEW.av)}
function scrLookDone(){
 var c=CAST.filter(function(x){return x[0]===NEW.av})[0];
 if(G.player)applyAv();
 if(ONB){onbPicked(c);return}
 toast('好！就選這一位');setTimeout(function(){scrHouse(1)},500);
}
scrPicked=function(id){
 var c=CAST.filter(function(x){return x[0]===id})[0];
 NEW.av=id;S.av.id=id;S.av.skin=S.av.hair=S.av.shirt=null;
 if(MASKED.indexOf(id)>=0){loadRC(id);scrLook(id);return}
 setTimeout(function(){scrLookDone()},250);
};
/* 驚嘆號：只在第一次、還沒幫過任何人的時候出現；之後所有人都是真實的鄰居，不再有 ❗ */
refreshMarks=function(){
 var any=Object.keys(S.done||{}).length>0,show=S.introSeen&&!any;
 ['aunt','uncle','grandma'].forEach(function(k){setMark(NPCS[k].c,show?'❗':'')});
 setMark(NPCS.mayor.c,'');
};
