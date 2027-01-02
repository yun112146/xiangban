
var IMG={};
IMG.mayor={u:"assets/mayor.webp",w:584,h:1040};
IMG.aunt={u:"assets/aunt.webp",w:584,h:1040};
IMG.grandma={u:"assets/grandma.webp",w:584,h:1040};
IMG.office={u:"assets/office.svg",w:760,h:724};
IMG.tree_g={u:"assets/tree_g.svg",w:264,h:360};
IMG.tree_y={u:"assets/tree_y.svg",w:264,h:360};
IMG.tree_o={u:"assets/tree_o.svg",w:264,h:360};
IMG.tree_d={u:"assets/tree_d.svg",w:264,h:360};
IMG.cloud={u:"assets/cloud.svg",w:520,h:361};
IMG.boss={u:"assets/boss.webp",w:584,h:1040};
IMG.gpa={u:"assets/gpa.webp",w:584,h:1040};
IMG.xiaoqi={u:"assets/xiaoqi.webp",w:584,h:1040};
IMG.postman={u:"assets/postman.webp",w:584,h:1040};
IMG.baker={u:"assets/baker.webp",w:584,h:1040};
IMG.girl={u:"assets/girl.webp",w:584,h:1040};
IMG.carpenter={u:"assets/carpenter.webp",w:584,h:1040};
IMG.granny={u:"assets/granny.webp",w:584,h:1040};
IMG.boy={u:"assets/boy.webp",w:584,h:1040};
IMG.board={u:"assets/board.svg",w:330,h:393};
IMG.mailbox={u:"assets/mailbox.svg",w:147,h:280};
IMG.bench={u:"assets/bench.svg",w:300,h:199};
IMG.gate={u:"assets/gate.svg",w:560,h:680};
IMG.pond={u:"assets/pond.svg",w:700,h:546};
IMG.house1={u:"assets/house1.svg",w:400,h:508};
IMG.house2={u:"assets/house2.svg",w:400,h:550};
IMG.house3={u:"assets/house3.svg",w:400,h:517};
IMG.pavilion={u:"assets/pavilion.svg",w:560,h:590};




/* ============ 美術：全部用 SVG 畫成，不需要外部圖片 ============ */
var OUT='rgba(86,52,36,.34)';
function sh(){return ''}
/* 黏土質感：把第一個橢圓（地上的影子）留在外面，其餘包進黏土濾鏡；文字拉出來保持清楚 */
function toy(svg,tilt){
 var m=svg.match(/^(<svg[^>]*>)([\s\S]*)<\/svg>$/);if(!m)return svg;
 var head=m[1],inner=m[2],shadow='',texts='';
 inner=inner.replace(/^<ellipse[^>]*\/>/,function(x){shadow=x;return ''});
 inner=inner.replace(/<text[\s\S]*?<\/text>/g,function(x){texts+=x;return ''});
 return head+shadow+'<g filter="url(#clay)"'+(tilt?' transform="rotate('+tilt+')"':'')+'>'+inner+'</g>'+texts+'</svg>';
}

/* 人物 */
function person(L){
 if(L.img&&IMG[L.img]){var m=IMG[L.img],ih=128,iw=Math.round(m.w/m.h*ih);return '<svg viewBox="0 -8 60 100" width="60" height="100" style="overflow:visible">'+sh(30,88,19,4.5)+'<image href="'+(L.url||m.u)+'" x="'+(30-iw/2)+'" y="'+(90-ih)+'" width="'+iw+'" height="'+ih+'"/></svg>'}
 var acc=L.acc||'',H=L.hair,sk=L.skin,b='',ED='rgba(86,52,36,.28)';
 /* 腿與鞋 */
 b+='<rect x="19" y="62" width="9.5" height="22" rx="4.7" fill="'+L.pants+'"/><rect x="31.5" y="62" width="9.5" height="22" rx="4.7" fill="'+L.pants+'"/>';
 b+='<ellipse cx="23.5" cy="84.5" rx="8" ry="4.4" fill="#f6f1e6"/><ellipse cx="36.5" cy="84.5" rx="8" ry="4.4" fill="#f6f1e6"/><path d="M16 85.5 h15 M29 85.5 h15" stroke="#c9a37a" stroke-width="1.6" stroke-linecap="round"/>';
 /* 身體（針織毛衣） */
 b+='<rect x="13" y="38" width="34" height="30" rx="14" fill="'+L.shirt+'"/><rect x="13" y="38" width="34" height="30" rx="14" fill="url(#knit)" opacity=".55"/>';
 if(acc.indexOf('vest')>=0)b+='<rect x="14" y="44" width="9" height="23" rx="4" fill="#e7b64a"/><rect x="37" y="44" width="9" height="23" rx="4" fill="#e7b64a"/>';
 if(acc.indexOf('apron')>=0)b+='<path d="M20 52 h20 v14 q0 4-4 4 h-12 q-4 0-4-4z" fill="#fffaf0" stroke="'+ED+'" stroke-width="1"/>';
 b+='<ellipse cx="11.5" cy="54" rx="5.6" ry="9.5" fill="'+L.shirt+'"/><ellipse cx="48.5" cy="54" rx="5.6" ry="9.5" fill="'+L.shirt+'"/>';
 b+='<ellipse cx="11.5" cy="54" rx="5.6" ry="9.5" fill="url(#knit)" opacity=".5"/><ellipse cx="48.5" cy="54" rx="5.6" ry="9.5" fill="url(#knit)" opacity=".5"/>';
 b+='<circle cx="11.5" cy="63.5" r="4.2" fill="'+sk+'"/><circle cx="48.5" cy="63.5" r="4.2" fill="'+sk+'"/>';
 if(acc.indexOf('cane')>=0)b+='<path d="M53 65 L53 87" stroke="#8a5e3b" stroke-width="3.4" stroke-linecap="round"/><path d="M53 65 q0-8 -8-5.5" stroke="#8a5e3b" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
 /* 大耳朵 + 圓頭 */
 b+='<circle cx="8.5" cy="28" r="7.4" fill="'+sk+'"/><circle cx="51.5" cy="28" r="7.4" fill="'+sk+'"/><circle cx="9" cy="28.5" r="3.7" fill="rgba(238,120,112,.38)"/><circle cx="51" cy="28.5" r="3.7" fill="rgba(238,120,112,.38)"/>';
 b+='<circle cx="30" cy="26" r="19.5" fill="'+sk+'"/>';
 var hs=L.hs;
 if(hs==='short'||hs==='bun'||hs==='white'){
  if(hs==='bun')b+='<circle cx="30" cy="3.5" r="7.5" fill="'+H+'"/>';
  b+='<path d="M10.5 24 Q9.5 4.5 30 5.5 Q50.5 4.5 49.5 24 Q43 12.5 30 13.5 Q17 12.5 10.5 24Z" fill="'+H+'"/>';
  if(hs==='white')b+='<ellipse cx="11.5" cy="25" rx="3.8" ry="6.4" fill="'+H+'"/><ellipse cx="48.5" cy="25" rx="3.8" ry="6.4" fill="'+H+'"/>';
 }
 if(hs==='perm'){[[15,14],[23,8],[33,8],[42,12],[47,20],[13,22]].forEach(function(p){b+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="8" fill="'+H+'"/>'})}
 if(hs==='pony'){
  b+='<ellipse cx="53" cy="22" rx="5.4" ry="11" fill="'+H+'" transform="rotate(-16 53 22)"/>';
  b+='<path d="M10.5 24 Q9.5 4.5 30 5.5 Q50.5 4.5 49.5 24 Q43 12.5 30 13.5 Q17 12.5 10.5 24Z" fill="'+H+'"/><circle cx="49" cy="13" r="2.5" fill="#ee6c7e"/>';
 }
 if(hs==='long'){
  b+='<ellipse cx="9" cy="38" rx="7" ry="16.5" fill="'+H+'"/><ellipse cx="51" cy="38" rx="7" ry="16.5" fill="'+H+'"/>';
  b+='<path d="M10.5 24 Q9.5 4.5 30 5.5 Q50.5 4.5 49.5 24 Q43 12.5 30 13.5 Q17 12.5 10.5 24Z" fill="'+H+'"/>';
 }
 if(hs==='cap'){
  b+='<path d="M10.5 24 Q9.5 9 30 10 Q50.5 9 49.5 24 Q43 17 30 17 Q17 17 10.5 24Z" fill="'+H+'"/>';
  b+='<path d="M11 18 Q11 0 30 0 Q49 0 49 18Z" fill="#4f8fd6"/><path d="M27 18 h28 q0 6.5 -7 6.5 h-21z" fill="#3d78bd"/>';
 }
 if(hs==='hat'){
  b+='<ellipse cx="30" cy="12" rx="29" ry="7.5" fill="#efd590"/><path d="M13 12 Q13 -4 30 -4 Q47 -4 47 12Z" fill="#f4dc9c"/><rect x="14" y="6.5" width="32" height="5" fill="#c0553f"/>';
 }
 /* 臉：黑色大眼睛、小紅鼻、紅臉頰 */
 b+='<ellipse cx="22.5" cy="28.5" rx="3.3" ry="4.4" fill="#2a211d"/><ellipse cx="37.5" cy="28.5" rx="3.3" ry="4.4" fill="#2a211d"/><circle cx="23.7" cy="26.6" r="1.25" fill="#fff"/><circle cx="38.7" cy="26.6" r="1.25" fill="#fff"/>';
 b+='<path d="M18.5 21.5 q4-2.4 8 0 M33.5 21.5 q4-2.4 8 0" stroke="#4a3a30" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".7"/>';
 b+='<circle cx="16.5" cy="35" r="3.4" fill="#f58a86" opacity=".55"/><circle cx="43.5" cy="35" r="3.4" fill="#f58a86" opacity=".55"/>';
 b+='<ellipse cx="30" cy="34" rx="2.6" ry="2" fill="#e8625a"/><path d="M26.6 38.6 Q30 41.4 33.4 38.6" stroke="#7a3f36" stroke-width="1.3" fill="none" stroke-linecap="round"/>';
 if(acc.indexOf('glasses')>=0)b+='<circle cx="22.5" cy="28.5" r="6.4" fill="rgba(40,35,35,.16)" stroke="#fffdf6" stroke-width="2.6"/><circle cx="37.5" cy="28.5" r="6.4" fill="rgba(40,35,35,.16)" stroke="#fffdf6" stroke-width="2.6"/><path d="M28.6 28 h2.8" stroke="#fffdf6" stroke-width="2.2"/>';
 return '<svg viewBox="0 -8 60 100" width="60" height="100">'+sh(30,88,19,4.5)+'<g filter="url(#clayS)">'+b+'</g></svg>';
}

/* 地面：毛氈草地、黏土小路、玻璃感池塘。池塘的水波另放一層，免得整張地面一直重畫 */
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* ============ 等角（斜 45 度）白綠小島風格 ============
   邏輯座標還是平面的 (x,y)，只在畫出來的時候投影：
   螢幕 X = ox + (x-y)*a ；螢幕 Y = oy + (x+y)*b
   建築是用「方塊」堆出來的：isoSVG(零件們) → 一張 SVG，原點（腳）在底部中間 */
var OFX=900,OFY=650,WORLD_W=3600,WORLD_H=2400;
var ISO={K:.62,pad:60,lw:0,lh:0};
ISO.ox=OFX+ISO.pad;ISO.oy=Math.round(OFY*ISO.K)+ISO.pad;
ISO.SW=WORLD_W+ISO.pad*2;ISO.SH=Math.round(WORLD_H*ISO.K)+ISO.pad*2;
function iso(x,y){return[ISO.ox+x,ISO.oy+y*ISO.K]}
var PAL={g:'#1F8A43',g2:'#3FA766',g3:'#7DC79A',gl:'#CFE9D6',ln:'#5FAF82',wl:'#EEF1EE',wr:'#D3D9D5',wt:'#F8FAF8',ink:'#16452B'};
function isoBoxSVG(p){
 var K=ISO.K,z0=p.z0||0,z1=p.z1,c=p.c||{},ln=c.s||PAL.ln;
 function pt(x,y,z){return[x,y*K-z]}
 function poly(ps,f){return '<polygon points="'+ps.map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1)}).join(' ')+'" fill="'+f+'" stroke="'+ln+'" stroke-width="1.2" stroke-linejoin="round"/>'}
 var s='',F=[pt(p.x0,p.y1,z0),pt(p.x1,p.y1,z0),pt(p.x1,p.y1,z1),pt(p.x0,p.y1,z1)],
  T=[pt(p.x0,p.y0,z1),pt(p.x1,p.y0,z1),pt(p.x1,p.y1,z1),pt(p.x0,p.y1,z1)];
 s+=poly(F,c.l||PAL.wl)+poly(T,c.t||PAL.wt);
 if(p.dl){var o=pt(p.x0,p.y1,z0);s+='<g transform="matrix(1,0,0,-1,'+o[0].toFixed(1)+','+o[1].toFixed(1)+')">'+p.dl(p.x1-p.x0,z1-z0)+'</g>'}
 if(p.dt){var o3=pt(p.x0,p.y0,z1);s+='<g transform="matrix(1,0,0,'+K+','+o3[0].toFixed(1)+','+o3[1].toFixed(1)+')">'+p.dt(p.x1-p.x0,p.y1-p.y0)+'</g>'}
 return s;
}
function isoSVG(parts,opt){
 opt=opt||{};var K=ISO.K,minX=1e9,maxX=-1e9,minY=1e9,maxY=0;
 function pt(x,y,z){return[x,y*K-z]}
 parts.forEach(function(p){[[p.x0,p.y0],[p.x1,p.y0],[p.x1,p.y1],[p.x0,p.y1]].forEach(function(c){[p.z0||0,p.z1].forEach(function(z){var q=pt(c[0],c[1],z);minX=Math.min(minX,q[0]);maxX=Math.max(maxX,q[0]);minY=Math.min(minY,q[1]);maxY=Math.max(maxY,q[1])})})});
 var hw=Math.ceil(Math.max(-minX,maxX))+6,top=Math.floor(minY)-(opt.top||6);
 var s='<svg viewBox="'+(-hw)+' '+top+' '+(hw*2)+' '+(-top)+'" width="'+(hw*2)+'" height="'+(-top)+'" style="overflow:visible">';
 if(opt.shadow)s+='<ellipse cx="0" cy="'+(opt.shadow[1]||2)+'" rx="'+opt.shadow[0]+'" ry="'+(opt.shadow[0]*.16)+'" fill="rgba(20,70,40,.16)"/>';
 parts.slice().sort(function(p,q){return(p.y1)-(q.y1)||(p.z0||0)-(q.z0||0)}).forEach(function(p){s+=isoBoxSVG(p)});
 if(opt.after)s+=opt.after(pt);
 ISO.lw=hw*2;ISO.lh=-top;
 return s+'</svg>';
}
/* 牆面小零件（座標：u 沿牆面、v 往上） */
function fTxt(u,v,t,sz,fill,sx){return '<text transform="translate('+u+','+v+') scale(1,-1)" text-anchor="middle" font-size="'+sz+'" font-weight="700" fill="'+(fill||'#fff')+'" font-family="\'Noto Sans TC\',\'PingFang TC\',\'Microsoft JhengHei\',sans-serif">'+t+'</text>'}
function fWin(u,v,w,h,f){return '<rect class="hwin" x="'+u+'" y="'+v+'" width="'+w+'" height="'+h+'" rx="2" fill="'+(f||'#CFE6F2')+'" stroke="'+PAL.ln+'" stroke-width="1.4" vector-effect="non-scaling-stroke"/><path d="M'+(u+w/2)+' '+v+' v'+h+' M'+u+' '+(v+h/2)+' h'+w+'" stroke="'+PAL.ln+'" stroke-width="1" vector-effect="non-scaling-stroke"/>'}
function fDoor(u,v,w,h,f){return '<path d="M'+u+' '+v+' V'+(v+h-w/2)+' A'+(w/2)+' '+(w/2)+' 0 0 0 '+(u+w)+' '+(v+h-w/2)+' V'+v+'Z" fill="'+(f||PAL.g)+'" stroke="'+PAL.ink+'" stroke-width="1.4" vector-effect="non-scaling-stroke"/>'}

/* 房子：fw×fh 的方塊，anchor=腳（前面右角附近），accent=點綴色 */
var ACC={'#fbe3d0':['#F6B7C1','#FCE3E7'],'#dcebd2':['#8FD3A8','#DDF2E4'],'#e3e0f5':['#B6A9E6','#E9E5F8'],'#fff0b8':['#F2CF63','#FBEFC2'],'#d4e9f7':['#8EC5E6','#DCEEF8'],'#f7d6dc':['#EE8FA3','#FBE3E8']};
function house(wall,fw,fh,yf,shape){
 shape=shape|0;fw=fw||[156,144,124][shape]||144;fh=fh||54;yf=yf==null?4:yf;var ac=ACC[wall]||ACC['#fbe3d0'],hh=[84,108,150][shape]||108,x0=-fw/2,x1=fw/2,y0=yf-fh,y1=yf;
 var parts=[{x0:x0,y0:y0,x1:x1,y1:y1,z0:0,z1:hh,c:{t:ac[1]},
  dl:function(L,H){var m=L/2,s='<rect x="0" y="'+(H-12)+'" width="'+L+'" height="12" fill="'+ac[0]+'" opacity=".9"/>'+fDoor(m-17,0,34,70,ac[0])+fWin(m-L*.36-16,40,32,36)+fWin(m+L*.36-16,40,32,36);if(H>130)s+=fWin(m-L*.36-16,92,32,32)+fWin(m-16,92,32,32)+fWin(m+L*.36-16,92,32,32);return s},
  dr:function(L,H){return fWin(L*.5-16,38,32,36)+'<rect x="0" y="'+(H-12)+'" width="'+L+'" height="12" fill="'+ac[0]+'" opacity=".6"/>'}},
  {x0:x1-30,y0:y0+8,x1:x1-14,y1:y0+22,z0:hh,z1:hh+22,c:{l:'#E3E7E4',r:'#C9D0CB',t:ac[0]}}];
 return isoSVG(parts,{shadow:[Math.max(fw,fh)*.55,2]});
}
function office(){
 var parts=[{x0:-260,y0:-110,x1:0,y1:0,z0:0,z1:150,c:{t:PAL.gl},
  dl:function(L,H){var m=L/2;return '<rect x="0" y="'+(H-26)+'" width="'+L+'" height="26" fill="'+PAL.g+'"/>'+fTxt(m,H-19,'里辦公處',17,'#fff',2.1)+fDoor(m-30,0,60,84,PAL.g2)+fWin(14,50,52,46)+fWin(L-66,50,52,46)+fWin(m-L*.31-22,50,44,46)+fWin(m+L*.31-22,50,44,46)},
  dr:function(L,H){return '<rect x="0" y="'+(H-26)+'" width="'+L+'" height="26" fill="'+PAL.g2+'"/>'+fWin(20,52,36,46)+fWin(66,52,36,46)}},
  {x0:-190,y0:-86,x1:-70,y1:-34,z0:150,z1:172,c:{l:'#E3E7E4',r:'#C9D0CB',t:PAL.g3}},
  {x0:-132,y0:-62,x1:-128,y1:-58,z0:172,z1:220,c:{l:PAL.g,r:PAL.g,t:PAL.g}},
  {x0:-128,y0:-62,x1:-112,y1:-58,z0:204,z1:218,c:{l:'#E8505B',r:'#C03945',t:'#E8505B'}}];
 return isoSVG(parts,{shadow:[190,2]});
}
function board(n){
 var cols=['#FFF3B0','#FBC9D1','#BFE6CB','#C4DDF4'],nz=Math.min(n||0,6);
 var parts=[{x0:-30,y0:-10,x1:-24,y1:-4,z0:0,z1:50,c:{l:'#AEB8B2',r:'#8E9A93',t:'#AEB8B2'}},{x0:24,y0:-10,x1:30,y1:-4,z0:0,z1:50,c:{l:'#AEB8B2',r:'#8E9A93',t:'#AEB8B2'}},
  {x0:-40,y0:-9,x1:40,y1:-4,z0:38,z1:112,c:{l:'#EFF1EE',t:PAL.g},
   dl:function(L,H){var o='<rect x="5" y="5" width="'+(L-10)+'" height="'+(H-26)+'" fill="#E4C99B" stroke="'+PAL.ln+'" stroke-width="1" vector-effect="non-scaling-stroke"/><rect x="0" y="'+(H-17)+'" width="'+L+'" height="17" fill="'+PAL.g+'"/>'+fTxt(L/2,H-13,'公佈欄',12,'#fff',1.5);
    for(var i=0;i<nz;i++){var cx=8+(i%3)*24,cy=(i<3?30:8);o+='<rect x="'+cx+'" y="'+cy+'" width="19" height="17" fill="'+cols[i%4]+'" stroke="#9B8660" stroke-width=".8" vector-effect="non-scaling-stroke"/><circle cx="'+(cx+9.5)+'" cy="'+(cy+14)+'" r="1.6" fill="#E8505B"/>'}return o}}];
 return isoSVG(parts,{shadow:[44,2]});
}
function mailbox(badge){
 var parts=[{x0:-3,y0:-10,x1:3,y1:-4,z0:0,z1:26,c:{l:'#AEB8B2',r:'#8E9A93',t:'#AEB8B2'}},
  {x0:-15,y0:-18,x1:15,y1:-1,z0:26,z1:66,c:{l:'#F07A86',r:'#CB5360',t:'#F6A0A9',s:'#9A3844'},
   dl:function(L,H){return '<rect x="'+(L/2-9)+'" y="'+(H-14)+'" width="18" height="4" rx="2" fill="#5E1F29"/><rect x="'+(L/2-6)+'" y="10" width="12" height="9" fill="#FFF3B0"/>'}}];
 return isoSVG(parts,{shadow:[22,2],top:30,after:badge?function(pt){var q=pt(0,-10,92);return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="12" fill="#fff" stroke="'+PAL.g+'" stroke-width="2"/><text x="'+q[0]+'" y="'+(q[1]+5)+'" text-anchor="middle" font-size="14">✉️</text>'}:null});
}
function pavilion(card){
 var t=card||'名片涼亭',fs=Math.min(16,Math.floor(98/Math.max(1,t.length))),P=[];
 var pc={l:'#3FA766',r:'#2C8A50',t:'#3FA766'};
 P.push({x0:-80,y0:-142,x1:80,y1:0,z0:0,z1:6,c:{t:'#E8ECE9'}});
 [[-72,-134],[62,-134],[-72,-10],[62,-10]].forEach(function(q){P.push({x0:q[0],y0:q[1],x1:q[0]+10,y1:q[1]+10,z0:6,z1:104,c:pc})});
 P.push({x0:-88,y0:-150,x1:88,y1:8,z0:104,z1:116,c:{l:PAL.gl,r:'#B9DBC5',t:PAL.g2}});
 P.push({x0:-52,y0:-7,x1:52,y1:-3,z0:66,z1:98,c:{l:'#fff',t:PAL.g,s:PAL.g},dl:function(L,H){return fTxt(L/2,H/2-4,t,fs,PAL.ink,1.5)}});
 return isoSVG(P,{shadow:[110,4]});
}
function bench(){
 var w={l:'#E6B77C',r:'#C9965D',t:'#F1CB98',s:'#9B7440'};
 return isoSVG([{x0:-50,y0:-8,x1:-42,y1:0,z0:0,z1:14,c:w},{x0:42,y0:-8,x1:50,y1:0,z0:0,z1:14,c:w},{x0:-55,y0:-12,x1:55,y1:0,z0:14,z1:22,c:w},{x0:-55,y0:-14,x1:55,y1:-10,z0:22,z1:46,c:w}],{shadow:[60,2]});
}
function gate(){
 var pc={l:'#EAF0EC',r:'#CCD4CF',t:'#F8FAF8'};
 return isoSVG([{x0:-120,y0:-30,x1:-84,y1:0,z0:0,z1:128,c:pc},{x0:84,y0:-30,x1:120,y1:0,z0:0,z1:128,c:pc},
  {x0:-126,y0:-24,x1:126,y1:-6,z0:122,z1:164,c:{l:PAL.g,r:'#176D35',t:PAL.g2,s:PAL.ink},dl:function(L,H){return fTxt(L/2,H/2-8,'巷仔口',22,'#fff',2.3)}}],{shadow:[150,2]});
}
function tree(v){
 var C=[['#3FA766','#63C486','#2C8A50'],['#7CC46A','#A2DA8F','#5BA84B'],['#2E8B6F','#4DAF92','#206B55'],['#E7B54C','#F3CF7E','#C99532']][v%4];
 return '<svg viewBox="0 0 90 112" width="90" height="112" style="overflow:visible"><ellipse cx="45" cy="108" rx="24" ry="6" fill="rgba(20,70,40,.14)"/><path d="M41 108 L43 66 H49 L51 108Z" fill="#9A8B7B" stroke="'+PAL.ln+'" stroke-width="1.2"/>'+
 '<ellipse cx="45" cy="50" rx="36" ry="38" fill="'+C[0]+'" stroke="'+PAL.ln+'" stroke-width="1.2"/><path d="M45 12 a36 38 0 0 1 0 76 a22 38 0 0 0 0 -76Z" fill="'+C[2]+'" opacity=".55"/><ellipse cx="36" cy="38" rx="16" ry="16" fill="'+C[1]+'" opacity=".9"/></svg>';
}
function banyan(){
 return '<svg viewBox="0 0 330 300" width="330" height="300" style="overflow:visible"><ellipse cx="165" cy="292" rx="96" ry="14" fill="rgba(20,70,40,.14)"/><path d="M150 292 L156 190 H176 L182 292Z" fill="#9A8B7B" stroke="'+PAL.ln+'" stroke-width="1.5"/>'+
 '<circle cx="90" cy="130" r="68" fill="#2C8A50" stroke="'+PAL.ln+'" stroke-width="1.5"/><circle cx="240" cy="130" r="68" fill="#2C8A50" stroke="'+PAL.ln+'" stroke-width="1.5"/><circle cx="165" cy="92" r="86" fill="#3FA766" stroke="'+PAL.ln+'" stroke-width="1.5"/><circle cx="165" cy="150" r="78" fill="#3FA766" stroke="'+PAL.ln+'" stroke-width="1.5"/>'+
 '<circle cx="130" cy="70" r="40" fill="#63C486"/><circle cx="205" cy="100" r="30" fill="#7DD39B" opacity=".8"/><circle cx="75" cy="110" r="26" fill="#4DB27A"/>'+
 '<path d="M110 190 q-4 40 -2 80 M135 200 q-2 40 0 78 M200 200 q2 40 0 78 M226 190 q4 40 2 80" stroke="#7B6B5A" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
}
function signSVG(kind){
 var pole='<ellipse cx="30" cy="104" rx="14" ry="4" fill="rgba(20,70,40,.14)"/><rect x="28" y="46" width="4" height="58" fill="#E7ECE8" stroke="'+PAL.ln+'" stroke-width="1"/>';
 if(kind==='warn')return '<svg viewBox="0 0 60 110" width="60" height="110" style="overflow:visible">'+pole+'<path d="M30 4 L56 50 H4Z" fill="#FFD400" stroke="#E5B800" stroke-width="3" stroke-linejoin="round"/><path d="M30 14 L48 45 H12Z" fill="none" stroke="#16452B" stroke-width="2.5" stroke-linejoin="round"/><rect x="28" y="22" width="4.5" height="14" rx="2" fill="#16452B"/><circle cx="30.2" cy="40" r="2.8" fill="#16452B"/></svg>';
 return '<svg viewBox="0 0 60 110" width="60" height="110" style="overflow:visible">'+pole+'<rect x="4" y="8" width="52" height="40" rx="3" fill="#1747A8" stroke="#fff" stroke-width="3"/><rect x="4" y="8" width="52" height="40" rx="3" fill="none" stroke="#1747A8" stroke-width="1.5"/><path d="M12 28 H40 M32 18 L44 28 L32 38" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
function flowerSVG(c){return '<svg viewBox="0 0 16 22" width="16" height="22"><path d="M8 22v-12" stroke="#3FA766" stroke-width="2.4" stroke-linecap="round"/><circle cx="8" cy="7" r="5.2" fill="'+c+'"/><circle cx="6.4" cy="5.4" r="1.7" fill="#fff" opacity=".7"/></svg>'}

/* 地面：沒有邊界的白色方格地板 + 道路網（正面視角，Y 方向壓扁） */
var ROADS=[[900,360,900,1700],[-850,640,2650,640],[-850,1400,2650,1400],[-300,-560,-300,1700],[1500,-560,1500,1700],[2200,-560,2200,1700],[-300,-200,2200,-200],
 [640,640,330,480],[640,660,330,780],[900,760,650,905],[1160,660,1210,925]];
function groundSVG(){
 var K=ISO.K,r=rng(11),SW=ISO.SW,SH=ISO.SH;
 var s='<svg id="backdrop" viewBox="0 0 '+SW+' '+SH+'" width="'+SW+'" height="'+SH+'" style="position:absolute;left:0;top:0"><rect width="'+SW+'" height="'+SH+'" fill="#FAFBFA"/></svg>';
 s+='<div id="gwrap" style="position:absolute;left:0;top:0;width:'+WORLD_W+'px;height:'+WORLD_H+'px;transform-origin:0 0;transform:matrix(1,0,0,'+K+','+ISO.pad+','+ISO.pad+')">';
 s+='<svg id="ground" viewBox="'+(-OFX)+' '+(-OFY)+' '+WORLD_W+' '+WORLD_H+'" width="'+WORLD_W+'" height="'+WORLD_H+'"><defs><pattern id="grid" patternUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#F7FAF8"/><path d="M0 0H100M0 0V100" stroke="#DCEDE2" stroke-width="1"/></pattern><pattern id="plus" patternUnits="userSpaceOnUse" width="26" height="26"><rect width="26" height="26" fill="#E6E9E6"/><path d="M13 9v8M9 13h8" stroke="#9FCDB0" stroke-width="2"/></pattern><pattern id="lawn" patternUnits="userSpaceOnUse" width="40" height="40"><rect width="40" height="40" fill="#CDEBD5"/><circle cx="10" cy="12" r="2" fill="#B5DEC1"/><circle cx="30" cy="28" r="2" fill="#B5DEC1"/></pattern></defs>';
 s+='<rect x="'+(-OFX)+'" y="'+(-OFY)+'" width="'+WORLD_W+'" height="'+WORLD_H+'" fill="url(#grid)"/>';
 function bed(x,y,w,h){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="url(#plus)" stroke="#A9D6BA" stroke-width="2"/>'}
 s+=bed(130,880,150,70)+bed(520,250,150,70);
 var PATH=ROADS.map(function(q){return '<path d="M'+q[0]+' '+q[1]+' L'+q[2]+' '+q[3]+'"/>'}).join('');
 var L='stroke-linecap="butt" stroke-linejoin="round" fill="none"';
 s+='<g '+L+' stroke="#A9D6BA" stroke-width="108">'+PATH+'</g><g '+L+' stroke="#DDE2DE" stroke-width="104">'+PATH+'</g><g '+L+' stroke="#fff" stroke-width="2.5" stroke-dasharray="28 22">'+PATH+'</g>';
 s+='<ellipse cx="900" cy="650" rx="276" ry="156" fill="#A9D6BA"/><ellipse cx="900" cy="650" rx="272" ry="152" fill="#E3E8E4"/><ellipse cx="900" cy="650" rx="236" ry="118" fill="#F4F6F4" stroke="#CFE6D8" stroke-width="1.5" stroke-dasharray="22 14"/>';
 s+='<ellipse cx="900" cy="650" rx="78" ry="46" fill="#1F8A43"/><text x="900" y="665" text-anchor="middle" font-size="44" font-weight="700" fill="#fff" font-family="\'Noto Sans TC\',\'PingFang TC\',sans-serif" letter-spacing="3">巷伴</text>';
 function zebra(x,y){var z='';for(var i=0;i<7;i++)z+='<rect x="'+x+'" y="'+(y+i*14)+'" width="70" height="8" fill="#fff"/>';return z}
 s+=zebra(865,858)+zebra(865,452);
 s+='<ellipse cx="1560" cy="790" rx="120" ry="112" fill="#A9D6BA"/><ellipse cx="1560" cy="790" rx="116" ry="108" fill="#E3E8E4"/><ellipse cx="1560" cy="790" rx="92" ry="84" fill="#BFE0F0"/><ellipse cx="1530" cy="770" rx="40" ry="30" fill="#D6EEF8" opacity=".8"/><ellipse cx="1600" cy="830" rx="22" ry="14" fill="#3FA766"/>';
 s+='<g id="gdist"></g></svg><svg id="groundfx" viewBox="'+(-OFX)+' '+(-OFY)+' '+WORLD_W+' '+WORLD_H+'" width="'+WORLD_W+'" height="'+WORLD_H+'"></svg></div>';
 return s;
}

/* ============ 引擎：地圖格子、尋路、人物、鏡頭 ============ */
var W=WORLD_W,H=WORLD_H,CELL=40,GW=WORLD_W/40,GH=WORLD_H/40;
var G={busy:false,targets:[],chars:[],onTap:null};
var blocks=[],blocked=null;
function block(x,y,w,h){blocks.push([x,y,w,h])}
function buildGrid(){
 blocked=new Uint8Array(GW*GH);
 for(var gy=0;gy<GH;gy++)for(var gx=0;gx<GW;gx++){
  var x=gx*CELL-OFX,y=gy*CELL-OFY,b=(gx<=0||gy<=0||gx>=GW-1||gy>=GH-1);
  for(var i=0;i<blocks.length&&!b;i++){var r=blocks[i];if(x<r[0]+r[2]&&x+CELL>r[0]&&y<r[1]+r[3]&&y+CELL>r[1])b=true}
  blocked[gy*GW+gx]=b?1:0;
 }
}
function isFree(gx,gy){return gx>=0&&gy>=0&&gx<GW&&gy<GH&&!blocked[gy*GW+gx]}
function cellOf(x,y){return[Math.max(0,Math.min(GW-1,Math.floor((x+OFX)/CELL))),Math.max(0,Math.min(GH-1,Math.floor((y+OFY)/CELL)))]}
function nearestFree(gx,gy){
 if(isFree(gx,gy))return[gx,gy];
 for(var d=1;d<10;d++)for(var dy=-d;dy<=d;dy++)for(var dx=-d;dx<=d;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==d)continue;if(isFree(gx+dx,gy+dy))return[gx+dx,gy+dy]}
 return null;
}
function los(ax,ay,bx,by){
 var d=Math.hypot(bx-ax,by-ay),n=Math.ceil(d/10);
 for(var i=1;i<n;i++){var x=ax+(bx-ax)*i/n,y=ay+(by-ay)*i/n,c=cellOf(x,y);if(!isFree(c[0],c[1]))return false}
 return true;
}
function findPath(x0,y0,x1,y1){
 var s=nearestFree.apply(null,cellOf(x0,y0)),t=nearestFree.apply(null,cellOf(x1,y1));
 if(!s||!t)return[];
 var sc=s[1]*GW+s[0],tc=t[1]*GW+t[0];
 var g={},f={},from={},open=[sc],closed={};g[sc]=0;f[sc]=0;
 var dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 function h(c){var ax=c%GW,ay=(c/GW)|0,bx=tc%GW,by=(tc/GW)|0,dx=Math.abs(ax-bx),dy=Math.abs(ay-by);return(dx+dy)+(1.414-2)*Math.min(dx,dy)}
 var found=false;
 while(open.length){
  var bi=0;for(var i=1;i<open.length;i++)if(f[open[i]]<f[open[bi]])bi=i;
  var cur=open.splice(bi,1)[0];
  if(cur===tc){found=true;break}
  closed[cur]=1;
  var cx=cur%GW,cy=(cur/GW)|0;
  for(var k=0;k<8;k++){
   var nx=cx+dirs[k][0],ny=cy+dirs[k][1];
   if(!isFree(nx,ny))continue;
   if(dirs[k][0]&&dirs[k][1]&&(!isFree(cx+dirs[k][0],cy)||!isFree(cx,cy+dirs[k][1])))continue;
   var nc=ny*GW+nx;if(closed[nc])continue;
   var ng=g[cur]+(dirs[k][0]&&dirs[k][1]?1.414:1);
   if(g[nc]===undefined||ng<g[nc]){g[nc]=ng;f[nc]=ng+h(nc);from[nc]=cur;if(open.indexOf(nc)<0)open.push(nc)}
  }
 }
 if(!found)return[];
 var cells=[],c=tc;while(c!==undefined){cells.push(c);c=from[c]}cells.reverse();
 var pts=cells.map(function(c){return{x:(c%GW)*CELL+CELL/2-OFX,y:((c/GW)|0)*CELL+CELL/2-OFY}});
 var tcc=cellOf(x1,y1);if(isFree(tcc[0],tcc[1]))pts[pts.length-1]={x:x1,y:y1};
 /* 拉直路徑，走起來不會一格一格 */
 var out=[],i0=0,from0={x:x0,y:y0};
 while(i0<pts.length){
  var j=pts.length-1;
  while(j>i0&&!los(from0.x,from0.y,pts[j].x,pts[j].y))j--;
  out.push(pts[j]);from0=pts[j];i0=j+1;
 }
 return out;
}

/* 人物 */
var worldEl,vpEl;
function mkEnt(html,x,y,w,h,cls){
 var e=document.createElement('div');e.className='ent '+(cls||'');
 var q=iso(x,y);e.style.transform='translate('+q[0].toFixed(1)+'px,'+q[1].toFixed(1)+'px)';e.style.zIndex=Math.round(y+1000);
 e.innerHTML='<div class="in" style="width:'+w+'px;height:'+h+'px">'+html+'</div>';
 worldEl.appendChild(e);return e;
}
function mkChar(id,x,y,look,name,opt){
 opt=opt||{};
 var e=mkEnt(person(look)+(name?'<div class="nm">'+name+'</div>':'')+'<div class="mk" hidden></div>',x,y,60,100,'char'+(opt.flip?' flip':'')+(look&&look.img?' imgchar':''));
 var c={id:id,x:x,y:y,path:[],speed:(opt.speed||175)*1.3,el:e,face:opt.flip?-1:1,walking:false,onArrive:null,mk:e.querySelector('.mk'),follow:null};
 G.chars.push(c);return c;
}
function setMark(c,m){if(!c||!c.mk)return;c.mk.hidden=!m;c.mk.textContent=m||''}
function walkChar(c,x,y,cb){c.path=findPath(c.x,c.y,x,y);c.onArrive=cb||null;if(!c.path.length&&cb){var f=cb;c.onArrive=null;f()}}

var cam={x:900,y:420,s:1,tx:0,ty:0,offY:0};
function fitCam(){var vw=vpEl.clientWidth,vh=vpEl.clientHeight;cam.s=Math.max(.95,Math.min(1.15,Math.min(vw/760,vh/560)))}
function applyCam(snap){
 var P=G.player;if(!P)return;
 var vw=vpEl.clientWidth,vh=vpEl.clientHeight,k=snap?1:.1;
 var ps=cam.focus?iso(cam.focus[0],cam.focus[1]):iso(P.x,P.y);cam.x+=(ps[0]-cam.x)*k;cam.y+=((ps[1]+cam.offY/cam.s)-cam.y)*k;
 var tx=vw/2-cam.x*cam.s,ty=vh/2-cam.y*cam.s;
 tx=(ISO.SW*cam.s<=vw)?(vw-ISO.SW*cam.s)/2:Math.min(0,Math.max(vw-ISO.SW*cam.s,tx));
 ty=(ISO.SH*cam.s<=vh)?(vh-ISO.SH*cam.s)/2:Math.min(0,Math.max(vh-ISO.SH*cam.s,ty));
 cam.tx=tx;cam.ty=ty;
 worldEl.style.transform='translate3d('+tx+'px,'+ty+'px,0) scale('+cam.s+')';
}
function toWorld(e){var r=vpEl.getBoundingClientRect();return{x:(e.clientX-r.left-cam.tx)/cam.s-ISO.ox,y:((e.clientY-r.top-cam.ty)/cam.s-ISO.oy)/ISO.K}}

var last=0;
function tick(now){
 var dt=Math.min(.05,(now-last)/1000||0);last=now;
 for(var i=0;i<G.chars.length;i++){
  var c=G.chars[i],moved=false;
  if(c.path.length){
   var t=c.path[0],dx=t.x-c.x,dy=t.y-c.y,d=Math.hypot(dx,dy),step=c.speed*dt;
   if(d<=step){c.x=t.x;c.y=t.y;c.path.shift();if(!c.path.length&&c.onArrive){var f=c.onArrive;c.onArrive=null;f()}}
   else{c.x+=dx/d*step;c.y+=dy/d*step}
   if(Math.abs(dx)>1)c.face=dx>0?1:-1;
   moved=true;
  }else if(c.follow){
   var tg=c.follow,fx=tg.x-c.x,fy=tg.y-c.y,fd=Math.hypot(fx,fy);
   if(fd>c.followGap){var s2=Math.min(c.speed*dt*1.05,fd-c.followGap);c.x+=fx/fd*s2;c.y+=fy/fd*s2;if(Math.abs(fx)>1)c.face=fx>0?1:-1;moved=true}
  }
  var q=iso(c.x,c.y);c.el.style.transform='translate('+q[0].toFixed(1)+'px,'+q[1].toFixed(1)+'px)';
  c.el.style.zIndex=Math.round(c.y+1000);
  c.el.classList.toggle('walking',moved);
  c.el.classList.toggle('flip',c.face<0);
 }
 applyCam(false);
 requestAnimationFrame(tick);
}

/* ============ 平面版小工具：點擊圈圈、腳印標記 ============ */
function tapFx(x,y){
 var e=document.createElement('div');e.className='tapfx';var q=iso(x,y);e.style.left=q[0]+'px';e.style.top=q[1]+'px';
 worldEl.appendChild(e);setTimeout(function(){e.remove()},700);
}
function mkMarker(x,y,emoji){
 var e=document.createElement('div');e.className='cp';e.textContent=emoji;var q=iso(x,y);e.style.left=q[0]+'px';e.style.top=q[1]+'px';e.style.zIndex=Math.round(y+1000);
 worldEl.appendChild(e);return e;
}

var MGR=null;
/* ============ 首次註冊 → 蓋房子 → 被拜訪 ============
   資料存放：
   - residents/<我的id>            公開的居民資料與房子（所有登入的人都看得到）
   - messages/<自動id>              訪客留言 {to, from, text, ts}
   - data/users/<我的id>/progress   我自己的進度（只有我看得到）
   沒有寫入權限的人（公開連結的一般訪客）：資料只存在自己的手機（localStorage），別人看不到。 */
/* 不在 Claude 頁面裡（例如放到 Vercel）：沒有共享資料庫，變成「展示版」，資料只存在這部裝置 */
var STANDALONE=!(window.claude&&window.claude.use);
var DBX={db:null,user:null,uid:null,canWrite:true,ready:null,residents:{},houses:{},sub:false,saveT:0,saving:false,lastP:'',loaded:false};
var LSK='xb_me_v1',REG=null,NOCLOSE=false,PLOTS=[];
/* ---------- 正式版：連到 Vercel 後端（/api/app）。連不上就維持展示版 ---------- */
var WEB=false,WEBWHY='',TOKK='xb_tok';
DBX.token=null;DBX.webMe=null;DBX.polled=false;
function tokGet(){try{return localStorage.getItem(TOKK)||''}catch(e){return''}}
function tokSet(t){try{if(t)localStorage.setItem(TOKK,t);else localStorage.removeItem(TOKK)}catch(e){}}
function apiCall(op,body,tok){
 var t=tok===undefined?(DBX.token||admTok()):tok,ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},20000);
 var hd={'Content-Type':'application/json'};if(t)hd.Authorization='Bearer '+t;
 return fetch('/api/app?op='+op,{method:body===undefined?'GET':'POST',headers:hd,body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',signal:ctl?ctl.signal:undefined}).then(function(r){
  clearTimeout(tm);
  return r.json().catch(function(){return{}}).then(function(j){if(!r.ok){var e=new Error(j.error||('http'+r.status));e.status=r.status;e.data=j;throw e}return j});
 },function(e){clearTimeout(tm);throw e});
}
function probeWeb(){
 return new Promise(function(ok){
  if(!window.fetch||!/^https?:/.test(location.protocol)){ok(false);return}
  var done=false;function fin(v){if(!done){done=true;ok(v)}}
  setTimeout(function(){fin(false)},16000);
  function once(){
   return apiCall('ping',undefined,'').then(function(j){return j&&j.ok&&j.store},function(){
    /* 舊版伺服器沒有 ping：改用健康檢查 */
    return apiCall('health',undefined,'').then(function(j){if(!(j&&j.storage&&j.storage.ok&&j.secretOk))WEBWHY=(j&&j.storage&&j.storage.error)||'';return !!(j&&j.storage&&j.storage.ok&&j.secretOk)},function(){return false});
   });
  }
  once().then(function(v){if(v)fin(true);else return once().then(fin)}).catch(function(){fin(false)});
 });
}
function webAuthFail(e){
 if(!e||e.status!==401)return false;
 if(DBX.token){tokSet('');DBX.token=null;toast('登入過期了，請重新登入');setTimeout(function(){location.reload()},1600);return true}
 return false;
}

function lsGet(){try{var s=localStorage.getItem(LSK);return s?JSON.parse(s):{}}catch(e){return{}}}
function lsSet(o){try{localStorage.setItem(LSK,JSON.stringify(o))}catch(e){}}
function claudeUse(name){
 return new Promise(function(ok){
  var d=false;function fin(v){if(!d){d=true;ok(v||null)}}
  try{if(!window.claude||!window.claude.use){fin(null);return}
   window.claude.use(name).then(fin,function(){fin(null)});setTimeout(function(){fin(null)},4500)}catch(e){fin(null)}
 });
}
function initDB(){
 if(DBX.ready)return DBX.ready;
 if(STANDALONE){
  return DBX.ready=probeWeb().then(function(on){
   if(!on)return null;
   WEB=true;STANDALONE=false;
   var t=tokGet();if(!t)return null;
   return apiCall('me',{},t).then(function(j){DBX.token=t;DBX.uid=j.id;DBX.webMe=j}).catch(function(e){if(e.status===401||e.status===403)tokSet('')});
  });
 }
 return DBX.ready=Promise.all([claudeUse('db'),claudeUse('user')]).then(function(r){
  DBX.db=r[0];DBX.user=r[1];
  if(!DBX.user||!DBX.db)return null;
  return DBX.user.id().then(function(id){DBX.uid=id;return DBX.user.can('data.write')}).then(function(c){DBX.canWrite=(c!==false)}).catch(function(){});
 });
}
function dbOn(){return !!((DBX.db&&DBX.uid)||(WEB&&DBX.token&&DBX.uid))}
function myId(){return DBX.uid||'me'}

/* ---------- 讀寫我的資料 ---------- */
function loadProfile(){
 if(WEB)return Promise.resolve(DBX.webMe?DBX.webMe.profile:null);
 var local=lsGet().profile||null;
 if(!dbOn())return Promise.resolve(local);
 return DBX.db.doc('residents/'+DBX.uid).get().then(function(s){return s.exists?s.data():local}).catch(function(){return local});
}
function loadProgress(){
 if(WEB)return Promise.resolve(DBX.webMe?DBX.webMe.progress:null);
 var local=lsGet().progress||null;
 if(!dbOn())return Promise.resolve(local);
 return DBX.db.doc('data/users/'+DBX.uid+'/progress').get().then(function(s){return s.exists?s.data():local}).catch(function(){return local});
}
function progressData(){return{v:1,tipBook:S.tipBook||[],xp:S.xp,stamps:S.stamps,stampIcons:S.stampIcons,done:S.done,tips:S.tips,meCard:S.meCard,intent:S.intent,fs:S.fs,visited:S.visited,introSeen:S.introSeen}}
function applyProgress(p){
 if(!p)return;
 ['xp','tipBook','stamps','stampIcons','done','tips','meCard','intent','fs','visited','introSeen'].forEach(function(k){if(p[k]!==undefined&&p[k]!==null)S[k]=p[k]});
 setFS(S.fs||0);updateHUD();refreshMarks();refreshBoard();refreshPavilion();
}
function scheduleSave(){if(!S.reg||!DBX.loaded)return;clearTimeout(DBX.saveT);DBX.saveT=setTimeout(saveProgress,2500)}
function saveProgress(){
 if(!S.reg||!DBX.loaded)return;
 var p=progressData(),js=JSON.stringify(p);if(js===DBX.lastP)return;DBX.lastP=js;
 if(WEB){if(DBX.token&&!DBX.saving){DBX.saving=true;apiCall('save',{progress:p}).catch(function(e){DBX.lastP='';webAuthFail(e)}).then(function(){DBX.saving=false})}return}
 var l=lsGet();l.progress=p;lsSet(l);
 if(dbOn()&&DBX.canWrite&&!DBX.saving){DBX.saving=true;DBX.db.doc('data/users/'+DBX.uid+'/progress').set(p).catch(function(){}).then(function(){DBX.saving=false})}
}
function applyProfile(p){
 S.reg=p;S.me.name=p.name||'';S.me.job=p.job||'';S.me.skills=(p.skills||[]).slice();S.me.about=p.about||'';S.me.time=p.time||'';
 if(p.av&&IMG[p.av]){S.av.id=p.av}
 var lk=p.look||{};S.av.skin=lk.skin||null;S.av.hair=lk.hair||null;S.av.shirt=lk.shirt||null;S.av.pd=lk.pd||null;
 applyAv();
}
/* 家門鑰匙：系統自動產生的 4 位數，存在這部裝置上，使用者平常不用輸入。只有換手機時才需要 */
var KEYK='xb_homekey';
function keyGet(){try{return localStorage.getItem(KEYK)||''}catch(e){return''}}
function keySet(k){try{if(k)localStorage.setItem(KEYK,k);else localStorage.removeItem(KEYK)}catch(e){}}
function genKey(){return String(Math.floor(1000+Math.random()*9000))}
function webSaveProfile(p){
 if(!DBX.token){
  var R=REG||{};
  var key=genKey();
  return apiCall('register',{name:p.name,pin:key,slot:p.slot,slotMax:PLOTS.length,profile:p},'').then(function(j){
   keySet(key);DBX.token=j.token;DBX.uid=j.id;tokSet(j.token);j.profile.id=j.id;applyProfile(j.profile);DBX.residents[j.id]=j.profile;setTimeout(webPoll,50);return true;
  }).catch(function(e){return e&&e.data&&e.data.error==='nick'?'nick':false});
 }
 return apiCall('save',{profile:p}).then(function(j){var pr=j.profile||p;applyProfile(pr);DBX.residents[DBX.uid]=pr;return true}).catch(function(e){if(webAuthFail(e))return false;return e&&e.data&&e.data.error==='nick'?'nick':false});
}
function saveProfile(p){
 if(WEB)return webSaveProfile(p);
 var l=lsGet();l.profile=p;lsSet(l);
 applyProfile(p);
 if(dbOn()&&DBX.canWrite){
  var w=DBX.db.doc('residents/'+DBX.uid).set(p).then(function(){return true}).catch(function(){DBX.canWrite=false;return false});
  return Promise.race([w,new Promise(function(ok){setTimeout(function(){ok(false)},7000)})]);
 }
 return Promise.resolve(false);
}

/* ---------- 村子裡的地：自動找出空地 ---------- */
var PATHSEGS=[[900,1060,900,700],[900,640,900,360],[900,640,640,640],[900,640,1160,640],[640,640,640,660],[1160,640,1160,660],[640,640,330,480],[640,660,330,780],[900,760,650,905],[1160,660,1210,925],[1160,640,1440,440]];
function distSeg(px,py,s){var dx=s[2]-s[0],dy=s[3]-s[1],l2=dx*dx+dy*dy,t=l2?Math.max(0,Math.min(1,((px-s[0])*dx+(py-s[1])*dy)/l2)):0;return Math.hypot(px-(s[0]+t*dx),py-(s[1]+t*dy))}
function computePlots(){
 var fixed=[[900,1092]];
 var cands=[];
 for(var y=-540;y<=1640;y+=40)for(var x=-820;x<=2620;x+=40){
  var ok=true,pts=[[x-76,y-48],[x+76,y-48],[x-76,y],[x+76,y],[x,y-25],[x,y+72],[x-40,y+72],[x+40,y+72]];
  for(var i=0;i<pts.length&&ok;i++){var c=cellOf(pts[i][0],pts[i][1]);if(!isFree(c[0],c[1]))ok=false}
  if(!ok)continue;
  for(var j=0;j<ROADS.length&&ok;j++)if(distSeg(x,y,ROADS[j])<92||distSeg(x,y+72,ROADS[j])<44)ok=false;
  if(!ok)continue;
  if(Math.pow((x-900)/(272+100),2)+Math.pow((y-650)/(152+80),2)<1)continue;
  if(Math.hypot(x-1560,(y-790)*1.2)<300)continue;
  for(var k=0;k<fixed.length&&ok;k++)if(Math.hypot(x-fixed[k][0],y-fixed[k][1])<165)ok=false;
  if(!ok)continue;
  cands.push([x,y,Math.hypot(x-900,y-650)]);
 }
 cands.sort(function(a,b){return a[2]-b[2]});
 PLOTS=[];
 cands.forEach(function(c){if(PLOTS.length>=40)return;for(var i=0;i<PLOTS.length;i++)if(Math.hypot(c[0]-PLOTS[i][0],c[1]-PLOTS[i][1])<175)return;PLOTS.push([c[0],c[1]])});
 return PLOTS;
}
var SAMPLE_SLOTS=3;
function pickSlot(){
 var used={};Object.keys(DBX.residents).forEach(function(id){var r=DBX.residents[id];if(r&&r.slot!=null)used[r.slot]=1});
 for(var s=SAMPLE_SLOTS;s<PLOTS.length;s++)if(!used[s])return s;
 return SAMPLE_SLOTS+Math.floor(Math.random()*Math.max(1,PLOTS.length-SAMPLE_SLOTS));
}

/* ---------- 示範居民（讓空村子也看得到有人住） ---------- */
var SAMPLES=[
 {id:'demo1',name:'小美',job:'手作小幫手',skills:['縫補','拍照'],wants:['煮年菜'],time:'週末',av:'xiaoqi',style:0,sign:'小美的家',greet:'歡迎來我家，一起做手作！',about:'衣服破了、釦子掉了，都可以拿來給我補。',decor:'flower',slot:0,demo:true},
 {id:'demo2',name:'阿德',job:'修理顧問',skills:['修紗窗','搬重物','電腦文書'],wants:['台語'],time:'平日下午',av:'boss',style:1,sign:'阿德修理所',greet:'東西壞了，先拿來給我看看。',about:'紗窗破洞、搬重物、電腦打不開，都可以問我。',decor:'tree',slot:1,demo:true},
 {id:'demo3',name:'玉蘭阿嬤',job:'醃漬顧問',skills:['醃漬','煮年菜','老故事'],wants:['手機設定'],time:'平日上午',av:'grandma',style:2,sign:'玉蘭阿嬤家',greet:'進來坐，阿嬤煮了湯。',about:'醃蘿蔔、煮年菜的小撇步，我都教。',decor:'flower',slot:2,demo:true}
];
SAMPLES.forEach(function(s,i){s.ts=Date.now()-(i*2+1)*86400000});
function allResidents(){
 var out=[],real=0;
 Object.keys(DBX.residents).forEach(function(id){var r=DBX.residents[id];if(!r)return;var o={};for(var k in r)o[k]=r[k];o.id=id;out.push(o);real++});
 if(S.reg&&!DBX.residents[myId()]){var o2={};for(var k2 in S.reg)o2[k2]=S.reg[k2];o2.id=myId();o2.local=true;out.push(o2)}
 
 return out;
}
function findRes(id){var l=allResidents();for(var i=0;i<l.length;i++)if(l[i].id===id)return l[i];return null}
function isMine(r){return r.id===myId()&&!r.demo}

/* ---------- 房子長在村子裡 ---------- */
var HOUSE_WALLS=['#fbe3d0','#dcebd2','#e3e0f5','#fff0b8','#d4e9f7','#f7d6dc'],HOUSE_NAMES=['蜜桃色','薄荷綠','紫藤色','奶油黃','天空藍','玫瑰粉'];
function webPoll(){
 var t=DBX.token||admTok();if(!t)return;
 return apiCall('residents',{},t).then(function(j){var m={};(j.items||[]).forEach(function(r){m[r.id]=r});DBX.residents=m;DBX.polled=true;renderResidents()}).catch(function(e){webAuthFail(e)});
}
function subscribeResidents(){
 if(WEB){if(DBX.sub)return;DBX.sub=true;webPoll();setTimeout(webNotify,4000);setInterval(function(){if(!document.hidden)webNotify()},180000);setInterval(function(){if(!document.hidden)webPoll()},120000);document.addEventListener('visibilitychange',function(){if(!document.hidden)webPoll()});return}
 if(!dbOn()||DBX.sub)return;DBX.sub=true;
 try{DBX.db.collection('residents').onSnapshot(function(snap){var m={};snap.docs.forEach(function(d){m[d.id]=d.data()});DBX.residents=m;renderResidents()},function(){})}catch(e){}
}
var EFFSLOT={};
/* 兩戶選到同一塊地時，自動把後來的挪到下一塊空地，房子不會疊在一起（每台手機算出來都一樣） */
function resolveSlots(list){
 var n=PLOTS.length,out={},taken={};if(!n)return out;
 var arr=list.slice().sort(function(a,b){var sa=(a.slot|0)%n,sb=(b.slot|0)%n;if(sa!==sb)return sa-sb;return String(a.id)<String(b.id)?-1:1});
 arr.forEach(function(r){var s=(r.slot|0)%n,t=0;while(taken[s]&&t<n){s=(s+1)%n;t++}taken[s]=1;out[r.id]=s});
 return out;
}
function renderResidents(){
 if(!PLOTS.length)return;
 var list=allResidents(),seen={};
 EFFSLOT=resolveSlots(list);
 list.forEach(function(r){
  seen[r.id]=1;var key=JSON.stringify([r.style,r.sign,r.decor,EFFSLOT[r.id],r.name,!!r.local,r.lamps|0]),h=DBX.houses[r.id];
  if(h&&h.key===key)return;if(h)removeHouse(r.id);addHouse(r,key);
 });
 Object.keys(DBX.houses).forEach(function(id){if(!seen[id])removeHouse(id)});
 buildGrid();
}
var CPY=[22,22,22];
function addHouse(r,key){
 var pl=PLOTS[(EFFSLOT[r.id]!=null?EFFSLOT[r.id]:(r.slot|0))%PLOTS.length];if(!pl)return;
 var x=pl[0],y=pl[1],sv=Math.max(0,r.style|0),st=sv%10,shp=Math.min(2,Math.floor(sv/10)),mine=isMine(r),parts=[];
 var hv=house(HOUSE_WALLS[st]||HOUSE_WALLS[0],0,0,null,shp);parts.push(mkEnt(hv,x,y,ISO.lw,ISO.lh));
 var blk=[x-72,y-50,144,54];blocks.push(blk);
 var hh0=[84,108,150][shp]||108,pl=mkEnt('<div class="hplate" style="font-size:'+(function(t){var n=t.length;return n<=6?15:n<=9?14:n<=12?13:12})(r.sign||((r.name||'')+'的家'))+'px"><i></i><span>'+esc(r.sign||((r.name||'')+'的家'))+'</span></div>',x,y,300,34,'decor');pl.querySelector('.in').style.textAlign='center';
 pl.style.zIndex=Math.round(y+1004);pl.querySelector('.in').style.marginTop='-'+(shp===0?50:70)+'px';parts.push(pl);
 if(mine)pl.classList.add('mineSign');
 var rg=rng(Math.round(x*3+y)),cols=['#ee6c7e','#f8c94e','#fff7e6','#8ec5f0','#f59a4a'],extra=null;
 if(r.decor==='flower'){for(var i=0;i<7;i++)parts.push(mkEnt(flowerSVG(cols[i%5]),x-95+i*32+(rg()-.5)*10,y+14+rg()*26,16,22,'decor'))}
 else if(r.decor==='tree'){parts.push(mkEnt(tree(Math.round(x)%4),x+118,y+8,90,112));extra=[x+100,y-18,36,26];blocks.push(extra)}
 else if(r.decor==='couplet'){var cp=mkEnt('<svg viewBox="0 0 120 96" width="120" height="96" style="overflow:visible"><rect x="31" y="22" width="9" height="68" rx="1" fill="#E8505B" stroke="#B83944" stroke-width="1"/><rect x="80" y="22" width="9" height="68" rx="1" fill="#E8505B" stroke="#B83944" stroke-width="1"/><path d="M35.5 32 v11 M35.5 52 v11 M35.5 72 v9 M84.5 32 v11 M84.5 52 v11 M84.5 72 v9" stroke="#FFD45A" stroke-width="2.4" stroke-linecap="round"/><rect x="38" y="15" width="44" height="7" rx="1.5" fill="#E8505B" stroke="#B83944" stroke-width="1"/><rect x="50" y="36" width="20" height="20" rx="2" transform="rotate(45 60 46)" fill="#E8505B" stroke="#B83944" stroke-width="1"/><text x="60" y="52" text-anchor="middle" font-size="16" font-weight="900" fill="#FFD45A" font-family="\'Noto Sans TC\',sans-serif">福</text></svg>',x,y,120,96,'decor');cp.querySelector('.in').style.marginTop=(CPY[shp]||0)+'px';cp.style.zIndex=Math.round(y+1003);parts.push(cp)}
 else if(r.decor&&r.decor!=='none'&&typeof decorSVG==='function'){parts.push(mkEnt(decorSVG(r.decor),x-100,y+6,80,100,'decor'))}
 if((r.lamps|0)>0){var nl=Math.min(5,r.lamps|0);for(var li=0;li<nl;li++){var lx=x+(li-(nl-1)/2)*30,ln=mkEnt('<svg viewBox="0 0 26 44" width="26" height="44" style="overflow:visible"><path d="M13 0 V10" stroke="#8A6A4A" stroke-width="1.6"/><ellipse cx="13" cy="26" rx="20" ry="20" fill="#FFE27A" opacity=".42"/><rect x="9" y="8" width="8" height="4" rx="1.5" fill="#C9A06A"/><ellipse cx="13" cy="24" rx="10" ry="12.5" fill="#FFCF4A" stroke="#E09B00" stroke-width="1.2"/><path d="M13 11.5 V36.5 M7 14 Q5 24 7 34 M19 14 Q21 24 19 34" stroke="#E6A300" stroke-width="1" fill="none"/><rect x="10" y="36" width="6" height="3.5" rx="1.5" fill="#C9A06A"/></svg>',lx,y,26,44,'decor');ln.style.zIndex=Math.round(y+1003);ln.querySelector('.in').style.marginTop='-'+(hh0-10)+'px';parts.push(ln)}}
 var chars=[];if(!mine){var rc=mkChar('rc_'+r.id,x+96,y+40,{img:(IMG[r.av]?r.av:'xiaoqi'),pd:r.look&&r.look.pd,url:avUrl(r.av,r.look)},r.name||'',{flip:true,speed:150});chars.push(rc)}
 regLit(parts[0],x,y);
 var hel=parts[0],t2={id:'res:'+r.id,sr:function(){var q=hel.querySelector('.in').getBoundingClientRect();return[q.left,q.top,q.width,q.height]},depth:function(){return y},stand:[x,y+74],act:function(){openVisit(r.id)}};
 G.targets.push(t2);
 DBX.houses[r.id]={key:key,parts:parts,blk:blk,t:t2,x:x,y:y,extra:extra,chars:chars};updateLit();
}
function removeHouse(id){
 var h=DBX.houses[id];if(!h)return;
 h.parts.forEach(function(e){unregLit(e);e.remove()});(h.chars||[]).forEach(function(c){c.el.remove();var ci=G.chars.indexOf(c);if(ci>=0)G.chars.splice(ci,1)});
 var bi=blocks.indexOf(h.blk);if(bi>=0)blocks.splice(bi,1);
 if(h.extra){var ei=blocks.indexOf(h.extra);if(ei>=0)blocks.splice(ei,1)}
 var ti=G.targets.indexOf(h.t);if(ti>=0)G.targets.splice(ti,1);
 delete DBX.houses[id];
}
function goMyHouse(){var h=DBX.houses[myId()];if(h&&G.player)walkTo(h.x,h.y+74)}

/* ---------- 註冊精靈 ---------- */
function newReg(){
 var p=S.reg||{};
 return{name:p.name||'',job:p.job||'',skills:(p.skills||[]).slice(),wants:(p.wants||[]).slice(),about:p.about||'',time:p.time||'',av:p.av||S.av.id||'xiaoqi',look:{skin:(p.look&&p.look.skin)||S.av.skin||null,hair:(p.look&&p.look.hair)||S.av.hair||null,shirt:(p.look&&p.look.shirt)||S.av.shirt||null,pd:(p.look&&p.look.pd)||S.av.pd||null},style:p.style!=null?p.style:0,sign:p.sign||'',greet:p.greet||'歡迎來坐坐，一起聊聊天。',decor:p.decor||'flower',step:1,edit:!!S.reg,pin:'',pin2:'',agree:false,nickOK:''};
}
function openRegister(step){
 if(!REG||REG.done)REG=newReg();
 if(step)REG.step=step;
 modal(regHTML());
 if(NOCLOSE){var x=document.querySelector('#mbox .mx');if(x)x.style.display='none'}
}
function regHeader(){
 var t=['你是誰','你的本事','蓋你的家'][REG.step-1];
 return'<div class="mh"><span class="ic">🏠</span><div><h3>'+(REG.edit?'修改我的家':'歡迎搬來巷仔口')+'</h3><small>第 '+REG.step+' 步，共 3 步・'+t+'</small></div></div><div class="steps">'+[1,2,3].map(function(i){return'<i class="'+(i<=REG.step?'on':'')+'"></i>'}).join('')+'</div>';
}
function chipsHTML(list,sel,fn){return'<div class="chips">'+list.map(function(s){return'<button type="button" class="'+(sel.indexOf(s)>=0?'on':'')+'" onclick="'+fn+'(this,\''+s+'\')">'+s+'</button>'}).join('')+'</div>'}
function regHTML(){
 var R=REG,h=regHeader();
 if(R.step===1){
  h+='<label for="rgName">你的稱呼（大家怎麼叫你）</label><input id="rgName" maxlength="12" value="'+esc(R.name)+'" placeholder="例如：王阿嬤、小明" oninput="REG.name=this.value">';
  h+='<label>選一位像你的角色，再搭配顏色</label>'+lookPicker(R.av,R.look,'regAv','regSw');
  h+='<div class="mf">'+(NOCLOSE?'<button type="button" class="btn ol" onclick="regSkip()">先逛逛，晚點再填</button>':'<button type="button" class="btn ol" onclick="closeModal()">取消</button>')+'<button type="button" class="btn" onclick="regNext()">下一步 ›</button></div>';
 }else if(R.step===2){
  h+='<label>我會的事・自己寫（至少一項）</label><p class="mp" style="margin:0 0 4px">每個人都有可以給別人的本事，大小事都算。想到什麼寫什麼，例如：縫補衣服、教人用 LINE、種菜、陪人聊天、修腳踏車。</p>'+tagField('reg','skills','例如：縫補衣服');
  h+='<label for="rgAbout">用一句話說說你的拿手（選填）</label><input id="rgAbout" maxlength="40" value="'+esc(R.about)+'" placeholder="例如：衣服破了、拉鍊壞了都可以找我" oninput="REG.about=this.value">';
  h+='<label>我想學、想請人幫忙的事・自己寫（選填）</label>'+tagField('reg','wants','例如：學用手機訂車票');
  h+='<label>方便的時段</label><div class="chips" id="rgT">'+['平日上午','平日下午','週末','都可以'].map(function(t){return'<button type="button" class="'+(R.time===t?'on':'')+'" onclick="regTime(this,\''+t+'\')">'+t+'</button>'}).join('')+'</div>';
  h+='<label for="rgJob">想被叫做什麼？（選填，例如：縫補顧問）</label><input id="rgJob" maxlength="12" value="'+esc(R.job)+'" placeholder="自己取個頭銜" oninput="REG.job=this.value">';
  h+='<div class="mf"><button type="button" class="btn ol" onclick="regBack()">‹ 上一步</button><button type="button" class="btn" onclick="regNext()">下一步 ›</button></div>';
 }else{
  var sign=R.sign||((R.name||'我')+'的家');
  h+='<div class="hprev" id="rgPrev">'+regPrev()+'</div>';
  h+='<label>選一棟房子</label><div class="hcards">'+HOUSE_WALLS.map(function(w,i){var k=['house1','house2','house3'][i];return'<button type="button" class="hc'+(R.style===i?' on':'')+'" onclick="regStyle('+i+')" aria-label="'+HOUSE_NAMES[i]+'" aria-pressed="'+(R.style===i)+'"><span class="hsv">'+house(w,100,40,0)+'</span><span>'+HOUSE_NAMES[i]+'</span></button>'}).join('')+'</div>';
  h+='<label for="rgSign">門牌（掛在門上的字）</label><input id="rgSign" maxlength="10" value="'+esc(sign)+'" oninput="REG.sign=this.value;regPrevUp()">';
  h+='<label for="rgGreet">歡迎詞（客人一進來會看到）</label><input id="rgGreet" maxlength="30" value="'+esc(R.greet)+'" oninput="REG.greet=this.value">';
  h+='<label>門前的小東西</label><div class="chips" id="rgD">'+[['flower','🌼 小花園'],['tree','🌳 一棵小樹'],['none','都不要']].map(function(d){return'<button type="button" class="'+(R.decor===d[0]?'on':'')+'" onclick="regDecor(this,\''+d[0]+'\')">'+d[1]+'</button>'}).join('')+'</div>';
  if(WEB&&!R.edit)h+='<label class="sw"><input type="checkbox" '+(R.agree?'checked':'')+' onchange="REG.agree=this.checked"> 我了解：我的稱呼、本事和房子，村裡的鄰居與據點管理者都看得到；只有我自己能修改它們。我可以隨時在口袋手機裡刪除我的資料。</label>';
  h+='<div class="mf"><button type="button" class="btn ol" onclick="regBack()">‹ 上一步</button><button type="button" class="btn pk" onclick="regFinish()">🏠 '+(R.edit?'改好了':'蓋好了，住進巷仔口')+'</button></div>';
 }
 return h;
}
function regPrev(){
 var R=REG,sign=R.sign||((R.name||'我')+'的家'),k=['house1','house2','house3'][R.style]||'house1';
 return'<span class="hp">'+house(HOUSE_WALLS[R.style]||HOUSE_WALLS[0],144,54,4)+'</span><div class="hsign">'+esc(sign)+'</div><div class="hdec">'+(R.decor==='flower'?'🌼🌸🌼🌷🌼':R.decor==='tree'?'🌳':'')+'</div>';
}
function regPrevUp(){var e=$('#rgPrev');if(e)e.innerHTML=regPrev()}
function regSwSkin(v){REG.look.skin=v;regRe()}
function regSwHair(v){REG.look.hair=v;regRe()}
function regSwShirt(v){REG.look.shirt=v;regRe()}
function regRe(){modal(regHTML());if(NOCLOSE){var x=document.querySelector('#mbox .mx');if(x)x.style.display='none'}}
function regAv(id){REG.av=id;modal(regHTML());if(NOCLOSE){var x=document.querySelector('#mbox .mx');if(x)x.style.display='none'}}
function regSkill(b,s){var a=REG.skills,i=a.indexOf(s);if(i>=0){a.splice(i,1);b.classList.remove('on')}else{a.push(s);b.classList.add('on')}}
function regWant(b,s){var a=REG.wants,i=a.indexOf(s);if(i>=0){a.splice(i,1);b.classList.remove('on')}else{a.push(s);b.classList.add('on')}}
function regTime(b,t){REG.time=t;[].forEach.call(document.querySelectorAll('#rgT button'),function(x){x.classList.toggle('on',x===b)})}
function regDecor(b,d){REG.decor=d;[].forEach.call(document.querySelectorAll('#rgD button'),function(x){x.classList.toggle('on',x===b)});regPrevUp()}
function regStyle(i){REG.style=i;modal(regHTML());if(NOCLOSE){var x=document.querySelector('#mbox .mx');if(x)x.style.display='none'}}
function regNext(){
 if(REG.step===1){if(!REG.name.trim()){toast('先寫下你的稱呼，大家才知道怎麼叫你');var e=$('#rgName');if(e)e.focus();return}
  if(WEB&&!REG.edit){
   var nm=REG.name.trim();
   if(REG.nickOK!==nm){
    apiCall('nick',{name:nm},'').then(function(j){if(j.free){REG.nickOK=nm;regNext()}else toast('「'+nm+'」已經有人用了，請換一個稱呼（可以加上姓氏或數字）')}).catch(function(){toast('連不上伺服器，請稍後再試')});
    return;
   }
  }
 }
 if(REG.step===2){tagFlush('reg','skills');tagFlush('reg','wants');if(!REG.skills.length){toast('請至少寫下一件你會的事。每個人都有可以給別人的本事');var ti=$('#tgi_reg_skills');if(ti)ti.focus();return}if(!REG.sign)REG.sign=REG.name.trim()+'的家'}
 REG.step++;openRegister();
}
function regBack(){if(REG.step>1){REG.step--;openRegister()}}
function regSkip(){NOCLOSE=false;REG=null;closeModal();toast('好，先逛逛。之後在口袋手機裡，隨時可以蓋你的家');onboardDone(false)}
function regFinish(){
 var R=REG;if(!R.name.trim()){R.step=1;openRegister();toast('先寫下你的稱呼');return}
 if(WEB&&!R.edit&&!R.agree){toast('請先勾選「我了解」，才能蓋房子');return}
 var first=!R.edit,prof={name:R.name.trim().slice(0,12),job:(R.job||'').trim()||(R.skills[0]?R.skills[0]+'小幫手':''),skills:R.skills.slice(),wants:R.wants.slice(),about:(R.about||'').trim().slice(0,40),time:R.time||'都可以',av:R.av,look:{skin:R.look.skin||null,hair:R.look.hair||null,shirt:R.look.shirt||null,pd:R.look.pd||null},style:R.style,sign:(R.sign||'').trim()||(R.name.trim()+'的家'),greet:(R.greet||'').trim()||'歡迎來坐坐。',decor:R.decor,slot:S.reg&&S.reg.slot!=null?S.reg.slot:pickSlot(),ts:S.reg&&S.reg.ts?S.reg.ts:Date.now()};
 R.done=true;
 saveProfile(prof).then(function(cloud){
  if(WEB&&cloud!==true){R.done=false;if(cloud==='nick'){R.step=1;R.nickOK='';openRegister();toast('這個稱呼剛剛被別人用走了，請換一個')}else toast('連不上伺服器，資料還沒存好，請再按一次');return}
  DBX.loaded=true;NOCLOSE=false;closeModal();renderResidents();confetti();chime('win');
  goMyHouse();
  toast(cloud?'🏠 你的家蓋好了，別人也看得到喔':'🏠 你的家蓋好了（目前只有你看得到）');
  if(first)setTimeout(function(){onboardDone(true,cloud)},1400);
  scheduleSave();
 });
}

/* ---------- 開場：第一次來就跳出註冊 ---------- */
function startOnboarding(){
 G.busy=true;
 initDB().then(function(){initAdmin();return loadProfile()}).then(function(prof){
  subscribeResidents();
  if(prof){
   applyProfile(prof);
   return loadProgress().then(function(p){applyProgress(p);DBX.loaded=true;S.introSeen=true;S.reg=prof;G.busy=false;renderResidents();
    toast('歡迎回來，'+(prof.name||'')+'！');$('#hint').textContent='👆 點頭上有 ❗ 的居民，或點下面的按鈕';$('#hint').classList.remove('off');
    setTimeout(goMyHouse,600)});
  }
  G.busy=false;
  if(mgrFlag()){S.mgrMode=true;S.introSeen=true;initAdmin();toast('🛠 管理者模式（右側紫色按鈕）');return}
  NOCLOSE=true;openChooser();
 }).catch(function(){G.busy=false;if(!S.introSeen)mayorIntro()});
}
function onboardDone(registered,cloud){
 G.busy=false;
 if(!S.introSeen&&!DL)mayorIntro();
}

/* ---------- 拜訪與留言 ---------- */
function chipsRO(list){return list&&list.length?'<div class="chips ro">'+list.map(function(s){return'<span class="t">'+esc(s)+'</span>'}).join('')+'</div>':'<p class="mp">（還沒填）</p>'}
function openVisit(id){
 var r=findRes(id);if(!r)return;var mine=isMine(r);
 var h='<div class="mh"><span class="ic">🏠</span><div><h3>'+esc(r.sign||((r.name||'')+'的家'))+'</h3><small>'+(mine?'這是你的家':'你來拜訪 '+esc(r.name||''))+(r.demo?'（示範居民）':'')+'</small></div></div>';
 h+='<div class="vhead"><img src="'+avUrl(r.av,r.look)+'" alt=""><div class="vsay"><b>'+esc(r.name||'')+'</b>'+(r.job?'　<small>'+esc(r.job)+'</small>':'')+'<br>💬 '+esc(r.greet||'歡迎來坐坐。')+'</div></div>';
 h+='<label>可以給的事</label>'+chipsRO(r.skills)+(r.about?'<p class="mp">✍️ '+esc(r.about)+'</p>':'')+'<label>想學、想請人幫忙的事</label>'+chipsRO(r.wants)+'<label>方便的時段</label><p class="mp">🕒 '+esc(r.time||'都可以')+'</p>';
 if(typeof thxHTML==='function')h+=thxHTML(r.id);
 h+='<label>留言板</label><p class="mp" style="margin:0 0 4px">💬 留言板大家都看得到，不是私訊。</p><div class="vm" id="vmList">載入中…</div>';
 if(mine)h+='<div class="mf"><button type="button" class="btn ol" onclick="REG=null;openRegister(1)">✏️ 修改我的家</button></div>';
 else h+='<label for="vmMsg">留一句話給 '+esc(r.name||'')+'</label><input id="vmMsg" maxlength="60" placeholder="例如：路過看看，下次來學縫補！"><div class="mf"><button type="button" class="btn" onclick="visitSend(\''+esc(r.id)+'\')">留言</button></div>';
 modal(h);loadMsgs(r.id);
 if(!mine&&!S.visited[r.id]){S.visited[r.id]=1;gain(10,{stamp:true,icon:'🏠'});toast('🏠 拜訪了 '+(r.name||'')+'，蓋一個章')}
}
function msgsHTML(list){
 if(!list.length)return'<p class="mp">還沒有人留言。</p>';
 return list.map(function(m){var from=m.local?'我':(DBX.residents[m.from]&&DBX.residents[m.from].name)||'訪客';return'<div class="vmi"><b>'+esc(from)+'</b>：'+esc(m.text)+'</div>'}).join('');
}
function localMsgs(id){var l=lsGet();return(l.msgs&&l.msgs[id])||[]}
function loadMsgs(id){
 var r=findRes(id),el=$('#vmList');if(!el)return;
 if(WEB&&dbOn()&&!(r&&r.demo)){
  apiCall('msgs',{to:id}).then(function(j){var e2=$('#vmList');if(e2)e2.innerHTML=msgsHTML(j.items||[])}).catch(function(){var e3=$('#vmList');if(e3)e3.innerHTML='<p class="mp">暫時讀不到留言，請稍後再試。</p>'});
  return;
 }
 var loc=localMsgs(id).map(function(m){return{from:myId(),text:m.text,ts:m.ts,local:true}});
 if(!dbOn()||(r&&r.demo)){el.innerHTML=msgsHTML(loc.sort(function(a,b){return b.ts-a.ts}).slice(0,12));return}
 DBX.db.collection('messages').where('to','==',id).orderBy('ts','desc').limit(20).get().then(function(snap){
  var arr=snap.docs.map(function(d){return d.data()}).concat(loc.filter(function(m){return false}));
  var e2=$('#vmList');if(e2)e2.innerHTML=msgsHTML(arr);
 }).catch(function(){var e3=$('#vmList');if(e3)e3.innerHTML=msgsHTML(loc)});
}
function visitSend(id){
 var inp=$('#vmMsg'),t=inp?inp.value.trim():'';if(!t){toast('先寫一句話再送出');return}
 var r=findRes(id),msg={to:id,from:myId(),text:t.slice(0,60),ts:Date.now()};
 if(WEB&&dbOn()&&r&&!r.demo){
  apiCall('say',{to:id,text:t}).then(function(){inp.value='';toast('✉️ 留言送出了');gain(5,{});loadMsgs(id)}).catch(function(e){if(webAuthFail(e))return;toast(e.status===429?'慢一點喔，隔幾秒再留言':'留言沒送出去，請再試一次')});
  return;
 }
 function localSave(){var l=lsGet();l.msgs=l.msgs||{};(l.msgs[id]=l.msgs[id]||[]).push({text:msg.text,ts:msg.ts});lsSet(l);inp.value='';loadMsgs(id)}
 if(dbOn()&&DBX.canWrite&&r&&!r.demo){
  DBX.db.collection('messages').add(msg).then(function(){inp.value='';toast('✉️ 留言送出了');gain(5,{});loadMsgs(id)}).catch(function(){DBX.canWrite=false;localSave();toast('目前是參觀身分，留言只有你看得到')});
 }else{
  localSave();toast(r&&r.demo?'✉️ 留言送出了':'目前是參觀身分，留言只有你看得到');
  if(r&&r.demo){gain(5,{});setTimeout(function(){var e=$('#vmList');if(e)e.innerHTML='<div class="vmi"><b>'+esc(r.name)+'</b>：謝謝你來拜訪！</div>'+e.innerHTML},900)}
 }
}
function openMyHouse(){
 if(!S.reg){NOCLOSE=false;REG=null;openRegister(1);return}
 goMyHouse();
 openVisit(myId());
}

/* 門牌永遠浮在面向鏡頭的那一側，不會被房子擋住 */
/* ---------- 第一次來：先分居民／管理者 ---------- */
function openChooser(){
 NOCLOSE=true;
 modal('<div class="mh"><span class="ic">👋</span><div><h3>歡迎來到巷伴小世界</h3><small>請選你的身分</small></div></div>'+
  '<button type="button" class="rolebtn" onclick="'+(WEB?'openResidentEntry()':'REG=newReg();openRegister(1)')+'"><b>🏠 我是居民</b><span>'+(WEB?'第一次來蓋房子，或回到我的家':'第一次來？先填資料、蓋一棟自己的房子')+'</span></button>'+
  '<button type="button" class="rolebtn mg" onclick="openMgrLogin(true)"><b>🔐 我是據點管理者</b><span>需要密碼，由計畫團隊提供</span></button>'+(STANDALONE?'<p class="mp" style="margin-top:8px">展示版：你填的資料只存在這部裝置，不會傳給別人。'+(WEBWHY?'<br><small>（雲端資料庫還沒設定好：'+esc(WEBWHY)+'）</small>':'')+'</p>':''));
 var x=document.querySelector('#mbox .mx');if(x)x.style.display='none';
}

function openResidentEntry(){
 NOCLOSE=true;
 modal('<div class="mh"><span class="ic">🏠</span><div><h3>我是居民</h3><small>第一次來，還是已經有家了？</small></div></div>'+
  '<button type="button" class="rolebtn" onclick="REG=newReg();openRegister(1)"><b>✨ 第一次來</b><span>填資料、蓋一棟自己的房子，不用設密碼</span></button>'+
  '<button type="button" class="rolebtn" onclick="openLogin()"><b>🔑 我已經有家了</b><span>同一部手機會自動記住你；換手機才要輸入鑰匙</span></button>'+
  '<div class="mf"><button type="button" class="btn ol" onclick="openChooser()">‹ 返回</button></div>');
 var x=document.querySelector('#mbox .mx');if(x)x.style.display='none';
}
function openLogin(){
 NOCLOSE=true;
 modal('<div class="mh"><span class="ic">🔑</span><div><h3>回到我的家</h3><small>換了新手機，才需要這一步</small></div></div>'+
  '<label for="lgName">你的稱呼</label><input id="lgName" maxlength="12" autocomplete="username" placeholder="註冊時寫的稱呼">'+
  '<label for="lgPin">家門鑰匙（4 位數字，在舊手機的「口袋手機 → 設定」裡看得到）</label><input id="lgPin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="current-password" placeholder="例如：1234" onkeydown="if(event.key===\'Enter\')webLogin()">'+
  '<p class="mp" id="lgMsg">找不到鑰匙？請找據點的工作人員幫你查。</p>'+
  '<div class="mf"><button type="button" class="btn ol" onclick="openResidentEntry()">‹ 返回</button><button type="button" class="btn" onclick="webLogin()">進去</button></div>');
 var x=document.querySelector('#mbox .mx');if(x)x.style.display='none';
 setTimeout(function(){var e=$('#lgName');if(e)e.focus()},60);
}
function webLogin(){
 var n=$('#lgName'),p=$('#lgPin'),m=$('#lgMsg');if(!n||!p)return;
 if(!n.value.trim()||!/^\d{4}$/.test(p.value)){m.style.color='#c0392b';m.textContent='請輸入稱呼和 4 位數字鑰匙';return}
 m.style.color='';m.textContent='檢查中…';
 apiCall('login',{name:n.value.trim(),pin:p.value},'').then(function(j){
  keySet(p.value);DBX.token=j.token;DBX.uid=j.id;tokSet(j.token);DBX.webMe=j;
  var prof=j.profile;applyProfile(prof);applyProgress(j.progress);DBX.loaded=true;S.introSeen=true;S.reg=prof;G.busy=false;NOCLOSE=false;closeModal();
  DBX.residents[j.id]=prof;webPoll();renderResidents();
  toast('歡迎回來，'+(prof.name||'')+'！');$('#hint').textContent='👆 點頭上有 ❗ 的居民，或點下面的按鈕';$('#hint').classList.remove('off');
  setTimeout(goMyHouse,600);
 }).catch(function(e){
  var d=e.data||{};p.value='';m.style.color='#c0392b';
  m.textContent=e.status===423?'輸錯太多次了，請 '+d.mins+' 分鐘後再試，或請工作人員幫你查鑰匙。':e.status===401?'稱呼或鑰匙不對'+(d.left!=null&&d.left<5?'（還有 '+d.left+' 次機會）':'')+'。':'連不上伺服器，請稍後再試。';
 });
}
/* ---------- 正式版帳號：登出、改密碼、刪除 ---------- */
function webLogout(){tokSet('');keySet('');DBX.token=null;try{localStorage.removeItem(LSK)}catch(e){}mgrSet(false);admTokSet('');location.reload()}
function delAsk(){
 modal('<div class="mh"><span class="ic">🗑</span><div><h3>刪除我的帳號？</h3><small>無法復原</small></div></div>'+
  '<p class="mp">會刪掉：你的房子和你的進度。別人留給你的留言也會一起刪除。</p><p class="mp">刪除後，這個稱呼就可以被別人使用。</p>'+
  '<div class="mf"><button type="button" class="btn ol" onclick="closeModal()">取消</button><button type="button" class="btn pk" onclick="delMe()">確定刪除</button></div>');
}
function delMe(){apiCall('delme',{}).then(function(){webLogout()}).catch(function(){toast('刪除失敗，請稍後再試')})}
document.addEventListener('visibilitychange',function(){if(document.hidden&&WEB)saveProgress()});

/* ---------- 重新開始：清掉「我自己」的資料，重新體驗第一次進來 ---------- */
function resetAsk(){
 modal('<div class="mh"><span class="ic">🔄</span><div><h3>重新開始？</h3><small>當作第一次進來，重新體驗一遍</small></div></div>'+
  '<p class="mp">這會清除：你的房子、你的進度（經驗值、印章、任務）、你的留言紀錄，以及這部手機上的管理者登入。</p><p class="mp">只清你自己的，別人的房子和資料都不受影響。清除後無法復原。</p>'+
  '<div class="mf"><button type="button" class="btn ol" onclick="closeModal()">取消</button><button type="button" class="btn pk" onclick="resetMe()">確定清除，重新開始</button></div>');
}
function resetMe(){
 var jobs=[];
 if(dbOn()&&DBX.canWrite){
  jobs.push(DBX.db.doc('residents/'+DBX.uid).delete().catch(function(){}));
  jobs.push(DBX.db.doc('data/users/'+DBX.uid+'/progress').delete().catch(function(){}));
 }
 try{[LSK,MGR_KEY,MGR_FAIL].forEach(function(k){localStorage.removeItem(k)})}catch(e){}
 var wait=Promise.race([Promise.all(jobs),new Promise(function(ok){setTimeout(ok,5000)})]);
 return wait.then(function(){
  clearTimeout(DBX.saveT);
  S.xp=120;S.stamps=3;S.stampIcons=['🌸','🍀','🏮'];S.done={};S.tips=[];S.meCard=false;S.intent='';S.visited={};S.reg=null;S.introSeen=false;S.mgrMode=false;
  S.me={name:'',job:'',skills:[],time:''};S.posts=[];S.mails=[];S.mailNew=false;S.av.id='xiaoqi';S.av.skin=S.av.hair=S.av.shirt=null;S.av.pd=null;
  setFS(0);DBX.loaded=false;DBX.lastP='';REG=null;ADM.confirm=null;
  if(DBX.uid&&DBX.residents[DBX.uid])delete DBX.residents[DBX.uid];
  var b=$('#admbtn');if(b)b.remove();
  var P=G.player;if(P){P.x=900;P.y=600;P.path=[]}
  NOCLOSE=false;closeModal();
  renderResidents();refreshMarks();refreshBoard();refreshMailbox();refreshPavilion();applyAv();updateHUD();
  $('#hint').classList.add('off');
  openChooser();
 });
}

/* ---------- 自己寫能力：輸入文字 → 變成一個一個標籤 ---------- */
function tagArr(ctx,f){return ctx==='reg'?REG[f]:S.me[f]}
function tagNorm(s){return String(s).replace(/^[#＃\s]+/,'').replace(/\s+/g,' ').trim().slice(0,14)}
function tagAddText(ctx,f,text){
 var arr=tagArr(ctx,f),parts=String(text).split(/[,，、;；\n]+/),added=0;
 parts.forEach(function(p){p=tagNorm(p);if(!p)return;
  if(arr.length>=8){toast('最多寫 8 項，太多會讓人看不清楚');return}
  if(arr.some(function(x){return x.toLowerCase()===p.toLowerCase()}))return;
  arr.push(p);added++});
 return added;
}
function tagsInner(ctx,f){
 var arr=tagArr(ctx,f);
 return arr.length?arr.map(function(s,i){return'<span class="tg">'+esc(s)+'<button type="button" aria-label="移除 '+esc(s)+'" onclick="tagDel(\''+ctx+'\',\''+f+'\','+i+')">×</button></span>'}).join(''):'<span class="tgempty">還沒寫。在下面打字，再按「＋ 加入」</span>';
}
function suggHTML(ctx,f){
 var arr=tagArr(ctx,f);
 return SKILLS.filter(function(s){return arr.indexOf(s)<0}).slice(0,6).map(function(s){return'<button type="button" onclick="tagPick(\''+ctx+'\',\''+f+'\',\''+s+'\')">+ '+s+'</button>'}).join('');
}
function tagField(ctx,f,ph){
 return'<div class="tagbox"><div class="tags" id="tags_'+ctx+'_'+f+'">'+tagsInner(ctx,f)+'</div>'+
  '<div class="tagrow"><input id="tgi_'+ctx+'_'+f+'" maxlength="40" autocomplete="off" placeholder="'+ph+'" onkeydown="tagKey(event,\''+ctx+'\',\''+f+'\')"><button type="button" class="btn sm" id="tgb_'+ctx+'_'+f+'" onclick="tagAdd(\''+ctx+'\',\''+f+'\')">＋ 加入</button></div>'+
  '<div class="sugg">想不到？看看別人怎麼寫，點一下就加進去：<span id="sugg_'+ctx+'_'+f+'">'+suggHTML(ctx,f)+'</span></div></div>';
}
function tagRender(ctx,f){
 var el=$('#tags_'+ctx+'_'+f);if(!el)return;el.innerHTML=tagsInner(ctx,f);
 var sg=$('#sugg_'+ctx+'_'+f);if(sg)sg.innerHTML=suggHTML(ctx,f);
 if(ctx==='me'&&typeof mePv==='function')mePv();
}
function tagAdd(ctx,f){var i=$('#tgi_'+ctx+'_'+f);if(!i)return;tagAddText(ctx,f,i.value);i.value='';tagRender(ctx,f);i.focus()}
function tagKey(e,ctx,f){if(e.key==='Enter'||e.key===','||e.key==='，'||e.key==='、'){e.preventDefault();tagAdd(ctx,f)}}
function tagDel(ctx,f,i){tagArr(ctx,f).splice(i,1);tagRender(ctx,f)}
function tagPick(ctx,f,s){tagAddText(ctx,f,s);tagRender(ctx,f)}
function tagFlush(ctx,f){var i=$('#tgi_'+ctx+'_'+f);if(i&&i.value.trim()){tagAddText(ctx,f,i.value);i.value='';tagRender(ctx,f)}}

/* ============ 管理後台（只有擁有者看得到入口）============
   資料來源：residents（居民）、messages（留言）。
   注意：只包含「有寫入權限」的人；用公開連結進來的一般訪客資料只存在他們自己的手機，這裡看不到。 */
var ADM={tab:'sum',msgs:[],loaded:false,confirm:null,owner:false,canMod:false};
var MGR_KEY='xb_mgr',MGR_FAIL='xb_mgr_fail',MGR_HOURS=8;

/* ---------- 管理者身分：擁有者，或輸入密碼的人 ---------- */
function admTok(){try{var o=JSON.parse(localStorage.getItem('xb_admtok')||'null');return o&&o.until>Date.now()?o.t:''}catch(e){return''}}
function admTokSet(t,hours){try{if(t)localStorage.setItem('xb_admtok',JSON.stringify({t:t,until:Date.now()+(hours||8)*3600e3-60000}));else localStorage.removeItem('xb_admtok')}catch(e){}}
function mgrFlag(){try{var o=JSON.parse(localStorage.getItem(MGR_KEY)||'null');return !!(o&&o.until>Date.now())&&(!WEB||!!admTok())}catch(e){return false}}
function mgrSet(on){try{if(on)localStorage.setItem(MGR_KEY,JSON.stringify({until:Date.now()+MGR_HOURS*3600e3}));else localStorage.removeItem(MGR_KEY)}catch(e){}}
function hex2buf(h){var b=new Uint8Array(h.length/2);for(var i=0;i<b.length;i++)b[i]=parseInt(h.substr(i*2,2),16);return b}
function buf2hex(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2)}).join('')}
function mgrDerive(pw){
 if(!MGR)return Promise.reject(new Error('nomgr'));
 if(!window.crypto||!crypto.subtle)return Promise.reject(new Error('nocrypto'));
 var norm=String(pw).replace(/[\s-]/g,'').toLowerCase();
 return crypto.subtle.importKey('raw',new TextEncoder().encode(norm),'PBKDF2',false,['deriveBits']).then(function(k){return crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:hex2buf(MGR.salt),iterations:MGR.iter},k,256)}).then(buf2hex);
}
function mgrLocked(){try{var f=JSON.parse(localStorage.getItem(MGR_FAIL)||'null');return f&&f.until>Date.now()?Math.ceil((f.until-Date.now())/1000):0}catch(e){return 0}}
function mgrFailed(){try{var f=JSON.parse(localStorage.getItem(MGR_FAIL)||'null')||{n:0,until:0};f.n=(f.n||0)+1;if(f.n>=5){f.until=Date.now()+60000*Math.min(30,Math.pow(2,f.n-5));}localStorage.setItem(MGR_FAIL,JSON.stringify(f))}catch(e){}}
function mgrClearFail(){try{localStorage.removeItem(MGR_FAIL)}catch(e){}}
function isOwnerNow(){return DBX.user&&DBX.user.isOwner?DBX.user.isOwner().catch(function(){return false}):Promise.resolve(false)}
function openMgrLogin(fromChooser){
 {
  var lock=mgrLocked();
  modal('<div class="mh"><span class="ic">🔐</span><div><h3>管理者入口</h3><small>給據點的工作人員，密碼由計畫團隊提供</small></div></div>'+
   '<label for="mgPw">管理者密碼</label><input id="mgPw" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="請輸入管理者密碼" onkeydown="if(event.key===\'Enter\')mgrSubmit()">'+
   '<p class="mp" id="mgMsg">'+(lock?'輸錯太多次，請 '+lock+' 秒後再試。':'大小寫不拘，橫線可以省略。')+'</p>'+
   '<div class="mf"><button type="button" class="btn ol" onclick="'+(fromChooser?'openChooser()':'closeModal()')+'">‹ 返回</button><button type="button" class="btn" onclick="mgrSubmit()">進入</button></div>');
  if(NOCLOSE){var x=document.querySelector('#mbox .mx');if(x)x.style.display='none'}
  setTimeout(function(){var e=$('#mgPw');if(e)e.focus()},60);
 }
}
function mgrSubmit(){
 var e=$('#mgPw'),msg=$('#mgMsg');if(!e)return;
 if(WEB){
  if(!e.value.trim()){msg.textContent='請輸入密碼';return}
  msg.style.color='';msg.textContent='檢查中…';
  apiCall('adm_login',{password:e.value},'').then(function(j){admTokSet(j.token,j.hours);mgrEnter(false)}).catch(function(er){
   var d=er.data||{};e.value='';msg.style.color='#c0392b';
   msg.textContent=er.status===423?'輸錯太多次，請 '+d.mins+' 分鐘後再試。':er.status===401?'密碼不對'+(d.left!=null&&d.left<5?'（還有 '+d.left+' 次機會）':'')+'。':er.status===503?'伺服器還沒有設定管理者密碼，請看網站的 /status 頁面。':'連不上伺服器，請稍後再試。';
  });
  return;
 }
 if(!MGR){msg.style.color='#c0392b';msg.textContent='目前沒有連到伺服器，無法使用管理者功能。請看網站的 /status 頁面。';return}
 var lock=mgrLocked();if(lock){msg.textContent='輸錯太多次，請 '+lock+' 秒後再試。';return}
 if(!e.value.trim()){msg.textContent='請輸入密碼';return}
 msg.textContent='檢查中…';
 mgrDerive(e.value).then(function(h){
  if(h===MGR.hash){mgrClearFail();mgrEnter(false)}
  else{mgrFailed();e.value='';var l=mgrLocked();msg.textContent=l?'輸錯太多次，請 '+l+' 秒後再試。':'密碼不對，再試一次。';msg.style.color='#c0392b'}
 }).catch(function(){msg.textContent='這個環境無法驗證密碼，請改用手機或電腦的瀏覽器開啟。'});
}
function mgrEnter(isOwner){
 if(!isOwner)mgrSet(true);
 if(WEB){ADM.owner=true;ADM.canMod=true;subscribeResidents();webPoll()}
 NOCLOSE=false;closeModal();
 S.introSeen=true;S.mgrMode=true;DBX.loaded=DBX.loaded||false;
 if(!S.reg)G.busy=false;
 initAdmin();toast('🛠 已進入管理者模式');
 setTimeout(function(){openAdmin('sum')},400);
}
function mgrLogout(){mgrSet(false);admTokSet('');S.mgrMode=false;var b=$('#admbtn');if(b)b.remove();closeModal();toast('已登出管理者')}
function initAdmin(){
 if($('#admbtn'))return;
 var asMgr=mgrFlag();
 Promise.all([isOwnerNow(),DBX.user&&DBX.user.canEdit?DBX.user.canEdit().catch(function(){return false}):Promise.resolve(false)]).then(function(r){
  ADM.owner=r[0]||WEB;ADM.canMod=r[0]||r[1]||WEB;
  if(!(asMgr||S.mgrMode))return;
  if($('#admbtn'))return;
  var b=document.createElement('button');b.id='admbtn';b.type='button';b.setAttribute('aria-label','管理後台');b.textContent='🛠';
  b.addEventListener('click',function(){ac();if(G.busy&&!modalOpen)return;openAdmin()});
  document.getElementById('game').appendChild(b);
 });
}
function realResidents(){
 var out=[];
 if(STANDALONE){allResidents().forEach(function(r){var o={};for(var k in r)o[k]=r[k];out.push(o)});return out.sort(function(a,b){return(a.ts||0)-(b.ts||0)})}Object.keys(DBX.residents).forEach(function(id){var r=DBX.residents[id];if(!r)return;var o={};for(var k in r)o[k]=r[k];o.id=id;out.push(o)});
 return out.sort(function(a,b){return(a.ts||0)-(b.ts||0)});
}
function admName(id){var r=DBX.residents[id];return r&&r.name?r.name:'（已移除／未註冊）'}
function admDate(ts){if(!ts)return'—';var d=new Date(ts);function z(n){return n<10?'0'+n:n}return d.getFullYear()+'/'+z(d.getMonth()+1)+'/'+z(d.getDate())+' '+z(d.getHours())+':'+z(d.getMinutes())}
function admDay(ts){var d=new Date(ts);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function admLoadMsgs(){
 if(WEB){
  return apiCall('adm_list',{},admTok()).then(function(j){var m={};(j.items||[]).forEach(function(r){m[r.id]=r});DBX.residents=m;ADM.msgs=j.msgs||[];ADM.loaded=true;ADM.err=false;renderResidents();return Promise.all([apiCall('board_list',{},admTok()),apiCall('card_list',{},admTok())]).then(function(r){ADM.posts=r[0].items||[];ADM.cards=r[1].items||[]}).catch(function(){}).then(function(){return ADM.msgs})}).catch(function(e){ADM.loaded=true;ADM.err=true;if(e.status===401||e.status===403){mgrSet(false);admTokSet('');ADM.err='expired'}return ADM.msgs});
 }
 if(!dbOn())return Promise.resolve([]);
 return DBX.db.collection('messages').orderBy('ts','desc').limit(300).get().then(function(s){ADM.msgs=s.docs.map(function(d){var o=d.data()||{};return{id:d.id,to:o.to,from:o.from,text:o.text,ts:o.ts}});ADM.loaded=true;return ADM.msgs}).catch(function(){ADM.loaded=true;return ADM.msgs});
}
function openAdmin(tab){
 if(tab)ADM.tab=tab;
 modal('<div class="mh"><span class="ic">🛠</span><div><h3>管理後台</h3><small>讀取中…</small></div></div>');
 admLoadMsgs().then(function(){modal(admHTML())});
}
function admTabs(){
 return'<div class="admtabs">'+[['sum','總覽'],['match','供需配對'],['res','居民'],['msg','留言']].concat(WEB?[['brd','公佈欄']]:[]).concat([['exp','匯出']]).map(function(t){return'<button type="button" class="'+(ADM.tab===t[0]?'on':'')+'" onclick="ADM.tab=\''+t[0]+'\';ADM.confirm=null;modal(admHTML())">'+t[1]+'</button>'}).join('')+'</div>';
}
function admBars(rows,max){
 if(!rows.length)return'<p class="mp">還沒有資料。</p>';
 return'<div class="admbars">'+rows.map(function(r){return'<div class="abr"><span class="al">'+esc(r[0])+'</span><span class="ab"><i style="width:'+Math.max(4,Math.round(r[1]/Math.max(1,max)*100))+'%"></i></span><span class="an">'+r[1]+'</span></div>'}).join('')+'</div>';
}
/* 居民自己寫的能力文字很多樣：「縫補」「縫補衣服」算同一類 */
function skNorm(s){return String(s).toLowerCase().replace(/[\s、，,。.!！?？~～\-_\/()（）「」『』"'“”‘’]+/g,'').replace(/^(想要學習|想要學|想學習|想學|想請人教|想請教|學習|請教|學)/,'')}
function skSame(x,y){var a=skNorm(x),b=skNorm(y);if(!a||!b)return false;if(a===b)return true;return a.length>=2&&b.length>=2&&(a.indexOf(b)>=0||b.indexOf(a)>=0)}
function uniqPeople(list){var seen={},out=[];list.forEach(function(p){if(!seen[p.id]){seen[p.id]=1;out.push(p)}});return out}
function admClusters(R){
 var items=[];
 R.forEach(function(r){(r.skills||[]).forEach(function(s){items.push({t:s,kind:'give',who:{id:r.id,name:r.name}})});(r.wants||[]).forEach(function(s){items.push({t:s,kind:'want',who:{id:r.id,name:r.name}})})});
 var cl=[];
 items.forEach(function(it){
  var hit=null;for(var i=0;i<cl.length&&!hit;i++){if(cl[i].terms.some(function(t){return skSame(t,it.t)}))hit=cl[i]}
  if(!hit){hit={terms:[],give:[],want:[]};cl.push(hit)}
  if(hit.terms.indexOf(it.t)<0)hit.terms.push(it.t);hit[it.kind].push(it.who);
 });
 cl.forEach(function(c){c.give=uniqPeople(c.give);c.want=uniqPeople(c.want);c.label=c.terms.slice().sort(function(x,y){return x.length-y.length})[0]});
 return cl;
}
function admCount(list,key){var c={};list.forEach(function(r){(r[key]||[]).forEach(function(s){c[s]=(c[s]||0)+1})});return Object.keys(c).map(function(k){return[k,c[k]]}).sort(function(a,b){return b[1]-a[1]})}
function admHTML(){
 var R=realResidents(),h='<div class="mh"><span class="ic">🛠</span><div><h3>管理後台</h3><small>管理者專用・共 '+R.length+' 位居民、'+ADM.msgs.length+' 則留言</small></div></div>'+admTabs();
 if(WEB)h+=ADM.err==='expired'?'<p class="mp" style="color:#c0392b">⚠️ 管理者登入已經過期，請按下面「登出管理者」後重新登入。</p>':ADM.err?'<p class="mp" style="color:#c0392b">⚠️ 這次沒有讀到最新資料，請關掉後再打開。</p>':'<p class="mp" style="color:#2d7a3e">✅ 已連線到雲端資料庫：下面是所有居民的真實資料。管理者登入 8 小時後會自動登出。</p>';
 else if(STANDALONE)h+='<p class="mp" style="color:#8a5a00">📌 這是展示版：沒有連接共享資料庫，下面是 3 位示範居民加上這部裝置上的註冊資料，用來展示後台長什麼樣子。正式使用時，這裡會是所有居民的真實資料。</p>';
 else if(!dbOn())h+='<p class="mp" style="color:#c0392b">⚠️ 目前連不到共享資料（需要登入 Claude 帳號並被分享這個頁面），下面的統計是空的。</p>';
 else if(STANDALONE){}
 else if(!ADM.owner)h+=DBX.canWrite===false?'<p class="mp">🔒 這個帳號只能看統計和匯出，不能修改資料（需要被分享為「貢獻者」以上）。</p>':'<p class="mp">🔒 這個帳號不是擁有者：可以看統計、匯出、刪除留言；「移除居民」只有擁有者能做。</p>';
 if(ADM.tab==='sum'){
  var now=Date.now(),day=86400000,today=R.filter(function(r){return r.ts&&now-r.ts<day}).length,week=R.filter(function(r){return r.ts&&now-r.ts<7*day}).length;
  h+='<div class="admkpi"><div><b>'+R.length+'</b>居民</div><div><b>'+today+'</b>今天新增</div><div><b>'+week+'</b>近 7 天</div><div><b>'+ADM.msgs.length+'</b>留言</div></div>';
  var days={};R.forEach(function(r){if(r.ts){var k=admDay(r.ts);days[k]=(days[k]||0)+1}});
  var tl=[];for(var i=13;i>=0;i--){var d=new Date(now-i*day),k=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();tl.push([(d.getMonth()+1)+'/'+d.getDate(),days[k]||0])}
  var mx=Math.max.apply(null,tl.map(function(x){return x[1]}).concat([1]));
  h+='<label>近 14 天新增居民</label><div class="admtl">'+tl.map(function(x){return'<span title="'+x[0]+'：'+x[1]+' 位"><i style="height:'+Math.round(x[1]/mx*100)+'%"></i><em>'+x[0].split('/')[1]+'</em></span>'}).join('')+'</div>';
  var CL=admClusters(R),g=CL.filter(function(c){return c.give.length}).map(function(c){return[c.label,c.give.length]}).sort(function(x,y){return y[1]-x[1]}),w=CL.filter(function(c){return c.want.length}).map(function(c){return[c.label,c.want.length]}).sort(function(x,y){return y[1]-x[1]});
  h+='<label>大家最能給的事</label>'+admBars(g.slice(0,6),g.length?g[0][1]:1)+'<label>大家最想學的事</label>'+admBars(w.slice(0,6),w.length?w[0][1]:1);
  if(!WEB)h+='<p class="mp">📌 只統計有寫入權限的人。用公開連結進來的一般訪客，資料只存在他們自己的手機，這裡看不到。</p>';
 }
 if(ADM.tab==='match'){
  var CL2=admClusters(R);
  function rank(c){return c.want.length&&!c.give.length?0:(c.want.length&&c.give.length?1:2)}
  CL2.sort(function(x,y){return rank(x)-rank(y)||(y.give.length+y.want.length)-(x.give.length+x.want.length)});
  h+='<p class="mp">居民自己寫的能力，相近的說法會自動歸成一類（例如「縫補」和「縫補衣服」）。看哪些「想學」有人能教、哪些還缺人。</p>';
  h+=CL2.length?'<div class="admtbl"><div class="ath"><span>事項</span><span>能教</span><span>想學</span><span>狀態</span></div>'+CL2.map(function(c){var gn=c.give.length,wn=c.want.length,st=wn&&!gn?'<b class="bad">缺人教</b>':(gn&&!wn?'<span class="idle">沒人想學</span>':'<b class="good">可配對</b>'),alt=c.terms.length>1?'<br><small style="opacity:.6">也有人寫：'+c.terms.filter(function(t){return t!==c.label}).map(esc).join('、')+'</small>':'';return'<div class="atr"><span>'+esc(c.label)+alt+'</span><span>'+gn+'</span><span>'+wn+'</span><span>'+st+'</span></div>'}).join('')+'</div>':'<p class="mp">還沒有居民寫下能力。</p>';
  h+='<label>可以牽線的配對</label>';
  var pairs=[];
  CL2.forEach(function(c){c.want.forEach(function(w){var gs=c.give.filter(function(p){return p.id!==w.id}).map(function(p){return p.name});if(gs.length)pairs.push('<div class="vmi"><b>'+esc(w.name)+'</b> 想學 <b>'+esc(c.label)+'</b> ← '+gs.slice(0,3).map(esc).join('、')+' 可以教</div>')})});
  h+=pairs.length?'<div class="vm">'+pairs.join('')+'</div>':'<p class="mp">目前還沒有可以配對的組合。</p>';
 }
 if(ADM.tab==='res'){
  h+=R.length?'<div class="vm tall">'+R.slice().reverse().map(function(r){var k='r'+r.id,asking=ADM.confirm===k;return'<div class="vmi"><b>'+esc(r.name||'（無名）')+'</b>'+(r.job?' <small>'+esc(r.job)+'</small>':'')+'<br><small>'+admDate(r.ts)+'・第 '+((r.slot|0)+1)+' 塊地・能給：'+esc((r.skills||[]).join('、')||'—')+'・想學：'+esc((r.wants||[]).join('、')||'—')+(r.about?'<br>✍️ '+esc(r.about):'')+'</small><br>'+(STANDALONE?'<small style="opacity:.65">（展示資料）</small>':ADM.owner?(WEB?(ADM.newPin&&ADM.newPin.id===r.id?'<b style="color:#c0392b">新密碼：'+esc(ADM.newPin.pin)+'</b>（請當面告訴他，這個畫面關掉就看不到了）<br>':'')+'<button type="button" class="btn ol sm" onclick="admResetPin(\''+esc(r.id)+'\')">'+(ADM.confirm==='p'+r.id?'確定重設？再按一次':'重設密碼')+'</button> ':'')+'<button type="button" class="btn ol sm" onclick="admDelRes(\''+esc(r.id)+'\')">'+(asking?'確定移除？再按一次':'移除這位居民')+'</button>':'<small style="opacity:.65">（只有擁有者能移除）</small>')+'</div>'}).join('')+'</div><p class="mp">移除後，他的房子會從所有人的村子消失。</p>':'<p class="mp">還沒有人註冊。</p>';
 }
 if(ADM.tab==='msg'){
  h+=ADM.msgs.length?'<div class="vm tall">'+ADM.msgs.map(function(m){var k='m'+m.id,asking=ADM.confirm===k;return'<div class="vmi"><b>'+esc(admName(m.from))+'</b> → <b>'+esc(admName(m.to))+'</b>　<small>'+admDate(m.ts)+'</small><br>'+esc(m.text||'')+'<br>'+(DBX.canWrite!==false?'<button type="button" class="btn ol sm" onclick="admDelMsg(\''+esc(m.id)+'\')">'+(asking?'確定刪除？再按一次':'刪除這則')+'</button>':'')+'</div>'}).join('')+'</div>':'<p class="mp">還沒有留言。</p>';
 }
 if(ADM.tab==='brd'){
  var PO=ADM.posts||[],CA=ADM.cards||[];
  h+='<p class="mp">居民貼在公佈欄的紙條與郵筒明信片。看到不當內容，按「刪除」（再按一次確認）。</p><label>公佈欄紙條（'+PO.length+'）</label>';
  h+=PO.length?'<div class="vm tall">'+PO.map(function(p){var k='bp'+p.id,asking=ADM.confirm===k;return'<div class="vmi"><b>'+esc(p.name)+'</b> '+(p.kind==='offer'?'🤝 可以幫忙':'🙋 需要幫忙')+(p.status==='done'?' ✅ 已完成':'')+'<br>'+esc(p.text)+'<br><small>'+esc(p.day||'')+'・'+esc(p.period||'')+'・'+esc(p.dur)+'・'+esc(p.place)+'・'+admDate(p.ts)+'</small>'+(p.note?'<br><small>📝 '+esc(p.note)+'</small>':'')+p.resp.map(function(r){var k2='br'+r.id;return'<div style="margin:4px 0 0 10px;font-size:13px">↳ <b>'+esc(r.name)+'</b>：'+esc(r.text)+' <button type="button" class="btn ol sm" onclick="admBrdResp(\'post\',\''+p.id+'\',\''+r.id+'\')">'+(ADM.confirm===k2?'確定？':'刪回應')+'</button></div>'}).join('')+'<br><button type="button" class="btn ol sm" onclick="admBrdDel(\'post\',\''+p.id+'\')">'+(asking?'確定刪除？再按一次':'刪除這張')+'</button></div>'}).join('')+'</div>':'<p class="mp">還沒有紙條。</p>';
  h+='<label>郵筒明信片（'+CA.length+'）</label>';
  h+=CA.length?'<div class="vm tall">'+CA.map(function(c){var k='bc'+c.id,asking=ADM.confirm===k;return'<div class="vmi"><b>'+(c.anon?'匿名（實際是 '+esc(c.name)+'）':esc(c.name))+'</b><br>'+esc(c.text)+'<br><small>'+admDate(c.ts)+'</small>'+c.replies.map(function(r){var k2='br'+r.id;return'<div style="margin:4px 0 0 10px;font-size:13px">↳ <b>'+esc(r.name)+'</b>：'+esc(r.text)+' <button type="button" class="btn ol sm" onclick="admBrdResp(\'card\',\''+c.id+'\',\''+r.id+'\')">'+(ADM.confirm===k2?'確定？':'刪回信')+'</button></div>'}).join('')+'<br><button type="button" class="btn ol sm" onclick="admBrdDel(\'card\',\''+c.id+'\')">'+(asking?'確定刪除？再按一次':'刪除這張')+'</button></div>'}).join('')+'</div>':'<p class="mp">還沒有明信片。</p>';
 }
 if(ADM.tab==='exp'){
  h+='<p class="mp">匯出成表格檔（CSV），用 Excel 或 Google 試算表就能開，中文不會亂碼。</p><div class="mf" style="justify-content:flex-start;flex-wrap:wrap"><button type="button" class="btn" onclick="admExport(\'res\')">📥 匯出居民名單</button><button type="button" class="btn" onclick="admExport(\'msg\')">📥 匯出留言</button></div><div id="admcsv"></div>';
 }
 h+='<div class="mf" style="justify-content:flex-start;margin-top:10px"><button type="button" class="btn ol sm" onclick="closeModal();REG=null;NOCLOSE=false;openRegister(1)">🏠 我也想蓋自己的家</button>'+(mgrFlag()?'<button type="button" class="btn ol sm" onclick="mgrLogout()">登出管理者</button>':'')+'</div>';
 return h;
}
function admResetPin(id){
 var k='p'+id;if(ADM.confirm!==k){ADM.confirm=k;modal(admHTML());return}
 ADM.confirm=null;
 apiCall('adm_reset_pin',{id:id},admTok()).then(function(j){ADM.newPin={id:id,pin:j.pin};modal(admHTML())}).catch(function(){toast('重設失敗，請稍後再試')});
}
function admBrdDel(what,id){
 var k=(what==='card'?'bc':'bp')+id;if(ADM.confirm!==k){ADM.confirm=k;modal(admHTML());return}
 ADM.confirm=null;
 apiCall('adm_board_del',{id:id,what:what},admTok()).then(function(){if(what==='card')ADM.cards=(ADM.cards||[]).filter(function(x){return x.id!==id});else ADM.posts=(ADM.posts||[]).filter(function(x){return x.id!==id});toast('已刪除');modal(admHTML())}).catch(function(){toast('刪除失敗，請再試一次')});
}
function admBrdResp(what,id,rid){
 var k='br'+rid;if(ADM.confirm!==k){ADM.confirm=k;modal(admHTML());return}
 ADM.confirm=null;
 apiCall('adm_board_resp_del',{id:id,rid:rid,what:what},admTok()).then(function(){openAdmin('brd')}).catch(function(){toast('刪除失敗，請再試一次')});
}
function admDelRes(id){
 var k='r'+id;if(ADM.confirm!==k){ADM.confirm=k;modal(admHTML());return}
 ADM.confirm=null;
 if(WEB){apiCall('adm_del_res',{id:id},admTok()).then(function(){delete DBX.residents[id];renderResidents();toast('已移除這位居民');modal(admHTML())}).catch(function(){toast('移除失敗，請再試一次')});return}
 DBX.db.doc('residents/'+id).delete().then(function(){toast('已移除這位居民');setTimeout(function(){modal(admHTML())},300)}).catch(function(){toast(ADM.owner?'移除失敗，請再試一次':'只有擁有者能移除居民')});
}
function admDelMsg(id){
 var k='m'+id;if(ADM.confirm!==k){ADM.confirm=k;modal(admHTML());return}
 ADM.confirm=null;
 if(WEB){var mm=ADM.msgs.filter(function(m){return m.id===id})[0];if(!mm)return;apiCall('adm_del_msg',{to:mm.to,id:id},admTok()).then(function(){ADM.msgs=ADM.msgs.filter(function(m){return m.id!==id});toast('已刪除這則留言');modal(admHTML())}).catch(function(){toast('刪除失敗，請再試一次')});return}
 DBX.db.doc('messages/'+id).delete().then(function(){ADM.msgs=ADM.msgs.filter(function(m){return m.id!==id});toast('已刪除這則留言');modal(admHTML())}).catch(function(){toast('刪除失敗，這個帳號可能沒有寫入權限')});
}
function csvCell(v){var s=String(v==null?'':v);return/[",\n\r]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}
function csvOf(rows){return'﻿'+rows.map(function(r){return r.map(csvCell).join(',')}).join('\r\n')}
function admCSV(kind){
 if(kind==='res'){
  var rows=[['代號','稱呼','頭銜','能給的事','一句話介紹','想學的事','方便時段','房子款式','門牌','歡迎詞','門前小物','第幾塊地','註冊時間']];
  realResidents().forEach(function(r){rows.push([r.id,r.name,r.job,(r.skills||[]).join('、'),r.about||'',(r.wants||[]).join('、'),r.time,HOUSE_NAMES[r.style|0]||'',r.sign,r.greet,r.decor,(r.slot|0)+1,admDate(r.ts)])});
  return csvOf(rows);
 }
 var rows2=[['時間','留言者代號','留言者稱呼','收件者代號','收件者稱呼','內容']];
 ADM.msgs.forEach(function(m){rows2.push([admDate(m.ts),m.from,admName(m.from),m.to,admName(m.to),m.text])});
 return csvOf(rows2);
}
function admExport(kind){
 var data=admCSV(kind),name=(kind==='res'?'巷伴居民名單':'巷伴留言')+'_'+admDay(Date.now())+'.csv';
 claudeUse('downloads').then(function(dl){
  if(dl&&dl.save){dl.save({filename:name,data:data}).then(function(){toast('已匯出：'+name)}).catch(function(){admShowCSV(data)})}
  else if(admBlobSave(data,'xiangban-'+(kind==='res'?'residents':'messages')+'-'+admDay(Date.now()).replace(/-(\d)(?!\d)/g,'-0$1')+'.csv')){toast('已匯出，請看瀏覽器的下載項目');admShowCSV(data,true)}
  else admShowCSV(data);
 });
}
function admBlobSave(data,name){
 try{
  var b=new Blob([data],{type:'text/csv;charset=utf-8'}),u=URL.createObjectURL(b),a=document.createElement('a');
  a.href=u;a.download=name;a.style.display='none';document.body.appendChild(a);a.click();
  setTimeout(function(){document.body.removeChild(a);URL.revokeObjectURL(u)},4000);return true;
 }catch(e){return false}
}
function admShowCSV(data,after){var e=$('#admcsv');if(e)e.innerHTML='<p class="mp">'+(after?'已經下載了。如果沒看到檔案，請檢查瀏覽器的「下載項目」，或全選下面的內容複製到試算表。':'這裡無法直接下載，請全選下面的內容複製，貼到試算表。')+'</p><textarea readonly rows="8" style="width:100%" onclick="this.select()">'+esc(data.replace('﻿',''))+'</textarea>'}

/* ============ 正式版：真人公佈欄與郵筒（NPC 只留在新手練習） ============
   只有連到雲端（WEB）而且已登入的居民才會走這裡；展示版維持原本的示範流程。 */
var WB={posts:null,cards:null,open:null,mopen:null,mt:'read',busy:false};
var _openBoardDemo=openBoard,_openMailDemo=openMail;
function wbOn(){return WEB&&dbOn()}
function wbAgo(ts){var m=Math.max(0,Math.round((Date.now()-ts)/60000));if(m<2)return'剛剛';if(m<60)return m+' 分鐘前';var h=Math.round(m/60);if(h<24)return h+' 小時前';return Math.round(h/24)+' 天前'}
function wbLogin(what){
 modal('<div class="mh"><span class="ic">🏠</span><div><h3>'+what+'</h3><small>真人互相幫忙，要先有自己的家</small></div></div><p class="mp">這裡是鄰居彼此求助、互相回信的地方。先蓋好你的家（填稱呼、設密碼），就能使用。</p><div class="mf"><button type="button" class="btn ol" onclick="closeModal()">先逛逛</button><button type="button" class="btn pk" onclick="closeModal();REG=null;NOCLOSE=false;openRegister(1)">🏠 去蓋我的家</button></div>');
}
function wbFail(e,fallback){if(webAuthFail(e))return;toast(e&&e.status===409&&e.data&&e.data.error==='many'?'你已經有很多張還沒完成的，先完成或撤下一張':e&&e.status===409&&e.data&&e.data.error==='closed'?'這張已經結束了':e&&e.status===409?'已經額滿了':fallback||'沒成功，請稍後再試')}

/* ---------- 公佈欄 ---------- */
openBoard=function(){
 if(!WEB)return _openBoardDemo();
 if(!wbOn()){wbLogin('公佈欄');return}
 if(S.bt==='post'){wbBoardRender();return}
 if(S.bt!=='mine')S.bt='list';
 modal('<div class="mh"><span class="ic">📌</span><div><h3>公佈欄</h3><small>讀取中…</small></div></div>');
 apiCall('board_list',{}).then(function(j){WB.posts=j.items||[];wbBoardRender()}).catch(function(e){if(!webAuthFail(e)){WB.posts=WB.posts||[];wbBoardRender();toast('暫時讀不到最新的紙條')}});
};
function wbTabs(){
 return'<div class="tabs"><button type="button" class="'+(S.bt==='list'?'on':'')+'" onclick="S.bt=\'list\';openBoard()">大家的紙條</button><button type="button" class="'+(S.bt==='post'?'on':'')+'" onclick="S.bt=\'post\';PS.step=0;openBoard()">我要發布</button><button type="button" class="'+(S.bt==='mine'?'on':'')+'" onclick="S.bt=\'mine\';openBoard()">我的發布</button></div>';
}
function wbPostCard(p){
 var need=p.kind!=='offer',mineResp=p.resp&&p.resp[0],open=WB.open===p.id;
 var h='<div class="card"><h4>'+(need?'🙋 ':'🤝 ')+esc(p.name)+(need?' 需要幫忙':' 可以幫忙')+'</h4><p style="color:var(--ink);font-weight:700">'+esc(p.text)+'</p><p>📅 '+esc(p.day||'日期不限')+'・'+esc(p.period||'都可以')+'　⏱ '+esc(p.dur)+'　📍 '+esc(p.place)+'</p>'+(p.note?'<p>📝 '+esc(p.note)+'</p>':'')+'<p>'+wbAgo(p.ts)+(p.n?'　💬 '+p.n+' 位回應':'')+'</p>';
 if(mineResp&&!open)h+='<p>你的回應：「'+esc(mineResp.text)+'」</p>';
 if(open)h+='<input id="wbIn" maxlength="60" placeholder="'+(need?'例如：我週三下午可以，在據點見':'例如：想請你教我，週末方便嗎？')+'" value="'+esc(mineResp?mineResp.text:'')+'" onkeydown="if(event.key===\'Enter\')wbReply(\''+p.id+'\')"><div class="mf"><button type="button" class="btn ol sm" onclick="WB.open=null;wbBoardRender()">取消</button><button type="button" class="btn sm" onclick="wbReply(\''+p.id+'\')">送出</button></div><small class="mp">首次見面，請選公共場所或兩人同行。</small>';
 else h+='<div class="mf" style="justify-content:flex-start"><button type="button" class="btn sm" onclick="WB.open=\''+p.id+'\';wbBoardRender()">'+(mineResp?'修改我的回應':(need?'🙋 我可以幫忙':'🤝 我想請你幫忙'))+'</button></div>';
 return h+'</div>';
}
function wbBoardRender(){
 var h='<div class="mh"><span class="ic">📌</span><div><h3>公佈欄</h3><small>真人鄰居貼的紙條，想幫哪一張由你決定</small></div></div>'+wbTabs();
 var list=WB.posts||[];
 if(S.bt==='list'){
  var others=list.filter(function(p){return !p.mine&&p.status==='open'});
  h+=others.length?others.map(wbPostCard).join(''):'<div class="card"><p>目前還沒有鄰居貼紙條。你可以當第一個：說說你需要什麼幫忙，或你可以幫什麼忙。</p></div>';
  var all=['aunt','uncle','grandma'].every(function(k){return S.done[k]});
  if(!all){
   h+='<label>🎓 新手練習：先跟村裡的鄰居練習一次</label><p class="mp">這幾位是教學用的村民，不是真人，用來熟悉流程。練習完，這一區就會消失。</p>';
   BQ.forEach(function(b){var d=S.done[b[0]];h+='<div class="card" style="display:flex;gap:10px;align-items:center"><span class="ic">'+b[1]+'</span><div style="flex:1"><h4>'+b[2]+'：'+b[3]+'</h4><p><span class="lv lv'+(b[5]==='輕度'?1:2)+'">'+b[5]+'</span>⏱ '+b[4]+(d?'　✅ 已完成':'')+'</p></div>'+(d?'':'<button type="button" class="btn" onclick="goNpc(\''+b[0]+'\')">帶我去</button>')+'</div>'});
  }
 }
 if(S.bt==='post')h+=postHTML();
 if(S.bt==='mine'){
  var mine=list.filter(function(p){return p.mine});
  h+=mine.length?mine.map(function(p){
   var need=p.kind!=='offer',st=p.status==='done'?'✅ 已完成':(p.resp.length?'💬 '+p.resp.length+' 位回應':'⏳ 等待回應');
   var x='<div class="card"><h4>'+(need?'🙋 我需要幫忙':'🤝 我可以幫忙')+(p.fam?'（替 '+esc(p.who)+'）':'')+'</h4><p style="color:var(--ink);font-weight:700">'+esc(p.text)+'</p><p>📅 '+esc(p.day||'日期不限')+'・'+esc(p.period||'都可以')+'　⏱ '+esc(p.dur)+'　📍 '+esc(p.place)+'　'+st+'</p>'+(p.note?'<p>📝 '+esc(p.note)+'</p>':'');
   x+=p.resp.map(function(r){return'<div class="vmi"><b>'+esc(r.name)+'</b>：'+esc(r.text)+'<br><small>'+wbAgo(r.ts)+'</small></div>'}).join('');
   if(p.resp.length)x+='<p class="mp">約好時間、地點，直接在公共場所碰面就好。事情完成後，按下面的按鈕。</p>';
   x+='<div class="mf" style="justify-content:flex-start">'+(p.status==='open'?'<button type="button" class="btn sm" onclick="wbClose(\''+p.id+'\',false)">✅ 事情完成了</button>':'')+'<button type="button" class="btn ol sm" onclick="wbClose(\''+p.id+'\',true)">撤下</button></div></div>';return x}).join(''):'<p class="mp">你還沒有發布。有需要的時候開口求助，有能力的時候舉手幫忙，都是在互助。</p>';
  wbSeen('b');
 }
 modal(h);if(S.bt==='post')postInit();
}
function wbReply(id){
 var i=$('#wbIn'),t=i?i.value.trim():'';if(!t){toast('先寫一句話再送出');return}
 if(WB.busy)return;WB.busy=true;
 apiCall('board_reply',{id:id,text:t}).then(function(){WB.busy=false;WB.open=null;toast('✉️ 已經回應了，等對方看到');gain(10,{stamp:true,icon:'🤝'});return apiCall('board_list',{})}).then(function(j){if(j){WB.posts=j.items||[];wbBoardRender()}}).catch(function(e){WB.busy=false;wbFail(e)});
}
function wbClose(id,remove){
 apiCall('board_close',{id:id,remove:!!remove}).then(function(){if(!remove){gain(15,{stamp:true,icon:'✅'});chime('win');confetti();toast('太好了，又完成一件互助')}else toast('已撤下');return apiCall('board_list',{})}).then(function(j){if(j){WB.posts=j.items||[];wbBoardRender()}}).catch(function(e){wbFail(e)});
}
function wbPublish(){
 if(WB.busy)return;WB.busy=true;
 apiCall('board_post',{kind:PS.kind,text:PS.text,dur:PS.dur,place:curPlace(),day:PS.day,period:PS.period,note:PS.note,fam:PS.fam,who:PS.who}).then(function(){
  WB.busy=false;if(PS.fam&&!S.famName)S.famName=PS.who.trim();S.posts.push({text:PS.text});refreshBoard();gain(10,{});
  toast(PS.kind==='offer'?'📌 已經貼上去了，等鄰居來找你':'📌 已釘上公佈欄：勇敢開口，也是在互助');PS.text='';PS.note='';PS.step=0;S.bt='mine';WB.posts=null;openBoard();
 }).catch(function(e){WB.busy=false;wbFail(e)});
}

/* ---------- 郵筒：真人回信 ---------- */
openMail=function(){
 if(!WEB)return _openMailDemo();
 if(!wbOn()){wbLogin('郵筒');return}
 if(WB.mt==='write'){wbMailRender();return}
 modal('<div class="mh"><span class="ic">✉️</span><div><h3>郵筒：解憂明信片</h3><small>讀取中…</small></div></div>');
 apiCall('card_list',{}).then(function(j){WB.cards=j.items||[];S.mailNew=false;refreshMailbox();wbMailRender()}).catch(function(e){if(!webAuthFail(e)){WB.cards=WB.cards||[];wbMailRender();toast('暫時讀不到最新的信')}});
};
function wbMailRender(){
 var h='<div class="mh"><span class="ic">✉️</span><div><h3>郵筒：解憂明信片</h3><small>寫下一個小困擾，等真人鄰居回信</small></div></div><div class="tabs"><button type="button" class="'+(WB.mt==='read'?'on':'')+'" onclick="WB.mt=\'read\';openMail()">大家的信</button><button type="button" class="'+(WB.mt==='write'?'on':'')+'" onclick="WB.mt=\'write\';openMail()">寫一張明信片</button></div>';
 if(WB.mt==='read'){
  var L=WB.cards||[];
  h+=L.length?'<p class="mp">看看鄰居的小困擾，有想說的就回一封信。回信會署名。</p>':'';
  h+=L.length?L.map(function(c){
   var who=c.mine?'我寫的':(c.anon?'一位鄰居':esc(c.name)),mr=c.replies.filter(function(r){return r.mine})[0],open=WB.mopen===c.id;
   var x='<div class="card"><span class="tag" style="font-size:12px">'+who+'・'+wbAgo(c.ts)+'</span><p style="color:var(--ink);font-weight:700;margin-top:6px">'+esc(c.text)+'</p>';
   x+=c.replies.length?c.replies.map(function(r){return'<div class="vmi"><b>'+esc(r.name)+'</b> 回信：'+esc(r.text)+'</div>'}).join(''):(c.mine?'<p class="mp">還沒有回信，再等等。</p>':'<p class="mp">還沒有人回信，你可以當第一個。</p>');
   if(c.mine)x+='<div class="mf" style="justify-content:flex-start"><button type="button" class="btn ol sm" onclick="wbCardDel(\''+c.id+'\')">收回這張</button></div>';
   else if(open)x+='<input id="wbCIn" maxlength="80" placeholder="寫一句鼓勵或經驗分享" value="'+esc(mr?mr.text:'')+'" onkeydown="if(event.key===\'Enter\')wbCardReply(\''+c.id+'\')"><div class="mf"><button type="button" class="btn ol sm" onclick="WB.mopen=null;wbMailRender()">取消</button><button type="button" class="btn sm" onclick="wbCardReply(\''+c.id+'\')">送出</button></div>';
   else x+='<div class="mf" style="justify-content:flex-start"><button type="button" class="btn sm" onclick="WB.mopen=\''+c.id+'\';wbMailRender()">'+(mr?'修改我的回信':'✍️ 回一封信')+'</button></div>';
   return x+'</div>'}).join(''):'<div class="card"><p>郵筒還是空的。你可以先寫一張，鄰居看到會回信。</p></div>';
  if(!L.length){h+='<label>示範：里長伯準備的範例</label>';MAIL0.filter(function(m){return !m.late}).forEach(function(m){h+='<div class="card" style="opacity:.8"><span class="tag" style="font-size:12px">示範</span><p style="font-weight:700;margin-top:6px">'+esc(m.q)+'</p><div class="vmi">'+esc(m.a)+'<br><small>— '+esc(m.r)+'（示範）</small></div></div>'})}
  wbSeen('c');
 }else{
  h+='<p class="mp">預設是匿名，鄰居看不到是誰寫的（管理者可以看到，以便處理不當內容）。請不要寫真實姓名、電話、地址。</p><textarea id="mTx" rows="3" maxlength="200" placeholder="寫下你的小困擾，例如：最近常覺得跟不上別人……"></textarea><label class="sw"><input type="checkbox" id="mAnon" checked> 匿名投遞</label><div class="mf"><button type="button" class="btn pk" onclick="wbSendMail()">投進郵筒</button></div>';
 }
 modal(h);
}
function wbSendMail(){
 var v=$('#mTx').value.trim();if(!v){toast('先寫下一句話吧');return}
 var r=scopeCheck(v);if(r){toast('「'+r.t+'」的事，請問'+r.w);return}
 if(WB.busy)return;WB.busy=true;
 apiCall('card_post',{text:v,anon:$('#mAnon').checked}).then(function(){WB.busy=false;gain(10,{});chime('stamp');toast('✉️ 投進郵筒了，鄰居看到會回信');WB.mt='read';openMail()}).catch(function(e){WB.busy=false;wbFail(e)});
}
function wbCardReply(id){
 var i=$('#wbCIn'),t=i?i.value.trim():'';if(!t){toast('先寫一句話再送出');return}
 if(WB.busy)return;WB.busy=true;
 apiCall('card_reply',{id:id,text:t}).then(function(){WB.busy=false;WB.mopen=null;gain(10,{stamp:true,icon:'✉️'});toast('✉️ 回信寄出了，謝謝你');return apiCall('card_list',{})}).then(function(j){if(j){WB.cards=j.items||[];wbMailRender()}}).catch(function(e){WB.busy=false;wbFail(e)});
}
function wbCardDel(id){apiCall('card_del',{id:id}).then(function(){toast('已收回');return apiCall('card_list',{})}).then(function(j){if(j){WB.cards=j.items||[];wbMailRender()}}).catch(function(e){wbFail(e)})}

/* ---------- 有人回應時提醒 ---------- */
function wbSeenKey(){return'xb_seen_'+(DBX.uid||'')}
function wbSeenGet(){try{return JSON.parse(localStorage.getItem(wbSeenKey())||'null')}catch(e){return null}}
function wbSeenSet(o){try{localStorage.setItem(wbSeenKey(),JSON.stringify(o))}catch(e){}}
function wbCounts(){
 var b=(WB.posts||[]).filter(function(p){return p.mine}).reduce(function(n,p){return n+p.resp.length},0),c=(WB.cards||[]).filter(function(x){return x.mine}).reduce(function(n,x){return n+x.replies.length},0);return{b:b,c:c};
}
function wbSeen(k){var s=wbSeenGet()||{b:0,c:0},n=wbCounts();s[k]=n[k];wbSeenSet(s)}
function webNotify(){
 if(!wbOn())return;
 Promise.all([apiCall('board_list',{}),apiCall('card_list',{})]).then(function(r){
  WB.posts=r[0].items||[];WB.cards=r[1].items||[];var n=wbCounts(),s=wbSeenGet();
  if(!s){wbSeenSet(n);return}
  if(n.b>s.b){toast('📌 有 '+(n.b-s.b)+' 位鄰居回應了你的紙條（公佈欄 → 我的發布）')}
  if(n.c>s.c){S.mailNew=true;refreshMailbox();toast('📬 郵筒有新的回信')}
 }).catch(function(e){webAuthFail(e)});
}

/* ============ 遊戲：對話、請託、小任務、公佈欄、郵筒、涼亭、口袋 ============ */
var $=function(s){return document.querySelector(s)};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}

var S={role:'youth',intent:'',fs:0,av:{id:'xiaoqi',skin:null,hair:null,shirt:null},xp:120,stamps:3,stampIcons:['🌸','🍀','🏮'],big:false,sound:true,hideRank:false,famName:'',tips:[],done:{},
 me:{name:'',job:'',skills:[],time:''},posts:[],mails:[],mailNew:false,meCard:false,introSeen:false,reg:null,visited:{},mgrMode:false,pt:'pass',hintShown:false,bt:'list'};
var LEVELS=[['巷口新鄰居',0],['熟面孔',100],['巷仔口常客',200],['放伴達人',400]];
function levelIdx(){var i=0;LEVELS.forEach(function(l,k){if(S.xp>=l[1])i=k});return i}
function levelInfo(){var i=levelIdx(),c=LEVELS[i],n=LEVELS[i+1];return{name:c[0],pct:n?Math.round((S.xp-c[1])/(n[1]-c[1])*100):100,next:n?n[1]:null}}

/* ---------- 小工具 ---------- */
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('on')},2600)}
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;var fx=$('#fx'),cs=['#f8c94e','#ee6c7e','#6bb07a','#7fb2e5','#f4a460'];for(var i=0;i<36;i++){var s=document.createElement('i');s.style.cssText='left:'+Math.random()*100+'vw;background:'+cs[i%5]+';animation-delay:'+Math.random()*.3+'s;transform:rotate('+Math.random()*360+'deg)';fx.appendChild(s);(function(n){setTimeout(function(){n.remove()},2300)})(s)}}
function floatText(t){var e=document.createElement('div');e.className='float';e.textContent=t;e.style.left='50%';e.style.top='42%';e.style.marginLeft='-40px';document.body.appendChild(e);setTimeout(function(){e.remove()},1500)}
function updateHUD(){var n=typeof litCount==='function'?litCount():0,hs=Object.keys(DBX.houses).length;$('#hudStat').innerHTML='💡 <b>'+n+'</b> 盞燈　🏠 <b>'+(hs+3)+'</b> 戶';if(typeof scheduleSave==='function')scheduleSave()}

/* ---------- 聲音（說話時的「嗶嗶聲」，像動森） ---------- */
var AC=null;
function ac(){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
function tone(f,t0,dur,vol,type){var a=ac();if(!a)return;var o=a.createOscillator(),g=a.createGain();o.type=type||'triangle';o.frequency.value=f;var t=a.currentTime+t0;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.02)}
function blip(base){if(!S.sound)return;tone(base*(.85+Math.random()*.55),0,.07,.05)}
function chime(kind){if(!S.sound)return;var seq=kind==='win'?[523,659,784,1047]:kind==='stamp'?[392,523]:[659,784];seq.forEach(function(f,i){tone(f,i*.09,.18,.07,'sine')})}

/* ---------- 視窗 ---------- */
var modalOpen=false;
function modal(html){$('#mbox').innerHTML='<button class="mx" aria-label="關閉" onclick="closeModal()">✕</button>'+html;$('#modal').hidden=false;modalOpen=true;G.busy=true;$('#mbox').focus()}
var MODAL_CB=null;
function closeModal(){if(NOCLOSE)return;$('#modal').hidden=true;modalOpen=false;if(!DL)G.busy=false;if(MODAL_CB){var f=MODAL_CB;MODAL_CB=null;f()}}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&modalOpen)closeModal()});
$('#modal').addEventListener('click',function(e){if(e.target.id==='modal')closeModal()});

/* ---------- 對話 ---------- */
var DL=null,typeT=0;
var VOICE={'里長伯':165,'陳阿姨':330,'陳伯伯':205,'林阿嬤':350,'王阿公':185,'小琪':310,'我':260};
function say(lines,done){
 if(DL)return;
 DL={lines:lines,i:0,done:done,typing:false};G.busy=true;cam.offY=120;
 $('#dlg').hidden=false;$('#hint').classList.add('off');showLine();
}
function showLine(){
 var L=DL.lines[DL.i];
 $('#dwho').textContent=L.n||'';$('#dwho').style.background=L.n==='我'?'#7fb2e5':'#6bb07a';$('#dwho').style.display=L.n?'':'none';
 $('#dch').innerHTML='';$('#dnx').style.visibility='hidden';spkShow(L.n);
 if(L.fn)L.fn();
 var t=L.t,i=0;clearInterval(typeT);$('#dtxt').textContent='';DL.typing=true;
 typeT=setInterval(function(){i++;$('#dtxt').textContent=t.slice(0,i);if(t.charAt(i-1).trim()&&i%2===0)blip(VOICE[L.n]||260);if(i>=t.length)finishType()},34);
}
function finishType(){
 clearInterval(typeT);if(!DL)return;DL.typing=false;var L=DL.lines[DL.i];$('#dtxt').textContent=L.t;
 if(L.c){
  var h='';L.c.forEach(function(c,i){h+='<button type="button" data-i="'+i+'">'+esc(c.t)+'</button>'});$('#dch').innerHTML=h;
  fixChoices();
  [].forEach.call($('#dch').querySelectorAll('button'),function(b){b.addEventListener('click',function(ev){ev.stopPropagation();var f=L.c[+b.getAttribute('data-i')].f;endDlg(false);if(f)f()})});
 }else $('#dnx').style.visibility='visible';
}
var SPKMAP={'里長伯':'mayor','陳阿姨':'aunt','陳伯伯':'uncle','林阿嬤':'grandma','小琪':'xiaoqi'};
function spkShow(n){var k=SPKMAP[n],img=k&&LOOK[k]&&IMG[LOOK[k].img];if(n==='我'&&S.av&&IMG[S.av.id])img=IMG[S.av.id];var e=document.getElementById('spk');if(!img){if(e)e.hidden=true;return}if(!e){e=document.createElement('img');e.id='spk';e.alt='';$('#game').appendChild(e)}if(e.getAttribute('src')!==img.u)e.src=img.u;e.hidden=false;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}
function endDlg(callDone){var sp=document.getElementById('spk');if(sp)sp.hidden=true;var d=DL&&DL.done;clearInterval(typeT);DL=null;$('#dlg').hidden=true;$('#dch').innerHTML='';cam.offY=0;if(!modalOpen)G.busy=false;if(callDone&&d)d()}
$('#dlg').addEventListener('click',function(){
 if(!DL)return;
 if(DL.typing){finishType();return}
 if(DL.lines[DL.i].c)return;
 DL.i++;if(DL.i>=DL.lines.length)endDlg(true);else showLine();
});
document.addEventListener('keydown',function(e){if(DL&&(e.key==='Enter'||e.key===' ')&&!modalOpen){e.preventDefault();$('#dlg').click()}});

/* ---------- 世界組裝 ---------- */
var LOOK={
 mayor:{img:'mayor',skin:'#f1c9a0',hair:'#d9d4cc',hs:'hat',shirt:'#5aa17f',pants:'#6b5a46',acc:'glasses vest'},
 aunt:{img:'aunt',skin:'#f4c9a5',hair:'#5a3d33',hs:'perm',shirt:'#f08aa0',pants:'#7a6a8a'},
 uncle:{img:'boss',skin:'#e9b98f',hair:'#3a3430',hs:'short',shirt:'#8ab4e8',pants:'#5d6b7a',acc:'glasses'},
 grandma:{img:'grandma',skin:'#f4cfae',hair:'#e8e4e0',hs:'bun',shirt:'#f4c95e',pants:'#8a6a5a',acc:'apron'},
 grandpa:{img:'gpa',skin:'#e8b890',hair:'#efece8',hs:'white',shirt:'#9bb89a',pants:'#6a5f52',acc:'cane'},
 xiaoqi:{img:'xiaoqi',skin:'#f4c9a5',hair:'#c9553f',hs:'short',shirt:'#ffffff',pants:'#4c6a9a'},
 postman:{img:'postman'},baker:{img:'baker'},girl:{img:'girl'},carpenter:{img:'carpenter'},granny:{img:'granny'},boy:{img:'boy'},
 youth:{img:'xiaoqi',skin:'#f4c9a5',hair:'#3a3430',hs:'short',shirt:'#ee8b93',pants:'#4c6a9a'},
 elder:{img:'gpa',skin:'#f1cfae',hair:'#eeeae6',hs:'white',shirt:'#c9a4e0',pants:'#7a6a8a',acc:'cane'},
 family:{img:'aunt',skin:'#f4c9a5',hair:'#5a3d33',hs:'bun',shirt:'#7fc4b0',pants:'#5d6b7a'}
};
var NPCS={
 mayor:{name:'里長伯',x:900,y:345,stand:[850,370]},
 aunt:{name:'陳阿姨',x:665,y:905,stand:[618,915]},
 uncle:{name:'陳伯伯',x:330,y:790,stand:[378,802]},
 grandma:{name:'林阿嬤',x:1215,y:945,stand:[1168,958]}
};
var CHAT={
 postman:['送信送了十幾年，這條巷子的每戶我都認得。','信箱旁邊那個郵筒，記得每天看一下有沒有新的留言喔。','走路送信最好，可以順便跟大家問聲好。'],
 baker:['剛出爐的麵包，還熱呼呼的。','有人想學做麵包嗎？我可以教！','巷口的味道，就是麵包香加上大家的笑聲。'],
 girl:['我放學都會繞進來這裡看看。','阿公阿嬤說的故事，比電視還好聽。','我想把巷子裡的事，畫成一本書。'],
 carpenter:['椅子鬆了、門卡住了，都可以找我修。','手工的東西，用起來特別有感情。','需要幫忙搬東西嗎？我力氣大。'],
 granny:['年輕人慢慢走，不要急。','我以前也住在這條巷子，一住就是五十年。','來，坐下來聊聊天。'],
 boy:['我在等我的果汁喝完才要回家。','你也住這附近嗎？','我最喜歡跟阿公阿嬤玩了！']
};
var ents={};
function refreshBoard(){var e=ents.board;if(e)e.querySelector('.in').innerHTML=board(Object.keys(S.done).length+S.posts.length+1)}
function refreshMailbox(){var e=ents.mailbox;if(e)e.querySelector('.in').innerHTML=mailbox(S.mailNew)}
function refreshPavilion(){var e=ents.pavilion;if(e)e.querySelector('.in').innerHTML=pavilion(S.meCard?S.me.job:'')}
/* ============ 新版社區：正面視角、沒有邊界，路燈一盞一盞亮起來，地圖跟著長大 ============ */
function shop(o){
 var w=o.w||200,h=o.h||118,d=o.d||70,wall=o.wall||'#F6F1E4',aw=o.aw||'#E8505B',sg=o.sign||PAL.g,n=Math.max(4,Math.round(w/34));
 var body={x0:-w/2,y0:-d,x1:w/2,y1:0,z0:0,z1:h,c:{l:wall,t:'#E9EEE9'},dl:function(L,H){
  var s='<rect x="0" y="'+(H-30)+'" width="'+L+'" height="30" fill="'+sg+'"/>'+fTxt(L/2,H-21,o.name,o.fs||19,'#fff');
  for(var i=0;i<n;i++)s+='<rect x="'+(i*L/n)+'" y="'+(H-62)+'" width="'+(L/n+.5)+'" height="30" fill="'+(i%2?'#fff':aw)+'" stroke="'+PAL.ln+'" stroke-width=".8" vector-effect="non-scaling-stroke"/><path d="M'+(i*L/n)+' '+(H-62)+' q'+(L/n/2)+' -10 '+(L/n)+' 0Z" fill="'+(i%2?'#fff':aw)+'"/>';
  s+=fDoor(L-62,0,40,66,'#7B5A3C')+fWin(14,10,L-100,H-86,'#D8EEF6');
  if(o.extra)s+=o.extra(L,H);
  return s}};
 var roof={x0:-w/2-6,y0:-d-4,x1:w/2+6,y1:2,z0:h,z1:h+9,c:{l:sg,t:'#DDE6DF',s:PAL.ink}};
 return isoSVG([body,roof],{shadow:[w*.58,2]});
}
function temple(){
 var red='#D9473E',rd='#B8362E',gold='#F2C84B',P=[];
 P.push({x0:-95,y0:-70,x1:95,y1:0,z0:0,z1:14,c:{l:'#DDE2DE',t:'#EEF1EE'}});
 P.push({x0:-70,y0:-58,x1:70,y1:-8,z0:14,z1:92,c:{l:'#F7EEE0',t:'#EADFC9'},dl:function(L,H){var m=L/2;return '<rect x="'+(m-22)+'" y="0" width="44" height="58" rx="3" fill="#3B2B25" stroke="'+rd+'" stroke-width="3"/><path d="M'+(m-22)+' 58 q22 -16 44 0" fill="'+red+'"/>'+'<rect x="8" y="14" width="10" height="52" fill="'+red+'"/><rect x="'+(L-18)+'" y="14" width="10" height="52" fill="'+red+'"/><path d="M13 24v10M13 42v10M'+(L-13)+' 24v10M'+(L-13)+' 42v10" stroke="'+gold+'" stroke-width="3" stroke-linecap="round"/>'+fTxt(m,H-10,'土地公廟',15,rd)}});
 P.push({x0:-100,y0:-76,x1:100,y1:-2,z0:92,z1:112,c:{l:red,t:'#E86A60',s:rd}});
 P.push({x0:-62,y0:-62,x1:62,y1:-16,z0:112,z1:136,c:{l:red,t:'#E86A60',s:rd}});
 P.push({x0:-70,y0:-60,x1:70,y1:-56,z0:136,z1:144,c:{l:gold,t:gold,s:rd}});
 return isoSVG(P,{shadow:[130,2]});
}
function school(){
 var P=[];
 P.push({x0:-190,y0:-80,x1:190,y1:0,z0:0,z1:150,c:{l:'#FBF1D6',t:'#EFE6C8'},dl:function(L,H){var s='<rect x="0" y="'+(H-30)+'" width="'+L+'" height="30" fill="#3F8FD2"/>'+fTxt(L/2,H-21,'巷口國小',20,'#fff')+'<circle cx="'+L/2+'" cy="'+(H-58)+'" r="20" fill="#fff" stroke="'+PAL.ink+'" stroke-width="3"/><path d="M'+L/2+' '+(H-58)+' v-12 M'+L/2+' '+(H-58)+' l8 5" stroke="'+PAL.ink+'" stroke-width="3"/>';
  for(var i=0;i<6;i++)if(i!==2&&i!==3)s+=fWin(24+i*58,50,38,44);s+=fDoor(L/2-24,0,48,70,'#2F73B0');s+=fWin(24,50,0,0);return s}});
 P.push({x0:-196,y0:-86,x1:196,y1:4,z0:150,z1:160,c:{l:'#3F8FD2',t:'#CFE3F4',s:PAL.ink}});
 P.push({x0:150,y0:-40,x1:154,y1:-36,z0:160,z1:240,c:{l:'#C4CCC7',t:'#C4CCC7'}});
 P.push({x0:154,y0:-40,x1:190,y1:-38,z0:222,z1:238,c:{l:'#E8505B',t:'#E8505B',s:'#B83944'}});
 return isoSVG(P,{shadow:[230,2]});
}
function marketStall(color,fruit){
 var P=[],cs=['#F59A4A','#7CC46A','#E8505B','#FFD45A'];
 P.push({x0:-48,y0:-34,x1:48,y1:-6,z0:0,z1:36,c:{l:'#E6B77C',t:'#F1CB98',s:'#9B7440'},dl:function(L,H){var o='';for(var i=0;i<9;i++)o+='<circle cx="'+(10+i*(L-20)/8)+'" cy="'+(H+4)+'" r="7" fill="'+cs[(i+fruit)%4]+'" stroke="#fff" stroke-width="1"/>';return o}});
 [-46,40].forEach(function(x){P.push({x0:x,y0:-12,x1:x+6,y1:-6,z0:0,z1:104,c:{l:'#B9C4BD',t:'#B9C4BD'}})});
 P.push({x0:-58,y0:-30,x1:58,y1:-2,z0:92,z1:112,c:{l:'#fff',t:color,s:PAL.ink},dl:function(L,H){var o='';for(var i=0;i<8;i++)o+='<rect x="'+(i*L/8)+'" y="0" width="'+(L/8+.4)+'" height="'+H+'" fill="'+(i%2?'#fff':color)+'"/>';return o}});
 return isoSVG(P,{shadow:[64,2]});
}
function busStopSVG(){
 return '<svg viewBox="0 0 130 120" width="130" height="120" style="overflow:visible"><ellipse cx="65" cy="114" rx="62" ry="7" fill="rgba(20,70,40,.16)"/><rect x="10" y="26" width="110" height="9" rx="3" fill="#1747A8" stroke="#16452B"/><rect x="14" y="35" width="3" height="76" fill="#9AA79F"/><rect x="113" y="35" width="3" height="76" fill="#9AA79F"/><rect x="18" y="38" width="94" height="52" fill="#D8EEF6" opacity=".6" stroke="#9AA79F"/><rect x="26" y="84" width="78" height="8" rx="2" fill="#E6B77C" stroke="#9B7440"/><rect x="56" y="2" width="44" height="22" rx="3" fill="#fff" stroke="#1747A8" stroke-width="2.5"/><text x="78" y="18" text-anchor="middle" font-size="14" font-weight="900" fill="#1747A8" font-family="\'Noto Sans TC\',sans-serif">公車站</text></svg>';
}
function slampSVG(){
 return '<svg viewBox="-40 0 100 170" width="100" height="170" style="overflow:visible">'+
 '<ellipse cx="0" cy="164" rx="26" ry="5" fill="rgba(20,40,40,.2)"/>'+
 '<polygon class="cone" points="14,50 -20,166 48,166" fill="url(#cone)"/>'+
 '<ellipse class="pool" cx="14" cy="164" rx="62" ry="10" fill="#FFE08A"/>'+
 '<ellipse class="halo" cx="14" cy="40" rx="54" ry="48" fill="url(#halo)"/>'+
 '<path d="M-9 164 h18 l-3 -10 h-12z" fill="#2F3B36"/><rect x="-5" y="60" width="10" height="94" fill="#3B4A44"/><rect x="-7" y="124" width="14" height="5" rx="2" fill="#2F3B36"/><rect x="-7" y="70" width="14" height="5" rx="2" fill="#2F3B36"/>'+
 '<path d="M0 62 Q0 30 14 30" fill="none" stroke="#3B4A44" stroke-width="8" stroke-linecap="round"/>'+
 '<path d="M0 62 Q0 30 14 30" fill="none" stroke="#2F3B36" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>'+
 '<path d="M3 30 h22 l3 -9 q-14 -9 -28 0z" fill="#2F3B36"/><rect x="7" y="30" width="14" height="5" fill="#2F3B36"/>'+
 '<path d="M5 35 h18 l-3 20 h-12z" class="bulb" stroke="#2F3B36" stroke-width="2"/><rect x="9" y="55" width="10" height="4" rx="1" fill="#2F3B36"/>'+
 '<path d="M9 39 l-1 11" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/></svg>';
}

var POIS=[],LAMPS=[],LIT_BASE=2,HOUSEL=[];
var POIINFO={
 busstop:['公車站','出門辦事、回家的第一站。之後可以貼「搭車互相陪同」的小卡。'],
 breakfast:['早餐店','巷子裡最早亮燈的地方。之後可以在這裡約「一起吃早餐聊聊天」。'],
 store:['便利商店','日常買東西的地方。之後可以貼「幫我帶一包」的互助小卡。'],
 bakery:['麵包店','麵包香是巷子的味道。可以約人一起學做麵包。'],
 market:['菜市場','鄰居買菜、聊天的地方。之後可以在這裡交換食譜和小撇步。'],
 temple:['土地公廟','巷子的老地標，拜拜、乘涼、聊天都在這裡。'],
 park:['社區公園','散步、運動、聊天。之後可以約「一起走一圈」。'],
 library:['小圖書館','安靜看書、借書。之後可以辦「讀報時間」。'],
 school:['巷口國小','小朋友和長輩一起的地方。之後可以辦「爺爺奶奶說故事」。'],
 centre:['社區活動中心','社區據點。互助牽線、見面、辦活動都在這裡。'],
 garden:['社區菜園','一起種菜、一起收成。可以約人一起澆水。'],
 field:['田園','巷子外圍的稻田。巷子越亮，走得越遠。']
};
function litCount(){return Math.min(LAMPS.length,LIT_BASE+(S.lights||0))}
function regLit(el,x,y){HOUSEL.push({el:el,x:x,y:y})}
function unregLit(el){for(var i=HOUSEL.length-1;i>=0;i--)if(HOUSEL[i].el===el)HOUSEL.splice(i,1)}
function updateLit(){
 var n=litCount();
 HOUSEL.forEach(function(h){var on=false;for(var i=0;i<n;i++)if(Math.hypot(h.x-LAMPS[i].x,(h.y-LAMPS[i].y)*1.2)<380){on=true;break}h.el.classList.toggle('lit',on)});
}
function nightAlpha(){return Math.max(.3,.64-.011*litCount())}
function buildNight(){
 var old=document.getElementById('night');if(old)old.remove();
 var SW=ISO.SW,SH=ISO.SH,s='<svg id="night" viewBox="0 0 '+SW+' '+SH+'" width="'+SW+'" height="'+SH+'"><defs>'+
 '<radialGradient id="hole"><stop offset="0" stop-color="#000" stop-opacity="1"/><stop offset=".5" stop-color="#000" stop-opacity=".92"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="warm"><stop offset="0" stop-color="#FFD76A" stop-opacity=".55"/><stop offset=".45" stop-color="#FFC857" stop-opacity=".22"/><stop offset="1" stop-color="#FFC857" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="halo"><stop offset="0" stop-color="#FFF2B0" stop-opacity=".95"/><stop offset=".4" stop-color="#FFE08A" stop-opacity=".45"/><stop offset="1" stop-color="#FFE08A" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFEFA8" stop-opacity=".7"/><stop offset="1" stop-color="#FFE08A" stop-opacity=".04"/></linearGradient>'+
 '<mask id="nm" maskUnits="userSpaceOnUse" x="0" y="0" width="'+SW+'" height="'+SH+'"><rect width="'+SW+'" height="'+SH+'" fill="#fff"/><g id="holes"></g></mask></defs>'+
 '<rect id="dark" width="'+SW+'" height="'+SH+'" fill="#0B1A47" mask="url(#nm)"/><g id="warmg" style="mix-blend-mode:screen"></g></svg>';
 worldEl.insertAdjacentHTML('beforeend',s);
}
function lampLightEl(L){
 var q=iso(L.x,L.y-6);
 if(!L.hole){
  L.hole=document.createElementNS('http://www.w3.org/2000/svg','ellipse');L.hole.setAttribute('fill','url(#hole)');
  L.warm=document.createElementNS('http://www.w3.org/2000/svg','ellipse');L.warm.setAttribute('fill','url(#warm)');
  document.getElementById('holes').appendChild(L.hole);document.getElementById('warmg').appendChild(L.warm);
 }
 L.cx=q[0];L.cy=q[1]-40;
}
function setLampR(L,t){
 /* t：0~1，光圈大小 */
 var rx=470*t,ry=330*t;
 L.hole.setAttribute('cx',L.cx);L.hole.setAttribute('cy',L.cy);L.hole.setAttribute('rx',rx);L.hole.setAttribute('ry',ry);
 L.warm.setAttribute('cx',L.cx);L.warm.setAttribute('cy',L.cy+30);L.warm.setAttribute('rx',rx*.78);L.warm.setAttribute('ry',ry*.78);
}
function setLampLit(L,quiet){
 L.lit=true;L.el.classList.add('lit');lampLightEl(L);
 if(quiet){setLampR(L,1);return}
 var t0=performance.now();(function f(now){var u=Math.min(1,(now-t0)/1500),e=1-Math.pow(1-u,3);setLampR(L,e);if(u<1)requestAnimationFrame(f)})(t0);
}
function makeLamps(){
 var C=[];
 function add(x,y){C.push([x,y])}
 [[820,1040],[980,1040],[800,860],[1000,860],[610,730],[1190,730],[480,560],[1320,560],[820,1260],[980,1260]].forEach(function(p){add(p[0],p[1])});
 for(var x=-760,i=0;x<2650;x+=400,i++){if(Math.abs(x-900)<460)continue;add(x,i%2?580:710)}
 for(var x2=-700;x2<2600;x2+=460)add(x2,1470);
 for(var x3=-200;x3<2150;x3+=460)add(x3,-135);
 [-300,1500,2200].forEach(function(vx){for(var y=-420;y<1700;y+=480){if(Math.abs(y-640)<200||Math.abs(y-1400)<150||Math.abs(y+200)<150)continue;add(vx+75,y)}});
 var seen={};C=C.filter(function(p){var k=p[0]+','+p[1];if(seen[k])return false;seen[k]=1;return true});
 C.sort(function(a,b){return Math.hypot(a[0]-900,(a[1]-900)*1.2)-Math.hypot(b[0]-900,(b[1]-900)*1.2)});
 LAMPS=C.map(function(p,i){var e=mkEnt(slampSVG(),p[0],p[1],0,0,'decor slamp');e.querySelector('.in').style.cssText='width:0;height:0;overflow:visible;margin-left:0';e.querySelector('svg').style.cssText='position:absolute;left:-50px;top:-170px';return{i:i,x:p[0],y:p[1],el:e,lit:false}});
}
function applyLamps(announce){
 var n=litCount();
 LAMPS.forEach(function(L,i){if(i<n&&!L.lit)setLampLit(L,!announce)});
 applyUnlocks(announce);updateLit();
 var d=document.getElementById('dark');if(d)d.style.opacity=nightAlpha();
 updateHUD();
}
function applyUnlocks(announce){
 var n=litCount();
 POIS.forEach(function(p){
  var on=n>=p.unlock;
  if(on&&!p.shown){p.shown=true;p.els.forEach(function(e){if(e.style!==undefined){e.style.display='';if(announce)e.classList.add('grow')}});if(p.gd)p.gd.setAttribute('display','');if(announce)toast('🗺️ 巷子多了一處：'+POIINFO[p.id][0])}
  else if(!on&&p.shown!==false&&!p.shown){p.els.forEach(function(e){e.style.display='none'});if(p.gd)p.gd.setAttribute('display','none');p.shown=false}
 });
}
function lightNext(auto){
 if(litCount()>=LAMPS.length){toast('整條巷子都亮了 ✨');return}
 var L=LAMPS[litCount()];S.lights=(S.lights||0)+1;
 if(modalOpen)closeModal();
 G.busy=true;cam.focus=[L.x,L.y-30];cam.offY=0;
 setTimeout(function(){
  /* 閃三下再亮 */
  var k=0,iv=setInterval(function(){L.el.classList.toggle('lit',k%2===0);k++;if(k>=5){clearInterval(iv);
   L.el.classList.add('lit');chime('win');setLampLit(L,false);updateLit();
   var d=document.getElementById('dark');if(d)d.style.opacity=nightAlpha();
   toast('💡 巷子又亮了一盞燈');for(var i=0;i<8;i++)(function(i){setTimeout(function(){sparkAt(L.x+(Math.random()*90-30),L.y-130+Math.random()*50,0)},i*120)})(i);
   setTimeout(function(){applyUnlocks(true);updateHUD()},1700);
   setTimeout(function(){cam.focus=null;if(!modalOpen&&!DL)G.busy=false},3300);
  }},170);
 },900);
}
function sparkAt(x,y,dy){var q=iso(x,y),e=document.createElement('div');e.className='spark';e.textContent='✨';e.style.left=q[0]+'px';e.style.top=(q[1]+(dy||0))+'px';worldEl.appendChild(e);setTimeout(function(){e.remove()},1500)}

function buildPOIs(put){
 function poi(id,unlock,x,y,html,w,h,blk,gd,extraEls){
  var e=html?put(html,x,y,blk):null,els=[];if(e)els.push(e);(extraEls||[]).forEach(function(z){els.push(z)});
  var g=null;if(gd){var host=document.getElementById('gdist');host.insertAdjacentHTML('beforeend','<g id="gd_'+id+'" display="none">'+gd+'</g>');g=document.getElementById('gd_'+id)}
  var P={id:id,unlock:unlock,x:x,y:y,els:els,gd:g,ent:e,shown:null};
  if(!e&&els[0])P.ent=els[0];
  els.forEach(function(z){z.style.display='none'});
  POIS.push(P);
  G.targets.push({id:'poi:'+id,sr:function(){var t=P.ent;if(!t||t.style.display==='none')return[0,0,0,0];var r=t.querySelector('.in').getBoundingClientRect();return[r.left,r.top,r.width,r.height]},depth:function(){return y},stand:[x,y+54],act:function(){openPOI(id)}});
  if(e)regLit(e,x,y);
  return P;
 }
 function mk(html,x,y,w,h){var e=mkEnt(html,x,y,w,h,'decor');return e}
 poi('busstop',3,1800,600,busStopSVG(),130,120,[1740,572,130,34]);ISO.lw=130;ISO.lh=120;
 (function(){var P=POIS[0];if(P.ent){P.ent.querySelector('.in').style.width='130px';P.ent.querySelector('.in').style.height='120px'}})();
 poi('breakfast',4,2000,590,shop({name:'早餐店',w:190,wall:'#FFF1D6',aw:'#F59A4A',sign:'#B8651F',extra:function(L,H){return '<circle cx="40" cy="30" r="9" fill="#fff" stroke="#B8651F"/><circle cx="62" cy="30" r="9" fill="#FFD45A" stroke="#B8651F"/>'}}),0,0,[1905,520,190,76]);
 poi('store',5,600,1330,shop({name:'便利商店',w:230,wall:'#F1F6F3',aw:'#3FA766',sign:'#1F8A43',fs:20}),0,0,[485,1260,230,76]);
 poi('bakery',6,200,1330,shop({name:'麵包店',w:200,wall:'#FBE6EA',aw:'#E8758A',sign:'#B83F5A'}),0,0,[100,1260,200,76]);
 var st=[mk(marketStall('#E8505B',0),1760,980,130,130),mk(marketStall('#3FA766',1),1890,980,130,130),mk(marketStall('#F59A4A',2),2020,980,130,130)];
 (function(){var m=poi('market',8,1890,980,null,0,0,[1700,920,360,70],'',st);m.ent=st[1]})();
 poi('temple',10,-170,590,temple(),0,0,[-285,510,230,84]);
 var pk=put(pavilion('社區公園'),-560,980,[-650,820,180,160]),pk2=[pk,mk(tree(1),-740,930,90,112),mk(tree(0),-380,930,90,112),mk(tree(2),-720,1090,90,112),mk(tree(3),-400,1100,90,112),mk(bench(),-560,1060,120,60)];
 poi('park',12,-560,980,null,0,0,null,'<ellipse cx="-560" cy="1010" rx="330" ry="190" fill="url(#lawn)" stroke="#7DC79A" stroke-width="5"/><ellipse cx="-620" cy="1100" rx="70" ry="30" fill="#BFE0F0" stroke="#9FCDB0" stroke-width="3"/>',pk2);
 POIS[POIS.length-1].ent=pk;
 poi('library',14,-60,-270,shop({name:'小圖書館',w:240,h:130,wall:'#EFE7DA',aw:'#7A5BB8',sign:'#5B3FA0'}),0,0,[-180,-345,240,76]);
 poi('school',16,700,-270,school(),0,0,[510,-355,380,90]);
 poi('centre',18,1150,1330,shop({name:'社區活動中心',w:300,h:132,d:84,wall:'#EAF4EC',aw:'#1F8A43',sign:'#16452B',fs:18}),0,0,[1000,1250,300,84]);
 var gs=mk('<svg viewBox="0 0 120 70" width="120" height="70"><rect x="2" y="22" width="116" height="40" rx="6" fill="#fff" stroke="#3FA766" stroke-width="3"/><text x="60" y="48" text-anchor="middle" font-size="22" font-weight="900" fill="#1F8A43" font-family="\'Noto Sans TC\',sans-serif">社區菜園</text></svg>',1850,1480,120,70);
 var gd='<rect x="1650" y="1490" width="400" height="190" rx="12" fill="#B98F63" stroke="#8A6A45" stroke-width="4"/>';for(var r=0;r<7;r++)gd+='<rect x="1670" y="'+(1505+r*24)+'" width="360" height="12" rx="6" fill="'+(r%2?'#5BAE5E':'#8CCB6B')+'"/>';
 poi('garden',20,1850,1480,null,0,0,null,gd,[gs]);POIS[POIS.length-1].ent=gs;
 var fs=mk('<svg viewBox="0 0 120 70" width="120" height="70"><rect x="2" y="22" width="116" height="40" rx="6" fill="#fff" stroke="#E5B800" stroke-width="3"/><text x="60" y="48" text-anchor="middle" font-size="22" font-weight="900" fill="#B88A00" font-family="\'Noto Sans TC\',sans-serif">稻田</text></svg>',-560,420,120,70);
 var fd='<rect x="-800" y="60" width="440" height="330" rx="14" fill="#E9D98B" stroke="#C9B44F" stroke-width="4"/>';for(var q=0;q<9;q++)fd+='<path d="M-780 '+(80+q*34)+' H-380" stroke="#B7C95A" stroke-width="14" stroke-linecap="round"/>';
 poi('field',22,-560,420,null,0,0,null,fd,[fs]);POIS[POIS.length-1].ent=fs;
}
function openPOI(id){
 var p=POIINFO[id];if(!p)return;
 modal('<h2 class="mh">'+esc(p[0])+'</h2><p class="mp">'+esc(p[1])+'</p><div class="mf"><button type="button" class="btn" onclick="closeModal()">好</button></div>');
}

function buildWorld(){
 worldEl=$('#world');vpEl=$('#vp');
 worldEl.style.width=ISO.SW+'px';worldEl.style.height=ISO.SH+'px';
 worldEl.innerHTML=groundSVG();
 function put(html,x,y,blk,cls){var e=mkEnt(html,x,y,ISO.lw,ISO.lh,cls);if(blk)block(blk[0],blk[1],blk[2],blk[3]);return e}
 ents.gate=put(gate(),900,1090);
 ents.office=put(office(),1030,300,[770,190,260,110]);
 ents.board=put(board(1),640,600,[600,575,80,25]);
 ents.banyan=mkEnt(banyan(),330,380,330,300);block(190,100,280,280);
 ents.bench=put(bench(),330,470,[275,440,110,30]);
 ents.h1=put(house('#fbe3d0',180,60,0),560,860,[470,800,180,60]);
 ents.h2=put(house('#dcebd2',180,60,0),230,740,[140,680,180,60]);
 ents.h3=put(house('#e3e0f5',180,60,0),1330,900,[1240,840,180,60]);
 regLit(ents.h1,560,860);regLit(ents.h2,230,740);regLit(ents.h3,1330,900);regLit(ents.office,1030,300);
 block(1438,668,244,246);
 mkEnt(signSVG('warn'),326,972,60,110,'decor');
 mkEnt(signSVG('arrow'),990,1010,60,110,'decor');
 /* 巷口的樹 */
 [[700,430],[1250,310],[1010,880],[760,1000],[560,1000],[560,170],[680,160],[1110,150],[1230,150]].forEach(function(p,i){mkEnt(tree(i),p[0],p[1],90,112,'decor');block(p[0]-18,p[1]-26,36,26)});
 /* 地圖其他地點（巷子越亮越多） */
 G.targets=[];
 buildPOIs(put);
 /* 周圍的樹：沒有邊界的感覺 */
 var r2=rng(5);
 for(var ty=-560;ty<1700;ty+=150)for(var tx=-850;tx<2650;tx+=150){
  var x=tx+(r2()-.5)*110,y=ty+(r2()-.5)*110,ok=true;
  if(Math.pow((x-900)/1250,2)+Math.pow((y-650)/780,2)<1)continue;
  for(var j=0;j<ROADS.length&&ok;j++)if(distSeg(x,y,ROADS[j])<110||distSeg(x,y+30,ROADS[j])<100)ok=false;
  for(var i=0;i<blocks.length&&ok;i++){var b=blocks[i];if(x>b[0]-70&&x<b[0]+b[2]+70&&y>b[1]-30&&y<b[1]+b[3]+110)ok=false}
  if(ok&&r2()<.62){mkEnt(tree(Math.floor(r2()*4)),x,y,90,112,'decor');block(x-18,y-26,36,26)}
 }
 buildGrid();
 /* 居民：只留幾位常駐的，其他人註冊了才會出現 */
 Object.keys(NPCS).forEach(function(k){var n=NPCS[k];n.c=mkChar(k,n.x,n.y,LOOK[k],n.name,{flip:n.x>900&&k!=='mayor'});if(k==='aunt'){n.c.el.style.display='none';n.c.el.style.visibility='hidden'}});
 G.player=mkChar('me',900,745,LOOK.youth,'',{speed:230});G.player.el.classList.add('meP');
 function npcT(k){var n=NPCS[k];return{id:k,sr:function(){var r=n.c.el.getBoundingClientRect(),z=cam.s;return[r.left-42*z,r.top-136*z,84*z,140*z]},depth:function(){return n.c.y+40},stand:n.stand,act:function(){talk(k)}}}
 function objT(id,key,dx,dy,stand,act){return{id:id,sr:function(){var e=typeof key==='string'?ents[key]:key;if(!e)return[0,0,0,0];var r=e.querySelector('.in').getBoundingClientRect();return[r.left,r.top,r.width,r.height]},depth:function(){return dy},stand:stand,act:act}}
 G.targets=G.targets.concat([npcT('mayor'),npcT('aunt'),npcT('uncle'),npcT('grandma'),
  objT('office','office',1030,300,NPCS.mayor.stand,function(){talk('mayor')}),
  objT('board','board',640,600,[640,652],function(){scrBoard()}),
  objT('banyan','banyan',330,380,[330,518],openBench),
  objT('h1','h1',560,860,NPCS.aunt.stand,function(){talk('aunt')}),
  objT('h2','h2',230,740,NPCS.uncle.stand,function(){talk('uncle')}),
  objT('h3','h3',1330,900,NPCS.grandma.stand,function(){talk('grandma')})]);
 makeLamps();buildNight();
 computePlots();
 if(S.lights==null)S.lights=0;
 applyLamps(false);
 refreshMarks();fitCam();applyCam(true);
}
function refreshMarks(){
 ['aunt','uncle','grandma'].forEach(function(k){setMark(NPCS[k].c,S.done[k]?'':'❗')});
 var all=['aunt','uncle','grandma'].every(function(k){return S.done[k]});
 setMark(NPCS.mayor.c,all&&!S.done.final?'⭐':'');
}
function walkTo(x,y,cb){var P=G.player;walkChar(P,x,y,cb)}
function hitTarget(ev){
 var X=ev.clientX,Y=ev.clientY,best=null,bd=-1e9;
 for(var i=0;i<G.targets.length;i++){var t=G.targets[i],r=t.sr();if(X>=r[0]&&X<=r[0]+r[2]&&Y>=r[1]&&Y<=r[1]+r[3]){var d=t.depth();if(d>bd){bd=d;best=t}}}
 return best;
}
function goTarget(t){
 if(G.busy||!t)return;
 ac();tapFx(t.stand[0],t.stand[1]);
 walkTo(t.stand[0],t.stand[1],function(){t.act()});
 if(!S.hintShown){S.hintShown=true;$('#hint').classList.add('off')}
}
function onTap(e){
 if(G.busy)return;
 var w=toWorld(e),hit=hitTarget(e);
 ac();
 if(hit){goTarget(hit)}
 else{w.x=Math.max(-860,Math.min(W-OFX-40,w.x));w.y=Math.max(-610,Math.min(H-OFY-40,w.y));tapFx(w.x,w.y);walkTo(w.x,w.y);if(!S.hintShown){S.hintShown=true;$('#hint').classList.add('off')}}
}
function goTo(id){for(var i=0;i<G.targets.length;i++)if(G.targets[i].id===id){goTarget(G.targets[i]);return}}

/* ---------- 獎勵 ---------- */
function gain(xp,o){
 o=o||{};var before=levelIdx();S.xp+=xp;
 if(o.stamp&&S.stamps<12){S.stamps++;S.stampIcons.push(o.icon||pick(['🌸','🍀','🏮','🌞','🍵','🎈','🌟','🧡','🍊','🌿','🎐','🍙']));S.newStamp=true;chime('stamp')}
 updateHUD();floatText('+'+xp+' xp'+(o.stamp?'　🔖':''));
 if(levelIdx()>before){setTimeout(function(){confetti();chime('win');toast('🎉 升級了：'+levelInfo().name)},900)}
}

/* ---------- 居民請託 ---------- */
var QD={
 aunt:{name:'陳阿姨',title:'教陳阿姨視訊',min:'15 分鐘',xp:20,icon:'📱',type:'order',
  ask:['欸，你有空嗎？我孫子在國外，我想跟他視訊，可是手機我不太會按…','你可以教我一下嗎？十五分鐘就好。'],
  yes:'好，我來教您',no:'我先逛逛，等一下再來',noRe:'沒關係沒關係，你先忙，我不急。',
  intro:'把步驟排好，陳阿姨才不會按錯。依照順序，一個一個點。',
  items:[['📱','打開通訊軟體'],['👦','點孫子的名字'],['📹','按下視訊鈕']],hint:'先打開軟體，再找到人，最後才按視訊喔。',
  thanks:'哇！我看到孫子了！他在笑耶！謝謝你呀！'},
 uncle:{name:'陳伯伯',title:'一起看懂電費單',min:'30 分鐘',xp:20,icon:'🧾',type:'bill',
  ask:['唉，這張電費單，我看了半天都看不懂，不知道要繳多少、什麼時候繳。','你能陪我看一下嗎？看懂就好，不用幫我繳。'],
  yes:'好，我陪您看',no:'我先逛逛，等一下再來',noRe:'沒關係，單子又不會跑掉。',
  intro:'電費單上有很多欄位，其實只要看懂三個：用了多少、要繳多少、什麼時候繳。把這三個圈起來。',
  fields:[['用電度數',1],['客戶編號',0],['本期應繳金額',1],['條碼',0],['繳費期限',1]],hint:'要找的是：用了多少度、要繳多少錢、最晚哪天繳。',
  thanks:'原來只要看這三個！我懂了，以後不用不好意思問了。'},
 grandma:{name:'林阿嬤',title:'整理林阿嬤的老照片',min:'1 小時',xp:30,icon:'🖼️',type:'order',swap:true,
  ask:['我有一箱老照片，想整理成相簿給孫子，可是年代都亂掉了。','你幫我排一排，我教你煮年菜、醃蘿蔔，這樣好不好？你教我，我也教你。'],
  yes:'好，我們交換',no:'我先逛逛，等一下再來',noRe:'好啦，阿嬤等你，不急。',
  intro:'照片年代都亂了，請依照時間從最早排到最近。',
  items:[['💒','1965　結婚照'],['👨‍👩‍👧‍👦','1985　全家福'],['👶','2005　孫子滿月'],['🌳','2020　公園散步']],hint:'從最老的結婚照開始，最近的公園散步排最後。',
  thanks:'排好了！來，換我教你。醃蘿蔔的撇步：鹽巴要先抓過、殺出水，才會脆。',
  tip:['醃蘿蔔要先殺青','鹽巴先抓過、殺出水，蘿蔔才會脆，再加糖和醋，放冰箱三天就能吃。','🥕']},
 grandpa:{name:'王阿公',title:'陪王阿公走一圈',min:'30 分鐘',xp:20,icon:'🌳',type:'walk',
  ask:['醫生說我要多走路，可是自己一個人走，走沒幾步就想回家。','你陪我走一圈好不好？去前面三個地方繞一繞就好。'],
  yes:'好，我陪您走',no:'我先逛逛，等一下再來',noRe:'沒關係，阿公先坐著曬太陽。',
  thanks:'今天走得真開心，有人作伴，腳都有力氣了！'}
};
function talk(k){
 if(k==='mayor')return mayorTalk();
 if(NPCS[k]&&NPCS[k].chat)return say([{n:NPCS[k].name,t:pick(CHAT[k])}]);
 var q=QD[k],n=q.name;
 if(S.done[k])return say([{n:n,t:pick(['今天真的很謝謝你！','你來啦！上次的事，我一直記得。','有空再來坐坐喔。'])}]);
 say([{n:n,t:q.ask[0]},{n:n,t:q.ask[1],c:[{t:q.yes,f:function(){startQuest(k)}},{t:q.no,f:function(){say([{n:n,t:q.noRe}])}}]}]);
}
function startQuest(k){
 var q=QD[k];
 if(q.type==='order')openOrder(k);else if(q.type==='bill')openBill(k);else startWalk(k);
}
function questHead(q){return '<div class="mh"><span class="ic">'+q.icon+'</span><div><h3>'+q.title+'</h3><small>'+q.min+'・你自己決定要不要幫忙</small></div></div>'}
function openOrder(k){
 var q=QD[k],items=shuffle(q.items.map(function(it,i){return{e:it[0],t:it[1],i:i}})),got=0;
 window._ord={q:q,k:k,items:items,got:0};
 var h=questHead(q)+'<p class="mp">'+q.intro+'</p><div class="pick" id="pk">';
 items.forEach(function(it,idx){h+='<button type="button" data-i="'+idx+'"><span class="e">'+it.e+'</span>'+esc(it.t)+'</button>'});
 modal(h+'</div><div class="say" id="pkMsg" hidden></div>');
 [].forEach.call($('#pk').querySelectorAll('button'),function(b){b.addEventListener('click',function(){
  var O=window._ord,it=O.items[+b.getAttribute('data-i')];if(b.classList.contains('ok'))return;
  if(it.i===O.got){O.got++;b.classList.add('ok');b.insertAdjacentHTML('beforeend','<span class="no">'+O.got+'</span>');blip(400+O.got*60);$('#pkMsg').hidden=true;
   if(O.got===O.items.length){setTimeout(function(){closeModal();finishQuest(O.k)},500)}}
  else{b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');$('#pkMsg').hidden=false;$('#pkMsg').textContent='💬 '+O.q.name+'：'+O.q.hint}
 })});
}
function openBill(k){
 var q=QD[k],found=0,need=q.fields.filter(function(f){return f[1]}).length;
 window._bill={k:k,found:0,need:need};
 var h=questHead(q)+'<p class="mp">'+q.intro+'</p><div class="bill" id="bl"><div style="text-align:center;font-weight:700;margin-bottom:4px">電費通知單（示意）</div>';
 q.fields.forEach(function(f,i){h+='<div class="row" data-i="'+i+'"><span>'+f[0]+'</span><span>'+['1,284','A-0385-7712','NT$ 2,860','|||| ||| ||||','12/25'][i]+'</span></div>'});
 modal(h+'</div><div class="say" id="pkMsg">👆 點一下，把重要的三個圈起來</div>');
 [].forEach.call($('#bl').querySelectorAll('.row'),function(r){r.addEventListener('click',function(){
  var B=window._bill,f=QD[B.k].fields[+r.getAttribute('data-i')];if(r.classList.contains('ok'))return;
  if(f[1]){r.classList.add('ok');B.found++;blip(380+B.found*80);$('#pkMsg').textContent='✅ 找到了：'+f[0]+'（'+B.found+'/'+B.need+'）';if(B.found===B.need)setTimeout(function(){closeModal();finishQuest(B.k)},600)}
  else{r.classList.remove('shake');void r.offsetWidth;r.classList.add('shake');$('#pkMsg').textContent='💬 '+QD[B.k].name+'：'+QD[B.k].hint}
 })});
}
/* 陪走：走到三個👣，阿公會跟著你 */
var WALK=null;
function startWalk(k){
 var gp=NPCS.grandpa.c,q=QD.grandpa;
 var pts=[[640,720],[1000,720],[900,520]];
 WALK={k:k,pts:pts,got:0,els:[]};
 pts.forEach(function(p){WALK.els.push(mkMarker(p[0],p[1],'👣'))});
 gp.follow=G.player;gp.followGap=62;gp.speed=170;
 setMark(gp,'');
 $('#hint').textContent='👣 陪王阿公走到三個腳印（0/3）';$('#hint').classList.remove('off');
 WALK.timer=setInterval(function(){
  if(!WALK)return;var P=G.player;
  WALK.pts.forEach(function(p,i){if(!WALK.els[i].classList.contains('got')&&Math.hypot(P.x-p[0],P.y-p[1])<70){WALK.els[i].classList.add('got');WALK.got++;blip(500);$('#hint').textContent='👣 陪王阿公走到三個腳印（'+WALK.got+'/3）'}});
  if(WALK.got>=3){clearInterval(WALK.timer);var w=WALK;WALK=null;gp.follow=null;gp.path=[];w.els.forEach(function(e){e.remove()});$('#hint').classList.add('off');
   finishQuest('grandpa')}
 },300);
}
function finishQuest(k){
 var q=QD[k];S.done[k]=true;refreshMarks();refreshBoard();confetti();chime('win');
 var gainXp=q.xp+(q.swap?10:0);
 var lines=[{n:q.name,t:q.thanks,fn:function(){gain(gainXp,{stamp:true,icon:q.icon})}}];
 if(q.tip){lines.push({n:q.name,t:'這是「撇步卡」，記得收好喔。',fn:function(){learnTip(q.tip)}})}
 lines.push({n:q.name,t:'來，你也送我一張感謝卡吧。',c:['🧡','🌟','🍀'].map(function(s){return{t:s+' 送這張',f:function(){say([{n:q.name,t:'收到'+s+'了！我會好好收著。下次換我幫你！'}],afterQuest)}}})});
 say(lines);
}
function afterQuest(){
 var left=['aunt','uncle','grandma'].filter(function(k){return !S.done[k]});
 if(!left.length)toast('🌟 巷仔口的請託都幫完了，回去找里長伯吧');
 else toast('頭上有 ❗ 的居民還有事找人幫忙');
}
function learnTip(t){if(S.tips.some(function(x){return x[0]===t[0]}))return;S.tips.push(t);toast('📖 學到新撇步：'+t[0])}

/* ---------- 里長伯 ---------- */
var RULES=[['🤲','自己選，不被派','看到想幫的才去；不想去，說一聲「下次」就好，沒有人會怪你。'],['⏱️','小事就好','十五分鐘、三十分鐘，大家都有空檔。'],['🏘️','在看得到的地方見面','公園、據點、線上；陌生人先不要去家裡。'],['🚫','醫生、錢、法律，不在這裡','這些事請問診所、藥師、銀行或社工。'],['🔁','今天你幫我，明天我幫你','每個人都有本事，也都有需要。']];
/* ---------- 造型：選一位角色，再換膚色、髮色、衣服顏色 ---------- */
var AV_SKIN=[['#f8d9bf','淺'],['#eec29b','米'],['#d9a273','小麥'],['#b57a4e','古銅'],['#7e533a','深']];
var AV_HAIR=[['#3a3430','黑'],['#5a3d33','深棕'],['#9a6a43','淺棕'],['#c9553f','紅棕'],['#e0b25a','金'],['#9a9a9a','灰'],['#eeeae6','白']];
var AV_SHIRT=[['#ee8b93','粉'],['#f4c95e','黃'],['#7fc4b0','青綠'],['#8ab4e8','天藍'],['#c9a4e0','紫'],['#f4a460','橘'],['#9bb89a','抹茶'],['#e8e4e0','米白']];
/* 角色圖庫：黏土風格的圖，每張都有對應的 _mask.png（膚色、髮色、衣服的區域）。新增角色：加一行，並放 assets/xxx.webp 與 xxx_mask.png */
var AVS=[['xiaoqi','紅棕短髮'],['boss','圓眼鏡藍毛衣'],['aunt','捲髮粉外套'],['gpa','白髮拄拐杖'],['grandma','白髮盤髮圍裙'],['mayor','草帽黑背心']];
/* 換色引擎：在 Lab 色彩空間裡，把遮罩區域的顏色換成新顏色，保留原本的明暗與質感 */
var RC={},AVCACHE={},SKINDEV=.5,SKINCLOSE=6;
var LAB=(function(){var lin=new Float32Array(256);for(var i=0;i<256;i++){var c=i/255;lin[i]=c>.04045?Math.pow((c+.055)/1.055,2.4):c/12.92}
 function f(t){return t>.008856?Math.cbrt(t):7.787*t+16/116}
 function g(t){var t3=t*t*t;return t3>.008856?t3:(t-16/116)/7.787}
 function e(c){c=c<0?0:c>1?1:c;return Math.round((c>.0031308?1.055*Math.pow(c,1/2.4)-.055:12.92*c)*255)}
 return{lab:function(r,gg,b,o){var R=lin[r],G=lin[gg],B=lin[b];var x=(R*.4124+G*.3576+B*.1805)/.95047,y=R*.2126+G*.7152+B*.0722,z=(R*.0193+G*.1192+B*.9505)/1.08883;var fx=f(x),fy=f(y),fz=f(z);o[0]=116*fy-16;o[1]=500*(fx-fy);o[2]=200*(fy-fz)},
  rgb:function(L,a,b,o){var fy=(L+16)/116,fx=fy+a/500,fz=fy-b/200;var x=g(fx)*.95047,y=g(fy),z=g(fz)*1.08883;o[0]=e(3.2406*x-1.5372*y-.4986*z);o[1]=e(-.9689*x+1.8758*y+.0415*z);o[2]=e(.0557*x-.204*y+1.057*z)}}})();
function hexLab(h){var o=[0,0,0];LAB.lab(parseInt(h.substr(1,2),16),parseInt(h.substr(3,2),16),parseInt(h.substr(5,2),16),o);return o}
/* 皮膚遮罩的小破洞補起來（下巴、耳朵邊沒被蓋到的粉紅小斑）：先膨脹再收縮 */
function closeMask(d,w,h,ch,r,px){
 if(!r)return;var N=w*h,a=new Uint8Array(N),b=new Uint8Array(N),i,x,y,k;
 for(i=0;i<N;i++)a[i]=d[i*4+ch];
 function pass(src,dst,horiz,max){for(y=0;y<h;y++)for(x=0;x<w;x++){var m=max?0:255;for(k=-r;k<=r;k++){var xx=horiz?x+k:x,yy=horiz?y:y+k;if(xx<0||yy<0||xx>=w||yy>=h)continue;var v=src[yy*w+xx];if(max?v>m:v<m)m=v}dst[y*w+x]=m}}
 pass(a,b,true,true);pass(b,a,false,true);   /* 膨脹 */
 pass(a,b,true,false);pass(b,a,false,false); /* 收縮 */
 for(i=0;i<N;i++){if(d[i*4+3]>=8&&a[i]>d[i*4+ch]&&(!px||px[i*4+2]>=85))d[i*4+ch]=a[i]}
}
function loadRC(id){
 var m=IMG[id];if(!m||RC[id])return;var o=RC[id]={ready:false},a=new Image(),b=new Image(),n=0;
 function go(){if(++n<2)return;
  try{var w=a.naturalWidth,h=a.naturalHeight,c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d',{willReadFrequently:true});
   x.drawImage(a,0,0);o.px=x.getImageData(0,0,w,h);x.clearRect(0,0,w,h);x.drawImage(b,0,0,w,h);o.mk=x.getImageData(0,0,w,h);o.w=w;o.h=h;closeMask(o.mk.data,w,h,0,SKINCLOSE,o.px.data);
   var N=w*h,lab=new Float32Array(N*3),t=[0,0,0],d=o.px.data,k=o.mk.data,sum=[[0,0,0,0],[0,0,0,0],[0,0,0,0]];
   for(var i=0;i<N;i++){if(d[i*4+3]<8)continue;LAB.lab(d[i*4],d[i*4+1],d[i*4+2],t);lab[i*3]=t[0];lab[i*3+1]=t[1];lab[i*3+2]=t[2];
    for(var ch=0;ch<3;ch++){var wt=k[i*4+ch]/255;if(wt>.003){var s=sum[ch];s[0]+=wt;s[1]+=wt*t[0];s[2]+=wt*t[1];s[3]+=wt*t[2]}}}
   o.lab=lab;o.ref=sum.map(function(s){return s[0]>20?[s[1]/s[0],s[2]/s[0],s[3]/s[0]]:null});
   o.ready=true;if(typeof G!=='undefined'&&G&&G.player&&typeof S!=='undefined'&&S.av.id===id)applyAv()}catch(e){o.err=1}}
 a.onload=b.onload=go;a.src=m.u;b.src='assets/'+id+'_mask.png';
}
function recolorAv(id,tg){
 var o=RC[id];if(!o||!o.ready)return null;
 var key=id+'|'+(tg.skin||'')+'|'+(tg.hair||'')+'|'+(tg.shirt||'');if(AVCACHE[key])return AVCACHE[key];
 var w=o.w,h=o.h,N=w*h,c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d'),out=x.createImageData(w,h),d=o.px.data,k=o.mk.data,od=out.data;
 var T=[tg.skin?hexLab(tg.skin):null,tg.hair?hexLab(tg.hair):null,tg.shirt?hexLab(tg.shirt):null],rgb=[0,0,0];
 for(var i=0;i<N;i++){var al=d[i*4+3];od[i*4+3]=al;if(al<8){continue}
  var L=o.lab[i*3],A=o.lab[i*3+1],B=o.lab[i*3+2],rL=L,rA=A,rB=B;
  for(var ch=0;ch<3;ch++){var t=T[ch],rf=o.ref[ch];if(!t||!rf)continue;var wt=k[i*4+ch]/255;if(wt<.003)continue;if(ch===0){wt*=2;if(wt>1)wt=1}
   var q=L/Math.max(rf[0],8);q=q<.5?.5:q>1.25?1.25:q;var nL=t[0]*q;nL=nL<0?0:nL>100?100:nL;
   rL=rL*(1-wt)+nL*wt;var sc=ch===0?SKINDEV:1;rA=rA*(1-wt)+(t[1]+(A-rf[1])*sc)*wt;rB=rB*(1-wt)+(t[2]+(B-rf[2])*sc)*wt}
  LAB.rgb(rL,rA,rB,rgb);od[i*4]=rgb[0];od[i*4+1]=rgb[1];od[i*4+2]=rgb[2]}
 x.putImageData(out,0,0);return AVCACHE[key]=c.toDataURL('image/png');
}
function avUrl(id,lk){var m=IMG[id]||IMG.xiaoqi;id=IMG[id]?id:'xiaoqi';lk=lk||{};
 if(!(lk.skin||lk.hair||lk.shirt))return m.u;
 if(!RC[id]){loadRC(id);return m.u}
 return recolorAv(id,lk)||m.u}
function avImg(id){return avUrl(id,null)}
AVS.forEach(function(a){loadRC(a[0])});
function avThumb(px){return '<img class="avt" src="'+avUrl(S.av.id,S.av)+'" alt="" style="width:'+px+'px;height:'+px+'px">'}
function avLook(){var A=S.av;return{img:A.id,url:avUrl(A.id,A)}}
function applyAv(){var P=G.player;if(P)P.el.querySelector('.in').firstElementChild.outerHTML=person(avLook());updateHUD()}
function swRow(title,list,cur,fn){
 var h='<label>'+title+'</label><div class="swr"><button type="button" class="sw orig'+(!cur?' on':'')+'" onclick="'+fn+'(null)" aria-label="'+title+'：原本的樣子" aria-pressed="'+(!cur)+'">原本</button>';
 list.forEach(function(c){h+='<button type="button" class="sw'+(cur===c[0]?' on':'')+'" style="background:'+c[0]+'" onclick="'+fn+'(\''+c[0]+'\')" aria-label="'+title+'：'+c[1]+'" aria-pressed="'+(cur===c[0])+'"></button>'});
 return h+'</div>';
}
function lookPicker(curId,look,fnBase,fnSw){
 var h='<div class="avg">';
 AVS.forEach(function(a){h+='<button type="button" class="avc'+(curId===a[0]?' on':'')+'" onclick="'+fnBase+'(\''+a[0]+'\')" aria-label="'+a[1]+'" aria-pressed="'+(curId===a[0])+'"><img src="'+avUrl(a[0],look)+'" alt=""><span>'+a[1]+'</span></button>'});
 h+='</div>';
 h+=swRow('膚色',AV_SKIN,look.skin,fnSw+'Skin');
 h+=swRow('髮色',AV_HAIR,look.hair,fnSw+'Hair');
 h+=swRow('衣服顏色',AV_SHIRT,look.shirt,fnSw+'Shirt');
 return h;
}
function lookHTML(){
 var h='<div class="mh"><span class="ic">🪞</span><div><h3>選一位像你的角色</h3><small>可以換膚色、髮色、衣服顏色</small></div></div>';
 h+=lookPicker(S.av.id,S.av,'avPick','avSw');
 return h+'<div class="mf"><button type="button" class="btn ol" onclick="avRandom()">🎲 隨機</button><button type="button" class="btn" onclick="closeModal()">就這樣</button></div>';
}
function avPick(id){S.av.id=id;applyAv();modal(lookHTML())}
function avSwSkin(v){S.av.skin=v;applyAv();modal(lookHTML())}
function avSwHair(v){S.av.hair=v;applyAv();modal(lookHTML())}
function avSwShirt(v){S.av.shirt=v;applyAv();modal(lookHTML())}
function avRandom(){
 function pk(l){return l[Math.floor(Math.random()*l.length)][0]}
 var o=AVS.filter(function(a){return a[0]!==S.av.id});S.av.id=o[Math.floor(Math.random()*o.length)][0];
 S.av.skin=pk(AV_SKIN);S.av.hair=pk(AV_HAIR);S.av.shirt=pk(AV_SHIRT);applyAv();modal(lookHTML());
}
function openLook(cb){MODAL_CB=cb||null;modal(lookHTML())}

/* ---------- 字的大小 ---------- */
var FS_NAME=['標準','大','特大'];
function setFS(n){S.fs=n;S.big=n>0;document.body.classList.remove('fs1','fs2');if(n)document.body.classList.add('fs'+n);fixChoices()}
function fixChoices(){var d=$('#dlg'),c=$('#dch');if(d&&c&&!d.hidden)c.style.bottom=(d.offsetHeight+30)+'px'}
function fsHTML(){
 var h='<div class="mh"><span class="ic">Aa</span><div><h3>字的大小</h3><small>點一下就會馬上換</small></div></div>';
 [['標準','一般大小的字'],['大','字放大一些'],['特大','字放到最大']].forEach(function(x,i){h+='<button type="button" class="fsopt'+(S.fs===i?' on':'')+'" onclick="setFS('+i+');modal(fsHTML())"><b>字</b><span>'+x[0]+'：'+x[1]+(S.fs===i?'　✓ 目前使用':'')+'</span></button>'});
 return h+'<p class="mp">之後想改，隨時按右上角的「Aa」，或口袋手機的「設定」。</p><div class="mf"><button type="button" class="btn" onclick="closeModal()">好了</button></div>';
}
function openFS(){modal(fsHTML())}
$('#fsbtn').addEventListener('click',function(){if(!modalOpen)openFS()});
function mayorIntro(){
 var M='里長伯';
 function rules(){
  say([{n:M,t:'規矩不多，伯仔講四條。'},
   {n:M,t:'第一條：自己選，不被派。看到想幫的才去，不想去，說一聲「下次」就好。'},
   {n:M,t:'第二條：小事就好。十五分鐘、三十分鐘，大家都有空。'},
   {n:M,t:'第三條：見面要在看得到的地方，像公園、據點，或是線上。陌生人先不要去家裡。'},
   {n:M,t:'第四條：醫生、錢、法律的事，不在這裡處理。這些要問診所、藥師、銀行或社工。'},
   {n:M,t:'還有，每個人都有本事，也都有需要。你有你的，我有我的，攏是互相的啦。'},
   {n:M,t:'來，這本「巷仔口護照」給你。幫了人，就蓋一個章。',fn:function(){toast('📘 收到「巷仔口護照」')}},
   {n:M,t:'右上角的口袋手機，裡面有護照、規則，還有排行榜。有事再來找伯仔。'},
   {n:M,t:'去逛逛吧。頭上有 ❗ 的居民，就是有事想找人幫忙的。'}],function(){S.introSeen=true;$('#hint').textContent='👆 點頭上有 ❗ 的居民，或點下面的按鈕';$('#hint').classList.remove('off');S.hintShown=false;refreshMarks()});
 }
 function askSize(){say([{n:M,t:'還有，字要不要大一點？對話和畫面都可以放大，之後也能隨時改。',c:[
   {t:'字這樣剛好',f:function(){setFS(0);say([{n:M,t:'好。'}],rules)}},
   {t:'大一點',f:function(){setFS(1);say([{n:M,t:'好，大一點，看得清楚最重要。'}],rules)}},
   {t:'特大',f:function(){setFS(2);say([{n:M,t:'好，特大。看得清楚最重要。'}],rules)}}]}])}
 function askLook(){say([{n:M,t:'來，選一位像你的角色，之後名片和護照上，都會看到他。'}],function(){openLook(askSize)})}
 function intentLine(k,t){return function(){S.intent=k;say([{n:M,t:t}],askSize)}}
 say([{n:M,t:'哎呀，來囉來囉！歡迎來到巷仔口。我是里長伯，大家都叫我伯仔。'},
  {n:M,t:'我們這裡有個老規矩，叫做「相放伴」。意思是：今天我幫你，明天你來幫我。'},
  {n:M,t:'先讓伯仔認識一下，你今天是怎麼來的？',c:[
   {t:'我想幫忙',f:intentLine('help','好，想出力的人，巷仔口永遠需要。')},
   {t:'我想請人教我、幫我',f:intentLine('ask','好，開口請人幫忙，也是在互助。這裡的人都樂意教。')},
   {t:'兩樣都想',f:intentLine('both','好，今天幫人，明天有人幫你，這就是相放伴。')},
   {t:'我替家人來的',f:intentLine('family','替家人來的？很好。人在遠方也能牽掛，伯仔教你怎麼做。')}]}]);
}
function mayorTalk(){
 var M='里長伯';
 if(!S.introSeen)return mayorIntro();
 var all=['aunt','uncle','grandma'].every(function(k){return S.done[k]});
 if(all&&!S.done.final){S.done.final=true;refreshMarks();confetti();chime('win');
  return say([{n:M,t:'喔！你把巷仔口的請託都幫過一輪了！'},{n:M,t:'伯仔送你一個稱號：「巷仔口好厝邊」。',fn:function(){gain(50,{stamp:true,icon:'🏅'})}},{n:M,t:'記得，下次輪到你有需要，也要開口。開口求助，也是在互助。'}]);
 }
 say([{n:M,t:'來啦！需要伯仔幫什麼忙？',c:[
  {t:'今天有什麼事？',f:todayList},
  {t:'再說一次規則',f:function(){openPocket('rule')}},
  {t:'沒事，我逛逛',f:function(){say([{n:M,t:'好好好，慢慢逛。'}])}}]}]);
}
function todayList(){
 var M='里長伯',names={aunt:'陳阿姨（左下，手機視訊）',uncle:'陳伯伯（左邊，電費單）',grandma:'林阿嬤（右下，老照片）',grandpa:'王阿公（左上大榕樹旁，陪走）'};
 var open=Object.keys(names).filter(function(k){return !S.done[k]});
 if(!open.length)return say([{n:M,t:'居民的事，你都幫過囉！'}]);
 say([{n:M,t:'現在有這幾位想找人幫忙：'+open.map(function(k){return names[k]}).join('、')+'。想去哪一位，你自己決定。'}]);
}

/* ---------- 口袋手機 ---------- */
function stampHTML(){var h='<div class="stamps12">',n=S.newStamp;for(var i=0;i<12;i++){h+='<div class="sl '+(i<S.stamps?'on':'')+(n&&i===S.stamps-1?' new':'')+'">'+(i<S.stamps?(S.stampIcons[i]||'🔖'):'')+'</div>'}S.newStamp=false;return h+'</div>'}
var POCKET_TABS=[['pass','📘 護照'],['card','🪪 名片'],['rule','📜 規則'],['set','⚙️ 設定']];
function openPocket(tab){
 S.pt=tab||S.pt;var h='<div class="mh"><span class="ic">📱</span><div><h3>口袋手機</h3><small>巷仔口護照與小工具</small></div></div><div class="tabs">';
 POCKET_TABS.forEach(function(t){h+='<button type="button" class="'+(t[0]===S.pt?'on':'')+'" onclick="openPocket(\''+t[0]+'\')">'+t[1]+'</button>'});
 h+='</div>';
 if(S.pt==='pass'){var L=levelInfo();h+='<div class="mf" style="margin:0 0 8px"><button type="button" class="btn pk" onclick="closeModal();openMyHouse()">🏠 '+(S.reg?'我的家':'蓋我的家')+'</button></div><div class="pav"><img src="'+avUrl(S.av.id,S.av)+'" alt=""></div><div class="kpi"><div><b>'+S.xp+'</b>經驗值</div><div><b>'+S.stamps+'</b>印章</div></div><div><b>'+L.name+'</b>　<small>'+(L.next?'再 '+(L.next-S.xp)+' 到下一級':'已達最高級')+'</small></div><div class="prog"><i style="width:'+L.pct+'%"></i></div><p class="mp">經驗值只是讓彼此的付出被看見（示範數據）。</p>'+stampHTML()+'<h4 style="margin:14px 0 6px">📖 我學到的撇步</h4>'+(S.tips.length?S.tips.map(function(t){return'<div class="card"><h4>'+t[2]+' '+esc(t[0])+'</h4><p>'+esc(t[1])+'</p></div>'}).join(''):'<p class="mp">還沒有撇步。幫居民的忙，或到榕樹下的長椅看看，就會學到。</p>')}
 if(S.pt==='card'){h+=S.meCard?'<div class="ncard"><div style="font-size:13px">巷仔口・能力名片</div><div class="jb">'+esc(S.me.job)+'</div>'+S.me.skills.map(function(s){return'<span class="t">'+esc(s)+'</span>'}).join('')+'<div style="font-size:13px;margin-top:6px">'+avThumb(24)+' '+esc(S.me.name||'你')+(S.me.time?'　🕒 '+esc(S.me.time):'')+'</div></div><p class="mp">名片已掛在涼亭。想修改，到涼亭再做一張。</p>':'<p class="mp">你還沒有名片。到右上方的涼亭，做一張「我可以給什麼」的名片，居民就會來請教你。</p>'}
 if(S.pt==='rule'){h+=RULES.map(function(r){return'<div class="rule"><span class="ic">'+r[0]+'</span><div><b>'+r[1]+'</b><span>'+r[2]+'</span></div></div>'}).join('');var ST=['發現','建檔','發布或挑選','約定','執行','完成回饋','持續'],TX=['在據點、里幹事或家人口中聽到','建立能力名片，不方便打字的人可口述、請人代填','發布「我需要幫助」，或挑一件小事','選時間，在公共場所或線上見面','現場完成十五到三十分鐘的小事','雙方確認完成，互寫感謝卡，蓋印章','約下一次，輪到自己時也開口求助'];h+='<h4 style="margin:14px 0 6px">🧭 一次互助怎麼進行</h4><p class="mp">一次互助，從聽到到持續，七個階段：</p>'+ST.map(function(s,i){return'<div class="rule"><span class="ic">'+(i+1)+'</span><div><b>'+s+'</b><span>'+TX[i]+'</span></div></div>'}).join('')}
 if(S.pt==='set'){h+='<label>字的大小</label><div class="chips">'+FS_NAME.map(function(n,i){return'<button type="button" class="'+(S.fs===i?'on':'')+'" onclick="setFS('+i+');openPocket(\'set\')">'+n+'</button>'}).join('')+'</div><div class="mf" style="justify-content:flex-start"><button type="button" class="btn ol" onclick="openLook()">🪞 換造型</button><button type="button" class="btn ol" onclick="closeModal();openMgrLogin(false)">🔐 管理者入口</button>'+(WEB?(dbOn()?'<button type="button" class="btn ol" onclick="closeModal();webLogout()">🚪 登出（換人用）</button><button type="button" class="btn ol" onclick="delAsk()">🗑 刪除我的帳號</button>':''):'<button type="button" class="btn ol" onclick="closeModal();resetAsk()">🔄 重新開始</button>')+'</div><label class="sw"><input type="checkbox" '+(S.sound?'checked':'')+' onchange="S.sound=this.checked"> 說話的聲音</label>'+(WEB&&dbOn()&&keyGet()?'<div class="say">🔑 我的家門鑰匙：<b>'+esc(keyGet())+'</b><br><small>平常不用輸入，這部手機會記住你。換新手機時才需要，請抄在紙上。</small></div>':'')+'<div class="mf" style="justify-content:flex-start"><button type="button" class="btn ol" onclick="closeModal();if(window.xbIntro)window.xbIntro.open()">▶ 重看開場動畫</button><button type="button" class="btn ol" onclick="closeModal();S.introSeen=false;talk(\'mayor\')">重聽里長伯說明</button></div>'}
 modal(h);
}

/* ---------- 公佈欄 ---------- */
var TPL=[['📱 手機／電腦問題','想請人教我手機上的一個小問題'],['🧾 看懂文件','想請人陪我看懂一份通知或帳單'],['🌳 陪伴一小段','想找人陪我走一段路、聊一聊'],['🍜 學一件事','想學一件事：'],['💡 簡單換裝','想請人幫忙換一個簡單的小物件（兩人同行）']];
var SCOPE=[{k:/藥|診|醫|針|病|痛|復健|開刀/,t:'醫療類',w:'診所、藥師或社工'},{k:/錢|借|轉帳|代購|貸款|保險|投資|匯款/,t:'金錢類',w:'銀行、家人或社工'},{k:/合約|訴訟|法律|律師|租約|遺產/,t:'法律類',w:'法律扶助或社工'}];
function scopeCheck(v){for(var i=0;i<SCOPE.length;i++)if(SCOPE[i].k.test(v))return SCOPE[i];return null}
var BQ=[['aunt','📱','陳阿姨','教視訊','15 分鐘','輕度'],['uncle','🧾','陳伯伯','一起看懂電費單','30 分鐘','輕度'],['grandma','🖼️','林阿嬤','整理老照片（雙向交換）','1 小時','中度'],['grandpa','🌳','王阿公','陪走一圈','30 分鐘','輕度']];
function openBoard(){
 var h='<div class="mh"><span class="ic">📌</span><div><h3>公佈欄</h3><small>大家的請託都貼在這裡，你自己選</small></div></div><div class="tabs"><button type="button" class="'+(S.bt==='list'?'on':'')+'" onclick="S.bt=\'list\';openBoard()">請託</button><button type="button" class="'+(S.bt==='post'?'on':'')+'" onclick="S.bt=\'post\';PS.step=0;openBoard()">發布我需要幫助</button><button type="button" class="'+(S.bt==='mine'?'on':'')+'" onclick="S.bt=\'mine\';openBoard()">我的發布</button></div>';
 if(S.bt==='list'){
  BQ.forEach(function(b){var d=S.done[b[0]];h+='<div class="card" style="display:flex;gap:10px;align-items:center"><span class="ic">'+b[1]+'</span><div style="flex:1"><h4>'+b[2]+'：'+b[3]+'</h4><p><span class="lv lv'+(b[5]==='輕度'?1:2)+'">'+b[5]+'</span>⏱ '+b[4]+(d?'　✅ 已完成':'')+'</p></div>'+(d?'':'<button type="button" class="btn" onclick="goNpc(\''+b[0]+'\')">帶我去</button>')+'</div>'});
  h+='<p class="mp">想幫哪一位，由你決定；不想去也沒關係。</p>';
 }
 if(S.bt==='post')h+=postHTML();
 if(S.bt==='mine'){h+=S.posts.length?S.posts.map(function(p){return'<div class="card"><h4>'+(p.fam?'👨‍👩‍👧 替'+esc(p.who)+'發布':'🙋 我發布')+'</h4><p>'+esc(p.text)+'</p><p>⏱ '+p.dur+'　📍 '+esc(p.place)+(p.by?'　✅ '+p.by+' 已認領':'　⏳ 等待認領')+'</p></div>'}).join(''):'<p class="mp">你還沒有發布。有需要的時候，開口求助也是在互助。</p>'}
 modal(h);if(S.bt==='post')postInit();
}
function goNpc(k){closeModal();var n=NPCS[k];toast('往 '+n.name+' 走過去');walkTo(n.stand[0],n.stand[1],function(){talk(k)})}
var TPLO=[['📱 教手機／電腦','我可以教人用手機、LINE 或電腦'],['🧵 縫補小物','我可以幫忙縫補衣服、釦子'],['🌳 陪伴一小段','我可以陪人走一段路、聊一聊'],['🍳 教一件事','我可以教一件事：'],['🔧 簡單修理','我可以幫忙簡單修理小東西']];
/* 發布表單的選項 */
var PDAYS=['今天','明天','這週內','週末','日期不限'],PPERIODS=['上午','下午','晚上','都可以'],PDURS=['15 分鐘','30 分鐘','1 小時','2 小時','半天'],PPLACES=['社區據點','社區公園','里辦公處／活動中心','圖書館','市場附近','線上（視訊或電話）','住家附近（兩人同行）','其他'];
function curPlace(){return PS.place==='其他'?((PS.placeOther||'').trim()||'其他'):PS.place}
function curWhen(){return (PS.day||'日期不限')+'・'+(PS.period||'都可以')}
function chipRow(label,key,list){return'<b>'+label+'</b><div class="chips">'+list.map(function(t){return'<button type="button" class="'+(PS[key]===t?'on':'')+'" onclick="PS.'+key+'=\''+t+'\';openBoard()">'+t+'</button>'}).join('')+'</div>'}
var PS={kind:'need',step:0,fam:false,who:'',agree:false,text:'',dur:'30 分鐘',place:'社區據點',placeOther:'',day:'日期不限',period:'都可以',note:'',lv:1};
function postHTML(){
 var dots='<div class="dots">'+[0,1,2,3].map(function(i){return'<i class="'+(PS.step>=i?'on':'')+'"></i>'}).join('')+'</div>',b='';
 if(PS.step===0)b=(WEB?'<p class="mp">你想貼哪一種紙條？</p><div class="opt2"><button type="button" class="opt '+(PS.kind!=='offer'?'on':'')+'" onclick="PS.kind=\'need\';PS.fam=PS.fam;openBoard()"><b>🙋 我需要幫忙</b><small>請鄰居來幫我</small></button><button type="button" class="opt '+(PS.kind==='offer'?'on':'')+'" onclick="PS.kind=\'offer\';PS.fam=false;openBoard()"><b>🤝 我可以幫忙</b><small>告訴大家我能做什麼</small></button></div>':'')+'<p class="mp">'+(PS.kind==='offer'?'這是你自己的紙條':'這次是為誰發布？')+'</p>'+(PS.kind==='offer'?'':'<div class="opt2"><button type="button" class="opt '+(!PS.fam?'on':'')+'" onclick="PS.fam=false;openBoard()"><b>🙋 為自己</b><small>你自己需要的幫忙</small></button><button type="button" class="opt '+(PS.fam?'on':'')+'" onclick="PS.fam=true;if(S.famName){PS.who=S.famName;PS.agree=true}openBoard()"><b>👨‍👩‍👧 替一位家人</b><small>家人不用來、不用當志工</small></button></div>')+(PS.fam&&PS.kind!=='offer'?'<div class="fam"><label for="pWho">家人的稱呼</label><input id="pWho" '+(S.famName?'readonly':'')+' value="'+esc(PS.who)+'" placeholder="例如：媽媽" oninput="PS.who=this.value;pOk()"><label class="ck2" style="margin-top:10px"><input type="checkbox" id="pAg" '+(PS.agree?'checked':'')+' onchange="PS.agree=this.checked;pOk()"> 我已告知這位家人，並取得同意</label><small>每個人可替「一位」家人發布'+(S.famName?'（已綁定：'+esc(S.famName)+'）':'')+'。</small></div>':'')+'<div class="mf"><button type="button" class="btn" id="pN0" onclick="PS.step=1;openBoard()">下一步</button></div>';
 if(PS.step===1)b='<p class="mp">'+(PS.kind==='offer'?'你可以幫什麼忙？選個範本，或自己寫。':'需要什麼幫忙？選個範本，或自己寫。')+'</p><div class="chips">'+(PS.kind==='offer'?TPLO:TPL).map(function(t,i){return'<button type="button" onclick="pTpl('+i+')">'+t[0]+'</button>'}).join('')+'</div><textarea id="pTx" rows="3" placeholder="'+(PS.kind==='offer'?'例如：我可以教人用 LINE 視訊':'例如：想請人教我設定手機視訊')+'" oninput="pIn(this.value)">'+esc(PS.text)+'</textarea><div id="pSc"></div><div class="mf"><button type="button" class="btn ol" onclick="PS.step=0;openBoard()">上一步</button><button type="button" class="btn" id="pN1" disabled onclick="PS.step=2;openBoard()">下一步</button></div>';
 if(PS.step===2)b='<p class="mp">什麼時候、需要多久、在哪裡？</p>'+chipRow('哪一天','day',PDAYS)+chipRow('時段','period',PPERIODS)+chipRow('需要多久','dur',PDURS)+chipRow('地點','place',PPLACES)+(PS.place==='其他'?'<input id="pPl" maxlength="14" placeholder="例如：公車站、學校門口" value="'+esc(PS.placeOther||'')+'" oninput="PS.placeOther=this.value">':'')+'<label for="pNote">補充說明（選填）</label><input id="pNote" maxlength="40" value="'+esc(PS.note||'')+'" placeholder="例如：我腿比較不方便，請慢慢走" oninput="PS.note=this.value"><small class="mp">首次見面，都會提醒雙方選擇公共場所或兩人同行。</small><div class="mf"><button type="button" class="btn ol" onclick="PS.step=1;openBoard()">上一步</button><button type="button" class="btn" onclick="PS.step=3;openBoard()">下一步</button></div>';
 if(PS.step===3)b='<p class="mp">確認一下，這張紙條會釘上公佈欄：</p><div class="card"><h4>'+(PS.kind==='offer'?'🤝 我可以幫忙':PS.fam?'👨‍👩‍👧 替'+esc(PS.who)+'發布':'🙋 我發布')+'</h4><p>'+esc(PS.text)+'</p><p>📅 '+esc(curWhen())+'　⏱ '+PS.dur+'　📍 '+esc(curPlace())+'</p>'+(PS.note?'<p>📝 '+esc(PS.note)+'</p>':'')+'</div><div class="mf"><button type="button" class="btn ol" onclick="PS.step=2;openBoard()">上一步</button><button type="button" class="btn pk" onclick="pPublish()">釘上去</button></div>';
 return dots+b;
}
function postInit(){if(PS.step===0)pOk();if(PS.step===1)pIn(PS.text)}
function pOk(){var b=$('#pN0');if(b)b.disabled=!(!PS.fam||(PS.who.trim()&&PS.agree))}
function pTpl(i){PS.text=(PS.kind==='offer'?TPLO:TPL)[i][1];$('#pTx').value=PS.text;pIn(PS.text)}
function pIn(v){PS.text=v;var r=scopeCheck(v),box=$('#pSc'),nb=$('#pN1');if(!box)return;box.innerHTML=r?'<div class="warn">⚠️ 這看起來是「'+r.t+'」的事，不在這裡處理。建議問'+r.w+'。你可以改成「陪我去」這類陪伴需求。</div>':(v.trim().length>=4?'<div class="okmsg">✓ 範圍沒問題</div>':'');if(nb)nb.disabled=!(v.trim().length>=4&&!r)}
function pPublish(){
 if(WEB&&wbOn()){wbPublish();return}
 if(PS.fam&&!S.famName)S.famName=PS.who.trim();
 var post={text:PS.text,dur:PS.dur,place:curPlace(),fam:PS.fam,who:PS.who};S.posts.push(post);refreshBoard();closeModal();
 gain(10,{});toast('📌 已釘上公佈欄：勇敢開口，也是在互助');PS.text='';PS.note='';PS.step=0;
 setTimeout(function(){helperVisit(post)},3200);
}
/* 小琪看到紙條，走過來幫忙 */
function helperVisit(post){
 var xq=mkChar('xq',900,1050,LOOK.xiaoqi,'小琪',{speed:210}),P=G.player;
 toast('👀 有人看到你的紙條了');
 function bye(){walkChar(xq,900,1050,function(){xq.el.remove();G.chars.splice(G.chars.indexOf(xq),1)})}
 function go(){
  walkChar(xq,P.x+60,P.y+10,function(){
   function ask(){say([{n:'小琪',t:'我在公佈欄看到'+(post.fam?'你替'+post.who+'發布的':'你發布的')+'紙條了！「'+post.text.slice(0,18)+'」，我來幫忙。'},
    {n:'小琪',t:'你看哪個時間方便？見面我們選'+post.place+'。',c:['今天下午','週三晚上','週末上午'].map(function(t){return{t:t,f:function(){
      post.by='小琪';post.when=t;
      say([{n:'小琪',t:'好，'+t+'見！'},{n:'小琪',t:'（時間到了，事情做完了）我們互相按一下「完成」，這樣兩邊都有紀錄。',c:[{t:'✅ 我完成了',f:function(){
        chime('win');confetti();say([{n:'小琪',t:'我也按好了！謝謝你願意開口，有需要再貼紙條。'}],bye)}}]}],null)}}})}],null)}
   if(G.busy){var iv=setInterval(function(){if(!G.busy){clearInterval(iv);ask()}},500)}else ask();
  })}
 go();
}

/* ---------- 郵筒（解憂明信片） ---------- */
var MAIL0=[{q:'剛出社會，覺得自己什麼都不會，怎麼辦？',a:'我年輕時也一樣。先把一件小事做好，慢慢就有底氣了。',r:'一位阿嬤'},{q:'換工作，還是留下來？',a:'先問自己：三年後，想成為什麼樣的人？',r:'一位阿公'},{q:'跟朋友漸漸疏遠，要不要主動聯絡？',a:'主動聯絡一次，沒有想像中尷尬。',r:'一位鄰居',late:true}];
var MT='read';
function openMail(){
 if(!S.mails.length)S.mails=MAIL0.filter(function(m){return !m.late}).map(function(m){return Object.assign({},m)});
 var h='<div class="mh"><span class="ic">✉️</span><div><h3>郵筒：解憂明信片</h3><small>寫下一個小困擾，等鄰居回信</small></div></div><div class="tabs"><button type="button" class="'+(MT==='read'?'on':'')+'" onclick="MT=\'read\';openMail()">收到的信</button><button type="button" class="'+(MT==='write'?'on':'')+'" onclick="MT=\'write\';openMail()">寫一張明信片</button></div>';
 if(MT==='read'){
  h+='<p class="mp">點一下明信片翻面，看回信。</p>';
  S.mails.forEach(function(m,i){h+='<div class="pf" onclick="this.classList.toggle(\'flip\')"><div class="pfi"><div class="pface"><span class="tag">'+(m.mine?'我寫的':'大家的')+'</span><div style="font-weight:700;margin-top:6px">'+esc(m.q)+'</div><small>點一下翻面 ↻</small></div><div class="pface back">'+(m.a?'<div>'+esc(m.a)+'</div><small>— '+esc(m.r)+' 回信</small>':'<div>還沒有回信，再等等。</div>')+'</div></div></div>'});
 }else{
  h+='<p class="mp">匿名也可以。公開前會先去識別化，並取得你的同意。</p><textarea id="mTx" rows="3" placeholder="寫下你的小困擾，例如：最近常覺得跟不上別人……"></textarea><div class="mf"><button type="button" class="btn pk" onclick="sendMail()">投進郵筒</button></div>';
 }
 S.mailNew=false;refreshMailbox();modal(h);
}
function sendMail(){
 var v=$('#mTx').value.trim();if(!v){toast('先寫下一句話吧');return}
 var r=scopeCheck(v);if(r){toast('「'+r.t+'」的事，請問'+r.w);return}
 var m={q:v,a:'',r:'',mine:true};S.mails.unshift(m);MT='read';closeModal();gain(10,{});chime('stamp');toast('✉️ 投進郵筒了，等鄰居回信');
 setTimeout(function(){m.a=pick(['謝謝你願意說出來。慢慢來，我們都是這樣過來的。','這個我也遇過。先睡一覺，明天再想。','你不是一個人，下次來巷仔口，我請你喝茶。']);m.r=pick(['林阿嬤','王阿公','小琪','一位鄰居']);S.mailNew=true;refreshMailbox();toast('📬 郵筒有一封新的回信')},7000);
}

/* ---------- 涼亭（能力名片） ---------- */
var SKILLS=['醃漬','縫補','台語','種菜','修紗窗','手機設定','拍照','搬重物','電腦文書','煮年菜','老故事','陪聊天'];
function meHTML(){var m=S.me;return'<div style="font-size:13px">巷仔口・能力名片</div><div class="jb">'+(m.job?esc(m.job):'你想被叫做什麼？')+'</div><div>'+(m.skills.length?m.skills.map(function(s){return'<span class="t">'+esc(s)+'</span>'}).join(''):'<span style="opacity:.6;font-size:13px">選幾個你會的事…</span>')+'</div><div style="font-size:13px;margin-top:6px">👤 '+(m.name?esc(m.name):'你的稱呼')+(m.time?'　🕒 '+esc(m.time):'')+'</div>'}
function openPavilion(){
 var m=S.me;
 var h='<div class="mh"><span class="ic">🪪</span><div><h3>涼亭：能力名片</h3><small>每個人都有可以給的事</small></div></div>'+
 '<label for="meName">你的稱呼</label><input id="meName" value="'+esc(m.name)+'" placeholder="例如：王阿嬤" oninput="S.me.name=this.value;mePv()">'+
 '<label for="meJob">你想被叫做什麼顧問？（自己取名）</label><input id="meJob" value="'+esc(m.job)+'" placeholder="例如：縫補顧問、醃漬顧問" oninput="S.me.job=this.value;mePv()">'+
 '<label>我可以給的事・自己寫</label>'+tagField('me','skills','例如：縫補衣服')+
 '<div class="say">💭 想不到自己會什麼？① 家人最常問你什麼？② 有什麼小撇步是你自己發明的？③ 別人最常請你幫什麼忙？</div>'+
 '<label>方便的時段</label><div class="chips" id="meT">'+['平日上午','平日下午','週末'].map(function(t){return'<button type="button" class="'+(m.time===t?'on':'')+'" onclick="meTime(this,\''+t+'\')">'+t+'</button>'}).join('')+'</div>'+
 '<div class="ncard" id="mePv">'+meHTML()+'</div><div class="mf"><button type="button" class="btn pk" onclick="mePublish()">掛上涼亭</button></div>';
 modal(h);
}
function mePv(){var e=$('#mePv');if(e)e.innerHTML=meHTML()}
function meSkill(b,s){var a=S.me.skills,i=a.indexOf(s);if(i>=0){a.splice(i,1);b.classList.remove('on')}else{a.push(s);b.classList.add('on')}mePv()}
function meTime(b,t){S.me.time=t;[].forEach.call(document.querySelectorAll('#meT button'),function(x){x.classList.toggle('on',x===b)});mePv()}
function meIdeas(){var p=shuffle(SKILLS).slice(0,3);S.me.skills=S.me.skills.concat(p.filter(function(x){return S.me.skills.indexOf(x)<0}));openPavilion();toast('先幫你勾了三個，可以再改：'+p.join('、'))}
function mePublish(){
 var m=S.me;if(!m.job.trim()||!m.skills.length){toast('先寫下想被叫做什麼，並選至少一項能力');return}
 var first=!S.meCard;S.meCard=true;refreshPavilion();closeModal();confetti();chime('stamp');toast('🪪 名片掛上涼亭了');
 if(first)setTimeout(function(){visitorAsk()},3000);
}
function visitorAsk(){
 var xq=mkChar('xq2',1440,1050,LOOK.xiaoqi,'小琪',{speed:210}),P=G.player,m=S.me,sk=m.skills[0]||'生活';
 function bye(){walkChar(xq,900,1050,function(){xq.el.remove();G.chars.splice(G.chars.indexOf(xq),1)})}
 toast('👀 有人在看你的名片');
 walkChar(xq,P.x+60,P.y+10,function(){
  function ask(){say([{n:'小琪',t:'我在涼亭看到你的名片了！「'+m.job+'」，好厲害。'},{n:'小琪',t:'我想請教你一件'+sk+'的事，可以嗎？',c:[
   {t:'好啊，我教你',f:function(){say([{n:'小琪',t:'太好了！原來'+sk+'有這麼多學問。'}],function(){gain(25,{stamp:true,icon:'🪪'});chime('win');confetti();say([{n:'小琪',t:'被人請教的感覺怎麼樣？你也是別人需要的人喔。'}],bye)})}},
   {t:'今天先不要，下次吧',f:function(){say([{n:'小琪',t:'沒問題！名片我先記著，你想教的時候再說。'}],bye)}}]}])}
  if(G.busy){var iv=setInterval(function(){if(!G.busy){clearInterval(iv);ask()}},500)}else ask();
 });
}

/* ---------- 榕樹下的長椅（巷仔口撇步） ---------- */
var TIPS=[['🍳','阿嬤的省錢料理術','用當季食材做出簡單又營養的一餐。'],['🪴','家裡植物這樣照顧','不用花大錢，也能讓家裡綠意盎然。'],['🔧','簡易修繕小技巧','門把鬆了？水龍頭漏水？自己動手試試看。'],['🧾','看懂電費單三步驟','三個欄位看懂就好，不用不好意思問。'],['🍵','換季不咳嗽的老方法','長輩流傳的小撇步，記得先確認適不適合你。'],['📲','年輕人教你：群組怎麼回','換你教長輩，也換長輩教你人情世故。']];
function openBench(){
 var h='<div class="mh"><span class="ic">🌳</span><div><h3>榕樹下：巷仔口撇步</h3><small>生活裡的真經驗，學起來就收進口袋</small></div></div>';
 TIPS.forEach(function(t,i){var got=S.tips.some(function(x){return x[0]===t[1]});h+='<div class="card" style="display:flex;gap:10px;align-items:center"><span class="ic">'+t[0]+'</span><div style="flex:1"><h4>'+t[1]+'</h4><p>'+t[2]+'</p></div><button type="button" class="btn '+(got?'ol':'')+'" '+(got?'disabled':'')+' onclick="learnFromBench('+i+')">'+(got?'已學會':'學起來')+'</button></div>'});
 modal(h);
}
function learnFromBench(i){var t=TIPS[i];learnTip([t[1],t[2],t[0]]);gain(5,{});openBench()}

/* ---------- 啟動 ---------- */
function init(){
 buildWorld();updateHUD();
 requestAnimationFrame(function(t){last=t;tick(t)});
 vpEl.addEventListener('click',onTap);
 /* 快速前往列：長輩不用自己找路 */
 [].forEach.call(document.querySelectorAll('#quick button'),function(b){b.addEventListener('click',function(){goTo(b.getAttribute('data-go'))})});
 var qk=$('#quick');setInterval(function(){qk.hidden=!!(G.busy||modalOpen||NOCLOSE)},150);
 $('#pbtn').addEventListener('click',function(){if(G.busy&&!modalOpen)return;ac();openPocket()});
 window.addEventListener('resize',function(){fitCam();applyCam(true)});
 document.addEventListener('pointerdown',function(){ac()});
 /* 開場結束後，里長伯出來說明 */
 window.xbOnIntro=function(){startOnboarding()};
 $('#hint').classList.add('off');
}
init();

