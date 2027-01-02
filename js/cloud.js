/* ============ 雲端後端：Firebase（Firestore + 匿名登入） ============
   把遊戲原本呼叫的 apiCall(op, body)，改成直接讀寫 Firebase。
   沒載入 Firebase SDK 或連不上時，自動維持「示範模式」（資料只存在手機）。 */
var FBCFG={apiKey:"AIzaSyDLUUBUTzUX-Py7aB-F_QXwYqkzu5WNSNE",authDomain:"xiangban-7d3e6.firebaseapp.com",projectId:"xiangban-7d3e6"};
var ADMIN_EMAIL='admin@xiangban.app';
var FB={ok:false,db:null,auth:null,uid:null};
function fbErr(status,data){var e=new Error((data&&data.error)||('http'+status));e.status=status;e.data=data||{};return e}
function fbInit(){
 if(FB.init)return FB.init;
 return FB.init=new Promise(function(ok){
  try{
   if(!window.firebase||!firebase.firestore||!firebase.auth){ok(false);return}
   if(!firebase.apps.length)firebase.initializeApp(FBCFG);
   FB.db=firebase.firestore();FB.auth=firebase.auth();
   var done=false,fin=function(v){if(!done){done=true;ok(v)}};
   setTimeout(function(){fin(false)},12000);
   FB.auth.onAuthStateChanged(function(u){
    if(u){FB.uid=u.uid;FB.ok=true;fin(true)}
    else FB.auth.signInAnonymously().catch(function(){fin(false)});
   });
  }catch(e){ok(false)}
 });
}
function fbClean(o){return JSON.parse(JSON.stringify(o))}
function fbNow(){return Date.now()}
function fbId(p){return p+Math.random().toString(36).slice(2,10)+fbNow().toString(36).slice(-4)}
function fbHash(pin,rid){
 var s=String(pin)+':'+rid+':xb1';
 if(!window.crypto||!crypto.subtle)return Promise.resolve('p'+s.length+s);
 return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2)}).join('')});
}
function fbKey(n){return String(n||'').trim().toLowerCase()}
function fbMyRid(){
 if(FB.rid&&FB.ridUid===FB.uid)return Promise.resolve(FB.rid);
 return FB.db.collection('secrets').where('owners','array-contains',FB.uid).limit(1).get().then(function(q){
  if(q.empty)throw fbErr(401,{error:'noaccount'});
  FB.rid=q.docs[0].id;FB.ridUid=FB.uid;return FB.rid;
 });
}
function fbProfile(rid){
 return FB.db.collection('residents').doc(rid).get().then(function(d){if(!d.exists)throw fbErr(401,{error:'gone'});var p=d.data();p.id=rid;return p});
}
function fbProgress(rid){return FB.db.collection('progress').doc(rid).get().then(function(d){return d.exists?d.data().data||null:null})}
function fbAll(col,lim){return FB.db.collection(col).limit(lim||300).get().then(function(q){return q.docs.map(function(d){var o=d.data();o.id=d.id;return o})})}
function fbWrap(fn){return fn().catch(function(e){
 if(e&&e.status)throw e;
 var c=e&&e.code||'';
 if(c==='permission-denied')throw fbErr(403,{error:'denied'});
 throw fbErr(500,{error:String(c||e&&e.message||'error')});
})}
var FBOPS={
 ping:function(){return Promise.resolve({ok:true,store:true})},
 nick:function(b){return FB.db.collection('residents').where('nameKey','==',fbKey(b.name)).limit(1).get().then(function(q){return{free:q.empty}})},
 register:function(b){
  var rid=fbId('r'),p=b.profile||{};
  return FB.db.collection('residents').where('nameKey','==',fbKey(b.name)).limit(1).get().then(function(q){
   if(!q.empty)throw fbErr(409,{error:'nick'});
   return fbHash(b.pin,rid);
  }).then(function(h){
   return FB.db.collection('secrets').doc(rid).set({owners:[FB.uid],pinHash:h,ts:fbNow()});
  }).then(function(){
   var doc={};p=fbClean(p);for(var k in p)doc[k]=p[k];doc.name=String(b.name).slice(0,12);doc.nameKey=fbKey(b.name);doc.ts=p.ts||fbNow();doc.slot=b.slot|0;delete doc.id;
   return FB.db.collection('residents').doc(rid).set(doc).then(function(){FB.rid=rid;FB.ridUid=FB.uid;doc.id=rid;return{token:'fb:'+FB.uid,id:rid,profile:doc}});
  });
 },
 me:function(){return fbMyRid().then(function(rid){return Promise.all([fbProfile(rid),fbProgress(rid)]).then(function(r){return{id:rid,profile:r[0],progress:r[1]}})})},
 login:function(b){
  var nm=fbKey(b.name);
  return FB.db.collection('residents').where('nameKey','==',nm).limit(1).get().then(function(q){
   if(q.empty)throw fbErr(401,{error:'bad'});
   var rid=q.docs[0].id;
   return fbHash(b.pin,rid).then(function(h){
    return FB.db.collection('claims').doc(FB.uid).set({rid:rid,pinHash:h,ts:fbNow()}).then(function(){
     return FB.db.collection('secrets').doc(rid).update({owners:firebase.firestore.FieldValue.arrayUnion(FB.uid)});
    }).catch(function(e){throw fbErr(401,{error:'bad'})}).then(function(){
     FB.rid=rid;FB.ridUid=FB.uid;
     return Promise.all([fbProfile(rid),fbProgress(rid)]).then(function(r){return{token:'fb:'+FB.uid,id:rid,profile:r[0],progress:r[1]}});
    });
   });
  });
 },
 save:function(b){
  return fbMyRid().then(function(rid){
   if(b.progress)return FB.db.collection('progress').doc(rid).set({data:b.progress,ts:fbNow()}).then(function(){return{ok:true}});
   var p=fbClean(b.profile||{}),doc={};for(var k in p)doc[k]=p[k];delete doc.id;doc.nameKey=fbKey(doc.name);
   return FB.db.collection('residents').doc(rid).set(doc,{merge:true}).then(function(){return fbProfile(rid)}).then(function(pr){return{profile:pr}});
  });
 },
 checkin:function(b){return fbMyRid().then(function(rid){var d=Math.max(0,Math.min(99999,b.days|0));return FB.db.collection('residents').doc(rid).set({ciDays:d,ciLast:String(b.last||'').slice(0,10)},{merge:true})}).then(function(){return{ok:true}})},
 photo_list:function(){return fbMyRid().catch(function(){return null}).then(function(me){return FB.db.collection('photos').orderBy('ts','desc').limit(80).get().then(function(q){
  return{items:q.docs.map(function(d){var o=d.data();o.id=d.id;o.mine=!!me&&o.rid===me;if(!FB.isAdmin)delete o.rid;return o}).filter(function(o){return FB.isAdmin||(o.reports|0)<2})}})})},
 photo_img:function(b){return FB.db.collection('photoimg').doc(b.id).get().then(function(d){return{img:d.exists?d.data().img:''}})},
 photo_post:function(b){return fbMyRid().then(function(rid){
  var id=fbId('p'),t=fbNow();
  return FB.db.collection('photoimg').doc(id).set({img:String(b.img),rid:rid,ts:t}).then(function(){
   return FB.db.collection('photos').doc(id).set({th:String(b.th),cap:String(b.cap||'').slice(0,40),tag:String(b.tag||'').slice(0,8),place:String(b.place||'').slice(0,20),likes:0,rid:rid,ts:t})});
 }).then(function(){return{ok:true}})},
 photo_like:function(b){return FB.db.collection('photos').doc(b.id).update({likes:firebase.firestore.FieldValue.increment(1)}).then(function(){return{ok:true}})},
 photo_report:function(b){return FB.db.collection('photos').doc(b.id).update({reports:firebase.firestore.FieldValue.increment(1)}).then(function(){return{ok:true}})},
 photo_del:function(b){return Promise.all([FB.db.collection('photos').doc(b.id).delete(),FB.db.collection('photoimg').doc(b.id).delete()]).then(function(){return{ok:true}})},
 pc_send:function(b){return fbMyRid().then(function(rid){
  var tos=b.to;if(!tos||tos==='any'){return fbAll('residents',400).then(function(L){L=L.filter(function(x){return x.id!==rid});if(!L.length)throw fbErr(409,{error:'nobody'});return L[Math.floor(Math.random()*L.length)].id})}return tos})
  .then(function(to){return fbMyRid().then(function(rid){return FB.db.collection('postcards').add({to:to,from:rid,img:String(b.img),text:String(b.text||'').slice(0,40),place:String(b.place||'').slice(0,20),ts:fbNow()})})})
  .then(function(){return{ok:true}})},
 pc_list:function(){return fbMyRid().then(function(rid){return FB.db.collection('postcards').where('to','==',rid).limit(60).get().then(function(q){
  return{items:q.docs.map(function(d){var o=d.data();o.id=d.id;delete o.from;return o}).sort(function(a,c){return c.ts-a.ts})}})})},
 pc_reply:function(b){return fbMyRid().then(function(rid){var ref=FB.db.collection('postcards').doc(b.id);return ref.get().then(function(d){
  if(!d.exists)throw fbErr(409,{error:'gone'});var o=d.data();if(o.to!==rid)throw fbErr(403,{error:'no'});
  return FB.db.collection('postcards').add({to:o.from,from:rid,img:o.img,text:String(b.text||'').slice(0,40),place:o.place||'',re:true,ts:fbNow()});
 })}).then(function(){return{ok:true}})},
 pc_del:function(b){return FB.db.collection('postcards').doc(b.id).delete().then(function(){return{ok:true}})},
 residents:function(){return fbAll('residents',400).then(function(items){return{items:items}})},
 delme:function(){return fbMyRid().then(function(rid){
  return FB.db.collection('msgs').where('to','==',rid).get().then(function(q){return Promise.all(q.docs.map(function(d){return d.ref.delete()}))}).then(function(){
   return Promise.all([FB.db.collection('progress').doc(rid).delete(),FB.db.collection('residents').doc(rid).delete()]);
  }).then(function(){return FB.db.collection('secrets').doc(rid).delete()}).then(function(){FB.rid=null;return{ok:true}});
 })},
 msgs:function(b){return FB.db.collection('msgs').where('to','==',b.to).limit(60).get().then(function(q){
  var it=q.docs.map(function(d){var o=d.data();o.id=d.id;return o}).sort(function(a,c){return c.ts-a.ts}).slice(0,30);return{items:it}})},
 say:function(b){
  if(FB.lastSay&&fbNow()-FB.lastSay<4000)return Promise.reject(fbErr(429,{}));
  return fbMyRid().then(function(rid){FB.lastSay=fbNow();return FB.db.collection('msgs').add({to:b.to,from:rid,text:String(b.text).slice(0,60),ts:fbNow()})}).then(function(){return{ok:true}});
 },
 wish_post:function(b){return fbMyRid().then(function(rid){return FB.db.collection('wishes').add({rid:rid,text:String(b.text).slice(0,40),name:b.name||'',ts:fbNow()})}).then(function(){return{ok:true}})},
 board_list:function(){return Promise.all([fbMyRid().catch(function(){return null}),fbAll('posts',300)]).then(function(r){
  var me=r[0],items=r[1].filter(function(p){return p.rid===me||p.status!=='done'}).sort(function(a,c){return c.ts-a.ts});
  items=items.map(function(p){var resp=p.resp||[],mine=p.rid===me;p.mine=mine;p.n=resp.length;p.resp=mine?resp:resp.filter(function(x){return x.rid===me});return p});
  return{items:items};
 })},
 board_post:function(b){return fbMyRid().then(function(rid){
  return FB.db.collection('posts').where('rid','==',rid).get().then(function(q){
   var open=q.docs.filter(function(d){return d.data().status==='open'}).length;if(open>=5)throw fbErr(409,{error:'many'});
   return fbProfile(rid);
  }).then(function(pr){
   var doc={rid:rid,name:pr.name,kind:b.kind,text:String(b.text||'').slice(0,60),dur:b.dur||'',place:b.place||'',day:b.day||'',period:b.period||'',note:String(b.note||'').slice(0,60),fam:!!b.fam,who:b.fam?String(b.who||'').slice(0,12):'',status:'open',resp:[],ts:fbNow()};
   return FB.db.collection('posts').add(doc);
  });
 }).then(function(){return{ok:true}})},
 board_reply:function(b){return fbMyRid().then(function(rid){return fbProfile(rid).then(function(pr){
  var ref=FB.db.collection('posts').doc(b.id);
  return FB.db.runTransaction(function(t){return t.get(ref).then(function(d){
   if(!d.exists||d.data().status!=='open')throw fbErr(409,{error:'closed'});
   var resp=(d.data().resp||[]).filter(function(x){return x.rid!==rid});
   resp.push({id:fbId('p'),rid:rid,name:pr.name,text:String(b.text).slice(0,60),ts:fbNow()});
   t.update(ref,{resp:resp,n:resp.length});
  })});
 })}).then(function(){return{ok:true}})},
 board_close:function(b){return fbMyRid().then(function(rid){
  var ref=FB.db.collection('posts').doc(b.id);
  return ref.get().then(function(d){
   if(!d.exists||d.data().rid!==rid)throw fbErr(403,{});
   if(b.remove)return ref.delete();
   var was=d.data().status;
   var bt=FB.db.batch();bt.update(ref,{status:'done',doneTs:fbNow()});
   if(was==='open')bt.set(FB.db.collection('stats').doc('lamps'),{n:firebase.firestore.FieldValue.increment(1),last:b.id},{merge:true});
   return bt.commit();
  });
 }).then(function(){return{ok:true}})},
 card_list:function(){return Promise.all([fbMyRid().catch(function(){return null}),fbAll('cards',300)]).then(function(r){
  var me=r[0],isAdm=FB.isAdmin;
  var items=r[1].sort(function(a,c){return c.ts-a.ts}).map(function(c){var mine=c.rid===me;c.mine=mine;c.replies=(c.replies||[]).map(function(x){x.mine=x.rid===me;return x});
   if(!isAdm){if(c.anon&&!mine)c.name='';delete c.rid}return c});
  return{items:items};
 })},
 card_post:function(b){return fbMyRid().then(function(rid){return fbProfile(rid).then(function(pr){
  return FB.db.collection('cards').add({rid:rid,name:pr.name,anon:!!b.anon,text:String(b.text||'').slice(0,200),replies:[],ts:fbNow()});
 })}).then(function(){return{ok:true}})},
 card_reply:function(b){return fbMyRid().then(function(rid){return fbProfile(rid).then(function(pr){
  var ref=FB.db.collection('cards').doc(b.id);
  return FB.db.runTransaction(function(t){return t.get(ref).then(function(d){
   if(!d.exists)throw fbErr(409,{error:'closed'});
   var rp=(d.data().replies||[]).filter(function(x){return x.rid!==rid});
   rp.push({id:fbId('c'),rid:rid,name:pr.name,text:String(b.text).slice(0,80),ts:fbNow()});
   t.update(ref,{replies:rp});
  })});
 })}).then(function(){return{ok:true}})},
 card_del:function(b){return fbMyRid().then(function(rid){
  var ref=FB.db.collection('cards').doc(b.id);
  return ref.get().then(function(d){if(!d.exists||d.data().rid!==rid)throw fbErr(403,{});return ref.delete()});
 }).then(function(){return{ok:true}})},
 lamp_count:function(){return FB.db.collection('stats').doc('lamps').get().then(function(d){return{n:d.exists?(d.data().n|0):0}})},
 thanks_send:function(b){return fbMyRid().then(function(rid){return Promise.all([fbProfile(rid),fbProfile(b.to)]).then(function(pr){
  return FB.db.collection('thanks').add({from:rid,fromName:pr[0].name,to:b.to,toName:pr[1].name,post:b.post||'',text:String(b.text).slice(0,30),ts:fbNow()})})}).then(function(){return{ok:true}})},
 thanks_list:function(){return fbAll('thanks',500).then(function(items){return{items:items}})},
 tip_list:function(){return Promise.all([fbMyRid().catch(function(){return null}),fbAll('tips',300)]).then(function(r){
  var me=r[0];return{items:r[1].sort(function(a,c){return c.ts-a.ts}).map(function(t){var L=t.likes||[];t.mine=t.rid===me;t.liked=L.indexOf(me)>=0;t.nl=L.length;delete t.likes;t.cm=t.cm||[];return t})}})},
 tip_post:function(b){return fbMyRid().then(function(rid){return fbProfile(rid).then(function(pr){
  return FB.db.collection('tips').add({rid:rid,name:pr.name,cat:b.cat,title:String(b.title).slice(0,24),text:String(b.text).slice(0,300),likes:[],cm:[],ts:fbNow()})})}).then(function(){return{ok:true}})},
 tip_like:function(b){return fbMyRid().then(function(rid){var ref=FB.db.collection('tips').doc(b.id);
  return FB.db.runTransaction(function(t){return t.get(ref).then(function(d){var L=(d.data().likes||[]).slice(),i=L.indexOf(rid);if(i>=0)L.splice(i,1);else L.push(rid);t.update(ref,{likes:L})})})}).then(function(){return{ok:true}})},
 tip_comment:function(b){return fbMyRid().then(function(rid){return fbProfile(rid).then(function(pr){var ref=FB.db.collection('tips').doc(b.id);
  return FB.db.runTransaction(function(t){return t.get(ref).then(function(d){var cm=(d.data().cm||[]).slice();cm.push({id:fbId('m'),rid:rid,name:pr.name,text:String(b.text).slice(0,60),ts:fbNow()});t.update(ref,{cm:cm})})})})}).then(function(){return{ok:true}})},
 tip_del:function(b){return fbMyRid().then(function(rid){var ref=FB.db.collection('tips').doc(b.id);return ref.get().then(function(d){if(!d.exists||d.data().rid!==rid)throw fbErr(403,{});return ref.delete()})}).then(function(){return{ok:true}})},
 /* ---- 牽線人（管理者）：用 Firebase 的電子郵件登入 ---- */
 adm_login:function(b){
  return FB.auth.signInWithEmailAndPassword(ADMIN_EMAIL,String(b.password||'')).then(function(){FB.isAdmin=true;FB.rid=null;return{token:'adm:'+FB.uid,hours:8}})
  .catch(function(e){var c=e&&e.code||'';if(c==='auth/too-many-requests')throw fbErr(423,{mins:10});if(c==='auth/network-request-failed')throw fbErr(500,{});if(c==='auth/operation-not-allowed'||c==='auth/configuration-not-found')throw fbErr(503,{});throw fbErr(401,{})});
 },
 adm_list:function(){return Promise.all([fbAll('residents',500),fbAll('msgs',500),fbAll('wishes',300)]).then(function(r){return{items:r[0],msgs:r[1].sort(function(a,c){return c.ts-a.ts}),wishes:r[2].sort(function(a,c){return c.ts-a.ts})}})},
 adm_reset_pin:function(b){var pin=String(Math.floor(1000+Math.random()*9000));return fbHash(pin,b.id).then(function(h){return FB.db.collection('secrets').doc(b.id).update({pinHash:h,owners:[]})}).then(function(){return{pin:pin}})},
 adm_board_del:function(b){return FB.db.collection(b.what==='card'?'cards':'posts').doc(b.id).delete().then(function(){return{ok:true}})},
 adm_board_resp_del:function(b){
  var col=b.what==='card'?'cards':'posts',key=b.what==='card'?'replies':'resp',ref=FB.db.collection(col).doc(b.id);
  return FB.db.runTransaction(function(t){return t.get(ref).then(function(d){var o={};o[key]=(d.data()[key]||[]).filter(function(x){return x.id!==b.rid});if(key==='resp')o.n=o[key].length;t.update(ref,o)})}).then(function(){return{ok:true}});
 },
 adm_del_res:function(b){return Promise.all([FB.db.collection('progress').doc(b.id).delete(),FB.db.collection('residents').doc(b.id).delete(),FB.db.collection('secrets').doc(b.id).delete()]).then(function(){return{ok:true}})},
 adm_del_msg:function(b){return FB.db.collection('msgs').doc(b.id).delete().then(function(){return{ok:true}})}
};
/* 蓋掉原本的 apiCall / probeWeb：改走 Firebase */
var _apiCallOld=apiCall,_probeOld=probeWeb;
probeWeb=function(){return fbInit().then(function(ok){return ok?true:_probeOld()})};
apiCall=function(op,body,tok){
 if(!FB.ok)return _apiCallOld(op,body,tok);
 var f=FBOPS[op];if(!f)return Promise.reject(fbErr(404,{error:'noop'}));
 return fbWrap(function(){return Promise.resolve(f(body||{}))});
};
