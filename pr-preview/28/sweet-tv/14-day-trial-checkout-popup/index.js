(function(){var e=({name:e,dev:t})=>{},t=56,n=`#9ca4aa`,r=`#615875`,i=`#20bec6`,a=`#ff7a7a`,o=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20.25 18'%3E%3Cpath fill='%239CA4AA' d='M18 2.8125C18.3094 2.8125 18.5625 3.06562 18.5625 3.375V4.5H1.6875V3.375C1.6875 3.06562 1.94062 2.8125 2.25 2.8125H18ZM18.5625 7.875V14.625C18.5625 14.9344 18.3094 15.1875 18 15.1875H2.25C1.94062 15.1875 1.6875 14.9344 1.6875 14.625V7.875H18.5625ZM2.25 1.125C1.00898 1.125 0 2.13398 0 3.375V14.625C0 15.866 1.00898 16.875 2.25 16.875H18C19.241 16.875 20.25 15.866 20.25 14.625V3.375C20.25 2.13398 19.241 1.125 18 1.125H2.25ZM4.21875 11.8125C3.75117 11.8125 3.375 12.1887 3.375 12.6562C3.375 13.1238 3.75117 13.5 4.21875 13.5H5.90625C6.37383 13.5 6.75 13.1238 6.75 12.6562C6.75 12.1887 6.37383 11.8125 5.90625 11.8125H4.21875ZM8.71875 11.8125C8.25117 11.8125 7.875 12.1887 7.875 12.6562C7.875 13.1238 8.25117 13.5 8.71875 13.5H12.6562C13.1238 13.5 13.5 13.1238 13.5 12.6562C13.5 12.1887 13.1238 11.8125 12.6562 11.8125H8.71875Z'/%3E%3C/svg%3E")`,s=21,c=e=>{let c=e?17:16,l=e?20:14,u=e?14:8,d=(e?38:36)+l,f=(e?70:66)+u,p=d+f;return{card_view:{body:{background:`transparent`}},form_body:{" .form-container:focus-within .card_number .input-block input":{"border-color":`${i}!important`}," .form-container:has(.error-text) .card_number .input-block input":{"border-color":`${a}!important`},' .form-container > div:has(> [class*="_threeDSIcon_"])':{top:`0`,left:`0`,width:`100%`,height:`${t}px`,"box-sizing":`border-box`,"flex-direction":`row`,"justify-content":`flex-start`,gap:`12px`,padding:`0 ${l}px`,border:`1px solid ${r}`,"border-radius":`12px`,background:`#110825`,'[class*="_threeDSIcon_"]':{flex:`none`,width:`28px`,height:`28px`,margin:`0`},svg:{display:`block`,width:`100%`,height:`100%`},'[class*="_description_"]':{"max-width":`none`,color:`#fff`,"font-size":`13px`,"font-weight":`500`,"line-height":`16px`,"text-align":`left`},'[class*="_spinner_"]':{display:`none`}}},input_group:{".label":{display:`none!important`},".tooltip-icon":{display:`none`},input:{height:`${t}px`,"box-sizing":`border-box`,background:`transparent`,border:`0`,"box-shadow":`none`,color:`#fff`,"caret-color":i,"font-size":`${c}px`,"letter-spacing":`normal!important`,"::placeholder":{color:`${n}!important`,"font-family":`Inter, sans-serif`,"font-size":`${c}px!important`,"letter-spacing":`normal!important`}},".error-text":{margin:`6px 0 0`,padding:`0`,color:a,"font-size":`12px`,"line-height":`16px`},".error input":{color:`${a}!important`}},card_number:{"margin-top":`-8px`,".input-block input":{padding:`0 ${p+4}px 0 ${l+s+u}px!important`,border:`1px solid ${r}!important`,"border-radius":`12px`},".input-block .brand-icon":{display:`block!important`,top:`${t/2}px`,left:`${l}px`,right:`auto`,bottom:`auto`,width:`${s}px`,height:`18px`,transform:`translateY(-50%)`},'.brand-icon[style*="default"]':{background:`${o} center / contain no-repeat!important`}},"two-columns":{display:`block`,margin:`0`,".input_group":{position:`static`},".input-block":{position:`static`},input:{position:`absolute`,top:`0`}},expiry_date:{input:{right:`${d}px`,width:`${f}px`,padding:`0!important`}},card_cvv:{input:{right:`0`,width:`${d}px`,padding:`0!important`,"::placeholder":{top:`2px`}}}}},l=`(min-width: 360px)`,u=`cdn.solidgate.com/js/solid-form.js`;function d(){if(window.__crsTrialSolidgate)return;if(window.__crsTrialSolidgate=!0,window.PaymentFormSdk){f(window.PaymentFormSdk);return}let e=({target:t})=>{!(t instanceof HTMLScriptElement)||!t.src.includes(u)||!window.PaymentFormSdk||(document.removeEventListener(`load`,e,!0),f(window.PaymentFormSdk))};document.addEventListener(`load`,e,!0)}function f(e){let t=e.init;e.init=function(e){let n=e;try{p(e)&&window.matchMedia(l).matches&&(n=m(e))}catch(e){`${e}`}return t.call(this,n)}}function p({iframeParams:e}){return!!document.getElementById(e?.containerId??``)?.closest(`.trial-checkout`)}var m=e=>({...e,styles:c(window.matchMedia(`(min-width: 768px)`).matches),formParams:{...e.formParams,cardNumberPlaceholder:`Номер картки`,cardExpiryDatePlaceholder:`ММ / РР`,cardCvvPlaceholder:`CVV`}});function h(e,t){if(!(t==null||typeof t==`boolean`)){if(Array.isArray(t)){for(let n of t)h(e,n);return}e.appendChild(t instanceof Node?t:document.createTextNode(String(t)))}}function g(e,t,n){if(typeof e==`function`)return e(t??{});let{children:r,...i}=t??{},a=document.createElement(e);for(let[e,t]of Object.entries(i))e.startsWith(`on`)&&typeof t==`function`?a.addEventListener(e.slice(2).toLowerCase(),t):t===!0?a.setAttribute(e,``):t!==!1&&t!=null&&a.setAttribute(e,String(t));return h(a,r),a}var _=g,v=()=>_(`p`,{class:`crs-trial-terms`,children:[`Оформлюючи передплату, ти погоджуєшся з`,` `,g(`a`,{href:`/ua-uk/tariffs`,target:`_blank`,rel:`noopener`,children:`умовами передплати`}),` `,`та`,` `,g(`a`,{href:`/ua-uk/terms-of-use`,target:`_blank`,rel:`noopener`,children:`Публічною офертою`}),`.`]}),y=/\d\s*грн\s*\/\s*міс/;function b(){window.__crsTrialTerms||(window.__crsTrialTerms=!0,new MutationObserver(x).observe(document.documentElement,{childList:!0,subtree:!0}),x())}function x(){document.querySelectorAll(`.trial-checkout__payment`).forEach(e=>{let t=e.querySelector(`.trial-checkout__terms`),n=e.querySelector(`.trial-checkout__note`),r=e.querySelector(`.crs-trial-terms`),i=!!t&&y.test(n?.textContent??``);i&&!r&&t.before(v()),i||r?.remove()})}var S=`.trial-checkout .trial-checkout__payment .trial-checkout__form .payment-solidgate__card .payment-solidgate__submit {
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
`;e({name:`14-Day Trial Checkout Pop-up`,dev:``});var C=`crs-trial-checkout`;window.__sweetTvTrialCheckout=`alt1`;var w=()=>queueMicrotask(()=>{if(!document.head){requestAnimationFrame(w);return}if(document.getElementById(C))return;let e=document.createElement(`style`);e.id=C,e.textContent=S,document.head.appendChild(e)});w(),d(),b()})();