/* ============ 天色與天氣：依台灣（台中）現在的時間與天氣變化 ============ */
var SKY={h:null,wx:'clear',wxName:'',temp:null,q:new URLSearchParams(location.search)};
function twHour(){
 var o=SKY.q.get('hour');if(o!=null&&o!=='')return parseFloat(o);
 try{var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Taipei',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()),H=0,M=0;
  p.forEach(function(x){if(x.type==='hour')H=parseInt(x.value,10)%24;if(x.type==='minute')M=parseInt(x.value,10)});return H+M/60}
 catch(e){var d=new Date();return (d.getUTCHours()+8)%24+d.getUTCMinutes()/60}
}
/* 0=白天全亮, 1=深夜 */
function darkness(h){
 if(h<5)return 1;if(h<6.5)return 1-(h-5)/1.5;if(h<16.5)return 0;if(h<18.7)return (h-16.5)/2.2;return 1;
}
function skyName(h){return h<5?'深夜':h<6.5?'清晨':h<11?'早上':h<13.5?'中午':h<16.5?'下午':h<18.7?'傍晚':'晚上'}
function skyIcon(h){return h<5||h>=18.7?'🌙':h<6.5||h>=16.5?'🌇':'☀️'}
var _na=nightAlpha;
nightAlpha=function(){return _na()*darkness(SKY.h==null?twHour():SKY.h)};
function skyApply(){
 SKY.h=twHour();var k=darkness(SKY.h),d=document.getElementById('dark');
 if(d)d.style.opacity=nightAlpha();
 var w=document.getElementById('warmg');if(w)w.style.opacity=Math.min(1,k*1.4);
 var t=document.getElementById('skyTint');
 if(!t){t=document.createElement('div');t.id='skyTint';document.getElementById('vp').appendChild(t)}
 /* 清晨、傍晚染一層暖橘色；陰雨天再壓一層灰 */
 var warm=(SKY.h>=5.5&&SKY.h<7.5)?1-Math.abs(SKY.h-6.5):(SKY.h>=16&&SKY.h<19)?1-Math.abs(SKY.h-17.5)/1.5:0;warm=Math.max(0,Math.min(1,warm));
 var gray=SKY.wx==='rain'||SKY.wx==='storm'?.22:SKY.wx==='cloud'?.1:SKY.wx==='fog'?.18:0;
 t.style.background='linear-gradient(rgba(255,150,70,'+(warm*.22).toFixed(3)+'),rgba(255,190,110,'+(warm*.14).toFixed(3)+')),rgba(90,105,120,'+(gray*(1-k*.6)).toFixed(3)+')';
 if(SKY.wx==='fog')t.style.backdropFilter='blur(1.2px)';else t.style.backdropFilter='';
 if(typeof updateHUD==='function')updateHUD();
 rainOn(SKY.wx==='rain'||SKY.wx==='storm');
}
/* 下雨 */
var RAIN={cv:null,on:false,drops:[],raf:0};
function rainOn(on){
 if(on===RAIN.on)return;RAIN.on=on;
 if(!on){cancelAnimationFrame(RAIN.raf);if(RAIN.cv)RAIN.cv.style.display='none';return}
 if(!RAIN.cv){var c=document.createElement('canvas');c.id='rainCv';document.getElementById('vp').appendChild(c);RAIN.cv=c}
 RAIN.cv.style.display='block';
 function fit(){RAIN.cv.width=RAIN.cv.clientWidth;RAIN.cv.height=RAIN.cv.clientHeight}fit();window.addEventListener('resize',fit);
 var n=SKY.wx==='storm'?170:110;RAIN.drops=[];for(var i=0;i<n;i++)RAIN.drops.push({x:Math.random()*RAIN.cv.width,y:Math.random()*RAIN.cv.height,l:10+Math.random()*12,v:9+Math.random()*7});
 (function loop(){
  if(!RAIN.on)return;var cv=RAIN.cv,x=cv.getContext('2d');x.clearRect(0,0,cv.width,cv.height);
  x.strokeStyle='rgba(200,225,245,.55)';x.lineWidth=1.3;x.beginPath();
  RAIN.drops.forEach(function(d){x.moveTo(d.x,d.y);x.lineTo(d.x-d.l*.18,d.y+d.l);d.y+=d.v;d.x-=d.v*.18;if(d.y>cv.height){d.y=-20;d.x=Math.random()*(cv.width+40)}});
  x.stroke();RAIN.raf=requestAnimationFrame(loop);
 })();
}
/* 台中現在的天氣（Open-Meteo 免費公開資料，只送城市座標，不含任何個人資料） */
function wxMap(code){
 if(code===0||code===1)return['clear','晴'];if(code===2)return['cloud','多雲'];if(code===3)return['cloud','陰'];
 if(code===45||code===48)return['fog','有霧'];
 if((code>=51&&code<=67)||(code>=80&&code<=82))return['rain','下雨'];
 if(code>=95)return['storm','雷雨'];if(code>=71&&code<=77)return['cloud','冷'];return['cloud','多雲'];
}
function wxPull(){
 var o=SKY.q.get('wx');if(o){var m={clear:'晴',cloud:'多雲',fog:'有霧',rain:'下雨',storm:'雷雨'};SKY.wx=o;SKY.wxName=m[o]||'';skyApply();return}
 try{var c=JSON.parse(localStorage.getItem('xb_wx')||'null');if(c&&Date.now()-c.t<1500000){SKY.wx=c.wx;SKY.wxName=c.n;SKY.temp=c.temp;skyApply()}}catch(e){}
 fetch('https://api.open-meteo.com/v1/forecast?latitude=24.14&longitude=120.68&current=temperature_2m,weather_code&timezone=Asia%2FTaipei')
 .then(function(r){return r.json()}).then(function(j){
  var cu=j.current||{},m=wxMap(cu.weather_code|0);SKY.wx=m[0];SKY.wxName=m[1];SKY.temp=Math.round(cu.temperature_2m);
  try{localStorage.setItem('xb_wx',JSON.stringify({t:Date.now(),wx:SKY.wx,n:SKY.wxName,temp:SKY.temp}))}catch(e){}
  skyApply();
 }).catch(function(){});
}
(function(){
 var t=setInterval(function(){if(document.getElementById('dark')){clearInterval(t);skyApply();wxPull()}},500);
 setInterval(skyApply,60000);setInterval(wxPull,900000);
 document.addEventListener('visibilitychange',function(){if(!document.hidden){skyApply();wxPull()}});
})();

/* 左上角只留一塊：燈數＋天氣；點一下打開地圖 */
function hudWx(){
 var h=SKY.h==null?twHour():SKY.h,night=h<6||h>=18.7,I={clear:night?'🌙':'☀️',cloud:night?'☁️':'⛅',fog:'🌫️',rain:'🌧️',storm:'⛈️'};
 return (I[SKY.wx]||'☀️')+(SKY.temp!=null?' '+SKY.temp+'°':'');
}
updateHUD=function(){
 var n=typeof litCount==='function'?litCount():0,el=document.getElementById('hudStat');
 if(el)el.innerHTML='💡 <b>'+n+'</b> 盞燈<span class="hsep"></span><span class="hw">'+hudWx()+'</span><i class="hgo">›</i>';
 if(typeof scheduleSave==='function')scheduleSave();
};
(function(){
 var t=setInterval(function(){var el=document.getElementById('hudStat');if(!el)return;clearInterval(t);
  el.addEventListener('click',function(){if(typeof G!=='undefined'&&G.busy)return;if(typeof menuMap==='function')menuMap()});
  updateHUD()},400);
})();
