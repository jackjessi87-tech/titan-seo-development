/* Titan Express booking request UI. No dependencies beyond the pure pricing engine and existing Titan icon set. */
(function () {
  'use strict';
  var E = window.TitanBookingPricing;
  if (!E) return;
  var categories = [['all','All items'],['living','Living & dining'],['bed','Bedroom'],['appliance','Appliances'],['office','Office'],['outdoor','Outdoor'],['boxes','Boxes'],['special','Special items']];
  var steps = ['Route','Items','Access','Date','Review'];
  var services = [['furniture','Furniture delivery','sofa'],['move','Small home move','bed'],['marketplace','Marketplace pickup','box'],['appliance','Appliance delivery','fridge']];
  var money = function(n) { return new Intl.NumberFormat('en-AU',{style:'currency',currency:'AUD',maximumFractionDigits:2,minimumFractionDigits:2}).format(n); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function icon(k) {
    var set = window.TITAN_ICONS || {};
    return '<svg viewBox="0 0 64 64" aria-hidden="true">'+(set[k]||set.other||'<rect x="12" y="12" width="40" height="40" rx="6" class="f"/><path d="M12 24h40M32 12v12" class="s"/>')+'</svg>';
  }
  function today() { var parts = new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Sydney',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()); var out={}; parts.forEach(function(p){out[p.type]=p.value;}); return out.year+'-'+out.month+'-'+out.day; }
  function dateLabel(d) { return d ? new Date(d+'T12:00:00Z').toLocaleDateString('en-AU',{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}) : 'Flexible date'; }
  function init(root) {
    if (root.dataset.tibReady) return; root.dataset.tibReady='1';
    var app=root.querySelector('[data-tib-app]'), form=app&&app.closest('form'); if(!app||!form)return;
    var raw={}; try{raw=JSON.parse(root.querySelector('[data-tib-config]').textContent);}catch(e){}
    var cfg=E.rateConfig(raw), phone=raw.phone||'0469 717 535';
    var state={service:'furniture',items:Object.create(null),cat:'all',step:0,maxStep:0};
    var pickupFlightOptions='<option value="0">No stairs / lift available</option><option value="1">1 flight</option><option value="2">2 flights</option><option value="3">3 flights</option><option value="4">4 flights</option><option value="unknown">4+ or unsure – confirm with us</option>';
    var contactField=function(label,name,ph,type,extra){return '<label class="tib-field">'+label+'<input name="contact['+name+']" data-v="'+name+'" type="'+(type||'text')+'" placeholder="'+ph+'" '+(extra||'')+'></label>';};
    var accessBlock=function(key,label,letter){return '<div class="tib-route-block"><h3><span class="tib-dot">'+letter+'</span>'+label+'</h3><label class="tib-field">Stairs the movers must use<select data-v="'+key+'Stairs">'+pickupFlightOptions+'</select></label><label class="tib-check"><input type="checkbox" data-v="'+key+'Long"> Carry from vehicle is more than 30 metres</label></div>';};
    app.innerHTML='<div class="tib-wrap">'+
      '<div class="tib-head"><div class="tib-headcopy"><span class="tib-brand">Titan Express · Sydney</span><h1>Get your moving estimate</h1><p class="tib-muted">Tell us what needs moving and receive an itemised price estimate.</p></div><a class="tib-help" href="tel:'+esc(phone.replace(/[^+0-9]/g,''))+'">Need help? '+esc(phone)+'</a></div>'+
      (cfg.demo?'<div class="tib-demo"><strong>Test mode:</strong> illustrative AUD rates only. No booking, payment or message is sent.</div>':'')+
      '<ol class="tib-steps" aria-label="Booking progress">'+steps.map(function(label,i){return '<li><button type="button" data-step-link="'+i+'" '+(i===0?'aria-current="step"':'disabled')+'><span>'+(i+1)+'</span><span>'+label+'</span></button></li>';}).join('')+'</ol>'+
      '<div class="tib-grid"><div class="tib-main">'+
      '<section class="tib-pane" data-pane="0"><div class="tib-intro"><h2 tabindex="-1">Where are we moving to?</h2><p class="tib-muted">Choose your service and enter pickup and delivery addresses.</p></div>'+
      '<div class="tib-service-grid">'+services.map(function(s,i){return '<button class="tib-choice" type="button" data-service="'+s[0]+'" aria-pressed="'+(i===0)+'">'+icon(s[2])+'<span>'+s[1]+'</span></button>';}).join('')+'</div>'+
      '<div class="tib-route-block"><h3><span class="tib-dot">A</span> Pick up</h3><div class="tib-route-row"><label class="tib-field">Street or suburb<input data-v="pickup" placeholder="e.g. 12 Main St, Blacktown" autocomplete="off"></label><label class="tib-field">Postcode<input data-v="pickupPost" inputmode="numeric" maxlength="4" placeholder="2148"></label></div></div>'+
      '<div class="tib-route-block"><h3><span class="tib-dot">B</span> Deliver to</h3><div class="tib-route-row"><label class="tib-field">Street or suburb<input data-v="delivery" placeholder="e.g. 18 Park Rd, Parramatta" autocomplete="off"></label><label class="tib-field">Postcode<input data-v="deliveryPost" inputmode="numeric" maxlength="4" placeholder="2150"></label></div></div>'+
      '<div class="tib-distance"><label class="tib-field">Estimated driving distance (km)<input data-v="km" type="number" min="0" max="5000" step="0.1" inputmode="decimal" placeholder="Enter road distance"></label><a data-map-link href="https://www.google.com/maps/dir/" target="_blank" rel="noopener noreferrer">Check driving distance in Maps</a></div><p class="tib-muted">Use the road distance, not straight-line distance. Titan will verify it before confirming your booking.</p></section>'+
      '<section class="tib-pane" data-pane="1" hidden><div class="tib-intro"><h2 tabindex="-1">What are we moving?</h2><p class="tib-muted">Select all items including their quantities. Use search to find what you need.</p></div>'+
      '<label class="tib-field">Find an item<input class="tib-search" data-search type="search" placeholder="Search sofa, fridge, mattress…"></label><div class="tib-chips" aria-label="Item categories">'+categories.map(function(c,i){return '<button type="button" data-cat="'+c[0]+'" aria-pressed="'+(i===0)+'">'+c[1]+'</button>';}).join('')+'</div><div class="tib-inventory" data-inventory></div>'+
      '<label class="tib-field" data-custom-field hidden>Describe custom items (dimensions, weight, quantity)<textarea data-v="customNotes" placeholder="e.g. 1 marble table, 160 × 90 cm, approx. 120 kg"></textarea></label>'+
      '<label class="tib-check"><input type="checkbox" data-v="special"> I have particularly heavy, fragile or oversized items.</label></section>'+
      '<section class="tib-pane" data-pane="2" hidden><div class="tib-intro"><h2 tabindex="-1">Tell us about access</h2><p class="tib-muted">Help us plan the right team and carry your items safely.</p></div>'+
      '<div class="tib-two">'+accessBlock('pickup','Pickup access','A')+accessBlock('delivery','Delivery access','B')+'</div>'+
      '<h3>How many movers?</h3><div class="tib-two"><label class="tib-radio"><input type="radio" data-v="crew" name="tib-crew" value="auto" checked><span>Recommended team<small>Based on selected furniture</small></span></label><label class="tib-radio"><input type="radio" data-v="crew" name="tib-crew" value="2"><span>Two movers<small>For bulky or heavier items</small></span></label><label class="tib-radio"><input type="radio" data-v="crew" name="tib-crew" value="1"><span>One mover<small>Only where suitable for the inventory</small></span></label></div>'+
      '<div class="tib-notice" data-crew-notice></div><label class="tib-check"><input type="checkbox" data-v="assembly"> Dismantling or reassembly is required.</label><label class="tib-field">Access notes (optional)<textarea data-v="accessNotes" placeholder="Parking, lift booking, narrow doorway, steps, or anything else we should know"></textarea></label></section>'+
      '<section class="tib-pane" data-pane="3" hidden><div class="tib-intro"><h2 tabindex="-1">When would you like to move?</h2><p class="tib-muted">Choose your preferred date and time. Availability will be confirmed by Titan.</p></div>'+
      '<div class="tib-two"><label class="tib-radio"><input type="radio" data-v="dateType" name="tib-date" value="flexible" checked><span>Flexible date<small>Let Titan suggest a suitable day</small></span></label><label class="tib-radio"><input type="radio" data-v="dateType" name="tib-date" value="specific"><span>Specific date<small>Tell us your preferred date</small></span></label></div>'+
      '<label class="tib-field" data-date-field hidden>Preferred date<input type="date" data-v="date" min="'+esc(today())+'"></label>'+
      '<label class="tib-field">Preferred time<select data-v="time"><option value="flexible">Any time / flexible</option><option value="morning">Morning</option><option value="afternoon">Afternoon</option><option value="evening">Evening / after hours</option></select></label>'+
      '<h3>Delivery service</h3><div class="tib-two"><label class="tib-radio"><input type="radio" data-v="speed" name="tib-speed" value="standard" checked><span>Standard<small>Scheduled pickup and delivery</small></span></label><label class="tib-radio"><input type="radio" data-v="speed" name="tib-speed" value="priority"><span>Priority<small>Request an expedited move</small></span></label></div>'+
      '<div class="tib-notice">Your date is a request rather than a confirmed reservation. No guaranteed same-day slot is offered by this calculator.</div></section>'+
      '<section class="tib-pane" data-pane="4" hidden><div class="tib-intro"><h2 tabindex="-1">Review and request your booking</h2><p class="tib-muted">Check your items, route and price before entering your contact details.</p></div><div class="tib-review-total" data-review></div>'+
      '<div class="tib-two">'+contactField('Full name','name','Your name','text','autocomplete="name"')+contactField('Mobile number','phone','04xx xxx xxx','tel','autocomplete="tel"')+'</div>'+
      contactField('Email address','email','you@example.com','email','autocomplete="email"')+
      '<label class="tib-field">Additional notes (optional)<textarea data-v="notes" placeholder="Any other details or instructions"></textarea></label>'+
      '<label class="tib-check"><input type="checkbox" data-v="agree"><span>I understand this is an indicative estimate and Titan Express must confirm price and availability before booking.</span></label>'+
      '<input type="hidden" name="contact[body]" data-payload><div class="tib-confirmation" data-demo-done hidden role="status"><h3>Demo completed successfully</h3><p>No details were sent and no payment was taken. Your live booking connection must be enabled after pricing approval.</p></div></section>'+
      '<div class="tib-error" data-error role="alert" hidden></div><div class="tib-nav"><button class="tib-secondary" data-back type="button" hidden>Back</button><button class="tib-primary" data-next type="button">Continue</button><button class="tib-primary" type="submit" data-submit hidden>'+(cfg.demo?'Complete demo':'Request booking')+'</button></div></div>'+
      '<aside class="tib-summary" aria-label="Moving estimate"><div class="tib-summary-head"><p>Indicative total · AUD</p><div class="tib-price" data-total aria-live="polite">—</div><p data-total-hint>Complete the route and inventory</p></div><div class="tib-summary-body"><div class="tib-summary-route" data-route-summary></div><div class="tib-facts" data-facts></div><div data-selected></div><div data-breakdown></div><p class="tib-summary-note">No payment taken. Final price, access, vehicle and availability must be confirmed by Titan Express.</p></div></aside></div></div>';
    app.hidden=false;
    var q=function(s){return app.querySelector(s);}, qa=function(s){return Array.from(app.querySelectorAll(s));};
    var v=function(k){var elements=qa('[data-v="'+k+'"]');if(!elements.length)return '';if(elements[0].type==='radio'){var checked=elements.find(function(e){return e.checked;});return checked?checked.value:'';}if(elements[0].type==='checkbox')return elements[0].checked;return elements[0].value.trim();};
    function routeComplete(){return v('pickup').length>=2&&/^\d{4}$/.test(v('pickupPost'))&&v('delivery').length>=2&&/^\d{4}$/.test(v('deliveryPost'));}
    function job(){return {routeComplete:routeComplete(),km:v('km'),items:state.items,crew:v('crew'),special:v('special'),assembly:v('assembly'),pickupStairs:v('pickupStairs'),deliveryStairs:v('deliveryStairs'),pickupLong:v('pickupLong'),deliveryLong:v('deliveryLong'),accessUnknown:v('pickupStairs')==='unknown'||v('deliveryStairs')==='unknown',date:v('dateType')==='specific'?v('date'):'',priority:v('speed')==='priority',afterHours:v('time')==='evening'};}
    function selectedItems(){return E.catalog.filter(function(i){return E.quantity(state.items[i.id])>0;});}
    function address(k){return [v(k),v(k+'Post')].filter(Boolean).join(', ');}
    function renderInventory(){
      var term=q('[data-search]').value.trim().toLowerCase();
      var shown=E.catalog.filter(function(i){return (state.cat==='all'||i.category===state.cat)&&(!term||i.name.toLowerCase().includes(term));});
      q('[data-inventory]').innerHTML=shown.map(function(i){var n=E.quantity(state.items[i.id]);return '<div class="tib-item'+(n?' is-picked':'')+'">'+icon(i.icon)+'<div class="tib-item-name">'+esc(i.name)+'</div><div class="tib-counter"><button type="button" data-item="'+i.id+'" data-delta="-1" aria-label="Remove '+esc(i.name)+'" '+(!n?'disabled':'')+'>−</button><b aria-label="Selected quantity">'+n+'</b><button type="button" data-item="'+i.id+'" data-delta="1" aria-label="Add '+esc(i.name)+'" '+(n===99?'disabled':'')+'>+</button></div></div>';}).join('')||'<p class="tib-muted">No matching items. Try another search or category.</p>';
      q('[data-custom-field]').hidden=!E.quantity(state.items.custom);
    }
    function rowsHtml(e){return '<ul class="tib-summary-list">'+e.rows.filter(function(r){return r[1]>0;}).map(function(r){return '<li><span>'+esc(r[0])+'</span><span>'+money(r[1])+'</span></li>';}).join('')+'</ul>';}
    function update(){
      var j=job(), e=E.estimate(j,cfg), map=q('[data-map-link]');
      map.href='https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(address('pickup')+', Australia')+'&destination='+encodeURIComponent(address('delivery')+', Australia')+'&travelmode=driving';
      q('[data-total]').textContent=e.reasons.length?'Review needed':e.total===null?'—':money(e.total);
      q('[data-total-hint]').textContent=e.reasons.length?'Titan must review this move':e.total===null?'Complete route and inventory':cfg.gstIncluded?'GST included in configured rates':cfg.demo?'Demonstration rates':'Subject to confirmation';
      q('[data-route-summary]').innerHTML=['pickup','delivery'].map(function(k,i){return '<div><span class="tib-dot">'+(i?'B':'A')+'</span><div><small>'+(i?'Delivery':'Pickup')+'</small><strong>'+esc(address(k)||'Not entered')+'</strong></div></div>';}).join('');
      q('[data-facts]').innerHTML='<div><b>'+e.count+'</b><span>Items</span></div><div><b>'+e.crew+'</b><span>Movers suggested</span></div><div><b>'+esc(j.km===''?'—':j.km+' km')+'</b><span>Road distance</span></div><div><b>'+e.volume.toFixed(1)+' m³</b><span>Est. volume</span></div>';
      var selected=selectedItems();q('[data-selected]').innerHTML=selected.length?'<h3>Selected items</h3><ul class="tib-summary-list">'+selected.map(function(i){return '<li><span>'+esc(i.name)+'</span><span>× '+E.quantity(state.items[i.id])+'</span></li>';}).join('')+'</ul>':'<p class="tib-summary-note">Items will appear here as you add them.</p>';
      q('[data-breakdown]').innerHTML=e.reasons.length?'<div class="tib-notice"><strong>Manual review</strong><ul>'+e.reasons.map(function(r){return '<li>'+esc(r)+'</li>';}).join('')+'</ul></div>':e.total!==null?'<div class="tib-summary-line"><h3>Price breakdown</h3>'+rowsHtml(e)+'</div>':'';
      q('[data-crew-notice]').textContent=e.requiresTwo?'The selected inventory requires two movers. Please use the recommended team or choose two movers.':'One or two movers can be requested. Titan will confirm safe handling requirements.';
      q('[data-date-field]').hidden=v('dateType')!=='specific';
      q('[data-review]').innerHTML='<strong>'+(e.total===null?'Price to be confirmed':money(e.total))+'</strong><span>'+esc(address('pickup'))+' → '+esc(address('delivery'))+'</span><span>'+e.count+' items · '+e.crew+' movers · '+esc(dateLabel(j.date))+'</span>'+(e.total!==null?rowsHtml(e):'<p class="tib-muted">'+esc(e.reasons.join('; ')||'Titan will review your details.')+'</p>');
      return e;
    }
    function error(msg){var node=q('[data-error]');node.textContent=msg||'';node.hidden=!msg;if(msg)node.scrollIntoView({block:'nearest',behavior:'smooth'});return false;}
    function validate(step){
      if(step===0){if(!routeComplete())return error('Enter both pickup and delivery addresses, including their four-digit postcodes.');if(v('km')===''||!Number.isFinite(Number(v('km')))||Number(v('km'))<0||Number(v('km'))>5000)return error('Enter an estimated road distance in kilometres.');}
      if(step===1){if(!selectedItems().length)return error('Add at least one item to your move.');if(E.quantity(state.items.custom)&&!v('customNotes'))return error('Please describe your custom items.');}
      if(step===2&&v('crew')==='1'&&E.estimate(job(),cfg).requiresTwo)return error('Please select the recommended team or two movers for this inventory.');
      if(step===3&&v('dateType')==='specific'&&(!v('date')||v('date')<today()))return error('Select a valid date today or later.');
      return true;
    }
    function go(next){state.step=next;state.maxStep=Math.max(state.maxStep,next);qa('[data-pane]').forEach(function(p){p.hidden=Number(p.dataset.pane)!==next;});qa('[data-step-link]').forEach(function(b){var i=Number(b.dataset.stepLink);b.disabled=i>state.maxStep;b.classList.toggle('is-done',i<next);if(i===next)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});q('[data-back]').hidden=next===0;q('[data-next]').hidden=next===4;q('[data-submit]').hidden=next!==4;error('');update();var title=q('[data-pane="'+next+'"] h2');title.focus({preventScroll:true});title.scrollIntoView({block:'start',behavior:'smooth'});}
    app.addEventListener('click',function(evt){
      var b=evt.target.closest('button');if(!b||!app.contains(b))return;
      if(b.matches('[data-service]')){state.service=b.dataset.service;qa('[data-service]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});}
      if(b.matches('[data-cat]')){state.cat=b.dataset.cat;qa('[data-cat]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});renderInventory();}
      if(b.matches('[data-item]')){var id=b.dataset.item,delta=Number(b.dataset.delta),n=E.quantity((state.items[id]||0)+delta);state.items[id]=n;renderInventory();var focus=qa('[data-item]').find(function(x){return x.dataset.item===id&&Number(x.dataset.delta)===delta&&!x.disabled;});if(!focus)focus=qa('[data-item]').find(function(x){return x.dataset.item===id&&!x.disabled;});if(focus)focus.focus({preventScroll:true});}
      if(b.matches('[data-next]')){if(validate(state.step))go(state.step+1);return;}
      if(b.matches('[data-back]')){go(Math.max(0,state.step-1));return;}
      if(b.matches('[data-step-link]')){var target=Number(b.dataset.stepLink);if(target<=state.step){go(target);return;}for(var i=0;i<target;i++){if(!validate(i)){go(i);validate(i);return;}}go(target);return;}
      error('');update();
    });
    app.addEventListener('input',function(evt){if(evt.target.matches('[data-search]'))renderInventory();if(evt.target.matches('[data-v]')){error('');update();}});
    app.addEventListener('change',function(evt){if(evt.target.matches('[data-v]'))update();});
    form.addEventListener('submit',function(evt){
      if(state.step!==4){evt.preventDefault();if(validate(state.step))go(state.step+1);return;}
      for(var i=0;i<4;i++)if(!validate(i)){evt.preventDefault();go(i);validate(i);return;}
      if(v('name').length<2||!/^(\+?61|0)[\d\s().-]{8,14}$/.test(v('phone'))||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))||!v('agree')){evt.preventDefault();error('Please enter a valid name, Australian phone and email, and acknowledge the estimate conditions.');return;}
      var e=update(), j=job();
      var summary=['TITAN EXPRESS INSTANT BOOKING REQUEST','Service: '+services.find(function(s){return s[0]===state.service;})[1], 'Pickup: '+address('pickup'),'Delivery: '+address('delivery'),'Customer-estimated road distance: '+j.km+' km','Items: '+selectedItems().map(function(it){return it.name+' × '+E.quantity(state.items[it.id]);}).join(', '),'Estimated volume: '+e.volume+' m3','Requested team: '+e.crew,'Pickup stair flights: '+j.pickupStairs+', long carry: '+j.pickupLong,'Delivery stair flights: '+j.deliveryStairs+', long carry: '+j.deliveryLong,'Preferred date: '+dateLabel(j.date),'Preferred time: '+v('time'),'Priority: '+j.priority,'Assembly: '+j.assembly,'Special items: '+j.special,'Custom inventory: '+v('customNotes'),'Access notes: '+v('accessNotes'),'Additional notes: '+v('notes'),'Customer-visible indicative AUD estimate: '+(e.total===null?'MANUAL REVIEW':money(e.total)),'Price review reasons: '+e.reasons.join('; '),'Client-side estimate only — independently verify route, rates, capacity, tax, and availability before accepting.'].join('\n');
      q('[data-payload]').value=summary;
      if(cfg.demo){evt.preventDefault();q('[data-demo-done]').hidden=false;q('[data-demo-done]').scrollIntoView({block:'nearest',behavior:'smooth'});return;}
      q('[data-submit]').disabled=true;q('[data-submit]').textContent='Sending request…';
    });
    renderInventory();update();
  }
  function scan(el){if(el.matches&&el.matches('[data-tib]'))init(el);el.querySelectorAll('[data-tib]').forEach(init);}
  scan(document);
  document.addEventListener('shopify:section:load',function(e){scan(e.target);});
})();
