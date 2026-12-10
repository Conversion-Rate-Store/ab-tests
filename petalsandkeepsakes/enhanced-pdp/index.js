(function(){var e=(e,t,n,r=``)=>{window.dataLayer=window.dataLayer||[],window.dataLayer.push({event:`event-to-ga4`,event_name:e,event_desc:t,event_type:n,event_loc:r}),`${e}${t}${n}${r}`},t=e=>new Promise(t=>{let n=document.querySelector(e);if(n){t(n);return}let r=new MutationObserver(()=>{let n=document.querySelector(e);n&&(t(n),r.disconnect())});r.observe(document.documentElement,{childList:!0,subtree:!0})}),n=({name:e,dev:t})=>{},r=e=>{let t=setInterval(function(){typeof window.clarity==`function`&&(clearInterval(t),window.clarity(`set`,e,`variant_1`))},1e3)},i=(t,n,r,i,a=1e3,o=.5)=>{let s,c;if(s=new IntersectionObserver(function(t){t[0].isIntersecting===!0?c=setTimeout(()=>{e(n,t[0].target.dataset.visible||i||``,`view`,r),s.disconnect()},a):clearTimeout(c)},{threshold:[o]}),typeof t==`string`){let e=document.querySelector(t);e&&s.observe(e)}else s.observe(t)},a=`/* ---------- shared ---------- */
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
  flex: 0 0 100%;
  aspect-ratio: 375 / 208;
  overflow: hidden;
  scroll-snap-align: start;
}

.epdp-gallery__item img {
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

.epdp-gallery video {
  cursor: pointer;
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
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  color: var(--epdp-text);
  transform: translateY(-50%);
  cursor: pointer;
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
  gap: 6px;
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
  position: relative;
  flex: 0 0 52px;
  height: 52px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 8px;
  overflow: hidden;
  background: none;
  cursor: pointer;
}

.epdp-thumbs__item--active {
  border-color: var(--epdp-pink);
}

.epdp-thumbs__item img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.epdp-thumbs__item--video::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.25);
}

.epdp-thumbs__play,
.epdp-thumbs__pause {
  position: absolute;
  top: 50%;
  left: 50%;
  display: flex;
  transform: translate(-50%, -50%);
}

.epdp-thumbs__pause,
.epdp-thumbs__item--playing .epdp-thumbs__play {
  display: none;
}

.epdp-thumbs__item--playing .epdp-thumbs__pause {
  display: flex;
}

/* ---------- gallery: tagline + 14k badge on the material image ---------- */
.epdp-tagline {
  position: absolute;
  z-index: 2;
  bottom: 15px;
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
  text-align: center;
  white-space: nowrap;
  transform: translateX(-50%);
}

.epdp-tagline svg {
  flex-shrink: 0;
}

/* 14k: the gold copy replaces the tagline on mobile, and sits under the jewelry on desktop */
.epdp-14k .epdp-tagline,
.epdp-gold,
.epdp-badge {
  display: none;
}

.epdp-14k .epdp-gold {
  position: absolute;
  z-index: 2;
  bottom: 17px;
  left: 50%;
  display: block;
  width: 298px;
  max-width: calc(100% - 32px);
  font-family: Jost, sans-serif;
  font-size: 11px;
  line-height: 18px;
  letter-spacing: 0;
  color: var(--epdp-pink);
  text-align: center;
  transform: translateX(-50%);
}

/* Positions in % of the image, so the badge stays on the jewelry at any screen width */
.epdp-14k .epdp-badge {
  position: absolute;
  z-index: 2;
  top: 14.4%;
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
  pointer-events: none;
}

/* dotted line from the badge to the jewelry, drawn by pointBadge() */
.epdp-badge__line {
  position: absolute;
  z-index: 2;
  inset: 0;
  display: none;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.epdp-14k .epdp-badge__line {
  display: block;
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

[data-epdp-tone='yellow'] .epdp-badge__dot {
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
/* The material image gets shorter on narrower phones, the 14k copy does not: tighter lines and a
   lower position than the 375px design keep it under the jewelry (the necklace pendant hangs lowest) */
@media screen and (max-width: 749px) {
  .epdp-14k .epdp-gold {
    bottom: 6px;
    line-height: 15px;
  }
}

@media screen and (max-width: 749px) {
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

/* ---------- desktop ---------- */
@media screen and (min-width: 750px) {
  .epdp .crs-media .crs-created-block {
    display: none;
  }

  /* the gallery joins the theme's 2-column grid: material image on top, then square cells */
  .epdp-gallery,
  .epdp-gallery__track {
    display: contents;
  }

  .epdp-gallery__item {
    order: 2;
    aspect-ratio: 1;
  }

  /* the desktop design starts the photos with gallery-03, then 04, 02, 01 */
  .epdp-gallery__item--gallery-03 {
    order: 1;
  }

  .epdp-gallery__item--main {
    order: 0;
    grid-row: 1;
    grid-column: 1 / -1;
    aspect-ratio: 714 / 470;
  }

  /* desktop shows the photos only */
  .epdp-gallery__arrow,
  .epdp-thumbs,
  .epdp-gallery__item--video {
    display: none;
  }

  .epdp-gallery__zoom {
    display: flex;
  }

  .epdp-gallery__item--control .epdp-gallery__media {
    object-fit: cover;
  }

  .epdp-tagline {
    top: 24px;
    bottom: auto;
  }

  .epdp-14k .epdp-tagline {
    display: flex;
  }

  /* as in the desktop design (714 × 470): under the jewelry, the badge just above it */
  .epdp-14k .epdp-gold {
    bottom: 25.6%;
  }

  .epdp-14k .epdp-badge {
    top: 33.8%;
    right: auto;
    left: 61.1%;
  }
}

/* Tablet: the material image is only 200-280px tall. The collection kit moves under it instead of
   covering the jewelry, and 14k is laid out as on mobile: the badge at the top right, above the jewelry,
   replaces the tagline, and the gold copy sits under the jewelry */
@media screen and (min-width: 750px) and (max-width: 989px) {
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

  .epdp-14k .epdp-tagline {
    display: none;
  }

  .epdp-14k .epdp-badge {
    top: 14.4%;
    right: 0;
    left: auto;
  }

  .epdp-14k .epdp-gold {
    bottom: 8px;
    max-width: calc(100% - 24px);
    line-height: 15px;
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
`,o=`<svg width="17" height="15" viewBox="0 0 17.2 15.2" fill="none" xmlns="http://www.w3.org/2000/svg"><path transform="matrix(1 0 0 -1 0 15.2)" d="M12.4802 14.6C10.6873 14.6 9.16621 13.3156 8.60001 11.5256C8.03386 13.3156 6.5127 14.6 4.71984 14.6C2.44456 14.6 0.615845 12.5351 0.600077 9.98804C0.57133 5.33521 8.60001 0.6 8.60001 0.6C8.60001 0.6 16.5711 5.33521 16.5999 9.98804C16.6157 12.5351 14.7555 14.6 12.4802 14.6Z" stroke="#A72561" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
`,s=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Frame 1321314197">
<path id="Vector" d="M9.91872 13.7591L12.4853 16.3644L17.082 11.6985M13.5 3.5L4.5 7.293V11.9039C4.5 17.8711 8.05725 23.245 13.5 25.5C18.9427 23.245 22.5 17.8711 22.5 11.9039V7.293L13.5 3.5Z" stroke-width="1.2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" stroke="#A72561"/>
</g>
</svg>
`,c=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Frame 1321314198">
<path id="path600" d="M19.0928 4.5C16.7396 4.5 14.7432 6.24314 14 8.67238C13.2569 6.24314 11.2604 4.5 8.90729 4.5C5.92098 4.5 3.5208 7.30233 3.5001 10.7591C3.46237 17.0736 14 23.5 14 23.5C14 23.5 24.4621 17.0736 24.4999 10.7591C24.5206 7.30233 22.079 4.5 19.0928 4.5Z" stroke-width="1.2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" stroke="#A72561"/>
</g>
</svg>
`,l=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/stone-ashes.webp`,u=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/stone-hair.webp`,d=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/stone-flowers.webp`,f=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/stone-fabric.webp`,p=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/banner-package.webp`,m=`
  <div class="epdp-tagline">${o}Handcrafted to keep someone you love close</div>
  <div class="epdp-gold"></div>
  <div class="epdp-badge">
    <span class="epdp-badge__dot"></span><span class="epdp-badge__text"></span>
  </div>
  <svg class="epdp-badge__line" aria-hidden="true">
    <line stroke="#A72561" stroke-dasharray="2.07" stroke-dashoffset="1.03"></line>
    <circle r="2.67" fill="#A72561"></circle><circle r="1.5" fill="#fff"></circle>
  </svg>
`,h=e=>`
  <div class="epdp-trust">
    <div class="epdp-trust__card"><img src="${e}" alt="" width="28" height="28"><span>Handcrafted <br>in USA</span></div>
    <div class="epdp-trust__card">${s}<span>4-stage Quality Inspection</span></div>
    <div class="epdp-trust__card">${c}<span>Lifetime <br>Warranty</span></div>
  </div>
`,g=`
  <div class="epdp-stones">
    <h2 class="epdp-title">Your stone will be uniquely yours</h2>
    <p class="epdp-stones__sub">These are representative examples. Natural inclusions create variations in color and texture.</p>
    <ul class="epdp-stones__list">
      ${[[`Ashes`,l],[`Hair/Fur`,u],[`Flowers`,d],[`Fabric`,f]].map(([e,t])=>`<li><img src="${t}" alt="${e} stone example"><span>${e}</span></li>`).join(``)}
    </ul>
  </div>
`,_=`
  <div class="epdp-banner">
    <img src="${p}" alt="" width="105" height="91">
    <p>Your inclusion is irreplaceable. We treat it that way.</p>
  </div>
`,v=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/desktop-01-sterling-silver.webp`,y=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/desktop-02-gold.webp`,b=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/desktop-03-rose-gold.webp`,x=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/desktop-04-14k-yellow-gold.webp`,ee=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/desktop-05-14k-rose-gold.webp`,te=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/desktop-06-14k-white-gold.webp`,ne=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/gallery-01.webp`,re=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/gallery-02.webp`,ie=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/gallery-03.webp`,ae=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/gallery-04.webp`,oe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/mobile-01-sterling-silver.webp`,se=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/mobile-02-gold.webp`,ce=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/mobile-03-rose-gold.webp`,le=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/mobile-04-14k-yellow-gold.webp`,ue=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/mobile-05-14k-rose-gold.webp`,S=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/mobile-06-14k-white-gold.webp`,C=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/thumb-gallery-01.webp`,w=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/thumb-gallery-02.webp`,T=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/thumb-gallery-03.webp`,E=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/thumb-gallery-04.webp`,D=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/thumb-video.webp`,O=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/video-poster.webp`,k=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/video.mp4`,A=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/desktop-01-sterling-silver.webp`,j=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/desktop-02-gold.webp`,M=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/desktop-03-rose-gold.webp`,N=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/desktop-04-14k-yellow-gold.webp`,P=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/desktop-05-14k-rose-gold.webp`,F=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/desktop-06-14k-white-gold.webp`,I=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/gallery-01.webp`,L=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/gallery-02.webp`,R=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/gallery-03.webp`,z=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/gallery-04.webp`,B=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/mobile-01-sterling-silver.webp`,V=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/mobile-02-gold.webp`,H=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/mobile-03-rose-gold.webp`,U=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/mobile-04-14k-yellow-gold.webp`,de=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/mobile-05-14k-rose-gold.webp`,fe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/mobile-06-14k-white-gold.webp`,pe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/thumb-gallery-01.webp`,me=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/thumb-gallery-02.webp`,he=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/thumb-gallery-03.webp`,ge=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/thumb-gallery-04.webp`,_e=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/thumb-video.webp`,ve=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/video-poster.webp`,ye=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/video.mp4`,be=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/desktop-01-sterling-silver.webp`,xe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/desktop-02-gold.webp`,Se=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/desktop-03-rose-gold.webp`,Ce=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/desktop-04-14k-yellow-gold.webp`,we=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/desktop-05-14k-rose-gold.webp`,Te=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/desktop-06-14k-white-gold.webp`,Ee=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/gallery-01.webp`,De=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/gallery-02.webp`,Oe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/gallery-03.webp`,ke=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/gallery-04.webp`,Ae=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/mobile-01-sterling-silver.webp`,je=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/mobile-02-gold.webp`,Me=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/mobile-03-rose-gold.webp`,Ne=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/mobile-04-14k-yellow-gold.webp`,Pe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/mobile-05-14k-rose-gold.webp`,Fe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/mobile-06-14k-white-gold.webp`,Ie=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/thumb-gallery-01.webp`,Le=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/thumb-gallery-02.webp`,Re=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/thumb-gallery-03.webp`,ze=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/thumb-gallery-04.webp`,Be=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/thumb-video.webp`,Ve=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/video-poster.webp`,He=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/video.mp4`,Ue=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/desktop-01-sterling-silver.webp`,We=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/desktop-02-gold.webp`,Ge=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/desktop-03-rose-gold.webp`,Ke=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/desktop-04-14k-yellow-gold.webp`,qe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/desktop-05-14k-rose-gold.webp`,W=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/desktop-06-14k-white-gold.webp`,Je=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/gallery-01.webp`,Ye=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/gallery-02.webp`,Xe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/gallery-03.webp`,Ze=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/gallery-04.webp`,Qe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/mobile-01-sterling-silver.webp`,$e=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/mobile-02-gold.webp`,et=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/mobile-03-rose-gold.webp`,tt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/mobile-04-14k-yellow-gold.webp`,nt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/mobile-05-14k-rose-gold.webp`,rt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/mobile-06-14k-white-gold.webp`,it=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/thumb-gallery-01.webp`,at=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/thumb-gallery-02.webp`,ot=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/thumb-gallery-03.webp`,st=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/thumb-gallery-04.webp`,ct=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/thumb-video.webp`,lt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/video-poster.webp`,ut=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/video.mp4`,dt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/desktop-01-sterling-silver.webp`,ft=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/desktop-02-gold.webp`,pt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/desktop-03-rose-gold.webp`,mt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/desktop-04-14k-yellow-gold.webp`,ht=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/desktop-05-14k-rose-gold.webp`,gt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/desktop-06-14k-white-gold.webp`,_t=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/gallery-01.webp`,vt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/gallery-02.webp`,yt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/gallery-03.webp`,bt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/gallery-04.webp`,xt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/mobile-01-sterling-silver.webp`,St=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/mobile-02-gold.webp`,Ct=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/mobile-03-rose-gold.webp`,wt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/mobile-04-14k-yellow-gold.webp`,Tt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/mobile-05-14k-rose-gold.webp`,Et=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/mobile-06-14k-white-gold.webp`,Dt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/thumb-gallery-01.webp`,Ot=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/thumb-gallery-02.webp`,kt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/thumb-gallery-03.webp`,At=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/thumb-gallery-04.webp`,jt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/thumb-video.webp`,Mt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/video-poster.webp`,Nt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/video.mp4`,Pt=`<svg width="15" height="17" viewBox="0 0 15 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.93093 2.22981V14.7702L12.6216 8.5L1.93093 2.22981ZM0 1.40116C0 0.310471 1.23468 -0.360715 2.19976 0.205333L14.3034 7.30416C15.2322 7.84892 15.2322 9.15108 14.3034 9.69584L2.19976 16.7947C1.23468 17.3607 0 16.6895 0 15.5989V1.40116Z" fill-rule="evenodd" clip-rule="evenodd" fill="white"/></svg>
`,Ft=`<svg width="12.5" height="17" viewBox="0 0 12.5 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 16V1M11.5 16V1" stroke-width="2" stroke-linecap="round" stroke="white"/></svg>
`,G={"7539709214894":`marquise-gem-eternity-band`,"7994383564974":`small-oval-necklace`,"7538281676974":`classic-oval-ring`,"7539715440814":`double-heart-ring`,"7511314923694":`teardrop-rope-ring`},K=[`gallery-04`,`gallery-03`,`video`,`gallery-02`,`gallery-01`],q=Object.assign({"../media/gallery/classic-oval-ring/desktop-01-sterling-silver.webp":v,"../media/gallery/classic-oval-ring/desktop-02-gold.webp":y,"../media/gallery/classic-oval-ring/desktop-03-rose-gold.webp":b,"../media/gallery/classic-oval-ring/desktop-04-14k-yellow-gold.webp":x,"../media/gallery/classic-oval-ring/desktop-05-14k-rose-gold.webp":ee,"../media/gallery/classic-oval-ring/desktop-06-14k-white-gold.webp":te,"../media/gallery/classic-oval-ring/gallery-01.webp":ne,"../media/gallery/classic-oval-ring/gallery-02.webp":re,"../media/gallery/classic-oval-ring/gallery-03.webp":ie,"../media/gallery/classic-oval-ring/gallery-04.webp":ae,"../media/gallery/classic-oval-ring/mobile-01-sterling-silver.webp":oe,"../media/gallery/classic-oval-ring/mobile-02-gold.webp":se,"../media/gallery/classic-oval-ring/mobile-03-rose-gold.webp":ce,"../media/gallery/classic-oval-ring/mobile-04-14k-yellow-gold.webp":le,"../media/gallery/classic-oval-ring/mobile-05-14k-rose-gold.webp":ue,"../media/gallery/classic-oval-ring/mobile-06-14k-white-gold.webp":S,"../media/gallery/classic-oval-ring/thumb-gallery-01.webp":C,"../media/gallery/classic-oval-ring/thumb-gallery-02.webp":w,"../media/gallery/classic-oval-ring/thumb-gallery-03.webp":T,"../media/gallery/classic-oval-ring/thumb-gallery-04.webp":E,"../media/gallery/classic-oval-ring/thumb-video.webp":D,"../media/gallery/classic-oval-ring/video-poster.webp":O,"../media/gallery/classic-oval-ring/video.mp4":k,"../media/gallery/double-heart-ring/desktop-01-sterling-silver.webp":A,"../media/gallery/double-heart-ring/desktop-02-gold.webp":j,"../media/gallery/double-heart-ring/desktop-03-rose-gold.webp":M,"../media/gallery/double-heart-ring/desktop-04-14k-yellow-gold.webp":N,"../media/gallery/double-heart-ring/desktop-05-14k-rose-gold.webp":P,"../media/gallery/double-heart-ring/desktop-06-14k-white-gold.webp":F,"../media/gallery/double-heart-ring/gallery-01.webp":I,"../media/gallery/double-heart-ring/gallery-02.webp":L,"../media/gallery/double-heart-ring/gallery-03.webp":R,"../media/gallery/double-heart-ring/gallery-04.webp":z,"../media/gallery/double-heart-ring/mobile-01-sterling-silver.webp":B,"../media/gallery/double-heart-ring/mobile-02-gold.webp":V,"../media/gallery/double-heart-ring/mobile-03-rose-gold.webp":H,"../media/gallery/double-heart-ring/mobile-04-14k-yellow-gold.webp":U,"../media/gallery/double-heart-ring/mobile-05-14k-rose-gold.webp":de,"../media/gallery/double-heart-ring/mobile-06-14k-white-gold.webp":fe,"../media/gallery/double-heart-ring/thumb-gallery-01.webp":pe,"../media/gallery/double-heart-ring/thumb-gallery-02.webp":me,"../media/gallery/double-heart-ring/thumb-gallery-03.webp":he,"../media/gallery/double-heart-ring/thumb-gallery-04.webp":ge,"../media/gallery/double-heart-ring/thumb-video.webp":_e,"../media/gallery/double-heart-ring/video-poster.webp":ve,"../media/gallery/double-heart-ring/video.mp4":ye,"../media/gallery/marquise-gem-eternity-band/desktop-01-sterling-silver.webp":be,"../media/gallery/marquise-gem-eternity-band/desktop-02-gold.webp":xe,"../media/gallery/marquise-gem-eternity-band/desktop-03-rose-gold.webp":Se,"../media/gallery/marquise-gem-eternity-band/desktop-04-14k-yellow-gold.webp":Ce,"../media/gallery/marquise-gem-eternity-band/desktop-05-14k-rose-gold.webp":we,"../media/gallery/marquise-gem-eternity-band/desktop-06-14k-white-gold.webp":Te,"../media/gallery/marquise-gem-eternity-band/gallery-01.webp":Ee,"../media/gallery/marquise-gem-eternity-band/gallery-02.webp":De,"../media/gallery/marquise-gem-eternity-band/gallery-03.webp":Oe,"../media/gallery/marquise-gem-eternity-band/gallery-04.webp":ke,"../media/gallery/marquise-gem-eternity-band/mobile-01-sterling-silver.webp":Ae,"../media/gallery/marquise-gem-eternity-band/mobile-02-gold.webp":je,"../media/gallery/marquise-gem-eternity-band/mobile-03-rose-gold.webp":Me,"../media/gallery/marquise-gem-eternity-band/mobile-04-14k-yellow-gold.webp":Ne,"../media/gallery/marquise-gem-eternity-band/mobile-05-14k-rose-gold.webp":Pe,"../media/gallery/marquise-gem-eternity-band/mobile-06-14k-white-gold.webp":Fe,"../media/gallery/marquise-gem-eternity-band/thumb-gallery-01.webp":Ie,"../media/gallery/marquise-gem-eternity-band/thumb-gallery-02.webp":Le,"../media/gallery/marquise-gem-eternity-band/thumb-gallery-03.webp":Re,"../media/gallery/marquise-gem-eternity-band/thumb-gallery-04.webp":ze,"../media/gallery/marquise-gem-eternity-band/thumb-video.webp":Be,"../media/gallery/marquise-gem-eternity-band/video-poster.webp":Ve,"../media/gallery/marquise-gem-eternity-band/video.mp4":He,"../media/gallery/small-oval-necklace/desktop-01-sterling-silver.webp":Ue,"../media/gallery/small-oval-necklace/desktop-02-gold.webp":We,"../media/gallery/small-oval-necklace/desktop-03-rose-gold.webp":Ge,"../media/gallery/small-oval-necklace/desktop-04-14k-yellow-gold.webp":Ke,"../media/gallery/small-oval-necklace/desktop-05-14k-rose-gold.webp":qe,"../media/gallery/small-oval-necklace/desktop-06-14k-white-gold.webp":W,"../media/gallery/small-oval-necklace/gallery-01.webp":Je,"../media/gallery/small-oval-necklace/gallery-02.webp":Ye,"../media/gallery/small-oval-necklace/gallery-03.webp":Xe,"../media/gallery/small-oval-necklace/gallery-04.webp":Ze,"../media/gallery/small-oval-necklace/mobile-01-sterling-silver.webp":Qe,"../media/gallery/small-oval-necklace/mobile-02-gold.webp":$e,"../media/gallery/small-oval-necklace/mobile-03-rose-gold.webp":et,"../media/gallery/small-oval-necklace/mobile-04-14k-yellow-gold.webp":tt,"../media/gallery/small-oval-necklace/mobile-05-14k-rose-gold.webp":nt,"../media/gallery/small-oval-necklace/mobile-06-14k-white-gold.webp":rt,"../media/gallery/small-oval-necklace/thumb-gallery-01.webp":it,"../media/gallery/small-oval-necklace/thumb-gallery-02.webp":at,"../media/gallery/small-oval-necklace/thumb-gallery-03.webp":ot,"../media/gallery/small-oval-necklace/thumb-gallery-04.webp":st,"../media/gallery/small-oval-necklace/thumb-video.webp":ct,"../media/gallery/small-oval-necklace/video-poster.webp":lt,"../media/gallery/small-oval-necklace/video.mp4":ut,"../media/gallery/teardrop-rope-ring/desktop-01-sterling-silver.webp":dt,"../media/gallery/teardrop-rope-ring/desktop-02-gold.webp":ft,"../media/gallery/teardrop-rope-ring/desktop-03-rose-gold.webp":pt,"../media/gallery/teardrop-rope-ring/desktop-04-14k-yellow-gold.webp":mt,"../media/gallery/teardrop-rope-ring/desktop-05-14k-rose-gold.webp":ht,"../media/gallery/teardrop-rope-ring/desktop-06-14k-white-gold.webp":gt,"../media/gallery/teardrop-rope-ring/gallery-01.webp":_t,"../media/gallery/teardrop-rope-ring/gallery-02.webp":vt,"../media/gallery/teardrop-rope-ring/gallery-03.webp":yt,"../media/gallery/teardrop-rope-ring/gallery-04.webp":bt,"../media/gallery/teardrop-rope-ring/mobile-01-sterling-silver.webp":xt,"../media/gallery/teardrop-rope-ring/mobile-02-gold.webp":St,"../media/gallery/teardrop-rope-ring/mobile-03-rose-gold.webp":Ct,"../media/gallery/teardrop-rope-ring/mobile-04-14k-yellow-gold.webp":wt,"../media/gallery/teardrop-rope-ring/mobile-05-14k-rose-gold.webp":Tt,"../media/gallery/teardrop-rope-ring/mobile-06-14k-white-gold.webp":Et,"../media/gallery/teardrop-rope-ring/thumb-gallery-01.webp":Dt,"../media/gallery/teardrop-rope-ring/thumb-gallery-02.webp":Ot,"../media/gallery/teardrop-rope-ring/thumb-gallery-03.webp":kt,"../media/gallery/teardrop-rope-ring/thumb-gallery-04.webp":At,"../media/gallery/teardrop-rope-ring/thumb-video.webp":jt,"../media/gallery/teardrop-rope-ring/video-poster.webp":Mt,"../media/gallery/teardrop-rope-ring/video.mp4":Nt}),It={"small-oval-necklace":{mobile:[52,55.2],desktop:[51.5,55.5]},"classic-oval-ring":{mobile:[53,44.2],desktop:[52.5,44.5]},"double-heart-ring":{mobile:[57,48.1],desktop:[56,48]},"marquise-gem-eternity-band":{mobile:[53.5,51.6],desktop:[53,52.5]},"teardrop-rope-ring":{mobile:[53.5,44.8],desktop:[53,45]}},J=``,Y=e=>q[`../media/gallery/${J}/${e}`],X=(e,t)=>{let n=t.toLowerCase().replace(` filled`,``).replace(/ /g,`-`);for(let[t,r]of Object.entries(q)){let[,i,a,o]=t.match(/gallery\/([^/]+)\/(mobile|desktop)-\d\d-(.+)\.webp$/)||[];if(i===J&&a===e&&o===n)return r}},Lt=(e,t)=>e===`video`?`<video class="epdp-gallery__media" src="${Y(`video.mp4`)}" poster="${Y(`video-poster.webp`)}" muted loop playsinline preload="none"></video>`:`<img class="epdp-gallery__media" src="${Y(`${e}.webp`)}" alt="" width="1200" height="1200" loading="lazy">
      ${t&&`<span class="epdp-gallery__zoom" aria-hidden="true">${t}</span>`}`,Rt=e=>e===`video`?`<button type="button" class="epdp-thumbs__item epdp-thumbs__item--video" aria-label="Show video">
        <img src="${Y(`thumb-video.webp`)}" alt="" width="52" height="52">
        <span class="epdp-thumbs__play">${Pt}</span><span class="epdp-thumbs__pause">${Ft}</span>
      </button>`:`<button type="button" class="epdp-thumbs__item" aria-label="Show photo">
        <img src="${Y(`thumb-${e}.webp`)}" alt="" width="52" height="52">
      </button>`,zt=(e,t)=>`
  <div class="epdp-gallery__item epdp-gallery__item--control">
    <img class="epdp-gallery__media" src="${e.src}" srcset="${e.srcset}" sizes="(min-width: 750px) 360px, 100vw" data-full="${e.src}"
      alt="${e.alt.trim().replace(/"/g,`&quot;`)}" width="${e.getAttribute(`width`)}" height="${e.getAttribute(`height`)}" loading="lazy">
    ${t&&`<span class="epdp-gallery__zoom" aria-hidden="true">${t}</span>`}
  </div>`,Bt=e=>{let t=new URL(e.src);return t.searchParams.set(`width`,`120`),`
    <button type="button" class="epdp-thumbs__item" aria-label="Show photo">
      <img src="${t}" alt="" width="52" height="52" loading="lazy">
    </button>`};function Vt(t,n){J=t;let r=X(`mobile`,n),a=X(`desktop`,n);if(!r||!a)throw Error(`No gallery image for "${n}"`);let o=document.querySelector(`.crs-media slider-component[id^="GalleryViewer"]`),s=o.querySelector(`.crs-gallery__arrow`).innerHTML,c=o.querySelector(`.product__media-icon .svg-wrapper`)?.innerHTML.trim()??``,l=[...o.querySelectorAll(`.product__media-list > li img`)].slice(-2);o.querySelector(`.product__media-list`).insertAdjacentHTML(`afterend`,`
    <div class="epdp-gallery">
      <div class="epdp-gallery__track">
        <div class="epdp-gallery__item epdp-gallery__item--main">
          <picture>
            <source media="(min-width: 750px)" srcset="${a}">
            <img class="epdp-gallery__media" src="${r}" alt="" fetchpriority="high">
          </picture>
          ${m}
        </div>
        ${K.map(e=>`<div class="epdp-gallery__item epdp-gallery__item--${e}">${Lt(e,c)}</div>`).join(``)}
        ${l.map(e=>zt(e,c)).join(``)}
      </div>
      <button type="button" class="epdp-gallery__arrow epdp-gallery__arrow--prev" aria-label="Previous slide">${s}</button>
      <button type="button" class="epdp-gallery__arrow epdp-gallery__arrow--next" aria-label="Next slide">${s}</button>
    </div>`),document.querySelector(`.crs-media .thumbnail-slider`).insertAdjacentHTML(`afterend`,`
    <div class="epdp-thumbs">
      <button type="button" class="epdp-thumbs__item epdp-thumbs__item--active" aria-label="Show product">
        <img class="epdp-thumbs__main" src="${r}" alt="" width="52" height="52">
      </button>
      ${K.map(Rt).join(``)}
      ${l.map(Bt).join(``)}
    </div>`);let u=document.querySelector(`.epdp-gallery__item--main`),d=new ResizeObserver(Q);d.observe(u),d.observe(u.querySelector(`.epdp-badge`)),u.querySelector(`img`).addEventListener(`load`,Q);let f=document.querySelector(`.epdp-gallery__track`),p=document.querySelectorAll(`.epdp-thumbs__item`),h=p.length,g=0,_=e=>f.scrollTo({left:(e+h)%h*f.clientWidth,behavior:`smooth`}),v=document.querySelector(`.epdp-thumbs`);f.addEventListener(`scroll`,()=>{let e=Math.round(f.scrollLeft/f.clientWidth);if(e===g)return;g=e,p.forEach((e,t)=>e.classList.toggle(`epdp-thumbs__item--active`,t===g));let t=p[g];v.scrollTo({left:t.offsetLeft-(v.clientWidth-t.offsetWidth)/2,behavior:`smooth`})}),p.forEach((t,n)=>t.addEventListener(`click`,()=>{_(n),e(`exp_pdp_image_carousel`,String(n+1),`click`,`Product gallery`)})),document.querySelector(`.epdp-gallery__arrow--prev`).addEventListener(`click`,()=>{_(g-1),e(`exp_pdp_arrow`,`Left`,`click`,`Product gallery`)}),document.querySelector(`.epdp-gallery__arrow--next`).addEventListener(`click`,()=>{_(g+1),e(`exp_pdp_arrow`,`Right`,`click`,`Product gallery`)});let y=f.querySelector(`video`);i(y,`exp_pdp_video_view`,`Product gallery`,`Video`);let b=!1;new IntersectionObserver(([e])=>{b=e.isIntersecting,b?y.play().catch(()=>{}):y.pause()},{threshold:.6}).observe(y),document.body.addEventListener(`modalClosed`,()=>setTimeout(()=>{b&&y.play().catch(()=>{})})),y.addEventListener(`click`,()=>y.paused?y.play().catch(()=>{}):y.pause());let x=document.querySelector(`.epdp-thumbs__item--video`);y.addEventListener(`play`,()=>x.classList.add(`epdp-thumbs__item--playing`)),y.addEventListener(`pause`,()=>x.classList.remove(`epdp-thumbs__item--playing`)),f.querySelectorAll(`.epdp-gallery__item`).forEach((t,n)=>{t.setAttribute(`data-media-id`,`epdp-${n}`),!t.classList.contains(`epdp-gallery__item--video`)&&t.addEventListener(`click`,()=>{e(`exp_pdp_gallery_zoom`,String(Z().indexOf(t)+1),`click`,`Product gallery`),Ht(t)})})}var Z=()=>[...document.querySelectorAll(`.epdp-gallery__item`)].filter(e=>e.offsetWidth).sort((e,t)=>Number(getComputedStyle(e).order)-Number(getComputedStyle(t).order));function Ht(e){let t=document.querySelector(`product-modal.product-media-modal`);t&&(t.querySelector(`.product-media-modal__content`).innerHTML=Z().filter(e=>!e.classList.contains(`epdp-gallery__item--video`)).map(e=>{let t=e.querySelector(`.epdp-gallery__media`);return`<img class="global-media-settings global-media-settings--no-shadow" data-media-id="${e.dataset.mediaId}"
        src="${t.dataset.full||t.currentSrc||t.src}" alt="${t.alt.replace(/"/g,`&quot;`)}"
        width="${t.getAttribute(`width`)||t.naturalWidth||1200}" height="${t.getAttribute(`height`)||t.naturalHeight||1200}">`}).join(``),t.show(e),Ut(t))}function Ut(e){let t=e.querySelector(`.product-media-modal__content`),n=t?.querySelector(`.active`);if(!t||!n)return;let r=document.querySelector(`.crs-sticky`)?.getBoundingClientRect(),i=Math.max(t.getBoundingClientRect().top,0),a=r&&r.height&&r.top<innerHeight?r.top:innerHeight,o=n.getBoundingClientRect();t.scrollTop+=o.top+o.height/2-(i+a)/2}function Q(){let e=document.querySelector(`.epdp-gallery__item--main`),t=e?.querySelector(`img`),n=e?.querySelector(`.epdp-badge__dot`);if(!e||!t?.naturalWidth||!n?.offsetWidth)return;let[r,i]=It[J][matchMedia(`(min-width: 750px)`).matches?`desktop`:`mobile`],a=e.getBoundingClientRect(),o=Math.max(a.width/t.naturalWidth,a.height/t.naturalHeight),s=a.width/2+(r/100-.5)*t.naturalWidth*o,c=a.height/2+(i/100-.5)*t.naturalHeight*o,l=n.getBoundingClientRect(),u=l.left+l.width/2-a.left,d=l.top+l.height/2-a.top,f=Math.hypot(s-u,c-d),p=l.width/2+4,m=e.querySelector(`.epdp-badge__line line`);m.setAttribute(`x1`,String(u+(s-u)/f*p)),m.setAttribute(`y1`,String(d+(c-d)/f*p)),m.setAttribute(`x2`,String(s)),m.setAttribute(`y2`,String(c)),e.querySelectorAll(`.epdp-badge__line circle`).forEach(e=>{e.setAttribute(`cx`,String(s)),e.setAttribute(`cy`,String(c))})}function Wt(e){let t=document.querySelector(`.epdp-gallery__item--main img`),n=X(`mobile`,e),r=X(`desktop`,e);!n||!r||t.getAttribute(`src`)===n||(t.src=n,document.querySelector(`.epdp-thumbs__main`).src=n,document.querySelector(`.epdp-gallery__item--main source`).setAttribute(`srcset`,r),document.querySelector(`.epdp-gallery__track`).scrollTo({left:0,behavior:`smooth`}))}n({name:`Improving Product Clarity and Purchase Confidence`,dev:``}),r(`exp_pdp`);var $=()=>document.getElementById(`epdp-antiflicker`)?.remove(),Gt=`Made with 58.3% pure gold. Our premium, heirloom-quality option for lasting everyday wear.`,Kt={white:`Bright, cool-toned finish.`,yellow:`Classic warm gold tone.`,rose:`Soft, warm blush tone.`};new class{constructor(){this.init()}async init(){document.readyState===`loading`&&await Promise.race([t(`.crs-info .crs-details + *`),t(`footer.footer`),new Promise(e=>document.addEventListener(`DOMContentLoaded`,e,{once:!0}))]);let e=(await t(`.crs-info input[name="product-id"]`)).value;if(!G[e]||document.body.classList.contains(`epdp`)){$();return}try{Vt(G[e],this.material()),this.addBlocks()}catch{document.querySelectorAll(`.epdp-gallery, .epdp-thumbs, .epdp-trust, .epdp-stones, .epdp-banner`).forEach(e=>e.remove()),$();return}document.body.classList.add(`epdp`),this.addStyles(),$(),this.track(),this.watchVariant(),this.recommendations(),this.reviews()}addStyles(){let e=document.createElement(`style`);e.textContent=a,document.head.appendChild(e)}material(){return document.querySelector(`.crs-info input[name^="Material"]:checked`).value}addBlocks(){let e=document.querySelector(`.crs-info`),t=e.querySelector(`.crs-trust`),n=e.querySelector(`.crs-help`),r=e.querySelector(`.crs-details`);t.insertAdjacentHTML(`afterend`,h(t.querySelector(`img`).src)),n.insertAdjacentHTML(`afterend`,g),r.insertAdjacentHTML(`afterend`,_),n.childNodes.forEach(e=>{e.nodeType===Node.TEXT_NODE&&(e.textContent=e.textContent.replace(`❤️`,``))});let i=e.querySelector(`.crs-created-block`);i&&document.querySelector(`.crs-media`).prepend(i)}track(){i(`.epdp-trust`,`exp_pdp_trust_view`,`Product info`,`Trust badges`),i(`.epdp-stones`,`exp_pdp_stones_view`,`Product info`,`Your stone will be uniquely yours`),i(`.epdp-banner`,`exp_pdp_banner_view`,`Product info`,`Your inclusion is irreplaceable`)}watchVariant(){let e=document.querySelector(`.crs-info`),t=()=>{this.renameSize(),this.materialState()};t(),new MutationObserver(t).observe(e,{childList:!0}),document.addEventListener(`change`,e=>{e.target.name?.startsWith(`Material`)&&this.materialState()})}renameSize(){document.querySelectorAll(`.crs-info variant-selects .crs-opt-head__label`).forEach(e=>{let t=e.firstChild;t.textContent.trim()===`Size:`&&(t.textContent=`Ring size: `)})}materialState(){let e=this.material();Wt(e);let t=e.match(/^14k (white|yellow|rose)/i)?.[1].toLowerCase();document.body.classList.toggle(`epdp-14k`,!!t),document.body.dataset.epdpTone=t||``,t&&(document.querySelector(`.epdp-gold`).textContent=`${Gt} ${Kt[t]}`,document.querySelector(`.epdp-badge__text`).textContent=e.replace(/^14k/i,`14k Solid`),Q())}reviews(){document.body.classList.add(`epdp-reviews-short`),document.addEventListener(`click`,e=>{!document.body.classList.contains(`epdp-reviews-short`)||!e.target.closest(`#reviews .fera-reviews-showMore-btn`)||(document.body.classList.remove(`epdp-reviews-short`),matchMedia(`(max-width: 749px)`).matches&&e.stopPropagation())},!0)}async recommendations(){(await t(`product-recommendations .grid__item a[href^="/products/rush-fee"]`)).closest(`.grid__item`).classList.add(`epdp-hidden`)}}})();