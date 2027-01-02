/* ============ 互助完成 → 巷子亮一盞燈（全社區共用同一個數字） ============
   只有公佈欄上「真人紙條」按下「事情完成了」才會亮；新手練習、示範都不算。 */
var LAMPSEEN='xb_lamps_seen';
function lampSeenGet(){try{var v=localStorage.getItem(LAMPSEEN);return v==null?null:parseInt(v,10)||0}catch(e){return null}}
function lampSeenSet(n){try{localStorage.setItem(LAMPSEEN,String(n))}catch(e){}}
function lampCheck(n){
 n=n|0;var seen=lampSeenGet();
 if(seen===null||seen>n){S.lights=n;lampSeenSet(n);if(typeof applyLamps==='function')applyLamps(false);if(typeof updateHUD==='function')updateHUD();return}
 if(n>seen){
  var add=Math.min(3,n-seen);S.lights=n-add;lampSeenSet(n);
  if(typeof applyLamps==='function')applyLamps(false);
  for(var i=0;i<add;i++)(function(i){setTimeout(function(){lightNext(true)},i*4200)})(i);
 }else if((S.lights||0)!==n){S.lights=n;if(typeof applyLamps==='function')applyLamps(false)}
}
function lampPull(){
 if(typeof wbOn!=='function'||!wbOn())return;
 apiCall('lamp_count',{}).then(function(j){lampCheck(j&&j.n||0)}).catch(function(){});
}
(function(){
 var _wc=wbClose;
 wbClose=function(id,remove){_wc(id,remove);if(!remove){setTimeout(lampPull,1800);setTimeout(lampPull,4500)}};
 var tries=0,t=setInterval(function(){
  tries++;
  if(typeof wbOn==='function'&&wbOn()){clearInterval(t);lampPull();setInterval(function(){if(!document.hidden)lampPull()},120000);document.addEventListener('visibilitychange',function(){if(!document.hidden)lampPull()})}
  else if(tries>60)clearInterval(t);
 },2000);
})();
