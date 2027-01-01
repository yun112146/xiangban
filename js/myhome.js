/* ============ 我的家：方便時段（滾輪選時間）＋想請人幫忙的事 ============ */
var MH={slots:[],any:false,ed:null,wants:[]};
var MHD=['一','二','三','四','五','六','日'];
function mhLoad(){var r=S.reg||{};MH.slots=(r.slots||[]).map(function(s){return{d:s.d.slice(),s:s.s,e:s.e}});MH.any=(r.time==='都可以')&&!MH.slots.length;MH.wants=(r.wants||[]).slice()}
function mhSlotText(s){var d=s.d.length===7?'每天':s.d.length===5&&s.d.join()==='1,2,3,4,5'?'平日':s.d.length===2&&s.d.join()==='6,7'?'週末':'週'+s.d.map(function(x){return MHD[x-1]}).join('、');return d+' '+s.s+'–'+s.e}
function mhTimeText(){var r=(S.reg&&S.reg.time)||'';return MH.any?'都可以':MH.slots.length?MH.slots.map(mhSlotText).join('；'):r||'還沒設定'}
function menuHome(){
 var h=DBX.houses[myId()];
 if(!h){modal('<h2 class="mh">🏠 我的家</h2><p class="mp">你還沒有自己的家。蓋一間房子，你就是巷子裡的鄰居了。</p><div class="mf"><button type="button" class="btn" onclick="NOCLOSE=false;scrHouse(1)">去蓋房子</button></div>'+menuBack());return}
 mhLoad();
 modal('<h2 class="mh">🏠 我的家</h2><div class="mcat one">'+
  '<button type="button" onclick="closeModal();goMyHouse()"><b>🚪</b><span>回到我的家<small>走到家門口</small></span></button>'+
  '<button type="button" onclick="mhTime()"><b>⏰</b><span>方便的時段<small>'+esc(mhTimeText())+'</small></span></button>'+
  '<button type="button" onclick="mhWants()"><b>🙋</b><span>想請人幫忙的事<small>'+(MH.wants.length?esc(MH.wants.join('、')):'還沒設定')+'</small></span></button></div>'+menuBack());
}
/* ---- 時段清單 ---- */
function mhTime(){
 var h='<div class="mh"><span class="ic">⏰</span><div><h3>方便的時段</h3><small>鄰居會在這些時間來找你</small></div></div>';
 h+='<label class="ckl" style="margin-top:0"><input type="checkbox" '+(MH.any?'checked':'')+' onchange="MH.any=this.checked;mhTime()"> 我的時間都可以，不固定</label>';
 if(!MH.any){
  h+=MH.slots.length?MH.slots.map(function(s,i){return'<div class="mslot"><div><b>'+esc(mhSlotText(s))+'</b></div><div class="mq"><button type="button" class="btn ol" onclick="mhEdit('+i+')">改</button><button type="button" class="btn ol" onclick="MH.slots.splice('+i+',1);mhTime()">刪</button></div></div>'}).join(''):'<p class="mp">還沒有時段。按下面的按鈕加一個。</p>';
  if(MH.slots.length<3)h+='<button type="button" class="btn ol" style="width:100%;margin:6px 0" onclick="mhEdit(-1)">＋ 加一個時段</button>';
 }
 h+='<div class="mf big"><button type="button" class="btn ol" onclick="menuHome()">取消</button><button type="button" class="btn" onclick="mhSave()">儲存</button></div>';
 modal(h);
}
/* ---- 單一時段：選星期＋兩個滾輪時間 ---- */
function mhEdit(i){
 var s=i>=0?MH.slots[i]:{d:[1,2,3,4,5],s:'09:00',e:'12:00'};MH.ed={i:i,d:s.d.slice(),s:s.s,e:s.e};mhEditRender();
}
function mhEditRender(){
 var E=MH.ed;
 var h='<div class="mh"><span class="ic">⏰</span><div><h3>'+(E.i>=0?'修改時段':'加一個時段')+'</h3><small>哪幾天、幾點到幾點</small></div></div>'+
  '<label>哪幾天？</label><div class="dayr">'+MHD.map(function(n,k){var d=k+1;return'<button type="button" class="'+(E.d.indexOf(d)>=0?'on':'')+'" onclick="mhDay('+d+')">'+n+'</button>'}).join('')+'</div>'+
  '<div class="chips"><button type="button" onclick="MH.ed.d=[1,2,3,4,5];mhEditRender()">平日</button><button type="button" onclick="MH.ed.d=[6,7];mhEditRender()">週末</button><button type="button" onclick="MH.ed.d=[1,2,3,4,5,6,7];mhEditRender()">每天</button></div>'+
  '<label>幾點到幾點？（上下滑動選）</label><div class="wheels"><div class="wg"><small>開始</small><div class="wpair">'+wheel('sh',24,+E.s.slice(0,2),1)+'<span>:</span>'+wheel('sm',4,(+E.s.slice(3))/15,15)+'</div></div><div class="wdash">到</div><div class="wg"><small>結束</small><div class="wpair">'+wheel('eh',24,+E.e.slice(0,2),1)+'<span>:</span>'+wheel('em',4,(+E.e.slice(3))/15,15)+'</div></div></div>'+
  '<p class="mp" id="mhPrev" style="text-align:center;font-weight:700;color:#23503A"></p>'+
  '<div class="mf big"><button type="button" class="btn ol" onclick="mhTime()">取消</button><button type="button" class="btn" onclick="mhEditOk()">好</button></div>';
 modal(h);mhWheelInit();mhPrev();
}
function wheel(id,n,sel,step){var h='<div class="wheel" id="w_'+id+'" data-n="'+n+'" data-step="'+step+'" data-sel="'+sel+'"><div class="wpad"></div>';for(var k=0;k<n;k++){var v=k*step;h+='<div class="wi" data-k="'+k+'">'+(v<10?'0'+v:v)+'</div>'}return h+'<div class="wpad"></div></div>'}
var WIH=46;
function mhWheelInit(){
 [].forEach.call(document.querySelectorAll('.wheel'),function(w){
  var sel=+w.dataset.sel,t;
  w.scrollTop=sel*WIH;
  w.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(function(){var k=Math.max(0,Math.min(+w.dataset.n-1,Math.round(w.scrollTop/WIH)));w.dataset.sel=k;mhWheelMark(w);mhRead()},90);mhWheelMark(w)});
  [].forEach.call(w.querySelectorAll('.wi'),function(it){it.addEventListener('click',function(){w.scrollTo({top:(+it.dataset.k)*WIH,behavior:'smooth'})})});
  mhWheelMark(w);
 });
}
function mhWheelMark(w){var k=Math.round(w.scrollTop/WIH);[].forEach.call(w.querySelectorAll('.wi'),function(it){it.classList.toggle('sel',+it.dataset.k===k)})}
function mhRead(){
 function g(id){var w=document.getElementById('w_'+id);return w?+w.dataset.sel*+w.dataset.step:0}
 function p(n){return n<10?'0'+n:''+n}
 MH.ed.s=p(g('sh'))+':'+p(g('sm'));MH.ed.e=p(g('eh'))+':'+p(g('em'));mhPrev();
}
function mhPrev(){var E=MH.ed,el=document.getElementById('mhPrev');if(el)el.textContent=E.d.length?mhSlotText(E):'請至少選一天'}
function mhDay(d){var E=MH.ed,i=E.d.indexOf(d);if(i>=0)E.d.splice(i,1);else E.d.push(d);E.d.sort();mhEditRender()}
function mhEditOk(){
 var E=MH.ed;mhRead();
 if(!E.d.length){toast('請至少選一天');return}
 if(E.e<=E.s){toast('結束時間要比開始時間晚');return}
 var s={d:E.d.slice(),s:E.s,e:E.e};if(E.i>=0)MH.slots[E.i]=s;else MH.slots.push(s);mhTime();
}
function mhSave(){
 if(!MH.any&&!MH.slots.length){toast('加一個時段，或勾選「都可以」');return}
 mhSaveProfile({slots:MH.any?[]:MH.slots,time:MH.any?'都可以':MH.slots.map(mhSlotText).join('；')},'時段存好了');
}
/* ---- 想請人幫忙的事 ---- */
function mhWants(keep){
 if(!keep)mhLoad();
 var h='<div class="mh"><span class="ic">🙋</span><div><h3>想請人幫忙的事</h3><small>沒有也可以，之後隨時改</small></div></div><div class="chips big">';
 WANT_CH.concat(MH.wants.filter(function(w){return WANT_CH.indexOf(w)<0})).forEach(function(t){h+='<button type="button" class="'+(MH.wants.indexOf(t)>=0?'on':'')+'" onclick="tglIn(MH.wants,\''+t.replace(/'/g,'')+'\');mhWants2()">'+esc(t)+'</button>'});
 h+='</div><label for="mhOwn">想自己寫？</label><input id="mhOwn" class="bigin" maxlength="14" placeholder="例如：陪我去銀行外面等" onkeydown="if(event.key===\'Enter\'){var v=this.value.trim();if(v){tglIn(MH.wants,v);mhWants2()}}">'+
  '<div class="mf big"><button type="button" class="btn ol" onclick="menuHome()">取消</button><button type="button" class="btn" onclick="mhSaveProfile({wants:MH.wants.slice()},\'存好了\')">儲存</button></div>';
 modal(h);
}
function mhWants2(){var h=document.getElementById('mbox').scrollTop;mhWants(true);document.getElementById('mbox').scrollTop=h}
function mhSaveProfile(ch,msg){
 var prof=Object.assign({},S.reg||{},ch);delete prof.id;
 saveProfile(prof).then(function(ok){if(ok===false||(typeof WEB!=='undefined'&&WEB&&ok!==true)){toast('沒存成功，請再試一次');return}toast('✅ '+msg);if(S.reg)Object.assign(S.reg,ch);menuHome()}).catch(function(){toast('沒存成功，請再試一次')});
}
