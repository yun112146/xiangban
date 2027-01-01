/* 開場畫面（巷伴 logo）播放時，先把場景裡的人物藏起來，畫面比較乾淨 */
(function(){
 var el=document.getElementById('intro');if(!el)return;
 document.body.classList.add('introOn');
 function check(){var gone=el.style.display==='none'||el.classList.contains('out');if(gone)document.body.classList.remove('introOn');else document.body.classList.add('introOn')}
 new MutationObserver(check).observe(el,{attributes:true,attributeFilter:['class','style']});
 setTimeout(function(){if(el.style.display==='none')document.body.classList.remove('introOn')},100);
})();

/* 陳阿姨（練習用）整個移除：看不到、也點不到 */
(function(){
 var n=0,t=setInterval(function(){
  n++;if(n>80){clearInterval(t);return}
  if(typeof NPCS==='undefined'||!NPCS.aunt||!NPCS.aunt.c||typeof G==='undefined'||!G.targets)return;
  clearInterval(t);
  for(var i=G.targets.length-1;i>=0;i--)if(G.targets[i].id==='aunt')G.targets.splice(i,1);
 },300);
})();
