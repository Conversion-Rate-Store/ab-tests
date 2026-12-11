(function(){var e=(e,t,n,r=``)=>{window.dataLayer=window.dataLayer||[],window.dataLayer.push({event:`event-to-ga4`,event_name:e,event_desc:t,event_type:n,event_loc:r}),`${e}${t}${n}${r}`},t=e=>new Promise(t=>{let n=document.querySelector(e);if(n){t(n);return}let r=new MutationObserver(()=>{let n=document.querySelector(e);n&&(t(n),r.disconnect())});r.observe(document.documentElement,{childList:!0,subtree:!0})}),n=({name:e,dev:t})=>{},r=e=>{let t=setInterval(function(){typeof window.clarity==`function`&&(clearInterval(t),window.clarity(`set`,e,`variant_1`))},1e3)},i=`/* Out of stock the add-to-cart form is empty and only leaves a gap under "Notify When In Stock" */
body.dbp .dbp-buybox .box-tocart:not(:has(#product-addtocart-button)),
body.dbp .dbp-hidden,
body.dbp .dbp-buybox ul.prices-tier,
body.dbp .dbp-buybox .product-info-price,
body.dbp .dbp-buybox .product-reviews-summary,
body.dbp .dbp-buybox .box-tocart .field.qty,
body.dbp .dbp-buybox .trust-block__usp-text,
body.dbp .dbp-buybox etrusted-product-review-list-widget-product-star-extension {
  display: none !important;
}

/* ---------- Buy box: order and spacing ---------- */

body.dbp .dbp-buybox {
  flex-direction: column;
  flex-wrap: nowrap;
  gap: 0;
  color: #000;
}
body.dbp .dbp-buybox > .page-title-wrapper {
  display: block !important;
  order: 1;
}
body.dbp .dbp-buybox > .product-title-subtitle {
  order: 2;
  flex-direction: row;
  justify-content: flex-start;
  padding: 0;
  margin-top: 13px;
}
body.dbp .dbp-buybox > .product-special-attr {
  order: 3;
  width: 100%;
  margin: 8px 0 0;
}
body.dbp .dbp-buybox > .heading-title.price-info {
  order: 4;
  padding: 0;
  margin-top: 22px;
}
body.dbp .dbp-buybox > .product-info-main {
  order: 5;
  width: 100%;
  margin: 10px 0 0;
  padding: 0;
  border: 0;
  border-radius: 0;
}

/* Title, rating, attributes */

body.dbp .dbp-buybox .page-title-wrapper h1 {
  margin: 0;
  font-size: 32px;
  font-weight: 700;
  line-height: 40px;
  color: #000;
}
body.dbp .dbp-rating {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 10px;
}
body.dbp .dbp-rating__shop {
  display: flex;
  white-space: nowrap;
  align-items: center;
  gap: 9.7px;
  min-height: 22px;
  font-size: 13px;
  line-height: 18.57px;
  color: #000;
  text-decoration: none !important;
}
body.dbp .dbp-rating__shop:hover {
  color: #000;
}
body.dbp .dbp-rating__count {
  color: #575757;
}
body.dbp .dbp-stars {
  width: 75px;
  height: 13px;
  background: linear-gradient(90deg, #db6b22 var(--dbp-stars), #ccc var(--dbp-stars));
  mask: url("https://cdn-ab.conversionrate.store/ab-media/dutch-bulbs/pdp/star.svg") 0 0 / 13px 13px space no-repeat;
}
body.dbp .dbp-rating > a.action.view {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 5px;
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: #575757;
}
body.dbp .dbp-rating > a.action.view::before {
  content: '';
  width: 10px;
  height: 11px;
  background: url("https://cdn-ab.conversionrate.store/ab-media/dutch-bulbs/pdp/leave-review.png") center / contain no-repeat;
}
body.dbp .dbp-buybox .product-title-subtitle .product.attribute.sku {
  font-size: 13px;
  line-height: 16px;
  color: #575757;
}
body.dbp .dbp-buybox .product-title-subtitle .product.attribute.sku .type {
  padding-right: 10px;
  font-weight: 700;
}
body.dbp .dbp-buybox .product-special-attr .value {
  font-size: 16px;
  line-height: 24px;
  color: #000;
}
body.dbp .dbp-buybox .product-special-attr .attribute {
  margin: 0 0 8px;
}
body.dbp .dbp-buybox .product-special-attr .type {
  font-weight: 700;
}
body.dbp .dbp-buybox .heading-title.price-info,
body.dbp .dbp-buybox .heading-title.price-info span {
  font-size: 18px;
  font-weight: 700;
  line-height: normal;
  color: #f4407c;
  text-align: left;
  text-transform: none;
}

/* Tier table */

body.dbp .dbp-tiers {
  display: grid;
  /* Rows are subgrids; their side padding lives in the first and last tracks */
  grid-template-columns: 34px minmax(0, 1fr) 90px 90px auto;
  column-gap: 12px;
  row-gap: 2px;
  margin-bottom: 22px;
  padding: 6px;
  border: 1px solid #e3e7ec;
  border-radius: 16px;
}
body.dbp .dbp-tiers__head,
body.dbp .dbp-tier {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: subgrid;
  column-gap: 12px;
  align-items: center;
  padding: 0;
}
body.dbp .dbp-tier__radio,
body.dbp .dbp-tiers__head span:first-child {
  margin-left: 14px;
}
body.dbp .dbp-tier__total,
body.dbp .dbp-tiers__head span:last-child {
  padding-right: 14px;
}
body.dbp .dbp-tiers__head {
  padding-top: 8px;
  padding-bottom: 8px;
  font-size: 13px;
  line-height: normal;
  color: #575757;
}
body.dbp .dbp-tiers__head span:last-child,
body.dbp .dbp-tier__total {
  text-align: right;
}
/* Long headings ("Preis pro Artikel", "Gesamtbetrag") wrap rather than widen their columns, so the prices set the
   column widths and the pack labels keep the room */
body.dbp .dbp-tiers__head span:nth-child(n + 3) {
  width: min-content;
}
body.dbp .dbp-tiers__head span:last-child {
  justify-self: end;
}
body.dbp .dbp-buybox .dbp-tier,
body.dbp .dbp-pop .dbp-tier {
  height: 53px;
  margin: 0;
  border: 1px solid transparent;
  border-radius: 10px;
  background: none;
  box-shadow: none;
  font: inherit;
  line-height: normal;
  letter-spacing: normal;
  color: #000;
  text-align: left;
  cursor: pointer;
}
body.dbp .dbp-buybox .dbp-tier:hover,
body.dbp .dbp-pop .dbp-tier:hover {
  background: #fff7fb;
}
body.dbp .dbp-buybox .dbp-tier.dbp-tier--on,
body.dbp .dbp-pop .dbp-tier.dbp-tier--on {
  border-color: #f4407c;
  background: #ffeefa;
}
body.dbp .dbp-tier__radio {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  box-sizing: border-box;
  border: 2px solid #c9d1d6;
  border-radius: 50%;
}
body.dbp .dbp-tier--on .dbp-tier__radio {
  border-color: #f4407c;
}
body.dbp .dbp-tier--on .dbp-tier__radio::after {
  content: '';
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #f4407c;
}
body.dbp .dbp-tier__label {
  font-size: 15px;
  font-weight: 500;
}
body.dbp .dbp-tier--on .dbp-tier__label {
  font-weight: 700;
}
body.dbp .dbp-tier__per {
  font-size: 15px;
  color: #575757;
}
body.dbp .dbp-tier__discount i {
  display: inline-block;
  padding: 2px 8px;
  border: 2px solid #fbbf05;
  border-radius: 5px;
  font-size: 13px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
}
body.dbp .dbp-tier--on .dbp-tier__discount i {
  background: #fff;
}
body.dbp .dbp-tier__total {
  font-size: 16px;
  font-weight: 700;
}

/* Price, stock and wishlist */

body.dbp .dbp-price {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 22px;
}
body.dbp .dbp-price__now {
  padding: 2px 7px;
  border-radius: 0 10px 0 10px;
  background: #de0000;
  font-size: 26px;
  font-weight: 700;
  line-height: 1.4;
  color: #fff;
}
body.dbp .dbp-price__old {
  font-size: 18px;
  color: #575757;
}
body.dbp .dbp-stock {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: #003418;
}
body.dbp .dbp-stock::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #43964f;
}
body.dbp .dbp-stock--out::before {
  background: #de0000;
}
body.dbp .dbp-price .product-addto-links {
  margin: 0 0 0 auto;
}
body.dbp .dbp-buybox .dbp-price .towishlist {
  display: flex;
  align-items: center;
  gap: 5px;
  box-sizing: border-box;
  height: 44px;
  margin: 0;
  padding: 0 28px;
  border: 2px solid #f4407c;
  border-radius: 30px;
  font-size: 12px;
  font-weight: 700;
  line-height: 16px;
  color: #f4407c;
}
body.dbp .dbp-buybox .dbp-price .towishlist::before {
  content: '';
  width: 18px;
  height: 16px;
  background: url("https://cdn-ab.conversionrate.store/ab-media/dutch-bulbs/pdp/wishlist.svg") center / contain no-repeat;
}

/* Quantity and add to cart */

body.dbp .dbp-buybox .box-tocart,
body.dbp .dbp-buybox .box-tocart .fieldset {
  width: 100%;
  margin: 0;
}
body.dbp .dbp-buybox .box-tocart .fieldset {
  align-items: center;
  gap: 12px;
  margin: 0;
  letter-spacing: normal;
}
body.dbp .dbp-buybox .box-tocart .actions {
  flex: 1;
  flex-wrap: wrap;
  width: auto;
}
body.dbp .dbp-qty {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 12px;
  box-sizing: border-box;
  height: 56px;
  padding: 0 16px;
  border: 1px solid #e3e7ec;
  border-radius: 50px;
}
body.dbp .dbp-buybox .box-tocart .dbp-qty .dbp-qty__btn,
body.dbp .dbp-sticky .dbp-qty .dbp-qty__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 22px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 11px;
  background: #bdbdbd;
  box-shadow: none;
  font-size: 16px;
  font-weight: 700;
  line-height: 1;
  color: #fff;
}
body.dbp .dbp-buybox .dbp-qty input {
  width: 3ch;
  height: auto;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  box-shadow: none;
  font-size: 15px;
  font-weight: 600;
  color: #000;
  text-align: center;
}
body.dbp .dbp-buybox #product-addtocart-button {
  flex: 1;
  width: auto;
  height: 56px;
  margin: 0;
  padding: 0 30px;
  border: 0;
  border-radius: 50px;
  background: #f4407c;
  font-size: 17px;
  font-weight: 700;
  line-height: normal;
  color: #fff;
  text-transform: none;
}
/* The theme lifts the label 3px, off the price's line */
body.dbp .dbp-buybox #product-addtocart-button span {
  position: static;
  display: inline;
  font-size: inherit;
  line-height: inherit;
}
body.dbp .dbp-atc-price {
  font-weight: inherit;
}

/* Payment logos and USPs */

body.dbp .dbp-buybox .product-add-form,
body.dbp .dbp-buybox .trust-block {
  width: 100%;
  margin: 22px 0 0;
}
/* The price row above already ends with the design's gap */
body.dbp .dbp-buybox .product-add-form {
  margin-top: 0;
  padding-top: 0;
}
body.dbp .dbp-buybox .trust-block__payments {
  flex-wrap: wrap;
  justify-content: flex-start;
  margin: 0 0 22px;
}
body.dbp .dbp-buybox .trust-block__usps {
  gap: 30px;
  padding: 28px 16px;
  border-radius: 16px;
}
body.dbp .dbp-buybox .trust-block__usp {
  align-items: flex-start;
  gap: 14px;
}
body.dbp .dbp-usp {
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-size: 14px;
  line-height: normal;
  color: #575757;
}
body.dbp .dbp-usp b {
  font-size: 16px;
  font-weight: 600;
  color: #000;
}

/* ---------- Gallery ---------- */

/* Gallery and buy box side by side under the store's anchor bar, above everything else in the main column; the
   buy box sticks while the gallery scrolls. The store sets both widths with !important. */
body.dbp .dbp-main {
  display: grid;
  grid-template-columns: minmax(0, 680fr) minmax(0, 600fr);
  column-gap: 40px;
}
body.dbp .dbp-main > * {
  grid-column: 1 / -1;
}
body.dbp .dbp-main > .product.info.detailed.custom {
  grid-row: 1;
}
body.dbp .dbp-main > .product.media {
  grid-column: 1;
  grid-row: 2;
  float: none;
  width: auto !important;
  margin: 0 0 60px;
}
body.dbp .dbp-main > .dbp-aside {
  grid-column: 2;
  grid-row: 2;
  margin-bottom: 60px;
}
body.dbp .dbp-aside > .dbp-buybox {
  position: sticky;
  top: 20px;
  width: auto !important;
  max-width: none !important;
}
body.dbp .dbp-gallery {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 13px;
}
body.dbp .dbp-gallery__item {
  position: relative;
  aspect-ratio: 333 / 337;
  padding: 0;
  border: 0;
  border-radius: 16px;
  overflow: hidden;
  background: #f4f4f4;
  cursor: zoom-in;
}
body.dbp .dbp-gallery__item:first-child {
  grid-column: 1 / -1;
  aspect-ratio: 680 / 624;
  margin-bottom: -1px;
}
body.dbp .dbp-gallery__item img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
body.dbp .dbp-gallery__item .dbp-gallery__play {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 80px;
  height: 80px;
  transform: translate(-50%, -50%);
}
body.dbp .dbp-gallery__more {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 52, 24, 0.3);
  font-size: 32px;
  font-weight: 700;
  color: #fff;
}
/* The grid replaces the store's slider, which still opens full screen. It keeps its size while hidden:
   the slider measures itself when it starts and fails at zero size. */
body.dbp .dbp-main .gallery-placeholder {
  position: relative;
  height: 0;
}
body.dbp .dbp-main .gallery-placeholder .fotorama-item:not(.fotorama--fullscreen) {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  visibility: hidden;
}
body.dbp .dbp-gallery-count,
body.dbp .dbp-gallery-heart {
  display: none;
}
body.dbp.catalog-product-view .dbp-main .product.media .discount-label-container {
  top: -13px;
  left: 20px;
  height: auto;
  width: auto;
  padding: 2px 7px;
  border: 1px solid #fff;
  border-radius: 0 10px 0 10px;
}
body.dbp .product.media .discount-label-container div.discount-label-text {
  padding: 0 !important;
  font-size: 26px !important;
  font-weight: 700;
  line-height: 1.4;
}

/* Sticky add-to-cart bar */
body.dbp.dbp-has-sticky {
  padding-bottom: 84px;
}
body.dbp .dbp-sticky {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 900;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  background: #fff;
  box-shadow: 0 -4px 8px rgba(0, 0, 0, 0.12);
  visibility: hidden;
  transform: translateY(calc(100% + 12px));
  transition: transform 0.25s, visibility 0.25s;
}
body.dbp.dbp-sticky-shown .dbp-sticky {
  visibility: visible;
  transform: none;
}
/* The chat button with its greeting, the Trusted Shops badge and the Cookiebot button move up above the bar.
   The badge's outer container is fixed too, so the badge itself moves; Trusted Shops resets every property
   of it with !important. */
body.dbp div:has(> #launcher) > *,
body.dbp #CookiebotWidget {
  transition: translate 0.25s;
}
body.dbp [id^='trustbadge-container'] div:has(> [id^='minimized-trustbadge']) {
  transition: translate 0.25s !important;
}
body.dbp.dbp-sticky-shown div:has(> #launcher) > *,
body.dbp.dbp-sticky-shown #CookiebotWidget {
  translate: 0 -84px;
}
body.dbp.dbp-sticky-shown [id^='trustbadge-container'] div:has(> [id^='minimized-trustbadge']) {
  translate: 0 -84px !important;
}
body.dbp .dbp-sticky__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  box-sizing: border-box;
  max-width: 1440px;
  margin: 0 auto;
  padding: 12px 60px;
}
body.dbp .dbp-sticky__product {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
body.dbp .dbp-sticky__photo {
  flex-shrink: 0;
  width: 60px;
  height: 60px;
  border-radius: 6px;
  object-fit: cover;
}
body.dbp .dbp-sticky__name {
  overflow: hidden;
  font-size: 18px;
  font-weight: 700;
  line-height: 20px;
  letter-spacing: 0.35px;
  color: #000;
  white-space: nowrap;
  text-overflow: ellipsis;
}
body.dbp .dbp-sticky__units {
  flex-shrink: 0;
  font-size: 14px;
  line-height: 18px;
  letter-spacing: 0.28px;
  color: #000;
}
body.dbp .dbp-sticky__buy {
  display: flex;
  flex: 0 0 600px;
  gap: 12px;
}
body.dbp .dbp-sticky .dbp-qty__value {
  min-width: 3ch;
  font-size: 15px;
  font-weight: 600;
  color: #000;
  text-align: center;
}
body.dbp .dbp-sticky .dbp-sticky__atc {
  flex: 1;
  height: 56px;
  margin: 0;
  padding: 0 30px;
  border: 0;
  border-radius: 50px;
  background: #f4407c;
  box-shadow: none;
  font-size: 17px;
  font-weight: 700;
  line-height: normal;
  color: #fff;
  text-transform: none;
}
body.dbp .dbp-sticky__atc b {
  font-weight: inherit;
}

/* Add-to-cart popup: the store's popup with the variant's content in it */
body.dbp #confirmBox.dbp-pop-on {
  box-sizing: border-box;
  width: 500px;
  max-width: calc(100vw - 32px);
  padding: 22px 24px 24px;
  border-radius: 16px;
  box-shadow: 0 12px 20px rgba(0, 0, 0, 0.2);
  text-align: left;
}
/* The Trusted Shops badge, the chat button and the Cookiebot button float over the popup otherwise */
body.dbp:has(#confirmBox.dbp-pop-on) [id^='trustbadge-container'],
body.dbp:has(#confirmBox.dbp-pop-on) div:has(> #launcher),
body.dbp:has(#confirmBox.dbp-pop-on) #CookiebotWidget {
  display: none !important;
}
body.dbp #confirmBox.dbp-pop-on > :not(#messageBox),
body.dbp #confirmBox.dbp-pop-on #messageBox > :not(.dbp-pop, .message) {
  display: none !important;
}
body.dbp .dbp-pop {
  display: flex;
  flex-direction: column;
  gap: 16px;
  color: #000;
}
body.dbp .dbp-pop__head {
  display: flex;
  align-items: center;
  gap: 10px;
}
body.dbp .dbp-pop__check {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 12px;
  background: #43964f;
  font-size: 15px;
  font-weight: 700;
  color: #fff;
}
body.dbp .dbp-pop__title {
  flex: 1;
  font-size: 19px;
  font-weight: 700;
}
body.dbp .dbp-pop .dbp-pop__close {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  margin: 0;
  padding: 0;
  border: 0;
  background: url("https://cdn-ab.conversionrate.store/ab-media/dutch-bulbs/pdp/close.svg") center / 24px no-repeat;
  box-shadow: none;
  cursor: pointer;
}
body.dbp .dbp-pop__item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 12px;
  background: #f5f7fa;
}
body.dbp .dbp-pop__photo {
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  border-radius: 8px;
  background: #e3e7ec;
  object-fit: cover;
}
body.dbp .dbp-pop__info {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
body.dbp .dbp-pop__name {
  overflow: hidden;
  font-size: 15px;
  font-weight: 700;
  white-space: nowrap;
  text-overflow: ellipsis;
}
body.dbp .dbp-pop__packs {
  font-size: 13px;
  color: #575757;
}
body.dbp .dbp-pop__price {
  flex-shrink: 0;
  font-size: 15px;
  font-weight: 700;
}
/* The store centres and pads the popup's paragraphs */
body.dbp .dbp-pop__more,
body.dbp .dbp-pop__subtotal {
  margin: 0;
  padding: 0;
  text-align: left;
}
body.dbp .dbp-pop__more {
  font-size: 18px;
  font-weight: 700;
  color: #f4407c;
}
body.dbp .dbp-pop .dbp-tiers {
  grid-template-columns: 30px minmax(0, 1fr) auto auto auto;
  column-gap: 8px;
  row-gap: 6px;
  margin: 0;
  border-radius: 12px;
}
body.dbp .dbp-pop .dbp-tiers__head,
body.dbp .dbp-pop .dbp-tier {
  column-gap: 8px;
}
body.dbp .dbp-pop .dbp-tier__radio,
body.dbp .dbp-pop .dbp-tiers__head span:first-child {
  margin-left: 10px;
}
body.dbp .dbp-pop .dbp-tier__total,
body.dbp .dbp-pop .dbp-tiers__head span:last-child {
  padding-right: 10px;
}
body.dbp .dbp-pop .dbp-tiers__head {
  padding-top: 6px;
  padding-bottom: 6px;
  font-size: 12px;
}
body.dbp .dbp-pop .dbp-tier {
  position: relative;
  height: 48px;
  border-radius: 8px;
}
body.dbp .dbp-pop .dbp-tier:has(.dbp-pop__best) {
  height: 64px;
  padding-top: 10px;
}
body.dbp .dbp-pop .dbp-tier__label,
body.dbp .dbp-pop .dbp-tier__total {
  font-size: 14px;
}
body.dbp .dbp-pop .dbp-tier__per {
  font-size: 13px;
}
/* The bestseller tag sits on the row's top edge, above its label */
body.dbp .dbp-pop__best {
  position: absolute;
  top: -11px;
  padding: 4px 8px 4px 23px;
  border: 1px solid #fff;
  border-radius: 6px;
  background: #fc7a22 url("https://cdn-ab.conversionrate.store/ab-media/dutch-bulbs/pdp/star-white.svg") 8px center / 11px no-repeat;
  font-size: 12px;
  font-weight: 700;
  line-height: 15px;
  letter-spacing: 0.1px;
  color: #fff;
}
body.dbp .dbp-pop .dbp-pop__update,
body.dbp .dbp-pop .dbp-pop__continue,
body.dbp .dbp-pop .dbp-pop__cart {
  margin: 0;
  padding: 0 16px;
  border: 0;
  border-radius: 50px;
  box-shadow: none;
  font-size: 14px;
  font-weight: 700;
  line-height: normal;
  text-transform: none;
  cursor: pointer;
}
body.dbp .dbp-pop .dbp-pop__update {
  height: 56px;
  background: #f4407c;
  font-size: 16px;
  color: #fff;
}
body.dbp .dbp-pop__actions {
  display: flex;
  gap: 10px;
}
body.dbp .dbp-pop .dbp-pop__continue,
body.dbp .dbp-pop .dbp-pop__cart {
  flex: 1;
  height: 48px;
}
body.dbp .dbp-pop .dbp-pop__continue {
  border: 2px solid #f4407c;
  background: #fff;
  color: #f4407c;
}
body.dbp .dbp-pop .dbp-pop__cart {
  background: #003418;
  color: #fff;
}
body.dbp .dbp-pop__subtotal {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #575757;
}
body.dbp .dbp-pop__subtotal b {
  color: #000;
}

/* ---------- Mobile ---------- */

@media (max-width: 768px) {
  body.dbp .dbp-buybox {
    padding: 26px 6px 16px;
  }
  body.dbp .dbp-buybox .page-title-wrapper h1 {
    font-size: 24px;
    line-height: 30px;
  }
  body.dbp .dbp-rating {
    margin-top: 16px;
  }
  body.dbp .dbp-rating__shop {
    gap: 6px;
  }
  body.dbp .dbp-rating > a.action.view {
    text-decoration: underline;
  }
  body.dbp .dbp-rating > a.action.view::before {
    display: none;
  }
  body.dbp .dbp-buybox > .product-title-subtitle {
    margin-top: 16px;
  }
  body.dbp .dbp-buybox .product-title-subtitle .product.attribute.sku,
  body.dbp .dbp-buybox .product-title-subtitle .product.attribute.sku .type {
    font-size: 12px;
    font-weight: 400;
    letter-spacing: normal;
  }
  body.dbp .dbp-buybox .product-title-subtitle .product.attribute.sku .type {
    padding-right: 4px;
  }
  body.dbp .dbp-buybox .product-title-subtitle .product.attribute.sku .type::after {
    content: ':';
  }
  body.dbp .dbp-buybox > .product-special-attr {
    margin-top: 10px;
  }
  body.dbp .dbp-buybox .product-special-attr .value {
    font-size: 14px;
    line-height: normal;
  }
  body.dbp .dbp-buybox .product-special-attr .attribute {
    margin-bottom: 10px;
  }
  body.dbp .dbp-buybox > .heading-title.price-info {
    margin-top: 6px;
  }
  body.dbp .dbp-buybox .heading-title.price-info,
  body.dbp .dbp-buybox .heading-title.price-info span {
    font-size: 17px;
  }
  body.dbp .dbp-buybox > .product-info-main {
    margin-top: 16px;
  }
  body.dbp .dbp-tiers {
    grid-template-columns: 30px minmax(0, 1fr) auto auto auto;
    column-gap: 8px;
    margin-bottom: 16px;
    border-radius: 12px;
  }
  body.dbp .dbp-tiers__head,
  body.dbp .dbp-tier {
    column-gap: 8px;
  }
  body.dbp .dbp-tier__radio,
  body.dbp .dbp-tiers__head span:first-child {
    margin-left: 10px;
  }
  body.dbp .dbp-tier__total,
  body.dbp .dbp-tiers__head span:last-child {
    padding-right: 10px;
  }
  body.dbp .dbp-tiers__head {
    padding-top: 6px;
    padding-bottom: 6px;
    font-size: 12px;
  }
  body.dbp .dbp-tiers__head span:nth-child(4) {
    visibility: hidden;
  }
  body.dbp .dbp-buybox .dbp-tier {
    height: 46px;
    border-radius: 8px;
  }
  body.dbp .dbp-tier__label,
  body.dbp .dbp-tier__total {
    font-size: 13px;
  }
  body.dbp .dbp-tier__per {
    font-size: 12px;
  }
  body.dbp .dbp-tier__discount i {
    padding: 2px 5px;
  }
  body.dbp .dbp-price {
    margin-bottom: 16px;
  }
  body.dbp .dbp-buybox .box-tocart .fieldset {
    gap: 10px;
  }
  body.dbp .dbp-buybox #product-addtocart-button {
    padding: 0 12px;
  }
  body.dbp .dbp-qty {
    justify-content: space-between;
    gap: 0;
    width: 110px;
    height: 52px;
    padding: 0 16px;
    border-color: #c9d1d6;
  }
  body.dbp .dbp-buybox .box-tocart .dbp-qty .dbp-qty__btn,
  body.dbp .dbp-sticky .dbp-qty .dbp-qty__btn {
    width: 16px;
    background: none;
    font-size: 18px;
    color: #000;
  }
  body.dbp .dbp-buybox .dbp-qty input {
    font-size: 16px;
    font-weight: 700;
  }
  body.dbp .dbp-buybox .trust-block {
    margin-top: 16px;
  }
  body.dbp .dbp-buybox .trust-block__payments {
    gap: 6px;
    margin-bottom: 16px;
  }
  body.dbp .dbp-buybox .trust-block__payment {
    width: 47.6px;
    height: 30.6px;
  }
  body.dbp .dbp-buybox .trust-block__payment--ideal {
    width: 62.9px;
  }
  body.dbp .dbp-buybox .trust-block__usps {
    gap: 18px;
    padding: 16px;
  }
  body.dbp .dbp-buybox .trust-block__usp {
    gap: 12px;
  }
  body.dbp .dbp-buybox .trust-block__usp-icon {
    width: 28px;
    height: 28px;
  }
  body.dbp .dbp-usp {
    gap: 2px;
    font-size: 12px;
    line-height: 16px;
  }
  body.dbp .dbp-usp b {
    font-size: 14px;
    font-weight: 700;
    line-height: normal;
  }

  /* Gallery: the store's swipe slider with a counter, the wishlist heart and smaller thumbnails */
  /* The store's own flex column orders the blocks on mobile */
  body.dbp .dbp-main {
    display: flex;
  }
  body.dbp .dbp-main > .product.media {
    margin: 0 -10px;
  }
  body.dbp .dbp-main > .dbp-aside {
    display: contents;
  }
  body.dbp .dbp-aside > .dbp-buybox {
    position: static;
  }
  body.dbp .dbp-gallery {
    display: none;
  }
  body.dbp .dbp-main .gallery-placeholder {
    height: auto;
  }
  body.dbp .dbp-main .gallery-placeholder .fotorama-item:not(.fotorama--fullscreen) {
    position: relative;
    visibility: visible;
  }
  body.dbp .dbp-gallery-count {
    position: absolute;
    right: 12px;
    bottom: 12px;
    z-index: 3;
    display: block;
    padding: 4px 10px;
    border-radius: 50px;
    background: #fff;
    font-size: 12px;
    font-weight: 600;
    color: #000;
  }
  body.dbp .product.media {
    position: relative;
  }
  body.dbp .dbp-gallery-heart {
    position: absolute;
    top: 8px;
    right: 12px;
    z-index: 3;
    display: block;
    width: 40px;
    height: 40px;
    padding: 0;
    border: 0;
    border-radius: 20px;
    background: #fff url("https://cdn-ab.conversionrate.store/ab-media/dutch-bulbs/pdp/heart.svg") center / 24px no-repeat;
  }
  body.dbp .dbp-buybox .dbp-price .product-addto-links {
    display: none;
  }
  /* Level with the heart: the badge's box starts 15px below the top of the photo */
  body.dbp.catalog-product-view .dbp-main .product.media .discount-label-container {
    top: -2px;
    left: 12px;
    padding: 4px 10px;
    border: 0;
    border-radius: 6px;
  }
  body.dbp .product.media .discount-label-container div.discount-label-text {
    font-size: 18px !important;
    line-height: normal;
  }
  body.dbp .product.media .fotorama__nav-wrap {
    padding: 10px 6px 0;
  }
  body.dbp .product.media .fotorama__nav__frame--thumb .fotorama__thumb {
    border-radius: 8px;
  }
  body.dbp .product.media .fotorama__thumb-border {
    border: 2px solid #f4407c;
    border-radius: 8px;
  }

  /* Sticky add-to-cart bar: the quantity and the button only */
  body.dbp.dbp-has-sticky {
    padding-bottom: 81px;
  }
  body.dbp.dbp-sticky-shown div:has(> #launcher) > *,
  body.dbp.dbp-sticky-shown #CookiebotWidget {
    translate: 0 -81px;
  }
  body.dbp.dbp-sticky-shown [id^='trustbadge-container'] div:has(> [id^='minimized-trustbadge']) {
    translate: 0 -81px !important;
  }
  body.dbp .dbp-sticky {
    border-top-color: #e5e7eb;
    box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.12);
  }
  body.dbp .dbp-sticky__inner {
    padding: 10px 16px max(22px, env(safe-area-inset-bottom));
  }
  body.dbp .dbp-sticky__product {
    display: none;
  }
  body.dbp .dbp-sticky__buy {
    flex: 1;
    gap: 8px;
  }
  body.dbp .dbp-sticky .dbp-qty {
    height: 48px;
  }
  body.dbp .dbp-sticky .dbp-qty__value {
    font-size: 16px;
    font-weight: 700;
  }
  body.dbp .dbp-sticky .dbp-sticky__atc {
    height: 48px;
    padding: 0 12px;
  }

  /* Add-to-cart popup: a sheet at the bottom of the screen */
  body.dbp #confirmBox.dbp-pop-on {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    width: auto;
    max-width: none;
    max-height: 92vh;
    overflow-y: auto;
    padding: 18px 16px max(20px, env(safe-area-inset-bottom));
    border-radius: 20px 20px 0 0;
  }
}
`,a={en:{locale:`en-GB`,orderMore:`Order more and get a discount`,addedToCart:`Added to cart`,close:`Close`,continueShopping:`Continue shopping`,goToCart:`Go to cart`,cartSubtotal:`Cart subtotal`,bestseller:`Bestseller`,updateTo:`Update to {packs} · {price}`,quantity:`Quantity`,perItem:`Per item`,discount:`Discount`,total:`Total`,pack:`pack`,packs:`packs`,wishlist:`Wishlist`,decrease:`Decrease quantity`,increase:`Increase quantity`,each:`{price} each`,guarantee:`Growth guarantee`,guaranteeText:`If a bulb doesn’t sprout, we replace it or refund you.`,freeShipping:`Free shipping from {amount}`,shippingCost:`Otherwise {cost} to {country}`,shippingSeason:`bulbs ship in their planting season`,grown:`Grown by Dutch farmers, packed in Holland`,grownText:`Shipped from the Netherlands · company details on About us`,reviewCount:[`{count} review`,`{count} reviews`]},de:{locale:`de-DE`,orderMore:`Mehr bestellen und einen Rabatt erhalten`,addedToCart:`Zum Warenkorb hinzugefügt`,close:`Schließen`,continueShopping:`Einkauf fortsetzen`,goToCart:`Zum Warenkorb`,cartSubtotal:`Warenkorb Zwischensumme`,bestseller:`Bestseller`,updateTo:`Auf {packs} erhöhen · {price}`,quantity:`Menge`,perItem:`Preis pro Artikel`,discount:`Rabatt`,total:`Gesamtbetrag`,pack:`Packung`,packs:`Packungen`,wishlist:`Wunschliste`,decrease:`Menge verringern`,increase:`Menge erhöhen`,each:`{price} pro Stück`,guarantee:`Wachstumsgarantie`,guaranteeText:`Treibt eine Zwiebel nicht aus, ersetzen wir sie oder erstatten Ihnen den Betrag.`,freeShipping:`Kostenloser Versand ab {amount}`,shippingCost:`Sonst {cost} ({country})`,shippingSeason:`Zwiebeln werden zur Pflanzzeit versandt`,grown:`Von niederländischen Gärtnern gezogen, in Holland verpackt`,grownText:`Versand aus den Niederlanden · Firmenangaben unter „Über uns“`,reviewCount:[`{count} Bewertung`,`{count} Bewertungen`]},fr:{locale:`fr-FR`,orderMore:`Commandez plus et obtenez une réduction`,addedToCart:`Ajouté au panier`,close:`Fermer`,continueShopping:`Continuez vos achats`,goToCart:`Voir le panier`,cartSubtotal:`Sous-total du panier`,bestseller:`Meilleure vente`,updateTo:`Passer à {packs} · {price}`,quantity:`Quantité`,perItem:`Prix par article`,discount:`Remise`,total:`Somme totale`,pack:`paquet`,packs:`paquets`,wishlist:`Liste d’envies`,decrease:`Diminuer la quantité`,increase:`Augmenter la quantité`,each:`{price} l’unité`,guarantee:`Garantie de croissance`,guaranteeText:`Si un bulbe ne germe pas, nous le remplaçons ou vous remboursons.`,freeShipping:`Livraison gratuite dès {amount}`,shippingCost:`Sinon {cost} ({country})`,shippingSeason:`les bulbes sont expédiés à leur saison de plantation`,grown:`Cultivés par des producteurs néerlandais, emballés en Hollande`,grownText:`Expédié depuis les Pays-Bas · informations sur l’entreprise dans « À propos »`,reviewCount:[`{count} avis`,`{count} avis`]},it:{locale:`it-IT`,orderMore:`Ordina di più e ottieni uno sconto`,addedToCart:`Aggiunto al carrello`,close:`Chiudi`,continueShopping:`Continua gli Acquisti`,goToCart:`Vai al carrello`,cartSubtotal:`Subtotale carrello`,bestseller:`Più venduto`,updateTo:`Passa a {packs} · {price}`,quantity:`Quantità`,perItem:`Prezzo per articolo`,discount:`Sconto`,total:`Somma totale`,pack:`confezione`,packs:`confezioni`,wishlist:`Lista dei desideri`,decrease:`Diminuisci la quantità`,increase:`Aumenta la quantità`,each:`{price} cad.`,guarantee:`Garanzia di crescita`,guaranteeText:`Se un bulbo non germoglia, lo sostituiamo o ti rimborsiamo.`,freeShipping:`Spedizione gratuita da {amount}`,shippingCost:`Altrimenti {cost} ({country})`,shippingSeason:`i bulbi vengono spediti nella loro stagione di impianto`,grown:`Coltivati da agricoltori olandesi, confezionati in Olanda`,grownText:`Spedito dai Paesi Bassi · dati aziendali in «Chi siamo»`,reviewCount:[`{count} recensione`,`{count} recensioni`]}},o=e=>e in a,s=a[document.documentElement.lang]??a.en,c=e=>`€`+e.toFixed(2).replace(`.`,`,`).replace(/\B(?=(\d{3})+,)/g,` `),l=(e,t=0)=>new Intl.NumberFormat(s.locale,{minimumFractionDigits:t,maximumFractionDigits:t}).format(e),u=e=>Math.round(e*100)/100,d=e=>parseFloat(e.dataset.priceAmount.replace(`,`,`.`)),f=t=>{t.classList.add(`dbp-buybox`),p(t);let n=m(t),r=t.querySelector(`.heading-title.price-info`);r.querySelector(`span`).textContent=s.orderMore,r.classList.toggle(`dbp-hidden`,!n.length);let i=t.querySelector(`#qty`),a=d(t.querySelector(`.product-info-price [data-price-type="finalPrice"]`)),o=t.querySelector(`.product-info-price .old-price [data-price-amount]`),l=o?d(o):0,f=document.createElement(`div`);f.className=`dbp-price`,f.innerHTML=`
    <span class="dbp-price__now"></span>
    <s class="dbp-price__old"></s>
    <span class="dbp-stock"></span>`;let v=f.querySelector(`.dbp-stock`);v.textContent=t.querySelector(`.product-info-price .stock`).textContent.trim(),v.classList.toggle(`dbp-stock--out`,document.body.classList.contains(`product-unavailable`)),t.querySelector(`.product-info-price`).after(f),f.append(t.querySelector(`.product-addto-links`));let y=n.length?h(n):null;y&&t.querySelector(`ul.prices-tier`).before(y);let b=i?g(t):null,x=document.createElement(`b`);x.className=`dbp-atc-price`,t.querySelector(`#product-addtocart-button`)?.append(x),_(t);let S=n[0]?.units??``,C=parseInt(S,10),w=()=>Math.min(9999,Math.max(1,parseInt(i?.value??`1`,10)||1)),T=()=>{let e=w(),r=n.filter(t=>t.qty<=e).pop(),i=r?u(e*r.total/r.qty):a;f.querySelector(`.dbp-price__now`).textContent=c(i),f.querySelector(`.dbp-price__old`).textContent=l>i/e?c(u(l*e)):``,x.textContent=` · ${c(i)}`;let o=S.replace(/^\d+/,String(C*e)),d=n[0]?.per===null?``:` · ${s.each.replace(`{price}`,c(u(i/(C*e))))}`,p=C?o+d:``;t.dispatchEvent(new CustomEvent(`dbp:qty`,{detail:{qty:e,price:x.textContent,units:p}})),b&&document.activeElement!==b&&(b.value=String(e)),y?.querySelectorAll(`.dbp-tier`).forEach(t=>{let n=+t.dataset.qty===e;t.classList.toggle(`dbp-tier--on`,n),t.setAttribute(`aria-checked`,String(n))})},E=e=>{i.value=String(Math.min(9999,Math.max(1,e))),i.dispatchEvent(new Event(`change`,{bubbles:!0})),T()};y?.addEventListener(`click`,t=>{let r=t.target.closest(`.dbp-tier`);r&&(e(`exp_pdp_tier`,r.dataset.qty,`click`,`Buy box`),n.find(e=>e.qty===+r.dataset.qty).wrap.click(),T())}),b&&(t.querySelector(`.dbp-qty__minus`).addEventListener(`click`,t=>{t.isTrusted&&e(`exp_pdp_qty`,`minus`,`click`,`Buy box`),E(w()-1)}),t.querySelector(`.dbp-qty__plus`).addEventListener(`click`,t=>{t.isTrusted&&e(`exp_pdp_qty`,`plus`,`click`,`Buy box`),E(w()+1)}),b.addEventListener(`input`,()=>{b.value=b.value.replace(/\D/g,``),b.value&&E(+b.value)}),b.addEventListener(`change`,()=>e(`exp_pdp_qty`,`typed`,`click`,`Buy box`)),b.addEventListener(`blur`,T),i.addEventListener(`change`,T)),t.querySelector(`#product-addtocart-button`)?.addEventListener(`click`,t=>{t.isTrusted&&e(`exp_pdp_atc`,String(w()),`click`,`Buy box`)}),T()},p=t=>{let n=document.createElement(`div`);n.className=`dbp-rating`,t.querySelector(`.page-title-wrapper h1`).after(n),n.addEventListener(`click`,t=>{t.target.closest(`a`)&&e(`exp_pdp_rating`,n.dataset.rating??`Leave review`,`click`,`Buy box`)});let r=t.querySelector(`.product-title-subtitle .product-reviews-summary`),i=r.querySelector(`.rating-result`);if(!i){n.append(r.querySelector(`.reviews-actions a`));return}let a=parseInt(i.title)/20;n.dataset.rating=a.toFixed(1);let o=parseInt(r.querySelector(`.reviews-actions a`).textContent),c=Math.floor(a);n.innerHTML=`
    <a class="dbp-rating__shop" href="#reviews">
      <span class="dbp-stars" style="--dbp-stars: ${c*15.5+(a-c)*13}px"></span>
      <b>${l(a,1)}</b>
      <span class="dbp-rating__count">${s.reviewCount[o===1?0:1].replace(`{count}`,l(o))}</span>
    </a>`},m=e=>{let t=[...e.querySelectorAll(`ul.prices-tier li.item:not(.tier-label) .tier-wrap`)];if(!t.length)return[];let n=parseInt(t[0].querySelector(`.tier-pieces`).textContent,10),r=/gram/i.test(t[0].querySelector(`.tier-pieces`).textContent);return t.map(e=>{let t=+e.dataset.qty,i=d(e.querySelector(`.tier-price-amount [data-price-amount]`)),a=e.querySelector(`.tier-pieces`).textContent.trim().replace(/^\d+/,String(n*t));return{qty:t,total:i,units:a,label:`${t} ${t===1?s.pack:s.packs} · ${a}`,per:r?null:u(i/(n*t)),discount:e.querySelector(`.tier-cart`).textContent.trim().replace(`-`,`−`),wrap:e}})},h=e=>{let t=document.createElement(`div`);return t.className=`dbp-tiers`,t.setAttribute(`role`,`radiogroup`),t.innerHTML=`
    <div class="dbp-tiers__head"><span></span><span>${s.quantity}</span><span>${s.perItem}</span><span>${s.discount}</span><span>${s.total}</span></div>
    ${e.map(e=>`
      <button type="button" class="dbp-tier" role="radio" data-qty="${e.qty}">
        <span class="dbp-tier__radio"></span>
        <span class="dbp-tier__label">${e.label}</span>
        <span class="dbp-tier__per">${e.per===null?``:c(e.per)}</span>
        <span class="dbp-tier__discount">${e.discount?`<i>${e.discount}</i>`:``}</span>
        <span class="dbp-tier__total">${c(e.total)}</span>
      </button>`).join(``)}`,t},g=e=>(e.querySelector(`.box-tocart .field.qty`).insertAdjacentHTML(`afterend`,`<div class="dbp-qty">
      <button type="button" class="dbp-qty__btn dbp-qty__minus" aria-label="${s.decrease}">−</button>
      <input class="dbp-qty__input" inputmode="numeric" aria-label="${s.quantity}">
      <button type="button" class="dbp-qty__btn dbp-qty__plus" aria-label="${s.increase}">+</button>
    </div>`),e.querySelector(`.dbp-qty__input`)),_=e=>{let[t,n]=document.querySelector(`.hv2-usp__item.-shipping`)?.textContent.match(/€\s?\d[\d.,]*\d/g)??[],r=document.querySelector(`.hv2-delivery__country`)?.textContent.trim(),i=n&&r?`${s.shippingCost.replace(`{cost}`,n).replace(`{country}`,r)} · `:``,a=e.querySelectorAll(`.trust-block__usp-text`)[1]?.textContent.trim()??``,o=[[s.guarantee,s.guaranteeText],t?[s.freeShipping.replace(`{amount}`,t),i+s.shippingSeason]:[a,``],[s.grown,s.grownText]];e.querySelectorAll(`.trust-block__usp`).forEach((e,t)=>{e.insertAdjacentHTML(`beforeend`,`<span class="dbp-usp"><b>${o[t][0]}</b><span>${o[t][1]}</span></span>`)})},v=`https://cdn-ab.conversionrate.store/ab-media/dutch-bulbs/pdp/play.svg`,y=()=>new Promise(e=>{let t=()=>window.jQuery?e(window.jQuery):setTimeout(t,50);t()}),b=async(t,n)=>{t.parentElement.classList.add(`dbp-main`);let r=document.createElement(`div`);r.className=`dbp-aside`,n.before(r),r.append(n);let i=t.querySelector(`[data-gallery-role=gallery-placeholder]`),a=await y(),o=()=>a(i).data(`gallery`)?.fotorama,c=o()??await new Promise(e=>a(i).one(`gallery:loaded`,()=>e(o()))),l=c.data.map((e,t)=>({...e,index:t})),u=l.filter(e=>e.type===`video`),d=l.filter(e=>e.type!==`video`),f=[d[0],...u,...d.slice(1)],p=f.length-5,m=document.createElement(`div`);m.className=`dbp-gallery`,m.innerHTML=f.slice(0,5).map((e,t)=>`
      <button type="button" class="dbp-gallery__item" data-index="${e.index}">
        <img src="${e.img}" alt="${(e.caption??``).replace(/"/g,`&quot;`)}"${t?` loading="lazy"`:``}>
        ${e.type===`video`?`<img class="dbp-gallery__play" src="${v}" alt="">`:``}
        ${t===4&&p>0?`<span class="dbp-gallery__more">+${p}</span>`:``}
      </button>`).join(``),i.before(m),m.addEventListener(`click`,t=>{let n=t.target.closest(`.dbp-gallery__item`);if(!n)return;let r=[...m.children].indexOf(n);e(`exp_pdp_gallery`,n.querySelector(`.dbp-gallery__more`)?`more`:String(r+1),`click`,`Gallery`),c.show({index:+n.dataset.index,time:0}),c.requestFullScreen()}),matchMedia(`(max-width: 768px)`).matches&&c.setOptions({thumbwidth:58,thumbheight:58,thumbmargin:8});let h=t.querySelector(`.fotorama__stage`);h.insertAdjacentHTML(`beforeend`,`<span class="dbp-gallery-count"></span>`);let g=h.querySelector(`.dbp-gallery-count`),_=()=>g.textContent=`${c.activeIndex+1} / ${c.size}`,b=matchMedia(`(max-width: 768px)`).matches,x=new Set([c.activeIndex]);return a(i.querySelector(`.fotorama`)).on(`fotorama:show`,()=>{_(),!(!b||x.has(c.activeIndex))&&(x.add(c.activeIndex),e(`exp_pdp_gallery_swipe`,String(c.activeIndex+1),`view`,`Gallery`))}),_(),t.insertAdjacentHTML(`beforeend`,`<button type="button" class="dbp-gallery-heart" aria-label="${s.wishlist}"></button>`),t.querySelector(`.dbp-gallery-heart`).addEventListener(`click`,()=>{e(`exp_pdp_wishlist`,`Wishlist`,`click`,`Gallery`),n.querySelector(`.towishlist`).click()}),d.map(e=>e.img)},x=(t,n)=>{let r=t.querySelector(`#product-addtocart-button`);if(!r||!t.querySelector(`.dbp-qty`))return;let i=document.createElement(`div`);i.className=`dbp-sticky`,i.innerHTML=`
    <div class="dbp-sticky__inner">
      <div class="dbp-sticky__product">
        <img class="dbp-sticky__photo" src="${n}" alt="">
        <b class="dbp-sticky__name"></b>
        <span class="dbp-sticky__units"></span>
      </div>
      <div class="dbp-sticky__buy">
        <div class="dbp-qty">
          <button type="button" class="dbp-qty__btn dbp-qty__minus" aria-label="${s.decrease}">−</button>
          <b class="dbp-qty__value"></b>
          <button type="button" class="dbp-qty__btn dbp-qty__plus" aria-label="${s.increase}">+</button>
        </div>
        <button type="button" class="dbp-sticky__atc"><span></span><b></b></button>
      </div>
    </div>`,i.querySelector(`.dbp-sticky__name`).textContent=t.querySelector(`h1`).textContent.trim(),i.querySelector(`.dbp-sticky__atc span`).textContent=r.querySelector(`span`).textContent.trim(),document.body.append(i),document.body.classList.add(`dbp-has-sticky`),t.addEventListener(`dbp:qty`,e=>{let{qty:t,price:n,units:r}=e.detail;i.querySelector(`.dbp-qty__value`).textContent=String(t),i.querySelector(`.dbp-sticky__atc b`).textContent=n,i.querySelector(`.dbp-sticky__units`).textContent=r}),t.querySelector(`#qty`).dispatchEvent(new Event(`change`,{bubbles:!0})),i.querySelector(`.dbp-qty__minus`).addEventListener(`click`,()=>{e(`exp_pdp_qty`,`minus`,`click`,`Sticky bar`),t.querySelector(`.dbp-qty__minus`).click()}),i.querySelector(`.dbp-qty__plus`).addEventListener(`click`,()=>{e(`exp_pdp_qty`,`plus`,`click`,`Sticky bar`),t.querySelector(`.dbp-qty__plus`).click()}),i.querySelector(`.dbp-sticky__atc`).addEventListener(`click`,()=>{e(`exp_pdp_atc`,i.querySelector(`.dbp-qty__value`).textContent,`click`,`Sticky bar`),r.click()});let a=!1,o=()=>{let t=r.getBoundingClientRect().bottom<0;document.body.classList.toggle(`dbp-sticky-shown`,t),t&&!a&&(a=!0,e(`exp_pdp_sticky_view`,`Sticky bar shown`,`view`,`Sticky bar`))};window.addEventListener(`scroll`,o,{passive:!0}),o()},S=()=>{new MutationObserver(()=>{let e=document.querySelector(`#confirmBox`),t=e?.querySelector(`#messageBox .qcd-popup__cta`);if(!(!e||!t||t.classList.contains(`dbp-pop-tried`))){t.classList.add(`dbp-pop-tried`);try{T(e)}catch{e.classList.remove(`dbp-pop-on`),e.querySelector(`.dbp-pop`)?.remove()}}}).observe(document.body,{childList:!0,subtree:!0})},C=()=>{let e=document.body.classList;return e.contains(`catalog-product-view`)?`PDP`:e.contains(`catalog-category-view`)?`Category`:e.contains(`catalogsearch-result-index`)?`Search`:`Other`},w=(e,t)=>{let n=e.filter(e=>e.qty<=t).pop();return u(t*n.total/n.qty)},T=t=>{let n=t.querySelector(`#messageBox`),r=parseInt(n.querySelector(`.qcd-popup__added`).textContent.match(/\d+/)[0],10),i=m(t),a=i.filter(e=>e.qty>1),o=a.filter(e=>e.qty>r),l=a.length>=3?o.find(e=>e.qty===10):void 0;l&&o.unshift(...o.splice(o.indexOf(l),1));let u=o[0],d=document.createElement(`div`);d.className=`dbp-pop`,d.innerHTML=`
    <div class="dbp-pop__head">
      <span class="dbp-pop__check">✓</span>
      <b class="dbp-pop__title">${s.addedToCart}</b>
      <button type="button" class="dbp-pop__close" aria-label="${s.close}"></button>
    </div>
    <div class="dbp-pop__item">
      <img class="dbp-pop__photo" alt="">
      <span class="dbp-pop__info"><b class="dbp-pop__name"></b><span class="dbp-pop__packs"></span></span>
      <b class="dbp-pop__price"></b>
    </div>
    <div class="dbp-pop__actions">
      <button type="button" class="dbp-pop__continue">${s.continueShopping}</button>
      <button type="button" class="dbp-pop__cart">${s.goToCart}</button>
    </div>
    <p class="dbp-pop__subtotal"><span>${s.cartSubtotal}</span><b></b></p>`,d.querySelector(`.dbp-pop__name`).textContent=n.querySelector(`.added-item`).textContent.trim();let f=`${r} ${r===1?s.pack:s.packs}`,p=i[0]?.units.replace(/^\d+/,e=>String(+e*r));if(d.querySelector(`.dbp-pop__packs`).textContent=p?`${f} · ${p}`:f,d.querySelector(`.dbp-pop__price`).textContent=i.length?c(w(i,r)):``,d.querySelector(`.dbp-pop__subtotal b`).textContent=n.querySelector(`.amcart-subtotal .price`).textContent.trim(),o.length){let t=h(o);l&&t.querySelector(`.dbp-tier[data-qty="${l.qty}"] .dbp-tier__label`).insertAdjacentHTML(`afterbegin`,`<span class="dbp-pop__best">${s.bestseller}</span>`);let i=document.createElement(`button`);i.type=`button`,i.className=`dbp-pop__update`;let a=document.createElement(`p`);a.className=`dbp-pop__more`,a.textContent=s.orderMore,d.querySelector(`.dbp-pop__actions`).before(a,t,i);let f=()=>{t.querySelectorAll(`.dbp-tier`).forEach(e=>{let t=+e.dataset.qty===u.qty;e.classList.toggle(`dbp-tier--on`,t),e.setAttribute(`aria-checked`,String(t))}),i.textContent=s.updateTo.replace(`{packs}`,`${u.qty} ${s.packs}`).replace(`{price}`,c(u.total))};t.addEventListener(`click`,t=>{let n=t.target.closest(`.dbp-tier`);n&&(u=o.find(e=>e.qty===+n.dataset.qty),e(`exp_pdp_popup_tier`,String(u.qty),`click`,C()),f())}),i.addEventListener(`click`,()=>{e(`exp_pdp_popup_update`,`${u.qty}${u===l?` bestseller`:``}`,`click`,C());let t=n.querySelector(`[data-amcart="qty-input"]`);t.value=String(u.qty-r),t.dispatchEvent(new Event(`change`,{bubbles:!0})),n.querySelector(`.qcd-popup__add`).click()}),f()}d.querySelector(`.dbp-pop__close`).addEventListener(`click`,()=>{e(`exp_pdp_popup_close`,`Close`,`click`,C()),t.querySelector(`.cross`).click()}),d.querySelector(`.dbp-pop__continue`).addEventListener(`click`,()=>{e(`exp_pdp_popup_continue`,`Continue shopping`,`click`,C()),n.querySelector(`[data-qcd-continue]`).click()}),d.querySelector(`.dbp-pop__cart`).addEventListener(`click`,()=>{e(`exp_pdp_popup_cart`,`Go to cart`,`click`,C()),n.querySelector(`[data-qcd-cart]`).click()});let g=n.querySelector(`[data-amcart="qty-quote-id"]`).value,_=d.querySelector(`.dbp-pop__photo`);require([`Magento_Customer/js/customer-data`],e=>{let t=e.get(`cart`),n=e=>{let t=e.items?.find(e=>e.item_id===g)?.product_image?.src;return t&&(_.src=t),!!t};if(n(t()))return;let r=t.subscribe(e=>n(e)&&r.dispose())}),n.prepend(d),t.classList.add(`dbp-pop-on`),e(`exp_pdp_popup_view`,o.map(e=>e.qty).join(`,`)||`none`,`view`,C())};n({name:`Improving PDP design + Increasing AOV with bestseller pack preselected in quantity pop-up`,dev:``}),r(`exp_pdp`),new class{constructor(){this.init()}async init(){!o(document.documentElement.lang)||document.body.classList.contains(`dbp`)||(document.body.classList.add(`dbp`),this.addStyles(),S(),document.body.classList.contains(`catalog-product-view`)&&await this.pdp())}addStyles(){let e=document.createElement(`style`);e.textContent=i,document.head.appendChild(e)}async pdp(){this.hideStaticCart();let e=await t(`.product-info-main-block.top`);document.querySelectorAll(`.page-title-wrapper.product`).forEach(t=>{e.contains(t)||t.classList.add(`dbp-hidden`)}),f(e),x(e,(await b(document.querySelector(`.product.media`),e))[0])}hideStaticCart(){let e=document.documentElement,t=()=>{e.classList.contains(`crs-mc-on`)&&e.classList.remove(`crs-mc-on`)};t(),new MutationObserver(t).observe(e,{attributes:!0,attributeFilter:[`class`]})}}})();