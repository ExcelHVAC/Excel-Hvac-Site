/* Excel HVAC/R lead tracking. The only production Ads conversion is a confirmed service request. */
(function () {
  'use strict';
  if (window.__excelTrackingInstalled) return;
  window.__excelTrackingInstalled = true;
  const live = ['excelhvacmi.com','www.excelhvacmi.com'].includes(location.hostname);
  const key = 'excel_measurement_consent_v1';
  const tagId = 'GTM-KHCPJ3C6';
  const quoteDestination = 'AW-18623537365/rl0rCO3V4skdENXBsrBF';
  const callDestination = 'AW-18623537365/R-ZoCKGDyswdENXBsrBF';
  const textDestination = 'AW-18623537365/7YX-CK6lyswdENXBsrBF';
  const analyticsDestination = 'G-22EN81L1ME';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
  const denied = {ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
  const granted = {ad_storage:'granted',analytics_storage:'granted',ad_user_data:'granted',ad_personalization:'denied'};
  gtag('consent','default',denied);
  let choice = null;
  try { choice = localStorage.getItem(key); } catch {}
  let loaded = false, sent = false;
  function startTag(){
    if (!live || loaded || choice !== 'allow') return;
    loaded = true;
    gtag('consent','update',granted);
    gtag('js',new Date());
    if (!document.querySelector('script[src*="'+tagId+'"]')) {
      const script=document.createElement('script');
      script.async=true;script.src='https://www.googletagmanager.com/gtm.js?id='+tagId;
      document.head.appendChild(script);
    }
    // Official website call conversion snippet. Google forwards eligible ad visitors to the original business number.
    gtag('config',callDestination,{phone_conversion_number:'(586) 350-3638'});
  }
  if(choice==='allow') startTag();
  window.excelRequestSuccess = function (options) {
    if (sent) return;
    sent=true;
    if (!live || (options && options.preview)) {
      window.dataLayer.push({event:'excel_request_success_preview'});
      return;
    }
    if (choice !== 'allow') return;
    startTag();
    // No contact information is included. This is the existing Request quote action.
    const id = typeof crypto.randomUUID==='function' ? crypto.randomUUID() : Date.now()+'-'+Math.random().toString(36).slice(2);
    gtag('event','conversion',{send_to:quoteDestination,value:1.0,currency:'USD',transaction_id:id});
    gtag('event','generate_lead',{send_to:analyticsDestination});
  };
  function trackIntent(eventName) {
    if (live && choice==='allow') {window.dataLayer.push({event:eventName});gtag('event',eventName,{send_to:analyticsDestination});}
  }
  document.addEventListener('click',function(e){
    const link=e.target.closest && e.target.closest('a[href]');
    if(!link) return;
    const href=link.getAttribute('href')||'';
    if(href.startsWith('tel:')) trackIntent('excel_phone_click');
    if(href.startsWith('sms:')) {
      trackIntent('excel_text_click');
      // Intent only: this secondary action never implies a sent SMS.
      if(live && choice==='allow'){startTag();gtag('event','conversion',{send_to:textDestination});}
    }
  });
  function ready(){
    const style=document.createElement('style');
    style.textContent='#excel-consent{position:fixed;bottom:16px;left:16px;right:16px;max-width:630px;margin:auto;z-index:99999;padding:18px;background:#18242b;color:#fff;border:1px solid #62747c;border-radius:12px;box-shadow:0 10px 30px #0007;font:15px/1.5 system-ui,sans-serif}#excel-consent p{margin:0 0 12px}#excel-consent button,.excel-settings{font:inherit;cursor:pointer;padding:9px 13px;border:1px solid #99a6aa;border-radius:6px;background:#24343e;color:#fff}#excel-consent button:first-of-type{background:#ff692c;color:#111820;font-weight:800;border-color:#ff692c}#excel-consent a{color:#fff;text-decoration:underline}#excel-consent[hidden]{display:none!important}.excel-form-link{background:#ff692c;color:#111820!important;border-radius:5px;display:inline-block;font-weight:800;padding:13px 18px;margin:12px 0;text-decoration:none!important}#contact .excel-contact-replaced > :not(.excel-contact-options){display:none!important}.excel-contact-options p{margin:12px 0}.excel-text-link{display:block;color:inherit;text-decoration:underline;margin:10px 0}.excel-privacy-link{color:inherit;text-decoration:underline;display:inline-block;margin:8px}.excel-settings{margin:8px}.excel-form-link:focus-visible,#excel-consent button:focus-visible,.excel-settings:focus-visible{outline:3px solid #ffb393;outline-offset:3px}@media(max-width:540px){#excel-consent{bottom:8px;left:8px;right:8px;padding:14px}}';
    document.head.appendChild(style);
    const panel=document.createElement('section');
    panel.id='excel-consent';panel.setAttribute('role','region');panel.setAttribute('aria-label','Cookie preferences');
    const caption=document.createElement('p');caption.textContent='We use optional website analytics and advertising measurement to understand how visitors use our website and which ads generate service requests. You can accept or decline; the site and service form work either way.';
    const accept=document.createElement('button');accept.type='button';accept.textContent='Allow measurement';
    const decline=document.createElement('button');decline.type='button';decline.textContent='Decline optional cookies';decline.style.margin='6px';
    const policy=document.createElement('a');policy.href='/service-request.html#privacy';policy.textContent='Privacy notice';
    function setChoice(next){
      choice=next;try{localStorage.setItem(key,next);}catch{}
      panel.hidden=true;
      if(next==='allow') startTag();
      else {gtag('consent','update',denied); if(loaded) location.reload();}
    }
    accept.addEventListener('click',()=>setChoice('allow'));
    decline.addEventListener('click',()=>setChoice('decline'));
    panel.append(caption,accept,decline,policy);
    panel.hidden=choice==='allow'||choice==='decline';
    document.body.appendChild(panel);
    document.addEventListener('click',function(e){
      if(e.target.closest&&e.target.closest('[data-excel-cookie-settings]')){panel.hidden=false;accept.focus();}
    });
    function addHomepageLinks(){
      // Keep the existing bundled homepage intact while retiring its old SMS form.
      document.querySelectorAll('#contact').forEach(section=>{
        const reach=section.querySelector('.reach');
        const legacy=section.querySelector('.request');
        if(!reach || !legacy) return;
        if(!legacy.querySelector('.excel-contact-options')){
          const card=document.createElement('div');card.className='excel-contact-options';
          const heading=document.createElement('h3');heading.textContent='Request service online';
          const copy=document.createElement('p');copy.textContent='Tell us what you need help with and Ashur will contact you to arrange service.';
          const form=document.createElement('a');form.className='excel-form-link';form.href='/service-request.html';form.textContent='Start service request';
          const text=document.createElement('a');text.className='excel-text-link';text.href='sms:+15863503638';text.textContent='Prefer texting? Text Ashur directly';
          card.append(heading,copy,form,text);legacy.appendChild(card);
        }
        legacy.classList.add('excel-contact-replaced');
      });
      const destinations={'Request service':'','Cooler & freezer service':'?service=refrigeration','Business service':'?service=commercial','Home service':'?service=residential'};
      document.querySelectorAll('a[href="#contact"]').forEach(link=>{
        const label=link.textContent.trim();
        if(Object.prototype.hasOwnProperty.call(destinations,label)) link.href='/service-request.html'+destinations[label];
      });
      document.querySelectorAll('a[href="/#contact"]').forEach(link=>{
        if(link.textContent.includes('Prefer texting?')){
          link.href='sms:+15863503638';link.textContent='Prefer texting? Text Ashur directly.';
        }
      });
      document.querySelectorAll('footer').forEach(footer=>{
        if(footer.querySelector('[data-excel-cookie-settings]')) return;
        const wrapper=document.createElement('div');
        const p=document.createElement('a');p.href='/service-request.html#privacy';p.textContent='Privacy notice';p.className='excel-privacy-link';
        const settings=document.createElement('button');settings.type='button';settings.className='excel-settings';settings.setAttribute('data-excel-cookie-settings','');settings.textContent='Cookie settings';
        wrapper.append(p,settings);footer.appendChild(wrapper);
      });
    }
    addHomepageLinks();
    const observer=new MutationObserver(addHomepageLinks);
    observer.observe(document.body,{childList:true,subtree:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
