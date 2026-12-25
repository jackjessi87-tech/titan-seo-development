/* Titan Express indicative booking estimate. Pure functions; rates are AUD and editable in the Shopify section. */
(function (root, factory) {
  var engine = factory();
  if (typeof module === 'object' && module.exports) module.exports = engine;
  else root.TitanBookingPricing = engine;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  var defaults = Object.freeze({
    base: 79, minimum: 99, perKm: 2, perUnit: 12, secondMover: 60,
    stairFlight: 25, longCarry: 25, priority: 49, weekend: 35, afterHours: 50,
    maxKm: 150, maxVolume: 12, gstIncluded: false, demo: true
  });
  // Volume and handling units are planning assumptions, not measured item dimensions or load ratings.
  var items = [
    ['sofa2','2-seater sofa','living','sofa',1.5,2,true],
    ['sofa3','3-seater sofa','living','sofa',2.1,3,true],
    ['corner','Corner / modular sofa','living','sofa',3.2,4,true],
    ['armchair','Armchair / recliner','living','armchair',0.85,1,false],
    ['coffee','Coffee table','living','coffee',0.35,1,false],
    ['tv','TV','living','tv',0.3,1,false],
    ['tvunit','TV unit','living','tvunit',0.7,2,false],
    ['bookcase','Bookcase','living','bookcase',0.8,2,false],
    ['mirror','Mirror / artwork','living','mirror',0.2,1,false],
    ['ottoman','Ottoman','living','ottoman',0.45,1,false],
    ['singlebed','Single bed frame','bed','bed',0.75,2,false],
    ['queenbed','Double / queen bed frame','bed','bed',1.15,3,true],
    ['kingbed','King bed frame','bed','bed',1.4,3,true],
    ['singlemat','Single mattress','bed','mattress',0.55,1,false],
    ['queenmat','Double / queen mattress','bed','mattress',0.85,2,true],
    ['kingmat','King mattress','bed','mattress',1.1,3,true],
    ['wardrobe','Wardrobe','bed','wardrobe',1.5,3,true],
    ['dresser','Chest of drawers','bed','dresser',0.75,2,true],
    ['bedside','Bedside table','bed','bedside',0.2,1,false],
    ['cot','Cot','bed','cot',0.5,1,false],
    ['fridgebar','Bar fridge','appliance','fridge',0.3,1,false],
    ['fridge','Single-door fridge','appliance','fridge',0.9,3,true],
    ['fridgedouble','French-door fridge','appliance','fridge',1.4,4,true],
    ['washer','Washing machine','appliance','washer',0.5,2,true],
    ['dryer','Dryer','appliance','dryer',0.5,2,true],
    ['dishwasher','Dishwasher','appliance','dishwasher',0.5,2,true],
    ['table4','Dining table (4 seats)','living','dining',0.85,2,true],
    ['table8','Dining table (6–8 seats)','living','dining',1.45,3,true],
    ['chair','Dining chair','living','chair',0.2,1,false],
    ['desk','Desk','office','desk',0.8,2,true],
    ['officechair','Office chair','office','officechair',0.35,1,false],
    ['filing','Filing cabinet','office','filing',0.45,2,true],
    ['bike','Bicycle','outdoor','bike',0.5,1,false],
    ['bbq','BBQ','outdoor','bbq',0.8,2,true],
    ['outdoor','Outdoor setting','outdoor','outdoor',1.6,3,true],
    ['treadmill','Treadmill / gym equipment','outdoor','treadmill',1.4,4,true,true],
    ['plant','Pot plant','outdoor','plant',0.25,1,false],
    ['box','Moving box','boxes','box',0.12,0.5,false],
    ['suitcase','Suitcase','boxes','suitcase',0.15,0.5,false],
    ['marble','Marble / stone table','special','dining',1.6,4,true,true],
    ['piano','Piano','special','other',1.8,4,true,true],
    ['custom','Other / custom item','special','other',0,0,true,true]
  ].map(function (a) { return Object.freeze({ id:a[0], name:a[1], category:a[2], icon:a[3], volume:a[4], units:a[5], two:a[6], review:!!a[7] }); });
  var byId = Object.create(null);
  items.forEach(function (i) { byId[i.id] = i; });
  function positive(n, fallback) { n = Number(n); return Number.isFinite(n) && n >= 0 ? n : fallback; }
  function quantity(n) { return Math.min(99, Math.floor(positive(n, 0))); }
  function rateConfig(raw) {
    var cfg = Object.assign({}, defaults);
    Object.keys(defaults).forEach(function (k) { if (raw && typeof defaults[k] === 'number' && raw[k] !== undefined && raw[k] !== null && raw[k] !== '') cfg[k] = positive(raw[k], defaults[k]); });
    cfg.gstIncluded = !!(raw && raw.gstIncluded === true);
    cfg.demo = !(raw && raw.demo === false);
    return cfg;
  }
  function round(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }
  function estimate(job, raw) {
    var c = rateConfig(raw), counts = job.items || {}, volume = 0, units = 0, count = 0, two = false, reasons = [];
    Object.keys(counts).forEach(function (id) {
      var item = byId[id], qty = quantity(counts[id]);
      if (!qty) return;
      if (!item) { reasons.push('Unrecognised inventory item'); return; }
      volume += item.volume * qty; units += item.units * qty; count += qty; two = two || item.two;
      if (item.review) reasons.push(item.name + ' requires a manual review');
    });
    if (job.special) reasons.push('Heavy, fragile or oversized item requires a manual review');
    if (volume > c.maxVolume) reasons.push('Inventory exceeds the configured van volume');
    if (job.assembly) reasons.push('Dismantling or assembly requires a manual review');
    if (job.accessUnknown) reasons.push('Access requires confirmation');
    var km = job.km === '' || job.km == null ? null : Number(job.km);
    if (km !== null && (!Number.isFinite(km) || km < 0)) km = null;
    if (km !== null && km > c.maxKm) reasons.push('Route is outside the instant-estimate distance');
    if (job.crew === '1' && two) reasons.push('Selected inventory needs at least two movers');
    var crew = job.crew === '2' || two ? 2 : 1;
    var date = /^\d{4}-\d{2}-\d{2}$/.test(job.date || '') ? new Date(job.date + 'T12:00:00Z') : null;
    var weekend = date && [0,6].indexOf(date.getUTCDay()) >= 0;
    var rows = [
      ['Vehicle & dispatch', round(c.base)], ['Driving distance', round((km || 0) * c.perKm)],
      ['Item handling', round(units * c.perUnit)], ['Second mover', crew === 2 ? round(c.secondMover) : 0],
      ['Stair flights', round((quantity(job.pickupStairs) + quantity(job.deliveryStairs)) * c.stairFlight)],
      ['Long carry', round(((job.pickupLong ? 1 : 0) + (job.deliveryLong ? 1 : 0)) * c.longCarry)],
      ['Priority request', job.priority ? round(c.priority) : 0], ['Weekend', weekend ? round(c.weekend) : 0],
      ['After-hours request', job.afterHours ? round(c.afterHours) : 0]
    ];
    var subtotal = round(rows.reduce(function (n, row) { return n + row[1]; }, 0));
    if (subtotal < c.minimum) rows.push(['Minimum charge adjustment', round(c.minimum - subtotal)]);
    var incomplete = count === 0 || km === null || !job.routeComplete;
    var total = incomplete || reasons.length ? null : round(Math.max(c.minimum, subtotal));
    return { count:count, volume:round(volume), units:round(units), crew:crew, requiresTwo:two, reasons:Array.from(new Set(reasons)), incomplete:incomplete, rows:rows, total:total, gstIncluded:c.gstIncluded, demo:c.demo };
  }
  return { defaults:defaults, catalog:items, byId:byId, rateConfig:rateConfig, estimate:estimate, quantity:quantity };
});
