/* ============ 每日簽到：累積天數，家門口的植物慢慢長大（不連續也沒關係） ============ */
var CIK='xb_ci',CIQ=['慢慢來，比較快。','鄰居的一句問候，是今天最暖的事。','不會的事，問一聲就會了。','今天也辛苦了，喝杯熱茶吧。','一個人的小事，是另一個人的大忙。','笑一笑，巷子就亮一點。','走出門，就會遇到好事。','幫別人的時候，自己也在成長。','誰都有不會的，開口問就好。','好鄰居勝過遠親。','今天天氣好，去散散步吧。','一碗熱湯，暖了胃也暖了心。','記得多喝水。','謝謝，是最短的好話。','你在，巷子就更熱鬧。'];
function twDate(){try{var p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei'}).format(new Date());return p}catch(e){return new Date().toISOString().slice(0,10)}}
function ciGet(){try{return JSON.parse(localStorage.getItem(CIK)||'null')||{days:0,last:''}}catch(e){return{days:0,last:''}}}
function ciSet(o){try{localStorage.setItem(CIK,JSON.stringify(o))}catch(e){}}
function plantStage(d){return d>=30?5:d>=14?4:d>=7?3:d>=3?2:d>=1?1:0}
var PLANTN=['','小嫩芽','小花苗','一叢花','盛開的花叢','結果的小樹'];
function plantSVG(st,big){
 var g='<ellipse cx="50" cy="96" rx="30" ry="5" fill="rgba(20,70,40,.18)"/>',L='#5DB56F',D='#3E9A55',F=['#F6A5B5','#FFD45A','#FFFFFF'];
 function flower(x,y,r,c){return'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*.38)+'" fill="#FFB02E"/>'}
 if(st===0)return g;
 if(st===1)g+='<path d="M50 94 V74" stroke="'+D+'" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="42" cy="74" rx="9" ry="5" fill="'+L+'" transform="rotate(-25 42 74)"/><ellipse cx="58" cy="70" rx="9" ry="5" fill="'+L+'" transform="rotate(25 58 70)"/>';
 if(st===2){g+='<path d="M50 94 V62 M50 80 L38 70 M50 76 L62 66" stroke="'+D+'" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="36" cy="68" rx="9" ry="5" fill="'+L+'"/><ellipse cx="64" cy="64" rx="9" ry="5" fill="'+L+'"/>'+flower(50,58,8,F[0])}
 if(st===3){g+='<ellipse cx="50" cy="78" rx="30" ry="20" fill="'+L+'"/><ellipse cx="38" cy="72" rx="18" ry="14" fill="'+D+'" opacity=".5"/>'+flower(36,66,7,F[0])+flower(58,62,7,F[1])+flower(48,78,6,F[2])+flower(66,78,6,F[0])}
 if(st===4){g+='<ellipse cx="50" cy="72" rx="38" ry="26" fill="'+L+'"/><ellipse cx="34" cy="66" rx="22" ry="16" fill="'+D+'" opacity=".45"/>'+flower(28,62,8,F[0])+flower(50,52,8,F[1])+flower(70,62,8,F[0])+flower(40,78,7,F[2])+flower(62,80,7,F[1])+flower(20,80,6,F[1])+flower(80,78,6,F[2])}
 if(st===5){g+='<rect x="46" y="54" width="9" height="42" rx="4" fill="#9A6B43"/><ellipse cx="50" cy="40" rx="38" ry="32" fill="'+L+'"/><ellipse cx="36" cy="34" rx="20" ry="16" fill="'+D+'" opacity=".45"/>'+[[30,34],[52,24],[68,40],[42,52],[60,56]].map(function(p){return'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="6" fill="#F4883B"/><circle cx="'+(p[0]-2)+'" cy="'+(p[1]-2)+'" r="1.8" fill="#FFD3A0"/>'}).join('')+flower(22,62,6,F[0])+flower(78,64,6,F[1])}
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
  CIENT[id]=mkEnt('<div class="plant"><svg viewBox="0 0 100 100" width="'+w+'" height="'+w+'" style="overflow:visible">'+plantSVG(st)+'</svg></div>',h.x+140,h.y+14,w,w,'decor');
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
 ciSync();var c=ciGet(),today=twDate(),done=c.last===today,st=plantStage(c.days),nxt=[1,3,7,14,30].filter(function(x){return x>c.days})[0];
 var doy=Math.floor((Date.parse(today)||Date.now())/864e5),quote=CIQ[doy%CIQ.length];
 var wx=(typeof SKY!=='undefined'&&SKY.wxName)?'台中今天'+SKY.wxName+(SKY.temp!=null?'，'+SKY.temp+' 度':'')+'。':'';
 var h='<div class="mh"><span class="ic">🌱</span><div><h3>'+(done?'今天已經簽到了':'早安，今天也來了嗎？')+'</h3><small>'+(wx||'歡迎回到巷子')+'</small></div></div>'+
  '<div class="ciq">「'+quote+'」</div>'+
  '<div class="cip"><svg viewBox="0 0 100 100" width="96" height="96">'+plantSVG(Math.max(st,done?st:1))+'</svg><div><b>'+(st?PLANTN[st]:'還沒種下')+'</b><br><span>已經來了 <b>'+c.days+'</b> 天</span>'+(nxt?'<br><span class="sm">再 '+(nxt-c.days)+' 天，家門口的植物會長大</span>':'<br><span class="sm">已經長成一棵小樹 🎉</span>')+'</div></div>'+
  '<p class="mp" style="font-size:calc(14px*var(--u));color:#5d7a69">不用天天來，沒來也不會枯掉。簽到不影響路燈，路燈只有真的互相幫忙才會亮。</p>'+
  '<div class="mf big">'+(done?'<button type="button" class="btn" onclick="closeModal()">好</button>':'<button type="button" class="btn ol" onclick="closeModal()">先不用</button><button type="button" class="btn" onclick="ciDo()">🌱 簽到</button>')+'</div>';
 modal(h);
}
function ciDo(){
 var c=ciGet(),t=twDate();if(c.last!==t){c.days=Math.max(c.days,ciDaysOf(myId()))+1;c.last=t;ciSet(c);if(typeof wbOn==='function'&&wbOn())apiCall('checkin',{days:c.days,last:t}).then(function(){var m=DBX.residents&&DBX.residents[myId()];if(m){m.ciDays=c.days;m.ciLast=t}}).catch(function(){})}
 closeModal();plantPlace();
 var h=DBX.houses&&DBX.houses[myId()];
 toast('🌱 簽到完成！已經來了 '+c.days+' 天'+(plantStage(c.days)>plantStage(c.days-1)?'，植物長大了！':''));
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
