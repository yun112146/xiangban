/* ============ 紙娃娃換裝（自己搭配）============
   底圖 + 髮型／帽子／上衣／褲子／配件 層層疊起來，再依膚色、髮色、衣服顏色上色。
   只存「選了什麼」(spec)，圖在手機上現場合成。 */
IMG.pd={u:'assets/pd/default.webp',w:450,h:915};
IMG.pdbase={u:'assets/pdbase.webp',w:750,h:1000};
var PD={man:null,items:{},imgs:{},cache:{},busy:{},CROP:[150,30,450,915],HEADY:384,
 SPEC0:{h:'hair1',hat:null,t:'top_tee',p:'pants_jeans',sh:'acc_shoes',a:[],sk:null,hc:null,tc:'#7bb86f',cc:null},
 CATS:[['hair','髮型','💇'],['hat','帽子','🧢'],['top','上衣','👕'],['pants','褲子','👖'],['shoes','鞋子','👟'],['acc','配件','👓'],['skin','膚色','🎨']]};
PD.cur=Object.assign({},PD.SPEC0);
function pdLoad(cb){
 if(PD.man){cb&&cb();return}
 if(PD.loading){PD.loading.push(cb);return}PD.loading=[cb];
 fetch('assets/pd/pd.json').then(function(r){return r.json()}).then(function(m){
  PD.man=m;var n=m.items.length+1,done=function(){if(--n===0){var q=PD.loading;PD.loading=null;q.forEach(function(f){f&&f()})}};
  m.items.forEach(function(it){PD.items[it.id]=it;var im=new Image();im.onload=done;im.onerror=done;im.src='assets/pd/'+it.file;PD.imgs[it.id]=im});
  var b=new Image();b.onload=done;b.onerror=done;b.src='assets/pdbase.webp';PD.imgs.base=b;loadRC('pdbase');
 }).catch(function(){PD.loading=null});
}
function pdAcc(s){return [].concat(s.a||[]).filter(Boolean)}
function pdKey(s){return [s.h,s.hat,s.t,s.p,s.sh,pdAcc(s).join('+'),s.sk,s.hc,s.tc,s.cc].join('|')}
/* 上色：保留原本的明暗，只換顏色 */
function pdTinted(id,hex){
 var k='t|'+id+'|'+hex;if(PD.cache[k])return PD.cache[k];
 var im=PD.imgs[id],c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;var x=c.getContext('2d');x.drawImage(im,0,0);
 var d=x.getImageData(0,0,c.width,c.height),p=d.data,col=[1,3,5].map(function(i){return parseInt(hex.substr(i,2),16)}),sum=0,n=0;
 for(var i=0;i<p.length;i+=4){if(p[i+3]>200){sum+=p[i]*.3+p[i+1]*.59+p[i+2]*.11;n++}}
 var avg=Math.max((sum/Math.max(n,1)),40);
 for(var j=0;j<p.length;j+=4){if(p[j+3]<8)continue;var l=(p[j]*.3+p[j+1]*.59+p[j+2]*.11)/avg;l=l>1.5?1.5:l;for(var q=0;q<3;q++){var v=col[q]*l;p[j+q]=v>255?255:v}}
 x.putImageData(d,0,0);return PD.cache[k]=c;
}
function pdLayer(id,tintHex){var it=PD.items[id];if(!it)return null;var src=tintHex&&it.tint?pdTinted(id,tintHex):PD.imgs[id];
 if(!it.hollow)return src;
 var k='h|'+id+'|'+(tintHex&&it.tint?tintHex:'');if(PD.cache[k])return PD.cache[k];
 var w=src.naturalWidth||src.width,h=src.naturalHeight||src.height,c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');x.drawImage(src,0,0);
 x.globalCompositeOperation='destination-out';x.beginPath();it.hollow.forEach(function(q,i){var px=q[0]-it.x,py=q[1]-it.y;i?x.lineTo(px,py):x.moveTo(px,py)});x.closePath();x.fill();
 return PD.cache[k]=c}
/* 合成：同步，需先 pdLoad 完成且（若有換膚色）膚色底圖已備好 */
function pdCompose(s){
 var key=pdKey(s);if(PD.cache[key])return PD.cache[key];
 var base=PD.imgs.base,sk=s.sk&&RC.pdbase&&RC.pdbase.ready?PD.skinImg(s.sk):null;
 if(s.sk&&!sk)return null;
 var B=sk||base,W=750,H=1000,HY=PD.HEADY;
 var body=document.createElement('canvas');body.width=W;body.height=H;var bx=body.getContext('2d');bx.drawImage(B,0,0);
 var top=s.t&&PD.items[s.t]?pdLayer(s.t,s.tc):null,ti=top&&PD.items[s.t];
 if(top){bx.save();bx.beginPath();bx.rect(0,HY,W,H);bx.clip();bx.globalCompositeOperation='destination-out';
  for(var dx=-2;dx<=2;dx+=2)for(var dy=-2;dy<=2;dy+=2)bx.drawImage(top,ti.x+dx,ti.y+dy);bx.restore();
  bx.clearRect(ti.x-16,HY,375-45-(ti.x-16),ti.y+10-HY);bx.clearRect(375+45,HY,ti.x+ti.w+16-(375+45),ti.y+10-HY); /* 肩膀尖角 */
  if(ti.span){ /* 長袖：把衣服範圍內每一列的身體（含手臂）整段清掉，手只留在袖口下面 */
   var tc=document.createElement('canvas');tc.width=ti.w+2;tc.height=ti.h+2;var tx=tc.getContext('2d');tx.drawImage(top,0,0);var td=tx.getImageData(0,0,tc.width,tc.height).data;
   var RM=[],RX=[];for(var yy=0;yy<ti.h;yy++){var mn=-1,mx=-1;for(var xx=0;xx<ti.w;xx++){if(td[(yy*tc.width+xx)*4+3]>40){if(mn<0)mn=xx;mx=xx}}RM[yy]=mn;RX[yy]=mx}
   for(var yy=0;yy<ti.h;yy++){var ay=ti.y+yy;if(RM[yy]<0)continue;var mn=RM[yy],mx=RX[yy];
    for(var k=1;k<=60&&yy+k<ti.h;k++){if(RM[yy+k]>=0){mn=Math.min(mn,RM[yy+k]);mx=Math.max(mx,RX[yy+k])}}
    if(ay<HY)continue;bx.clearRect(ti.x+mn-16,ay,mx-mn+33,1)}}
  bx.save();bx.beginPath();bx.rect(330,HY,90,30);bx.clip();bx.drawImage(B,0,0);bx.restore()} /* 脖子要留著，不然會斷頭 */
 pdAcc(s).forEach(function(id){var it=PD.items[id];if(it&&it.hideBody){var q=it.hideBody;bx.clearRect(q[0],q[1],q[2],q[3])}});
 var cv=document.createElement('canvas');cv.width=W;cv.height=H;var x=cv.getContext('2d');
 x.drawImage(body,0,0);
 var L=function(id,col){var it=PD.items[id];if(!it)return;if(it.clipTop){x.save();x.beginPath();x.rect(0,it.clipTop,W,H);x.clip();x.drawImage(pdLayer(id,col),it.x,it.y);x.restore()}else x.drawImage(pdLayer(id,col),it.x,it.y)};
 if(ti&&ti.hollow){ /* 領口裡面看得到脖子：用底圖脖子往下延伸，放在衣服後面 */
  x.drawImage(B,334,386,82,6,334,384,82,70);var g=x.createLinearGradient(0,384,0,402);g.addColorStop(0,'rgba(120,52,44,.14)');g.addColorStop(1,'rgba(120,52,44,0)');x.fillStyle=g;x.fillRect(334,384,82,18)}
 var list=[];if(s.sh)list.push([s.sh,null]);if(s.p&&!(s.t&&PD.items[s.t]&&PD.items[s.t].dress))list.push([s.p,null]);if(s.t)list.push([s.t,s.tc]);
 var hatIt=s.hat&&PD.items[s.hat];
 if(hatIt)list.push([s.hat,s.cc]);else if(s.h)list.push([s.h,s.hc]);
 pdAcc(s).forEach(function(id){list.push([id,null])});
 list.sort(function(a,b){return (PD.items[a[0]]||{z:0}).z-(PD.items[b[0]]||{z:0})});
 list.forEach(function(q){var it=PD.items[q[0]];if(it&&it.z<3)L(q[0],q[1])});
 var hc=hatIt&&hatIt.cut||0;x.save();x.beginPath();x.rect(0,hc,W,HY-hc);x.clip();x.drawImage(B,0,0);x.restore();
 if(hatIt&&s.h&&PD.items[s.h]){ /* 帽子底下的頭髮：只露出帽簷下面的部分 */
  var hi=PD.items[s.h],ht=hatIt.hairTop||hatIt.y+hatIt.h,tc2=document.createElement('canvas');tc2.width=W;tc2.height=H;var tg=tc2.getContext('2d');
  tg.drawImage(pdLayer(s.h,s.hc),hi.x,hi.y);tg.clearRect(312,0,126,342);tg.globalCompositeOperation='destination-in';var gr=tg.createLinearGradient(0,ht,0,ht+22);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,1)');tg.fillStyle=gr;tg.fillRect(0,0,W,H);x.drawImage(tc2,0,0)}
 list.forEach(function(q){var it=PD.items[q[0]];if(it&&it.z>=3)L(q[0],q[1])});
 var C=PD.CROP,o=document.createElement('canvas');o.width=C[2];o.height=C[3];o.getContext('2d').drawImage(cv,-C[0],-C[1]);
 return PD.cache[key]=o.toDataURL('image/png');
}
PD.skinImg=function(hex){var k='s|'+hex;if(PD.cache[k])return PD.cache[k].complete&&PD.cache[k].naturalWidth?PD.cache[k]:null;var u=recolorAv('pdbase',{skin:hex});if(!u)return null;var im=new Image();im.src=u;PD.cache[k]=im;return im.complete?im:null};
/* 取圖：已備好直接回傳，否則先給預設圖、備好後自動換上 */
function pdUrl(s){
 s=Object.assign({},PD.SPEC0,s||{});
 if(PD.man&&(!s.sk||(RC.pdbase&&RC.pdbase.ready))){var u=null;try{u=pdCompose(s)}catch(e){}if(u)return u}
 var key=pdKey(s);
 if(!PD.busy[key]){PD.busy[key]=1;pdLoad(function(){var t=0,go=function(){var u=null;try{u=pdCompose(s)}catch(e){}if(u||t++>40){delete PD.busy[key];pdRefresh(key,u);return}setTimeout(go,150)};go()})}
 return IMG.pd.u;
}
function pdRefresh(key,u){
 if(!u)return;
 [].forEach.call(document.querySelectorAll('[data-pd="'+key+'"]'),function(e){e.setAttribute('href',u);if(e.tagName==='IMG')e.src=u});
 try{if(S.av.id==='pd'&&pdKey(Object.assign({},PD.SPEC0,S.av.pd||{}))===key&&G.player)applyAv()}catch(e){}
}
/* 接到既有的角色系統 */
var _avUrl=avUrl;
avUrl=function(id,lk){if(id==='pd')return pdUrl(lk&&lk.pd);return _avUrl(id,lk)};
var _person=person;
person=function(L){
 if(L.img==='pd'){var s=Object.assign({},PD.SPEC0,L.pd||{}),u=pdUrl(s),m=IMG.pd,ih=128,iw=Math.round(m.w/m.h*ih);
  return '<svg viewBox="0 -8 60 100" width="60" height="100" style="overflow:visible">'+sh(30,88,19,4.5)+'<image data-pd="'+pdKey(s)+'" href="'+u+'" x="'+(30-iw/2)+'" y="'+(90-ih)+'" width="'+iw+'" height="'+ih+'"/></svg>'}
 return _person(L)};
var _avLook=avLook;
avLook=function(){var A=S.av;if(A.id==='pd')return{img:'pd',pd:A.pd,url:pdUrl(A.pd)};return _avLook()};
var _spk=spkShow;
spkShow=function(n){_spk(n);if(n==='我'&&S.av&&S.av.id==='pd'){var e=document.getElementById('spk');if(e){e.src=pdUrl(S.av.pd);e.hidden=false}}};

/* ---------- 換裝畫面 ---------- */
var PDUI={cat:'hair'};
function pdSet(k,v){
 /* 穿洋裝／吊帶裙時，選褲子看不出變化 → 自動把上衣換成 T 恤來搭，並告訴使用者 */
 if(k==='p'&&v&&PD.cur.t&&PD.items[PD.cur.t]&&PD.items[PD.cur.t].dress){PD.cur.t='top_tee';try{toast('洋裝不能搭褲子，已幫你換成 T 恤')}catch(e){}}
 PD.cur[k]=v;S.av.pd=Object.assign({},PD.cur);scrDress(PDUI.cat)}
function pdCat(c){scrDress(c)}
function pdTogAcc(id){var A=pdAcc(PD.cur),i=A.indexOf(id);i>=0?A.splice(i,1):A.push(id);pdSet('a',A)}
function pdTintList(kind){return kind==='hair'?AV_HAIR:AV_SHIRT}
function scrDress(cat){
 PDUI.cat=cat||PDUI.cat||'hair';cat=PDUI.cat;S.av.id='pd';S.av.pd=Object.assign({},PD.cur);NEW.av='pd';
 var h=scrBackBtn('scrPick()')+scrHead('🎨','自己搭配','一項一項選，選好按「就這樣」');
 h+='<div class="lkprev pdprev"><img id="pdprev" data-pd="'+pdKey(PD.cur)+'" src="'+pdUrl(PD.cur)+'" alt="你的樣子"></div>';
 h+='<div class="pdtabs">';PD.CATS.forEach(function(c){h+='<button type="button" class="pdt'+(cat===c[0]?' on':'')+'" onclick="pdCat(\''+c[0]+'\')"><span>'+c[2]+'</span>'+c[1]+'</button>'});h+='</div>';
 if(!PD.man){h+='<p class="mp">衣服準備中…</p>';pdLoad(function(){if(PDUI.cat)scrDress(PDUI.cat)});modal(h);return}
 var keyOf={hair:'h',hat:'hat',top:'t',pants:'p',shoes:'sh'};
 if(cat==='skin'){
  h+='<label>選膚色</label><div class="swr"><button type="button" class="sw orig'+(!PD.cur.sk?' on':'')+'" onclick="pdSet(\'sk\',null)">原本</button>';
  AV_SKIN.forEach(function(c){h+='<button type="button" class="sw'+(PD.cur.sk===c[0]?' on':'')+'" style="background:'+c[0]+'" onclick="pdSet(\'sk\',\''+c[0]+'\')" aria-label="'+c[1]+'"></button>'});h+='</div>';
 }else{
  var k=keyOf[cat],cur=PD.cur[k],list=PD.man.items.filter(function(i){return i.cat===cat});
  if(cat==='acc'){var A=pdAcc(PD.cur);
   h+='<p class="mp" style="margin:2px 0 6px">可以一次選好幾樣</p><div class="pdg"><button type="button" class="pdi'+(!A.length?' on':'')+'" onclick="pdSet(\'a\',[])"><i>✕</i><b>都不要</b></button>';
   list.forEach(function(i){var on=A.indexOf(i.id)>=0;h+='<button type="button" class="pdi'+(on?' on':'')+'" onclick="pdTogAcc(\''+i.id+'\')" aria-label="'+i.label+'" aria-pressed="'+on+'"><img src="assets/pd/'+i.file+'" alt=""><b>'+i.label+'</b></button>'});
   h+='</div>';cur=null}
  else{
  h+='<div class="pdg"><button type="button" class="pdi'+(!cur?' on':'')+'" onclick="pdSet(\''+k+'\',null)"><i>✕</i><b>不要</b></button>';
  list.forEach(function(i){h+='<button type="button" class="pdi'+(cur===i.id?' on':'')+'" onclick="pdSet(\''+k+'\',\''+i.id+'\')" aria-label="'+i.label+'"><img src="assets/pd/'+i.file+'" alt=""><b>'+i.label+'</b></button>'});
  h+='</div>'}
  var it=cur&&PD.items[cur];
  if(it&&it.tint){var ck=cat==='hair'?'hc':cat==='hat'?'cc':'tc',cl=pdTintList(it.tint),cc=PD.cur[ck];
   h+='<label>'+(cat==='hair'?'髮色':'顏色')+'</label><div class="swr">';
   cl.forEach(function(c){h+='<button type="button" class="sw'+(cc===c[0]?' on':'')+'" style="background:'+c[0]+'" onclick="pdSet(\''+ck+'\',\''+c[0]+'\')" aria-label="'+c[1]+'"></button>'});h+='</div>'}
 }
 h+='<div class="mf"><button type="button" class="btn ol" onclick="pdRand()">🎲 隨機</button><button type="button" class="btn big" onclick="pdDone()">就這樣 ✓</button></div>';
 modal(h);
}
function pdRandAcc(){var o=[];PD.man.items.filter(function(i){return i.cat==='acc'}).forEach(function(i){if(Math.random()<.22)o.push(i.id)});return o}
function pdRand(){
 var r=function(a){return a[Math.floor(Math.random()*a.length)]},by=function(c){return PD.man.items.filter(function(i){return i.cat===c}).map(function(i){return i.id})};
 var hat=Math.random()<.3?r(by('hat')):null;
 PD.cur={h:hat?null:(Math.random()<.9?r(by('hair')):null),hat:hat,t:r(by('top')),p:Math.random()<.85?r(by('pants')):null,sh:Math.random()<.8?'acc_shoes':null,a:pdRandAcc(),sk:r(AV_SKIN)[0],hc:r(AV_HAIR)[0],tc:r(AV_SHIRT)[0],cc:r(AV_SHIRT)[0]};
 PD.cur.h=PD.cur.h||(hat?null:'hair1');S.av.pd=Object.assign({},PD.cur);scrDress(PDUI.cat);
}
function pdDone(){
 S.av.id='pd';S.av.pd=Object.assign({},PD.cur);S.av.skin=S.av.hair=S.av.shirt=null;
 if(G.player)applyAv();
 var c=CAST.filter(function(x){return x[0]==='pd'})[0];
 if(ONB){onbPicked(c);return}
 toast('好！這就是你');setTimeout(function(){scrHouse(1)},500);
}
/* 選角色畫面多一張「自己搭配」 */
CAST.unshift(['pd','自己搭配','髮型、衣服都自己選']);
var _scrPicked2=scrPicked;
scrPicked=function(id){if(id==='pd'){NEW.av='pd';S.av.id='pd';S.av.skin=S.av.hair=S.av.shirt=null;S.av.pd=Object.assign({},PD.cur);scrDress('hair');pdLoad();return}_scrPicked2(id)};
pdLoad();
