/* TB_ICONS - inline SVG icon set for the Titan one-man-and-van booking page.
 * Style: 24x24 viewBox, stroke="currentColor", fill="none", stroke-width 1.75,
 * round caps and joins, geometric shapes that read at 20px on a phone.
 * No text, no gradients, no images, no scripts. Each root carries
 * aria-hidden="true" focusable="false" (decorative; label the control instead).
 * Usage: el.innerHTML = TB_ICONS.van;  size with CSS (svg { width:24px; height:24px }).
 * Checked by src/icons_check.js, previewed in ../icons-preview.html.
 */
window.TB_ICONS = {
  /* ---- transport ---- */
  van: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2.5 16V7A1.5 1.5 0 0 1 4 5.5h9.6a2 2 0 0 1 1.6.8l3.3 4.7h1a2 2 0 0 1 2 2v3"/><path d="M13.6 5.5V11h4.9"/><path d="M2.5 16h2M8.5 16h7M19.5 16h2"/><circle cx="6.5" cy="16.5" r="2"/><circle cx="17.5" cy="16.5" r="2"/></svg>',
  truck: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2.5 16V6.5A1.5 1.5 0 0 1 4 5h9.5a1 1 0 0 1 1 1v10"/><path d="M14.5 9h3.5l3.5 4.2V16"/><path d="M2.5 16h2M8.5 16h7M19.5 16h2"/><circle cx="6.5" cy="16.5" r="2"/><circle cx="17.5" cy="16.5" r="2"/></svg>',

  /* ---- urgency / time / place ---- */
  bolt: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  flame: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 22a6.5 6.5 0 0 1-6.5-6.5c0-2.6 1.3-4.6 3.2-6.6.4 1.1 1.1 1.9 2.3 2.4C10.6 7.4 11.2 4.6 13 2.5c2.9 3 5.5 6.5 5.5 13A6.5 6.5 0 0 1 12 22z"/></svg>',
  calendar: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  clock: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  pin: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 22s7-6.2 7-12A7 7 0 0 0 5 10c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  flag: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 21V4"/><path d="M5 4h12.5l-3 4 3 4H5"/></svg>',
  swap: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8 20V4m0 0L4.5 7.5M8 4l3.5 3.5"/><path d="M16 4v16m0 0 3.5-3.5M16 20l-3.5-3.5"/></svg>',

  /* ---- contact / ui ---- */
  phone: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 3h3.5l2 5-2.5 1.5a11 11 0 0 0 6.5 6.5L16 13.5l5 2V19a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
  mail: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  info: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4.5M12 8h.01"/></svg>',
  check: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  close: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  chevronLeft: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m15 6-6 6 6 6"/></svg>',
  chevronRight: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m9 6 6 6-6 6"/></svg>',
  chevronDown: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>',
  /* two overlapping squares: the copy-the-reference button on the confirmation */
  copy: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/></svg>',
  plus: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14"/></svg>',

  /* ---- address / people / notes ---- */
  building: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2.5 21h19"/><path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3h11A1.5 1.5 0 0 1 19 4.5V21"/><path d="M10 21v-4.5h4V21"/><path d="M8.5 7.5h2M13.5 7.5h2M8.5 11.5h2M13.5 11.5h2"/></svg>',
  user: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg>',
  note: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 3H6a1.5 1.5 0 0 0-1.5 1.5v15A1.5 1.5 0 0 0 6 21h12a1.5 1.5 0 0 0 1.5-1.5V8.5z"/><path d="M14 3v5.5h5.5"/><path d="M8 13h8M8 17h5"/></svg>',

  /* ---- access ---- */
  stairs: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2.5 21h4.5v-4.5h4.5V12h4.5V7.5h4.5V3"/></svg>',
  lift: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M9 16V8m0 0-2.5 2.5M9 8l2.5 2.5"/><path d="M15 8v8m0 0-2.5-2.5M15 16l2.5-2.5"/></svg>',
  ground: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2.5 21h19"/><path d="M5.5 21V5.5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2V21"/><path d="M15 11.5v2"/></svg>',
  /* an open hand ("need a hand"): the heavy-items warning on the What and Notes steps */
  hand: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7.5 13.5V6.25a1.5 1.5 0 0 1 3 0v5.25"/><path d="M10.5 11.5V4.75a1.5 1.5 0 0 1 3 0v6.75"/><path d="M13.5 11.5V6a1.5 1.5 0 0 1 3 0v6"/><path d="M16.5 12V8.25a1.5 1.5 0 0 1 3 0V15a6.5 6.5 0 0 1-6.5 6.5h-1.6a6.5 6.5 0 0 1-5.2-2.6l-2.9-3.9a1.5 1.5 0 0 1 2.4-1.8l1.8 2.3"/></svg>',

  /* ---- furniture ---- */
  sofa2: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 11V7.5A1.5 1.5 0 0 1 6.5 6h11A1.5 1.5 0 0 1 19 7.5V11"/><path d="M3 18a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-5a2 2 0 0 0-4 0v1H7v-1a2 2 0 0 0-4 0z"/><path d="M12 6v8"/><path d="M5 19v1.5M19 19v1.5"/></svg>',
  sofa3: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 11V7.5A1.5 1.5 0 0 1 6.5 6h11A1.5 1.5 0 0 1 19 7.5V11"/><path d="M3 18a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-5a2 2 0 0 0-4 0v1H7v-1a2 2 0 0 0-4 0z"/><path d="M9.7 6v8M14.3 6v8"/><path d="M5 19v1.5M19 19v1.5"/></svg>',
  armchair: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 11V6.5A2.5 2.5 0 0 1 9.5 4h5A2.5 2.5 0 0 1 17 6.5V11"/><path d="M5 18a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a2 2 0 0 0-4 0v1H9v-1a2 2 0 0 0-4 0z"/><path d="M7 19v1.5M17 19v1.5"/></svg>',
  coffeeTable: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2.5" y="9" width="19" height="3" rx="1.5"/><path d="M5.5 12v8M18.5 12v8"/><path d="M5.5 16.5h13"/></svg>',
  diningTable: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 20V5m0 8h3"/><path d="M21 20V5m0 8h-3"/><path d="M5 9h14"/><path d="M8.5 9v11M15.5 9v11"/></svg>',
  chair: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M7 9.5h10"/><path d="M5 14h14"/></svg>',
  mattress: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2.5" y="7" width="19" height="10" rx="2.5"/><path d="M2.5 10.5h19"/><path d="M7.5 13.75h.01M12 13.75h.01M16.5 13.75h.01"/></svg>',
  bedFrame: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 21v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7"/><path d="M3 17.5h18"/><path d="M6 12V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6"/></svg>',
  wardrobe: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5" y="2.5" width="14" height="17" rx="1.5"/><path d="M12 2.5v17"/><path d="M10 10v2.5M14 10v2.5"/><path d="M7 19.5V21M17 19.5V21"/></svg>',
  drawers: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 9h16M4 15h16"/><path d="M10.5 6h3M10.5 12h3M10.5 18h3"/></svg>',
  tv: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2.5" y="4" width="19" height="12" rx="2"/><path d="M12 16v4M8 20h8"/></svg>',

  /* ---- appliances ---- */
  fridge: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5.5" y="2.5" width="13" height="19" rx="2"/><path d="M5.5 9.5h13"/><path d="M9 5.5v1.5M9 12.5v3.5"/></svg>',
  washer: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="4" y="2.5" width="16" height="19" rx="2"/><path d="M4 8h16"/><path d="M7.5 5.25h.01M11.5 5.25h5"/><circle cx="12" cy="14.5" r="4"/><path d="M9.75 15.25c.75-.75 1.5-.75 2.25 0s1.5.75 2.25 0"/></svg>',
  dryer: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="4" y="2.5" width="16" height="19" rx="2"/><path d="M4 8h16"/><path d="M7.5 5.25h.01M10.5 5.25h.01"/><circle cx="12" cy="14.5" r="4"/><circle cx="12" cy="14.5" r="1.25"/></svg>',
  dishwasher: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="4" y="2.5" width="16" height="19" rx="2"/><path d="M4 7.5h16"/><path d="M7.5 5h.01M10.5 5h.01"/><path d="M8.5 12v5M12 12v5M15.5 12v5"/></svg>',

  /* ---- office / storage / misc items ---- */
  desk: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2.5 7.5h19"/><path d="M4.5 7.5V20M19.5 7.5V20"/><path d="M12.5 7.5V15h7"/><path d="M15 11.25h2"/></svg>',
  bookcase: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="4" y="2.5" width="16" height="19" rx="1.5"/><path d="M4 8.5h16M4 14.5h16"/><path d="M8 5v3.5M11 5v3.5M13.5 11v3.5M16.5 11v3.5M9.5 18v3.5"/></svg>',
  outdoor: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 3c-3 1.6-4.5 4.8-4.5 9M12 3c3 1.6 4.5 4.8 4.5 9"/><path d="M12 12v8a1.75 1.75 0 0 0 3.5 0"/></svg>',
  officeChair: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="8" y="3" width="8" height="8" rx="2"/><path d="M6 13.5h12"/><path d="M12 11v7"/><path d="m7.5 21 4.5-3 4.5 3"/></svg>',
  box: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m12 2.5 8.5 4.5v10L12 21.5 3.5 17V7z"/><path d="m3.5 7 8.5 4.5 8.5-4.5M12 11.5v10"/><path d="m7.75 4.75 8.5 4.5"/></svg>',
  bag: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 8h15l-.9 11.4a1.5 1.5 0 0 1-1.5 1.6H6.9a1.5 1.5 0 0 1-1.5-1.6z"/><path d="M8.5 8V6a3.5 3.5 0 0 1 7 0v2"/></svg>',
  filingCabinet: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="6" y="2.5" width="12" height="19" rx="1.5"/><path d="M6 12h12"/><path d="M10 7h4M10 17h4"/></svg>',
  treadmill: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2.5" y="16" width="14" height="3.5" rx="1.75"/><path d="M16.5 17.75h2"/><path d="M18.5 19.5V8A1.5 1.5 0 0 0 17 6.5H9.5"/></svg>',
  bbq: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.5 11h17"/><path d="M4.5 11a7.5 7.5 0 0 0 15 0"/><path d="M5 11a7 7 0 0 1 14 0"/><path d="M12 4V2.5"/><path d="m9 16.9-2 4.1M15 16.9l2 4.1"/></svg>',
  flatpack: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m2.5 10.5 9.5-4 9.5 4-9.5 4z"/><path d="M2.5 10.5v3.5l9.5 4 9.5-4v-3.5"/><path d="M12 14.5V18"/></svg>',
  other: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M8 12h.01M12 12h.01M16 12h.01"/></svg>',

  /* ---- trust ---- */
  star: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3l2.35 6.26 6.69.3-5.24 4.18 1.78 6.45L12 16.5l-5.58 3.69 1.78-6.45-5.24-4.18 6.69-.3z"/></svg>',
  /* plain tick-in-circle for "what's included" (deliberately not a shield) */
  included: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.75 2.75L16.5 9.5"/></svg>'
};

/* ---- catalogue icons (part 1 of the booking upgrade) ----
 * Same style as above. Stored as the drawing only and wrapped once, so 60 more icons cost little.
 * TB_ITEM_ICON maps a catalogue item key to the closest drawing; an item not listed uses the icon named in the catalogue.
 * No image files, no outside requests.
 */
(function (I) {
  var OPEN = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">';
  var MORE = {
    /* bedroom and nursery */
    cot: '<path d="M4 4.5V20M20 4.5V20"/><path d="M4 8h16M4 16h16"/><path d="M8 8v8M12 8v8M16 8v8"/>',
    bunk: '<path d="M4 3v18M20 3v18"/><path d="M4 7h16M4 10h16M4 15.5h16M4 18.5h16"/>',
    headboard: '<path d="M3 20V9a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v11"/><path d="M3 14.5h18"/>',
    mirror: '<ellipse cx="12" cy="10" rx="5.5" ry="7.5"/><path d="M12 17.5V21M8.5 21h7"/><path d="m10 9.5 2.5-2.5"/>',
    clothesRack: '<path d="M5 21V4.5h14V21"/><path d="M3 21h4M17 21h4"/><path d="M9.5 4.5V8M14.5 4.5V8"/><path d="m7.5 11 2-3 2 3zM12.5 11l2-3 2 3z"/>',
    pram: '<path d="M12 11V4a7 7 0 0 1 7 7z"/><path d="M5 11h14a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5z"/><path d="M5 11 3.5 6H2"/><circle cx="8.5" cy="19" r="1.75"/><circle cx="15.5" cy="19" r="1.75"/>',
    /* living */
    ottoman: '<rect x="4" y="9" width="16" height="8.5" rx="2.5"/><path d="M4 12.5h16"/><path d="M7 17.5V20M17 17.5V20"/>',
    beanbag: '<path d="M12 4c2 0 2.5 2 4.5 5s4 5.5 4 8-3.5 3.5-8.5 3.5S3.5 19.5 3.5 17s2-5 4-8S10 4 12 4z"/><path d="M10.5 7.5c1 .700 2 .700 3 0"/>',
    cabinet: '<rect x="3" y="5" width="18" height="13" rx="1.5"/><path d="M12 5v13"/><path d="M10 11v2M14 11v2"/><path d="M5.5 18v2.5M18.5 18v2.5"/>',
    lamp: '<path d="M8.5 3h7L18 9H6z"/><path d="M12 9v12M8.5 21h7"/>',
    rug: '<circle cx="6" cy="15" r="3.5"/><path d="M6 11.5h13a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H6"/><path d="M6 15h.01"/>',
    artwork: '<rect x="3" y="4.5" width="18" height="15" rx="1.5"/><path d="m6 16 4-4.5 3 3 2-2 3 3.5"/><circle cx="15.5" cy="9" r="1.25"/>',
    speaker: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><circle cx="12" cy="14.5" r="3.25"/><circle cx="12" cy="7" r="1.25"/>',
    clock: '<rect x="7.5" y="2.5" width="9" height="19" rx="1.5"/><circle cx="12" cy="7.5" r="2.75"/><path d="M12 6.25v1.25l.9.6"/><path d="M12 12.5v3.5"/><circle cx="12" cy="17.25" r="1.25"/>',
    aquarium: '<rect x="3" y="5.5" width="18" height="12.5" rx="1.5"/><path d="M3 9h18"/><path d="M8.5 13.5c1.5-1.6 4-1.6 5.5 0-1.5 1.6-4 1.6-5.5 0z"/><path d="m14 13.5 2-1.5v3z"/><path d="M6 18v2.5M18 18v2.5"/>',
    statue: '<circle cx="12" cy="5.5" r="2.5"/><path d="M8 13.5c0-3 1.5-4.5 4-4.5s4 1.5 4 4.5"/><rect x="7" y="13.5" width="10" height="3"/><path d="M8.5 16.5v4M15.5 16.5v4M5.5 20.5h13"/>',
    arcade: '<path d="M7 21V4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5V21z"/><rect x="9.25" y="5.5" width="5.5" height="4.5" rx=".5"/><path d="M7 13h10"/><path d="M10.5 15.5v2.25M14 16.5h.01"/>',
    /* seating */
    stool: '<rect x="6" y="5" width="12" height="3" rx="1.5"/><path d="M8 8 6.5 21M16 8l1.5 13"/><path d="M7.25 15h9.5"/>',
    bench: '<path d="M4 5.5V20M20 5.5V20"/><path d="M4 8h16M4 11h16"/><path d="M2.5 15h19"/>',
    /* kitchen and laundry */
    oven: '<rect x="4" y="2.5" width="16" height="19" rx="2"/><path d="M4 8h16"/><path d="M7.5 5.25h.01M10.5 5.25h.01M13.5 5.25h.01M16.5 5.25h.01"/><rect x="7.5" y="11" width="9" height="7" rx="1"/>',
    microwave: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><rect x="5.5" y="9" width="9" height="6" rx="1"/><path d="M18 9.5h.01M18 12h.01M18 14.5h.01"/>',
    freezer: '<rect x="3" y="7.5" width="18" height="12" rx="1.5"/><path d="M3 11h18"/><path d="M10 9.25h4"/><path d="M12 13v4.5M10 14.1l4 2.3M14 14.1l-4 2.3"/><path d="M6 19.5V21M18 19.5V21"/>',
    airCon: '<rect x="6.5" y="3" width="11" height="16" rx="2"/><path d="M9.5 6.5h5M9.5 9.25h5"/><path d="M12 14h.01"/><path d="M8.5 19v2M15.5 19v2"/>',
    fan: '<circle cx="12" cy="9.5" r="6.5"/><circle cx="12" cy="9.5" r="1.25"/><path d="M12 8.25V5.25M13.1 10.1l2.6 1.5M10.9 10.1l-2.6 1.5"/><path d="M12 16v4.5M8.5 20.5h7"/>',
    vacuum: '<rect x="3" y="13" width="11" height="6" rx="3"/><circle cx="6.5" cy="20" r="1.25"/><path d="M14 15.5c2.5 0 3.5-1.5 3.5-4V4.5"/><path d="M15.5 4.5h4"/>',
    ironing: '<path d="M2.5 6h19v.500a4 4 0 0 1-4 2H2.5z"/><path d="m7 8.5 9 12M16 8.5l-9 12"/>',
    sewing: '<rect x="3.5" y="18" width="17" height="2.5" rx="1"/><path d="M6 18V8a2 2 0 0 1 2-2h10a1.5 1.5 0 0 1 1.5 1.5V10H11v8"/><path d="M16.5 10v3.5"/>',
    /* outdoor and garden */
    plant: '<path d="M7 14h10l-1.2 6.2a1 1 0 0 1-1 .8H9.2a1 1 0 0 1-1-.8z"/><path d="M12 14V8.5"/><path d="M12 9c0-3-2-5-5-5 0 3 2 5 5 5zM12 11.5c0-2.5 2-4.5 5-4.5 0 2.5-2 4.5-5 4.5z"/>',
    mower: '<path d="M4 17v-3a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v3"/><path d="M8 12V9.5h3.5V12"/><path d="M14.5 12.5 20 4h1.5"/><circle cx="6" cy="18.5" r="2"/><circle cx="13.5" cy="18.5" r="2"/>',
    wheelbarrow: '<path d="M2.5 6.5H5L7.5 14H16l4-7H7"/><path d="M7.5 14 5 20"/><circle cx="15" cy="18" r="2.5"/>',
    ladder: '<path d="M8 2.5v19M16 2.5v19"/><path d="M8 6.5h8M8 10.5h8M8 14.5h8M8 18.5h8"/>',
    trampoline: '<ellipse cx="12" cy="10" rx="9.5" ry="3.5"/><path d="M4 12.5V20M20 12.5V20M12 13.5V20"/>',
    swing: '<path d="M3 20.5 7 4h10l4 16.5"/><path d="M10 4v9.5M14 4v9.5"/><path d="M9 13.5h6"/>',
    kennel: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-5a2.5 2.5 0 0 1 5 0v5"/>',
    spa: '<path d="M3 11h18v5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M8 7.5c-1-1 1-2 0-3M12 7.5c-1-1 1-2 0-3M16 7.5c-1-1 1-2 0-3"/>',
    /* office */
    computer: '<rect x="4" y="3.5" width="16" height="10.5" rx="1.5"/><path d="M12 14v2.5M9 16.5h6"/><rect x="5" y="18.5" width="14" height="2.5" rx="1"/>',
    printer: '<path d="M7 8V3.5h10V8"/><rect x="3.5" y="8" width="17" height="8.5" rx="1.5"/><rect x="7" y="13.5" width="10" height="7"/><path d="M17.5 11h.01"/>',
    whiteboard: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="m7 16-2 5M17 16l2 5"/><path d="M7 8.5h6M7 11.5h4"/>',
    safe: '<rect x="4" y="3.5" width="16" height="16" rx="2"/><circle cx="12" cy="11.5" r="3.25"/><path d="M12 8.25V7M12 16v-1.25M15.25 11.5h1.25M7.5 11.5h1.25"/><path d="M7 19.5V21M17 19.5V21"/>',
    /* boxes and small things */
    suitcase: '<rect x="5" y="7" width="14" height="13" rx="2"/><path d="M9.5 7V4.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V7"/><path d="M9 10.5v6M15 10.5v6"/><path d="M8 20v1.5M16 20v1.5"/>',
    bin: '<path d="M6.5 7h11l-1 13a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1z"/><path d="M5 7h14M9 4.5h6"/><path d="M10 11v6M14 11v6"/>',
    basket: '<path d="M4 9h16l-1.5 10.6a1 1 0 0 1-1 .9h-11a1 1 0 0 1-1-.9z"/><path d="m9 9 3-5 3 5"/><path d="M9 13v4M12 13v4M15 13v4"/>',
    cooler: '<rect x="3.5" y="9" width="17" height="10.5" rx="1.5"/><path d="M3.5 12.5h17"/><path d="M7.5 9V6.5h9V9"/>',
    toolBox: '<rect x="3" y="9" width="18" height="11" rx="1.5"/><path d="M3 13.5h18"/><path d="M9 9V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V9"/><path d="M12 12v3"/>',
    /* sports, gym and music */
    bike: '<circle cx="6" cy="15.5" r="3.5"/><circle cx="18" cy="15.5" r="3.5"/><path d="M6 15.5 9 8h6l3 7.5"/><path d="m9 8 3 7.5L15 8"/><path d="M7.5 6h3M9 6v2M15 8V5.5h2"/>',
    weights: '<path d="M7 8.5v7M4 10.5v3M17 8.5v7M20 10.5v3"/><path d="M7 12h10"/>',
    board: '<path d="M12 2.5c3 3 4 7 4 10.5 0 4-1.8 7-4 8.5-2.2-1.5-4-4.5-4-8.5 0-3.5 1-7.5 4-10.5z"/><path d="M12 6.5v11"/>',
    kayak: '<path d="M2.5 13.5c3-1.6 6-2.4 9.5-2.4s6.5.8 9.5 2.4c-3 1.6-6 2.4-9.5 2.4s-6.5-.8-9.5-2.4z"/><path d="m8.5 6 7 15"/><path d="M7.2 3.6 9.6 8.2M14.4 18.8l1.6 2.4"/>',
    paddle: '<circle cx="9.5" cy="9.5" r="6"/><path d="m13 15 3.5 3.5 2-2L15 13"/><circle cx="19" cy="5.5" r="1.25"/>',
    poolTable: '<rect x="2.5" y="6" width="19" height="9" rx="1.5"/><path d="M5 15v5M19 15v5"/><circle cx="8.5" cy="10.5" r="1.25"/><path d="M12 10.5h6"/>',
    piano: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 12h18"/><path d="M7 12v3.5M10.5 12v3.5M14 12v3.5M17.5 12v3.5"/><path d="M5 19v2M19 19v2"/>',
    keyboard: '<rect x="2.5" y="7.5" width="19" height="6" rx="1"/><path d="M6 7.5V11M9 7.5V11M12 7.5V11M15 7.5V11M18 7.5V11"/><path d="m6 13.5-2 7M18 13.5l2 7M5 17.5h14"/>',
    guitar: '<circle cx="8.5" cy="15.5" r="5"/><circle cx="8.5" cy="15.5" r="1.25"/><path d="m12 12 7.5-7.5M18 3l3 3"/>',
    drum: '<ellipse cx="12" cy="10" rx="8" ry="3"/><path d="M4 10v6.5c0 1.7 3.6 3 8 3s8-1.3 8-3V10"/><path d="m7 3.5 4 5M17 3.5l-4 5"/>',
    scooter: '<circle cx="6" cy="17.5" r="2.5"/><circle cx="18" cy="17.5" r="2.5"/><path d="M8.5 17.5h7L13 6.5h-2.5"/><path d="M6 15v-3h5.5"/>'
  };
  for (var k in MORE) if (!I[k]) I[k] = OPEN + MORE[k] + '</svg>';
})(window.TB_ICONS);

window.TB_ITEM_ICON = {
  ottoman: 'ottoman', bean_bag: 'beanbag',
  bunk_bed: 'bunk', bed_head: 'headboard', bed_base: 'mattress',
  mirror: 'mirror', clothes_rack: 'clothesRack', dressing_table: 'mirror',
  bar_stool: 'stool', bench_seat: 'bench',
  tv_unit: 'cabinet', display_cabinet: 'cabinet', buffet: 'cabinet', home_bar: 'cabinet', floor_lamp: 'lamp', rug: 'rug', artwork: 'artwork',
  speakers: 'speaker', grandfather_clock: 'clock',
  chest_freezer: 'freezer', oven: 'oven', microwave: 'microwave', air_conditioner: 'airCon',
  garden_bench: 'bench', lawn_mower: 'mower', ride_on_mower: 'mower', wheelbarrow: 'wheelbarrow', pot_plant: 'plant', ladder: 'ladder',
  trampoline: 'trampoline', swing_set: 'swing', cubby_house: 'kennel', dog_kennel: 'kennel',
  printer: 'printer', copier: 'printer', computer: 'computer', whiteboard: 'whiteboard',
  cot: 'cot', bassinet: 'cot', playpen: 'cot', pram: 'pram',
  suitcase: 'suitcase', vacuum: 'vacuum', ironing_board: 'ironing', bin: 'bin', esky: 'cooler', sewing_machine: 'sewing', fan_heater: 'fan',
  tool_box: 'toolBox', laundry_basket: 'basket',
  exercise_bike: 'bike', weight_bench: 'weights', weights: 'weights', multi_gym: 'weights', bike: 'bike', surfboard: 'board', kayak: 'kayak',
  table_tennis: 'paddle', pool_table: 'poolTable', piano_upright: 'piano', piano_grand: 'piano', digital_piano: 'keyboard', guitar: 'guitar', drum_kit: 'drum',
  safe: 'safe', spa: 'spa', aquarium: 'aquarium', antique: 'cabinet', tool_chest: 'toolBox', arcade_machine: 'arcade', mobility_scooter: 'scooter', statue: 'statue'
};
