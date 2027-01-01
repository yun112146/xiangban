/* ============ 迷霧地圖：巷子越亮，霧散得越遠，地點一個一個解鎖 ============ */
var POIEMO={busstop:'🚌',breakfast:'🥞',store:'🏪',bakery:'🥐',market:'🥬',temple:'⛩️',park:'🌳',library:'📚',school:'🏫',centre:'🏠',garden:'🥕',field:'🌾'};
var MAPW=[-900,2700],MAPH=[-650,1750];
function mapPct(x,y){return[(x-MAPW[0])/(MAPW[1]-MAPW[0])*100,(y-MAPH[0])/(MAPH[1]-MAPH[0])*100]}
function mapPin(emo,name,x,y,cls,click,sub){
 var q=mapPct(x,y);
 return'<button type="button" class="mpin '+cls+'" style="left:'+q[0].toFixed(2)+'%;top:'+q[1].toFixed(2)+'%"'+(click?' onclick="'+click+'"':' disabled')+'><i>'+emo+'</i>'+(name?'<span>'+name+(sub?'<small>'+sub+'</small>':'')+'</span>':'')+'</button>';
}
function menuMap(){
 var n=litCount(),tot=LAMPS.length,W=MAPW[1]-MAPW[0],H=MAPH[1]-MAPH[0];
 function X(x){return(x-MAPW[0])/W*1000}function Y(y){return(y-MAPH[0])/H*1250}
 var holes='';
 for(var i=0;i<n;i++){var L=LAMPS[i];holes+='<circle cx="'+X(L.x).toFixed(0)+'" cy="'+Y(L.y).toFixed(0)+'" r="150" fill="#000"/>'}
 POIS.forEach(function(p){if(n>=p.unlock)holes+='<circle cx="'+X(p.x).toFixed(0)+'" cy="'+Y(p.y).toFixed(0)+'" r="110" fill="#000"/>'});
 var svg='<svg viewBox="0 0 1000 1250" preserveAspectRatio="none"><defs><filter id="fb"><feGaussianBlur stdDeviation="22"/></filter>'+
  '<mask id="fm"><rect width="1000" height="1250" fill="#fff"/><g filter="url(#fb)">'+holes+'</g></mask></defs>'+
  '<rect width="1000" height="1250" fill="#DDF0DF"/>'+
  '<rect x="'+X(-900)+'" y="'+Y(1040)+'" width="1000" height="56" fill="#F1EBDD"/><rect x="'+X(620)+'" y="0" width="64" height="1250" fill="#F1EBDD"/>'+
  '<rect width="1000" height="1250" fill="#9FB0A9" mask="url(#fm)"/><rect width="1000" height="1250" fill="#fff" opacity=".2" mask="url(#fm)"/></svg>';
 var pins='',next=null;
 POIS.forEach(function(p){if(n<p.unlock&&(!next||p.unlock<next.unlock))next=p});
 [['office','🏛️','里辦公處',1030,300]].forEach(function(o){
  var t=null;for(var i=0;i<G.targets.length;i++)if(G.targets[i].id===o[0])t=G.targets[i];
  if(t&&t.stand)pins+=mapPin(o[1],o[2],t.stand[0],t.stand[1]-60,'on','closeModal();goTo(\''+o[0]+'\')')});
 POIS.forEach(function(p){
  var ok=n>=p.unlock,nm=POIINFO[p.id][0];
  pins+=ok?mapPin(POIEMO[p.id]||'📍',nm,p.x,p.y,'on','closeModal();goTo(\'poi:'+p.id+'\')'):(next&&next.id===p.id?mapPin('🔒',nm,p.x,p.y,'lock nx',null,'再亮 '+(p.unlock-n)+' 盞'):mapPin('🔒','',p.x,p.y,'lock',null,''));
 });
 var h=DBX.houses,hs='';Object.keys(h).forEach(function(id){var q=mapPct(h[id].x,h[id].y),me=id===(typeof myId==='function'?myId():'');hs+='<b class="mh1'+(me?' me':'')+'" style="left:'+q[0].toFixed(2)+'%;top:'+q[1].toFixed(2)+'%"'+(me?'><em>我家</em>':'>')+'</b>'});
 var P=G.player,you='';if(P&&P.x!=null){var q=mapPct(P.x,P.y);you='<u class="you" style="left:'+q[0].toFixed(2)+'%;top:'+q[1].toFixed(2)+'%">你</u>'}
 modal('<h2 class="mh">🗺️ 巷子地圖</h2><p class="mp" style="margin:0 0 8px">已亮 <b>'+n+'</b>／'+tot+' 盞燈'+(next?'，再亮 <b>'+(next.unlock-n)+'</b> 盞就能去「'+POIINFO[next.id][0]+'」':'，整條巷子都開放了 ✨')+'</p>'+
  '<div class="fogmap">'+svg+hs+pins+you+'</div><p class="mp" style="margin:8px 0 0;font-size:calc(14px*var(--u));color:#5d7a69">點亮著的地點，就會走過去。每一次真的互相幫忙，霧就散開一點。</p>'+menuBack());
}
