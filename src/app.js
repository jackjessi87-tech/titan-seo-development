/* Titan instant booking: item and calendar steps on top of the hourly price engine (TitanBooking._pure in tb.js).
   All prices come from RATES in tb.js. TWO_PEOPLE stays null until the owner gives a two person rate card.
   The item list comes from TitanCatalogue (catalogue.js). It holds no prices: every price call goes through
   TitanCatalogue.engineItems(), sizes never change a price, and load volume and van use are for show and for the
   "we check this first" path only. */
(function(){
'use strict';
var TWO_PEOPLE=null; // e.g. {standard:{first30:0,per30:0},vip:{...},express:{...}}
/* Booking fee, paid now at the Shopify checkout and taken off the price. amount must match the price of this product in Shopify. */
var FEE={variant:'68681445703785',amount:50,shop:'https://www.titanexpress.com.au'};
/* The booking fee product used before 25 Dec 2026 (a higher fee). It is never added any more. A line of it left in a cart is taken out
   wherever booking fee lines are cleaned, so nobody can be charged the old amount or charged twice. */
var OLD_FEE_VARIANT='68154838843497';
var P=TitanBooking._pure,D=P.defaults(),R=D.rates,IT=D.items,ICON=window.TB_ICONS||{},ITEM_ICON=window.TB_ITEM_ICON||{},C=window.TitanCatalogue,KEY='titan-av-2';
/* [value, name on the order and in the summary, words in the Floor list when they differ] */
var FLOORS=[['0','Ground floor','Ground floor \u00b7 No stairs'],['lift','Lift'],['1','1 flight of stairs'],['2','2 flights of stairs'],['3','3 or more flights']];
var MAXPH=6,CDN=/^https:\/\/cdn\.shopify\.com\//,PHONE='0469 717 535';
var S={step:1,a:null,b:null,fa:'0',fb:'0',items:[],photos:[],crew:1,date:'',time:'09:00',tier:'standard',month:'',name:'',phone:'',email:'',aa:'',ab:'',notes:'',ok:false},open='',query='',sent=false,dead=false;
try{var o=JSON.parse(sessionStorage.getItem(KEY));if(o&&o.step)for(var k in S)if(k in o)S[k]=o[k]}catch(e){}
/* A saved draft is checked before it is used: an item or size the catalogue does not know is dropped, never guessed. */
(function(){
  function spot(x){return x&&typeof x==='object'&&typeof x.s==='string'&&typeof x.p==='string'&&isFinite(x.la)&&isFinite(x.lo)?x:null}
  function floor(v){return FLOORS.some(function(f){return f[0]===v})?v:'0'}
  S.a=spot(S.a);S.b=spot(S.b);S.fa=floor(S.fa);S.fb=floor(S.fb);
  S.items=(Array.isArray(S.items)?S.items:[]).map(function(i){
    if(!i||typeof i!=='object')return null;var q=+i.qty>0&&isFinite(i.qty)?+i.qty:1;
    if(i.key==='other')return typeof i.name==='string'&&i.name.trim()?{key:'other',name:i.name.slice(0,60),qty:q}:null;
    var it=C.get(i.key);if(!it)return null;var n={key:it.key,qty:q};
    if(it.sizes.some(function(s){return s.id===i.size}))n.size=i.size;return n;
  }).filter(Boolean);
  S.photos=(Array.isArray(S.photos)?S.photos:[]).filter(function(u){return typeof u==='string'&&CDN.test(u)}).slice(0,MAXPH);
  S.step=[1,2,3,4].indexOf(+S.step)>-1?+S.step:1;S.crew=S.crew===2?2:1;S.ok=S.ok===true;
  ['date','time','tier','month','name','phone','email','aa','ab','notes'].forEach(function(k){if(typeof S[k]!=='string')S[k]=''});
  if(!/^\d{4}-\d\d-\d\d$/.test(S.date))S.date='';if(!/^\d\d:\d\d$/.test(S.time))S.time='09:00';if(!/^\d{4}-\d\d$/.test(S.month))S.month='';
  if(['standard','vip','express'].indexOf(S.tier)<0)S.tier='standard';
})();
var $=function(i){return document.getElementById(i)},main=$('main'),side=$('side');
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function save(){if(dead)return;try{sessionStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function km(){return S.a&&S.b?P.roadKm(S.a,S.b):null}
function fl(v){return v==='lift'?0:+v}
function floorName(v){return(FLOORS.filter(function(f){return f[0]===v})[0]||FLOORS[0])[1]}
function M(){return S.crew===2&&TWO_PEOPLE?P.maths(Object.assign({},R,{speeds:TWO_PEOPLE})):P}
/* THE price call. The engine only ever sees [{key, qty}] from TitanCatalogue.engineItems: no size, no volume, no distance by road. */
function priceItems(){return C.engineItems(S.items)}
function est(date,time,tier){return M().estimate({items:priceItems(),flights:fl(S.fa)+fl(S.fb),km:km(),date:date,time:time},tier)}
function priced(){return S.crew===1||!!TWO_PEOPLE}
function tierFor(date,time){return P.availability({date:date,time:time}).expressOnly?'express':'standard'}
function dayTime(iso){return iso===P.todayIso()?P.defaultTime():'09:00'}
/* Today is also off once no start time is left to offer (the list stops at 6pm). */
function closed(iso){var t=P.todayIso();return iso<t||(iso===t&&(P.todayClosed()||P.defaultTime()>'18:00'))}
function cat(i){return i&&i.key!=='other'?C.get(i.key):null}
function sz(i){return C.sizeOf(i)}
function picked(i){var it=cat(i);return !!(it&&i.size&&it.sizes.length>1&&sz(i).id===i.size)}
function heavy(){return S.items.filter(function(i){var it=cat(i);return !!(it&&it.twoPerson)})}
/* The name on lists and on the order. A chosen size is part of it; "not sure" leaves the plain name. */
function baseName(i){var it=cat(i);return i.key==='other'?i.name:it?it.label:IT[i.key]?IT[i.key].label:String(i.key)}
function itemName(i){return baseName(i)+(picked(i)?' - '+sz(i).label:'')}
function shortName(i){return baseName(i)+(picked(i)?', '+sz(i).label.replace(/\s*[(,].*$/,''):'')}
function lower(s){return String(s).replace(/\b[A-Z](?=[a-z])/g,function(c){return c.toLowerCase()})}   // "Upright piano" > "upright piano", "TV" stays
function andList(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
function uniq(a){return a.filter(function(x,i){return a.indexOf(x)===i})}
function range(e){return P.rangeWords(e).replace('-',' to ')}
function now(){return S.date&&priced()&&!P.isHoliday(S.date)?est(S.date,S.time,S.tier):null}
function left(e){var lo=Math.max(0,e.lo-FEE.amount),hi=Math.max(0,e.hi-FEE.amount);return lo===hi?P.money(lo):P.money(lo)+' to '+P.money(hi)}

/* ---- load volume and van use: for show and for the "we check this first" path. Never part of a price. ---- */
var BAND={small:'A small load',quarter:'About a quarter of the van',half:'About half the van',most:'Most of the van',full:'A full van',over:'More than one van load: we\u2019ll check this',maybe:'This may be more than one van load: we\u2019ll check this'};
/* "over" is the catalogue's own line: more than the usable space of the van (C.vanCheck). A load past it is never called a fit,
   and the job goes to the request path. guess = the measured items fit but the typed ones may not (they count as a guess). */
function load(){
  var v=C.vanUse(S.items),k=C.vanCheck(S.items),over=k.over,guess=over&&!k.measuredOver,band=over?'over':v.band;
  var known=S.items.some(function(i){return !!sz(i)});
  return{m3:v.m3,band:band,words:guess?BAND.maybe:BAND[band],fill:Math.max(0,Math.min(1,v.shareOfUsable)),unknown:v.unknown,over:over,guess:guess,usable:k.usableM3,any:S.items.length>0,known:known,
    text:v.m3>0?'About '+v.m3+' m\u00b3':known?'Under 0.1 m\u00b3':'Not measured yet'};
}
/* Look only. The load meter is drawn as the van itself: the box fills from the back doors, the cab stays the same size. */
var CAB='<svg class="van-cab" viewBox="0 0 24 32" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 7h9.5a3 3 0 0 1 2.4 1.2l8.3 11.2a3 3 0 0 1 .6 1.8V29a3 3 0 0 1-3 3H0z"/><path class="vw" d="M3 10.5h5.6l6.3 8.5H3z"/><circle class="vl" cx="18.4" cy="25.5" r="1.8"/></svg>';
function vanBar(L){return'<div class="van'+(L.over?' ov':'')+'" aria-hidden="true"><span class="van-box"><i style="width:'+(L.any?Math.max(4,Math.round(L.fill*100)):0)+'%"></i></span>'+CAB+'</div>'}
/* Look only. The small van that marks the step you are on, and the tick of a step that is done. */
var RUNVAN='<svg class="rv" viewBox="0 0 34 22" aria-hidden="true" focusable="false"><path class="rv-b" d="M2 4.5A2.5 2.5 0 0 1 4.5 2H21v15H2z"/><path class="rv-c" d="M21 5h5.1a2.5 2.5 0 0 1 2.1 1.1l3.3 5a2.5 2.5 0 0 1 .5 1.4V17H21z"/><path class="rv-w" d="M23 7.2h2.7l2.9 4.3H23z"/><path class="rv-s" d="M5 9.5h12.5"/><circle class="rv-l" cx="30.6" cy="14.4" r="1.1"/><circle class="rv-t" cx="9" cy="17.5" r="3"/><circle class="rv-t" cx="26" cy="17.5" r="3"/></svg>';
function loadWords(L){return L.known?L.words+(L.unknown&&!L.guess?', plus '+L.unknown+' typed '+(L.unknown===1?'item':'items'):''):L.over?L.words:'We\u2019ll check the size of your typed items'}
function loadCard(L){return'<div class="load"><p><b>Your load</b><span>'+L.text+'</span></p>'+vanBar(L)+'<p class="key">'+esc(loadWords(L))+'</p></div>'}
function loadLine(L){return L.known?(L.m3>0?'about '+L.m3+' m3':'under 0.1 m3')+' ('+L.words.charAt(0).toLowerCase()+L.words.slice(1)+')'+(L.unknown?', plus '+L.unknown+' typed '+(L.unknown===1?'item':'items')+' not measured':''):'not measured (typed items only)'}

/* ---- what we check before any payment ---- */
/* A typed item is checked first when its words name anything in the catalogue that is checked first: an item (ties and near
   matches count, not only the first search hit), a size, or a word, weight or length that is always checked. The rule and its
   word lists live in the catalogue (C.typedCheck), which remembers each answer. */
function typedHit(name){return C.typedCheck(name)}
function typedWhy(h){
  var s=h.item&&h.size?h.item.sizes.filter(function(x){return x.id===h.size})[0]:null;
  return h.why==='item'?'looks like '+h.item.label:h.why==='size'?'looks like '+h.item.label+(s?' - '+s.label:''):h.why==='unsure'?'may be "'+h.item.label+'" in a size we check (word: "'+h.words+'")':h.why==='weight'?'is over 80 kg ("'+h.words+'")':h.why==='length'?'is '+(C.LIMITS.OVERSIZE_CM/100)+' m or longer ("'+h.words+'")':'has a word we always check ("'+h.words+'")';
}
var WHY={weight:'very heavy',size:'oversize',special:'special handling'};
/* The reasons this job is checked by us before any payment: [{say, note}]. say = words for the customer, note = words for the order. */
function assess(){
  var out=[],L;
  S.items.forEach(function(i){
    var s=sz(i),h;
    if(s&&s.flags.assess)out.push({say:'your '+lower(baseName(i)),note:itemName(i)+' ('+['weight','size'].filter(function(w){return s.assessWhy.indexOf(w)>-1}).map(function(w){return WHY[w]}).concat(s.flags.fragile?['fragile']:[],s.assessWhy.indexOf('special')>-1?[WHY.special]:[]).join(', ')+')'});
    else if(i.key==='other'&&(h=typedHit(i.name)))out.push({say:'your \u201c'+i.name+'\u201d',note:'typed item "'+i.name+'" '+typedWhy(h)});
  });
  L=load();
  if(L.over)out.push({say:'the size of your load',load:1,note:L.guess?'load may be more than the van takes: about '+L.m3+' m3 measured plus '+L.unknown+' typed '+(L.unknown===1?'item':'items')+' not measured':'load of about '+L.m3+' m3 is more than the van takes (about '+L.usable+' m3 usable)'});
  if(!out.length&&C.needsAssessment(S.items))out.push({say:'your items',note:'flagged by the catalogue'});
  return out;
}
function assessSay(A){var it=uniq(A.filter(function(a){return !a.load}).map(function(a){return a.say})),ld=A.some(function(a){return a.load});return(it.length?andList(it):'')+(it.length&&ld?', and ':'')+(ld?'the size of your load':'')}
/* Pay the booking fee online only when there is an online price AND nothing has to be checked first. now() itself is not bent. */
function payable(){return !!now()&&!assess().length}
function flagTags(f){return(f.heavy?'<em class="tag hv">Heavy</em>':'')+(f.fragile?'<em class="tag fr">Fragile</em>':'')+(f.oversize?'<em class="tag ov">Oversize</em>':'')}
function tags(i){var s=sz(i),t=s?flagTags(s.flags)+(s.flags.assess?'<em class="tag ck">Price by text</em>':''):i.key==='other'&&typedHit(i.name)?'<em class="tag ck">Price by text</em>':'';return t?'<span class="tgl">'+t+'</span>':''}
function sizeLines(){
  return S.items.map(function(i){var it=cat(i),s=sz(i);if(!it||!s)return'';
    var d=s.w+' x '+s.d+' x '+s.h+' cm, '+C.WEIGHT[s.weight].words;
    return it.label+': '+(it.sizes.length>1?(picked(i)?s.label:'size not given, taken as '+s.label)+', ':'')+d;
  }).filter(Boolean).join('; ');
}

/* What the owner sees on the order. personal=false leaves out name, phone, email, street addresses and notes, for a link that carries it in the address bar. */
function stamp(){return new Date().toLocaleString('en-AU',{timeZone:'Australia/Sydney',day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})}
function itemsLine(){return S.items.map(function(i){return i.qty+' x '+itemName(i)}).join(', ')}
function service(){return{standard:'Standard',vip:'VIP',express:'Express'}[S.tier]+', '+(S.crew===2?'2 people':'1 person')}
/* booking() becomes the line item properties of the booking fee at the shop. The shop shows a property to the customer at the
   checkout unless its name starts with an underscore. So exactly these six are shown, in this order, with short values; every
   other line keeps its information for us under a name that starts with an underscore. (The website form email in send() is a
   different object with its own field names.) */
var SHOWN=['Pickup','Delivery','Day','Items','Estimated total','Rest on the day'];
function shortItems(){return S.items.map(function(i){return i.qty+' x '+shortName(i)}).join(', ')}
function booking(personal){
  var e=now(),A=assess(),z=sizeLines(),o={'Pickup':S.a.s+' '+S.a.p+', '+floorName(S.fa),'Delivery':S.b.s+' '+S.b.p+', '+floorName(S.fb),'Day':P.fmtDate(S.date)+', around '+P.clockWord(S.time),'Items':shortItems()};
  if(e){o['Estimated total']=range(e);o['Rest on the day']='about '+left(e)}
  if(itemsLine()!==o['Items'])o['_Items in full']=itemsLine();
  if(z)o['_Item sizes']=z;
  if(S.items.length)o['_Load']=loadLine(load());
  o['_Service']=service();
  if(A.length)o['_Check before payment']=A.map(function(a){return a.note}).join('; ');
  if(S.crew===1)o['_Help to lift']=HELP;o['_Terms']='Accepted '+stamp();
  if(S.photos.length)o['_Photos']=S.photos.join(' ');
  if(personal){o['_Name']=S.name.trim();o['_Mobile']=S.phone.trim();o['_Email']=S.email.trim();if(S.aa.trim())o['_Pickup address']=S.aa.trim();if(S.ab.trim())o['_Delivery address']=S.ab.trim();if(S.notes.trim())o['_Notes']=S.notes.trim()}
  return o;
}
/* Draft link: opens the real checkout from outside the shop. */
function payLink(){var j=unescape(encodeURIComponent(JSON.stringify(booking(false))));return FEE.shop+'/cart/'+FEE.variant+':1?properties='+btoa(j).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
/* On titanexpress.com.au: one booking fee in the cart, then straight to checkout. Nothing personal goes in the address. */
var JSONH={'Content-Type':'application/json','Accept':'application/json'};
/* Every call to the shop has a time limit, so a slow or silent shop can never leave a button locked. The promise also carries
   stop(), which gives the call up at once. */
var NET_MS=15000,PH_MS=25000,PH_WAIT=12000,SHRINK_MS=15000,GONE_MS=20000;
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
function net(u,o,ms){
  var c=typeof AbortController==='function'?new AbortController():null,t,no;o=o||{};o.credentials='same-origin';if(c)o.signal=c.signal;
  var p=new Promise(function(res,rej){
    no=function(){rej(new Error('gave up'));try{if(c)c.abort()}catch(x){}};
    t=setTimeout(no,ms||NET_MS);
    fetch(u,o).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(res,rej);
  });
  p.then(function(){clearTimeout(t)},function(){clearTimeout(t)});
  p.stop=no;return p;
}
function post(u,b,keep){var o={method:'POST',headers:JSONH,body:JSON.stringify(b)};if(keep)o.keepalive=true;return net(u,o)}
function cart(){return net('/cart.js',{headers:{'Accept':'application/json'}})}
/* The booking fee product has two jobs in the cart: the booking fee itself, and (for a moment) the carrier of a photo upload. */
/* A fee line is a line of the booking fee product, today's or the old one. A photo carrier is a fee line that holds an
   uploaded file (property "Photo"; "_Photo" is read too, in case the name is ever hidden the same way as the order lines). */
function feeLine(i){var v=String(i.variant_id);return v===FEE.variant||v===OLD_FEE_VARIANT}
function photoLine(i){var p=i.properties;return feeLine(i)&&!!(p&&(p.Photo||p._Photo))}
/* Take lines out of the shop cart: every booking fee line (all), or only the photo carrier lines an upload left behind. */
function clean(all){return cart().then(function(c){var u={},n=0;(c&&Array.isArray(c.items)?c.items:[]).forEach(function(i){if(all?feeLine(i):photoLine(i)){u[i.key]=0;n++}});return n?post('/cart/update.js',{updates:u}):0})}
function cleanTwice(all){return clean(all).catch(function(){return wait(800).then(function(){return clean(all)})})}
/* One fresh booking fee line, and nothing else of ours: old fee lines go first, and after the add a photo line that landed
   late is taken out again, so the checkout can never open with two. */
function pay(){
  return clean(true)
    .then(function(){return post('/cart/add.js',{items:[{id:+FEE.variant,quantity:1,properties:booking(true)}]})})
    .then(function(){return clean(false).then(function(){phOpen=0;phMark()},function(){})})
    .then(prefill);
}
/* The customer's email goes onto the cart, so the checkout opens with it filled in. Best effort only: any error, a refusal or
   no answer within ID_MS is ignored and the customer goes to the checkout all the same. Only the email is sent, in the body of
   a same-origin POST (nothing personal in an address), and only on the shop: the draft preview never calls this. */
var ID_MS=2500,ID_API='/api/2025-07/graphql.json';
var ID_Q='mutation($cartId:ID!,$buyerIdentity:CartBuyerIdentityInput!){cartBuyerIdentityUpdate(cartId:$cartId,buyerIdentity:$buyerIdentity){userErrors{message}}}';
function prefill(){
  var email=S.email.trim(),calls=[];
  if(!onShop()||!P.emailOk(email))return Promise.resolve(0);
  function quit(){calls.forEach(function(c){try{c.stop()}catch(x){}})}
  var work;
  try{
    var first=cart();calls.push(first);
    work=first.then(function(c){
      var token=c&&typeof c.token==='string'?c.token:'';if(!token)return 0;
      var call=net(ID_API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({query:ID_Q,variables:{cartId:'gid://shopify/Cart/'+token,buyerIdentity:{email:email}}})},ID_MS);
      calls.push(call);return call.then(function(){return 1});
    }).then(function(v){return v},function(){return 0});
  }catch(x){return Promise.resolve(0)}
  return Promise.race([work,wait(ID_MS).then(function(){quit();return 0})]);
}
/* On the shop every booking also goes to the owner as a normal website form email, before the checkout opens,
   so the job is on record even if the customer never pays. Shopify reloads the page with ?contact_posted=true. */
var NEXT='titan-av-next',SENT='titan-av-sent',CO='titan-av-co';
/* the job as one line of text, to tell whether this exact job has already gone to us as a form email. Each item is written
   out field by field: a draft read back after a reload holds the same items with their fields in another order. */
function sig(){return JSON.stringify([S.a&&[S.a.s,S.a.p],S.b&&[S.b.s,S.b.p],S.fa,S.fb,S.items.map(function(i){return[i.key,i.name||'',i.size||'',i.qty]}),S.crew,S.date,S.time,S.tier,S.name,S.phone,S.email,S.aa,S.ab,S.notes,S.photos])}
function send(next){
  var f=$('tib-form'),e=now(),A=assess(),ok=payable(),o={source:'Instant booking page',pickup_suburb:S.a.s,delivery_suburb:S.b.s,body:itemsLine(),item_sizes:sizeLines(),load:S.items.length?loadLine(load()):'',check_before_payment:A.map(function(a){return a.note}).join('; '),photos:S.photos.join(' '),preferred_date:P.fmtDate(S.date)+', around '+P.clockWord(S.time),pickup_access:floorName(S.fa),delivery_access:floorName(S.fb),access_note:S.notes.trim(),help_lifting:S.crew===1?HELP:'',terms:'Accepted '+stamp(),service:service(),estimated_price:e?range(e)+(A.length?' (online guide only, to be checked)':''):'Not priced online',booking_fee:ok?P.money(FEE.amount)+', sent to the checkout to pay':'None, request only',pickup_address:S.aa.trim(),delivery_address:S.ab.trim(),name:S.name.trim(),phone:S.phone.trim(),email:S.email.trim()};
  Object.keys(o).forEach(function(k){if(!o[k])return;var n='contact['+k+']',i=f.querySelector('[name="'+n+'"]');if(!i){i=document.createElement('input');i.type='hidden';i.name=n;f.appendChild(i)}i.value=o[k]});
  sessionStorage.setItem(NEXT,next);sessionStorage.setItem(SENT,sig());
  f.requestSubmit?f.requestSubmit():f.submit();
}
function toCheckout(){try{sessionStorage.setItem(CO,'1')}catch(x){}location.href='/checkout'}
/* finishing = Pay or Request was pressed and is on its way: steps, Back and photos wait until it has gone through or stopped. */
var finishing=false;
function shopFinish(){
  if(finishing)return;
  var g=$('go');
  function stop(msg){finishing=false;g.disabled=false;change();err(msg)}
  function back(){stop('That didn\u2019t go through. Try again, or call us on '+PHONE+'.')}
  function gone(){setTimeout(function(){if(finishing)back()},GONE_MS)}   // the page should have left by then
  finishing=true;g.disabled=true;g.textContent=photoBusy()?'Finishing photos':payable()?'Opening checkout':'Sending';
  /* Photos first: an upload puts a booking fee line in the cart for a moment, so nothing is paid or sent until they are done and
     the cart is clean. But a photo is optional and must never hold the booking up: after PH_WAIT the unfinished ones are left out. */
  Promise.race([photosIdle().then(function(){return 1}),wait(PH_WAIT).then(function(){return 0})]).then(function(done){
    if(!done){photoGiveUp();stop('A photo didn\u2019t upload, so we left it out. Tap again to go on. You can text it to us on '+PHONE+'.');return}
    var ok=payable();g.textContent=ok?'Opening checkout':'Sending';
    /* A request has nothing to pay: a booking fee line left by an earlier Pay try (or by a photo) comes out before it is sent. */
    if(!ok)return cleanTwice(true).then(function(){phOpen=0;phMark()},function(){}).then(function(){try{sessionStorage.removeItem(CO)}catch(x){}send('sent');gone()});
    return pay().then(function(){if(sessionStorage.getItem(SENT)===sig())toCheckout();else send('pay');gone()});
  }).catch(back);
}
/* Back from the form email: on to the checkout, or the thank you page. */
function returned(){
  var n;try{n=sessionStorage.getItem(NEXT);sessionStorage.removeItem(NEXT)}catch(x){}
  if(!n)return false;
  if(!/[?&]contact_posted=true/.test(location.search)){try{sessionStorage.removeItem(SENT)}catch(x){}return false}
  try{history.replaceState(null,'',location.pathname+location.search.replace(/([?&])contact_posted=true&?/,'$1').replace(/[?&]$/,''))}catch(x){}
  $('nav').hidden=true;$('steps').hidden=true;side.hidden=true;main.className='fin';
  if(n==='pay'){main.innerHTML='<h1 tabindex="-1">Opening the checkout</h1><p class="sub">'+payWords()+'</p><a class="paybtn" href="/checkout">Go to checkout</a>';try{sessionStorage.setItem(CO,'1')}catch(x){}setTimeout(function(){location.href='/checkout'},700);return true}
  main.innerHTML='<div class="okmark" aria-hidden="true"></div><h1 tabindex="-1">Thanks '+esc(S.name.trim().split(' ')[0])+', we have your request</h1><p class="sub">We\u2019ll text '+esc(S.phone)+' with a price. Nothing is booked until you both agree.</p><div class="card"><h2>'+esc(S.a.s)+' to '+esc(S.b.s)+'</h2><ul class="lines"><li>'+esc(P.fmtDate(S.date))+', around '+P.clockWord(S.time)+'</li><li>'+S.items.map(function(i){return i.qty+' &times; '+esc(itemName(i))}).join(', ')+'</li></ul></div>';
  /* a request is done: nothing of it stays in this tab (the copy held name, phone and addresses), and no fee line stays in the cart */
  dead=true;try{sessionStorage.removeItem(KEY);sessionStorage.removeItem(SENT);sessionStorage.removeItem(CO)}catch(x){}
  cleanTwice(true).then(function(){phOpen=0;phMark()},function(){});
  return true;
}
/* Back on this page after a trip to the checkout. If the booking fee is no longer in the cart it was paid (the shop empties the
   cart when an order is placed), so the saved draft, with its name and addresses, goes. Still in the cart = not paid yet: the draft stays. */
function afterCheckout(){
  var m;try{m=sessionStorage.getItem(CO)}catch(x){}
  if(!onShop())return;
  cart().then(function(c){
    if(!c||!Array.isArray(c.items))return;
    /* a photo line left by an upload that was cut short (the page was closed or reloaded, or the shop did not answer) goes on every load */
    var left=c.items.some(photoLine);
    if(left)sweep().catch(function(){});
    if(!m||c.items.some(function(i){return feeLine(i)&&!photoLine(i)}))return;
    dead=true;try{sessionStorage.removeItem(CO);sessionStorage.removeItem(KEY);sessionStorage.removeItem(SENT);sessionStorage.setItem(BACK,'1')}catch(x){}
    if(left)wait(1500).then(function(){location.reload()});else location.reload();
  }).catch(function(){});
}
/* The draft was cleared after a trip to the checkout: say so once, in plain words, instead of a silent empty form. */
var BACK='titan-av-back',welcome=false;
try{if(sessionStorage.getItem(BACK)){sessionStorage.removeItem(BACK);welcome=true}}catch(x){}
function onShop(){return !!window.Shopify&&/(^|\.)titanexpress\.com\.au$/.test(location.hostname)}
/* The money words, written once. Every amount comes from FEE.amount. */
function payWords(){return'Pay the '+P.money(FEE.amount)+' booking fee to book. It comes off your price. Pay the rest on the day.'}
function payLabel(){return'Pay '+P.money(FEE.amount)+' booking fee'}
function dur(m){var h=Math.floor(m/60),n=m%60;return(h?h+' hr'+(h>1?'s':''):'')+(h&&n?' ':'')+(n?n+' min':'')}

/* suburb type-ahead */
function ac(input,list,find,label,pick){
  var L=[],at=-1;
  function hide(){list.hidden=true;input.setAttribute('aria-expanded','false');at=-1}
  function draw(){list.innerHTML=L.map(function(x,i){return'<li role="option" id="'+list.id+i+'" aria-selected="'+(i===at)+'" class="'+(i===at?'at':'')+'">'+label(x)+'</li>'}).join('');list.hidden=!L.length;input.setAttribute('aria-expanded',String(!!L.length));if(at>-1)input.setAttribute('aria-activedescendant',list.id+at);else input.removeAttribute('aria-activedescendant')}
  function choose(i){var x=L[i];hide();if(x)pick(x)}
  input.addEventListener('input',function(){L=input.value.trim()?find(input.value):[];at=-1;draw()});
  input.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!L.length)return;e.preventDefault();at=(at+(e.key==='ArrowDown'?1:-1)+L.length)%L.length;draw()}else if(e.key==='Enter'){e.preventDefault();if(L.length)choose(at<0?0:at)}else if(e.key==='Escape')hide()});
  list.addEventListener('pointerdown',function(e){e.preventDefault()});
  list.addEventListener('click',function(e){var li=e.target.closest('li');if(li)choose([].indexOf.call(list.children,li))});
  input.addEventListener('blur',hide);
}
function subLabel(x){return esc(x.s)+' <span>'+esc(x.p)+'</span>'}
function place(x){return x?x.s+' '+x.p:''}

function where(){
  function end(id,t,x,f){return'<div class="leg leg-'+id+'"><h2><span class="pt pt-'+id+'" aria-hidden="true"></span>'+t+'</h2><div class="pair"><div class="fld ac"><label class="f" for="'+id+'">Suburb or postcode</label><input class="in" id="'+id+'" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="'+id+'l" value="'+esc(place(x))+'" placeholder="e.g. Blacktown or 2148"><ul class="list" id="'+id+'l" role="listbox" hidden></ul></div><div class="fld"><label class="f" for="'+id+'f">Floor</label><select class="in" id="'+id+'f">'+FLOORS.map(function(o){return'<option value="'+o[0]+'"'+(o[0]===f?' selected':'')+'>'+(o[2]||o[1])+'</option>'}).join('')+'</select></div></div></div>'}
  main.innerHTML=(welcome?'<div class="note" style="margin:0 0 14px"><b>Back from the checkout?</b> If you paid, we have your booking and we\u2019ll text you. If you didn\u2019t pay, nothing is booked yet: start again here.</div>':'')+'<h1 tabindex="-1">Where are we moving?</h1><p class="sub">Enter your pickup and delivery suburbs to get started.</p>'+'<div class="card route">'+end('a','Pickup',S.a,S.fa)+'<div class="route-mid"><button class="swapbtn" type="button" id="swap" aria-label="Swap pickup and delivery" title="Swap pickup and delivery">'+(ICON.swap||'')+'</button></div>'+end('b','Delivery',S.b,S.fb)+'</div>';
  ['a','b'].forEach(function(id){
    ac($(id),$(id+'l'),P.suggest,subLabel,function(x){S[id]=x;$(id).value=place(x);$(id).classList.remove('bad');err('');change();if(id==='a'&&!S.b)$('b').focus();else $(id).blur()});
    $(id).addEventListener('input',function(){S[id]=null;this.classList.remove('bad');change()});
    $(id).addEventListener('change',function(){if(!S[id]){var x=P.findPlace($(id).value);if(x){S[id]=x;$(id).value=place(x);change()}}});
    $(id+'f').addEventListener('change',function(){S['f'+id]=this.value;change()});
  });
  $('swap').onclick=function(){var t=S.a;S.a=S.b;S.b=t;t=S.fa;S.fa=S.fb;S.fb=t;where();change()};
}
/* Each item added floats up as its name, then sits in a floating strip above the buttons (owner, 25 Dec 2026).
   A line on the list is one item in one size: two sizes of the same item are two lines. */
var lastAdd='';
function iid(i){return i.key+(i.key==='other'?':'+i.name:i.size?'/'+i.size:'')}
function calm(){return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}
function fly(text,from){
  if(!from||calm())return;var r=from.getBoundingClientRect(),s=document.createElement('span');
  s.className='fly';s.textContent='+ '+text;s.style.top=Math.max(r.top,70)+'px';
  s.addEventListener('animationend',function(){s.remove()});setTimeout(function(){s.remove()},1400);document.body.appendChild(s);
  /* centred on the button, then held inside the screen by its real width (names carry the size now, so the pill can be wide) */
  var half=s.offsetWidth/2+12,wide=document.documentElement.clientWidth||innerWidth;
  s.style.left=Math.max(half,Math.min(r.left+r.width/2,wide-half))+'px';
}
function add(key,name,from,size){
  var n=key==='other'?{key:key,name:name,qty:1}:size?{key:key,size:size,qty:1}:{key:key,qty:1},id=iid(n);
  var i=S.items.filter(function(x){return iid(x)===id})[0];
  if(i)i.qty++;else S.items.push(i=n);
  bumped(i,from);
}
function bumped(i,from){
  var n=S.items.reduce(function(a,x){return a+x.qty},0);
  lastAdd=iid(i);fly(shortName(i),from);$('say').textContent=itemName(i)+' added. '+n+(n===1?' item':' items')+' so far.';
}
function tray(){
  var t=$('tray'),hit=lastAdd;lastAdd='';
  t.hidden=S.step!==2||!S.items.length;
  if(t.hidden){t.innerHTML='';return}
  t.innerHTML=S.items.map(function(i){var n=esc(shortName(i));return'<button type="button" class="chip'+(hit===iid(i)?(i.qty>1?' bump':' new'):'')+'" aria-label="'+esc(itemName(i))+', '+i.qty+'. Show your items"><span>'+n+'</span>'+(i.qty>1?'<b>'+i.qty+'</b>':'')+'</button>'}).join('');
  var c=t.querySelector('.new,.bump');if(c)t.scrollLeft=c.offsetLeft-16;
}
function icon(it){return'<i class="ic">'+(ICON[ITEM_ICON[it.key]||it.icon]||ICON.other||'')+'</i>'}
function row(it){return'<button type="button" data-k="'+esc(it.key)+'">'+icon(it)+'<span>'+esc(it.label)+(it.flags.assess?' <em class="tag ck">Price by text</em>':'')+'</span><b>Add</b></button>'}
function what(){
  main.innerHTML='<h1 tabindex="-1">What are you moving?</h1><p class="sub">Search or tap a category to add items.</p><div class="card finder"><div class="fld find"><label class="f" for="find">Find an item</label><input class="in" id="find" type="text" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" aria-controls="cats" placeholder="Search furniture, appliances\u2026" value="'+esc(query)+'"><button type="button" class="clr" id="clr" aria-label="Clear search" hidden>&times;</button></div><p class="sr" id="found" role="status"></p><div class="cats" id="cats" tabindex="-1"></div></div><div class="card" id="mine"></div>';
  $('find').addEventListener('input',function(){query=this.value;cats();lift()});
  $('find').addEventListener('focus',function(){lift(1)});
  $('find').addEventListener('blur',settle);
  /* Enter (the phone keyboard's search key) never adds anything, however often it is pressed: focus moves to the list of
     results (not to a row), which closes the keyboard so the rows can be seen. Adding is always a tap, or Enter, on a row. */
  $('find').addEventListener('keydown',function(e){
    if(e.key==='Enter'){e.preventDefault();if(query.trim())$('cats').focus({preventScroll:true});else this.blur()}
    else if(e.key==='Escape'&&query){query=this.value='';cats()}
  });
  $('clr').onclick=function(){query=$('find').value='';cats();$('find').focus()};
  cats();mine();
}
/* On a phone the keyboard covers the lower half of the screen, so while the search box is in use its card is moved to the top:
   the results then show above the keyboard. later = wait for the keyboard to finish opening. */
function lift(later){
  if(innerWidth>820)return;
  var go=function(){
    var f=$('find');if(!f||document.activeElement!==f)return;
    var card=f.closest('.card'),top=card.getBoundingClientRect().top-8;
    if(top<4)return;
    main.style.minHeight=(main.offsetHeight+top)+'px';   // room to scroll that far even when the page is short
    scrollBy(0,top);
  };
  go();if(later){setTimeout(go,350);if(window.visualViewport&&!lift.on){lift.on=1;visualViewport.addEventListener('resize',go)}}
}
/* The search box has lost focus: the extra room lift() made is given back, but only as far as the page can shrink without
   moving. A tap on a result takes the focus away first, and if the page jumped at that moment the tap would land on nothing. */
function settle(){
  var f=$('find');if(f&&document.activeElement===f)return;
  /* measured without taking the room away first: a page that is too short for a moment is scrolled by the browser at once */
  var last=main.lastElementChild,own=last?Math.ceil(last.getBoundingClientRect().bottom-main.getBoundingClientRect().top):0;
  var other=document.documentElement.scrollHeight-main.offsetHeight,need=Math.ceil((window.pageYOffset||0)+innerHeight-other);
  main.style.minHeight=own>=need?'':need+'px';
}
/* The groups, or, while something is typed, every match in the whole catalogue with "add it as" last. */
function cats(){
  var q=query.trim().slice(0,60),box=$('cats');$('clr').hidden=!q;
  if(q){
    var hits=C.search(q,12);
    box.className='cats res';
    box.innerHTML='<div class="opts">'+hits.map(row).join('')+'<button type="button" class="own" data-own="1"><i class="ic">'+(ICON.plus||'')+'</i><span>'+(hits.length?'Can\u2019t find it? Add it as: ':'Not on our list. Add it as: ')+'<b>\u201c'+esc(q)+'\u201d</b></span></button></div>';
    $('found').textContent=hits.length?hits.length+(hits.length===1?' match':' matches')+'. The last row adds your own words.':'No match. You can add it in your own words.';
    return;
  }
  box.className='cats';$('found').textContent='';
  box.innerHTML=C.groups.map(function(g,n){var on=open===g.id;return'<button type="button" class="cat" data-c="'+esc(g.id)+'" aria-expanded="'+on+'"><i class="ic">'+(ICON[g.icon]||'')+'</i><span>'+esc(g.label)+'</span><span class="cat-plus" aria-hidden="true">'+(ICON.chevronDown||'')+'</span></button>'+(on?'<div class="opts">'+C.items.filter(function(it){return it.group===g.id}).map(row).join('')+'</div>':'')}).join('');
}
/* A small sheet over the page for an item that comes in sizes. Not a step: one tap adds the item. */
var sheetEl=null,sheetFrom=null,sheetAt=0,sheetHist=false,skipPop=0;
function behind(off){[document.querySelector('.hd'),document.querySelector('.wrap'),$('nav')].forEach(function(n){if(n)n.inert=off});document.documentElement.classList.toggle('lock',off)}
/* popped = the phone's Back button closed it. Any other way of closing takes the sheet's own history entry back out. */
function closeSheet(quiet,popped){
  if(!sheetEl)return;sheetEl.remove();sheetEl=null;behind(false);
  if(sheetHist){sheetHist=false;if(!popped){skipPop++;setTimeout(function(){skipPop=0},600);try{history.back()}catch(x){skipPop=0}}}
  var f=sheetFrom;sheetFrom=null;if(!quiet){if(!f||!document.contains(f))f=$('find');if(f)f.focus({preventScroll:true})}
}
window.addEventListener('popstate',function(){if(skipPop>0){skipPop--;return}if(sheetEl)closeSheet(false,true)});
function sizeBtn(s,it){
  var f=s.flags,t=flagTags(f);
  return'<button type="button" class="sz" data-size="'+esc(s.id)+'"><span><b>'+esc(s.label)+'</b><small>'+s.w+' \u00d7 '+s.d+' \u00d7 '+s.h+' cm \u00b7 '+esc(C.WEIGHT[s.weight].words)+'</small>'+(f.assess?'<small class="ckl">We\u2019ll check this one and text you a price</small>':'')+'</span>'+(t?'<span class="tgs">'+t+'</span>':'')+'</button>';
}
function sheet(it,from){
  closeSheet(true);
  var def=it.sizes.filter(function(s){return s.id===it.defaultSize})[0]||it.sizes[0],L=[def].concat(it.sizes.filter(function(s){return s!==def}));
  var el=document.createElement('div');el.className='sheet';
  el.innerHTML='<div class="sheet-bg" data-x="1"></div><div class="sheet-in" role="dialog" aria-modal="true" aria-labelledby="sht"><h2 id="sht">'+icon(it)+esc(it.label)+'</h2><p class="key">Which size is closest? Each shows width, depth and height, and a rough weight.</p>'+L.map(function(s){return sizeBtn(s,it)}).join('')+'<button type="button" class="sz ns" data-size=""><span><b>Not sure</b><small>We\u2019ll go with '+esc(lower(def.label))+'</small></span></button><button type="button" class="back wide" data-x="1">Cancel</button></div>';
  el.addEventListener('click',function(e){
    var b=e.target.closest('[data-size],[data-x]');if(!b)return;
    if(Date.now()-sheetAt<350)return;   // the second tap of a quick double tap on "Add" must not pick a size nobody has seen
    if(b.dataset.x){closeSheet();return}
    var size=b.dataset.size,f=sheetFrom;closeSheet();add(it.key,'',f&&document.contains(f)?f:$('find'),size);err('');mine();change();
  });
  el.addEventListener('keydown',function(e){
    if(e.key==='Escape'){e.preventDefault();closeSheet();return}
    if(e.key!=='Tab')return;var B=el.querySelectorAll('button'),first=B[0],last=B[B.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  });
  sheetEl=el;sheetFrom=from;sheetAt=Date.now();behind(true);document.body.appendChild(el);
  try{history.pushState({tibSheet:1},'');sheetHist=true}catch(x){sheetHist=false}
  var b=el.querySelector('.sz');if(b)b.focus({preventScroll:true});
}
function choose(key,from){
  var it=C.get(key);if(!it)return;
  if(it.sizes.length>1)return sheet(it,from);
  add(key,'',from);err('');mine();change();
}
function mine(){
  var h=uniq(heavy().map(baseName)),A=assess(),count=S.items.reduce(function(n,i){return n+i.qty},0),out='<h2 tabindex="-1">Your items'+(count?' <span class="item-count" aria-label="'+count+(count===1?' item':' items')+'">'+count+'</span>':'')+'</h2>';
  if(S.items.length)out+=loadCard(load())+'<ul class="items">'+S.items.map(function(i,n){var t=esc(itemName(i));return'<li><span>'+esc(baseName(i))+(i.key==='other'?' <small>(we\u2019ll check this one)</small>':'')+(picked(i)?'<small class="szl">'+esc(sz(i).label)+'</small>':'')+tags(i)+'</span><div class="qty"><button type="button" data-n="'+n+'" data-d="-1" aria-label="Remove one '+t+'">&minus;</button><b>'+i.qty+'</b><button type="button" data-n="'+n+'" data-d="1" aria-label="Add one '+t+'">+</button></div></li>'}).join('')+'</ul>';
  else out+='<div class="empty">'+vanBar({any:false,fill:0,over:false})+'<p>Nothing added yet.</p></div>';
  if(A.length)out+='<div class="note chk"><b>We\u2019ll check this job before any payment.</b> We need a closer look at '+esc(assessSay(A))+'. Keep going: there\u2019s nothing to pay online, and we\u2019ll text you a price.</div>';
  if(h.length)out+='<div class="note"><b>'+(h.length>1?'These':'This')+' may need help to lift.</b> '+esc(andList(h.map(lower)).replace(/^./,function(c){return c.toUpperCase()}))+(h.length>1?' are':' is')+' heavy or awkward. Please have someone to help at both ends. No one to help? You can ask for an individual quote on the last step.</div>';
  $('mine').innerHTML=out+'<div class="ph" id="ph"></div>';
  photoDraw();
}

/* ---- photos (always optional). The upload is the shop's own: each photo is shrunk here, added to the cart as a file on the
   booking fee line, its cdn.shopify.com link read back and the line taken straight out again. No key or token is involved.
   That only works on the shop itself, so anywhere else (the private preview) photos stay in this browser as a demo. ---- */
/* phOpen = uploads whose carrier line may still be in the cart (started and not yet seen taken out). While it is above 0 a mark
   stays in this tab's storage, and the cart is swept before anything is paid or sent, and again on the next page load. */
var PH=S.photos.map(function(u){return{src:u,url:u,st:'ok'}}),phQ=Promise.resolve(),phMsg='',phLive=null,phOpen=0,PHM='titan-av-ph';
function phMark(){try{if(phOpen>0)sessionStorage.setItem(PHM,'1');else sessionStorage.removeItem(PHM)}catch(x){}}
function photoBusy(){return PH.some(function(p){return p.st==='busy'})}
var CAM='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
function shopReady(){return phLive||(phLive=onShop()?cart().then(function(c){return !!(c&&Array.isArray(c.items))}).catch(function(){phLive=null;return false}):Promise.resolve(false))}
function shrink(file){
  return new Promise(function(res,rej){
    var url=URL.createObjectURL(file),img=new Image();
    setTimeout(function(){rej(new Error('slow picture'))},SHRINK_MS);
    img.onload=function(){
      try{
        var k=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');
        c.width=Math.max(1,Math.round(img.naturalWidth*k));c.height=Math.max(1,Math.round(img.naturalHeight*k));
        c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);
        c.toBlob(function(b){b?res(b):rej(new Error('no picture'))},'image/jpeg',0.82);
      }catch(e){rej(e)}
    };
    img.onerror=function(){URL.revokeObjectURL(url);rej(new Error('not a picture'))};
    img.src=url;
  });
}
function upload(blob,p){
  var fd=new FormData();fd.append('id',FEE.variant);fd.append('quantity','1');fd.append('properties[Photo]',blob,'photo.jpg');
  phOpen++;phMark();
  var call=net('/cart/add.js',{method:'POST',body:fd,headers:{'Accept':'application/json'}},PH_MS);p.stop=call.stop;   // a time limit, and removing the photo gives the call up
  return call.then(function(j){
    p.stop=null;
    var url=j&&j.properties&&j.properties.Photo;
    /* take the carrier line straight back out of the cart (one retry; if that fails too phOpen stays up and the cart is swept
       before anything is paid or sent, and on the next page load). keepalive lets the call finish if the page is closing. */
    var drop=function(){return post('/cart/change.js',{id:j.key,quantity:0},true)};
    return drop().catch(function(){return wait(1200).then(drop)}).then(function(){phOpen=Math.max(0,phOpen-1);phMark()},function(){}).then(function(){if(!CDN.test(url||''))throw new Error('no link');return url});
  });
}
/* take out any photo carrier line an upload left behind */
function sweep(){return clean(false).then(function(){phOpen=0;phMark()})}
/* resolves when no upload is running and no carrier line is left in the cart */
function photosIdle(){var q=phQ;return q.then(function(){if(phQ!==q)return photosIdle();return phOpen>0?sweep().catch(function(){}):0})}
/* Pay or Request has waited long enough: every photo still uploading is left out, its call given up, and the queue starts clean.
   The booking goes on without them; the cart is swept before anything is paid or sent. */
function photoGiveUp(){
  PH=PH.filter(function(p){if(p.st!=='busy')return true;p.gone=true;if(p.stop)p.stop();if(p.src){URL.revokeObjectURL(p.src);p.src=''}return false});
  phQ=Promise.resolve();phMsg='A photo didn\u2019t upload. No problem: you can text it to us on '+PHONE+'.';
  photoKeep();photoDraw();sideDraw();
}
function photoKeep(){S.photos=PH.filter(function(p){return p.url}).map(function(p){return p.url});save()}
function photoDraw(){
  var box=$('ph');if(!box||!box.id)return;
  var demo=!onShop(),full=PH.length>=MAXPH;
  box.innerHTML='<label class="phb"'+(full?' hidden':'')+'><input class="sr" type="file" id="phf" accept="image/*" multiple>'+CAM+'<span><b>'+(PH.length?'Add another photo':'Add photos (optional)')+'</b><small>'+(demo?'Photos upload on the website':'Up to '+MAXPH+'. Sent to us as you add them.')+'</small></span></label>'
    +(PH.length?'<ul class="phg">'+PH.map(function(p,n){return'<li class="'+(p.st==='busy'?'busy':'')+'">'+(p.src?'<img src="'+esc(p.src)+'" alt="Your photo '+(n+1)+'">':'')+'<button type="button" data-ph="'+n+'" aria-label="Remove photo '+(n+1)+(p.st==='busy'?', still uploading':'')+'"><span>&times;</span></button></li>'}).join('')+'</ul>':'')
    +'<p class="key'+(phMsg?' warn':'')+'" id="phm" role="status">'+esc(phMsg||(PH.length?(photoBusy()?'Uploading\u2026':demo?PH.length+(PH.length===1?' photo':' photos')+' kept on this device only. Nothing is uploaded in this preview.':PH.length+(PH.length===1?' photo':' photos')+' added.'):''))+'</p>';
}
function photosPicked(list){
  if(finishing)return;
  var files=[].slice.call(list||[]).filter(function(f){return /^image\//.test(f.type)||/\.(jpe?g|png|heic|heif|webp)$/i.test(f.name)}),room=MAXPH-PH.length;
  phMsg=files.length>room?'Up to '+MAXPH+' photos here. You can text us any others on '+PHONE+'.':!files.length&&list&&list.length?'That file isn\u2019t a photo.':'';
  files.slice(0,Math.max(0,room)).forEach(function(f){
    var p={src:'',url:'',st:'busy'};PH.push(p);
    phQ=phQ.then(function(){return p.gone?0:shrink(f).then(function(b){
      if(p.gone)return;
      p.src=URL.createObjectURL(b);photoDraw();
      return shopReady().then(function(live){if(p.gone)return;if(!live){if(onShop())throw new Error('shop cart not answering');p.st='demo';return}return upload(b,p).then(function(u){p.url=u;p.st='ok'})});
    })}).catch(function(){p.st='fail'}).then(function(){
      if(p.st==='fail'||p.gone){var n=PH.indexOf(p);if(n>-1)PH.splice(n,1);if(p.src)URL.revokeObjectURL(p.src);if(p.st==='fail'&&!p.gone)phMsg='One photo didn\u2019t upload. No problem: you can text it to us on '+PHONE+'.'}
      photoKeep();photoDraw();sideDraw();
    });
  });
  photoDraw();
}
function photoRemove(n){
  var p=PH[n];if(!p)return;
  PH.splice(n,1);
  if(p.st==='busy'){p.gone=true;if(p.stop)p.stop()}else if(p.src&&p.src!==p.url)URL.revokeObjectURL(p.src);   // an upload still running is given up; if it lands anyway it is dropped
  phMsg='';photoKeep();photoDraw();sideDraw();
  var f=$('ph').querySelector('[data-ph="'+Math.min(n,PH.length-1)+'"]')||$('phf');if(f)f.focus({preventScroll:true});
}

function cal(){
  var y=+S.month.slice(0,4),m=+S.month.slice(5,7)-1,f=new Date(y,m,1),lead=(f.getDay()+6)%7,n=new Date(y,m+1,0).getDate(),t=P.todayIso(),out='';
  ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].forEach(function(d){out+='<i>'+d+'</i>'});for(var i=0;i<lead;i++)out+='<span></span>';
  for(var d=1;d<=n;d++){
    var iso=S.month+'-'+('0'+d).slice(-2),c=closed(iso),hol=P.isHoliday(iso),tr=tierFor(iso,dayTime(iso)),e=c||hol||!priced()?null:est(iso,dayTime(iso),tr),lab=c?'':hol?'Call':e?P.money(e.lo):'Ask';
    out+='<button type="button" class="day'+(hol?' h':tr==='express'?' x':'')+'" data-day="'+iso+'"'+(c?' disabled':'')+' aria-pressed="'+(S.date===iso)+'" aria-label="'+esc(P.fmtDate(iso))+(lab?', '+(hol?'call for a price':e?'from '+lab:'ask for a price'):', not available')+'"><b>'+d+'</b><span>'+lab+'</span></button>';
  }
  var last=P.addDays(t,120).slice(0,7);
  return'<div class="calh"><button type="button" data-m="-1" aria-label="Earlier month"'+(S.month<=t.slice(0,7)?' disabled':'')+'>&lsaquo;</button><b>'+f.toLocaleDateString('en-AU',{month:'long',year:'numeric'})+'</b><button type="button" data-m="1" aria-label="Later month"'+(S.month>=last?' disabled':'')+'>&rsaquo;</button></div><div class="cal">'+out+'</div>';
}
/* Six quick day buttons with the lowest estimate on each: today (or tomorrow once today is closed) and the five days after. */
function quickStart(){var t=P.todayIso();return closed(t)?P.addDays(t,1):t}
function inQuick(iso){var s=quickStart();return iso>=s&&iso<=P.addDays(s,5)}
function quickDates(){
  var start=quickStart(),out='';
  for(var i=0;i<6;i++){
    var iso=P.addDays(start,i),hol=P.isHoliday(iso),tr=tierFor(iso,dayTime(iso)),e=hol||!priced()?null:est(iso,dayTime(iso),tr),label=hol?'Call':e?P.money(e.lo):'Ask';
    out+='<button type="button" class="qday'+(hol?' h':!e?' q':tr==='express'?' x':'')+'" data-day="'+iso+'" aria-pressed="'+(S.date===iso)+'" aria-label="'+esc(P.fmtDate(iso))+(hol?', call for a price':e?', from '+label:', ask for a price')+'"><span class="qd-w">'+esc(P.fmtDate(iso).split(' ')[0])+'</span><span class="qd-d">'+esc(P.fmtDate(iso).split(' ').slice(1).join(' '))+'</span><b>'+label+'</b></button>';
  }
  return out;
}
/* The full calendar sits inside "Choose another date" and is only drawn while that is open. */
function renderCalendar(){var d=$('all-dates');if(d&&d.open)$('cal').innerHTML=cal()}
/* One man and oversize van is the service booked online. A job that needs more than that (S.crew 2: no one to help lift), or one
   we check first, is a request with nothing to pay. */
function serviceMini(){
  if(!priced())return'<div class="service-mini rq"><span class="service-mark" aria-hidden="true">'+(ICON.note||'')+'</span><div><b>Individual quote</b><small>Nothing to pay now. We check your job and text you the price.</small></div><button type="button" class="swap" data-crew="1" aria-label="Change back to one man and oversize van">Change</button></div>';
  if(assess().length)return'<div class="service-mini rq"><span class="service-mark" aria-hidden="true">'+(ICON.info||'')+'</span><div><b>We\u2019ll check this job first</b><small>Nothing to pay now. We text you the price.</small></div></div>';
  return'<div class="service-mini"><span class="service-mark" aria-hidden="true">'+(ICON.van||'')+'</span><div><b>One man &amp; oversize van</b><small>Furniture, appliances &amp; small moves</small></div></div>';
}
function when(){
  var t=P.todayIso(),lost=!!S.date&&closed(S.date);
  /* A day that has passed (a page left open overnight, an old draft) is never swapped for another one: no day is pressed until
     the customer taps one, and Continue waits for that. S.month stays set, which is how this differs from a first visit. */
  if(lost){S.date='';S.month=t.slice(0,7);S.tier='standard'}
  if(!S.date&&!S.month){S.date=P.defaultDate();while(P.isHoliday(S.date)||tierFor(S.date,'09:00')==='express')S.date=P.addDays(S.date,1);S.tier='standard'}
  if(!S.month||S.month<t.slice(0,7))S.month=(S.date||t).slice(0,7);
  /* a day picked outside the six quick ones (or lost) shows in the full calendar, so that opens by itself */
  var wide=lost||(!!S.date&&!inQuick(S.date));
  main.innerHTML='<h1 tabindex="-1">Choose your date and price</h1><p class="sub">Pick a day and a service. All prices are estimates.</p>'
    +'<div class="card date-card" id="dates"><h2>Preferred date</h2><div class="quick-days" id="quick"></div><details class="all-dates" id="all-dates"'+(wide?' open':'')+'><summary>Choose another date</summary><div id="cal"></div></details><p class="key">'+(priced()?'Each day shows the lowest estimate. Weekends use the Express rate.':'Pick a day and we\u2019ll text you the price.')+' Public holidays: call us on <a href="tel:+61469717535">0469 717 535</a>.</p></div>'+serviceMini()+'<div class="card" id="pick"></div>'+(priced()?included():'');
  $('all-dates').addEventListener('toggle',renderCalendar);
  days();
  if(lost)err('That day is no longer available. Please pick a day again.');
}
function days(){
  $('quick').innerHTML=quickDates();
  renderCalendar();
  pick();
}
function pick(){
  if(!S.date){$('pick').innerHTML='<h2>Pick a day</h2><p class="sub" style="margin:0">Tap a day above to see your price.</p>';change();return}
  var A=P.availability({date:S.date,time:S.time}),h=P.isHoliday(S.date),times='';
  if(A.expressOnly)S.tier='express';
  for(var x=7*60;x<=18*60;x+=30){var t=('0'+Math.floor(x/60)).slice(-2)+':'+('0'+x%60).slice(-2);if(S.date===P.todayIso()&&t<P.defaultTime())continue;times+='<option value="'+t+'"'+(t===S.time?' selected':'')+'>'+P.clockWord(t)+(P.inStandardHours(t)?'':' (Express rate)')+'</option>'}
  var out='<h2>'+esc(P.fmtDate(S.date))+'</h2><div class="fld"><label class="f" for="time">Preferred start time</label><select class="in" id="time">'+times+'</select></div>',e=now(),W=assess();
  if(h)out+='<div class="note">This is a public holiday, so there is no online price. Send your request and we\u2019ll text you, or call 0469 717 535.</div>';
  else if(!priced()||!e)out+='<div class="note">Send your request. We\u2019ll check the job and text you the price.</div>';
  else{
    if(W.length)out+='<div class="note chk"><b>These prices are a guide for your job.</b> We need a closer look at '+esc(assessSay(W))+' first, so there\u2019s nothing to pay online. Send your request and we\u2019ll text you a price.</div>';
    var T=[['standard','Standard','Weekdays, '+P.hoursWords()],['vip','VIP','Within '+R.vipWindowHours+' hours of your start time'],['express','Express','As soon as possible, weekends and after hours']].filter(function(q){return A[q[0]]});
    out+='<div class="speed" role="radiogroup" aria-label="Speed">'+T.map(function(q){var quote=est(S.date,S.time,q[0]);return'<label class="tier-card tier-'+q[0]+'"><input type="radio" name="tier" value="'+q[0]+'"'+(S.tier===q[0]?' checked':'')+'><span class="tier-info"><b>'+q[1]+'</b><small>'+q[2]+'</small></span><span class="tier-price"><small>'+(W.length?'Guide':'Estimate')+'</small><strong>'+range(quote)+'</strong></span><small class="tier-rate"><span class="tr-w"><span>'+P.money(quote.first)+' first '+R.includedMinutes+' min</span><span><i> \u00b7 </i>'+P.money(quote.per30)+' per extra '+R.blockMinutes+' min</span></span></small></label>'}).join('')+'</div>';
    out+='<ul class="lines estimate-notes"><li>Charged by time: each extra '+R.blockMinutes+' minutes or part of it.</li><li>About '+dur(e.loMin)+' to '+dur(e.hiMin)+' for your job</li><li>Tolls are included</li><li>The final price depends on the time it takes. We confirm by text.</li></ul>';
  }
  $('pick').innerHTML=out;change();
}
/* Owner, 25 Dec 2026: say what they are booking, and ONE notice with one tick before paying (help to lift, we may call, terms). No damage wording, and never a person's name on the form. */
var TERMS='https://www.titanexpress.com.au/pages/terms-and-conditions',HELP='Customer will have someone to help at pickup and delivery';
var LIFT='<svg class="lift" viewBox="0 0 200 84" width="200" height="84" aria-hidden="true" focusable="false"><g fill="var(--badge)"><circle cx="38" cy="13" r="10"/><circle cx="162" cy="13" r="10"/></g><g fill="none" stroke="var(--badge)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"><path d="M36 32v24M36 34l24 12M36 56l-9 22M36 56l11 22M164 32v24M164 34l-24 12M164 56l9 22M164 56l-11 22"/></g><rect x="62" y="24" width="76" height="34" rx="6" fill="var(--sky-300)" stroke="var(--blue)" stroke-width="2.5"/><path d="M62 41h76" stroke="var(--blue)" stroke-width="2.5"/><circle cx="100" cy="41" r="4.5" fill="var(--spark)"/></svg>';
function included(){return'<div class="card svc"><p class="eye">What you\u2019re booking</p><h2>One professional, trained removalist</h2><ul class="ticks"><li>5 years of moving experience</li><li>All the gear, including trolleys</li><li>Protective blankets and cling wrap</li><li>Oversize van</li></ul></div>'}
function notice(){
  var one=S.crew===1,H=heavy(),h=uniq(H.map(function(i){return lower(baseName(i))})),A=assess();
  return'<div class="card stop" id="stop">'+(A.length?'<p class="chk"><b>We\u2019ll check '+esc(assessSay(A))+' before we give you a price.</b> There\u2019s nothing to pay now. Send your request and we\u2019ll text you a price.</p>':'')
    +(one?LIFT+'<h2>Heavy and awkward jobs may need help</h2><p>One removalist can\u2019t lift heavy or awkward items alone. '+(h.length?'<b>Your '+esc(andList(h))+' may need help to lift.</b> ':'')+'Please have someone able to help at pickup and at delivery. If there\u2019s no one and it isn\u2019t safe to move, the job may not go ahead and a cancellation fee may apply.</p><button type="button" class="swap" data-two="1">No one to help? Ask for an individual quote</button>':'<h2>Before you send</h2><p>You asked for an individual quote. There\u2019s nothing to pay now.</p>')
    +'<p>If we need more details to give you an accurate price, we\u2019ll call you from 0469\u00a0717\u00a0535.</p><p>See our <a href="'+TERMS+'" target="_blank" rel="noopener">Terms and Conditions</a>.</p><label class="agree"><input type="checkbox" id="ok"'+(S.ok?' checked':'')+'><span>I understand and accept these terms.</span></label></div>';
}
function feeCard(){var e=now();if(!e)return'';return'<div class="card fee"><h2>What you pay</h2><dl><dt>Booking fee now</dt><dd>'+P.money(FEE.amount)+'</dd><dt>Rest on the day, about</dt><dd>'+left(e)+'</dd><dt>Estimated total</dt><dd>'+range(e)+'</dd></dl><p class="key">We\u2019ll text you to confirm the time. If we can\u2019t do it, you get the '+P.money(FEE.amount)+' back in full.</p></div>'}
function details(){
  function f(id,l,type,extra){return'<div class="fld"><label class="f" for="'+id+'">'+l+'</label><input class="in" id="'+id+'" type="'+type+'" value="'+esc(S[id])+'" '+(extra||'')+'></div>'}
  var ok=payable();
  main.innerHTML='<h1 tabindex="-1">Your details</h1><p class="sub">'+(ok?payWords():'Nothing to pay now. We check the job and text you a price.')+'</p>'+(ok?feeCard():'')+'<div class="card fields">'+f('name','Name','text','autocomplete="name"')+f('phone','Mobile','tel','autocomplete="tel" inputmode="tel"')+f('email','Email','email','autocomplete="email" inputmode="email"')+'</div><div class="card fields">'+f('aa','Pickup street address (optional)','text','autocomplete="off"')+f('ab','Delivery street address (optional)','text','autocomplete="off"')+'<div class="fld"><label class="f" for="notes">Anything we should know? (optional)</label><textarea class="in" id="notes" rows="3" placeholder="Tight hallway, parking, extra stop">'+esc(S.notes)+'</textarea></div></div>'+notice();
  ['name','phone','email','aa','ab','notes'].forEach(function(i){$(i).addEventListener('input',function(){S[i]=this.value;this.classList.remove('bad');save()})});
  $('ok').addEventListener('change',function(){S.ok=this.checked;$('stop').classList.remove('bad');if(S.ok)err('');save()});
}
/* Step 4 only: one slim bar that stays at the top of the screen while the details are filled in. It is not a live region, and it
   is rewritten only when its words change (typing in the form never touches it), so a screen reader does not read it again and
   again. Line 1: suburbs, day and time. Line 2: what is paid now and the rest on the day, or that nothing is paid now. */
var sumWas='';
function sumDraw(){
  var el=$('sum');if(!el)return;
  if(S.step!==4||dead||!S.a||!S.b){el.hidden=true;return}
  var e=now(),ok=payable();
  var h='<p class="sum-1"><span class="sum-rt">'+esc(S.a.s)+' \u2192 '+esc(S.b.s)+'</span><span class="sum-dt"> \u00b7 '+(S.date?esc(P.fmtDate(S.date))+', '+P.clockWord(S.time):'day not picked')+'</span></p>'
    +'<p class="sum-2"><span class="sum-w">'+(ok?'<span><b>'+P.money(FEE.amount)+' booking fee now</b></span><span><i> \u00b7 </i>rest on the day about '+left(e)+'</span>':'<span>Nothing to pay now. We text you the price.</span>')+'</span></p>';
  if(h!==sumWas||!el.firstChild){el.innerHTML=h;sumWas=h}
  el.hidden=false;
}
/* The job summary folds away: open on a wide screen, closed on a phone until it is tapped (the choice is then kept). The map is
   drawn only while it is open, and the drawn map is kept and put back for as long as the route is the same. */
var mapKey='',mapNode=null,summaryOpen=null;
function sideDraw(){
  var e=now(),k=km(),A=assess(),L=load(),old=side.querySelector('details');
  if(old)summaryOpen=!!old.open;
  var expanded=summaryOpen===null?!(window.matchMedia&&matchMedia('(max-width: 820px)').matches):summaryOpen;
  var title=S.a&&S.b?esc(S.a.s)+' \u2192 '+esc(S.b.s):'Your move',h='<dl>';
  h+='<dt>Route</dt><dd>'+(S.a?esc(S.a.s)+', '+floorName(S.fa).toLowerCase():'Pickup not set')+'<br>'+(S.b?esc(S.b.s)+', '+floorName(S.fb).toLowerCase():'Delivery not set')+(k!=null?'<br>'+P.distanceWords(k):'')+'</dd>';
  if(S.items.length)h+='<dt>Items</dt><dd>'+S.items.map(function(i){return i.qty+' &times; '+esc(itemName(i))}).join('<br>')+'</dd><dt>Your load</dt><dd>'+L.text+'<br>'+esc(loadWords(L))+vanBar(L)+'</dd>';
  if(A.length)h+='<dt>We\u2019ll check first</dt><dd>'+esc(assessSay(A).replace(/^./,function(c){return c.toUpperCase()}))+'. We\u2019ll text you a price.</dd>';
  if(PH.length)h+='<dt>Photos</dt><dd>'+PH.length+(onShop()?' added':' in this preview')+'</dd>';
  if(S.step>2)h+='<dt>Day</dt><dd>'+(S.date?esc(P.fmtDate(S.date))+', '+P.clockWord(S.time):'Not picked yet')+'<br>'+(S.crew===2?'Individual quote':'One man &amp; oversize van')+'</dd>';
  if(e&&S.step>2)h+='<dt>'+(A.length?'Guide price':'Estimated total')+'</dt><dd><p class="big">'+range(e)+'</p></dd>';
  side.innerHTML='<details class="card job-summary"'+(expanded?' open':'')+'><summary><span>'+title+'</span><small>Job summary</small></summary><div class="job-body"><div class="map" id="map"></div>'+h+'</dl></div></details>';
  var detail=side.querySelector('details'),slot=$('map'),key=k==null?'':JSON.stringify([S.a.la,S.a.lo,S.a.s,S.b.la,S.b.lo,S.b.s,k]);
  if(!detail||!slot)return;
  if(key&&key===mapKey&&mapNode&&mapNode.hasChildNodes()){slot.replaceWith(mapNode);slot=mapNode}
  else{mapKey=key;mapNode=slot}
  function draw(){if(key&&detail.open&&window.TitanMap&&!slot.hasChildNodes())try{TitanMap.render(slot,{from:{lat:S.a.la,lon:S.a.lo,label:S.a.s},to:{lat:S.b.la,lon:S.b.lo,label:S.b.s},km:k,minutes:P.driveMinutes(k),mode:'auto'})}catch(x){}}
  detail.addEventListener('toggle',function(){summaryOpen=detail.open;draw()});draw();
}
function change(){
  save();sideDraw();tray();sumDraw();var e=now(),ok=payable(),L=load(),ld=$('ld');
  $('price').innerHTML=S.step>2?(!S.date?'<b>Pick a day</b><span>Your price shows here</span>':e&&(ok||S.step===3)?'<b>'+range(e)+'</b><span>'+(ok?'Estimated total \u00b7 AUD':'Guide only. We\u2019ll confirm')+'</span>':'<b>We\u2019ll text your price</b><span>Nothing to pay now</span>'):'';
  $('price').hidden=S.step<3;
  /* the small load copy in the bar only when something is measured: "Not measured yet" squeezed the button onto two lines */
  if(ld){ld.hidden=S.step!==2||!S.items.length||!L.known;ld.innerHTML=ld.hidden?'':'<span>Your load</span><b>'+L.text+'</b>'+vanBar(L)}
  $('back').hidden=S.step===1;$('go').textContent=['Choose items','See dates & prices','Continue to details',ok?payLabel():'Request booking'][S.step-1];
}
/* The message sits in the bottom bar, right above the button that was just pressed, so it is on screen on every step and at
   every scroll position. The control it is about is also brought into view. */
function err(t){var e=$('err');e.textContent=t;e.hidden=!t;if(t){e.setAttribute('tabindex','-1');if(e.scrollIntoView)e.scrollIntoView({block:'nearest'})}}
function see(el){if(el&&el.scrollIntoView)el.scrollIntoView({block:'start',behavior:'auto'})}
function valid(){
  if(S.step===1){var m=!S.a?'a':!S.b?'b':'';if(m){$(m).classList.add('bad');$(m).focus();return err('Choose a '+(m==='a'?'pickup':'delivery')+' suburb from the list. We work within Sydney.')||0}}
  if(S.step===2&&!S.items.length){$('find').focus();return err('Add at least one item to see your price.')||0}
  if(S.step===3&&!S.date){see($('dates'));return err('Pick a day to go on.')||0}
  if(S.step===4){
    /* a page left open overnight: the day has to be picked again before anything is paid or sent (when() says so and presses no day) */
    if(!S.date||closed(S.date)){S.step=3;show(1);see($('dates'));if(!$('err').textContent)err('Pick a day to go on.');return 0}
    var b=!S.name.trim()?['name','Add your name.']:!P.phoneOk(S.phone)?['phone','Check your mobile number.']:!P.emailOk(S.email)?['email','Check your email address.']:!S.ok?['ok','Please read the notice and tick the box to go on.']:0;if(b){$(b[0]==='ok'?'stop':b[0]).classList.add('bad');$(b[0]).focus();return err(b[1])||0}
  }
  err('');return 1;
}
function show(focus){
  closeSheet(true);
  /* the step is on <body> for the styles; on step 4 the page keeps room at the top for the booking summary that stays there */
  try{document.body.dataset.bookingStep=S.step;document.documentElement.style.setProperty('--top-space',S.step===4?'84px':'12px')}catch(x){}
  if(S.step<4)S.ok=false;
  main.style.minHeight='';
  err('');[where,what,when,details][S.step-1]();
  var cameBack=show.was>S.step;show.was=S.step;   // look only: which way the van drives in
  $('steps').innerHTML=['Route','Items','Date & price','Details'].map(function(t,i){return'<li class="'+(i+1===S.step?'on'+(cameBack?' bk':''):i+1<S.step?'done':'')+'"><button type="button" data-s="'+(i+1)+'"'+(i+1>=S.step?' disabled':'')+(i+1===S.step?' aria-current="step"':'')+'><span class="step-dot" aria-hidden="true">'+(i+1===S.step?RUNVAN:i+1<S.step?(ICON.check||'\u2713'):i+1)+'</span><span>'+t.replace('&','&amp;')+(i+1<S.step?'<span class="sr">, done</span>':'')+'</span></button></li>'}).join('');
  change();if(focus){scrollTo(0,0);main.querySelector('h1').focus({preventScroll:true})}
}
function finish(){
  var e=now(),ok=payable();
  if(onShop()&&$('tib-form'))return shopFinish();
  sent=true;dead=true;$('nav').hidden=true;$('steps').hidden=true;side.hidden=true;sumDraw();
  main.className='fin';main.innerHTML='<h1 tabindex="-1">Thanks '+esc(S.name.trim().split(' ')[0])+''+(ok?', one last step':', this is what the customer will see')+'</h1><div class="note" style="margin:0 0 14px"><b>This is a draft.</b> Nothing was sent and nothing is booked.'+(ok?' The button below opens your real checkout, so a card entered there is really charged.':'')+'</div><div class="card"><h2>'+esc(S.a.s)+' to '+esc(S.b.s)+'</h2>'+(ok?'<p class="big">'+range(e)+'</p>':'<p class="big">We\u2019ll text your price</p>')+'<ul class="lines"><li>'+esc(P.fmtDate(S.date))+', around '+P.clockWord(S.time)+'</li><li>'+S.items.map(function(i){return i.qty+' &times; '+esc(itemName(i))}).join(', ')+'</li><li>'+(S.crew===2?'Individual quote':'One man and oversize van')+'</li><li>We\u2019ll text '+esc(S.phone)+' to confirm</li></ul></div>'+(ok?feeCard()+'<a class="paybtn" target="_blank" rel="noopener" href="'+esc(payLink())+'">'+payLabel()+'</a>':'')+'<button class="swap" type="button" id="again">Start again</button>';
  try{sessionStorage.removeItem(KEY)}catch(x){}$('again').onclick=function(){location.reload()};scrollTo(0,0);main.querySelector('h1').focus({preventScroll:true});
}
main.addEventListener('click',function(ev){
  var b=ev.target.closest('button');if(!b)return;var d=b.dataset;
  if(d.c){
    open=open===d.c?'':d.c;cats();var c=$('cats').querySelector('[data-c="'+d.c+'"]');
    if(c){
      c.focus({preventScroll:true});
      /* its rows open below the button: if the bottom bar (and the chips above it) would hide them, bring the group up */
      var o=c.nextElementSibling,low=$('nav').getBoundingClientRect().top-($('tray').hidden?0:$('tray').offsetHeight);
      if(open&&o&&o.classList.contains('opts')&&o.getBoundingClientRect().top+120>low)c.scrollIntoView({block:'start',behavior:calm()?'auto':'smooth'});
    }
  }
  else if(d.k)choose(d.k,b);
  else if(d.own){var q=query.trim().slice(0,60);if(!q)return;add('other',q,$('find'));query=$('find').value='';err('');cats();mine();change();$('find').focus()}
  else if(d.ph)photoRemove(+d.ph);
  else if(d.n){var i=S.items[+d.n];if(!i)return;i.qty+=+d.d;if(i.qty<1)S.items.splice(+d.n,1);else if(+d.d>0)bumped(i,b);mine();change();var z=i.qty<1?null:$('mine').querySelector('[data-n="'+d.n+'"][data-d="'+d.d+'"]');(z||$('mine').querySelector('h2')).focus({preventScroll:true})}
  else if(d.crew){S.crew=+d.crew===2?2:1;when();var h1=main.querySelector('h1');h1&&h1.focus({preventScroll:true})}
  else if(d.two){S.crew=2;S.step=3;show(1)}
  else if(d.m){var x=new Date(+S.month.slice(0,4),+S.month.slice(5,7)-1+ +d.m,1);S.month=x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2);days();var nm=$('cal').querySelector('[data-m="'+d.m+'"]');if(nm&&nm.disabled)nm=$('cal').querySelector('[data-m]:not(:disabled)');nm&&nm.focus({preventScroll:true})}
  else if(d.day){var grp=b.closest('#quick')?'quick':'cal';err('');S.date=d.day;if(d.day===P.todayIso()&&S.time<P.defaultTime())S.time=P.defaultTime();S.tier=tierFor(d.day,S.time);days();var q2=$(grp).querySelector('[data-day="'+d.day+'"]');q2&&q2.focus({preventScroll:true})}
});
main.addEventListener('change',function(ev){
  if(ev.target.id==='phf'){photosPicked(ev.target.files);ev.target.value=''}
  if(ev.target.id==='time'){S.time=ev.target.value;S.tier=tierFor(S.date,S.time);pick();$('time').focus()}
  if(ev.target.name==='tier'){S.tier=ev.target.value;pick();var r=main.querySelector('[name=tier]:checked');r&&r.focus()}
});
/* A field that takes the focus is brought fully between the booking summary at the top (step 4) and the bottom bar. The browser
   itself only makes sure the line being typed is on screen, which can leave the rest of a tall box under a bar. */
function inView(el){
  if(!el||!el.getBoundingClientRect||el.id==='find')return;
  var r=el.getBoundingClientRect(),s=$('sum'),nav=$('nav'),tr=$('tray');
  var top=s&&!s.hidden&&window.getComputedStyle&&getComputedStyle(s).position==='sticky'?Math.max(8,s.getBoundingClientRect().bottom+8):8;
  var low=(nav.hidden?innerHeight:nav.getBoundingClientRect().top-(tr.hidden?0:tr.offsetHeight))-8;
  if(r.bottom>low&&r.height<=low-top)scrollBy(0,r.bottom-low);else if(r.top<top||r.bottom>low)scrollBy(0,r.top-top);
}
main.addEventListener('focusin',function(e){var t=e.target;if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))setTimeout(function(){if(document.activeElement===t)inView(t)},0)});
$('tray').addEventListener('click',function(e){if(e.target.closest('.chip')&&$('mine'))$('mine').scrollIntoView({behavior:calm()?'auto':'smooth',block:'center'})});
$('steps').addEventListener('click',function(e){var b=e.target.closest('button');if(b&&!b.disabled&&!finishing){S.step=+b.dataset.s;show(1)}});
$('back').onclick=function(){if(finishing)return;S.step--;show(1)};
$('go').onclick=function(){if(finishing||!valid())return;if(S.step===4)return finish();S.step++;show(1)};
if(S.step>1&&(!S.a||!S.b))S.step=1;if(S.step>2&&!S.items.length)S.step=2;if(S.step>3&&(!S.date||closed(S.date)))S.step=3;
if(!(onShop()&&returned())){show();afterCheckout()}
/* The bottom bar changes height (price row, message, chips above it): the page keeps exactly that much room under its content. */
if(window.ResizeObserver)try{var footerObserver=new ResizeObserver(function(){
  var nav=$('nav'),t=$('tray'),h=nav.hidden?0:nav.getBoundingClientRect().height+(!t.hidden?t.getBoundingClientRect().height:0);
  document.documentElement.style.setProperty('--footer-space',Math.ceil(h+24)+'px');
});footerObserver.observe($('nav'));footerObserver.observe($('tray'))}catch(x){}
window.addEventListener('pageshow',function(e){if(e.persisted&&!dead){finishing=false;$('go').disabled=false;change();afterCheckout()}});
/* redraw: the map pictures have arrived (they load after the form on the shop), so the kept map is drawn again */
window.__titan={S:S,est:est,now:now,payable:payable,assess:assess,load:load,booking:booking,payLink:payLink,pay:pay,prefill:prefill,clean:clean,sweep:sweep,photos:function(){return PH},photosIdle:photosIdle,fee:{variant:FEE.variant,amount:FEE.amount,oldVariant:OLD_FEE_VARIANT},shown:SHOWN.slice(),redraw:function(){mapKey='';mapNode=null;if(!side.hidden)sideDraw()}};
})();
