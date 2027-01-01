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

/* 進場時先藏起自己的角色，等換成真正選的造型才出現（避免先閃一下預設人物） */
(function(){
 var shown=false,returning=false;
 try{returning=!!(tokGet()||(lsGet()&&lsGet().profile))}catch(e){}
 function reveal(){if(shown)return;shown=true;document.body.classList.remove('avWait')}
 var oa=window.applyAv;
 if(typeof oa==='function')window.applyAv=function(){var r=oa.apply(this,arguments);
  /* 新使用者：自己挑了角色之後才出現；老使用者：等載入自己的資料 */
  if(!returning&&typeof ONB!=='undefined'&&ONB&&S.av&&S.av.id)setTimeout(reveal,60);return r};
 var op=window.applyProfile;
 if(typeof op==='function')window.applyProfile=function(){var r=op.apply(this,arguments);setTimeout(reveal,120);return r};
 if(returning)setTimeout(reveal,8000);   /* 網路太慢時，最多等 8 秒 */
})();
