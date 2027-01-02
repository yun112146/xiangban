/* ============ 感謝卡：互助完成後，寫一句話謝謝幫忙的人；雙方的家各亮一盞小燈 ============ */
var THX={list:[],loaded:false,ask:null,to:0,text:''};
var THXCH=['謝謝你，幫了我大忙','你好細心，學到很多','下次還想請你幫忙','有你在真好'];
function thxOn(){return typeof wbOn==='function'&&wbOn()}
function thxAsk(p){
 THX.ask=p;THX.to=0;THX.text=THXCH[0];thxRender();
}
function thxRender(){
 var p=THX.ask;if(!p)return;var R=p.resp||[],r=R[THX.to]||R[0];
 var h='<div class="mh"><span class="ic">🎉</span><div><h3>互助完成了！</h3><small>巷子又亮了一盞燈</small></div></div>';
 h+='<p class="mp">寫一句話，謝謝幫忙的人。對方會收到一張感謝卡，你們的家門口也會各亮一盞小燈。</p>';
 if(R.length>1){h+='<label>謝謝哪一位？</label><div class="chips big">'+R.map(function(x,i){return'<button type="button" class="'+(THX.to===i?'on':'')+'" onclick="THX.to='+i+';thxRender()">'+esc(x.name)+'</button>'}).join('')+'</div>'}
 else h+='<div class="card"><h4>💌 給 '+esc(r.name)+'</h4></div>';
 h+='<label>想說的話</label><div class="chips big">'+THXCH.map(function(t){return'<button type="button" class="'+(THX.text===t?'on':'')+'" onclick="THX.text=this.textContent;thxRender()">'+t+'</button>'}).join('')+'</div>';
 h+='<input id="thxIn" class="bigin" maxlength="30" value="'+esc(THX.text)+'" placeholder="或自己寫一句" oninput="THX.text=this.value"><div class="mf big"><button type="button" class="btn ol" onclick="thxSkip()">先不用</button><button type="button" class="btn" onclick="thxSend()">💌 寄出</button></div>';
 modal(h);
}
function thxSkip(){THX.ask=null;closeModal();setTimeout(lampPull,500)}
function thxSend(){
 var p=THX.ask;if(!p)return;var r=(p.resp||[])[THX.to]||p.resp[0],t=(THX.text||'').trim();
 if(!t){toast('寫一句話再寄出');return}
 apiCall('thanks_send',{post:p.id,to:r.rid,text:t}).then(function(){
  THX.ask=null;closeModal();toast('💌 感謝卡寄出了');setTimeout(function(){lampPull();thxPull(true)},700);
 }).catch(function(e){if(!webAuthFail(e))toast('沒寄成功，請再試一次')});
}
/* 收到的感謝卡 + 家門口的小燈 */
function thxPull(quiet){
 if(!thxOn())return;
 apiCall('thanks_list',{}).then(function(j){
  THX.list=j.items||[];THX.loaded=true;
  var cnt={};THX.list.forEach(function(t){cnt[t.to]=(cnt[t.to]||0)+1;cnt[t.from]=(cnt[t.from]||0)+1});
  var changed=false;
  Object.keys(DBX.residents||{}).forEach(function(id){var r=DBX.residents[id];if(r&&(r.lamps|0)!==(cnt[id]|0)){r.lamps=cnt[id]|0;changed=true}});
  if(changed&&typeof renderResidents==='function')renderResidents();
  var me=myId(),mine=THX.list.filter(function(t){return t.to===me}).length,k='xb_thx_seen_'+me,seen=null;
  try{seen=localStorage.getItem(k)}catch(e){}
  if(seen===null){try{localStorage.setItem(k,String(mine))}catch(e){}}
  else if(mine>(parseInt(seen,10)||0)&&!quiet){toast('💌 你收到一張感謝卡！到「我的家」看看');try{localStorage.setItem(k,String(mine))}catch(e){}}
 }).catch(function(){});
}
function thxHTML(rid){
 var L=(THX.list||[]).filter(function(t){return t.to===rid}).sort(function(a,b){return b.ts-a.ts}).slice(0,6);
 if(!L.length)return'';
 return'<label>💌 收到的感謝卡</label>'+L.map(function(t){return'<div class="vmi"><b>'+esc(t.fromName)+'</b>：'+esc(t.text)+'</div>'}).join('');
}
(function(){
 /* 按下「事情完成了」：先問要不要寫感謝卡，再讓燈亮 */
 var _wc2=wbClose;
 wbClose=function(id,remove){
  var p=(WB.posts||[]).filter(function(x){return x.id===id})[0];
  if(!remove&&p&&p.resp&&p.resp.length&&p.resp[0].rid){WB.thanksPending=p}
  _wc2(id,remove);
 };
 var _wbr=wbBoardRender;
 wbBoardRender=function(){
  if(WB.thanksPending){var p=WB.thanksPending;WB.thanksPending=null;thxAsk(p);return}
  _wbr();
 };
 var t=setInterval(function(){if(thxOn()){clearInterval(t);thxPull();setInterval(function(){if(!document.hidden)thxPull()},150000)}},2500);
})();
