/* ============ 每日簽到：累積天數，家門口的植物慢慢長大（不連續也沒關係） ============ */
var CIK='xb_ci',CIQ=['慢慢來，比較快。','鄰居的一句問候，是今天最暖的事。','不會的事，問一聲就會了。','今天也辛苦了，喝杯熱茶吧。','一個人的小事，是另一個人的大忙。','笑一笑，巷子就亮一點。','走出門，就會遇到好事。','幫別人的時候，自己也在成長。','誰都有不會的，開口問就好。','好鄰居勝過遠親。','今天天氣好，去散散步吧。','一碗熱湯，暖了胃也暖了心。','記得多喝水。','謝謝，是最短的好話。','你在，巷子就更熱鬧。'];
function twDate(){try{var p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei'}).format(new Date());return p}catch(e){return new Date().toISOString().slice(0,10)}}
function ciGet(){try{return JSON.parse(localStorage.getItem(CIK)||'null')||{days:0,last:''}}catch(e){return{days:0,last:''}}}
function ciSet(o){try{localStorage.setItem(CIK,JSON.stringify(o))}catch(e){}}
function plantStage(d){return d>=30?5:d>=14?4:d>=7?3:d>=3?2:d>=1?1:0}
/* 種子的種類由居民代號決定（每個人固定、別人看到也一樣）。長到第 14 天才揭曉 */
var PKINDS=[{n:'橘子樹',f:'橘子'},{n:'櫻花樹',f:'櫻花'},{n:'向日葵',f:'向日葵'},{n:'玫瑰花叢',f:'玫瑰'},{n:'小番茄',f:'番茄'},{n:'桂花樹',f:'桂花'}];
function plantKind(id){var s=String(id||'me'),h=7;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h%PKINDS.length}
function plantName(st,kind){return st===0?'還沒種下':st===1?'小嫩芽':st===2?'長出葉子了':st===3?'長高了，還猜不出是什麼':PKINDS[kind].n}
function plantSVG(st,kind){
 var g='<ellipse cx="50" cy="96" rx="30" ry="5" fill="rgba(20,70,40,.18)"/>',L='#5DB56F',D='#3E9A55';
 function fl(x,y,r,c,ct){return'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*.38)+'" fill="'+(ct||'#FFB02E')+'"/>'}
 function trunk(h){return'<rect x="46" y="'+(96-h)+'" width="9" height="'+h+'" rx="4" fill="#9A6B43"/>'}
 function dots(pts,r,c,hl){return pts.map(function(p){return'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" fill="'+c+'"/>'+(hl?'<circle cx="'+(p[0]-r*.3)+'" cy="'+(p[1]-r*.3)+'" r="'+(r*.3)+'" fill="'+hl+'"/>':'')}).join('')}
 if(st===0)return g;
 if(st===1)return g+'<path d="M50 94 V74" stroke="'+D+'" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="42" cy="74" rx="9" ry="5" fill="'+L+'" transform="rotate(-25 42 74)"/><ellipse cx="58" cy="70" rx="9" ry="5" fill="'+L+'" transform="rotate(25 58 70)"/>';
 if(st===2)return g+'<path d="M50 94 V62 M50 80 L38 70 M50 76 L62 66" stroke="'+D+'" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="36" cy="68" rx="9" ry="5" fill="'+L+'"/><ellipse cx="64" cy="64" rx="9" ry="5" fill="'+L+'"/><ellipse cx="50" cy="58" rx="6" ry="9" fill="'+L+'"/>';
 if(st===3)return g+'<path d="M50 94 V50" stroke="'+D+'" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="66" rx="24" ry="16" fill="'+L+'"/><ellipse cx="36" cy="60" rx="14" ry="10" fill="'+D+'" opacity=".5"/><ellipse cx="66" cy="58" rx="12" ry="9" fill="'+L+'"/><ellipse cx="50" cy="42" rx="7" ry="10" fill="#CFE9A8" stroke="#9CCB6B" stroke-width="1"/><text x="50" y="47" text-anchor="middle" font-size="12" font-weight="700" fill="#8A6A20">?</text>';
 var s=st===5;
 if(kind===0){return s?g+trunk(42)+'<ellipse cx="50" cy="40" rx="38" ry="32" fill="'+L+'"/><ellipse cx="36" cy="34" rx="20" ry="16" fill="'+D+'" opacity=".45"/>'+dots([[30,34],[52,24],[68,40],[42,52],[60,56]],6,'#F4883B','#FFD3A0')
   :g+'<ellipse cx="50" cy="72" rx="38" ry="26" fill="'+L+'"/><ellipse cx="34" cy="66" rx="22" ry="16" fill="'+D+'" opacity=".45"/>'+fl(28,62,8,'#fff','#FFD45A')+fl(50,52,8,'#fff','#FFD45A')+fl(70,62,8,'#fff','#FFD45A')+fl(40,78,7,'#fff','#FFD45A')+fl(62,80,7,'#fff','#FFD45A')}
 if(kind===1){return s?g+trunk(40)+'<ellipse cx="50" cy="40" rx="42" ry="32" fill="#F8C8D6"/><ellipse cx="34" cy="34" rx="22" ry="16" fill="#F3A9BF" opacity=".55"/><ellipse cx="66" cy="44" rx="20" ry="14" fill="#FBD9E3"/>'+dots([[20,80],[34,88],[70,86],[82,76],[58,90]],3,'#F8C8D6')
   :g+trunk(34)+'<ellipse cx="50" cy="52" rx="30" ry="22" fill="#F8C8D6"/><ellipse cx="38" cy="48" rx="14" ry="10" fill="#F3A9BF" opacity=".55"/>'+dots([[30,62],[70,60]],3,'#FBD9E3')}
 if(kind===2){var hd=function(x,y,r){var p='';for(var i=0;i<10;i++){var a=i*36*Math.PI/180;p+='<ellipse cx="'+(x+Math.cos(a)*r*1.05).toFixed(1)+'" cy="'+(y+Math.sin(a)*r*1.05).toFixed(1)+'" rx="'+(r*.42)+'" ry="'+(r*.22)+'" fill="#FFCB2E" transform="rotate('+(i*36)+' '+(x+Math.cos(a)*r*1.05).toFixed(1)+' '+(y+Math.sin(a)*r*1.05).toFixed(1)+')"/>'}return p+'<circle cx="'+x+'" cy="'+y+'" r="'+(r*.62)+'" fill="#7A4A22"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*.3)+'" fill="#5A3416"/>'};
   return s?g+'<path d="M28 96 V46 M50 96 V30 M72 96 V44 M40 96 V62 M62 96 V60" stroke="'+D+'" stroke-width="4" fill="none"/><ellipse cx="34" cy="80" rx="10" ry="5" fill="'+L+'"/><ellipse cx="66" cy="78" rx="10" ry="5" fill="'+L+'"/>'+hd(28,42,13)+hd(50,26,15)+hd(72,40,13)+hd(40,60,10)+hd(62,58,10)
   :g+'<path d="M34 96 V52 M50 96 V42 M66 96 V54" stroke="'+D+'" stroke-width="4" fill="none"/><ellipse cx="40" cy="80" rx="10" ry="5" fill="'+L+'"/><ellipse cx="60" cy="78" rx="10" ry="5" fill="'+L+'"/>'+hd(34,48,11)+hd(50,38,12)+hd(66,50,11)}
 if(kind===3){return s?g+'<ellipse cx="50" cy="72" rx="40" ry="26" fill="'+D+'"/>'+dots([[24,60],[40,50],[58,48],[74,60],[32,76],[50,68],[68,76],[46,84]],8,'#E0334A','#FF8FA0')
   :g+'<ellipse cx="50" cy="74" rx="36" ry="22" fill="'+D+'"/>'+dots([[34,62],[58,58],[68,74],[44,80]],6,'#F06A7C','#FFB3BD')+'<ellipse cx="28" cy="74" rx="8" ry="5" fill="'+L+'"/>'}
 if(kind===4){return s?g+'<path d="M26 96 V20 M74 96 V24" stroke="#B58B57" stroke-width="3"/><path d="M50 96 V26" stroke="'+D+'" stroke-width="4"/><ellipse cx="50" cy="50" rx="34" ry="30" fill="'+L+'" opacity=".9"/>'+dots([[34,44],[58,38],[66,60],[40,66],[52,78],[30,80]],8,'#E8382B','#FF9A8F')
   :g+'<path d="M26 96 V30 M74 96 V34" stroke="#B58B57" stroke-width="3"/><ellipse cx="50" cy="64" rx="32" ry="26" fill="'+L+'"/>'+dots([[38,60],[60,52],[56,72]],6,'#9CCB6B')+fl(34,44,5,'#FFE066','#F4A300')+fl(64,42,5,'#FFE066','#F4A300')}
 if(kind===5){return s?g+trunk(40)+'<ellipse cx="50" cy="40" rx="38" ry="32" fill="'+L+'"/><ellipse cx="36" cy="34" rx="20" ry="16" fill="'+D+'" opacity=".45"/>'+dots([[22,30],[34,20],[52,14],[68,24],[78,38],[26,48],[42,34],[58,40],[70,52],[48,54],[34,60],[64,30]],3.6,'#FFC93A')+dots([[24,82],[40,90],[62,88],[78,80]],2.4,'#FFC93A')
   :g+trunk(34)+'<ellipse cx="50" cy="52" rx="30" ry="22" fill="'+L+'"/>'+dots([[36,46],[54,40],[66,54],[44,60]],3.4,'#FFC93A')}
 return g;
}
var CIENT={};
function ciDaysOf(id){
 var r=DBX.residents&&DBX.residents[id],cd=r&&r.ciDays|0;
 if(id===myId()){var l=ciGet().days|0;return Math.max(l,cd)}
 return cd;
}
function plantPlace(){
 Object.keys(CIENT).forEach(function(k){CIENT[k].remove()});CIENT={};
 Object.keys(DBX.houses||{}).forEach(function(id){
  var h=DBX.houses[id],st=plantStage(ciDaysOf(id));if(!st)return;
  var sc=[0,.5,.62,.78,.95,1.2][st],w=Math.round(100*sc);
  CIENT[id]=mkEnt('<div class="plant"><svg viewBox="0 0 100 100" width="'+w+'" height="'+w+'" style="overflow:visible">'+plantSVG(st,plantKind(id))+'</svg></div>',h.x+140,h.y+14,w,w,'decor');
 });
}
/* 雲端同步：取兩邊較大的天數；本機比雲端多就推上去 */
function ciSync(){
 if(typeof wbOn!=='function'||!wbOn()||!DBX.residents)return;
 var me=DBX.residents[myId()];if(!me)return;
 var c=ciGet(),cd=me.ciDays|0;
 if(cd>c.days){c.days=cd;if((me.ciLast||'')>c.last)c.last=me.ciLast;ciSet(c);plantPlace()}
 else if(c.days>cd&&!CISYNC){CISYNC=1;apiCall('checkin',{days:c.days,last:c.last}).then(function(){me.ciDays=c.days;me.ciLast=c.last}).catch(function(){}).then(function(){CISYNC=0})}
}
var CISYNC=0;
function ciOpen(auto){
 ciSync();var c=ciGet(),today=twDate(),done=c.last===today,st=plantStage(c.days),kd=plantKind(myId()),nxt=[1,3,7,14,30].filter(function(x){return x>c.days})[0];
 var doy=Math.floor((Date.parse(today)||Date.now())/864e5),quote=CIQ[doy%CIQ.length];
 var wx=(typeof SKY!=='undefined'&&SKY.wxName)?'台中今天'+SKY.wxName+(SKY.temp!=null?'，'+SKY.temp+' 度':'')+'。':'';
 var hint=st>=4?'已經知道了，它是'+PKINDS[kd].n+(st<5?'　再澆 '+(30-c.days)+' 天，會結出滿滿的':' 🎉'):st===0?'今天澆第一次水，看看會長出什麼':'不知道會長出什麼　再澆 '+(14-c.days)+' 天就揭曉';
 var h='<div class="mh"><span class="ic">💧</span><div><h3>'+(done?'今天已經澆過水了':'今天也來澆水嗎？')+'</h3><small>'+(wx||'歡迎回到巷子')+'</small></div></div>'+
  '<div class="ciq">「'+quote+'」</div>'+
  '<div class="cip"><svg viewBox="0 0 100 100" width="96" height="96">'+plantSVG(Math.max(st,done?st:1),kd)+'</svg><div><b>'+plantName(st,kd)+'</b><br><span>已經澆了 <b>'+c.days+'</b> 天水</span><br><span class="sm">'+hint+'</span></div></div>'+
  '<p class="mp" style="font-size:calc(14px*var(--u));color:#5d7a69">'+(done?'明天再來澆水，它會繼續長大。':'不用天天來，沒來它也不會枯掉。')+'澆水不影響路燈，路燈只有真的互相幫忙才會亮。</p>'+
  '<div class="mf big">'+(done?'<button type="button" class="btn" onclick="closeModal()">好</button>':'<button type="button" class="btn ol" onclick="closeModal()">先不用</button><button type="button" class="btn" onclick="ciDo()">💧 澆水</button>')+'</div>';
 modal(h);
}
function ciDo(){
 var c=ciGet(),t=twDate();if(c.last!==t){c.days=Math.max(c.days,ciDaysOf(myId()))+1;c.last=t;ciSet(c);if(typeof wbOn==='function'&&wbOn())apiCall('checkin',{days:c.days,last:t}).then(function(){var m=DBX.residents&&DBX.residents[myId()];if(m){m.ciDays=c.days;m.ciLast=t}}).catch(function(){})}
 closeModal();plantPlace();
 var h=DBX.houses&&DBX.houses[myId()];
 var ns=plantStage(c.days),os=plantStage(c.days-1);toast(ns===4&&os<4?'🎉 揭曉了！它長成了「'+PKINDS[plantKind(myId())].n+'」':'💧 澆水完成，已經澆了 '+c.days+' 天水'+(ns>os?'，它長大了！':''));
 if(h&&G.player&&!G.busy){cam.focus=[h.x+60,h.y];setTimeout(function(){cam.focus=null},2600)}
}
(function(){
 var _rr=renderResidents;renderResidents=function(){var r=_rr.apply(this,arguments);setTimeout(function(){ciSync();plantPlace()},50);return r};
 var tries=0,t=setInterval(function(){
  tries++;if(tries>120){clearInterval(t);return}
  if(!(S.reg||DBX.uid)||DL||modalOpen||G.busy||(typeof ONB!=='undefined'&&ONB))return;
  var sh=false;try{sh=sessionStorage.getItem('xb_ci_shown')==='1'}catch(e){}
  clearInterval(t);if(sh)return;if(ciGet().last===twDate())return;
  try{sessionStorage.setItem('xb_ci_shown','1')}catch(e){}
  setTimeout(function(){if(!modalOpen&&!DL)ciOpen(true)},1200);
 },1500);
})();
