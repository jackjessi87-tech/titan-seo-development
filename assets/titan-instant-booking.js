/* Titan Express booking journey. Isolated from current TX/TQ forms. Uses draft pricing, no payment. */
(function(){
  'use strict';
  var E=window.TitanBookingPricing;if(!E)return;
  var suburbs=window.TitanBookingSuburbs||[];
  var steps=['Route','Items','Date','Your quote'];
  var categories=[['sofas','Sofas & lounges','sofa'],['wardrobes','Cabinets & wardrobes','wardrobe'],['boxes','Boxes & bags','box'],['beds','Beds & mattresses','bed'],['tables','Tables & desks','dining'],['electronics','TV & electronics','tv'],['appliances','Appliances','fridge'],['chairs','Chairs','chair'],['living','Living accessories','mirror'],['office','Office','filing'],['outdoor','Outdoor','bbq'],['special','Special items','other']];
  var speedNames={standard:'Standard',vip:'Priority / VIP',express:'Express'};
  var speedDesc={standard:'Weekdays · 7:30 am–4 pm',vip:'Weekday 4-hour window',express:'Urgent, weekends & after-hours'};
  var DEPOSIT=99;
  function remaining(total){return Math.max(0,Math.round((total-DEPOSIT)*100)/100);}
  var money=function(n){return new Intl.NumberFormat('en-AU',{style:'currency',currency:'AUD',minimumFractionDigits:2,maximumFractionDigits:2}).format(n);};
  var compact=function(n){return '$'+n.toLocaleString('en-AU',{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2});};
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function icon(k){var set=window.TITAN_ICONS||{};return '<svg viewBox="0 0 64 64" aria-hidden="true">'+(set[k]||set.other||'<rect x="12" y="12" width="40" height="40" rx="6" class="f"/><path d="M12 24h40M32 12v12" class="s"/>')+'</svg>';}
  function today(){var o={};new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Sydney',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).forEach(function(p){o[p.type]=p.value;});return o.year+'-'+o.month+'-'+o.day;}
  function labelDate(d){return d?new Date(d+'T12:00:00Z').toLocaleDateString('en-AU',{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}):'Not selected';}
  function init(root){
    if(root.dataset.tibReady)return;root.dataset.tibReady='1';
    var app=root.querySelector('[data-tib-app]'),form=app&&app.closest('form');if(!app||!form)return;
    var raw={};try{raw=JSON.parse(root.querySelector('[data-tib-config]').textContent);}catch(e){}
    var cfg=E.rateConfig(raw),checkoutEnabled=cfg.demo&&raw.shopifyCheckout===true,checkoutBusy=false,phone=raw.phone||'0469 717 535',tel=esc(phone.replace(/[^+0-9]/g,''));
    var dateRef=today(),month=new Date(dateRef.slice(0,7)+'-01T12:00:00Z'),ref='TX-'+(window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID().replace(/-/g,'').slice(0,12):Math.random().toString(36).slice(2,14)).toUpperCase();
    var S={items:Object.create(null),cat:'popular',step:0,max:0,places:{pickup:null,stop:null,delivery:null},extra:false,manualKm:false,date:'',speed:'standard',preferredSpeed:'standard',month:month};
    var floorOptions='<option value="0">Ground level</option><option value="-1">Basement</option>'+[1,2,3,4,5,6].map(function(n){return'<option value="'+n+'">Level '+n+'</option>';}).join('')+'<option value="7">Above level 6</option>';
    function locationBlock(k,name,letter){
      return '<div class="tib-route-block" data-location="'+k+'"><h3><span class="tib-dot">'+letter+'</span>'+name+'</h3>'+
      '<label class="tib-field tib-autocomplete">Suburb or postcode<input data-place="'+k+'" data-v="'+k+'" autocomplete="off" placeholder="Start typing a suburb or postcode" aria-autocomplete="list" aria-expanded="false"><div class="tib-suggestions" data-suggestions="'+k+'" hidden></div></label>'+
      '<details class="tib-access"><summary><span>Address & access details</span><small data-access-label="'+k+'">Ground level · no stairs</small></summary><div class="tib-access-body"><label class="tib-field">Street address / unit (optional for estimate)<input data-v="'+k+'Street" autocomplete="off" placeholder="Street number, street and unit"></label>'+
      '<div class="tib-two"><label class="tib-field">Property type<select data-v="'+k+'Property"><option>House</option><option>Apartment / unit</option><option>Shop / office</option><option>Warehouse</option><option>Other</option></select></label><label class="tib-field">Floor<select data-v="'+k+'Floor">'+floorOptions+'</select></label></div>'+
      '<div class="tib-two"><label class="tib-check"><input type="checkbox" data-v="'+k+'Lift"> Suitable lift available</label><label class="tib-field">Flights of stairs<input data-v="'+k+'Stairs" inputmode="numeric" type="number" min="0" max="30" value="0"></label></div>'+
      '<label class="tib-check"><input type="checkbox" data-v="'+k+'Long"> Parking is over 30 metres away / difficult access</label></div></details></div>';
    }
    function contact(label,name,ph,type,ac){return '<label class="tib-field">'+label+'<input name="contact['+name+']" data-v="'+name+'" type="'+type+'" placeholder="'+ph+'" autocomplete="'+ac+'"></label>';}
    function rateNotice(){
      return '<section class="tib-rate-explainer" aria-label="How half-hour pricing works"><h3>How pricing works</h3><p>One man &amp; van · minimum charge is the first 30 minutes. Any additional time is charged in 30-minute blocks.</p><div class="tib-rate-table"><div class="tib-rate-table-head"><span>Delivery option</span><span>First 30 min</span><span>Every extra 30 min</span></div>'+['standard','vip','express'].map(function(k){return '<div class="tib-rate-table-row"><strong>'+esc(speedNames[k])+'</strong><b>'+compact(cfg[k+'First']/100)+'</b><b>'+compact(cfg[k+'Block']/100)+'</b></div>';}).join('')+'</div><p class="tib-rate-fineprint">All prices are in AUD and estimates only. Titan will confirm the final quote and availability. Public holidays require a call.</p></section>';
    }
    app.innerHTML='<div class="tib-wrap"><header class="tib-head"><div class="tib-headcopy"><span class="tib-brand"><span class="tib-brand-mark" aria-hidden="true">T</span><span>TITAN <b>EXPRESS</b></span></span><h1>Get a moving quote</h1></div><div class="tib-head-meta"><a class="tib-help" href="tel:'+tel+'"><span>Need help?</span><strong>'+esc(phone)+'</strong></a></div></header>'+
      (cfg.demo?'<div class="tib-demo"><strong>Booking estimate</strong> · '+(checkoutEnabled?'Real $99 deposit via Shopify · subject to confirmation':'Preview mode · No real bookings or payments')+'</div>':'')+
      '<ol class="tib-steps" aria-label="Booking progress">'+steps.map(function(t,i){return'<li><button data-step-link="'+i+'" type="button" '+(i?'disabled':'aria-current="step"')+'><span>'+(i+1)+'</span><span>'+t+'</span></button></li>';}).join('')+'</ol>'+
      '<div class="tib-grid"><div class="tib-main">'+
      '<section class="tib-pane" data-pane="0"><div class="tib-intro"><h2 tabindex="-1">Where are we moving?</h2><p class="tib-muted">Select your pickup and delivery locations.</p></div>'+
      '<div class="tib-service-confirm"><img src="'+esc(raw.vanImage||'titan-booking-van.webp')+'" alt="Illustration of a mover beside a white delivery van" width="693" height="520"><div><span class="tib-service-kicker">YOUR SERVICE</span><h3>One man &amp; van</h3><p>Furniture, appliances and small moves</p></div><span class="tib-service-tick" aria-label="Selected">✓</span></div>'+
      '<div class="tib-route-tools"><h3>Pickup and delivery</h3><button type="button" class="tib-text-btn" data-swap>Swap locations</button></div><div class="tib-route-stack">'+locationBlock('pickup','Pickup from','A')+'<div data-extra-wrap hidden>'+locationBlock('stop','Additional stop','B')+'</div>'+locationBlock('delivery','Deliver to','B')+'<button type="button" class="tib-secondary tib-add-stop" data-extra>+ Add a stop</button></div>'+
      '<details class="tib-distance-card tib-route-details" data-distance-details><summary><strong>Estimated road distance</strong><span data-km-label>Choose locations</span></summary><div class="tib-distance-body"><div class="tib-route-graphic" data-route-graphic></div><div class="tib-distance"><label class="tib-field">Approximate driving distance (km)<input data-v="km" type="number" min="0" max="5000" step="0.1" placeholder="Calculated from selected suburbs"></label><a data-map-link href="https://www.google.com/maps/dir/" target="_blank" rel="noopener noreferrer">Check route in Maps</a></div><p class="tib-muted" data-distance-note>Choose suburbs to calculate an approximate route. Street routing is not connected yet.</p></div></details></section>'+
      '<section class="tib-pane" data-pane="1" hidden><div class="tib-intro"><h2 tabindex="-1">What are you moving?</h2><p class="tib-muted">Tap + to add your items.</p></div>'+
      '<label class="tib-field">Search furniture and appliances<input class="tib-search" data-search type="search" placeholder="Try washing machine, queen mattress or sofa"></label>'+
      '<div class="tib-category-grid" aria-label="Popular furniture categories">'+categories.slice(0,8).map(function(c){return'<button type="button" class="tib-category" data-cat="'+c[0]+'" aria-pressed="false">'+icon(c[2])+'<span>'+c[1]+'</span></button>';}).join('')+'</div>'+
      '<div class="tib-chips"><button type="button" data-cat="popular" aria-pressed="true">Popular items</button><button type="button" data-cat="selected" aria-pressed="false" data-selected-tab>My items (0)</button><button type="button" data-cat="all" aria-pressed="false">All '+E.catalog.length+' types</button>'+categories.slice(8).map(function(c){return'<button type="button" data-cat="'+c[0]+'" aria-pressed="false">'+c[1]+'</button>';}).join('')+'<button type="button" data-custom>+ Add own item</button></div>'+
      '<div class="tib-inventory-head"><h3 data-catalog-heading>Popular items</h3><span data-inventory-count>0 selected</span></div><div class="tib-inventory" data-inventory></div>'+
      '<label class="tib-field" data-custom-field hidden>Describe your custom items and dimensions<textarea data-v="customNotes" placeholder="e.g. 1 marble table, 160 × 90 cm, approx. 120 kg"></textarea></label>'+
      '<div class="tib-two"><label class="tib-check"><input type="checkbox" data-v="special"> Very heavy / fragile / oversized items</label><label class="tib-check"><input type="checkbox" data-v="assembly"> Dismantling or reassembly needed</label></div></section>'+
      '<section class="tib-pane" data-pane="2" hidden><div class="tib-intro"><h2 tabindex="-1">When are we moving?</h2><p class="tib-muted">Compare prices for one man &amp; van, then choose your date.</p></div>'+
      '<div class="tib-assistance-alert" data-help-wrap hidden><div class="tib-assistance-alert-head"><span class="tib-safety-small">'+icon('handling')+'</span><div><strong>Loading assistance needed</strong><p>Some selected items may be awkward or too heavy for one mover. For safe handling, suitable assistance is needed at every pickup and delivery where these items are moved.</p></div></div><label class="tib-check"><input type="checkbox" data-v="help"> I can arrange suitable assistance at all relevant locations.</label><small>If assistance is unavailable, continue to request an individual quote instead of an online estimate.</small></div>'+
      '<div data-date-options><div class="tib-date-head"><h3 data-date-heading>Preferred start time</h3></div><div class="tib-field"><select data-v="time" aria-label="Preferred start time">'+['07:00','07:30','08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00'].map(function(t){var a=t.split(':'),h=+a[0];return'<option value="'+t+'" '+(t==='09:00'?'selected':'')+'>'+((h+11)%12+1)+':'+a[1]+' '+(h<12?'am':'pm')+'</option>';}).join('')+'</select></div></div>'+
      '<div class="tib-date-head tib-price-card-heading"><h3>Compare delivery options</h3><span data-card-caption>Estimated AUD</span></div><div class="tib-date-price-grid" data-date-speeds></div>'+rateNotice()+'<div class="tib-estimate-assumption" data-estimate-assumption hidden></div>'+
      '<div class="tib-date-head"><h3>Choose a preferred date</h3><span>Estimated AUD</span></div><div class="tib-quick-dates" data-quick-dates aria-label="Upcoming dates"></div><details class="tib-month-details" data-month-details><summary>Choose another date</summary><div class="tib-cal-wrap"><div class="tib-cal-head"><button class="tib-secondary tib-cal-button" type="button" data-month="-1" aria-label="Previous month">‹</button><h3 data-month-label></h3><button class="tib-secondary tib-cal-button" type="button" data-month="1" aria-label="Next month">›</button></div><div class="tib-cal-grid" data-calendar></div></div></details><p class="tib-muted" data-date-price-note>Dates show your selected option estimate. Express applies where needed.</p>'+
      '<div class="tib-notice" data-calendar-note hidden></div></section>'+
      '<section class="tib-pane" data-pane="3" hidden><div class="tib-intro"><h2 tabindex="-1">Your moving estimate</h2><p class="tib-muted">One man &amp; van · choose your delivery option.</p></div><div data-final-options><div class="tib-speed-grid" data-speeds></div></div><div class="tib-review-total" data-review></div><section class="tib-payment-plan" data-payment-plan aria-label="Payment breakdown"></section><div class="tib-review-edits"><button type="button" class="tib-text-btn" data-edit="0">Edit route</button><button type="button" class="tib-text-btn" data-edit="1">Edit items</button><button type="button" class="tib-text-btn" data-edit="2">Edit date</button></div><div class="tib-two">'+contact('Full name','name','Your full name','text','name')+contact('Australian mobile number','phone','04xx xxx xxx','tel','tel')+'</div>'+contact('Email address','email','you@example.com','email','email')+'<label class="tib-field">Anything else? (optional)<textarea data-v="notes" placeholder="Parking, lift booking, pickup instructions, etc."></textarea></label><section class="tib-safety-panel" aria-labelledby="tib-safety-title"><div class="tib-safety-call"><strong>Need help with your quote?</strong><p>If we need more information, Titan Express may contact you. Call <a href="tel:'+tel+'">'+esc(phone)+'</a> to discuss a difficult or time-sensitive move.</p></div><div class="tib-safety-main"><div class="tib-safety-icon">'+icon('handling')+'</div><h3 id="tib-safety-title">STOP! Awkward or hard-to-load items?</h3><p>Our service includes one man and a van. Heavy, bulky, fragile or difficult-to-handle items may need suitable loading and unloading assistance.</p><p>Please arrange adequate assistance at each relevant pickup and drop-off. If an item cannot be handled safely, Titan may need to decline or reschedule the job or provide an individual quote.</p><div class="tib-safety-status" data-safety-status hidden></div><label class="tib-safety-check"><input type="checkbox" data-v="safetyAck"> <span>I have read and understood these safe-handling requirements.</span></label></div></section><label class="tib-check"><input type="checkbox" data-v="agree"> I understand the price is an estimate and my booking, final price and availability require Titan Express confirmation.</label>'+(checkoutEnabled?'<p class="tib-muted">If you continue to the deposit, your contact and move details will be sent to Titan Express through Shopify. The checkout collects a real $99 deposit only.</p>':'')+'<input type="hidden" name="contact[body]" data-payload><div class="tib-confirmation" data-demo-done hidden role="status"><h3 data-complete-title>Test request completed</h3><div data-deposit-checkout hidden></div><p data-complete-note>This is a preview only: nothing was sent. Your reference is <strong>'+ref+'</strong>.</p><button class="tib-secondary" type="button" data-quote-copy>Copy estimate summary</button></div></section>'+
      '<div class="tib-error" data-error role="alert" hidden></div><div class="tib-nav"><button type="button" class="tib-mobile-summary" data-summary-toggle aria-expanded="false"><small data-mini-label>Your move</small><strong data-mini-value>View summary</strong></button><div class="tib-nav-actions"><button class="tib-secondary" type="button" data-back hidden>Back</button><button class="tib-primary" type="button" data-next>Choose items</button><button class="tib-primary" type="submit" data-submit hidden>'+'Request booking'+'</button></div></div></div>'+
      '<button class="tib-sheet-backdrop" type="button" data-summary-close aria-label="Close move summary" hidden></button><aside class="tib-summary" aria-label="Your move summary"><div class="tib-sheet-top"><strong>Your move</strong><button class="tib-secondary" type="button" data-summary-close>Close</button></div><div class="tib-summary-head"><p data-total-label>One man &amp; van</p><div class="tib-price" data-total aria-live="polite">Your move</div><p data-total-hint>Select your route and items</p></div>'+'<div class="tib-summary-body"><div class="tib-summary-route" data-route-summary></div><div class="tib-facts" data-facts></div><div data-selected></div><div data-breakdown></div><button type="button" class="tib-secondary tib-copy" data-quote-copy hidden>Copy estimate summary</button><textarea class="tib-manual-copy" data-copybox hidden readonly></textarea><p class="tib-summary-note"><span data-summary-footer>Complete your details to see your estimate.</span></p></div></aside></div><p class="tib-attribution">Locality data incorporates G-NAF © Geoscape Australia, licensed by the Commonwealth of Australia under the Open G-NAF End User Licence Agreement. Distance is an approximation, not street routing.</p></div>';
    app.hidden=false;
    var q=function(s){return app.querySelector(s);},qa=function(s){return Array.from(app.querySelectorAll(s));};
    function v(k){var el=q('[data-v="'+k+'"]');if(!el)return'';return el.type==='checkbox'?el.checked:el.value.trim();}
    function keys(){return S.extra?['pickup','stop','delivery']:['pickup','delivery'];}
    function chosenItems(){return E.catalog.filter(function(i){return E.quantity(S.items[i.id])>0;});}
    function shortPlace(k){return v(k)||'Not entered';}
    function fullPlace(k){return [v(k+'Street'),v(k),'NSW, Australia'].filter(Boolean).join(', ');}
    function routeComplete(){return keys().every(function(k){return v(k).length>=2&&(S.places[k]||/\b\d{4}\b/.test(v(k)));});}
    function flights(k){var a=Number(v(k+'Stairs'));return Number.isFinite(a)&&a>=0&&a<=30?Math.floor(a):null;}
    function stairText(k){var f=flights(k);return f===0?'No stairs':f===null?'Stairs not specified':f+' stair flight'+(f===1?'':'s');}
    function floorText(k){var f=v(k+'Floor');return f==='0'?'Ground level':f==='-1'?'Basement':f==='7'?'Above level 6':'Level '+f;}
    function floorUpdate(k){var f=Number(v(k+'Floor'));q('[data-v="'+k+'Stairs"]').value=v(k+'Lift')?'0':String(Math.abs(f));}
    function syncExtra(){q('[data-extra-wrap]').hidden=!S.extra;q('[data-extra]').textContent=S.extra?'Remove extra stop':'+ Add another stop';q('[data-location="delivery"] .tib-dot').textContent=S.extra?'C':'B';}
    function distance(){var data=keys().map(function(k){return S.places[k];});if(!S.manualKm){var km=E.approximateRoute(data);q('[data-v="km"]').value=km===null?'':String(km);}q('[data-km-label]').textContent=v('km')!==''?v('km')+' km · est.':'Choose locations';q('[data-distance-note]').textContent=S.manualKm?'Customer-entered road distance. Titan will verify it.':v('km')!==''?'Approximate suburb-centre route; not verified driving distance. Edit if you know the road distance.':'Select a suggested suburb at each stop, or enter postcode and road distance manually.';}
    function formatPlace(p){return p[0]+', NSW '+p[1];}
    function matchPlaces(term){term=term.trim().toLowerCase();if(term.length<2)return[];var digits=/^\d+$/.test(term);var a=suburbs.filter(function(p){return digits?p[1].startsWith(term):p[0].toLowerCase().includes(term)||formatPlace(p).toLowerCase().includes(term);});a.sort(function(x,y){var a=digits?x[1]===term:x[0].toLowerCase().startsWith(term),b=digits?y[1]===term:y[0].toLowerCase().startsWith(term);return Number(b)-Number(a)||x[0].localeCompare(y[0]);});return a.slice(0,8);}
    function suggest(k){var box=q('[data-suggestions="'+k+'"]'),input=q('[data-place="'+k+'"]'),term=input.value,matches=matchPlaces(term);box.innerHTML=matches.map(function(p){return '<button type="button" data-place-choice="'+k+'" data-index="'+suburbs.indexOf(p)+'">'+esc(formatPlace(p))+'</button>';}).join('')||'<span>Type a NSW suburb or four-digit postcode. For an unlisted location, include the postcode and enter driving distance.</span>';box.hidden=term.trim().length<2;input.setAttribute('aria-expanded',String(!box.hidden));}
    function closeSuggestions(){qa('[data-suggestions]').forEach(function(x){x.hidden=true;});qa('[data-place]').forEach(function(x){x.setAttribute('aria-expanded','false');});}
    function job(overrides){var ks=keys();return Object.assign({routeComplete:routeComplete(),km:v('km'),items:S.items,crew:'1',help:v('help'),special:v('special'),assembly:v('assembly'),stairs:ks.reduce(function(n,k){return n+(flights(k)||0);},0),accessUnknown:ks.some(function(k){return flights(k)===null||(v(k+'Floor')==='7'&&!v(k+'Lift'));}),longCarry:ks.some(function(k){return v(k+'Long');}),date:S.date,time:v('time'),speed:S.speed},overrides||{});}
    function renderItems(){
      var term=q('[data-search]').value.toLowerCase().trim(),popular=['sofa2','sofa3','queenbed','queenmat','fridge','washer','table4','chair','box','wardrobe2','tvsmall','coffee'];
      var list=E.catalog.filter(function(i){return term?((S.cat!=='selected'||E.quantity(S.items[i.id])>0)&&(i.name.toLowerCase().includes(term)||i.category.includes(term))):S.cat==='selected'?E.quantity(S.items[i.id])>0:S.cat==='all'||(S.cat==='popular'?popular.includes(i.id):i.category===S.cat);});
      q('[data-catalog-heading]').textContent=term?'Search results':S.cat==='popular'?'Popular items':S.cat==='all'?'All items':S.cat==='selected'?'My selected items':(categories.find(function(c){return c[0]===S.cat;})||['','Items'])[1];
      q('[data-inventory]').innerHTML=list.map(function(i){var n=E.quantity(S.items[i.id]);return'<div class="tib-item'+(n?' is-picked':'')+'" data-item-category="'+esc(i.category)+'">'+icon((window.TITAN_ICONS&&window.TITAN_ICONS[i.id])?i.id:i.icon)+'<div class="tib-item-name">'+esc(i.name)+'</div><div class="tib-counter"><button type="button" data-item="'+i.id+'" data-delta="-1" aria-label="Remove '+esc(i.name)+'" '+(!n?'disabled':'')+'>−</button><b aria-label="Selected quantity">'+n+'</b><button type="button" data-item="'+i.id+'" data-delta="1" aria-label="Add '+esc(i.name)+'" '+(n===99?'disabled':'')+'>+</button></div></div>';}).join('')||'<p class="tib-muted">'+(S.cat==='selected'?'No items selected. Choose a category or search for your furniture.':'No results. Try another search or add a custom item.')+'</p>';
      q('[data-custom-field]').hidden=!E.quantity(S.items.custom);
      qa('[data-cat]').forEach(function(b){b.setAttribute('aria-pressed',String(!term&&b.dataset.cat===S.cat));});
    }
    function iso(d){return d.toISOString().slice(0,10);}
    // Show an actual estimate for each date without assuming customer assistance.
    function dateQuote(date){
      var list=E.availableSpeeds(date,v('time')),speed=list.includes(S.preferredSpeed)?S.preferredSpeed:list[0];
      var estimate=speed?E.estimate(job({date:date,speed:speed}),cfg):null;
      return {speed:speed,estimate:estimate,label:!speed?'Call':estimate.total===null?'Quote':compact(estimate.total)};
    }
    function quickDates(){
      var d=new Date(today()+'T12:00:00Z'),html='';
      for(var i=0;i<7;i++,d.setUTCDate(d.getUTCDate()+1)){
        var date=iso(d),type=E.dayType(date),holiday=type==='holiday'||type==='unknown',quote=dateQuote(date);
        var label=i===0?'Today':i===1?'Tomorrow':d.toLocaleDateString('en-AU',{weekday:'short',timeZone:'UTC'});
        var status=holiday?'Public holiday':quote.speed==='vip'?'VIP':speedNames[quote.speed];
        html+='<button type="button" class="tib-quick-date'+(date===S.date?' is-active':'')+(holiday?' is-holiday':'')+'" data-quick-date="'+date+'" aria-pressed="'+(date===S.date)+'"><small>'+label+'</small><b>'+d.toLocaleDateString('en-AU',{day:'numeric',month:'short',timeZone:'UTC'})+'</b><strong>'+esc(quote.label)+'</strong><span class="tib-date-speed">'+esc(status)+'</span></button>';
      }
      q('[data-quick-dates]').innerHTML=html;
    }
    function calendar(){
      var d=S.month,y=d.getUTCFullYear(),m=d.getUTCMonth(),first=new Date(Date.UTC(y,m,1,12)),offset=(first.getUTCDay()+6)%7,end=new Date(Date.UTC(y,m+1,0,12)).getUTCDate(),html=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(function(x){return'<span class="tib-cal-day">'+x+'</span>';}).join('');
      for(var p=0;p<offset;p++)html+='<span class="tib-cal-empty"></span>';
      for(var day=1;day<=end;day++){var date=iso(new Date(Date.UTC(y,m,day,12))),past=date<today(),holiday=E.dayType(date)==='holiday',active=date===S.date,quote=past?null:dateQuote(date);html+='<button type="button" class="tib-cal-tile'+(active?' is-active':'')+(holiday?' is-holiday':'')+'" data-date="'+date+'" aria-pressed="'+active+'" '+(past?'disabled':'')+'><b>'+day+'</b><span>'+(past?'':esc(quote.label))+'</span></button>';}
      quickDates();q('[data-calendar]').innerHTML=html;q('[data-month-label]').textContent=first.toLocaleDateString('en-AU',{month:'long',year:'numeric',timeZone:'UTC'});
      q('[data-month="-1"]').disabled=iso(first)<=today().slice(0,7)+'-01';q('[data-month="1"]').disabled=iso(first)>='2027-12-01';
    }
    function referenceWeekday(){
      var d=new Date(today()+'T12:00:00Z');
      for(var i=0;i<14;i++,d.setUTCDate(d.getUTCDate()+1)){if(E.dayType(iso(d))==='weekday')return iso(d);}
      return '';
    }
    function speeds(){
      var note=q('[data-calendar-note]'),final=S.step===3,onDate=S.step===2,reference=S.date||referenceWeekday(),list=E.availableSpeeds(reference,v('time')),selected=list.includes(S.preferredSpeed)?S.preferredSpeed:list[0];
      q('[data-final-options]').hidden=!final||!list.length;
      q('[data-date-speeds]').innerHTML='';q('[data-speeds]').innerHTML='';note.hidden=true;
      if(!onDate&&!final)return;
      if(selected)S.speed=selected;
      q('[data-date-heading]').textContent='Preferred start time';
      q('[data-card-caption]').textContent=S.date?'Estimated AUD · '+labelDate(S.date):'Weekday estimate · AUD';
      q('[data-date-price-note]').textContent='Date prices use '+(S.preferredSpeed==='vip'?'VIP':speedNames[S.preferredSpeed])+' when available, or Express for weekends and after-hours. Public holidays: call Titan. Estimates only.';
      if(!list.length){if(S.date){note.hidden=false;note.innerHTML='Please <a href="tel:'+tel+'">call '+esc(phone)+'</a> for this date.';}return;}
      var cards=list.map(function(k){
        var e=E.estimate(job({date:reference,speed:k}),cfg),chosen=selected===k,amount=e.total===null?'Request quote':money(e.total);
        if(final)return '<button class="tib-speed" type="button" data-speed="'+k+'" aria-pressed="'+chosen+'"><span><strong>'+esc(speedNames[k])+'</strong><small>'+esc(speedDesc[k])+'</small></span><b>'+amount+'</b></button>';
        return '<button type="button" class="tib-date-price-card tib-option-'+k+'" data-speed="'+k+'" aria-pressed="'+chosen+'"><span class="tib-option-title"><span class="tib-option-symbol">'+icon('service_'+k)+'</span><span>'+esc(speedNames[k])+'</span><span class="tib-option-radio" aria-hidden="true"></span></span><strong class="tib-option-price">'+amount+'</strong><span class="tib-option-desc">'+esc(speedDesc[k])+'</span>'+(e.total===null?'':'<span class="tib-option-rate">'+compact(cfg[k+'First']/100)+' first 30 min<br>+'+compact(cfg[k+'Block']/100)+' / 30 min</span>')+'</button>';
      }).join('');
      q(final?'[data-speeds]':'[data-date-speeds]').innerHTML=cards;
      if(list.length===1){note.hidden=false;note.textContent='Express is the available option for weekends and starts outside 7:30 am–4 pm.';}
    }
    function detailRows(e){return '<ul class="tib-summary-list"><li><span>Item handling</span><span>'+e.handling+' min</span></li><li><span>Additional driving beyond '+cfg.includedKm+' km</span><span>'+e.extraDrive+' min</span></li><li><span>Stairs</span><span>'+e.stairs+' min</span></li><li><span>Estimated billable time</span><span>'+e.billedMinutes+' min</span></li>'+(e.total!==null?'<li><span>First 30 minutes</span><span>'+money(e.first)+'</span></li><li><span>Additional '+(e.blocks-1)+' × 30 min</span><span>'+money(e.extra)+'</span></li>':'')+'</ul>';}
    function selectedText(){return chosenItems().map(function(i){return E.quantity(S.items[i.id])+' × '+i.name;}).join('\n');}
    function update(renderCal){
      q('[data-demo-done]').hidden=true;
      speeds();var j=job(),e=E.estimate(j,cfg),ks=keys(),isFinal=S.step===3,showEstimate=isFinal||(S.step===2&&!!S.date);
      root.classList.toggle('is-final',showEstimate);
      q('[data-map-link]').href='https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(fullPlace('pickup'))+'&destination='+encodeURIComponent(fullPlace('delivery'))+(S.extra?'&waypoints='+encodeURIComponent(fullPlace('stop')):'')+'&travelmode=driving';
      q('[data-route-graphic]').innerHTML=ks.map(function(k,i){return'<div><span class="tib-dot">'+String.fromCharCode(65+i)+'</span><span>'+esc(shortPlace(k))+'</span></div>';}).join('');
      var title='One man & van',value='Your move',hint='Complete your details to see your estimate.';
      if(showEstimate&&e.total!==null){title='Estimated total · AUD';value=money(e.total);hint=speedNames[e.speed]+' · one man & van';}
      else if(showEstimate){title='One man & van';value=E.dayType(S.date)==='holiday'?'Call Titan':'Request quote';hint=e.reasons[0]||'Titan will review your details.';}
      q('[data-total-label]').textContent=title;q('[data-total]').textContent=value;q('[data-total-hint]').textContent=hint;
      q('[data-route-summary]').innerHTML=ks.map(function(k,i){return'<div><span class="tib-dot">'+String.fromCharCode(65+i)+'</span><div><small>'+esc(k==='stop'?'Extra stop':k==='pickup'?'Pickup':'Delivery')+'</small><strong>'+esc(shortPlace(k))+'</strong><small>'+esc(floorText(k))+' · '+esc(stairText(k))+'</small></div></div>';}).join('');
      keys().forEach(function(k){q('[data-access-label="'+k+'"]').textContent=floorText(k)+' · '+stairText(k)+(v(k+'Lift')?' · lift':'')+(v(k+'Long')?' · difficult access':'');});q('[data-mini-label]').textContent=showEstimate&&e.total!==null?'Estimated total · AUD':'One man & van';q('[data-summary-toggle]').hidden=!showEstimate;q('[data-mini-value]').textContent=showEstimate?value:'';q('[data-facts]').innerHTML='<div><b>'+e.count+'</b><span>Items</span></div><div><b>1 mover</b><span>Oversize van</span></div><div><b>'+esc(j.km===''?'—':j.km+' km')+'</b><span>Est. route</span></div><div><b>'+e.volume.toFixed(1)+' m³</b><span>Est. volume</span></div>';
      var selected=chosenItems();
      q('[data-selected]').innerHTML=selected.length?'<h3>My inventory ('+e.count+')</h3><ul class="tib-summary-list tib-selected-list">'+selected.map(function(i){return'<li><span>'+esc(i.name)+'</span><span class="tib-selected-qty">× '+E.quantity(S.items[i.id])+'</span></li>';}).join('')+'</ul>':'<p class="tib-summary-note">Add your furniture to see it here.</p>';
      q('.tib-summary [data-quote-copy]').hidden=!isFinal||!selected.length||!j.routeComplete;q('[data-selected-tab]').textContent='My items ('+e.count+')';q('[data-inventory-count]').textContent=e.count+' selected';
      q('[data-help-wrap]').hidden=!e.needsHelp;
      var status=q('[data-safety-status]'),needs=e.needsHelp||j.special||j.assembly||j.accessUnknown||j.longCarry||e.reasons.some(function(r){return /individual assessment|capacity|unknown item/.test(r);});
      status.hidden=!needs;status.textContent=e.needsHelp&&!j.help?'Assistance has not been confirmed. Titan must review your request.':e.needsHelp&&j.help?'Assistance indicated. Titan will still confirm that the items can be moved safely.':'Titan needs to assess your listed items or access before confirming the move.';
      var assumption=q('[data-estimate-assumption]');assumption.hidden=!(S.step===2&&S.date&&E.dayType(S.date)!=='holiday'&&E.dayType(S.date)!=='unknown');assumption.textContent='Requested pickup: '+q('[data-v="time"]').selectedOptions[0].textContent+' · '+labelDate(S.date)+'. '+(j.stairs===0?'No stair flights entered.':j.stairs+' stair flight'+(j.stairs===1?'':'s')+' entered.')+' Route distance and handling time are estimates.';
      q('[data-breakdown]').innerHTML='';
      q('[data-submit]').textContent=e.total===null?(checkoutEnabled?'Arrange quote':'Request quote'):cfg.demo?'Continue to $99 deposit':'Request booking';
      q('[data-summary-footer]').textContent=showEstimate?'Draft estimate, subject to Titan confirmation. '+(checkoutEnabled?'Deposit is paid on Shopify.':'No payment is taken here.'):'Your estimate will appear after you select a date.';
      q('[data-review]').innerHTML=isFinal?'<div class="tib-final-amount"><span>Estimated total · AUD</span><strong>'+(e.total===null?'Individual quote required':money(e.total))+'</strong></div><span>'+ks.map(function(k){return esc(shortPlace(k));}).join(' → ')+'</span><span>'+e.count+' item'+(e.count===1?'':'s')+' · One man &amp; van · '+esc(labelDate(S.date))+' · '+esc(v('time'))+'</span>'+(e.total!==null?detailRows(e)+'<p class="tib-review-rate-note"><strong>'+esc(speedNames[e.speed])+' rates:</strong> '+compact(cfg[e.speed+'First']/100)+' for the first 30 minutes, then '+compact(cfg[e.speed+'Block']/100)+' for each additional 30 minutes.</p>':'<p class="tib-muted">'+esc(e.reasons.join('; ')||'Titan will review this request.')+'</p>')+'<p class="tib-muted">Estimate only. Final price and availability require confirmation.</p>':'';
      q('[data-payment-plan]').innerHTML=!isFinal?'':e.total===null?'<h3>Payment after quote confirmation</h3><p>There is no deposit to pay at this stage. Titan will review your details and confirm the quote first.</p>':'<h3>How you pay</h3><div class="tib-payment-now"><div><span>Booking deposit</span><small>Pay at Shopify checkout</small></div><strong>'+money(DEPOSIT)+'</strong></div><div class="tib-payment-later"><div><span>Estimated balance</span><small>Pay after the job is completed</small></div><strong>'+money(remaining(e.total))+'</strong></div><p>Your deposit is deducted from the final confirmed job total. The remaining amount is based on the actual time and agreed charges. All amounts are AUD.</p>';
      if(!isFinal){var copybox=q('[data-copybox]');copybox.hidden=true;copybox.value='';}
      if(renderCal||S.step===2)calendar();else{q('[data-quick-dates]').innerHTML='';q('[data-calendar]').innerHTML='';}
      return e;
    }
    function copyQuote(button){
      var j=job(),e=E.estimate(j,cfg),text=['Titan Express — estimate '+ref,'Route: '+keys().map(shortPlace).join(' > '),'Estimated road distance: '+j.km+' km','Items:',selectedText(),'Preferred date: '+labelDate(S.date), 'Service: One man & van · '+speedNames[S.speed],'Estimate: '+(e.total===null?'Individual quote required':money(e.total)+(e.conditionalHelp?' (assistance required at all pickup/delivery locations)':'')),'Payment: '+(e.total===null?'No deposit until quote confirmation':money(DEPOSIT)+' deposit; '+money(remaining(e.total))+' estimated balance after job completion'),'Draft estimate only, subject to Titan confirmation.'].join('\n');
      var box=q('[data-copybox]');function fallback(){if(window.matchMedia('(max-width:880px)').matches)sheet(true);box.hidden=false;box.value=text;box.focus();box.select();}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){button.textContent='Copied estimate';}).catch(fallback);}
      else fallback();
    }
    function swapLocations(){
      var suffixes=['','Street','Property','Floor','Lift','Stairs','Long'];
      suffixes.forEach(function(s){var a=q('[data-v="pickup'+s+'"]'),b=q('[data-v="delivery'+s+'"]');if(a.type==='checkbox'){var temp=a.checked;a.checked=b.checked;b.checked=temp;}else{var val=a.value;a.value=b.value;b.value=val;}});
      var p=S.places.pickup;S.places.pickup=S.places.delivery;S.places.delivery=p;S.manualKm=false;closeSuggestions();distance();
    }
    function error(msg){var el=q('[data-error]');el.hidden=!msg;el.textContent=msg||'';if(msg)el.scrollIntoView({block:'nearest',behavior:'smooth'});return false;}
    function validate(step){
      if(step===0){if(!routeComplete())return error('Enter a suburb and postcode for every location or choose a suggestion.');if(v('km')===''||!Number.isFinite(Number(v('km')))||Number(v('km'))<0||Number(v('km'))>5000){q('[data-distance-details]').open=true;return error('Choose suggested suburbs or enter your approximate road distance.');}if(keys().some(function(k){return flights(k)===null;}))return error('Enter the number of stair flights at each address (0–30).');}
      if(step===1){if(!chosenItems().length)return error('Add at least one item.');if(E.quantity(S.items.custom)&&!v('customNotes'))return error('Describe your custom items, dimensions and weight.');}
      if(step===2){if(!S.date||S.date<today())return error('Please select a date.');if(E.dayType(S.date)==='holiday'||E.dayType(S.date)==='unknown')return error('For this date, please phone Titan Express rather than booking online.');}
      return true;
    }
    function sheet(open){var aside=q('.tib-summary'),toggle=q('[data-summary-toggle]');aside.classList.toggle('is-open',open);q('.tib-sheet-backdrop').hidden=!open;toggle.setAttribute('aria-expanded',String(open));if(open)q('.tib-sheet-top button').focus();else if(document.activeElement&&aside.contains(document.activeElement))toggle.focus();}function go(n){sheet(false);q('[data-demo-done]').hidden=true;q('[data-payload]').value='';if(n!==3)q('[data-v=safetyAck]').checked=false;S.step=n;S.max=Math.max(S.max,n);qa('[data-pane]').forEach(function(p){p.hidden=+p.dataset.pane!==n;});qa('[data-step-link]').forEach(function(b){var i=+b.dataset.stepLink;b.disabled=i>S.max;b.classList.toggle('is-done',i<n);if(i===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});q('[data-back]').hidden=n===0;q('[data-next]').hidden=n===3;q('[data-next]').textContent=n===1?'Choose date':n===2?'Continue to review':'Choose items';q('[data-submit]').hidden=n!==3;error('');update(n===2);var h=q('[data-pane="'+n+'"] h2');h.focus({preventScroll:true});q('.tib-steps').scrollIntoView({block:'start',behavior:'smooth'});}
    app.addEventListener('focusin',function(evt){if(evt.target.matches('[data-place]')&&!S.places[evt.target.dataset.place])suggest(evt.target.dataset.place);});
    app.addEventListener('keydown',function(evt){
      if(evt.key==='Escape'){closeSuggestions();sheet(false);return;}
      var target=evt.target,k=target.dataset.place||target.dataset.placeChoice;
      if(!k||!['ArrowDown','ArrowUp','Enter'].includes(evt.key))return;
      var box=q('[data-suggestions="'+k+'"]'),choices=Array.from(box.querySelectorAll('button'));
      if(box.hidden||!choices.length)return;
      var index=choices.indexOf(target);
      if(evt.key==='Enter'&&index<0){evt.preventDefault();choices[0].click();return;}
      if(evt.key==='ArrowDown'||evt.key==='ArrowUp'){evt.preventDefault();if(evt.key==='ArrowUp'&&index===0){q('[data-place="'+k+'"]').focus();return;}choices[Math.max(0,Math.min(choices.length-1,index+(evt.key==='ArrowDown'?1:-1)))].focus();}
    });
    app.addEventListener('input',function(evt){
      var el=evt.target;if(el.matches('[data-search]')){renderItems();return;}
      if(el.matches('[data-place]')){q('[data-v="help"]').checked=false;S.places[el.dataset.place]=null;S.manualKm=false;suggest(el.dataset.place);distance();}
      if(el.matches('[data-v="km"]')){S.manualKm=true;distance();}
      if(el.matches('[data-v]')){error('');update();}
    });
    app.addEventListener('change',function(evt){var k=evt.target.dataset.v||'';if(/(Floor|Lift|Stairs|Long)$/.test(k))q('[data-v="help"]').checked=false;if(/(Floor|Lift)$/.test(k))floorUpdate(k.replace(/(Floor|Lift)$/,''));if(k)update();});
    app.addEventListener('click',function(evt){
      var b=evt.target.closest('button');if(!b||!app.contains(b)){if(!evt.target.closest('.tib-autocomplete'))closeSuggestions();return;}
      if(b.matches('[data-summary-toggle]')){sheet(!q('.tib-summary').classList.contains('is-open'));return;}if(b.matches('[data-summary-close]')){sheet(false);return;}if(b.matches('[data-place-choice]')){var k=b.dataset.placeChoice,p=suburbs[+b.dataset.index];if(p){S.places[k]=p;q('[data-place="'+k+'"]').value=formatPlace(p);S.manualKm=false;closeSuggestions();distance();}update();return;}
      if(b.matches('[data-swap]')){q('[data-v="help"]').checked=false;swapLocations();}if(b.matches('[data-edit]')){go(+b.dataset.edit);return;}if(b.matches('[data-quote-copy]')){copyQuote(b);return;}if(b.matches('[data-extra]')){q('[data-v="help"]').checked=false;S.extra=!S.extra;S.manualKm=false;syncExtra();distance();}
      if(b.matches('[data-cat]')){S.cat=b.dataset.cat;q('[data-search]').value='';renderItems();}
      if(b.matches('[data-custom]')){q('[data-v="help"]').checked=false;S.items.custom=Math.max(1,E.quantity(S.items.custom));S.cat='special';q('[data-search]').value='';renderItems();q('[data-v="customNotes"]').focus();}
      if(b.matches('[data-item]')){q('[data-v="help"]').checked=false;var id=b.dataset.item,delta=+b.dataset.delta;S.items[id]=E.quantity((S.items[id]||0)+delta);renderItems();var f=qa('[data-item]').find(function(x){return x.dataset.item===id&&+x.dataset.delta===delta&&!x.disabled;});if(f)f.focus({preventScroll:true});}
      if(b.matches('[data-month]')){S.month=new Date(Date.UTC(S.month.getUTCFullYear(),S.month.getUTCMonth()+(+b.dataset.month),1,12));calendar();return;}
      if(b.matches('[data-quick-date]')){S.date=b.dataset.quickDate;S.month=new Date(S.date.slice(0,7)+'-01T12:00:00Z');}if(b.matches('[data-date]')){S.date=b.dataset.date;}
      if(b.matches('[data-speed]')){S.preferredSpeed=b.dataset.speed;S.speed=b.dataset.speed;}
      if(b.matches('[data-copy]')){var str=selectedText(),box=q('[data-copybox]');if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(str).then(function(){b.textContent='Copied';}).catch(function(){box.hidden=false;box.value=str;box.select();});}else{box.hidden=false;box.value=str;box.select();}return;}
      if(b.matches('[data-next]')){if(validate(S.step))go(S.step+1);return;}
      if(b.matches('[data-back]')){go(Math.max(0,S.step-1));return;}
      if(b.matches('[data-step-link]')){var target=+b.dataset.stepLink;if(target<=S.step){go(target);return;}for(var i=0;i<target;i++)if(!validate(i)){go(i);validate(i);return;}go(target);return;}
      error('');update();
    });
    form.addEventListener('submit',async function(evt){
      if(checkoutBusy){evt.preventDefault();return;}
      if(S.step!==3){evt.preventDefault();if(validate(S.step))go(S.step+1);return;}
      for(var i=0;i<3;i++)if(!validate(i)){evt.preventDefault();go(i);validate(i);return;}
      if(v('name').length<2||!/^(\+?61|0)[\d\s().-]{8,14}$/.test(v('phone'))||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))||!v('agree')){evt.preventDefault();error('Enter your name, a valid Australian phone and email, and acknowledge the conditions.');return;}
      if(!v('safetyAck')){evt.preventDefault();q('[data-v="safetyAck"]').focus();error('Please read and acknowledge the safe-handling notice before requesting your booking.');return;}
      var e=update(),j=job(),route=keys().map(function(k){return k+': '+fullPlace(k)+'; '+v(k+'Property')+'; '+floorText(k)+'; stairs '+flights(k)+'; suitable lift '+v(k+'Lift')+'; difficult carry '+v(k+'Long');});
      q('[data-payload]').value=['TITAN EXPRESS BOOKING REQUEST — '+ref,'Service: One man and van'].concat(route,['Approximate route distance: '+j.km+' km ('+(S.manualKm?'customer entered':'suburb-centre model')+')','Inventory: '+selectedText(),'Estimated volume: '+e.volume+' m3','Crew: one man and van; assistance: '+j.help,'Safe-handling notice acknowledged: '+v('safetyAck'),'Custom: '+v('customNotes'),'Special items: '+j.special+'; assembly: '+j.assembly,'Preferred date: '+labelDate(j.date)+'; start: '+j.time,'Requested service: '+speedNames[S.speed],'Draft estimate AUD: '+(e.total===null?'individual quote':money(e.total)),'Handling '+e.handling+' min, excess drive '+e.extraDrive+' min, stairs '+e.stairs+' min; rounded '+e.billedMinutes+' min','Payment arrangement: '+(e.total===null?'No deposit before quote confirmation':money(DEPOSIT)+' deposit; '+money(remaining(e.total))+' estimated balance payable after completion'),'Review reasons: '+e.reasons.join('; '),'Notes: '+v('notes'),'Verify route, rates, load, availability and payment separately before accepting.']).join('\n');
      if(checkoutEnabled){
        evt.preventDefault();
        if(e.total===null){
          q('[data-complete-title]').textContent='Call Titan for an individual quote';
          q('[data-deposit-checkout]').hidden=true;
          q('[data-complete-note]').innerHTML='Your move needs individual assessment. No deposit has been requested, and no request has been sent. Copy your estimate summary and call <a href="tel:'+tel+'">'+esc(phone)+'</a> to discuss your move.';
          q('[data-demo-done]').hidden=false;
          q('[data-demo-done]').scrollIntoView({block:'start',behavior:'smooth'});return;
        }
        var controls=qa('button,input,select,textarea').filter(function(el){return !el.disabled;});
        var submit=q('[data-submit]'),restore=function(){
          checkoutBusy=false;controls.forEach(function(el){el.disabled=false;});form.removeAttribute('aria-busy');
          submit.textContent='Continue to $99 deposit';
        };
        checkoutBusy=true;controls.forEach(function(el){el.disabled=true;});form.setAttribute('aria-busy','true');
        submit.textContent='Opening Shopify checkout…';
        try{
          if(!window.TitanShopifyCheckout)throw new Error('Payment connection unavailable. Please refresh or call Titan.');
          var note=['Customer: '+v('name'),'Contact phone: '+v('phone'),'Contact email: '+v('email'),q('[data-payload]').value].join('\n');
          var url=await window.TitanShopifyCheckout.create({reference:ref,note:note,email:v('email'),phone:v('phone'),service:speedNames[e.speed],date:j.date,time:j.time,estimate:money(e.total),balance:money(remaining(e.total))});
          window.addEventListener('pageshow',function(evt){if(evt.persisted)restore();},{once:true});
          window.location.assign(url);
        }catch(err){restore();error((err&&err.message)||'Unable to open Shopify checkout. No payment was taken. Please try again or call Titan.');}
        return;
      }
      if(cfg.demo){
        evt.preventDefault();
        var pay=q('[data-deposit-checkout]'),note=q('[data-complete-note]');
        q('[data-complete-title]').textContent=e.total===null?'Test quote request ready':'Deposit checkout preview';
        pay.hidden=e.total===null;
        pay.innerHTML=e.total===null?'':'<div class="tib-payment-checkout"><span>Deposit due at Shopify checkout</span><strong>'+money(DEPOSIT)+'</strong><small>Estimated balance '+money(remaining(e.total))+' after completion</small></div>';
        note.textContent=e.total===null?'Preview only. No quote request has been sent and there is no deposit due. Test reference: '+ref+'.':'Preview only. Once Shopify is connected, this step will open its checkout for the deposit only. No payment was taken or booking submitted. Test reference: '+ref+'.';
        q('[data-demo-done]').hidden=false;q('[data-demo-done]').scrollIntoView({block:'start',behavior:'smooth'});return;
      }
      q('[data-submit]').disabled=true;q('[data-submit]').textContent='Sending request…';
    });
    renderItems();distance();update();
  }
  function scan(el){if(el.matches&&el.matches('[data-tib]'))init(el);el.querySelectorAll('[data-tib]').forEach(init);}
  scan(document);document.addEventListener('shopify:section:load',function(e){scan(e.target);});
})();
