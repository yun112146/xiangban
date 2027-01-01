/* 移除：開場畫面左邊的陳阿姨（練習用 NPC）。保留資料結構，不影響其他程式 */
(function(){
 var n=0,t=setInterval(function(){
  n++;if(n>80){clearInterval(t);return}
  if(typeof NPCS==='undefined'||!NPCS.aunt||!NPCS.aunt.c||!NPCS.aunt.c.el||typeof G==='undefined'||!G.targets)return;
  clearInterval(t);
  NPCS.aunt.c.el.style.display='none';
  for(var i=G.targets.length-1;i>=0;i--)if(G.targets[i].id==='aunt')G.targets.splice(i,1);
 },300);
})();
