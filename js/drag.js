/* ============ 用手指滑動來移動角色（像虛擬搖桿）；點一下仍然是走到那裡 ============ */
(function(){
 var D={on:false,down:false,id:null,sx:0,sy:0,cx:0,cy:0,iv:0,ring:null,knob:null,justDragged:false},TH=16,MAXR=70;
 function vp(){return document.getElementById('vp')}
 function mk(){
  var r=document.createElement('div');r.className='joyRing';var k=document.createElement('div');k.className='joyKnob';r.appendChild(k);document.body.appendChild(r);D.ring=r;D.knob=k;
 }
 function rm(){if(D.ring){D.ring.remove();D.ring=D.knob=null}}
 function stop(){
  clearInterval(D.iv);D.iv=0;
  if(D.on&&window.G&&G.player){G.player.path=[];G.player.onArrive=null}
  D.on=false;D.down=false;D.id=null;rm();
  if(D.justDragged)setTimeout(function(){D.justDragged=false},80);
 }
 function step(){
  if(!D.on||G.busy||typeof modalOpen!=='undefined'&&modalOpen){stop();return}
  var P=G.player;if(!P)return;
  var dx=D.cx-D.sx,dy=D.cy-D.sy,m=Math.hypot(dx,dy);
  if(m<TH)return;
  var ux=dx/m,uy=dy/m,k=Math.min(1,m/MAXR);
  /* 螢幕方向 → 世界方向（螢幕 y 被壓扁 ISO.K 倍） */
  var wx=ux/cam.s,wy=uy/(cam.s*ISO.K),wm=Math.hypot(wx,wy);wx/=wm;wy/=wm;
  var dist=70+k*110;
  var tx=Math.max(-860,Math.min(W-OFX-40,P.x+wx*dist)),ty=Math.max(-610,Math.min(H-OFY-40,P.y+wy*dist));
  if(Math.hypot(tx-P.x,ty-P.y)<12)return;
  walkChar(P,tx,ty,null);
  if(D.knob){var kk=Math.min(m,MAXR);D.knob.style.transform='translate('+(ux*kk)+'px,'+(uy*kk)+'px)'}
 }
 function init(){
  var v=vp();if(!v||!window.G)return false;
  v.addEventListener('pointerdown',function(e){
   if(e.pointerType==='mouse'&&e.button!==0)return;
   if(G.busy||(typeof modalOpen!=='undefined'&&modalOpen))return;
   if(e.target.closest&&e.target.closest('#hud,#mbtn,.ctl,button'))return;
   D.down=true;D.id=e.pointerId;D.sx=D.cx=e.clientX;D.sy=D.cy=e.clientY;D.on=false;
  },true);
  window.addEventListener('pointermove',function(e){
   if(!D.down||e.pointerId!==D.id)return;
   D.cx=e.clientX;D.cy=e.clientY;
   if(!D.on&&Math.hypot(D.cx-D.sx,D.cy-D.sy)>TH+6){
    /* 一開始按在人物或地點上就不當成搖桿（保留點選） */
    var hit=null;try{hit=hitTarget({clientX:D.sx,clientY:D.sy})}catch(_){}
    if(hit){D.down=false;return}
    D.on=true;D.justDragged=true;mk();
    D.ring.style.left=D.sx+'px';D.ring.style.top=D.sy+'px';
    if(typeof S!=='undefined'&&!S.hintShown){S.hintShown=true;var h=document.getElementById('hint');if(h)h.classList.add('off')}
    D.iv=setInterval(step,140);step();
   }
  },{passive:true});
  ['pointerup','pointercancel'].forEach(function(n){window.addEventListener(n,function(e){if(e.pointerId===D.id)stop()})});
  document.addEventListener('click',function(e){if(D.justDragged){e.stopPropagation();e.preventDefault();D.justDragged=false}},true);
  return true;
 }
 var n=0,t=setInterval(function(){n++;if(init()||n>60)clearInterval(t)},300);
})();

/* ============ 電腦鍵盤：方向鍵或 WASD 移動角色 ============ */
(function(){
 var K={},iv=0,map={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',w:'u',s:'d',a:'l',d:'r',W:'u',S:'d',A:'l',D:'r'};
 function typing(e){var t=e.target;return t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable)}
 function step(){
  var P=window.G&&G.player;if(!P)return;
  if(G.busy||(typeof modalOpen!=='undefined'&&modalOpen)){return}
  var sx=(K.r?1:0)-(K.l?1:0),sy=(K.d?1:0)-(K.u?1:0);if(!sx&&!sy)return;
  var m=Math.hypot(sx,sy),wx=sx/m/cam.s,wy=sy/m/(cam.s*ISO.K),wm=Math.hypot(wx,wy);wx/=wm;wy/=wm;
  var tx=Math.max(-860,Math.min(W-OFX-40,P.x+wx*110)),ty=Math.max(-610,Math.min(H-OFY-40,P.y+wy*110));
  walkChar(P,tx,ty,null);
  if(typeof S!=='undefined'&&!S.hintShown){S.hintShown=true;var h=document.getElementById('hint');if(h)h.classList.add('off')}
 }
 window.addEventListener('keydown',function(e){
  var k=map[e.key];if(!k||typing(e)||e.ctrlKey||e.metaKey||e.altKey)return;
  if(window.G&&!G.busy&&!(typeof modalOpen!=='undefined'&&modalOpen))e.preventDefault();
  if(!K[k]){K[k]=1;if(!iv){iv=setInterval(step,120);step()}}
 },true);
 window.addEventListener('keyup',function(e){
  var k=map[e.key];if(!k)return;K[k]=0;
  if(!K.u&&!K.d&&!K.l&&!K.r){clearInterval(iv);iv=0;if(window.G&&G.player){G.player.path=[];G.player.onArrive=null}}
 });
 window.addEventListener('blur',function(){K={};clearInterval(iv);iv=0});
})();
