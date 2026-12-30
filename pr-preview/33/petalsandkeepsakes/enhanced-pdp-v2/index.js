(function(){var e=(e,t,n,r=``)=>{window.dataLayer=window.dataLayer||[],window.dataLayer.push({event:`event-to-ga4`,event_name:e,event_desc:t,event_type:n,event_loc:r}),`${e}${t}${n}${r}`},t=e=>new Promise(t=>{let n=document.querySelector(e);if(n){t(n);return}let r=new MutationObserver(()=>{let n=document.querySelector(e);n&&(t(n),r.disconnect())});r.observe(document.documentElement,{childList:!0,subtree:!0})}),n=({name:e,dev:t})=>{},r=(t,n,r,i,a=1e3,o=.5)=>{let s,c;if(s=new IntersectionObserver(function(t){t[0].isIntersecting===!0?c=setTimeout(()=>{e(n,t[0].target.dataset.visible||i||``,`view`,r),s.disconnect()},a):clearTimeout(c)},{threshold:[o]}),typeof t==`string`){let e=document.querySelector(t);e&&s.observe(e)}else s.observe(t)},i=`/* ---------- shared ---------- */
.epdp {
  --epdp-pink: #a72561;
  --epdp-text: #191919;
  --epdp-muted: #6b5f64;
}

.epdp-hidden,
.epdp .crs-trust,
.epdp .crs-gallery__hint,
.epdp .crs-gallery__arrow,
.epdp .crs-media .product__media-list,
.epdp .crs-media .thumbnail-slider {
  display: none !important;
}

.epdp-title {
  margin: 0;
  letter-spacing: 0;
  font-family: Forum, Georgia, serif;
  font-size: 22px;
  font-weight: 400;
  line-height: 30px;
  color: var(--epdp-text);
}

/* ---------- metal options: close-ups of the product, 14k stamps ---------- */
.epdp .crs-info .epdp-metals {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 10px;
}

/* the Memorial Diamond Collection comes in 4 metals */
.epdp .crs-info .epdp-metals:not(:has(.epdp-metal ~ .epdp-metal ~ .epdp-metal ~ .epdp-metal ~ .epdp-metal)) {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.epdp .crs-info .crs-opt .epdp-metal {
  position: relative;
  width: auto;
  padding: 11px 5px;
  border-color: #dbdbdb;
}

/* the site lists the 14k golds in a different order on each product */
.epdp-metal--silver {
  order: 1;
}

.epdp-metal--gold {
  order: 2;
}

.epdp-metal--rose {
  order: 3;
}

.epdp-metal--white {
  order: 4;
}

.epdp-metal--gold.epdp-metal--14k {
  order: 5;
}

.epdp-metal--rose.epdp-metal--14k {
  order: 6;
}

.epdp-metal .crs-swatch__dot {
  flex-shrink: 0;
  box-sizing: border-box;
  width: 44px;
  height: 44px;
  border: 1px solid #d9ccd4;
  background-position: center;
  background-size: cover;
}

.epdp-metal .crs-swatch__label {
  font-size: 12px;
  line-height: 16px;
}

.epdp-metal--14k::after {
  content: '14k';
  position: absolute;
  top: 41px;
  left: calc(50% + 14px);
  padding: 1.3px 3.8px;
  border: 1.2px solid #fff;
  border-radius: 6.3px;
  font-family: Jost, sans-serif;
  font-size: 8.9px;
  font-weight: 600;
  line-height: 10.1px;
  letter-spacing: 0;
  transform: translateX(-50%);
}

.epdp-metal--white::after {
  background: linear-gradient(126deg, #c9ccd1 7%, #fafbfc 46%, #b4b8be 94%);
  color: #4a4e55;
}

.epdp-metal--gold::after {
  background: linear-gradient(126deg, #e0b65a 7%, #fff3c9 46%, #cf9f3f 94%);
  color: #6a4a0c;
}

.epdp-metal--rose::after {
  background: linear-gradient(126deg, #e3a48c 7%, #ffe6db 46%, #d08d75 94%);
  color: #74361f;
}

/* ---------- gallery: replaces the theme slider and thumbnails ---------- */
.epdp-gallery {
  position: relative;
}

.epdp-gallery__track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.epdp-gallery__track::-webkit-scrollbar {
  display: none;
}

.epdp-gallery__item {
  position: relative;
  box-sizing: border-box;
  flex: 0 0 100%;
  aspect-ratio: 375 / 208;
  overflow: hidden;
  scroll-snap-align: start;
  cursor: zoom-in;
}

/* the theme's zoom icon, desktop only */
.epdp-gallery__zoom {
  display: none;
  position: absolute;
  top: 12px;
  left: 12px;
  width: 30px;
  height: 30px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(18, 18, 18, 0.1);
  border-radius: 50%;
  background: #fdfdfd;
  color: #121212;
  pointer-events: none;
}

.epdp-gallery__zoom svg {
  width: 12px;
  height: 14px;
}

.epdp-gallery__item picture,
.epdp-gallery__media {
  display: block;
  width: 100%;
  height: 100%;
}

.epdp-gallery__media {
  object-fit: cover;
}

/* "Our Process" is text: show the control's images whole in the wide mobile slide */
.epdp-gallery__item--control .epdp-gallery__media {
  object-fit: contain;
}

.epdp-gallery__arrow {
  position: absolute;
  z-index: 3;
  top: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  background: none;
  color: rgba(25, 25, 25, 0.35);
  transform: translateY(-50%);
  cursor: pointer;
}

.epdp-gallery--single .epdp-gallery__arrow {
  display: none;
}

.epdp-gallery__arrow--prev {
  left: 4px;
}

.epdp-gallery__arrow--next {
  right: 4px;
}

.epdp-gallery__arrow--next svg {
  transform: scaleX(-1);
}

.epdp-thumbs {
  display: flex;
  gap: 8px;
  padding: 0 16px;
  overflow-x: auto;
  scrollbar-width: none;
}

.epdp-thumbs::-webkit-scrollbar {
  display: none;
}

/* centred while they fit, scrolled from the start when they do not */
.epdp-thumbs__item:first-child {
  margin-left: auto;
}

.epdp-thumbs__item:last-child {
  margin-right: auto;
}

.epdp-thumbs__item {
  box-sizing: border-box;
  flex: 0 0 48px;
  height: 48px;
  padding: 0;
  border: 1px solid #dbdbdb;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
  cursor: pointer;
}

.epdp-thumbs__item--active {
  border: 2px solid var(--epdp-pink);
  border-radius: 6px;
}

.epdp-thumbs__item img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ---------- gallery: tagline + 14k badge on the selected metal's photo ---------- */
.epdp-overlay {
  position: absolute;
  z-index: 2;
  inset: 0;
  pointer-events: none;
}

.epdp-tagline,
.epdp-gold,
.epdp-badge {
  display: none;
}

.epdp-14k .epdp-gold {
  position: absolute;
  bottom: 6px;
  left: 50%;
  display: block;
  width: 298px;
  max-width: calc(100% - 32px);
  font-family: Jost, sans-serif;
  font-size: 11px;
  line-height: 15px;
  letter-spacing: 0;
  color: var(--epdp-pink);
  text-align: center;
  transform: translateX(-50%);
}

.epdp-14k .epdp-badge {
  position: absolute;
  top: 6.7%;
  right: 0;
  display: flex;
  align-items: center;
  gap: 7px;
  height: 28px;
  padding: 4px 24px 4px 5px;
  border-radius: 40px 0 0 40px;
  background: linear-gradient(to right, #ffecf4, rgba(255, 236, 244, 0));
  font-family: Jost, sans-serif;
  font-size: 12px;
  line-height: 20px;
  letter-spacing: 0;
  color: var(--epdp-pink);
  white-space: nowrap;
}

/* dotted line from the badge to the jewelry, drawn by pointBadge() */
.epdp-badge__line {
  position: absolute;
  inset: 0;
  display: none;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.epdp-14k .epdp-badge__line {
  display: block;
}

.epdp-14k .epdp-gallery--one-metal :is(.epdp-badge, .epdp-badge__line) {
  display: none;
}

.epdp-badge__dot {
  width: 18px;
  height: 18px;
  border: 2px solid #fff;
  border-radius: 50%;
}

[data-epdp-tone='white'] .epdp-badge__dot {
  background: linear-gradient(205deg, #dedede 11%, #fff 31%, #d8d8d8 50%);
}

[data-epdp-tone='gold'] .epdp-badge__dot {
  background: linear-gradient(205deg, #edce9b 11%, #fff 31%, #eac995 50%);
}

[data-epdp-tone='rose'] .epdp-badge__dot {
  background: linear-gradient(205deg, #e8c2bd 11%, #fff 31%, #e1b7b2 50%);
}

/* ---------- vertical rhythm ----------
   the theme sets margins with \`.crs-info > *\` and \`.crs-info .crs-details\`, so these need the extra .epdp */
.epdp .epdp-trust,
.epdp .crs-info .crs-details,
.epdp .epdp-banner,
.epdp .epdp-banner + .crs-howto {
  margin-top: 24px;
}

.epdp .epdp-stones {
  margin-top: 28px;
}

/* ---------- trust cards ---------- */
.epdp-trust {
  display: flex;
  gap: 8px;
  letter-spacing: 0;
}

.epdp-trust__card {
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 9px 8px;
  border-radius: 8px;
  background: linear-gradient(180deg, #fff0f7 0%, rgba(255, 240, 247, 0) 100%);
  font-family: Overlock, sans-serif;
  font-size: 12px;
  font-weight: 700;
  line-height: 15px;
  color: #000;
  text-align: center;
}

.epdp-trust__card img,
.epdp-trust__card svg {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

/* ---------- "Need Help?": the line spans the content width, as the other dividers ---------- */
.epdp .crs-info .crs-help {
  margin: 34px 0 0;
  padding: 19px 0 0;
  font-size: 14px;
  line-height: 18px;
  letter-spacing: 0;
  color: var(--epdp-muted);
}

/* ---------- "Your stone will be uniquely yours" ---------- */
.epdp-stones__sub {
  margin: 4px 0 21px;
  font-family: Jost, sans-serif;
  font-size: 14px;
  line-height: 18px;
  letter-spacing: 0;
  color: var(--epdp-muted);
}

.epdp-stones__list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.epdp-stones__list li {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.epdp-stones__list img {
  height: 93px;
  width: 100%;
  object-fit: contain;
}

.epdp-stones__list span {
  font-family: Overlock, sans-serif;
  font-size: 12px;
  font-weight: 700;
  line-height: 18px;
  letter-spacing: 0;
  color: #000;
}

/* ---------- product details: open list with a heading ---------- */
.epdp .crs-details .crs-accord__head {
  pointer-events: none;
  font-family: Forum, Georgia, serif;
  font-size: 22px;
  line-height: 30px;
  color: var(--epdp-text);
}

.epdp .crs-details .crs-accord__sign {
  display: none;
}

/* ---------- "Your inclusion is irreplaceable" banner ---------- */
.epdp-banner {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 56px;
  padding: 15px 10px 15px 98px;
  border: 1px solid #eddee5;
  border-radius: 8px;
  background: var(--epdp-pink);
  overflow: hidden;
}

.epdp-banner img {
  position: absolute;
  top: calc(50% - 2px);
  left: -8px;
  width: 105px;
  height: 91px;
  object-fit: cover;
  transform: translateY(-50%);
}

.epdp-banner p {
  margin: 0;
  font-family: Forum, Georgia, serif;
  font-size: 18px;
  line-height: 24px;
  letter-spacing: 0;
  color: #fff;
}

/* ---------- mobile ---------- */
@media screen and (max-width: 749px) {
  /* metal options: all in view, 3 in a row (2 when there are 4) instead of a scrolled row */
  .epdp .crs-info .epdp-metals {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin: 0;
    padding: 0;
    overflow: visible;
  }

  .epdp .crs-info .epdp-metals:not(:has(.epdp-metal ~ .epdp-metal ~ .epdp-metal ~ .epdp-metal ~ .epdp-metal)) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .epdp .crs-info .crs-opt .epdp-metal {
    gap: 5px;
    padding: 7px 3px;
  }

  .epdp-metal .crs-swatch__dot {
    width: 48px;
    height: 48px;
  }

  .epdp-metal .crs-swatch__label {
    line-height: 18px;
    white-space: nowrap;
  }

  .epdp .crs-card__input:checked + .epdp-metal .crs-swatch__label {
    font-weight: 500;
  }

  .epdp-metal--14k::after {
    left: calc(50% + 16px);
  }

  /* "This Product Can Be Created With" above the gallery, compact */
  .epdp .crs-media .crs-created-block {
    margin: 0;
    padding: 10px 17px 0;
  }

  .epdp .crs-media .crs-created {
    gap: 0;
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
  }

  .epdp .crs-media .crs-created__title {
    margin: 0;
    font-family: Jost, sans-serif;
    font-size: 12px;
    line-height: 20px;
    letter-spacing: 0;
    text-transform: none;
    color: var(--epdp-text);
  }

  .epdp .crs-media .crs-created__caption {
    display: none;
  }

  .epdp .crs-media .crs-created__icons {
    justify-content: center;
    gap: 16px;
  }

  .epdp .crs-media .crs-created__item {
    width: 51px;
    gap: 0;
    font-size: 12px;
    line-height: 20px;
    letter-spacing: 0;
  }

  /* the label overlaps the icon's padding, as in the design */
  .epdp .crs-media .crs-created__item img {
    margin-bottom: -7px;
    background: none;
  }

  /* collection kit banner: under the image instead of over it */
  .epdp .crs-kit--mobile {
    position: static;
    margin: 7px 16px 8px;
  }

  /* The theme fixes the card at 54px: below 375px its two lines wrap to four and spill out */
  .epdp .crs-kit--mobile .crs-kit__row {
    height: auto;
    min-height: 54px;
  }

  /* shop pay installments line */
  /* shop pay installments: Shopify allows only position, size and colour, set on the wrapper.
     Its badge does not shrink, so the line gets the screen width to fit on one row */
  .epdp .crs-pricebox form.installment {
    margin: 0 -11px;
    font-size: 11px;
    letter-spacing: 0;
    text-wrap: balance;
  }

  .epdp .crs-pricebox shopify-payment-terms {
    display: block;
    width: fit-content;
    margin: 0 auto;
  }

  /* reviews: compact 2-column grid */
  .epdp #reviews .fera-masonry-items {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px 8px;
    height: auto !important;
  }

  .epdp #reviews .fera-review {
    position: static !important;
    width: auto !important;
    transform: none !important;
    margin: 0;
  }

  .epdp #reviews .fera-review {
    padding: 0 !important;
    border: 0 !important;
    border-radius: 0 !important;
    background: none !important;
    box-shadow: none !important;
  }

  /* 2 reviews until "Show More" is clicked */
  .epdp-reviews-short #reviews .fera-masonry-items > .fera-review:nth-child(n + 3) {
    display: none !important;
  }

  .epdp #reviews .fera-review-product,
  .epdp #reviews .fera-media-nav {
    display: none !important;
  }

  .epdp #reviews .fera-review-media {
    height: 131px;
    margin: 0 0 14px;
    border-radius: 7px;
    overflow: hidden;
  }

  .epdp #reviews .fera-review-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .epdp #reviews .fera-review-content {
    padding: 0 !important;
  }

  .epdp #reviews .fera-review-ratingAndDate {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
  }

  .epdp #reviews .fera-review-stars {
    font-size: 15px;
  }

  .epdp #reviews .fera-review-date {
    font-size: 14px;
    line-height: 20px;
    color: #888;
    white-space: nowrap;
  }

  .epdp #reviews .fera-review-heading {
    margin: 10px 0;
    font-size: 16px;
    font-weight: 500;
    line-height: 25px;
  }

  .epdp #reviews .fera-review-body {
    font-size: 14px;
    line-height: 22px;
    color: var(--epdp-muted);
  }

  .epdp #reviews .fera-truncation-showMore {
    display: block;
    font-size: 14px;
    text-transform: none;
    text-decoration: underline;
    color: var(--epdp-pink);
    opacity: 1;
  }

  .epdp #reviews .fera-review-customer-name {
    font-size: 16px;
    font-weight: 500;
  }

  /* "You may also like": 2 products */
  .epdp product-recommendations .grid__item:not(.epdp-hidden) ~ .grid__item:not(.epdp-hidden) ~ .grid__item {
    display: none;
  }
}

/* the longest labels do not fit a third of a 320px screen */
@media screen and (max-width: 359px) {
  .epdp-metal .crs-swatch__label {
    font-size: 11px;
    letter-spacing: 0;
  }
}

/* ---------- desktop ---------- */
@media screen and (min-width: 750px) {
  .epdp .crs-media .crs-created-block {
    display: none;
  }

  /* the gallery joins the theme's 2-column grid: the selected metal's photo on top, then square cells */
  .epdp-gallery,
  .epdp-gallery__track {
    display: contents;
  }

  .epdp-gallery__item {
    order: 2;
    aspect-ratio: 1;
    border: 1px solid #efe6ea;
  }

  .epdp-gallery__item--main {
    order: 0;
    grid-row: 1;
    grid-column: 1 / -1;
    justify-self: center;
    width: 100%;
    max-width: 580px;
    border: 0;
  }

  .epdp-gallery__arrow,
  .epdp-thumbs {
    display: none;
  }

  .epdp-gallery__item:not(.epdp-gallery__item--main) .epdp-gallery__zoom {
    display: flex;
  }

  .epdp-gallery__item--control .epdp-gallery__media {
    object-fit: cover;
  }

  .epdp-tagline {
    position: absolute;
    top: 80%;
    left: 50%;
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 4px 14px;
    border-radius: 30px;
    background: #fff;
    font-family: Jost, sans-serif;
    font-size: 12px;
    line-height: 20px;
    letter-spacing: 0;
    color: var(--epdp-pink);
    white-space: nowrap;
    transform: translateX(-50%);
  }

  .epdp-tagline svg {
    flex-shrink: 0;
  }

  .epdp-14k .epdp-tagline {
    top: 24px;
  }

  .epdp-14k .epdp-gold {
    top: 78%;
    bottom: auto;
    line-height: 18px;
  }

  .epdp-14k .epdp-badge {
    top: var(--epdp-badge-top, 34.5%);
    right: auto;
    left: 61.2%;
  }
}

/* "Gold Filled" takes two lines, as the other metals */
@media screen and (min-width: 1200px) {
  .epdp-metal--gold:not(.epdp-metal--14k) .crs-swatch__label {
    width: min-content;
  }
}

/* six tiles in a row get too narrow for the close-up and the 14k stamp */
@media screen and (min-width: 750px) and (max-width: 1199px) {
  .epdp .crs-info .epdp-metals {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

/* Tablet: the photo is 300-400px wide, so the collection kit moves under it instead of covering the jewelry */
@media screen and (min-width: 750px) and (max-width: 989px) {
  /* the badge does not fit to the right of the jewelry */
  .epdp-14k .epdp-badge {
    right: 0;
    left: auto;
    padding-right: 8px;
  }

  /* the theme puts the kit in the image's grid row; the image is row 1 and "Created with" row 2 */
  .epdp .crs-media .crs-slot.crs-slot--kit {
    grid-area: 2 / 1 / auto / -1;
    max-width: none;
    padding: 12px 0 0;
  }

  .epdp .crs-media .crs-slot.crs-slot--created {
    grid-area: 3 / 1 / auto / -1;
  }

  /* as on mobile: the chevron instead of "What is it for?", which squeezed the text to a narrow column */
  .epdp .crs-media .crs-kit .crs-kit__row {
    height: auto;
    min-height: 54px;
    padding: 6px;
  }

  .epdp .crs-media .crs-kit .crs-kit__link {
    display: none;
  }

  .epdp .crs-media .crs-kit .crs-kit__chev-lg {
    display: block;
  }

  /* The theme fits the five icons in 240-360px, where their labels run together ("Hair/FurFlowersBreastmilk") */
  .epdp .crs-media .crs-created__icons {
    gap: 6px;
  }
}

/* below 900px the labels need a smaller size to fit with a gap between them */
@media screen and (min-width: 750px) and (max-width: 899px) {
  .epdp .crs-media .crs-created__item span {
    font-size: 12px;
  }
}

@media screen and (min-width: 750px) {
  .epdp .crs-info .crs-details,
  .epdp .epdp-banner,
  .epdp .epdp-banner + .crs-howto {
    margin-top: 28px;
  }

  .epdp .crs-info .crs-help {
    margin-top: 24px;
  }

  /* desktop trust cards: grey, labels on one line */
  .epdp-trust__card {
    gap: 7px;
    padding-bottom: 18px;
    border-radius: 4px;
    background: linear-gradient(180deg, rgba(247, 245, 245, 0.6) 0%, rgba(247, 245, 245, 0) 100%);
  }

  .epdp-trust__card br {
    display: none;
  }

  .epdp .epdp-stones {
    padding: 0 16px;
  }

  /* One line of text: the banner is lower, so the image sits lower to show the envelope */
  .epdp-banner {
    padding: 15px 14px 15px 102px;
  }

  .epdp-banner img {
    top: calc(50% + 8px);
  }

  .epdp .crs-created--desktop .crs-created__title {
    font-family: Forum, Georgia, serif;
    font-size: 24px;
    line-height: 32px;
    letter-spacing: 0;
    text-transform: none;
    color: var(--epdp-pink);
  }
}
`,a=`<svg width="17" height="15" viewBox="0 0 17.2 15.2" fill="none" xmlns="http://www.w3.org/2000/svg"><path transform="matrix(1 0 0 -1 0 15.2)" d="M12.4802 14.6C10.6873 14.6 9.16621 13.3156 8.60001 11.5256C8.03386 13.3156 6.5127 14.6 4.71984 14.6C2.44456 14.6 0.615845 12.5351 0.600077 9.98804C0.57133 5.33521 8.60001 0.6 8.60001 0.6C8.60001 0.6 16.5711 5.33521 16.5999 9.98804C16.6157 12.5351 14.7555 14.6 12.4802 14.6Z" stroke="#A72561" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
`,o=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Frame 1321314197">
<path id="Vector" d="M9.91872 13.7591L12.4853 16.3644L17.082 11.6985M13.5 3.5L4.5 7.293V11.9039C4.5 17.8711 8.05725 23.245 13.5 25.5C18.9427 23.245 22.5 17.8711 22.5 11.9039V7.293L13.5 3.5Z" stroke-width="1.2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" stroke="#A72561"/>
</g>
</svg>
`,s=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Frame 1321314198">
<path id="path600" d="M19.0928 4.5C16.7396 4.5 14.7432 6.24314 14 8.67238C13.2569 6.24314 11.2604 4.5 8.90729 4.5C5.92098 4.5 3.5208 7.30233 3.5001 10.7591C3.46237 17.0736 14 23.5 14 23.5C14 23.5 24.4621 17.0736 24.4999 10.7591C24.5206 7.30233 22.079 4.5 19.0928 4.5Z" stroke-width="1.2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" stroke="#A72561"/>
</g>
</svg>
`,c=`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/stone-ashes.webp`,l=`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/stone-hair.webp`,u=`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/stone-flowers.webp`,d=`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/stone-fabric.webp`,f=`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/banner-package.webp`,p=`
  <div class="epdp-overlay">
  <div class="epdp-tagline">${a}Handcrafted to keep someone you love close</div>
  <div class="epdp-gold"></div>
  <div class="epdp-badge">
    <span class="epdp-badge__dot"></span><span class="epdp-badge__text"></span>
  </div>
  <svg class="epdp-badge__line" aria-hidden="true">
    <line stroke="#A72561" stroke-dasharray="2.07" stroke-dashoffset="1.03"></line>
    <circle r="2.67" fill="#A72561"></circle><circle r="1.5" fill="#fff"></circle>
  </svg>
  </div>
`,m=e=>`
  <div class="epdp-trust">
    <div class="epdp-trust__card"><img src="${e}" alt="" width="28" height="28"><span>Handcrafted <br>in USA</span></div>
    <div class="epdp-trust__card">${o}<span>4-stage Quality Inspection</span></div>
    <div class="epdp-trust__card">${s}<span>Lifetime <br>Warranty</span></div>
  </div>
`,h=`
  <div class="epdp-stones">
    <h2 class="epdp-title">Your stone will be uniquely yours</h2>
    <p class="epdp-stones__sub">These are representative examples. Natural inclusions create variations in color and texture.</p>
    <ul class="epdp-stones__list">
      ${[[`Ashes`,c],[`Hair/Fur`,l],[`Flowers`,u],[`Fabric`,d]].map(([e,t])=>`<li><img src="${t}" alt="${e} stone example"><span>${e}</span></li>`).join(``)}
    </ul>
  </div>
`,g=`
  <div class="epdp-banner">
    <img src="${f}" alt="" width="105" height="91">
    <p>Your keepsake is irreplaceable. We treat it that way.</p>
  </div>
`,_=Object.assign({"../media/gallery/annie-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/1.webp`,"../media/gallery/annie-ring/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/2.webp`,"../media/gallery/annie-ring/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/3.webp`,"../media/gallery/annie-ring/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/4.webp`,"../media/gallery/annie-ring/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/5.webp`,"../media/gallery/annie-ring/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/macro-gold.webp`,"../media/gallery/annie-ring/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/macro-rose.webp`,"../media/gallery/annie-ring/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/macro-silver.webp`,"../media/gallery/annie-ring/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/macro-white.webp`,"../media/gallery/annie-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/mobile-1.webp`,"../media/gallery/annie-ring/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/mobile-2.webp`,"../media/gallery/annie-ring/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/mobile-3.webp`,"../media/gallery/annie-ring/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/mobile-4.webp`,"../media/gallery/annie-ring/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/mobile-5.webp`,"../media/gallery/annie-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/thumb-1.webp`,"../media/gallery/annie-ring/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/thumb-2.webp`,"../media/gallery/annie-ring/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/thumb-3.webp`,"../media/gallery/annie-ring/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/thumb-4.webp`,"../media/gallery/annie-ring/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/annie-ring/thumb-5.webp`,"../media/gallery/black-memorial-band/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/black-memorial-band/1.webp`,"../media/gallery/black-memorial-band/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/black-memorial-band/2.webp`,"../media/gallery/black-memorial-band/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/black-memorial-band/5.webp`,"../media/gallery/black-memorial-band/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/black-memorial-band/collage.webp`,"../media/gallery/black-memorial-band/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/black-memorial-band/mobile-1.webp`,"../media/gallery/black-memorial-band/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/black-memorial-band/mobile-2.webp`,"../media/gallery/black-memorial-band/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/black-memorial-band/mobile-5.webp`,"../media/gallery/black-memorial-band/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/black-memorial-band/mobile-collage.webp`,"../media/gallery/black-memorial-band/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/black-memorial-band/thumb-1.webp`,"../media/gallery/black-memorial-band/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/black-memorial-band/thumb-2.webp`,"../media/gallery/black-memorial-band/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/black-memorial-band/thumb-5.webp`,"../media/gallery/black-memorial-band/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/black-memorial-band/thumb-collage.webp`,"../media/gallery/butterfly-necklace/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/1.webp`,"../media/gallery/butterfly-necklace/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/2.webp`,"../media/gallery/butterfly-necklace/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/3.webp`,"../media/gallery/butterfly-necklace/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/4.webp`,"../media/gallery/butterfly-necklace/7.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/7.webp`,"../media/gallery/butterfly-necklace/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/collage.webp`,"../media/gallery/butterfly-necklace/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/macro-gold.webp`,"../media/gallery/butterfly-necklace/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/macro-rose.webp`,"../media/gallery/butterfly-necklace/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/macro-silver.webp`,"../media/gallery/butterfly-necklace/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/macro-white.webp`,"../media/gallery/butterfly-necklace/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/mobile-1.webp`,"../media/gallery/butterfly-necklace/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/mobile-2.webp`,"../media/gallery/butterfly-necklace/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/mobile-3.webp`,"../media/gallery/butterfly-necklace/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/mobile-4.webp`,"../media/gallery/butterfly-necklace/mobile-7.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/mobile-7.webp`,"../media/gallery/butterfly-necklace/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/mobile-collage.webp`,"../media/gallery/butterfly-necklace/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/thumb-1.webp`,"../media/gallery/butterfly-necklace/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/thumb-2.webp`,"../media/gallery/butterfly-necklace/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/thumb-3.webp`,"../media/gallery/butterfly-necklace/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/thumb-4.webp`,"../media/gallery/butterfly-necklace/thumb-7.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/thumb-7.webp`,"../media/gallery/butterfly-necklace/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/butterfly-necklace/thumb-collage.webp`,"../media/gallery/classic-oval-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/1.webp`,"../media/gallery/classic-oval-ring/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/2.webp`,"../media/gallery/classic-oval-ring/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/3.webp`,"../media/gallery/classic-oval-ring/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/4.webp`,"../media/gallery/classic-oval-ring/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/5.webp`,"../media/gallery/classic-oval-ring/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/collage.webp`,"../media/gallery/classic-oval-ring/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/macro-gold.webp`,"../media/gallery/classic-oval-ring/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/macro-rose.webp`,"../media/gallery/classic-oval-ring/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/macro-silver.webp`,"../media/gallery/classic-oval-ring/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/macro-white.webp`,"../media/gallery/classic-oval-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/mobile-1.webp`,"../media/gallery/classic-oval-ring/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/mobile-2.webp`,"../media/gallery/classic-oval-ring/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/mobile-3.webp`,"../media/gallery/classic-oval-ring/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/mobile-4.webp`,"../media/gallery/classic-oval-ring/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/mobile-5.webp`,"../media/gallery/classic-oval-ring/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/mobile-collage.webp`,"../media/gallery/classic-oval-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/thumb-1.webp`,"../media/gallery/classic-oval-ring/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/thumb-2.webp`,"../media/gallery/classic-oval-ring/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/thumb-3.webp`,"../media/gallery/classic-oval-ring/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/thumb-4.webp`,"../media/gallery/classic-oval-ring/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/thumb-5.webp`,"../media/gallery/classic-oval-ring/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-oval-ring/thumb-collage.webp`,"../media/gallery/classic-teardrop-necklace/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/1.webp`,"../media/gallery/classic-teardrop-necklace/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/3.webp`,"../media/gallery/classic-teardrop-necklace/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/4.webp`,"../media/gallery/classic-teardrop-necklace/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/5.webp`,"../media/gallery/classic-teardrop-necklace/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/collage.webp`,"../media/gallery/classic-teardrop-necklace/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/macro-gold.webp`,"../media/gallery/classic-teardrop-necklace/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/macro-rose.webp`,"../media/gallery/classic-teardrop-necklace/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/macro-silver.webp`,"../media/gallery/classic-teardrop-necklace/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/macro-white.webp`,"../media/gallery/classic-teardrop-necklace/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/mobile-1.webp`,"../media/gallery/classic-teardrop-necklace/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/mobile-3.webp`,"../media/gallery/classic-teardrop-necklace/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/mobile-4.webp`,"../media/gallery/classic-teardrop-necklace/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/mobile-5.webp`,"../media/gallery/classic-teardrop-necklace/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/mobile-collage.webp`,"../media/gallery/classic-teardrop-necklace/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/thumb-1.webp`,"../media/gallery/classic-teardrop-necklace/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/thumb-3.webp`,"../media/gallery/classic-teardrop-necklace/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/thumb-4.webp`,"../media/gallery/classic-teardrop-necklace/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/thumb-5.webp`,"../media/gallery/classic-teardrop-necklace/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/classic-teardrop-necklace/thumb-collage.webp`,"../media/gallery/cushion-halo-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/1.webp`,"../media/gallery/cushion-halo-ring/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/2.webp`,"../media/gallery/cushion-halo-ring/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/3.webp`,"../media/gallery/cushion-halo-ring/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/4.webp`,"../media/gallery/cushion-halo-ring/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/5.webp`,"../media/gallery/cushion-halo-ring/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/collage.webp`,"../media/gallery/cushion-halo-ring/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/macro-gold.webp`,"../media/gallery/cushion-halo-ring/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/macro-rose.webp`,"../media/gallery/cushion-halo-ring/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/macro-silver.webp`,"../media/gallery/cushion-halo-ring/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/macro-white.webp`,"../media/gallery/cushion-halo-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/mobile-1.webp`,"../media/gallery/cushion-halo-ring/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/mobile-2.webp`,"../media/gallery/cushion-halo-ring/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/mobile-3.webp`,"../media/gallery/cushion-halo-ring/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/mobile-4.webp`,"../media/gallery/cushion-halo-ring/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/mobile-5.webp`,"../media/gallery/cushion-halo-ring/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/mobile-collage.webp`,"../media/gallery/cushion-halo-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/thumb-1.webp`,"../media/gallery/cushion-halo-ring/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/thumb-2.webp`,"../media/gallery/cushion-halo-ring/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/thumb-3.webp`,"../media/gallery/cushion-halo-ring/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/thumb-4.webp`,"../media/gallery/cushion-halo-ring/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/thumb-5.webp`,"../media/gallery/cushion-halo-ring/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/cushion-halo-ring/thumb-collage.webp`,"../media/gallery/dainty-heart-necklace/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-heart-necklace/1.webp`,"../media/gallery/dainty-heart-necklace/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-heart-necklace/2.webp`,"../media/gallery/dainty-heart-necklace/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-heart-necklace/3.webp`,"../media/gallery/dainty-heart-necklace/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-heart-necklace/4.webp`,"../media/gallery/dainty-heart-necklace/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-heart-necklace/macro-gold.webp`,"../media/gallery/dainty-heart-necklace/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-heart-necklace/macro-rose.webp`,"../media/gallery/dainty-heart-necklace/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-heart-necklace/macro-silver.webp`,"../media/gallery/dainty-heart-necklace/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-heart-necklace/macro-white.webp`,"../media/gallery/dainty-heart-necklace/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-heart-necklace/mobile-1.webp`,"../media/gallery/dainty-heart-necklace/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-heart-necklace/mobile-2.webp`,"../media/gallery/dainty-heart-necklace/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-heart-necklace/mobile-3.webp`,"../media/gallery/dainty-heart-necklace/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-heart-necklace/mobile-4.webp`,"../media/gallery/dainty-heart-necklace/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-heart-necklace/thumb-1.webp`,"../media/gallery/dainty-heart-necklace/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-heart-necklace/thumb-2.webp`,"../media/gallery/dainty-heart-necklace/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-heart-necklace/thumb-3.webp`,"../media/gallery/dainty-heart-necklace/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-heart-necklace/thumb-4.webp`,"../media/gallery/dainty-round-bracelet/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/1.webp`,"../media/gallery/dainty-round-bracelet/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/3.webp`,"../media/gallery/dainty-round-bracelet/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/4.webp`,"../media/gallery/dainty-round-bracelet/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/5.webp`,"../media/gallery/dainty-round-bracelet/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/collage.webp`,"../media/gallery/dainty-round-bracelet/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/macro-gold.webp`,"../media/gallery/dainty-round-bracelet/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/macro-rose.webp`,"../media/gallery/dainty-round-bracelet/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/macro-silver.webp`,"../media/gallery/dainty-round-bracelet/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/macro-white.webp`,"../media/gallery/dainty-round-bracelet/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/mobile-1.webp`,"../media/gallery/dainty-round-bracelet/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/mobile-3.webp`,"../media/gallery/dainty-round-bracelet/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/mobile-4.webp`,"../media/gallery/dainty-round-bracelet/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/mobile-5.webp`,"../media/gallery/dainty-round-bracelet/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/mobile-collage.webp`,"../media/gallery/dainty-round-bracelet/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/thumb-1.webp`,"../media/gallery/dainty-round-bracelet/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/thumb-3.webp`,"../media/gallery/dainty-round-bracelet/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/thumb-4.webp`,"../media/gallery/dainty-round-bracelet/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/thumb-5.webp`,"../media/gallery/dainty-round-bracelet/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/dainty-round-bracelet/thumb-collage.webp`,"../media/gallery/double-heart-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/1.webp`,"../media/gallery/double-heart-ring/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/2.webp`,"../media/gallery/double-heart-ring/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/3.webp`,"../media/gallery/double-heart-ring/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/4.webp`,"../media/gallery/double-heart-ring/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/5.webp`,"../media/gallery/double-heart-ring/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/collage.webp`,"../media/gallery/double-heart-ring/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/macro-gold.webp`,"../media/gallery/double-heart-ring/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/macro-rose.webp`,"../media/gallery/double-heart-ring/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/macro-silver.webp`,"../media/gallery/double-heart-ring/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/macro-white.webp`,"../media/gallery/double-heart-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/mobile-1.webp`,"../media/gallery/double-heart-ring/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/mobile-2.webp`,"../media/gallery/double-heart-ring/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/mobile-3.webp`,"../media/gallery/double-heart-ring/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/mobile-4.webp`,"../media/gallery/double-heart-ring/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/mobile-5.webp`,"../media/gallery/double-heart-ring/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/mobile-collage.webp`,"../media/gallery/double-heart-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/thumb-1.webp`,"../media/gallery/double-heart-ring/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/thumb-2.webp`,"../media/gallery/double-heart-ring/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/thumb-3.webp`,"../media/gallery/double-heart-ring/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/thumb-4.webp`,"../media/gallery/double-heart-ring/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/thumb-5.webp`,"../media/gallery/double-heart-ring/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring/thumb-collage.webp`,"../media/gallery/double-heart-ring-mdc/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/1.webp`,"../media/gallery/double-heart-ring-mdc/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/2.webp`,"../media/gallery/double-heart-ring-mdc/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/3.webp`,"../media/gallery/double-heart-ring-mdc/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/4.webp`,"../media/gallery/double-heart-ring-mdc/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/5.webp`,"../media/gallery/double-heart-ring-mdc/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/collage.webp`,"../media/gallery/double-heart-ring-mdc/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/macro-gold.webp`,"../media/gallery/double-heart-ring-mdc/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/macro-rose.webp`,"../media/gallery/double-heart-ring-mdc/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/macro-silver.webp`,"../media/gallery/double-heart-ring-mdc/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/macro-white.webp`,"../media/gallery/double-heart-ring-mdc/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/mobile-1.webp`,"../media/gallery/double-heart-ring-mdc/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/mobile-2.webp`,"../media/gallery/double-heart-ring-mdc/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/mobile-3.webp`,"../media/gallery/double-heart-ring-mdc/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/mobile-4.webp`,"../media/gallery/double-heart-ring-mdc/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/mobile-5.webp`,"../media/gallery/double-heart-ring-mdc/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/mobile-collage.webp`,"../media/gallery/double-heart-ring-mdc/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/thumb-1.webp`,"../media/gallery/double-heart-ring-mdc/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/thumb-2.webp`,"../media/gallery/double-heart-ring-mdc/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/thumb-3.webp`,"../media/gallery/double-heart-ring-mdc/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/thumb-4.webp`,"../media/gallery/double-heart-ring-mdc/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/thumb-5.webp`,"../media/gallery/double-heart-ring-mdc/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-heart-ring-mdc/thumb-collage.webp`,"../media/gallery/double-rope-band-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/1.webp`,"../media/gallery/double-rope-band-ring/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/2.webp`,"../media/gallery/double-rope-band-ring/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/3.webp`,"../media/gallery/double-rope-band-ring/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/4.webp`,"../media/gallery/double-rope-band-ring/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/5.webp`,"../media/gallery/double-rope-band-ring/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/collage.webp`,"../media/gallery/double-rope-band-ring/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/macro-gold.webp`,"../media/gallery/double-rope-band-ring/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/macro-rose.webp`,"../media/gallery/double-rope-band-ring/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/macro-silver.webp`,"../media/gallery/double-rope-band-ring/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/macro-white.webp`,"../media/gallery/double-rope-band-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/mobile-1.webp`,"../media/gallery/double-rope-band-ring/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/mobile-2.webp`,"../media/gallery/double-rope-band-ring/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/mobile-3.webp`,"../media/gallery/double-rope-band-ring/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/mobile-4.webp`,"../media/gallery/double-rope-band-ring/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/mobile-5.webp`,"../media/gallery/double-rope-band-ring/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/mobile-collage.webp`,"../media/gallery/double-rope-band-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/thumb-1.webp`,"../media/gallery/double-rope-band-ring/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/thumb-2.webp`,"../media/gallery/double-rope-band-ring/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/thumb-3.webp`,"../media/gallery/double-rope-band-ring/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/thumb-4.webp`,"../media/gallery/double-rope-band-ring/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/thumb-5.webp`,"../media/gallery/double-rope-band-ring/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/double-rope-band-ring/thumb-collage.webp`,"../media/gallery/elegant-oval-halo-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/elegant-oval-halo-ring/1.webp`,"../media/gallery/elegant-oval-halo-ring/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/elegant-oval-halo-ring/collage.webp`,"../media/gallery/elegant-oval-halo-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/elegant-oval-halo-ring/mobile-1.webp`,"../media/gallery/elegant-oval-halo-ring/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/elegant-oval-halo-ring/mobile-collage.webp`,"../media/gallery/elegant-oval-halo-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/elegant-oval-halo-ring/thumb-1.webp`,"../media/gallery/elegant-oval-halo-ring/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/elegant-oval-halo-ring/thumb-collage.webp`,"../media/gallery/eternity-heart-band/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/1.webp`,"../media/gallery/eternity-heart-band/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/2.webp`,"../media/gallery/eternity-heart-band/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/3.webp`,"../media/gallery/eternity-heart-band/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/4.webp`,"../media/gallery/eternity-heart-band/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/5.webp`,"../media/gallery/eternity-heart-band/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/collage.webp`,"../media/gallery/eternity-heart-band/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/macro-gold.webp`,"../media/gallery/eternity-heart-band/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/macro-rose.webp`,"../media/gallery/eternity-heart-band/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/macro-silver.webp`,"../media/gallery/eternity-heart-band/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/macro-white.webp`,"../media/gallery/eternity-heart-band/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/mobile-1.webp`,"../media/gallery/eternity-heart-band/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/mobile-2.webp`,"../media/gallery/eternity-heart-band/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/mobile-3.webp`,"../media/gallery/eternity-heart-band/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/mobile-4.webp`,"../media/gallery/eternity-heart-band/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/mobile-5.webp`,"../media/gallery/eternity-heart-band/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/mobile-collage.webp`,"../media/gallery/eternity-heart-band/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/thumb-1.webp`,"../media/gallery/eternity-heart-band/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/thumb-2.webp`,"../media/gallery/eternity-heart-band/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/thumb-3.webp`,"../media/gallery/eternity-heart-band/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/thumb-4.webp`,"../media/gallery/eternity-heart-band/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/thumb-5.webp`,"../media/gallery/eternity-heart-band/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/eternity-heart-band/thumb-collage.webp`,"../media/gallery/horizontal-oval-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/1.webp`,"../media/gallery/horizontal-oval-ring/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/2.webp`,"../media/gallery/horizontal-oval-ring/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/3.webp`,"../media/gallery/horizontal-oval-ring/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/4.webp`,"../media/gallery/horizontal-oval-ring/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/5.webp`,"../media/gallery/horizontal-oval-ring/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/collage.webp`,"../media/gallery/horizontal-oval-ring/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/macro-gold.webp`,"../media/gallery/horizontal-oval-ring/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/macro-rose.webp`,"../media/gallery/horizontal-oval-ring/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/macro-silver.webp`,"../media/gallery/horizontal-oval-ring/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/macro-white.webp`,"../media/gallery/horizontal-oval-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/mobile-1.webp`,"../media/gallery/horizontal-oval-ring/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/mobile-2.webp`,"../media/gallery/horizontal-oval-ring/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/mobile-3.webp`,"../media/gallery/horizontal-oval-ring/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/mobile-4.webp`,"../media/gallery/horizontal-oval-ring/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/mobile-5.webp`,"../media/gallery/horizontal-oval-ring/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/mobile-collage.webp`,"../media/gallery/horizontal-oval-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/thumb-1.webp`,"../media/gallery/horizontal-oval-ring/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/thumb-2.webp`,"../media/gallery/horizontal-oval-ring/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/thumb-3.webp`,"../media/gallery/horizontal-oval-ring/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/thumb-4.webp`,"../media/gallery/horizontal-oval-ring/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/thumb-5.webp`,"../media/gallery/horizontal-oval-ring/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/horizontal-oval-ring/thumb-collage.webp`,"../media/gallery/large-oval-necklace/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/1.webp`,"../media/gallery/large-oval-necklace/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/2.webp`,"../media/gallery/large-oval-necklace/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/3.webp`,"../media/gallery/large-oval-necklace/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/4.webp`,"../media/gallery/large-oval-necklace/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/collage.webp`,"../media/gallery/large-oval-necklace/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/macro-gold.webp`,"../media/gallery/large-oval-necklace/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/macro-rose.webp`,"../media/gallery/large-oval-necklace/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/macro-silver.webp`,"../media/gallery/large-oval-necklace/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/macro-white.webp`,"../media/gallery/large-oval-necklace/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/mobile-1.webp`,"../media/gallery/large-oval-necklace/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/mobile-2.webp`,"../media/gallery/large-oval-necklace/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/mobile-3.webp`,"../media/gallery/large-oval-necklace/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/mobile-4.webp`,"../media/gallery/large-oval-necklace/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/mobile-collage.webp`,"../media/gallery/large-oval-necklace/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/thumb-1.webp`,"../media/gallery/large-oval-necklace/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/thumb-2.webp`,"../media/gallery/large-oval-necklace/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/thumb-3.webp`,"../media/gallery/large-oval-necklace/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/thumb-4.webp`,"../media/gallery/large-oval-necklace/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-oval-necklace/thumb-collage.webp`,"../media/gallery/large-round-necklace/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/1.webp`,"../media/gallery/large-round-necklace/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/3.webp`,"../media/gallery/large-round-necklace/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/4.webp`,"../media/gallery/large-round-necklace/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/5.webp`,"../media/gallery/large-round-necklace/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/collage.webp`,"../media/gallery/large-round-necklace/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/macro-gold.webp`,"../media/gallery/large-round-necklace/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/macro-rose.webp`,"../media/gallery/large-round-necklace/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/macro-silver.webp`,"../media/gallery/large-round-necklace/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/macro-white.webp`,"../media/gallery/large-round-necklace/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/mobile-1.webp`,"../media/gallery/large-round-necklace/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/mobile-3.webp`,"../media/gallery/large-round-necklace/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/mobile-4.webp`,"../media/gallery/large-round-necklace/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/mobile-5.webp`,"../media/gallery/large-round-necklace/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/mobile-collage.webp`,"../media/gallery/large-round-necklace/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/thumb-1.webp`,"../media/gallery/large-round-necklace/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/thumb-3.webp`,"../media/gallery/large-round-necklace/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/thumb-4.webp`,"../media/gallery/large-round-necklace/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/thumb-5.webp`,"../media/gallery/large-round-necklace/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/large-round-necklace/thumb-collage.webp`,"../media/gallery/lauren-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/1.webp`,"../media/gallery/lauren-ring/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/2.webp`,"../media/gallery/lauren-ring/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/3.webp`,"../media/gallery/lauren-ring/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/4.webp`,"../media/gallery/lauren-ring/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/5.webp`,"../media/gallery/lauren-ring/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/collage.webp`,"../media/gallery/lauren-ring/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/macro-gold.webp`,"../media/gallery/lauren-ring/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/macro-rose.webp`,"../media/gallery/lauren-ring/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/macro-silver.webp`,"../media/gallery/lauren-ring/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/macro-white.webp`,"../media/gallery/lauren-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/mobile-1.webp`,"../media/gallery/lauren-ring/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/mobile-2.webp`,"../media/gallery/lauren-ring/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/mobile-3.webp`,"../media/gallery/lauren-ring/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/mobile-4.webp`,"../media/gallery/lauren-ring/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/mobile-5.webp`,"../media/gallery/lauren-ring/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/mobile-collage.webp`,"../media/gallery/lauren-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/thumb-1.webp`,"../media/gallery/lauren-ring/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/thumb-2.webp`,"../media/gallery/lauren-ring/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/thumb-3.webp`,"../media/gallery/lauren-ring/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/thumb-4.webp`,"../media/gallery/lauren-ring/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/thumb-5.webp`,"../media/gallery/lauren-ring/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/lauren-ring/thumb-collage.webp`,"../media/gallery/mallori-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/1.webp`,"../media/gallery/mallori-ring/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/2.webp`,"../media/gallery/mallori-ring/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/3.webp`,"../media/gallery/mallori-ring/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/4.webp`,"../media/gallery/mallori-ring/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/5.webp`,"../media/gallery/mallori-ring/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/macro-gold.webp`,"../media/gallery/mallori-ring/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/macro-rose.webp`,"../media/gallery/mallori-ring/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/macro-silver.webp`,"../media/gallery/mallori-ring/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/macro-white.webp`,"../media/gallery/mallori-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/mobile-1.webp`,"../media/gallery/mallori-ring/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/mobile-2.webp`,"../media/gallery/mallori-ring/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/mobile-3.webp`,"../media/gallery/mallori-ring/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/mobile-4.webp`,"../media/gallery/mallori-ring/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/mobile-5.webp`,"../media/gallery/mallori-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/thumb-1.webp`,"../media/gallery/mallori-ring/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/thumb-2.webp`,"../media/gallery/mallori-ring/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/thumb-3.webp`,"../media/gallery/mallori-ring/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/thumb-4.webp`,"../media/gallery/mallori-ring/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mallori-ring/thumb-5.webp`,"../media/gallery/marquise-eternity-band/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/1.webp`,"../media/gallery/marquise-eternity-band/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/2.webp`,"../media/gallery/marquise-eternity-band/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/3.webp`,"../media/gallery/marquise-eternity-band/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/4.webp`,"../media/gallery/marquise-eternity-band/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/5.webp`,"../media/gallery/marquise-eternity-band/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/collage.webp`,"../media/gallery/marquise-eternity-band/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/macro-gold.webp`,"../media/gallery/marquise-eternity-band/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/macro-rose.webp`,"../media/gallery/marquise-eternity-band/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/macro-silver.webp`,"../media/gallery/marquise-eternity-band/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/macro-white.webp`,"../media/gallery/marquise-eternity-band/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/mobile-1.webp`,"../media/gallery/marquise-eternity-band/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/mobile-2.webp`,"../media/gallery/marquise-eternity-band/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/mobile-3.webp`,"../media/gallery/marquise-eternity-band/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/mobile-4.webp`,"../media/gallery/marquise-eternity-band/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/mobile-5.webp`,"../media/gallery/marquise-eternity-band/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/mobile-collage.webp`,"../media/gallery/marquise-eternity-band/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/thumb-1.webp`,"../media/gallery/marquise-eternity-band/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/thumb-2.webp`,"../media/gallery/marquise-eternity-band/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/thumb-3.webp`,"../media/gallery/marquise-eternity-band/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/thumb-4.webp`,"../media/gallery/marquise-eternity-band/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/thumb-5.webp`,"../media/gallery/marquise-eternity-band/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-eternity-band/thumb-collage.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/1.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/2.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/3.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/4.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/5.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/6.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/7.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/7.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/8.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/8.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/collage.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/macro-gold.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/macro-rose.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/macro-silver.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/macro-white.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-1.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-2.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-3.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-4.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-5.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-6.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-7.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-7.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-8.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-8.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-collage.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-1.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-2.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-3.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-4.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-5.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-6.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-7.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-7.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-8.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-8.webp`,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-collage.webp`,"../media/gallery/marquise-gem-eternity-band/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/1.webp`,"../media/gallery/marquise-gem-eternity-band/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/2.webp`,"../media/gallery/marquise-gem-eternity-band/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/3.webp`,"../media/gallery/marquise-gem-eternity-band/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/4.webp`,"../media/gallery/marquise-gem-eternity-band/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/5.webp`,"../media/gallery/marquise-gem-eternity-band/6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/6.webp`,"../media/gallery/marquise-gem-eternity-band/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/collage.webp`,"../media/gallery/marquise-gem-eternity-band/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/macro-gold.webp`,"../media/gallery/marquise-gem-eternity-band/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/macro-rose.webp`,"../media/gallery/marquise-gem-eternity-band/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/macro-silver.webp`,"../media/gallery/marquise-gem-eternity-band/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/macro-white.webp`,"../media/gallery/marquise-gem-eternity-band/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/mobile-1.webp`,"../media/gallery/marquise-gem-eternity-band/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/mobile-2.webp`,"../media/gallery/marquise-gem-eternity-band/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/mobile-3.webp`,"../media/gallery/marquise-gem-eternity-band/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/mobile-4.webp`,"../media/gallery/marquise-gem-eternity-band/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/mobile-5.webp`,"../media/gallery/marquise-gem-eternity-band/mobile-6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/mobile-6.webp`,"../media/gallery/marquise-gem-eternity-band/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/mobile-collage.webp`,"../media/gallery/marquise-gem-eternity-band/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/thumb-1.webp`,"../media/gallery/marquise-gem-eternity-band/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/thumb-2.webp`,"../media/gallery/marquise-gem-eternity-band/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/thumb-3.webp`,"../media/gallery/marquise-gem-eternity-band/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/thumb-4.webp`,"../media/gallery/marquise-gem-eternity-band/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/thumb-5.webp`,"../media/gallery/marquise-gem-eternity-band/thumb-6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/thumb-6.webp`,"../media/gallery/marquise-gem-eternity-band/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band/thumb-collage.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/1.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/2.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/3.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/4.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/5.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/6.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/collage.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/macro-gold.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/macro-rose.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/macro-silver.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/macro-white.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/mobile-1.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/mobile-2.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/mobile-3.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/mobile-4.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/mobile-5.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/mobile-6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/mobile-6.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/mobile-collage.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/thumb-1.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/thumb-2.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/thumb-3.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/thumb-4.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/thumb-5.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/thumb-6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/thumb-6.webp`,"../media/gallery/marquise-gem-eternity-band-mdc/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/marquise-gem-eternity-band-mdc/thumb-collage.webp`,"../media/gallery/mens-bar-bracelet/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mens-bar-bracelet/1.webp`,"../media/gallery/mens-bar-bracelet/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mens-bar-bracelet/mobile-1.webp`,"../media/gallery/mens-bar-bracelet/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/mens-bar-bracelet/thumb-1.webp`,"../media/gallery/nature-ivy-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/1.webp`,"../media/gallery/nature-ivy-ring/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/3.webp`,"../media/gallery/nature-ivy-ring/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/4.webp`,"../media/gallery/nature-ivy-ring/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/5.webp`,"../media/gallery/nature-ivy-ring/6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/6.webp`,"../media/gallery/nature-ivy-ring/7.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/7.webp`,"../media/gallery/nature-ivy-ring/9.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/9.webp`,"../media/gallery/nature-ivy-ring/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/collage.webp`,"../media/gallery/nature-ivy-ring/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/macro-gold.webp`,"../media/gallery/nature-ivy-ring/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/macro-rose.webp`,"../media/gallery/nature-ivy-ring/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/macro-silver.webp`,"../media/gallery/nature-ivy-ring/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/macro-white.webp`,"../media/gallery/nature-ivy-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/mobile-1.webp`,"../media/gallery/nature-ivy-ring/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/mobile-3.webp`,"../media/gallery/nature-ivy-ring/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/mobile-4.webp`,"../media/gallery/nature-ivy-ring/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/mobile-5.webp`,"../media/gallery/nature-ivy-ring/mobile-6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/mobile-6.webp`,"../media/gallery/nature-ivy-ring/mobile-7.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/mobile-7.webp`,"../media/gallery/nature-ivy-ring/mobile-9.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/mobile-9.webp`,"../media/gallery/nature-ivy-ring/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/mobile-collage.webp`,"../media/gallery/nature-ivy-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/thumb-1.webp`,"../media/gallery/nature-ivy-ring/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/thumb-3.webp`,"../media/gallery/nature-ivy-ring/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/thumb-4.webp`,"../media/gallery/nature-ivy-ring/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/thumb-5.webp`,"../media/gallery/nature-ivy-ring/thumb-6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/thumb-6.webp`,"../media/gallery/nature-ivy-ring/thumb-7.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/thumb-7.webp`,"../media/gallery/nature-ivy-ring/thumb-9.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/thumb-9.webp`,"../media/gallery/nature-ivy-ring/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/nature-ivy-ring/thumb-collage.webp`,"../media/gallery/oval-marquise-gem-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/1.webp`,"../media/gallery/oval-marquise-gem-ring/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/3.webp`,"../media/gallery/oval-marquise-gem-ring/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/4.webp`,"../media/gallery/oval-marquise-gem-ring/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/5.webp`,"../media/gallery/oval-marquise-gem-ring/6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/6.webp`,"../media/gallery/oval-marquise-gem-ring/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/collage.webp`,"../media/gallery/oval-marquise-gem-ring/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/macro-gold.webp`,"../media/gallery/oval-marquise-gem-ring/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/macro-rose.webp`,"../media/gallery/oval-marquise-gem-ring/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/macro-silver.webp`,"../media/gallery/oval-marquise-gem-ring/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/macro-white.webp`,"../media/gallery/oval-marquise-gem-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/mobile-1.webp`,"../media/gallery/oval-marquise-gem-ring/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/mobile-3.webp`,"../media/gallery/oval-marquise-gem-ring/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/mobile-4.webp`,"../media/gallery/oval-marquise-gem-ring/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/mobile-5.webp`,"../media/gallery/oval-marquise-gem-ring/mobile-6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/mobile-6.webp`,"../media/gallery/oval-marquise-gem-ring/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/mobile-collage.webp`,"../media/gallery/oval-marquise-gem-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/thumb-1.webp`,"../media/gallery/oval-marquise-gem-ring/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/thumb-3.webp`,"../media/gallery/oval-marquise-gem-ring/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/thumb-4.webp`,"../media/gallery/oval-marquise-gem-ring/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/thumb-5.webp`,"../media/gallery/oval-marquise-gem-ring/thumb-6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/thumb-6.webp`,"../media/gallery/oval-marquise-gem-ring/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-marquise-gem-ring/thumb-collage.webp`,"../media/gallery/oval-rope-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/1.webp`,"../media/gallery/oval-rope-ring/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/2.webp`,"../media/gallery/oval-rope-ring/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/3.webp`,"../media/gallery/oval-rope-ring/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/4.webp`,"../media/gallery/oval-rope-ring/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/5.webp`,"../media/gallery/oval-rope-ring/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/collage.webp`,"../media/gallery/oval-rope-ring/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/macro-gold.webp`,"../media/gallery/oval-rope-ring/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/macro-rose.webp`,"../media/gallery/oval-rope-ring/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/macro-silver.webp`,"../media/gallery/oval-rope-ring/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/macro-white.webp`,"../media/gallery/oval-rope-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/mobile-1.webp`,"../media/gallery/oval-rope-ring/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/mobile-2.webp`,"../media/gallery/oval-rope-ring/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/mobile-3.webp`,"../media/gallery/oval-rope-ring/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/mobile-4.webp`,"../media/gallery/oval-rope-ring/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/mobile-5.webp`,"../media/gallery/oval-rope-ring/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/mobile-collage.webp`,"../media/gallery/oval-rope-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/thumb-1.webp`,"../media/gallery/oval-rope-ring/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/thumb-2.webp`,"../media/gallery/oval-rope-ring/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/thumb-3.webp`,"../media/gallery/oval-rope-ring/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/thumb-4.webp`,"../media/gallery/oval-rope-ring/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/thumb-5.webp`,"../media/gallery/oval-rope-ring/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/oval-rope-ring/thumb-collage.webp`,"../media/gallery/paw-print-keepsake-necklace/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/1.webp`,"../media/gallery/paw-print-keepsake-necklace/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/2.webp`,"../media/gallery/paw-print-keepsake-necklace/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/3.webp`,"../media/gallery/paw-print-keepsake-necklace/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/4.webp`,"../media/gallery/paw-print-keepsake-necklace/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/collage.webp`,"../media/gallery/paw-print-keepsake-necklace/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/macro-gold.webp`,"../media/gallery/paw-print-keepsake-necklace/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/macro-rose.webp`,"../media/gallery/paw-print-keepsake-necklace/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/macro-silver.webp`,"../media/gallery/paw-print-keepsake-necklace/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/macro-white.webp`,"../media/gallery/paw-print-keepsake-necklace/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/mobile-1.webp`,"../media/gallery/paw-print-keepsake-necklace/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/mobile-2.webp`,"../media/gallery/paw-print-keepsake-necklace/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/mobile-3.webp`,"../media/gallery/paw-print-keepsake-necklace/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/mobile-4.webp`,"../media/gallery/paw-print-keepsake-necklace/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/mobile-collage.webp`,"../media/gallery/paw-print-keepsake-necklace/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/thumb-1.webp`,"../media/gallery/paw-print-keepsake-necklace/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/thumb-2.webp`,"../media/gallery/paw-print-keepsake-necklace/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/thumb-3.webp`,"../media/gallery/paw-print-keepsake-necklace/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/thumb-4.webp`,"../media/gallery/paw-print-keepsake-necklace/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/paw-print-keepsake-necklace/thumb-collage.webp`,"../media/gallery/simple-thin-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/1.webp`,"../media/gallery/simple-thin-ring/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/3.webp`,"../media/gallery/simple-thin-ring/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/4.webp`,"../media/gallery/simple-thin-ring/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/5.webp`,"../media/gallery/simple-thin-ring/6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/6.webp`,"../media/gallery/simple-thin-ring/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/collage.webp`,"../media/gallery/simple-thin-ring/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/macro-gold.webp`,"../media/gallery/simple-thin-ring/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/macro-rose.webp`,"../media/gallery/simple-thin-ring/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/macro-silver.webp`,"../media/gallery/simple-thin-ring/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/macro-white.webp`,"../media/gallery/simple-thin-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/mobile-1.webp`,"../media/gallery/simple-thin-ring/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/mobile-3.webp`,"../media/gallery/simple-thin-ring/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/mobile-4.webp`,"../media/gallery/simple-thin-ring/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/mobile-5.webp`,"../media/gallery/simple-thin-ring/mobile-6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/mobile-6.webp`,"../media/gallery/simple-thin-ring/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/mobile-collage.webp`,"../media/gallery/simple-thin-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/thumb-1.webp`,"../media/gallery/simple-thin-ring/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/thumb-3.webp`,"../media/gallery/simple-thin-ring/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/thumb-4.webp`,"../media/gallery/simple-thin-ring/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/thumb-5.webp`,"../media/gallery/simple-thin-ring/thumb-6.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/thumb-6.webp`,"../media/gallery/simple-thin-ring/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/simple-thin-ring/thumb-collage.webp`,"../media/gallery/small-oval-necklace/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/1.webp`,"../media/gallery/small-oval-necklace/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/2.webp`,"../media/gallery/small-oval-necklace/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/3.webp`,"../media/gallery/small-oval-necklace/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/4.webp`,"../media/gallery/small-oval-necklace/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/collage.webp`,"../media/gallery/small-oval-necklace/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/macro-gold.webp`,"../media/gallery/small-oval-necklace/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/macro-rose.webp`,"../media/gallery/small-oval-necklace/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/macro-silver.webp`,"../media/gallery/small-oval-necklace/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/macro-white.webp`,"../media/gallery/small-oval-necklace/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/mobile-1.webp`,"../media/gallery/small-oval-necklace/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/mobile-2.webp`,"../media/gallery/small-oval-necklace/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/mobile-3.webp`,"../media/gallery/small-oval-necklace/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/mobile-4.webp`,"../media/gallery/small-oval-necklace/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/mobile-collage.webp`,"../media/gallery/small-oval-necklace/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/thumb-1.webp`,"../media/gallery/small-oval-necklace/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/thumb-2.webp`,"../media/gallery/small-oval-necklace/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/thumb-3.webp`,"../media/gallery/small-oval-necklace/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/thumb-4.webp`,"../media/gallery/small-oval-necklace/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/small-oval-necklace/thumb-collage.webp`,"../media/gallery/split-stone-cushion-halo-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/split-stone-cushion-halo-ring/1.webp`,"../media/gallery/split-stone-cushion-halo-ring/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/split-stone-cushion-halo-ring/collage.webp`,"../media/gallery/split-stone-cushion-halo-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/split-stone-cushion-halo-ring/mobile-1.webp`,"../media/gallery/split-stone-cushion-halo-ring/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/split-stone-cushion-halo-ring/mobile-collage.webp`,"../media/gallery/split-stone-cushion-halo-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/split-stone-cushion-halo-ring/thumb-1.webp`,"../media/gallery/split-stone-cushion-halo-ring/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/split-stone-cushion-halo-ring/thumb-collage.webp`,"../media/gallery/teardrop-gemstone-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/1.webp`,"../media/gallery/teardrop-gemstone-ring/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/2.webp`,"../media/gallery/teardrop-gemstone-ring/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/3.webp`,"../media/gallery/teardrop-gemstone-ring/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/4.webp`,"../media/gallery/teardrop-gemstone-ring/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/5.webp`,"../media/gallery/teardrop-gemstone-ring/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/collage.webp`,"../media/gallery/teardrop-gemstone-ring/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/macro-gold.webp`,"../media/gallery/teardrop-gemstone-ring/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/macro-rose.webp`,"../media/gallery/teardrop-gemstone-ring/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/macro-silver.webp`,"../media/gallery/teardrop-gemstone-ring/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/macro-white.webp`,"../media/gallery/teardrop-gemstone-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/mobile-1.webp`,"../media/gallery/teardrop-gemstone-ring/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/mobile-2.webp`,"../media/gallery/teardrop-gemstone-ring/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/mobile-3.webp`,"../media/gallery/teardrop-gemstone-ring/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/mobile-4.webp`,"../media/gallery/teardrop-gemstone-ring/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/mobile-5.webp`,"../media/gallery/teardrop-gemstone-ring/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/mobile-collage.webp`,"../media/gallery/teardrop-gemstone-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/thumb-1.webp`,"../media/gallery/teardrop-gemstone-ring/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/thumb-2.webp`,"../media/gallery/teardrop-gemstone-ring/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/thumb-3.webp`,"../media/gallery/teardrop-gemstone-ring/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/thumb-4.webp`,"../media/gallery/teardrop-gemstone-ring/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/thumb-5.webp`,"../media/gallery/teardrop-gemstone-ring/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-gemstone-ring/thumb-collage.webp`,"../media/gallery/teardrop-rope-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/1.webp`,"../media/gallery/teardrop-rope-ring/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/2.webp`,"../media/gallery/teardrop-rope-ring/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/3.webp`,"../media/gallery/teardrop-rope-ring/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/4.webp`,"../media/gallery/teardrop-rope-ring/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/5.webp`,"../media/gallery/teardrop-rope-ring/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/collage.webp`,"../media/gallery/teardrop-rope-ring/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/macro-gold.webp`,"../media/gallery/teardrop-rope-ring/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/macro-rose.webp`,"../media/gallery/teardrop-rope-ring/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/macro-silver.webp`,"../media/gallery/teardrop-rope-ring/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/macro-white.webp`,"../media/gallery/teardrop-rope-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/mobile-1.webp`,"../media/gallery/teardrop-rope-ring/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/mobile-2.webp`,"../media/gallery/teardrop-rope-ring/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/mobile-3.webp`,"../media/gallery/teardrop-rope-ring/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/mobile-4.webp`,"../media/gallery/teardrop-rope-ring/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/mobile-5.webp`,"../media/gallery/teardrop-rope-ring/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/mobile-collage.webp`,"../media/gallery/teardrop-rope-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/thumb-1.webp`,"../media/gallery/teardrop-rope-ring/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/thumb-2.webp`,"../media/gallery/teardrop-rope-ring/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/thumb-3.webp`,"../media/gallery/teardrop-rope-ring/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/thumb-4.webp`,"../media/gallery/teardrop-rope-ring/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/thumb-5.webp`,"../media/gallery/teardrop-rope-ring/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/teardrop-rope-ring/thumb-collage.webp`,"../media/gallery/valentina-ring/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/1.webp`,"../media/gallery/valentina-ring/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/2.webp`,"../media/gallery/valentina-ring/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/3.webp`,"../media/gallery/valentina-ring/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/4.webp`,"../media/gallery/valentina-ring/5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/5.webp`,"../media/gallery/valentina-ring/collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/collage.webp`,"../media/gallery/valentina-ring/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/macro-gold.webp`,"../media/gallery/valentina-ring/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/macro-rose.webp`,"../media/gallery/valentina-ring/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/macro-silver.webp`,"../media/gallery/valentina-ring/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/macro-white.webp`,"../media/gallery/valentina-ring/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/mobile-1.webp`,"../media/gallery/valentina-ring/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/mobile-2.webp`,"../media/gallery/valentina-ring/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/mobile-3.webp`,"../media/gallery/valentina-ring/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/mobile-4.webp`,"../media/gallery/valentina-ring/mobile-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/mobile-5.webp`,"../media/gallery/valentina-ring/mobile-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/mobile-collage.webp`,"../media/gallery/valentina-ring/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/thumb-1.webp`,"../media/gallery/valentina-ring/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/thumb-2.webp`,"../media/gallery/valentina-ring/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/thumb-3.webp`,"../media/gallery/valentina-ring/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/thumb-4.webp`,"../media/gallery/valentina-ring/thumb-5.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/thumb-5.webp`,"../media/gallery/valentina-ring/thumb-collage.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/valentina-ring/thumb-collage.webp`,"../media/gallery/vinnie-necklace/1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/vinnie-necklace/1.webp`,"../media/gallery/vinnie-necklace/2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/vinnie-necklace/2.webp`,"../media/gallery/vinnie-necklace/3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/vinnie-necklace/3.webp`,"../media/gallery/vinnie-necklace/4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/vinnie-necklace/4.webp`,"../media/gallery/vinnie-necklace/macro-gold.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/vinnie-necklace/macro-gold.webp`,"../media/gallery/vinnie-necklace/macro-rose.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/vinnie-necklace/macro-rose.webp`,"../media/gallery/vinnie-necklace/macro-silver.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/vinnie-necklace/macro-silver.webp`,"../media/gallery/vinnie-necklace/macro-white.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/vinnie-necklace/macro-white.webp`,"../media/gallery/vinnie-necklace/mobile-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/vinnie-necklace/mobile-1.webp`,"../media/gallery/vinnie-necklace/mobile-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/vinnie-necklace/mobile-2.webp`,"../media/gallery/vinnie-necklace/mobile-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/vinnie-necklace/mobile-3.webp`,"../media/gallery/vinnie-necklace/mobile-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/vinnie-necklace/mobile-4.webp`,"../media/gallery/vinnie-necklace/thumb-1.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/vinnie-necklace/thumb-1.webp`,"../media/gallery/vinnie-necklace/thumb-2.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/vinnie-necklace/thumb-2.webp`,"../media/gallery/vinnie-necklace/thumb-3.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/vinnie-necklace/thumb-3.webp`,"../media/gallery/vinnie-necklace/thumb-4.webp":`https://cdn-ab.conversionrate.store/ab-media/pr-preview/33/petalsandkeepsakes/enhanced-pdp-v2/gallery/vinnie-necklace/thumb-4.webp`}),v={process:/\/New_[^/]*$/,inclusions:/\/image_2025-02-18[^/]*$/,inspiration:/\/IMG123[^/]*$/},y=`<svg width="14" height="26" viewBox="0 0 14 26" fill="none" aria-hidden="true">
  <path d="M13.0605 0.530273L1.06055 12.5303L13.0605 24.5303" stroke="currentColor" stroke-width="1.5"></path></svg>`,b,x=e=>_[`../media/gallery/${b.folder}/${e}.webp`],S=e=>x(`macro-${e}`),C=e=>e.match(/white|rose|silver|gold/i)?.[0].toLowerCase()||void 0,w=e=>e&&`<span class="epdp-gallery__zoom" aria-hidden="true">${e}</span>`,T=(e,t,n)=>{let r=t===0?`fetchpriority="high"`:Object.values(b.metals??{}).includes(e)?`fetchpriority="low"`:`loading="lazy"`;return`
    <div class="epdp-gallery__item" data-slide="${e}">
      <picture>
        <source media="(min-width: 750px)" srcset="${x(String(e))}">
        <img class="epdp-gallery__media" src="${x(`mobile-${e}`)}" data-full="${x(String(e))}"
          alt="${e===`collage`?`This design in real life`:``}" ${r}>
      </picture>
      ${w(n)}
    </div>`},E=(e,t)=>`
  <div class="epdp-gallery__item epdp-gallery__item--control">
    <img class="epdp-gallery__media" src="${e.src}" srcset="${e.srcset}" sizes="(min-width: 750px) 360px, 100vw" data-full="${e.src}"
      alt="${e.alt.trim().replace(/"/g,`&quot;`)}" loading="lazy">
    ${w(t)}
  </div>`,D=(e,t)=>`
  <button type="button" class="epdp-thumbs__item${t?``:` epdp-thumbs__item--active`}" aria-label="Show photo ${t+1}">
    <img src="${e}" alt="" width="48" height="48">
  </button>`,O=e=>{let t=new URL(e);return t.searchParams.set(`width`,`144`),String(t)};function k(t,n){b=t;let r=document.querySelector(`.crs-media slider-component[id^="GalleryViewer"]`),i=r.querySelector(`.crs-gallery__arrow`)?.innerHTML??y,a=r.querySelector(`.product__media-icon .svg-wrapper`)?.innerHTML.trim()??``,o=[...r.querySelectorAll(`.product__media-list > li img`)],s=A(n)??b.slides[0],c=[s,...b.slides.filter(e=>e!==s)].flatMap((e,t)=>{if(typeof e==`string`&&e in v){let t=o.find(({src:t})=>v[e].test(new URL(t).pathname));return t?{html:E(t,a),thumb:O(t.src)}:[]}return{html:T(e,t,a),thumb:x(`thumb-${e}`)}}),l=c.length===1?` epdp-gallery--single`:``,u=b.metals?``:` epdp-gallery--one-metal`;r.querySelector(`.product__media-list`).insertAdjacentHTML(`afterend`,`
    <div class="epdp-gallery${l}${u}"${b.badge?.top?` style="--epdp-badge-top: ${b.badge.top}%"`:``}>
      <div class="epdp-gallery__track">${c.map(({html:e})=>e).join(``)}</div>
      <button type="button" class="epdp-gallery__arrow epdp-gallery__arrow--prev" aria-label="Previous slide">${i}</button>
      <button type="button" class="epdp-gallery__arrow epdp-gallery__arrow--next" aria-label="Next slide">${i}</button>
    </div>`),l||(document.querySelector(`.crs-media .thumbnail-slider`)??r).insertAdjacentHTML(`afterend`,`<div class="epdp-thumbs">${c.map(({thumb:e},t)=>D(e,t)).join(``)}</div>`);let d=document.querySelector(`.epdp-gallery__track`),f=[...d.querySelectorAll(`.epdp-gallery__item`)];f[0].classList.add(`epdp-gallery__item--main`),f[0].insertAdjacentHTML(`beforeend`,p);let m=new ResizeObserver(F);m.observe(d.querySelector(`.epdp-overlay`)),m.observe(d.querySelector(`.epdp-badge`));let h=[...document.querySelectorAll(`.epdp-thumbs__item`)],g=0,_=e=>j(f[(e+f.length)%f.length]),S=document.querySelector(`.epdp-thumbs`);d.addEventListener(`scroll`,()=>{let e=Math.round(d.scrollLeft/d.clientWidth);if(e===g||!S)return;g=e,h.forEach((e,t)=>e.classList.toggle(`epdp-thumbs__item--active`,t===g));let t=h[g];S.scrollTo({left:t.offsetLeft-(S.clientWidth-t.offsetWidth)/2,behavior:`smooth`})}),h.forEach((t,n)=>t.addEventListener(`click`,()=>{_(n),e(`exp_pdp_image_carousel`,String(n+1),`click`,`Product gallery`)})),document.querySelector(`.epdp-gallery__arrow--prev`).addEventListener(`click`,()=>{_(g-1),e(`exp_pdp_arrow`,`Left`,`click`,`Product gallery`)}),document.querySelector(`.epdp-gallery__arrow--next`).addEventListener(`click`,()=>{_(g+1),e(`exp_pdp_arrow`,`Right`,`click`,`Product gallery`)}),f.forEach((t,n)=>{t.dataset.mediaId=`epdp-${n}`,t.addEventListener(`click`,()=>{e(`exp_pdp_gallery_zoom`,String(M().indexOf(t)+1),`click`,`Product gallery`),N(t)})})}var A=e=>{let t=C(e);return t&&b.metals?.[t]},j=e=>{let t=e.parentElement;t.scrollTo({left:[...t.children].indexOf(e)*t.clientWidth,behavior:`smooth`})},M=()=>[...document.querySelectorAll(`.epdp-gallery__item`)].sort((e,t)=>Number(getComputedStyle(e).order)-Number(getComputedStyle(t).order));function N(e){let t=document.querySelector(`product-modal.product-media-modal`);t&&(t.querySelector(`.product-media-modal__content`).innerHTML=M().map(e=>{let t=e.querySelector(`.epdp-gallery__media`);return`<img class="global-media-settings global-media-settings--no-shadow" data-media-id="${e.dataset.mediaId}"
        src="${t.dataset.full}" alt="${t.alt.replace(/"/g,`&quot;`)}" width="1200" height="1200">`}).join(``),t.show(e),P(t))}function P(e){let t=e.querySelector(`.product-media-modal__content`),n=t?.querySelector(`.active`);if(!t||!n)return;let r=document.querySelector(`.crs-sticky`)?.getBoundingClientRect(),i=Math.max(t.getBoundingClientRect().top,0),a=r&&r.height&&r.top<innerHeight?r.top:innerHeight,o=n.getBoundingClientRect();t.scrollTop+=o.top+o.height/2-(i+a)/2}function F(){let e=document.querySelector(`.epdp-overlay`),t=e.querySelector(`.epdp-badge__dot`);if(!b.badge||!t.offsetWidth)return;let[n,r]=b.badge[matchMedia(`(min-width: 750px)`).matches?`desktop`:`mobile`],i=e.getBoundingClientRect(),a=n/100*i.width,o=r/100*i.height,s=t.getBoundingClientRect(),c=s.left+s.width/2-i.left,l=s.top+s.height/2-i.top,u=Math.hypot(a-c,o-l),d=s.width/2+4,f=e.querySelector(`.epdp-badge__line line`);f.setAttribute(`x1`,String(c+(a-c)/u*d)),f.setAttribute(`y1`,String(l+(o-l)/u*d)),f.setAttribute(`x2`,String(a)),f.setAttribute(`y2`,String(o)),e.querySelectorAll(`.epdp-badge__line circle`).forEach(e=>{e.setAttribute(`cx`,String(a)),e.setAttribute(`cy`,String(o))})}function I(e){let t=A(e);if(!t)return;let n=document.querySelector(`.epdp-gallery__item[data-slide="${t}"]`),r=document.querySelector(`.epdp-gallery__item--main`);n!==r&&(r.classList.remove(`epdp-gallery__item--main`),n.classList.add(`epdp-gallery__item--main`),n.append(document.querySelector(`.epdp-overlay`))),j(n)}var L={"7994383564974":{folder:`small-oval-necklace`,slides:[1,2,3,4,`collage`,`process`],metals:{silver:3,gold:1,rose:4,white:2},badge:{mobile:[50.9,53.3],desktop:[50.6,61.8],top:45}},"7538281676974":{folder:`classic-oval-ring`,slides:[1,2,3,4,5,`collage`,`process`],metals:{silver:3,gold:1,rose:4,white:5},badge:{mobile:[50.2,30.7],desktop:[50.4,40.5]}},"7539709214894":{folder:`marquise-gem-eternity-band`,slides:[1,2,3,4,5,6,`collage`,`process`],metals:{silver:4,gold:3,rose:5,white:6},badge:{mobile:[50.2,38.3],desktop:[50.6,43.9]}},"7539715440814":{folder:`double-heart-ring`,slides:[1,2,3,4,5,`collage`,`process`],metals:{silver:4,gold:2,rose:3,white:1},badge:{mobile:[50.5,38],desktop:[50.3,40],top:27}},"7511314923694":{folder:`teardrop-rope-ring`,slides:[1,2,3,4,5,`collage`,`process`],metals:{silver:1,gold:2,rose:3,white:4},badge:{mobile:[50.6,28.7],desktop:[50.8,37.5],top:30}},"7980912214190":{folder:`marquise-gem-and-round-cz-stone-eternity-band`,slides:[1,2,3,4,5,6,7,8,`collage`],metals:{silver:5,gold:4,rose:6,white:7},badge:{mobile:[50.2,38],desktop:[50.8,43.9]}},"8950477226158":{folder:`marquise-gem-eternity-band-mdc`,slides:[1,2,3,4,5,6,`collage`,`process`],metals:{silver:3,gold:2,rose:4,white:5},badge:{mobile:[50.6,40],desktop:[50.8,44]}},"7944528068782":{folder:`marquise-eternity-band`,slides:[1,2,3,4,5,`collage`,`process`],metals:{silver:4,gold:1,rose:2,white:3},badge:{mobile:[50,33],desktop:[50.6,43.2]}},"7511315185838":{folder:`oval-rope-ring`,slides:[1,2,3,4,5,`collage`,`process`],metals:{silver:1,gold:2,rose:3,white:4},badge:{mobile:[50,25],desktop:[50.4,37.8],top:30}},"7527447625902":{folder:`large-oval-necklace`,slides:[1,2,3,4,`collage`,`process`],metals:{silver:4,gold:3,rose:2,white:1},badge:{mobile:[49.8,28.7],desktop:[49.9,43.7]}},"7978538696878":{folder:`oval-marquise-gem-ring`,slides:[1,3,4,5,6,`collage`,`process`],metals:{silver:5,gold:3,rose:4,white:1},badge:{mobile:[50,32.7],desktop:[50.3,37.6],top:30}},"7511315120302":{folder:`double-rope-band-ring`,slides:[1,2,3,4,5,`collage`,`process`],metals:{silver:1,gold:2,rose:3,white:4},badge:{mobile:[53,29],desktop:[50.4,37.8],top:29}},"8675901112494":{folder:`nature-ivy-ring`,slides:[1,3,4,5,6,7,9,`collage`],metals:{silver:1,gold:3,rose:4,white:5},badge:{mobile:[50.4,45.3],desktop:[47.1,44.2],top:31}},"8948275314862":{folder:`teardrop-gemstone-ring`,slides:[1,2,3,4,5,`collage`,`process`],metals:{silver:1,gold:2,rose:3,white:4},badge:{mobile:[50.5,22],desktop:[51,26.5],top:20}},"9193804464302":{folder:`split-stone-cushion-halo-ring`,slides:[1,`collage`]},"8943645753518":{folder:`valentina-ring`,slides:[1,2,3,4,5,`inclusions`,`process`,`collage`],metals:{silver:2,gold:1,rose:3,white:4},badge:{mobile:[50.4,34.3],desktop:[50.4,41.5],top:31}},"7511311876270":{folder:`classic-teardrop-necklace`,slides:[1,3,4,5,`collage`,`process`],metals:{silver:3,gold:4,rose:1,white:5},badge:{mobile:[52,22],desktop:[49.9,45.2]}},"7847945633966":{folder:`dainty-heart-necklace`,slides:[1,2,3,4,`inspiration`],metals:{silver:2,gold:1,rose:3,white:4},badge:{mobile:[52.5,18],desktop:[52.5,27],top:26}},"7701285208238":{folder:`black-memorial-band`,slides:[1,2,5,`collage`,`process`]},"7539708952750":{folder:`eternity-heart-band`,slides:[1,2,3,4,5,`collage`,`process`],metals:{silver:3,gold:2,rose:4,white:5},badge:{mobile:[50.4,36],desktop:[50.4,43.9]}},"8950474506414":{folder:`lauren-ring`,slides:[1,2,3,4,5,`collage`,`inclusions`,`process`],metals:{silver:2,gold:1,rose:3,white:4},badge:{mobile:[50.2,36.7],desktop:[50.6,44.4]}},"7527428554926":{folder:`dainty-round-bracelet`,slides:[1,3,4,5,`collage`,`process`],metals:{silver:1,gold:3,rose:4,white:5},badge:{mobile:[50.6,76],desktop:[52,68],top:63}},"7527450509486":{folder:`large-round-necklace`,slides:[1,3,4,5,`process`,`collage`],metals:{silver:1,gold:3,rose:4,white:5},badge:{mobile:[49.8,26.3],desktop:[50.4,52.9],top:42}},"8218971570350":{folder:`butterfly-necklace`,slides:[1,2,3,4,7,`process`,`collage`],metals:{silver:2,gold:1,rose:3,white:4},badge:{mobile:[49.8,26],desktop:[51.5,35.8],top:20.5}},"8948270530734":{folder:`double-heart-ring-mdc`,slides:[1,2,3,4,5,`collage`,`process`],metals:{silver:4,gold:2,rose:3,white:1},badge:{mobile:[50.5,38],desktop:[50.3,40],top:27}},"8943245820078":{folder:`mallori-ring`,slides:[1,2,3,4,5,`inclusions`,`process`],metals:{silver:2,gold:1,rose:3,white:4},badge:{mobile:[50.2,36],desktop:[50.4,42],top:31}},"8947897565358":{folder:`cushion-halo-ring`,slides:[1,2,3,4,5,`collage`,`process`],metals:{silver:3,gold:2,rose:4,white:1},badge:{mobile:[50.2,24.5],desktop:[50.5,30.3],top:22}},"8920574558382":{folder:`mens-bar-bracelet`,slides:[1]},"8729327829166":{folder:`horizontal-oval-ring`,slides:[1,2,3,4,5,`collage`,`process`],metals:{silver:2,gold:1,rose:3,white:4},badge:{mobile:[50,29.7],desktop:[50.4,42]}},"8123725021358":{folder:`paw-print-keepsake-necklace`,slides:[1,2,3,4,`collage`,`process`],metals:{silver:1,gold:2,rose:3,white:4},badge:{mobile:[50.4,40.7],desktop:[49.7,49.4],top:41}},"8205706821806":{folder:`simple-thin-ring`,slides:[1,3,4,5,6,`process`,`collage`],metals:{silver:1,gold:3,rose:4,white:5},badge:{mobile:[50.2,38],desktop:[50.3,44.4]}},"8943257190574":{folder:`annie-ring`,slides:[1,2,3,4,5,`inclusions`,`process`],metals:{silver:2,gold:1,rose:3,white:4},badge:{mobile:[51,26.5],desktop:[51,35],top:26}},"8943243886766":{folder:`vinnie-necklace`,slides:[1,2,3,4,`inclusions`,`process`],metals:{silver:1,gold:2,rose:3,white:4},badge:{mobile:[49.6,25.3],desktop:[49.7,46.4],top:40}},"9180563505326":{folder:`elegant-oval-halo-ring`,slides:[1,`collage`]}};n({name:`Improving Product Clarity and Purchase Confidence v2`,dev:``});var R=()=>document.getElementById(`epdp-antiflicker`)?.remove(),z=[`Material`,`Finish`,`Pendant Material`].map(e=>`input[name^="${e}-"]`).join(),B=`Made with 58.3% pure gold. Our premium, heirloom-quality option for lasting everyday wear.`,V={white:`Bright, cool-toned finish.`,gold:`Classic warm gold tone.`,rose:`Soft, warm blush tone.`};new class{constructor(){this.shownMaterial=``,this.init()}async init(){document.readyState===`loading`&&await Promise.race([t(`.crs-info .crs-details + *`),t(`footer.footer`),new Promise(e=>document.addEventListener(`DOMContentLoaded`,e,{once:!0}))]);let e=(await t(`.crs-info input[name="product-id"]`)).value;if(!L[e]||document.body.classList.contains(`epdp`)){R();return}try{this.shownMaterial=this.material(),k(L[e],this.shownMaterial),this.addBlocks()}catch{document.querySelectorAll(`.epdp-gallery, .epdp-thumbs, .epdp-trust, .epdp-stones, .epdp-banner`).forEach(e=>e.remove()),R();return}document.body.classList.add(`epdp`),this.addStyles(),R(),this.track(),this.watchVariant(),this.recommendations(),this.reviews()}addStyles(){let e=document.createElement(`style`);e.textContent=i,document.head.appendChild(e)}material(){return document.querySelector(`.crs-info :is(${z}):checked`)?.value??``}addBlocks(){let e=document.querySelector(`.crs-info`),t=e.querySelector(`.crs-trust`),n=e.querySelector(`.crs-help`),r=e.querySelector(`.crs-details`);t.insertAdjacentHTML(`afterend`,m(t.querySelector(`img`).src)),n.insertAdjacentHTML(`afterend`,h),r.insertAdjacentHTML(`afterend`,g),n.childNodes.forEach(e=>{e.nodeType===Node.TEXT_NODE&&(e.textContent=e.textContent.replace(`❤️`,``))});let i=e.querySelector(`.crs-created-block`);i&&document.querySelector(`.crs-media`).prepend(i)}track(){r(`.epdp-trust`,`exp_pdp_trust_view`,`Product info`,`Trust badges`),r(`.epdp-stones`,`exp_pdp_stones_view`,`Product info`,`Your stone will be uniquely yours`),r(`.epdp-banner`,`exp_pdp_banner_view`,`Product info`,`Your inclusion is irreplaceable`)}watchVariant(){let e=document.querySelector(`.crs-info`),t=()=>{this.renameSize(),this.decorateMetals(),this.materialState()};t(),new MutationObserver(t).observe(e,{childList:!0}),document.addEventListener(`change`,e=>{e.target.matches?.(z)&&this.materialState()})}renameSize(){document.querySelectorAll(`.crs-info variant-selects .crs-opt-head__label`).forEach(e=>{let t=e.firstChild;t.textContent.trim()===`Size:`&&(t.textContent=`Ring size: `)})}decorateMetals(){document.querySelectorAll(`.crs-info :is(${z})`).forEach(e=>{let t=e.nextElementSibling,n=C(e.value);if(!n||!t.matches(`.crs-swatch`))return;let r=/^14k/i.test(e.value);e.parentElement.classList.add(`epdp-metals`),t.classList.add(`epdp-metal`,`epdp-metal--${n}`),t.classList.toggle(`epdp-metal--14k`,r);let i=S(n);i&&(t.querySelector(`.crs-swatch__dot`).style.backgroundImage=`url("${i}")`)})}materialState(){let e=this.material();e!==this.shownMaterial&&(this.shownMaterial=e,I(e));let t=/^14k/i.test(e)?C(e):void 0;document.body.classList.toggle(`epdp-14k`,!!t),document.body.dataset.epdpTone=t||``,t&&(document.querySelector(`.epdp-gold`).textContent=`${B} ${V[t]}`,document.querySelector(`.epdp-badge__text`).textContent=e.replace(/^14k/i,`14k Solid`),F())}reviews(){document.body.classList.add(`epdp-reviews-short`),document.addEventListener(`click`,e=>{!document.body.classList.contains(`epdp-reviews-short`)||!e.target.closest(`#reviews .fera-reviews-showMore-btn`)||(document.body.classList.remove(`epdp-reviews-short`),matchMedia(`(max-width: 749px)`).matches&&e.stopPropagation())},!0)}async recommendations(){(await t(`product-recommendations .grid__item a[href^="/products/rush-fee"]`)).closest(`.grid__item`).classList.add(`epdp-hidden`)}}})();