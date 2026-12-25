/* A fresh Shopify Storefront cart for the existing Titan booking-deposit product.
   No card information is collected by this site; the buyer pays on Shopify. */
(function(global){
  'use strict';
  const endpoint='https://kuj11q-ni.myshopify.com/api/2026-07/graphql.json';
  const variant='gid://shopify/ProductVariant/68154838843497';
  const mutation='mutation TitanDeposit($input: CartInput!) { cartCreate(input:$input) { cart { checkoutUrl note totalQuantity cost { totalAmount { amount currencyCode } } lines(first: 2) { nodes { quantity attributes { key value } merchandise { ... on ProductVariant { id } } } } } userErrors { field message } } }';
  function normalizePhone(phone){
    const digits=String(phone).replace(/\D/g,'');
    if(digits.startsWith('0'))return '+61'+digits.slice(1);
    if(digits.startsWith('61'))return '+'+digits;
    throw new Error('Please enter a valid Australian phone number.');
  }
  function validatedCheckout(cart, input){
    const line=cart?.lines?.nodes?.[0],total=cart?.cost?.totalAmount;
    if(!line||cart.lines.nodes.length!==1||cart.totalQuantity!==1||line.quantity!==1||line.merchandise?.id!==variant||total?.currencyCode!=='AUD'||Math.round(Number(total.amount)*100)!==9900)
      throw new Error('The Shopify deposit amount could not be verified as $99 AUD. Please call Titan before paying.');
    if(cart.note!==input.note||!input.lines[0].attributes.every(a=>line.attributes?.some(x=>x.key===a.key&&x.value===a.value)))
      throw new Error('Shopify did not retain all booking details. Please try again or call Titan.');
    const url=new URL(cart.checkoutUrl);
    if(url.protocol!=='https:'||!['www.titanexpress.com.au','titanexpress.com.au','kuj11q-ni.myshopify.com'].includes(url.hostname)||!(url.pathname.startsWith('/cart/c/')||url.pathname.startsWith('/checkouts/')))
      throw new Error('The Shopify checkout link could not be verified.');
    return url.href;
  }
  async function create(inputDetails, request=global.fetch.bind(global)){
    const {reference, note, email, phone, service, date, time, estimate, balance}=inputDetails;
    if(!note||!reference||!email||!phone||!service||!date||!time||!estimate||!balance)throw new Error('Some booking details are missing. Please review your information.');
    if(note.length>4500)throw new Error('Your booking notes are too long. Please shorten the optional notes and try again.');
    const attributes=[
      {key:'Booking reference',value:reference},
      {key:'Delivery option',value:service},
      {key:'Preferred pickup',value:date+' at '+time+' (Sydney time)'},
      {key:'Estimated job total',value:estimate},
      {key:'Estimated balance after completion',value:balance},
      {key:'Payment',value:'$99 AUD booking deposit only; final balance after job completion'}
    ];
    const input={lines:[{merchandiseId:variant,quantity:1,attributes}],buyerIdentity:{email,phone:normalizePhone(phone),countryCode:'AU'},note};
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),20000);
    try{
      const result=await request(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal,body:JSON.stringify({query:mutation,variables:{input}})});
      if(!result.ok)throw new Error('Shopify checkout is unavailable right now. Please try again or call Titan.');
      const body=await result.json(),created=body?.data?.cartCreate;
      if(body.errors?.length||!created||created.userErrors?.length||!created.cart)throw new Error('Shopify could not create the deposit checkout. Please review your contact details or call Titan.');
      return validatedCheckout(created.cart,input);
    }catch(err){
      if(err.name==='AbortError'||err instanceof TypeError)throw new Error('Shopify did not respond. No payment was taken. Please try again or call Titan.');
      throw err;
    }finally{clearTimeout(timer);}
  }
  const api={create,normalizePhone,validatedCheckout};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else global.TitanShopifyCheckout=api;
})(typeof window!=='undefined'?window:globalThis);
