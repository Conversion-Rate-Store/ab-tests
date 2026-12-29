(function(){var e=({name:e,dev:t})=>{},t=`crs-trial-checkout-order`,n=`sweet.trialCheckout.pendingPurchase`,r=300*1e3;function i(){if(!window.__crsTrialReload){window.__crsTrialReload=!0;try{let e=a();e&&o(e),c()}catch{}}}function a(){let[e,n]=(sessionStorage.getItem(t)??``).split(`:`);sessionStorage.removeItem(t);let[i]=performance.getEntriesByType(`navigation`),a=Date.now()-Number(n)<r;return e&&a&&i?.type===`reload`?e:null}function o(e,t=150){let n=s();if(n&&!n.isHydrating){let t=location.pathname.match(/^\/[a-z]{2}-[a-z]{2}(?=\/|$)/)?.[0]??`/ua-uk`;n.$router.replace(`${t}/payment/${e}`)}else t>0&&setTimeout(()=>o(e,t-1),100)}function s(){try{return window.useNuxtApp?.()}catch{return}}function c(){let e=``;new PerformanceObserver(t=>{t.getEntries().forEach(({name:t})=>{let n=t.match(/\/order\/(\d+)\/solidgate-payment-intent/)?.[1];n&&document.querySelector(`.trial-checkout`)&&(e=n)})}).observe({type:`resource`,buffered:!0}),window.addEventListener(`pagehide`,()=>{let r=!!document.querySelector(`.trial-checkout`)&&!document.querySelector(`.trial-checkout-success`)&&!sessionStorage.getItem(n);e&&r?sessionStorage.setItem(t,`${e}:${Date.now()}`):sessionStorage.removeItem(t)})}var l=56,u=`#9ca4aa`,d=`#615875`,f=`#20bec6`,p=`#ff7a7a`,m=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20.25 18'%3E%3Cpath fill='%239CA4AA' d='M18 2.8125C18.3094 2.8125 18.5625 3.06562 18.5625 3.375V4.5H1.6875V3.375C1.6875 3.06562 1.94062 2.8125 2.25 2.8125H18ZM18.5625 7.875V14.625C18.5625 14.9344 18.3094 15.1875 18 15.1875H2.25C1.94062 15.1875 1.6875 14.9344 1.6875 14.625V7.875H18.5625ZM2.25 1.125C1.00898 1.125 0 2.13398 0 3.375V14.625C0 15.866 1.00898 16.875 2.25 16.875H18C19.241 16.875 20.25 15.866 20.25 14.625V3.375C20.25 2.13398 19.241 1.125 18 1.125H2.25ZM4.21875 11.8125C3.75117 11.8125 3.375 12.1887 3.375 12.6562C3.375 13.1238 3.75117 13.5 4.21875 13.5H5.90625C6.37383 13.5 6.75 13.1238 6.75 12.6562C6.75 12.1887 6.37383 11.8125 5.90625 11.8125H4.21875ZM8.71875 11.8125C8.25117 11.8125 7.875 12.1887 7.875 12.6562C7.875 13.1238 8.25117 13.5 8.71875 13.5H12.6562C13.1238 13.5 13.5 13.1238 13.5 12.6562C13.5 12.1887 13.1238 11.8125 12.6562 11.8125H8.71875Z'/%3E%3C/svg%3E")`,h=21,g=e=>{let t=e?17:16,n=e?20:14,r=e?14:8,i=(e?38:36)+n,a=(e?70:66)+r,o=i+a;return{card_view:{body:{background:`transparent`}},form_body:{" .form-container:focus-within .card_number .input-block input":{"border-color":`${f}!important`}," .form-container:has(.error-text) .card_number .input-block input":{"border-color":`${p}!important`},' .form-container > div:has(> [class*="_threeDSIcon_"])':{top:`0`,left:`0`,width:`100%`,height:`${l}px`,"box-sizing":`border-box`,"flex-direction":`row`,"justify-content":`flex-start`,gap:`12px`,padding:`0 ${n}px`,border:`1px solid ${d}`,"border-radius":`12px`,background:`#110825`,'[class*="_threeDSIcon_"]':{flex:`none`,width:`28px`,height:`28px`,margin:`0`},svg:{display:`block`,width:`100%`,height:`100%`},'[class*="_description_"]':{"max-width":`none`,color:`#fff`,"font-size":`13px`,"font-weight":`500`,"line-height":`16px`,"text-align":`left`},'[class*="_spinner_"]':{display:`none`}}},input_group:{".label":{display:`none!important`},".tooltip-icon":{display:`none`},input:{height:`${l}px`,"box-sizing":`border-box`,background:`transparent`,border:`0`,"box-shadow":`none`,color:`#fff`,"caret-color":f,"font-size":`${t}px`,"letter-spacing":`normal!important`,"::placeholder":{color:`${u}!important`,"font-family":`Inter, sans-serif`,"font-size":`${t}px!important`,"letter-spacing":`normal!important`}},".error-text":{margin:`6px 0 0`,padding:`0`,color:p,"font-size":`12px`,"line-height":`16px`},".error input":{color:`${p}!important`}},card_number:{"margin-top":`-8px`,".input-block input":{padding:`0 ${o+4}px 0 ${n+h+r}px!important`,border:`1px solid ${d}!important`,"border-radius":`12px`},".input-block .brand-icon":{display:`block!important`,top:`${l/2}px`,left:`${n}px`,right:`auto`,bottom:`auto`,width:`${h}px`,height:`18px`,transform:`translateY(-50%)`},'.brand-icon[style*="default"]':{background:`${m} center / contain no-repeat!important`}},"two-columns":{display:`block`,margin:`0`,".input_group":{position:`static`},".input-block":{position:`static`},input:{position:`absolute`,top:`0`}},expiry_date:{input:{right:`${i}px`,width:`${a}px`,padding:`0!important`}},card_cvv:{input:{right:`0`,width:`${i}px`,padding:`0!important`,"::placeholder":{top:`2px`}}}}},_=`(min-width: 360px)`,v=`cdn.solidgate.com/js/solid-form.js`;function y(){if(window.__crsTrialSolidgate)return;if(window.__crsTrialSolidgate=!0,window.PaymentFormSdk){b(window.PaymentFormSdk);return}let e=({target:t})=>{!(t instanceof HTMLScriptElement)||!t.src.includes(v)||!window.PaymentFormSdk||(document.removeEventListener(`load`,e,!0),b(window.PaymentFormSdk))};document.addEventListener(`load`,e,!0)}function b(e){let t=e.init;e.init=function(e){let n=e;try{x(e)&&window.matchMedia(_).matches&&(n=S(e))}catch(e){`${e}`}return t.call(this,n)}}function x({iframeParams:e}){return!!document.getElementById(e?.containerId??``)?.closest(`.trial-checkout`)}var S=e=>({...e,styles:g(window.matchMedia(`(min-width: 768px)`).matches),formParams:{...e.formParams,cardNumberPlaceholder:`Номер картки`,cardExpiryDatePlaceholder:`ММ / РР`,cardCvvPlaceholder:`CVV`}});function C(e,t){if(!(t==null||typeof t==`boolean`)){if(Array.isArray(t)){for(let n of t)C(e,n);return}e.appendChild(t instanceof Node?t:document.createTextNode(String(t)))}}function w(e,t,n){if(typeof e==`function`)return e(t??{});let{children:r,...i}=t??{},a=document.createElement(e);for(let[e,t]of Object.entries(i))e.startsWith(`on`)&&typeof t==`function`?a.addEventListener(e.slice(2).toLowerCase(),t):t===!0?a.setAttribute(e,``):t!==!1&&t!=null&&a.setAttribute(e,String(t));return C(a,r),a}var T=w,E=()=>T(`p`,{class:`crs-trial-terms`,children:[`Оформлюючи передплату, ти погоджуєшся з`,` `,w(`a`,{href:`/ua-uk/tariffs`,target:`_blank`,rel:`noopener`,children:`умовами передплати`}),` `,`та`,` `,w(`a`,{href:`/ua-uk/terms-of-use`,target:`_blank`,rel:`noopener`,children:`Публічною офертою`}),`.`]}),D=/\d\s*грн\s*\/\s*міс/;function O(){window.__crsTrialTerms||(window.__crsTrialTerms=!0,new MutationObserver(k).observe(document.documentElement,{childList:!0,subtree:!0}),k())}function k(){document.querySelectorAll(`.trial-checkout__payment`).forEach(e=>{let t=e.querySelector(`.trial-checkout__terms`),n=e.querySelector(`.trial-checkout__note`),r=e.querySelector(`.crs-trial-terms`),i=!!t&&D.test(n?.textContent??``);i&&!r&&t.before(E()),i||r?.remove()})}var A=`.trial-checkout .trial-checkout__payment .trial-checkout__form .payment-solidgate__card .payment-solidgate__submit {
  margin-top: 7px;
}

.trial-checkout .trial-checkout__payment .trial-checkout__form .payment-solidgate__wallets .payment-solidgate__wallet {
  height: 56px;
}

.trial-checkout .trial-checkout__payment .trial-checkout__form .payment-solidgate__wallets .payment-solidgate__wallet--apple apple-pay-button {
  --apple-pay-button-height: 56px;
  --apple-pay-button-border-radius: 28px;
}

.trial-checkout .crs-trial-terms + .trial-checkout__terms {
  display: none;
}

.trial-checkout .crs-trial-terms {
  margin: 21px -20px 0;
  padding: 22px 21px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: #9ca4aa;
  font-size: 12px;
  line-height: 18px;
  text-align: center;
}

.trial-checkout .crs-trial-terms a {
  color: #20bec6;
  text-decoration: underline;
  text-underline-offset: 2px;
}

@media (min-width: 768px) {
  .trial-checkout .crs-trial-terms {
    margin: 24px 0 0;
    padding: 0;
    border-top: 0;
    font-size: 13px;
    line-height: 20px;
  }
}

@media (max-width: 767px) {
  .trial-checkout .trial-checkout__payment .trial-checkout__heading .trial-checkout__heading-offer {
    font-size: 33px;
    font-size: min(33px, 9.2vw);
  }

  .trial-checkout .trial-checkout__payment .trial-checkout__note {
    margin-right: -14px;
    margin-left: -14px;
    font-size: 11px;
    font-size: min(12px, 3.3vw);
  }
}
`;e({name:`14-Day Trial Checkout Pop-up`,dev:``});var j=`crs-trial-checkout`;window.__sweetTvTrialCheckout=`alt1`;var M=()=>queueMicrotask(()=>{if(!document.head){requestAnimationFrame(M);return}if(document.getElementById(j))return;let e=document.createElement(`style`);e.id=j,e.textContent=A,document.head.appendChild(e)});M(),y(),O(),i()})();