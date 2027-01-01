/* ============ 新流程：選角色 → 取名字 → 蓋家（形狀、顏色、門口小物、許願）→ 找到自己的家 ============ */
HSTEPS=6;
STYLE_NAMES=HOUSE_NAMES;
NEW.shape=0;NEW.style=0;NEW.wish='';NEW.nickOK='';
var SHAPES=[['🏠','小平房'],['🏡','一般房子'],['🏢','兩層樓']];
/* 門口小物：多一個「許願」 */
DECORS=DECORS.filter(function(d){return d[0]!=='none'});
DECORS.push(['wish','🌠','許願：想要的沒看到？']);DECORS.push(['none','—','都不要']);
var _decorSVG2=decorSVG;
decorSVG=function(d){
 if(d==='wish')return '<svg viewBox="0 0 70 90" width="70" height="90" style="overflow:visible"><ellipse cx="35" cy="86" rx="22" ry="5" fill="rgba(20,70,40,.14)"/><rect x="21" y="40" width="28" height="42" rx="11" fill="#EAF5FA" stroke="#9CC5D6" stroke-width="1.3"/><rect x="25" y="31" width="20" height="9" rx="3" fill="#C9A06A"/><path d="M35 50 l3.4 7.2 7.8 1 -5.7 5.4 1.5 7.8 -7 -3.9 -7 3.9 1.5 -7.8 -5.7 -5.4 7.8 -1z" fill="#FFD45A" stroke="#E5A800" stroke-width="1"/><circle cx="29" cy="48" r="1.6" fill="#FFE9A3"/><circle cx="44" cy="70" r="1.4" fill="#FFE9A3"/><circle cx="35" cy="20" r="14" fill="#FFE9A3" opacity=".35"/></svg>';
 return _decorSVG2(d)};
housePrev=function(){
 var sign=NEW.sign||(NEW.name?NEW.name+'的家':'你的家');
 return '<div class="hp2"><div class="hsg">'+esc(sign)+'</div><div class="hh">'+house(HOUSE_WALLS[NEW.style]||HOUSE_WALLS[0],0,0,4,NEW.shape).replace(/width="(\d+)" height="(\d+)"/,function(m,w,hh){return 'width="'+Math.round(w*1.2)+'" height="'+Math.round(hh*1.2)+'"'})+'</div>'+decorPrevHTML(NEW.decor)+'</div>';
};
function flowHideX(){if(ONB){var x=document.querySelector('#mbox .mx');if(x)x.style.display='none'}}
function scrNav(back,nextLabel,nextFn,dis){
 return '<div class="mf big"><button type="button" class="btn ol" onclick="'+(back?'scrHouse('+back+')':'scrName()')+'">‹ 上一步</button><button type="button" class="btn" id="scrNext" '+(dis?'disabled':'')+' onclick="'+nextFn+'">'+nextLabel+'</button></div>';
}
/* 取名字（選完角色接著問） */
function scrName(){
 var h=scrBackBtn('scrBackChar()')+scrHead('✏️','大家怎麼叫你？','取一個鄰居叫得出口的稱呼');
 h+='<div class="lkprev"><img src="'+avUrl(S.av.id,S.av)+'" alt="你的角色"></div>';
 h+='<input id="scName" class="bigin" maxlength="12" value="'+esc(NEW.name)+'" placeholder="例如：王阿嬤、小明" oninput="NEW.name=this.value;document.getElementById(\'scrNext\').disabled=!this.value.trim()" onkeydown="if(event.key===\'Enter\')scrNameNext()"><p class="mp">鄰居會看到這個稱呼。不用寫全名，也不用寫電話和住址。</p>';
 h+='<div class="mf big"><button type="button" class="btn" id="scrNext" '+(NEW.name.trim()?'':'disabled')+' onclick="scrNameNext()">下一步，蓋我的家 ›</button></div>';
 modal(h);flowHideX();
 var e=document.getElementById('scName');if(e)e.focus();
}
function scrNameNext(){
 var nm=(NEW.name||'').trim();if(!nm){toast('先寫下你的稱呼');return}
 var go=function(){if(!NEW.sign||NEW.signAuto)NEW.sign=nm+'的家',NEW.signAuto=true;scrHouse(1)};
 if(WEB&&!S.reg&&NEW.nickOK!==nm){
  apiCall('nick',{name:nm},'').then(function(j){if(j.free){NEW.nickOK=nm;go()}else toast('「'+nm+'」已經有人用了，請換一個稱呼（可以加上姓氏或數字）')}).catch(function(){toast('連不上伺服器，請稍後再試')});return}
 go();
}
/* 蓋房子：6 步 */
function scrHouse(n){
 var T=['房子的形狀和顏色','門口的小東西','寫門牌','你會什麼','想請人幫什麼','方便的時段'],h=scrHead('🏠','蓋你的家','第 '+n+' 步，共 '+HSTEPS+' 步・'+T[n-1],n,HSTEPS);
 if(n===1){
  h+=housePrev()+'<label>形狀</label><div class="opts t">';
  SHAPES.forEach(function(s,i){h+='<button type="button" class="op'+(NEW.shape===i?' on':'')+'" onclick="NEW.shape='+i+';scrHouse(1)"><span class="oe">'+s[0]+'</span>'+s[1]+'</button>'});
  h+='</div><label>顏色</label><div class="swr">';
  HOUSE_WALLS.forEach(function(w,i){h+='<button type="button" class="sw'+(NEW.style===i?' on':'')+'" style="background:'+w+'" onclick="NEW.style='+i+';scrHouse(1)" aria-label="'+HOUSE_NAMES[i]+'" aria-pressed="'+(NEW.style===i)+'"></button>'});
  h+='</div>'+scrNav(0,'下一步 ›','scrHouse(2)');
 }else if(n===2){
  h+=housePrev()+'<div class="opts">';
  DECORS.forEach(function(d){h+='<button type="button" class="op'+(NEW.decor===d[0]?' on':'')+'" onclick="NEW.decor=\''+d[0]+'\';scrHouse(2)"><span class="oe">'+d[1]+'</span>'+d[2]+'</button>'});
  h+='</div>';
  if(NEW.decor==='wish')h+='<label for="scWish">你希望家門口有什麼？</label><input id="scWish" class="bigin" maxlength="40" value="'+esc(NEW.wish)+'" placeholder="例如：一隻招財貓、一盆蘭花、鞦韆" oninput="NEW.wish=this.value;document.getElementById(\'scrNext\').disabled=!this.value.trim()"><p class="mp">寫下來，我們會收到，之後把它做出來。先用許願瓶放在你家門口。</p>';
  h+=scrNav(1,'下一步 ›','scrHouse(3)',NEW.decor==='wish'&&!(NEW.wish||'').trim());
 }else if(n===3){
  h+=housePrev()+'<label for="scSign">門牌上要寫什麼？</label><input id="scSign" class="bigin" maxlength="10" value="'+esc(NEW.sign)+'" placeholder="例如：阿嬤的小屋" oninput="NEW.sign=this.value;NEW.signAuto=false;var e=document.querySelector(\'.hsg\');e.textContent=this.value||\'你的家\'">'+scrNav(2,'下一步 ›','scrHouse(4)');
 }else if(n===4||n===5){
  var key=n===4?'skills':'wants',ch=n===4?SKILL_CH:WANT_CH;
  h+='<p class="mp big">'+(n===4?'點一下就加進去，最多 3 個。每個人都有本事可以給別人。':'有想請人幫的事嗎？沒有也可以跳過。')+'</p><div class="chips big">';
  ch.forEach(function(t){h+='<button type="button" class="'+(NEW[key].indexOf(t)>=0?'on':'')+'" onclick="tglIn(NEW.'+key+',\''+t+'\');scrHouse('+n+')">'+t+'</button>'});
  h+='</div><label for="scOwn">想自己寫？</label><input id="scOwn" class="bigin" maxlength="14" placeholder="'+(n===4?'例如：做粿':'例如：陪我去銀行外面等')+'" onkeydown="if(event.key===\'Enter\'){var v=this.value.trim();if(v){tglIn(NEW.'+key+',v);scrHouse('+n+')}}">'+scrNav(n-1,'下一步 ›','scrHouse('+(n+1)+')',n===4&&!NEW.skills.length);
 }else{
  h+='<p class="mp big">鄰居會在這些時間來找你。第一次見面約在社區據點。</p><div class="opts t">';
  [['平日上午','🌅'],['平日下午','☀️'],['週末','🎈'],['都可以','👍']].forEach(function(t){h+='<button type="button" class="op'+(NEW.time===t[0]?' on':'')+'" onclick="NEW.time=\''+t[0]+'\';scrHouse(6)"><span class="oe">'+t[1]+'</span>'+t[0]+'</button>'});
  h+='</div>'+scrNav(5,'🏠 蓋好了！','scrBuilt()',!NEW.time);
 }
 modal(h);flowHideX();
 if(n===3){var e=document.querySelector('.bigin');if(e&&!window.__noFocus)e.focus()}
}
/* 蓋好了：真的存起來，家出現在巷子裡，帶你去看 */
function scrBuilt(){
 var look={skin:S.av.skin||null,hair:S.av.hair||null,shirt:S.av.shirt||null,pd:S.av.id==='pd'?Object.assign({},S.av.pd):null},nm=NEW.name.trim();
 var prof={name:nm.slice(0,12),job:NEW.skills[0]?NEW.skills[0]+'小幫手':'',skills:NEW.skills.slice(),wants:NEW.wants.slice(),about:'',time:NEW.time||'都可以',av:S.av.id,look:look,style:NEW.shape*10+NEW.style,sign:(NEW.sign||'').trim()||(nm+'的家'),greet:'歡迎來坐坐。',decor:NEW.decor,wish:(NEW.wish||'').trim().slice(0,40),slot:S.reg&&S.reg.slot!=null?S.reg.slot:pickSlot(),ts:S.reg&&S.reg.ts?S.reg.ts:Date.now()};
 if(prof.wish){try{var w=JSON.parse(localStorage.getItem('xb_wishes')||'[]');w.push({t:Date.now(),text:prof.wish});localStorage.setItem('xb_wishes',JSON.stringify(w))}catch(e){}}
 var first=!S.reg;
 saveProfile(prof).then(function(cloud){
  if(WEB&&cloud!==true){if(cloud==='nick'){NEW.nickOK='';scrName();toast('這個稱呼剛剛被別人用走了，請換一個')}else toast('連不上伺服器，資料還沒存好，請再按一次');return}
  DBX.loaded=true;NOCLOSE=false;closeModal();renderResidents();confetti&&confetti();try{chime('win')}catch(e){}
  if(WEB&&prof.wish)apiCall('wish_post',{text:prof.wish,name:prof.name}).catch(function(){});
  if(!S.reg)S.reg=prof;
  if(ONB){var c=CAST.filter(function(x){return x[0]===NEW.av})[0]||['pd','',''];onbPicked(c)}
  else{goMyHouse();toast('🏠 你的家蓋好了！之後點右上角選單的「我的家」就能回來')}
  scheduleSave();
 });
}
/* 讓玩家一眼看到自己的家在哪 */
function showMyHouse(){
 var h=DBX.houses[myId()];if(!h)return;
 cam.focus=[h.x,h.y+10];toast('🏠 這是你的家！之後點右上角選單的「我的家」就能回來');
 setTimeout(function(){cam.focus=null},3200);
}
/* 選完角色後都先取名字 */
scrLookDone=function(){if(G.player)applyAv();scrName()};
var _scrPicked3=scrPicked;
scrPicked=function(id){
 if(id==='pd'){return _scrPicked3(id)}
 NEW.av=id;S.av.id=id;S.av.skin=S.av.hair=S.av.shirt=null;S.av.pd=null;
 if(MASKED.indexOf(id)>=0){loadRC(id);scrLook(id);return}
 setTimeout(scrName,250);
};
pdDone=function(){S.av.id='pd';S.av.pd=Object.assign({},PD.cur);S.av.skin=S.av.hair=S.av.shirt=null;if(G.player)applyAv();scrName()};
