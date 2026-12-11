(function(){var e=(e,t,n,r=``)=>{window.dataLayer=window.dataLayer||[],window.dataLayer.push({event:`event-to-ga4`,event_name:e,event_desc:t,event_type:n,event_loc:r}),`${e}${t}${n}${r}`},t=e=>new Promise(t=>{let n=document.querySelector(e);if(n){t(n);return}let r=new MutationObserver(()=>{let n=document.querySelector(e);n&&(t(n),r.disconnect())});r.observe(document.documentElement,{childList:!0,subtree:!0})}),n=({name:e,dev:t})=>{},r=e=>{let t=setInterval(function(){typeof window.clarity==`function`&&(clearInterval(t),window.clarity(`set`,e,`variant_1`))},1e3)},i=`/* Out of stock the add-to-cart form is empty and only leaves a gap under "Notify When In Stock" */
body.dbp .dbp-buybox .box-tocart:not(:has(#product-addtocart-button)),
body.dbp .dbp-hidden,
body.dbp .dbp-buybox .product-info-price,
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
  flex-wrap: wrap;
  justify-content: flex-start;
  row-gap: 13px;
  padding: 0;
  /* The title keeps the theme's 10px below it */
  margin-top: 0;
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
/* The store's rating, restyled: a line of its own above the SKU, its stars drawn in the design's star with the
   store's own fill width, and its link carrying the average and the count */
body.dbp .dbp-buybox .product-title-subtitle .product-reviews-summary {
  display: flex;
  order: -1;
  flex-basis: 100%;
  align-items: center;
  min-height: 22px;
  margin: 0;
  float: none;
}
body.dbp .dbp-buybox .product-title-subtitle .product-reviews-summary .rating-summary {
  display: flex;
  align-items: center;
  margin: 0 9.7px 0 0;
  overflow: visible;
}
body.dbp .dbp-buybox .product-title-subtitle .product-reviews-summary .rating-result {
  width: 75px;
  height: 13px;
  background: #ccc;
  mask: url("https://cdn-ab.conversionrate.store/ab-media/dutch-bulbs/pdp/star.svg") 0 0 / 13px 13px space no-repeat;
}
body.dbp .dbp-buybox .product-title-subtitle .product-reviews-summary .rating-result::before,
body.dbp .dbp-buybox .product-title-subtitle .product-reviews-summary .rating-result > span::before {
  display: none;
}
body.dbp .dbp-buybox .product-title-subtitle .product-reviews-summary .rating-result > span {
  height: 100%;
  background: #db6b22;
}
body.dbp .dbp-buybox .product-title-subtitle .product-reviews-summary .reviews-actions {
  display: block;
  margin: 0;
}
body.dbp .dbp-buybox .product-title-subtitle .product-reviews-summary .reviews-actions a {
  display: flex;
  align-items: center;
  gap: 9.7px;
  margin: 0;
  font-size: 13px;
  line-height: 18.57px;
  white-space: nowrap;
  color: #000;
  text-decoration: none;
}
body.dbp .dbp-buybox .product-title-subtitle .product-reviews-summary .reviews-actions a::before {
  display: none;
}
body.dbp .dbp-buybox .product-title-subtitle .product-reviews-summary .dbp-rating__count {
  color: #575757;
}
/* No reviews: "Leave review" with the design's icon */
body.dbp .dbp-buybox .product-title-subtitle .product-reviews-summary.no-rating .reviews-actions a {
  gap: 5px;
  font-size: 12px;
  line-height: 17px;
  color: #575757;
}
body.dbp .dbp-buybox .product-title-subtitle .product-reviews-summary.no-rating .reviews-actions a::before {
  content: '';
  display: block;
  position: static;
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

/* Tier table: the store's own ul.prices-tier, restyled, in the buy box and in the add-to-cart popup. Its rows
   become subgrids of one grid, so the columns line up; the label and the store's checkbox container dissolve into
   the row. \`:is()\` takes the popup's id for its weight, which outranks the theme's long selectors in both places. */
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers {
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr) 90px 90px auto;
  column-gap: 12px;
  row-gap: 2px;
  float: none;
  width: auto;
  margin: 0 0 22px;
  padding: 6px;
  border: 1px solid #e3e7ec;
  border-radius: 16px;
  list-style: none;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers > li {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: subgrid;
  margin: 0 !important;
  padding: 0;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-wrap {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: subgrid;
  column-gap: 12px;
  align-items: center;
  height: 53px;
  margin: 0;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 500;
  line-height: normal;
  letter-spacing: normal;
  color: #000;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-info,
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-checkbox-container {
  display: contents;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-wrap > *,
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-checkbox-container > * {
  grid-row: 1;
}
/* The variant's label and price per item take the place of the store's */
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-pieces,
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-price-per-piece {
  display: none !important;
}
/* The store's radio covers the whole row, so every click on the row is one click on it */
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-checkbox-container input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers li:not(.tier-label) .tier-wrap:hover {
  background: #fff7fb;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers li.dbp-tier--on .tier-wrap {
  border-color: #f4407c;
  background: #ffeefa;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-wrap:has(input:focus-visible) {
  outline: 2px solid #f4407c;
  outline-offset: 2px;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .checkmark {
  position: static;
  grid-column: 1;
  width: 20px;
  height: 20px;
  margin-left: 14px;
  box-sizing: border-box;
  border: 2px solid #c9d1d6 !important;
  border-radius: 50%;
  background: none !important;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .checkmark::before,
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .checkmark::after {
  display: none !important;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers li.dbp-tier--on .checkmark {
  border-color: #f4407c !important;
  background: #f4407c !important;
  box-shadow: inset 0 0 0 3px #fff;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .dbp-tier__label {
  grid-column: 2;
  font-size: 15px;
  font-weight: 500;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers li.dbp-tier--on .dbp-tier__label {
  font-weight: 700;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .dbp-tier__per {
  grid-column: 3;
  font-size: 15px;
  color: #575757;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-cart {
  grid-column: 4;
  justify-self: start;
  width: auto;
  margin: 0;
  padding: 2px 8px;
  border: 2px solid #fbbf05;
  border-radius: 5px;
  background: none !important;
  font-size: 13px;
  font-weight: 600;
  line-height: normal;
  letter-spacing: normal;
  text-align: center;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers li.dbp-tier--on .tier-cart {
  background: #fff !important;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers li:not(.tier-label) .tier-cart:empty {
  visibility: hidden;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-price-amount {
  grid-column: 5;
  padding-right: 14px;
  text-align: right;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-price-amount .price {
  font-size: 16px;
  font-weight: 700;
}
/* Head */
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-label .tier-wrap {
  height: auto;
  padding: 8px 0;
  border: 0;
  border-radius: 0;
  cursor: default;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-label .tier-checkbox-container,
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-label .tier-cart {
  font-size: 13px !important;
  font-weight: 400;
  line-height: normal;
  letter-spacing: normal;
  color: #575757;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-label .qty {
  grid-column: 2;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-label .qty::before {
  content: none;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-label .price_per {
  grid-column: 3;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-label .tier-cart {
  padding: 0;
  border: 0;
  text-align: left;
}
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-label .total {
  grid-column: 5;
  justify-self: end;
  padding-right: 14px;
  text-align: right;
}
/* Long headings ("Preis pro Artikel", "Gesamtbetrag") wrap rather than widen their columns, so the prices set the
   column widths and the pack labels keep the room */
body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-label :is(.price_per, .tier-cart, .total) {
  width: min-content;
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
/* The store's quantity field in the buy box and the sticky bar's stepper share the look */
body.dbp .dbp-qty,
body.dbp .dbp-buybox .box-tocart .field.qty {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 12px;
  box-sizing: border-box;
  width: auto;
  height: 56px;
  margin: 0;
  padding: 0 16px;
  border: 1px solid #e3e7ec;
  border-radius: 50px;
}
body.dbp .dbp-buybox .box-tocart .field.qty .label {
  display: none;
}
body.dbp .dbp-buybox .box-tocart .field.qty .control {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
body.dbp .dbp-buybox .box-tocart .field.qty a.qtyminus,
body.dbp .dbp-buybox .box-tocart .field.qty a.qtyplus,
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
body.dbp .dbp-buybox .box-tocart .field.qty a.qtyminus,
body.dbp .dbp-buybox .box-tocart .field.qty a.qtyplus {
  text-decoration: none;
}
body.dbp .dbp-buybox .box-tocart .field.qty input::-webkit-inner-spin-button,
body.dbp .dbp-buybox .box-tocart .field.qty input::-webkit-outer-spin-button {
  display: none;
}
body.dbp .dbp-buybox .box-tocart .field.qty input {
  width: 3ch;
  height: auto;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  box-shadow: none;
  appearance: textfield;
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

/* Add-to-cart popup: the store's popup with the variant's heading, cart line and "Update" button in it. The
   store's tier table, close button, Continue shopping and Go to cart and subtotal stay, restyled. */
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
body.dbp #confirmBox.dbp-pop-on > :not(#messageBox, .cross),
body.dbp #confirmBox.dbp-pop-on #messageBox > :not(.dbp-pop, .am-price-container, .qcd-popup__cta, .qcd-popup__actions, .amcart-subtotal, .message) {
  display: none !important;
}
body.dbp #confirmBox.dbp-pop-on #messageBox {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 0;
  padding: 0;
  color: #000;
}
body.dbp #confirmBox.dbp-pop-on > .cross {
  top: 24px;
  right: 24px;
  width: 24px;
  height: 24px;
  background: url("https://cdn-ab.conversionrate.store/ab-media/dutch-bulbs/pdp/close.svg") center / 24px no-repeat;
  font-size: 0;
  color: transparent;
  transform: none;
  transition: none;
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
  padding-right: 32px;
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
body.dbp .dbp-pop__more {
  margin: 0;
  padding: 0;
  text-align: left;
}
body.dbp .dbp-pop__more {
  font-size: 18px;
  font-weight: 700;
  color: #f4407c;
}
/* The store hides its popup's tier table on product pages */
body.dbp #confirmBox.dbp-pop-on .am-price-container {
  display: block;
  margin: 0;
  padding: 0;
}
body.dbp #confirmBox.dbp-pop-on ul.dbp-tiers {
  grid-template-columns: 30px minmax(0, 1fr) auto auto auto;
  column-gap: 8px;
  row-gap: 6px;
  margin: 0;
  padding: 6px;
  border-radius: 12px;
}
body.dbp #confirmBox.dbp-pop-on ul.dbp-tiers .tier-wrap {
  column-gap: 8px;
  height: 48px;
  border-radius: 8px;
}
/* The store hides the one-pack row in its popup; the head comes first, then the bestseller */
body.dbp #confirmBox.dbp-pop-on ul.dbp-tiers > li.final-price {
  display: none;
}
body.dbp #confirmBox.dbp-pop-on ul.dbp-tiers > li.tier-label {
  order: -2;
}
body.dbp #confirmBox.dbp-pop-on ul.dbp-tiers > li.dbp-tier--best {
  order: -1;
}
body.dbp #confirmBox.dbp-pop-on ul.dbp-tiers li.dbp-tier--best .tier-wrap {
  height: 64px;
  padding-top: 10px;
}
body.dbp #confirmBox.dbp-pop-on ul.dbp-tiers .checkmark {
  margin-left: 10px;
}
body.dbp #confirmBox.dbp-pop-on ul.dbp-tiers .tier-price-amount,
body.dbp #confirmBox.dbp-pop-on ul.dbp-tiers .tier-label .total {
  padding-right: 10px;
}
body.dbp #confirmBox.dbp-pop-on ul.dbp-tiers .tier-label .tier-wrap {
  height: auto;
  padding: 6px 0;
}
body.dbp #confirmBox.dbp-pop-on ul.dbp-tiers .tier-label .tier-checkbox-container,
body.dbp #confirmBox.dbp-pop-on ul.dbp-tiers .tier-label .tier-cart {
  font-size: 12px !important;
}
body.dbp #confirmBox.dbp-pop-on ul.dbp-tiers .dbp-tier__label,
body.dbp #confirmBox.dbp-pop-on ul.dbp-tiers .tier-price-amount .price {
  font-size: 14px;
}
body.dbp #confirmBox.dbp-pop-on ul.dbp-tiers .dbp-tier__per {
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
body.dbp #confirmBox.dbp-pop-on.qcd-popup .qcd-popup__cta {
  margin: 0;
  padding: 0;
  border: 0;
}
body.dbp #confirmBox.dbp-pop-on.qcd-popup .qcd-popup__add,
body.dbp #confirmBox.dbp-pop-on.qcd-popup .qcd-popup__add:is(:hover, :focus) {
  width: 100%;
  min-height: 0;
  height: 56px;
  margin: 0;
  padding: 0 16px;
  border: 0;
  border-radius: 50px;
  background: #f4407c;
  box-shadow: none;
  font-size: 16px;
  font-weight: 700;
  line-height: normal;
  color: #fff;
  text-transform: none;
  cursor: pointer;
}
body.dbp #confirmBox.dbp-pop-on.qcd-popup .qcd-popup__actions {
  display: flex;
  gap: 10px;
  margin: 0;
  padding: 0;
}
body.dbp #confirmBox.dbp-pop-on.qcd-popup .qcd-popup__actions svg {
  display: none;
}
body.dbp #confirmBox.dbp-pop-on.qcd-popup :is(.qcd-popup__continue, .qcd-popup__cart),
body.dbp #confirmBox.dbp-pop-on.qcd-popup :is(.qcd-popup__continue, .qcd-popup__cart):is(:hover, :focus) {
  flex: 1;
  min-height: 0;
  height: 48px;
  margin: 0;
  padding: 0 16px;
  border: 0;
  border-radius: 50px;
  box-shadow: none;
  font-size: 14px;
  font-weight: 700;
  line-height: normal;
  text-transform: none;
}
body.dbp #confirmBox.dbp-pop-on.qcd-popup .qcd-popup__continue,
body.dbp #confirmBox.dbp-pop-on.qcd-popup .qcd-popup__continue:is(:hover, :focus) {
  border: 2px solid #f4407c;
  background: #fff;
  color: #f4407c;
}
body.dbp #confirmBox.dbp-pop-on.qcd-popup .qcd-popup__cart,
body.dbp #confirmBox.dbp-pop-on.qcd-popup .qcd-popup__cart:is(:hover, :focus) {
  background: #003418;
  color: #fff;
}
/* The store's subtotal comes after its buttons in the design */
body.dbp #confirmBox.dbp-pop-on .amcart-subtotal {
  display: flex;
  order: 1;
  justify-content: space-between;
  margin: 0;
  padding: 0;
  font-size: 13px;
  font-weight: 400;
  line-height: normal;
  color: #575757;
  text-align: left;
}
body.dbp #confirmBox.dbp-pop-on .amcart-subtotal .price {
  font-size: 13px;
  font-weight: 700;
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
  body.dbp .dbp-buybox .product-title-subtitle .product-reviews-summary .reviews-actions a {
    gap: 6px;
  }
  body.dbp .dbp-buybox .product-title-subtitle .product-reviews-summary.no-rating .reviews-actions a {
    text-decoration: underline;
  }
  body.dbp .dbp-buybox .product-title-subtitle .product-reviews-summary.no-rating .reviews-actions a::before {
    display: none;
  }
  body.dbp .dbp-buybox > .product-title-subtitle {
    row-gap: 16px;
    margin-top: 6px;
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
  body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers {
    grid-template-columns: 30px minmax(0, 1fr) auto auto auto;
    column-gap: 8px;
    margin-bottom: 16px;
    border-radius: 12px;
  }
  /* The popup's own rows outrank this */
  body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-wrap {
    column-gap: 8px;
    height: 46px;
    border-radius: 8px;
  }
  body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .checkmark {
    margin-left: 10px;
  }
  body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-price-amount,
  body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-label .total {
    padding-right: 10px;
  }
  body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-label .tier-wrap {
    height: auto;
    padding: 6px 0;
  }
  body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-label .tier-checkbox-container,
  body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-label .tier-cart {
    font-size: 12px !important;
  }
  body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-label .tier-cart {
    visibility: hidden;
  }
  body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .dbp-tier__label,
  body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .tier-price-amount .price {
    font-size: 13px;
  }
  body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers .dbp-tier__per {
    font-size: 12px;
  }
  body.dbp :is(.dbp-buybox, #confirmBox) ul.dbp-tiers li:not(.tier-label) .tier-cart {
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
  body.dbp .dbp-qty,
  body.dbp .dbp-buybox .box-tocart .field.qty {
    justify-content: space-between;
    gap: 0;
    width: 110px;
    height: 52px;
    padding: 0 16px;
    border-color: #c9d1d6;
  }
  body.dbp .dbp-buybox .box-tocart .field.qty a.qtyminus,
  body.dbp .dbp-buybox .box-tocart .field.qty a.qtyplus,
  body.dbp .dbp-sticky .dbp-qty .dbp-qty__btn {
    width: 16px;
    background: none;
    font-size: 18px;
    color: #000;
  }
  body.dbp .dbp-buybox .box-tocart .field.qty .control {
    gap: 0;
  }
  body.dbp .dbp-buybox .box-tocart .field.qty input {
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
  /* The heart is the store's wishlist link */
  body.dbp .product.media > a.dbp-gallery-heart {
    font-size: 0;
    color: transparent;
    text-decoration: none;
  }
  body.dbp .product.media > a.dbp-gallery-heart::before,
  body.dbp .product.media > a.dbp-gallery-heart::after {
    display: none;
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
  body.dbp #confirmBox.dbp-pop-on > .cross {
    top: 20px;
    right: 16px;
  }
}
`,a={en:{locale:`en-GB`,orderMore:`Order more and get a discount`,addedToCart:`Added to cart`,bestseller:`Bestseller`,updateTo:`Update to {packs} · {price}`,quantity:`Quantity`,perItem:`Per item`,discount:`Discount`,total:`Total`,pack:`pack`,packs:`packs`,decrease:`Decrease quantity`,increase:`Increase quantity`,each:`{price} each`,guarantee:`Growth guarantee`,guaranteeText:`If a bulb doesn’t sprout, we replace it or refund you.`,freeShipping:`Free shipping from {amount}`,shippingCost:`Otherwise {cost} to {country}`,shippingSeason:`bulbs ship in their planting season`,grown:`Grown by Dutch farmers, packed in Holland`,grownText:`Shipped from the Netherlands · company details on About us`,reviewCount:[`{count} review`,`{count} reviews`]},de:{locale:`de-DE`,orderMore:`Mehr bestellen und einen Rabatt erhalten`,addedToCart:`Zum Warenkorb hinzugefügt`,bestseller:`Bestseller`,updateTo:`Auf {packs} erhöhen · {price}`,quantity:`Menge`,perItem:`Preis pro Artikel`,discount:`Rabatt`,total:`Gesamtbetrag`,pack:`Packung`,packs:`Packungen`,decrease:`Menge verringern`,increase:`Menge erhöhen`,each:`{price} pro Stück`,guarantee:`Wachstumsgarantie`,guaranteeText:`Treibt eine Zwiebel nicht aus, ersetzen wir sie oder erstatten Ihnen den Betrag.`,freeShipping:`Kostenloser Versand ab {amount}`,shippingCost:`Sonst {cost} ({country})`,shippingSeason:`Zwiebeln werden zur Pflanzzeit versandt`,grown:`Von niederländischen Gärtnern gezogen, in Holland verpackt`,grownText:`Versand aus den Niederlanden · Firmenangaben unter „Über uns“`,reviewCount:[`{count} Bewertung`,`{count} Bewertungen`]},fr:{locale:`fr-FR`,orderMore:`Commandez plus et obtenez une réduction`,addedToCart:`Ajouté au panier`,bestseller:`Meilleure vente`,updateTo:`Passer à {packs} · {price}`,quantity:`Quantité`,perItem:`Prix par article`,discount:`Remise`,total:`Somme totale`,pack:`paquet`,packs:`paquets`,decrease:`Diminuer la quantité`,increase:`Augmenter la quantité`,each:`{price} l’unité`,guarantee:`Garantie de croissance`,guaranteeText:`Si un bulbe ne germe pas, nous le remplaçons ou vous remboursons.`,freeShipping:`Livraison gratuite dès {amount}`,shippingCost:`Sinon {cost} ({country})`,shippingSeason:`les bulbes sont expédiés à leur saison de plantation`,grown:`Cultivés par des producteurs néerlandais, emballés en Hollande`,grownText:`Expédié depuis les Pays-Bas · informations sur l’entreprise dans « À propos »`,reviewCount:[`{count} avis`,`{count} avis`]},it:{locale:`it-IT`,orderMore:`Ordina di più e ottieni uno sconto`,addedToCart:`Aggiunto al carrello`,bestseller:`Più venduto`,updateTo:`Passa a {packs} · {price}`,quantity:`Quantità`,perItem:`Prezzo per articolo`,discount:`Sconto`,total:`Somma totale`,pack:`confezione`,packs:`confezioni`,decrease:`Diminuisci la quantità`,increase:`Aumenta la quantità`,each:`{price} cad.`,guarantee:`Garanzia di crescita`,guaranteeText:`Se un bulbo non germoglia, lo sostituiamo o ti rimborsiamo.`,freeShipping:`Spedizione gratuita da {amount}`,shippingCost:`Altrimenti {cost} ({country})`,shippingSeason:`i bulbi vengono spediti nella loro stagione di impianto`,grown:`Coltivati da agricoltori olandesi, confezionati in Olanda`,grownText:`Spedito dai Paesi Bassi · dati aziendali in «Chi siamo»`,reviewCount:[`{count} recensione`,`{count} recensioni`]}},o=e=>e in a,s=a[document.documentElement.lang]??a.en,c=e=>`€`+e.toFixed(2).replace(`.`,`,`).replace(/\B(?=(\d{3})+,)/g,` `),l=(e,t=0)=>new Intl.NumberFormat(s.locale,{minimumFractionDigits:t,maximumFractionDigits:t}).format(e),u=e=>Math.round(e*100)/100,d=e=>parseFloat(e.dataset.priceAmount.replace(`,`,`.`)),f=e=>{e.classList.add(`dbp-buybox`),p(e);let t=m(e),n=e.querySelector(`.heading-title.price-info`);n.querySelector(`span`).textContent=s.orderMore,n.classList.toggle(`dbp-hidden`,!t.length);let r=e.querySelector(`#qty`),i=d(e.querySelector(`.product-info-price [data-price-type="finalPrice"]`)),a=e.querySelector(`.product-info-price .old-price [data-price-amount]`),o=a?d(a):0,l=document.createElement(`div`);l.className=`dbp-price`,l.innerHTML=`
    <span class="dbp-price__now"></span>
    <s class="dbp-price__old"></s>
    <span class="dbp-stock"></span>`;let f=l.querySelector(`.dbp-stock`);f.textContent=e.querySelector(`.product-info-price .stock`).textContent.trim(),f.classList.toggle(`dbp-stock--out`,document.body.classList.contains(`product-unavailable`)),e.querySelector(`.product-info-price`).after(l),l.append(e.querySelector(`.product-addto-links`));let v=t.length?h(e.querySelector(`ul.prices-tier`),t):null,y=document.createElement(`b`);y.className=`dbp-atc-price`,e.querySelector(`#product-addtocart-button`)?.append(y),_(e);let b=t[0]?.units??``,x=parseInt(b,10),S=()=>Math.min(9999,Math.max(1,parseInt(r?.value??`1`,10)||1)),C=()=>{let n=S(),r=t.filter(e=>e.qty<=n).pop(),a=r?u(n*r.total/r.qty):i;l.querySelector(`.dbp-price__now`).textContent=c(a),l.querySelector(`.dbp-price__old`).textContent=o>a/n?c(u(o*n)):``,y.textContent=` · ${c(a)}`;let d=b.replace(/^\d+/,String(x*n)),f=t[0]?.per===null?``:` · ${s.each.replace(`{price}`,c(u(a/(x*n))))}`,p=x?d+f:``;e.dispatchEvent(new CustomEvent(`dbp:qty`,{detail:{qty:n,price:y.textContent,units:p}})),g(t,t.find(e=>e.qty===n))};v?.addEventListener(`click`,e=>{e.target.closest(`.tier-wrap[data-qty]`)&&(C(),setTimeout(C))}),r&&(e.querySelector(`.box-tocart .field.qty`).addEventListener(`click`,()=>setTimeout(C)),r.addEventListener(`input`,C),r.addEventListener(`change`,C)),C()},p=e=>{let t=e.querySelector(`.product-title-subtitle .product-reviews-summary`),n=t.querySelector(`.rating-result`),r=t.querySelector(`.reviews-actions a`);if(!n)return;let i=parseInt(n.title)/20,a=parseInt(r.textContent),o=document.createElement(`b`);o.textContent=l(i,1);let c=document.createElement(`span`);c.className=`dbp-rating__count`,c.textContent=s.reviewCount[a===1?0:1].replace(`{count}`,l(a)),r.replaceChildren(o,c)},m=e=>{let t=[...e.querySelectorAll(`ul.prices-tier li.item:not(.tier-label) .tier-wrap`)];if(!t.length)return[];let n=parseInt(t[0].querySelector(`.tier-pieces`).textContent,10),r=/gram/i.test(t[0].querySelector(`.tier-pieces`).textContent);return t.map(e=>{let t=+e.dataset.qty,i=d(e.querySelector(`.tier-price-amount [data-price-amount]`)),a=e.querySelector(`.tier-pieces`).textContent.trim().replace(/^\d+/,String(n*t));return{qty:t,total:i,units:a,label:`${t} ${t===1?s.pack:s.packs} · ${a}`,per:r?null:u(i/(n*t)),discount:e.querySelector(`.tier-cart`).textContent.trim().replace(`-`,`−`),wrap:e}})},h=(e,t)=>{e.classList.add(`dbp-tiers`);let n=e.querySelector(`.tier-label`);return[[`.qty`,s.quantity],[`.price_per`,s.perItem],[`.discount`,s.discount],[`.total`,s.total]].forEach(([e,t])=>{let r=n?.querySelector(e);r&&(r.textContent=t)}),t.forEach(e=>{let t=document.createElement(`span`);t.className=`dbp-tier__label`,t.textContent=e.label;let n=document.createElement(`span`);n.className=`dbp-tier__per`,n.textContent=e.per===null?``:c(e.per),e.wrap.querySelector(`label`).prepend(t,n)}),e},g=(e,t)=>{e.forEach(e=>{e.wrap.parentElement.classList.toggle(`dbp-tier--on`,e===t),e.wrap.querySelector(`input[type="radio"]`).checked=e===t})},_=e=>{let[t,n]=document.querySelector(`.hv2-usp__item.-shipping`)?.textContent.match(/€\s?\d[\d.,]*\d/g)??[],r=document.querySelector(`.hv2-delivery__country`)?.textContent.trim(),i=n&&r?`${s.shippingCost.replace(`{cost}`,n).replace(`{country}`,r)} · `:``,a=e.querySelectorAll(`.trust-block__usp-text`)[1]?.textContent.trim()??``,o=[[s.guarantee,s.guaranteeText],t?[s.freeShipping.replace(`{amount}`,t),i+s.shippingSeason]:[a,``],[s.grown,s.grownText]];e.querySelectorAll(`.trust-block__usp`).forEach((e,t)=>{e.insertAdjacentHTML(`beforeend`,`<span class="dbp-usp"><b>${o[t][0]}</b><span>${o[t][1]}</span></span>`)})},v=`https://cdn-ab.conversionrate.store/ab-media/dutch-bulbs/pdp/play.svg`,y=()=>new Promise(e=>{let t=()=>window.jQuery?e(window.jQuery):setTimeout(t,50);t()}),b=async(t,n)=>{t.parentElement.classList.add(`dbp-main`);let r=document.createElement(`div`);r.className=`dbp-aside`,n.before(r),r.append(n);let i=t.querySelector(`[data-gallery-role=gallery-placeholder]`),a=await y(),o=()=>a(i).data(`gallery`)?.fotorama,s=o()??await new Promise(e=>a(i).one(`gallery:loaded`,()=>e(o()))),c=s.data.map((e,t)=>({...e,index:t})),l=c.filter(e=>e.type===`video`),u=c.filter(e=>e.type!==`video`),d=[u[0],...l,...u.slice(1)],f=d.length-5,p=document.createElement(`div`);p.className=`dbp-gallery`,p.innerHTML=d.slice(0,5).map((e,t)=>`
      <button type="button" class="dbp-gallery__item" data-index="${e.index}">
        <img src="${e.img}" alt="${(e.caption??``).replace(/"/g,`&quot;`)}"${t?` loading="lazy"`:``}>
        ${e.type===`video`?`<img class="dbp-gallery__play" src="${v}" alt="">`:``}
        ${t===4&&f>0?`<span class="dbp-gallery__more">+${f}</span>`:``}
      </button>`).join(``),i.before(p),p.addEventListener(`click`,t=>{let n=t.target.closest(`.dbp-gallery__item`);if(!n)return;let r=[...p.children].indexOf(n);e(`exp_pdp_gallery`,n.querySelector(`.dbp-gallery__more`)?`more`:String(r+1),`click`,`Gallery`),s.show({index:+n.dataset.index,time:0}),s.requestFullScreen()}),matchMedia(`(max-width: 768px)`).matches&&s.setOptions({thumbwidth:58,thumbheight:58,thumbmargin:8});let m=t.querySelector(`.fotorama__stage`);m.insertAdjacentHTML(`beforeend`,`<span class="dbp-gallery-count"></span>`);let h=m.querySelector(`.dbp-gallery-count`),g=()=>h.textContent=`${s.activeIndex+1} / ${s.size}`;a(i.querySelector(`.fotorama`)).on(`fotorama:show`,g),g();let _=n.querySelector(`.towishlist`);if(_){let e=document.createComment(`dbp-wishlist`);_.before(e);let n=matchMedia(`(max-width: 768px)`),r=()=>{_.classList.toggle(`dbp-gallery-heart`,n.matches),n.matches?t.append(_):e.after(_)};n.addEventListener(`change`,r),r()}return u.map(e=>e.img)},x=(t,n)=>{let r=t.querySelector(`#product-addtocart-button`),i=t.querySelector(`#qty`);if(!r||!i)return;let a=document.createElement(`div`);a.className=`dbp-sticky`,a.innerHTML=`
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
    </div>`,a.querySelector(`.dbp-sticky__name`).textContent=t.querySelector(`h1`).textContent.trim(),a.querySelector(`.dbp-sticky__atc span`).textContent=r.querySelector(`span`).textContent.trim(),document.body.append(a),document.body.classList.add(`dbp-has-sticky`),t.addEventListener(`dbp:qty`,e=>{let{qty:t,price:n,units:r}=e.detail;a.querySelector(`.dbp-qty__value`).textContent=String(t),a.querySelector(`.dbp-sticky__atc b`).textContent=n,a.querySelector(`.dbp-sticky__units`).textContent=r});let o=e=>{i.value=String(Math.min(9999,Math.max(1,(parseInt(i.value,10)||1)+e))),i.dispatchEvent(new Event(`change`,{bubbles:!0}))};o(0),a.querySelector(`.dbp-qty__minus`).addEventListener(`click`,()=>{e(`exp_pdp_qty`,`minus`,`click`,`Sticky bar`),o(-1)}),a.querySelector(`.dbp-qty__plus`).addEventListener(`click`,()=>{e(`exp_pdp_qty`,`plus`,`click`,`Sticky bar`),o(1)}),a.querySelector(`.dbp-sticky__atc`).addEventListener(`click`,()=>{e(`exp_pdp_atc`,`Add to cart`,`click`,`Sticky bar`),r.click()});let c=!1,l=()=>{let t=r.getBoundingClientRect().bottom<0;document.body.classList.toggle(`dbp-sticky-shown`,t),t&&!c&&(c=!0,e(`exp_pdp_sticky_view`,`Sticky bar shown`,`view`,`Sticky bar`))};window.addEventListener(`scroll`,l,{passive:!0}),l()},S=()=>{new MutationObserver(()=>{let e=document.querySelector(`#confirmBox`),t=e?.querySelector(`#messageBox .qcd-popup__cta`);if(!(!e||!t||t.classList.contains(`dbp-pop-tried`))){t.classList.add(`dbp-pop-tried`);try{w(e)}catch{e.classList.remove(`dbp-pop-on`),e.querySelectorAll(`.dbp-pop, .dbp-tier__label, .dbp-tier__per`).forEach(e=>e.remove()),e.querySelector(`.dbp-tiers`)?.classList.remove(`dbp-tiers`)}}}).observe(document.body,{childList:!0,subtree:!0})},C=(e,t)=>{let n=e.filter(e=>e.qty<=t).pop();return u(t*n.total/n.qty)},w=e=>{let t=e.querySelector(`#messageBox`),n=parseInt(t.querySelector(`.qcd-popup__added`).textContent.match(/\d+/)[0],10),r=m(e),i=r.filter(e=>e.qty>1),a=i.filter(e=>e.qty>n),o=i.length>=3?a.find(e=>e.qty===10):void 0;o&&a.unshift(...a.splice(a.indexOf(o),1));let l=a[0],u=t.querySelector(`.added-item`).textContent.trim(),d=t.querySelector(`.am-price-container`),f=t.querySelector(`[data-amcart="qty-input"]`),p=t.querySelector(`.qcd-popup__cta`),_=p.querySelector(`.qcd-popup__add`),v=t.querySelector(`[data-amcart="qty-quote-id"]`).value;if(!t.querySelector(`.qcd-popup__actions`)||!t.querySelector(`.amcart-subtotal`)||!e.querySelector(`.cross`))throw Error(`Popup without its buttons`);let y=document.createElement(`div`);y.className=`dbp-pop`,y.innerHTML=`
    <div class="dbp-pop__head">
      <span class="dbp-pop__check">✓</span>
      <b class="dbp-pop__title">${s.addedToCart}</b>
    </div>
    <div class="dbp-pop__item">
      <img class="dbp-pop__photo" alt="">
      <span class="dbp-pop__info"><b class="dbp-pop__name"></b><span class="dbp-pop__packs"></span></span>
      <b class="dbp-pop__price"></b>
    </div>`,y.querySelector(`.dbp-pop__name`).textContent=u;let b=`${n} ${n===1?s.pack:s.packs}`,x=r[0]?.units.replace(/^\d+/,e=>String(+e*n));if(y.querySelector(`.dbp-pop__packs`).textContent=x?`${b} · ${x}`:b,y.querySelector(`.dbp-pop__price`).textContent=r.length?c(C(r,n)):``,d.before(y),a.length){let e=h(d.querySelector(`ul.prices-tier`),i);i.forEach(e=>e.wrap.parentElement.classList.toggle(`dbp-hidden`,!a.includes(e))),o&&(o.wrap.parentElement.classList.add(`dbp-tier--best`),o.wrap.querySelector(`.dbp-tier__label`).insertAdjacentHTML(`afterbegin`,`<span class="dbp-pop__best">${s.bestseller}</span>`));let t=document.createElement(`p`);t.className=`dbp-pop__more`,t.textContent=s.orderMore,y.append(t);let r=()=>{f.value=String(l.qty-n),f.dispatchEvent(new Event(`change`,{bubbles:!0})),u()},u=()=>{g(i,l),_.textContent=s.updateTo.replace(`{packs}`,`${l.qty} ${s.packs}`).replace(`{price}`,c(l.total))},p=document.getElementById(`product_addtocart_form`)?.querySelector(`#qty`),m=p?.value;e.addEventListener(`click`,e=>{let t=e.target.closest(`.tier-wrap[data-qty]`),n=t&&a.find(e=>e.wrap===t);n&&(p&&p.value!==m&&(p.value=m,p.dispatchEvent(new Event(`change`,{bubbles:!0}))),l=n,r(),setTimeout(u))}),r()}else d.classList.add(`dbp-hidden`),p.classList.add(`dbp-hidden`);let S=y.querySelector(`.dbp-pop__photo`);require([`Magento_Customer/js/customer-data`],e=>{let t=e.get(`cart`),n=e=>{let t=e.items?.find(e=>e.item_id===v)?.product_image?.src;return t&&(S.src=t),!!t};if(n(t()))return;let r=t.subscribe(e=>n(e)&&r.dispose())}),e.classList.add(`dbp-pop-on`)};n({name:`Improving PDP design + Increasing AOV with bestseller pack preselected in quantity pop-up`,dev:``}),r(`exp_pdp`),new class{constructor(){this.init()}async init(){!o(document.documentElement.lang)||document.body.classList.contains(`dbp`)||(document.body.classList.add(`dbp`),this.addStyles(),S(),document.body.classList.contains(`catalog-product-view`)&&await this.pdp())}addStyles(){let e=document.createElement(`style`);e.textContent=i,document.head.appendChild(e)}async pdp(){this.hideStaticCart();let e=await t(`.product-info-main-block.top`);document.querySelectorAll(`.page-title-wrapper.product`).forEach(t=>{e.contains(t)||t.classList.add(`dbp-hidden`)}),f(e),x(e,(await b(document.querySelector(`.product.media`),e))[0])}hideStaticCart(){let e=document.documentElement,t=()=>{e.classList.contains(`crs-mc-on`)&&e.classList.remove(`crs-mc-on`)};t(),new MutationObserver(t).observe(e,{attributes:!0,attributeFilter:[`class`]})}}})();