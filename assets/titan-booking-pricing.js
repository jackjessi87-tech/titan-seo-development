/* Titan Express — draft time-based estimates. Merchant approval required before production. */
(function(root,factory){var e=factory();if(typeof module==='object'&&module.exports)module.exports=e;else root.TitanBookingPricing=e;})(typeof globalThis==='object'?globalThis:this,function(){
  'use strict';
  var defaults=Object.freeze({standardFirst:9900,standardBlock:4950,vipFirst:15400,vipBlock:7700,expressFirst:19800,expressBlock:9900,includedKm:25,driveKmh:40,stairMinutes:10,maxKm:150,maxVolume:12,demo:true});
  // Handling times are estimated combined loading/unloading minutes; not measured handling guarantees.
  // The supplied draft covers sofas (15–20), fridge (20), washer (15), wardrobe (20), mattress (10).
  // Other times and capacity weights are provisional assumptions for merchant review.
  var items=[
    ['sofa2','2-seat sofa','sofas','sofa',1.25,15,1],['sofa3','3-seat sofa','sofas','sofa',1.65,20,1],['sofa4','4-seat sofa','sofas','sofa',2.35,20,1],['corner','L-shaped / modular sofa','sofas','sofa',3,20,1],['sofabed','Sofa bed','sofas','sofa',1.8,20,1],['recliningsofa','Reclining sofa','sofas','sofa',2,20,1],['armchair','Armchair / recliner','chairs','armchair',.75,15,1],['ottoman','Ottoman','living','ottoman',.35,5,0],
    ['wardrobe1','Single wardrobe','wardrobes','wardrobe',.7,20,1],['wardrobe2','Double wardrobe','wardrobes','wardrobe',1.3,20,1],['wardrobe3','Triple wardrobe','wardrobes','wardrobe',2,20,1],['dresser','Chest of drawers','wardrobes','dresser',.7,15,1],['bedside','Bedside cabinet','wardrobes','bedside',.2,5,0],['buffet','Buffet / sideboard','wardrobes','buffet',1,15,1],['bookcase','Bookcase','wardrobes','bookcase',.8,15,1],['shelving','Shelving unit','wardrobes','shelving',.8,15,1],
    ['singlebed','Single bed frame','beds','bed',.6,15,1],['ksbed','King single bed frame','beds','bed',.65,15,1],['doublebed','Double bed frame','beds','bed',.9,20,1],['queenbed','Queen bed frame','beds','bed',1,20,1],['kingbed','King bed frame','beds','bed',1.3,20,1],['singlemat','Single mattress','beds','mattress',.45,10,0],['ksmat','King single mattress','beds','mattress',.55,10,0],['doublemat','Double mattress','beds','mattress',.7,10,1],['queenmat','Queen mattress','beds','mattress',.85,10,1],['kingmat','King mattress','beds','mattress',1,10,1],['cot','Cot','beds','cot',.5,10,0],['bunkbed','Bunk bed','beds','bunkbed',1.3,20,1],['base','Bed base','beds','bed',.9,15,1],
    ['coffee','Coffee table','tables','coffee',.3,8,0],['table4','Dining table (up to 4 seats)','tables','dining',.85,15,1],['table6','Dining table (6 seats)','tables','dining',1.1,20,1],['table8','Dining table (8+ seats)','tables','dining',1.45,20,1],['side','Side table','tables','sidetable',.2,5,0],['desk','Office desk','tables','desk',.7,15,1],['largedesk','Large / corner desk','tables','desk',1.3,20,1],['console','Console table','tables','sidetable',.35,8,0],
    ['chair','Dining chair','chairs','chair',.2,5,0],['stool','Bar stool','chairs','barstool',.2,5,0],['officechair','Office chair','chairs','officechair',.35,5,0],['bench','Dining bench','chairs','chair',.5,10,0],
    ['tvsmall','Television up to 55 inches','electronics','tv',.25,10,0],['tvlarge','Television 56–75 inches','electronics','tv',.4,15,1],['tvextra','Television larger than 75 inches','electronics','tv',.5,20,1,1],['tvunit','TV entertainment unit','electronics','tvunit',.7,15,1],['monitor','Computer monitor','electronics','monitor',.15,5,0],
    ['fridgebar','Bar fridge','appliances','fridge',.3,20,0],['fridge','Single-door fridge','appliances','fridge',.9,20,1],['fridgedouble','Double-door / French-door fridge','appliances','fridge',1.4,20,1],['freezer','Chest freezer','appliances','fridge',.8,20,1],['washer','Washing machine','appliances','washer',.5,15,1],['dryer','Dryer','appliances','dryer',.5,15,1],['dishwasher','Dishwasher','appliances','dishwasher',.5,15,1],['microwave','Microwave','appliances','microwave',.12,5,0],
    ['smallbox','Small moving box','boxes','box',.06,3,0],['box','Medium moving box','boxes','box',.12,4,0],['largebox','Large moving box','boxes','box',.2,5,0],['suitcase','Suitcase / bag','boxes','suitcase',.15,4,0],['tub','Storage tub','boxes','tub',.12,4,0],['pram','Pram','boxes','pram',.4,5,0],
    ['rug','Rug','living','rug',.15,5,0],['mirror','Mirror','living','mirror',.2,10,0],['lamp','Floor lamp','living','lamp',.15,5,0],['artwork','Artwork','living','artwork',.2,10,0],['filing','Filing cabinet','office','filing',.45,15,1],
    ['bike','Bicycle','outdoor','bike',.5,8,0],['bbq','BBQ','outdoor','bbq',.8,15,1],['outdoor','Outdoor setting','outdoor','outdoor',1.6,20,1],['plant','Pot plant','outdoor','plant',.25,5,0],['treadmill','Treadmill / gym equipment','special','treadmill',1.4,20,1,1],['marble','Marble / stone table','special','dining',1.6,20,1,1],['piano','Upright piano','special','piano',1.8,20,1,1],['pooltable','Pool table','special','pooltable',2,20,1,1],['custom','Custom item','special','other',0,0,0,1]
  ].map(function(a){return Object.freeze({id:a[0],name:a[1],category:a[2],icon:a[3],volume:a[4],minutes:a[5],needsHelp:!!a[6],review:!!a[7]});});
  var byId=Object.create(null);items.forEach(function(i){byId[i.id]=i;});
  // NSW Government statewide dates: https://www.nsw.gov.au/about-nsw/public-holidays
  // Bank-only holidays excluded. Dates outside the verified 2026–2027 horizon require manual confirmation.
  var holidays=new Set(['2026-01-01','2026-01-26','2026-04-03','2026-04-04','2026-04-05','2026-04-06','2026-04-25','2026-04-27','2026-06-08','2026-10-05','2026-12-25','2026-12-26','2026-12-28','2027-01-01','2027-01-26','2027-03-26','2027-03-27','2027-03-28','2027-03-29','2027-04-25','2027-04-26','2027-06-14','2027-10-04','2027-12-25','2027-12-26','2027-12-27','2027-12-28']);
  function positive(n,f){n=Number(n);return Number.isFinite(n)&&n>=0?n:f;}
  function quantity(n){return Math.min(99,Math.floor(positive(n,0)));}
  function config(raw){var c=Object.assign({},defaults);Object.keys(defaults).forEach(function(k){if(raw&&typeof defaults[k]==='number'&&raw[k]!==undefined&&raw[k]!==null&&raw[k]!=='')c[k]=positive(raw[k],defaults[k]);});c.driveKmh=Math.max(1,c.driveKmh);c.demo=!(raw&&raw.demo===false);return c;}
  function validDate(d){if(!/^\d{4}-\d{2}-\d{2}$/.test(d||''))return false;var dt=new Date(d+'T12:00:00Z');return Number.isFinite(dt.getTime())&&dt.toISOString().slice(0,10)===d;}
  function dayType(date){if(!validDate(date)||date<'2026-01-01'||date>'2027-12-31')return 'unknown';if(holidays.has(date))return 'holiday';return [0,6].includes(new Date(date+'T12:00:00Z').getUTCDay())?'weekend':'weekday';}
  function minutesOfDay(t){if(!/^\d{2}:\d{2}$/.test(t||''))return null;var a=t.split(':').map(Number);return a[0]<24&&a[1]<60?a[0]*60+a[1]:null;}
  function availableSpeeds(date,time){var d=dayType(date),t=minutesOfDay(time);if(d==='holiday'||d==='unknown'||t===null)return [];return d==='weekend'||t<450||t>960?['express']:['standard','vip','express'];}
  function haversine(a,b){var rad=Math.PI/180,lat1=a[2]*rad,lat2=b[2]*rad,dlat=lat2-lat1,dlon=(b[3]-a[3])*rad;var h=Math.sin(dlat/2)**2+Math.cos(lat1)*Math.cos(lat2)*Math.sin(dlon/2)**2;return 6371*2*Math.asin(Math.sqrt(Math.max(0,Math.min(1,h))));}
  // Deliberately approximate, not a road-routing service. Minimum 3km per leg for same-suburb trips.
  function approximateRoute(points){if(points.length<2||points.some(function(p){return !p||!Number.isFinite(p[2])||!Number.isFinite(p[3]);}))return null;var km=0;for(var i=1;i<points.length;i++)km+=Math.max(3,haversine(points[i-1],points[i])*1.35);return Math.round(km);}
  function estimate(job,raw){
    var c=config(raw),totalItems=0,volume=0,handling=0,needsHelp=false,reasons=[],counts=job.items||{};
    Object.keys(counts).forEach(function(id){var qty=quantity(counts[id]),it=byId[id];if(!qty)return;if(!it){reasons.push('Unknown item needs review');return;}totalItems+=qty;volume+=it.volume*qty;handling+=it.minutes*qty;needsHelp=needsHelp||it.needsHelp;if(it.review)reasons.push(it.name+' requires individual assessment');});
    if(job.crew==='2')reasons.push('This online service is available for one man and van only');
    if(needsHelp&&!job.help)reasons.push('Suitable loading and unloading assistance must be confirmed');
    if(job.special)reasons.push('Heavy, fragile or oversized goods require individual assessment');
    if(job.assembly)reasons.push('Dismantling or assembly requires individual assessment');
    if(job.accessUnknown||job.longCarry)reasons.push('Unusual or uncertain access requires individual assessment');
    if(volume>c.maxVolume)reasons.push('Estimated load exceeds the draft van capacity limit');
    var km=job.km===''||job.km==null?null:Number(job.km);
    if(km!==null&&(!Number.isFinite(km)||km<0))km=null;
    if(km!==null&&km>c.maxKm)reasons.push('Distance exceeds the draft online quoting limit');
    var stairs=quantity(job.stairs)*c.stairMinutes,extraDrive=km===null?0:Math.max(0,km-c.includedKm)*60/c.driveKmh;
    var minutes=handling+stairs+extraDrive,blocks=Math.max(1,Math.ceil(minutes/30)),types=availableSpeeds(job.date,job.time);
    var rate=job.speed&&types.includes(job.speed)?job.speed:types[0]||null;
    if(job.date&&dayType(job.date)==='holiday')reasons.push('NSW public holiday — please call Titan for a quote');
    if(job.date&&dayType(job.date)==='unknown')reasons.push('Public-holiday calendar not verified for this date');
    var incomplete=!job.routeComplete||km===null||totalItems===0||!validDate(job.date)||minutesOfDay(job.time)===null;
    var price=null,first=null,extra=null;
    if(!incomplete&&!reasons.length&&rate){first=c[rate+'First'];extra=(blocks-1)*c[rate+'Block'];price=Math.round(first+extra)/100;}
    return {count:totalItems,volume:Math.round(volume*100)/100,handling:handling,stairs:stairs,extraDrive:Math.round(extraDrive*10)/10,minutes:Math.round(minutes*10)/10,billedMinutes:blocks*30,blocks:blocks,needsHelp:needsHelp,reasons:Array.from(new Set(reasons)),incomplete:incomplete,total:price,first:first===null?null:first/100,extra:extra===null?null:extra/100,speed:rate,speeds:types,dayType:dayType(job.date),demo:c.demo};
  }
  // An indicative price for display only. Never use this result to confirm a booking.
  // If no date is selected, use a non-holiday weekday and the standard daytime rate.
  // If suitable assistance is the only obstacle, show a conditional price, not an approved quote.
  function indicativeEstimate(job,raw,referenceDate){
    var sample=Object.assign({},job),weekdayGuide=!sample.date;
    if(weekdayGuide){
      var d=new Date(referenceDate+'T12:00:00Z');
      for(var i=0;i<14&&Number.isFinite(d.getTime());i++,d.setUTCDate(d.getUTCDate()+1)){
        var candidate=d.toISOString().slice(0,10);
        if(dayType(candidate)==='weekday'){sample.date=candidate;break;}
      }
      sample.time='09:00';sample.speed='standard';
    }
    var actual=estimate(sample,raw),conditional=false;
    if(actual.total===null&&actual.needsHelp&&!sample.help&&sample.crew!=='2'){
      var assisted=estimate(Object.assign({},sample,{help:true}),raw);
      if(assisted.total!==null){actual=assisted;conditional=true;}
    }
    return Object.assign({},actual,{weekdayGuide:weekdayGuide,conditionalHelp:conditional});
  }
  return {defaults:defaults,catalog:items,byId:byId,rateConfig:config,estimate:estimate,indicativeEstimate:indicativeEstimate,quantity:quantity,dayType:dayType,availableSpeeds:availableSpeeds,approximateRoute:approximateRoute};
});
