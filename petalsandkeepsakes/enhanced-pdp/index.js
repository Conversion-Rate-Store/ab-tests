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

.epdp-gallery--single .epdp-gallery__arrow,
.epdp-thumbs.epdp-thumbs--single {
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

.epdp-14k .epdp-gallery__item--one-image .epdp-badge,
.epdp-14k .epdp-gallery__item--one-image .epdp-badge__line {
  display: none;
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

  /* the first products' desktop design starts the photos with gallery-03, then 04, 02, 01 */
  .epdp-gallery--legacy .epdp-gallery__item--gallery-03 {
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

/* Desktop: above and under large jewelry, set per product by mainStyle() */
@media screen and (min-width: 990px) {
  .epdp-14k .epdp-badge {
    top: var(--epdp-badge-top, 33.8%);
  }

  .epdp-14k [style*='--epdp-copy-top'] .epdp-gold {
    top: var(--epdp-copy-top);
    bottom: auto;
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
    <p>Your keepsake is irreplaceable. We treat it that way.</p>
  </div>
`,v=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/annie-ring/desktop-01-sterling-silver.webp`,y=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/annie-ring/desktop-04-14k-yellow-gold.webp`,b=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/annie-ring/desktop-05-14k-rose-gold.webp`,x=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/annie-ring/desktop-06-14k-white-gold.webp`,ee=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/annie-ring/mobile-01-sterling-silver.webp`,te=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/annie-ring/mobile-04-14k-yellow-gold.webp`,ne=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/annie-ring/mobile-05-14k-rose-gold.webp`,re=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/annie-ring/mobile-06-14k-white-gold.webp`,ie=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/black-memorial-band/desktop-01-default.webp`,ae=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/black-memorial-band/gallery-01.webp`,oe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/black-memorial-band/gallery-02.webp`,se=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/black-memorial-band/gallery-03.webp`,ce=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/black-memorial-band/gallery-04.webp`,le=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/black-memorial-band/gallery-05.webp`,ue=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/black-memorial-band/gallery-06.webp`,S=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/black-memorial-band/mobile-01-default.webp`,C=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/black-memorial-band/thumb-gallery-01.webp`,w=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/black-memorial-band/thumb-gallery-02.webp`,T=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/black-memorial-band/thumb-gallery-03.webp`,E=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/black-memorial-band/thumb-gallery-04.webp`,D=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/black-memorial-band/thumb-gallery-05.webp`,O=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/black-memorial-band/thumb-gallery-06.webp`,k=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/butterfly-necklace/desktop-01-sterling-silver.webp`,A=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/butterfly-necklace/desktop-02-gold.webp`,j=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/butterfly-necklace/desktop-03-rose-gold.webp`,M=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/butterfly-necklace/desktop-04-14k-yellow-gold.webp`,N=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/butterfly-necklace/desktop-05-14k-rose-gold.webp`,P=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/butterfly-necklace/desktop-06-14k-white-gold.webp`,F=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/butterfly-necklace/gallery-01.webp`,I=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/butterfly-necklace/gallery-02.webp`,L=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/butterfly-necklace/mobile-01-sterling-silver.webp`,R=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/butterfly-necklace/mobile-02-gold.webp`,z=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/butterfly-necklace/mobile-03-rose-gold.webp`,B=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/butterfly-necklace/mobile-04-14k-yellow-gold.webp`,V=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/butterfly-necklace/mobile-05-14k-rose-gold.webp`,H=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/butterfly-necklace/mobile-06-14k-white-gold.webp`,U=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/butterfly-necklace/thumb-gallery-01.webp`,de=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/butterfly-necklace/thumb-gallery-02.webp`,fe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/desktop-01-sterling-silver.webp`,pe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/desktop-02-gold.webp`,me=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/desktop-03-rose-gold.webp`,he=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/desktop-04-14k-yellow-gold.webp`,ge=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/desktop-05-14k-rose-gold.webp`,_e=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/desktop-06-14k-white-gold.webp`,ve=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/gallery-01.webp`,ye=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/gallery-02.webp`,be=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/gallery-03.webp`,xe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/gallery-04.webp`,Se=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/mobile-01-sterling-silver.webp`,Ce=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/mobile-02-gold.webp`,we=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/mobile-03-rose-gold.webp`,Te=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/mobile-04-14k-yellow-gold.webp`,Ee=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/mobile-05-14k-rose-gold.webp`,De=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/mobile-06-14k-white-gold.webp`,Oe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/thumb-gallery-01.webp`,ke=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/thumb-gallery-02.webp`,Ae=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/thumb-gallery-03.webp`,je=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/thumb-gallery-04.webp`,Me=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/thumb-video.webp`,Ne=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/video-poster.webp`,Pe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-oval-ring/video.mp4`,Fe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-teardrop-necklace/desktop-01-sterling-silver.webp`,Ie=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-teardrop-necklace/desktop-02-gold.webp`,Le=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-teardrop-necklace/desktop-03-rose-gold.webp`,Re=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-teardrop-necklace/desktop-04-14k-yellow-gold.webp`,ze=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-teardrop-necklace/desktop-05-14k-rose-gold.webp`,Be=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-teardrop-necklace/desktop-06-14k-white-gold.webp`,Ve=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-teardrop-necklace/gallery-01.webp`,He=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-teardrop-necklace/gallery-02.webp`,Ue=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-teardrop-necklace/mobile-01-sterling-silver.webp`,We=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-teardrop-necklace/mobile-02-gold.webp`,Ge=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-teardrop-necklace/mobile-03-rose-gold.webp`,Ke=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-teardrop-necklace/mobile-04-14k-yellow-gold.webp`,qe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-teardrop-necklace/mobile-05-14k-rose-gold.webp`,Je=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-teardrop-necklace/mobile-06-14k-white-gold.webp`,Ye=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-teardrop-necklace/thumb-gallery-01.webp`,Xe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/classic-teardrop-necklace/thumb-gallery-02.webp`,Ze=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/cushion-halo-ring/desktop-01-sterling-silver.webp`,Qe=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/cushion-halo-ring/desktop-04-14k-yellow-gold.webp`,$e=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/cushion-halo-ring/desktop-05-14k-rose-gold.webp`,et=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/cushion-halo-ring/desktop-06-14k-white-gold.webp`,tt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/cushion-halo-ring/gallery-01.webp`,nt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/cushion-halo-ring/mobile-01-sterling-silver.webp`,rt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/cushion-halo-ring/mobile-04-14k-yellow-gold.webp`,it=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/cushion-halo-ring/mobile-05-14k-rose-gold.webp`,at=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/cushion-halo-ring/mobile-06-14k-white-gold.webp`,ot=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/cushion-halo-ring/thumb-gallery-01.webp`,st=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-heart-necklace/desktop-01-sterling-silver.webp`,ct=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-heart-necklace/desktop-02-gold.webp`,lt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-heart-necklace/desktop-03-rose-gold.webp`,ut=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-heart-necklace/desktop-04-14k-yellow-gold.webp`,dt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-heart-necklace/desktop-05-14k-rose-gold.webp`,ft=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-heart-necklace/desktop-06-14k-white-gold.webp`,pt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-heart-necklace/mobile-01-sterling-silver.webp`,mt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-heart-necklace/mobile-02-gold.webp`,ht=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-heart-necklace/mobile-03-rose-gold.webp`,gt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-heart-necklace/mobile-04-14k-yellow-gold.webp`,_t=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-heart-necklace/mobile-05-14k-rose-gold.webp`,vt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-heart-necklace/mobile-06-14k-white-gold.webp`,yt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-round-bracelet/desktop-01-sterling-silver.webp`,bt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-round-bracelet/desktop-02-gold.webp`,xt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-round-bracelet/desktop-03-rose-gold.webp`,St=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-round-bracelet/desktop-04-14k-yellow-gold.webp`,Ct=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-round-bracelet/desktop-05-14k-rose-gold.webp`,wt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-round-bracelet/desktop-06-14k-white-gold.webp`,Tt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-round-bracelet/gallery-01.webp`,Et=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-round-bracelet/mobile-01-sterling-silver.webp`,Dt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-round-bracelet/mobile-02-gold.webp`,Ot=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-round-bracelet/mobile-03-rose-gold.webp`,kt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-round-bracelet/mobile-04-14k-yellow-gold.webp`,At=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-round-bracelet/mobile-05-14k-rose-gold.webp`,jt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-round-bracelet/mobile-06-14k-white-gold.webp`,Mt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/dainty-round-bracelet/thumb-gallery-01.webp`,Nt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/desktop-01-sterling-silver.webp`,Pt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/desktop-02-gold.webp`,Ft=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/desktop-03-rose-gold.webp`,It=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/desktop-04-14k-yellow-gold.webp`,Lt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/desktop-05-14k-rose-gold.webp`,Rt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/desktop-06-14k-white-gold.webp`,zt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/gallery-01.webp`,Bt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/gallery-02.webp`,Vt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/gallery-03.webp`,Ht=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/gallery-04.webp`,Ut=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/mobile-01-sterling-silver.webp`,Wt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/mobile-02-gold.webp`,Gt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/mobile-03-rose-gold.webp`,Kt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/mobile-04-14k-yellow-gold.webp`,qt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/mobile-05-14k-rose-gold.webp`,Jt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/mobile-06-14k-white-gold.webp`,Yt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/thumb-gallery-01.webp`,Xt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/thumb-gallery-02.webp`,Zt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/thumb-gallery-03.webp`,Qt=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/thumb-gallery-04.webp`,$t=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/thumb-video.webp`,en=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/video-poster.webp`,tn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring/video.mp4`,nn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/desktop-01-sterling-silver.webp`,rn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/desktop-04-14k-yellow-gold.webp`,an=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/desktop-05-14k-rose-gold.webp`,on=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/desktop-06-14k-white-gold.webp`,sn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/gallery-01.webp`,cn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/gallery-02.webp`,ln=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/gallery-03.webp`,un=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/gallery-04.webp`,dn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/gallery-05.webp`,fn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/mobile-01-sterling-silver.webp`,pn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/mobile-04-14k-yellow-gold.webp`,mn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/mobile-05-14k-rose-gold.webp`,hn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/mobile-06-14k-white-gold.webp`,gn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/thumb-gallery-01.webp`,_n=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/thumb-gallery-02.webp`,vn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/thumb-gallery-03.webp`,yn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/thumb-gallery-04.webp`,bn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-heart-ring-v2/thumb-gallery-05.webp`,xn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/desktop-01-sterling-silver.webp`,Sn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/desktop-02-gold.webp`,Cn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/desktop-03-rose-gold.webp`,wn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/desktop-04-14k-yellow-gold.webp`,Tn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/desktop-05-14k-rose-gold.webp`,En=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/desktop-06-14k-white-gold.webp`,Dn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/gallery-01.webp`,On=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/gallery-02.webp`,kn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/gallery-03.webp`,An=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/mobile-01-sterling-silver.webp`,jn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/mobile-02-gold.webp`,Mn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/mobile-03-rose-gold.webp`,Nn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/mobile-04-14k-yellow-gold.webp`,Pn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/mobile-05-14k-rose-gold.webp`,Fn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/mobile-06-14k-white-gold.webp`,In=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/thumb-gallery-01.webp`,Ln=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/thumb-gallery-02.webp`,Rn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/double-rope-band-ring/thumb-gallery-03.webp`,zn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/elegant-oval-halo-ring/desktop-01-default.webp`,Bn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/elegant-oval-halo-ring/gallery-01.webp`,Vn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/elegant-oval-halo-ring/mobile-01-default.webp`,Hn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/elegant-oval-halo-ring/thumb-gallery-01.webp`,Un=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/eternity-heart-band/desktop-01-sterling-silver.webp`,Wn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/eternity-heart-band/desktop-02-gold.webp`,Gn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/eternity-heart-band/desktop-03-rose-gold.webp`,Kn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/eternity-heart-band/desktop-04-14k-yellow-gold.webp`,qn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/eternity-heart-band/desktop-05-14k-rose-gold.webp`,Jn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/eternity-heart-band/desktop-06-14k-white-gold.webp`,Yn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/eternity-heart-band/gallery-01.webp`,Xn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/eternity-heart-band/gallery-02.webp`,Zn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/eternity-heart-band/mobile-01-sterling-silver.webp`,Qn=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/eternity-heart-band/mobile-02-gold.webp`,$n=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/eternity-heart-band/mobile-03-rose-gold.webp`,er=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/eternity-heart-band/mobile-04-14k-yellow-gold.webp`,tr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/eternity-heart-band/mobile-05-14k-rose-gold.webp`,nr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/eternity-heart-band/mobile-06-14k-white-gold.webp`,rr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/eternity-heart-band/thumb-gallery-01.webp`,ir=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/eternity-heart-band/thumb-gallery-02.webp`,ar=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/horizontal-oval-ring/desktop-01-sterling-silver.webp`,or=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/horizontal-oval-ring/desktop-02-gold.webp`,sr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/horizontal-oval-ring/desktop-03-rose-gold.webp`,cr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/horizontal-oval-ring/desktop-04-14k-yellow-gold.webp`,lr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/horizontal-oval-ring/desktop-05-14k-rose-gold.webp`,ur=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/horizontal-oval-ring/desktop-06-14k-white-gold.webp`,dr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/horizontal-oval-ring/gallery-01.webp`,fr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/horizontal-oval-ring/mobile-01-sterling-silver.webp`,pr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/horizontal-oval-ring/mobile-02-gold.webp`,mr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/horizontal-oval-ring/mobile-03-rose-gold.webp`,hr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/horizontal-oval-ring/mobile-04-14k-yellow-gold.webp`,gr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/horizontal-oval-ring/mobile-05-14k-rose-gold.webp`,_r=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/horizontal-oval-ring/mobile-06-14k-white-gold.webp`,vr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/horizontal-oval-ring/thumb-gallery-01.webp`,yr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-oval-necklace/desktop-01-sterling-silver.webp`,br=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-oval-necklace/desktop-02-gold.webp`,xr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-oval-necklace/desktop-03-rose-gold.webp`,Sr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-oval-necklace/desktop-04-14k-yellow-gold.webp`,Cr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-oval-necklace/desktop-05-14k-rose-gold.webp`,wr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-oval-necklace/desktop-06-14k-white-gold.webp`,Tr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-oval-necklace/gallery-01.webp`,Er=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-oval-necklace/gallery-02.webp`,Dr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-oval-necklace/mobile-01-sterling-silver.webp`,Or=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-oval-necklace/mobile-02-gold.webp`,kr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-oval-necklace/mobile-03-rose-gold.webp`,Ar=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-oval-necklace/mobile-04-14k-yellow-gold.webp`,jr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-oval-necklace/mobile-05-14k-rose-gold.webp`,Mr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-oval-necklace/mobile-06-14k-white-gold.webp`,Nr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-oval-necklace/thumb-gallery-01.webp`,Pr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-oval-necklace/thumb-gallery-02.webp`,Fr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-round-necklace/desktop-01-sterling-silver.webp`,Ir=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-round-necklace/desktop-02-gold.webp`,Lr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-round-necklace/desktop-03-rose-gold.webp`,Rr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-round-necklace/desktop-04-14k-yellow-gold.webp`,zr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-round-necklace/desktop-05-14k-rose-gold.webp`,Br=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-round-necklace/desktop-06-14k-white-gold.webp`,Vr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-round-necklace/gallery-01.webp`,Hr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-round-necklace/mobile-01-sterling-silver.webp`,Ur=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-round-necklace/mobile-02-gold.webp`,Wr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-round-necklace/mobile-03-rose-gold.webp`,Gr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-round-necklace/mobile-04-14k-yellow-gold.webp`,Kr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-round-necklace/mobile-05-14k-rose-gold.webp`,qr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-round-necklace/mobile-06-14k-white-gold.webp`,Jr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/large-round-necklace/thumb-gallery-01.webp`,Yr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/lauren-ring/desktop-01-sterling-silver.webp`,Xr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/lauren-ring/desktop-04-14k-yellow-gold.webp`,Zr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/lauren-ring/desktop-05-14k-rose-gold.webp`,Qr=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/lauren-ring/desktop-06-14k-white-gold.webp`,$r=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/lauren-ring/mobile-01-sterling-silver.webp`,ei=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/lauren-ring/mobile-04-14k-yellow-gold.webp`,ti=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/lauren-ring/mobile-05-14k-rose-gold.webp`,ni=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/lauren-ring/mobile-06-14k-white-gold.webp`,ri=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/mallori-ring/desktop-01-sterling-silver.webp`,ii=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/mallori-ring/desktop-04-14k-yellow-gold.webp`,ai=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/mallori-ring/desktop-05-14k-rose-gold.webp`,oi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/mallori-ring/desktop-06-14k-white-gold.webp`,si=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/mallori-ring/mobile-01-sterling-silver.webp`,ci=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/mallori-ring/mobile-04-14k-yellow-gold.webp`,li=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/mallori-ring/mobile-05-14k-rose-gold.webp`,ui=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/mallori-ring/mobile-06-14k-white-gold.webp`,di=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-eternity-band/desktop-01-sterling-silver.webp`,fi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-eternity-band/desktop-02-gold.webp`,pi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-eternity-band/desktop-03-rose-gold.webp`,mi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-eternity-band/desktop-04-14k-yellow-gold.webp`,hi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-eternity-band/desktop-05-14k-rose-gold.webp`,gi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-eternity-band/desktop-06-14k-white-gold.webp`,_i=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-eternity-band/gallery-01.webp`,vi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-eternity-band/gallery-02.webp`,yi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-eternity-band/mobile-01-sterling-silver.webp`,bi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-eternity-band/mobile-02-gold.webp`,xi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-eternity-band/mobile-03-rose-gold.webp`,Si=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-eternity-band/mobile-04-14k-yellow-gold.webp`,Ci=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-eternity-band/mobile-05-14k-rose-gold.webp`,wi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-eternity-band/mobile-06-14k-white-gold.webp`,Ti=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-eternity-band/thumb-gallery-01.webp`,Ei=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-eternity-band/thumb-gallery-02.webp`,Di=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/desktop-01-sterling-silver.webp`,Oi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/desktop-02-gold.webp`,ki=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/desktop-03-rose-gold.webp`,Ai=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/desktop-04-14k-yellow-gold.webp`,ji=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/desktop-05-14k-rose-gold.webp`,Mi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/desktop-06-14k-white-gold.webp`,Ni=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/gallery-01.webp`,Pi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/gallery-02.webp`,Fi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/gallery-03.webp`,Ii=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/gallery-04.webp`,W=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/gallery-05.webp`,Li=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/gallery-06.webp`,Ri=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-01-sterling-silver.webp`,zi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-02-gold.webp`,Bi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-03-rose-gold.webp`,Vi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-04-14k-yellow-gold.webp`,Hi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-05-14k-rose-gold.webp`,Ui=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-06-14k-white-gold.webp`,Wi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-gallery-01.webp`,Gi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-gallery-02.webp`,Ki=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-gallery-03.webp`,qi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-gallery-04.webp`,Ji=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-gallery-05.webp`,Yi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-gallery-06.webp`,Xi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/desktop-01-sterling-silver.webp`,Zi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/desktop-02-gold.webp`,Qi=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/desktop-03-rose-gold.webp`,$i=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/desktop-04-14k-yellow-gold.webp`,ea=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/desktop-05-14k-rose-gold.webp`,ta=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/desktop-06-14k-white-gold.webp`,na=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/gallery-01.webp`,ra=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/gallery-02.webp`,ia=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/gallery-03.webp`,aa=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/gallery-04.webp`,oa=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/mobile-01-sterling-silver.webp`,sa=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/mobile-02-gold.webp`,ca=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/mobile-03-rose-gold.webp`,la=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/mobile-04-14k-yellow-gold.webp`,ua=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/mobile-05-14k-rose-gold.webp`,da=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/mobile-06-14k-white-gold.webp`,fa=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/thumb-gallery-01.webp`,pa=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/thumb-gallery-02.webp`,ma=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/thumb-gallery-03.webp`,ha=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/thumb-gallery-04.webp`,ga=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/thumb-video.webp`,_a=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/video-poster.webp`,va=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/marquise-gem-eternity-band/video.mp4`,ya=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/mens-bar-bracelet/desktop-01-default.webp`,ba=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/mens-bar-bracelet/mobile-01-default.webp`,xa=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/nature-ivy-ring/desktop-01-sterling-silver.webp`,Sa=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/nature-ivy-ring/desktop-02-gold.webp`,Ca=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/nature-ivy-ring/desktop-03-rose-gold.webp`,wa=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/nature-ivy-ring/desktop-04-14k-yellow-gold.webp`,Ta=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/nature-ivy-ring/desktop-05-14k-rose-gold.webp`,Ea=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/nature-ivy-ring/desktop-06-14k-white-gold.webp`,Da=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/nature-ivy-ring/gallery-01.webp`,Oa=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/nature-ivy-ring/gallery-02.webp`,ka=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/nature-ivy-ring/mobile-01-sterling-silver.webp`,Aa=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/nature-ivy-ring/mobile-02-gold.webp`,ja=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/nature-ivy-ring/mobile-03-rose-gold.webp`,Ma=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/nature-ivy-ring/mobile-04-14k-yellow-gold.webp`,Na=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/nature-ivy-ring/mobile-05-14k-rose-gold.webp`,Pa=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/nature-ivy-ring/mobile-06-14k-white-gold.webp`,Fa=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/nature-ivy-ring/thumb-gallery-01.webp`,Ia=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/nature-ivy-ring/thumb-gallery-02.webp`,La=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/desktop-01-sterling-silver.webp`,Ra=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/desktop-02-gold.webp`,za=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/desktop-03-rose-gold.webp`,Ba=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/desktop-04-14k-yellow-gold.webp`,Va=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/desktop-05-14k-rose-gold.webp`,Ha=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/desktop-06-14k-white-gold.webp`,Ua=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/gallery-01.webp`,Wa=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/gallery-02.webp`,Ga=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/gallery-03.webp`,Ka=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/gallery-04.webp`,qa=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/mobile-01-sterling-silver.webp`,Ja=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/mobile-02-gold.webp`,Ya=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/mobile-03-rose-gold.webp`,Xa=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/mobile-04-14k-yellow-gold.webp`,Za=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/mobile-05-14k-rose-gold.webp`,Qa=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/mobile-06-14k-white-gold.webp`,$a=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/thumb-gallery-01.webp`,eo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/thumb-gallery-02.webp`,to=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/thumb-gallery-03.webp`,no=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-marquise-gem-ring/thumb-gallery-04.webp`,ro=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/desktop-01-sterling-silver.webp`,io=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/desktop-02-gold.webp`,ao=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/desktop-03-rose-gold.webp`,oo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/desktop-04-14k-yellow-gold.webp`,so=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/desktop-05-14k-rose-gold.webp`,co=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/desktop-06-14k-white-gold.webp`,lo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/gallery-01.webp`,uo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/gallery-02.webp`,fo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/gallery-03.webp`,po=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/mobile-01-sterling-silver.webp`,mo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/mobile-02-gold.webp`,ho=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/mobile-03-rose-gold.webp`,go=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/mobile-04-14k-yellow-gold.webp`,_o=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/mobile-05-14k-rose-gold.webp`,vo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/mobile-06-14k-white-gold.webp`,yo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/thumb-gallery-01.webp`,bo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/thumb-gallery-02.webp`,xo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/oval-rope-ring/thumb-gallery-03.webp`,So=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/paw-print-keepsake-necklace/desktop-01-sterling-silver.webp`,Co=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/paw-print-keepsake-necklace/desktop-02-gold.webp`,wo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/paw-print-keepsake-necklace/desktop-03-rose-gold.webp`,To=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/paw-print-keepsake-necklace/desktop-04-14k-yellow-gold.webp`,Eo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/paw-print-keepsake-necklace/desktop-05-14k-rose-gold.webp`,Do=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/paw-print-keepsake-necklace/desktop-06-14k-white-gold.webp`,Oo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/paw-print-keepsake-necklace/gallery-01.webp`,ko=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/paw-print-keepsake-necklace/gallery-02.webp`,Ao=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/paw-print-keepsake-necklace/mobile-01-sterling-silver.webp`,jo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/paw-print-keepsake-necklace/mobile-02-gold.webp`,Mo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/paw-print-keepsake-necklace/mobile-03-rose-gold.webp`,No=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/paw-print-keepsake-necklace/mobile-04-14k-yellow-gold.webp`,Po=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/paw-print-keepsake-necklace/mobile-05-14k-rose-gold.webp`,Fo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/paw-print-keepsake-necklace/mobile-06-14k-white-gold.webp`,Io=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/paw-print-keepsake-necklace/thumb-gallery-01.webp`,Lo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/paw-print-keepsake-necklace/thumb-gallery-02.webp`,Ro=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/simple-thin-ring/desktop-01-sterling-silver.webp`,zo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/simple-thin-ring/desktop-02-gold.webp`,Bo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/simple-thin-ring/desktop-03-rose-gold.webp`,Vo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/simple-thin-ring/desktop-04-14k-yellow-gold.webp`,Ho=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/simple-thin-ring/desktop-05-14k-rose-gold.webp`,Uo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/simple-thin-ring/desktop-06-14k-white-gold.webp`,Wo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/simple-thin-ring/gallery-01.webp`,Go=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/simple-thin-ring/mobile-01-sterling-silver.webp`,Ko=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/simple-thin-ring/mobile-02-gold.webp`,qo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/simple-thin-ring/mobile-03-rose-gold.webp`,Jo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/simple-thin-ring/mobile-04-14k-yellow-gold.webp`,Yo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/simple-thin-ring/mobile-05-14k-rose-gold.webp`,Xo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/simple-thin-ring/mobile-06-14k-white-gold.webp`,Zo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/simple-thin-ring/thumb-gallery-01.webp`,Qo=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/desktop-01-sterling-silver.webp`,$o=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/desktop-02-gold.webp`,es=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/desktop-03-rose-gold.webp`,ts=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/desktop-04-14k-yellow-gold.webp`,ns=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/desktop-05-14k-rose-gold.webp`,rs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/desktop-06-14k-white-gold.webp`,is=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/gallery-01.webp`,as=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/gallery-02.webp`,os=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/gallery-03.webp`,ss=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/gallery-04.webp`,cs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/mobile-01-sterling-silver.webp`,ls=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/mobile-02-gold.webp`,us=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/mobile-03-rose-gold.webp`,ds=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/mobile-04-14k-yellow-gold.webp`,fs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/mobile-05-14k-rose-gold.webp`,ps=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/mobile-06-14k-white-gold.webp`,ms=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/thumb-gallery-01.webp`,hs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/thumb-gallery-02.webp`,gs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/thumb-gallery-03.webp`,_s=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/thumb-gallery-04.webp`,vs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/thumb-video.webp`,ys=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/video-poster.webp`,bs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/small-oval-necklace/video.mp4`,xs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/split-stone-cushion-halo-ring/desktop-01-default.webp`,Ss=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/split-stone-cushion-halo-ring/gallery-01.webp`,Cs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/split-stone-cushion-halo-ring/mobile-01-default.webp`,ws=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/split-stone-cushion-halo-ring/thumb-gallery-01.webp`,Ts=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-gemstone-ring/desktop-01-sterling-silver.webp`,Es=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-gemstone-ring/desktop-04-14k-yellow-gold.webp`,Ds=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-gemstone-ring/desktop-05-14k-rose-gold.webp`,Os=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-gemstone-ring/desktop-06-14k-white-gold.webp`,ks=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-gemstone-ring/gallery-01.webp`,As=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-gemstone-ring/gallery-02.webp`,js=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-gemstone-ring/mobile-01-sterling-silver.webp`,Ms=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-gemstone-ring/mobile-04-14k-yellow-gold.webp`,Ns=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-gemstone-ring/mobile-05-14k-rose-gold.webp`,Ps=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-gemstone-ring/mobile-06-14k-white-gold.webp`,Fs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-gemstone-ring/thumb-gallery-01.webp`,Is=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-gemstone-ring/thumb-gallery-02.webp`,Ls=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/desktop-01-sterling-silver.webp`,Rs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/desktop-02-gold.webp`,zs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/desktop-03-rose-gold.webp`,Bs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/desktop-04-14k-yellow-gold.webp`,Vs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/desktop-05-14k-rose-gold.webp`,Hs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/desktop-06-14k-white-gold.webp`,Us=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/gallery-01.webp`,Ws=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/gallery-02.webp`,Gs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/gallery-03.webp`,Ks=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/gallery-04.webp`,qs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/mobile-01-sterling-silver.webp`,Js=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/mobile-02-gold.webp`,Ys=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/mobile-03-rose-gold.webp`,Xs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/mobile-04-14k-yellow-gold.webp`,Zs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/mobile-05-14k-rose-gold.webp`,Qs=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/mobile-06-14k-white-gold.webp`,$s=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/thumb-gallery-01.webp`,ec=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/thumb-gallery-02.webp`,tc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/thumb-gallery-03.webp`,nc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/thumb-gallery-04.webp`,rc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/thumb-video.webp`,ic=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/video-poster.webp`,ac=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/teardrop-rope-ring/video.mp4`,oc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/valentina-ring/desktop-01-sterling-silver.webp`,sc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/valentina-ring/desktop-04-14k-yellow-gold.webp`,cc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/valentina-ring/desktop-05-14k-rose-gold.webp`,lc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/valentina-ring/desktop-06-14k-white-gold.webp`,uc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/valentina-ring/gallery-01.webp`,dc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/valentina-ring/mobile-01-sterling-silver.webp`,fc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/valentina-ring/mobile-04-14k-yellow-gold.webp`,pc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/valentina-ring/mobile-05-14k-rose-gold.webp`,mc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/valentina-ring/mobile-06-14k-white-gold.webp`,hc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/valentina-ring/thumb-gallery-01.webp`,gc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/vinnie-necklace/desktop-01-sterling-silver.webp`,_c=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/vinnie-necklace/desktop-04-14k-yellow-gold.webp`,vc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/vinnie-necklace/desktop-05-14k-rose-gold.webp`,yc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/vinnie-necklace/desktop-06-14k-white-gold.webp`,bc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/vinnie-necklace/mobile-01-sterling-silver.webp`,xc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/vinnie-necklace/mobile-04-14k-yellow-gold.webp`,Sc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/vinnie-necklace/mobile-05-14k-rose-gold.webp`,Cc=`https://cdn-ab.conversionrate.store/ab-media/petalsandkeepsakes/enhanced-pdp/gallery/vinnie-necklace/mobile-06-14k-white-gold.webp`,wc=`<svg width="15" height="17" viewBox="0 0 15 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.93093 2.22981V14.7702L12.6216 8.5L1.93093 2.22981ZM0 1.40116C0 0.310471 1.23468 -0.360715 2.19976 0.205333L14.3034 7.30416C15.2322 7.84892 15.2322 9.15108 14.3034 9.69584L2.19976 16.7947C1.23468 17.3607 0 16.6895 0 15.5989V1.40116Z" fill-rule="evenodd" clip-rule="evenodd" fill="white"/></svg>
`,Tc=`<svg width="12.5" height="17" viewBox="0 0 12.5 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 16V1M11.5 16V1" stroke-width="2" stroke-linecap="round" stroke="white"/></svg>
`,Ec=[`gallery-04`,`gallery-03`,`video`,`gallery-02`,`gallery-01`],G=Object.assign({"../media/gallery/annie-ring/desktop-01-sterling-silver.webp":v,"../media/gallery/annie-ring/desktop-04-14k-yellow-gold.webp":y,"../media/gallery/annie-ring/desktop-05-14k-rose-gold.webp":b,"../media/gallery/annie-ring/desktop-06-14k-white-gold.webp":x,"../media/gallery/annie-ring/mobile-01-sterling-silver.webp":ee,"../media/gallery/annie-ring/mobile-04-14k-yellow-gold.webp":te,"../media/gallery/annie-ring/mobile-05-14k-rose-gold.webp":ne,"../media/gallery/annie-ring/mobile-06-14k-white-gold.webp":re,"../media/gallery/black-memorial-band/desktop-01-default.webp":ie,"../media/gallery/black-memorial-band/gallery-01.webp":ae,"../media/gallery/black-memorial-band/gallery-02.webp":oe,"../media/gallery/black-memorial-band/gallery-03.webp":se,"../media/gallery/black-memorial-band/gallery-04.webp":ce,"../media/gallery/black-memorial-band/gallery-05.webp":le,"../media/gallery/black-memorial-band/gallery-06.webp":ue,"../media/gallery/black-memorial-band/mobile-01-default.webp":S,"../media/gallery/black-memorial-band/thumb-gallery-01.webp":C,"../media/gallery/black-memorial-band/thumb-gallery-02.webp":w,"../media/gallery/black-memorial-band/thumb-gallery-03.webp":T,"../media/gallery/black-memorial-band/thumb-gallery-04.webp":E,"../media/gallery/black-memorial-band/thumb-gallery-05.webp":D,"../media/gallery/black-memorial-band/thumb-gallery-06.webp":O,"../media/gallery/butterfly-necklace/desktop-01-sterling-silver.webp":k,"../media/gallery/butterfly-necklace/desktop-02-gold.webp":A,"../media/gallery/butterfly-necklace/desktop-03-rose-gold.webp":j,"../media/gallery/butterfly-necklace/desktop-04-14k-yellow-gold.webp":M,"../media/gallery/butterfly-necklace/desktop-05-14k-rose-gold.webp":N,"../media/gallery/butterfly-necklace/desktop-06-14k-white-gold.webp":P,"../media/gallery/butterfly-necklace/gallery-01.webp":F,"../media/gallery/butterfly-necklace/gallery-02.webp":I,"../media/gallery/butterfly-necklace/mobile-01-sterling-silver.webp":L,"../media/gallery/butterfly-necklace/mobile-02-gold.webp":R,"../media/gallery/butterfly-necklace/mobile-03-rose-gold.webp":z,"../media/gallery/butterfly-necklace/mobile-04-14k-yellow-gold.webp":B,"../media/gallery/butterfly-necklace/mobile-05-14k-rose-gold.webp":V,"../media/gallery/butterfly-necklace/mobile-06-14k-white-gold.webp":H,"../media/gallery/butterfly-necklace/thumb-gallery-01.webp":U,"../media/gallery/butterfly-necklace/thumb-gallery-02.webp":de,"../media/gallery/classic-oval-ring/desktop-01-sterling-silver.webp":fe,"../media/gallery/classic-oval-ring/desktop-02-gold.webp":pe,"../media/gallery/classic-oval-ring/desktop-03-rose-gold.webp":me,"../media/gallery/classic-oval-ring/desktop-04-14k-yellow-gold.webp":he,"../media/gallery/classic-oval-ring/desktop-05-14k-rose-gold.webp":ge,"../media/gallery/classic-oval-ring/desktop-06-14k-white-gold.webp":_e,"../media/gallery/classic-oval-ring/gallery-01.webp":ve,"../media/gallery/classic-oval-ring/gallery-02.webp":ye,"../media/gallery/classic-oval-ring/gallery-03.webp":be,"../media/gallery/classic-oval-ring/gallery-04.webp":xe,"../media/gallery/classic-oval-ring/mobile-01-sterling-silver.webp":Se,"../media/gallery/classic-oval-ring/mobile-02-gold.webp":Ce,"../media/gallery/classic-oval-ring/mobile-03-rose-gold.webp":we,"../media/gallery/classic-oval-ring/mobile-04-14k-yellow-gold.webp":Te,"../media/gallery/classic-oval-ring/mobile-05-14k-rose-gold.webp":Ee,"../media/gallery/classic-oval-ring/mobile-06-14k-white-gold.webp":De,"../media/gallery/classic-oval-ring/thumb-gallery-01.webp":Oe,"../media/gallery/classic-oval-ring/thumb-gallery-02.webp":ke,"../media/gallery/classic-oval-ring/thumb-gallery-03.webp":Ae,"../media/gallery/classic-oval-ring/thumb-gallery-04.webp":je,"../media/gallery/classic-oval-ring/thumb-video.webp":Me,"../media/gallery/classic-oval-ring/video-poster.webp":Ne,"../media/gallery/classic-oval-ring/video.mp4":Pe,"../media/gallery/classic-teardrop-necklace/desktop-01-sterling-silver.webp":Fe,"../media/gallery/classic-teardrop-necklace/desktop-02-gold.webp":Ie,"../media/gallery/classic-teardrop-necklace/desktop-03-rose-gold.webp":Le,"../media/gallery/classic-teardrop-necklace/desktop-04-14k-yellow-gold.webp":Re,"../media/gallery/classic-teardrop-necklace/desktop-05-14k-rose-gold.webp":ze,"../media/gallery/classic-teardrop-necklace/desktop-06-14k-white-gold.webp":Be,"../media/gallery/classic-teardrop-necklace/gallery-01.webp":Ve,"../media/gallery/classic-teardrop-necklace/gallery-02.webp":He,"../media/gallery/classic-teardrop-necklace/mobile-01-sterling-silver.webp":Ue,"../media/gallery/classic-teardrop-necklace/mobile-02-gold.webp":We,"../media/gallery/classic-teardrop-necklace/mobile-03-rose-gold.webp":Ge,"../media/gallery/classic-teardrop-necklace/mobile-04-14k-yellow-gold.webp":Ke,"../media/gallery/classic-teardrop-necklace/mobile-05-14k-rose-gold.webp":qe,"../media/gallery/classic-teardrop-necklace/mobile-06-14k-white-gold.webp":Je,"../media/gallery/classic-teardrop-necklace/thumb-gallery-01.webp":Ye,"../media/gallery/classic-teardrop-necklace/thumb-gallery-02.webp":Xe,"../media/gallery/cushion-halo-ring/desktop-01-sterling-silver.webp":Ze,"../media/gallery/cushion-halo-ring/desktop-04-14k-yellow-gold.webp":Qe,"../media/gallery/cushion-halo-ring/desktop-05-14k-rose-gold.webp":$e,"../media/gallery/cushion-halo-ring/desktop-06-14k-white-gold.webp":et,"../media/gallery/cushion-halo-ring/gallery-01.webp":tt,"../media/gallery/cushion-halo-ring/mobile-01-sterling-silver.webp":nt,"../media/gallery/cushion-halo-ring/mobile-04-14k-yellow-gold.webp":rt,"../media/gallery/cushion-halo-ring/mobile-05-14k-rose-gold.webp":it,"../media/gallery/cushion-halo-ring/mobile-06-14k-white-gold.webp":at,"../media/gallery/cushion-halo-ring/thumb-gallery-01.webp":ot,"../media/gallery/dainty-heart-necklace/desktop-01-sterling-silver.webp":st,"../media/gallery/dainty-heart-necklace/desktop-02-gold.webp":ct,"../media/gallery/dainty-heart-necklace/desktop-03-rose-gold.webp":lt,"../media/gallery/dainty-heart-necklace/desktop-04-14k-yellow-gold.webp":ut,"../media/gallery/dainty-heart-necklace/desktop-05-14k-rose-gold.webp":dt,"../media/gallery/dainty-heart-necklace/desktop-06-14k-white-gold.webp":ft,"../media/gallery/dainty-heart-necklace/mobile-01-sterling-silver.webp":pt,"../media/gallery/dainty-heart-necklace/mobile-02-gold.webp":mt,"../media/gallery/dainty-heart-necklace/mobile-03-rose-gold.webp":ht,"../media/gallery/dainty-heart-necklace/mobile-04-14k-yellow-gold.webp":gt,"../media/gallery/dainty-heart-necklace/mobile-05-14k-rose-gold.webp":_t,"../media/gallery/dainty-heart-necklace/mobile-06-14k-white-gold.webp":vt,"../media/gallery/dainty-round-bracelet/desktop-01-sterling-silver.webp":yt,"../media/gallery/dainty-round-bracelet/desktop-02-gold.webp":bt,"../media/gallery/dainty-round-bracelet/desktop-03-rose-gold.webp":xt,"../media/gallery/dainty-round-bracelet/desktop-04-14k-yellow-gold.webp":St,"../media/gallery/dainty-round-bracelet/desktop-05-14k-rose-gold.webp":Ct,"../media/gallery/dainty-round-bracelet/desktop-06-14k-white-gold.webp":wt,"../media/gallery/dainty-round-bracelet/gallery-01.webp":Tt,"../media/gallery/dainty-round-bracelet/mobile-01-sterling-silver.webp":Et,"../media/gallery/dainty-round-bracelet/mobile-02-gold.webp":Dt,"../media/gallery/dainty-round-bracelet/mobile-03-rose-gold.webp":Ot,"../media/gallery/dainty-round-bracelet/mobile-04-14k-yellow-gold.webp":kt,"../media/gallery/dainty-round-bracelet/mobile-05-14k-rose-gold.webp":At,"../media/gallery/dainty-round-bracelet/mobile-06-14k-white-gold.webp":jt,"../media/gallery/dainty-round-bracelet/thumb-gallery-01.webp":Mt,"../media/gallery/double-heart-ring/desktop-01-sterling-silver.webp":Nt,"../media/gallery/double-heart-ring/desktop-02-gold.webp":Pt,"../media/gallery/double-heart-ring/desktop-03-rose-gold.webp":Ft,"../media/gallery/double-heart-ring/desktop-04-14k-yellow-gold.webp":It,"../media/gallery/double-heart-ring/desktop-05-14k-rose-gold.webp":Lt,"../media/gallery/double-heart-ring/desktop-06-14k-white-gold.webp":Rt,"../media/gallery/double-heart-ring/gallery-01.webp":zt,"../media/gallery/double-heart-ring/gallery-02.webp":Bt,"../media/gallery/double-heart-ring/gallery-03.webp":Vt,"../media/gallery/double-heart-ring/gallery-04.webp":Ht,"../media/gallery/double-heart-ring/mobile-01-sterling-silver.webp":Ut,"../media/gallery/double-heart-ring/mobile-02-gold.webp":Wt,"../media/gallery/double-heart-ring/mobile-03-rose-gold.webp":Gt,"../media/gallery/double-heart-ring/mobile-04-14k-yellow-gold.webp":Kt,"../media/gallery/double-heart-ring/mobile-05-14k-rose-gold.webp":qt,"../media/gallery/double-heart-ring/mobile-06-14k-white-gold.webp":Jt,"../media/gallery/double-heart-ring/thumb-gallery-01.webp":Yt,"../media/gallery/double-heart-ring/thumb-gallery-02.webp":Xt,"../media/gallery/double-heart-ring/thumb-gallery-03.webp":Zt,"../media/gallery/double-heart-ring/thumb-gallery-04.webp":Qt,"../media/gallery/double-heart-ring/thumb-video.webp":$t,"../media/gallery/double-heart-ring/video-poster.webp":en,"../media/gallery/double-heart-ring/video.mp4":tn,"../media/gallery/double-heart-ring-v2/desktop-01-sterling-silver.webp":nn,"../media/gallery/double-heart-ring-v2/desktop-04-14k-yellow-gold.webp":rn,"../media/gallery/double-heart-ring-v2/desktop-05-14k-rose-gold.webp":an,"../media/gallery/double-heart-ring-v2/desktop-06-14k-white-gold.webp":on,"../media/gallery/double-heart-ring-v2/gallery-01.webp":sn,"../media/gallery/double-heart-ring-v2/gallery-02.webp":cn,"../media/gallery/double-heart-ring-v2/gallery-03.webp":ln,"../media/gallery/double-heart-ring-v2/gallery-04.webp":un,"../media/gallery/double-heart-ring-v2/gallery-05.webp":dn,"../media/gallery/double-heart-ring-v2/mobile-01-sterling-silver.webp":fn,"../media/gallery/double-heart-ring-v2/mobile-04-14k-yellow-gold.webp":pn,"../media/gallery/double-heart-ring-v2/mobile-05-14k-rose-gold.webp":mn,"../media/gallery/double-heart-ring-v2/mobile-06-14k-white-gold.webp":hn,"../media/gallery/double-heart-ring-v2/thumb-gallery-01.webp":gn,"../media/gallery/double-heart-ring-v2/thumb-gallery-02.webp":_n,"../media/gallery/double-heart-ring-v2/thumb-gallery-03.webp":vn,"../media/gallery/double-heart-ring-v2/thumb-gallery-04.webp":yn,"../media/gallery/double-heart-ring-v2/thumb-gallery-05.webp":bn,"../media/gallery/double-rope-band-ring/desktop-01-sterling-silver.webp":xn,"../media/gallery/double-rope-band-ring/desktop-02-gold.webp":Sn,"../media/gallery/double-rope-band-ring/desktop-03-rose-gold.webp":Cn,"../media/gallery/double-rope-band-ring/desktop-04-14k-yellow-gold.webp":wn,"../media/gallery/double-rope-band-ring/desktop-05-14k-rose-gold.webp":Tn,"../media/gallery/double-rope-band-ring/desktop-06-14k-white-gold.webp":En,"../media/gallery/double-rope-band-ring/gallery-01.webp":Dn,"../media/gallery/double-rope-band-ring/gallery-02.webp":On,"../media/gallery/double-rope-band-ring/gallery-03.webp":kn,"../media/gallery/double-rope-band-ring/mobile-01-sterling-silver.webp":An,"../media/gallery/double-rope-band-ring/mobile-02-gold.webp":jn,"../media/gallery/double-rope-band-ring/mobile-03-rose-gold.webp":Mn,"../media/gallery/double-rope-band-ring/mobile-04-14k-yellow-gold.webp":Nn,"../media/gallery/double-rope-band-ring/mobile-05-14k-rose-gold.webp":Pn,"../media/gallery/double-rope-band-ring/mobile-06-14k-white-gold.webp":Fn,"../media/gallery/double-rope-band-ring/thumb-gallery-01.webp":In,"../media/gallery/double-rope-band-ring/thumb-gallery-02.webp":Ln,"../media/gallery/double-rope-band-ring/thumb-gallery-03.webp":Rn,"../media/gallery/elegant-oval-halo-ring/desktop-01-default.webp":zn,"../media/gallery/elegant-oval-halo-ring/gallery-01.webp":Bn,"../media/gallery/elegant-oval-halo-ring/mobile-01-default.webp":Vn,"../media/gallery/elegant-oval-halo-ring/thumb-gallery-01.webp":Hn,"../media/gallery/eternity-heart-band/desktop-01-sterling-silver.webp":Un,"../media/gallery/eternity-heart-band/desktop-02-gold.webp":Wn,"../media/gallery/eternity-heart-band/desktop-03-rose-gold.webp":Gn,"../media/gallery/eternity-heart-band/desktop-04-14k-yellow-gold.webp":Kn,"../media/gallery/eternity-heart-band/desktop-05-14k-rose-gold.webp":qn,"../media/gallery/eternity-heart-band/desktop-06-14k-white-gold.webp":Jn,"../media/gallery/eternity-heart-band/gallery-01.webp":Yn,"../media/gallery/eternity-heart-band/gallery-02.webp":Xn,"../media/gallery/eternity-heart-band/mobile-01-sterling-silver.webp":Zn,"../media/gallery/eternity-heart-band/mobile-02-gold.webp":Qn,"../media/gallery/eternity-heart-band/mobile-03-rose-gold.webp":$n,"../media/gallery/eternity-heart-band/mobile-04-14k-yellow-gold.webp":er,"../media/gallery/eternity-heart-band/mobile-05-14k-rose-gold.webp":tr,"../media/gallery/eternity-heart-band/mobile-06-14k-white-gold.webp":nr,"../media/gallery/eternity-heart-band/thumb-gallery-01.webp":rr,"../media/gallery/eternity-heart-band/thumb-gallery-02.webp":ir,"../media/gallery/horizontal-oval-ring/desktop-01-sterling-silver.webp":ar,"../media/gallery/horizontal-oval-ring/desktop-02-gold.webp":or,"../media/gallery/horizontal-oval-ring/desktop-03-rose-gold.webp":sr,"../media/gallery/horizontal-oval-ring/desktop-04-14k-yellow-gold.webp":cr,"../media/gallery/horizontal-oval-ring/desktop-05-14k-rose-gold.webp":lr,"../media/gallery/horizontal-oval-ring/desktop-06-14k-white-gold.webp":ur,"../media/gallery/horizontal-oval-ring/gallery-01.webp":dr,"../media/gallery/horizontal-oval-ring/mobile-01-sterling-silver.webp":fr,"../media/gallery/horizontal-oval-ring/mobile-02-gold.webp":pr,"../media/gallery/horizontal-oval-ring/mobile-03-rose-gold.webp":mr,"../media/gallery/horizontal-oval-ring/mobile-04-14k-yellow-gold.webp":hr,"../media/gallery/horizontal-oval-ring/mobile-05-14k-rose-gold.webp":gr,"../media/gallery/horizontal-oval-ring/mobile-06-14k-white-gold.webp":_r,"../media/gallery/horizontal-oval-ring/thumb-gallery-01.webp":vr,"../media/gallery/large-oval-necklace/desktop-01-sterling-silver.webp":yr,"../media/gallery/large-oval-necklace/desktop-02-gold.webp":br,"../media/gallery/large-oval-necklace/desktop-03-rose-gold.webp":xr,"../media/gallery/large-oval-necklace/desktop-04-14k-yellow-gold.webp":Sr,"../media/gallery/large-oval-necklace/desktop-05-14k-rose-gold.webp":Cr,"../media/gallery/large-oval-necklace/desktop-06-14k-white-gold.webp":wr,"../media/gallery/large-oval-necklace/gallery-01.webp":Tr,"../media/gallery/large-oval-necklace/gallery-02.webp":Er,"../media/gallery/large-oval-necklace/mobile-01-sterling-silver.webp":Dr,"../media/gallery/large-oval-necklace/mobile-02-gold.webp":Or,"../media/gallery/large-oval-necklace/mobile-03-rose-gold.webp":kr,"../media/gallery/large-oval-necklace/mobile-04-14k-yellow-gold.webp":Ar,"../media/gallery/large-oval-necklace/mobile-05-14k-rose-gold.webp":jr,"../media/gallery/large-oval-necklace/mobile-06-14k-white-gold.webp":Mr,"../media/gallery/large-oval-necklace/thumb-gallery-01.webp":Nr,"../media/gallery/large-oval-necklace/thumb-gallery-02.webp":Pr,"../media/gallery/large-round-necklace/desktop-01-sterling-silver.webp":Fr,"../media/gallery/large-round-necklace/desktop-02-gold.webp":Ir,"../media/gallery/large-round-necklace/desktop-03-rose-gold.webp":Lr,"../media/gallery/large-round-necklace/desktop-04-14k-yellow-gold.webp":Rr,"../media/gallery/large-round-necklace/desktop-05-14k-rose-gold.webp":zr,"../media/gallery/large-round-necklace/desktop-06-14k-white-gold.webp":Br,"../media/gallery/large-round-necklace/gallery-01.webp":Vr,"../media/gallery/large-round-necklace/mobile-01-sterling-silver.webp":Hr,"../media/gallery/large-round-necklace/mobile-02-gold.webp":Ur,"../media/gallery/large-round-necklace/mobile-03-rose-gold.webp":Wr,"../media/gallery/large-round-necklace/mobile-04-14k-yellow-gold.webp":Gr,"../media/gallery/large-round-necklace/mobile-05-14k-rose-gold.webp":Kr,"../media/gallery/large-round-necklace/mobile-06-14k-white-gold.webp":qr,"../media/gallery/large-round-necklace/thumb-gallery-01.webp":Jr,"../media/gallery/lauren-ring/desktop-01-sterling-silver.webp":Yr,"../media/gallery/lauren-ring/desktop-04-14k-yellow-gold.webp":Xr,"../media/gallery/lauren-ring/desktop-05-14k-rose-gold.webp":Zr,"../media/gallery/lauren-ring/desktop-06-14k-white-gold.webp":Qr,"../media/gallery/lauren-ring/mobile-01-sterling-silver.webp":$r,"../media/gallery/lauren-ring/mobile-04-14k-yellow-gold.webp":ei,"../media/gallery/lauren-ring/mobile-05-14k-rose-gold.webp":ti,"../media/gallery/lauren-ring/mobile-06-14k-white-gold.webp":ni,"../media/gallery/mallori-ring/desktop-01-sterling-silver.webp":ri,"../media/gallery/mallori-ring/desktop-04-14k-yellow-gold.webp":ii,"../media/gallery/mallori-ring/desktop-05-14k-rose-gold.webp":ai,"../media/gallery/mallori-ring/desktop-06-14k-white-gold.webp":oi,"../media/gallery/mallori-ring/mobile-01-sterling-silver.webp":si,"../media/gallery/mallori-ring/mobile-04-14k-yellow-gold.webp":ci,"../media/gallery/mallori-ring/mobile-05-14k-rose-gold.webp":li,"../media/gallery/mallori-ring/mobile-06-14k-white-gold.webp":ui,"../media/gallery/marquise-eternity-band/desktop-01-sterling-silver.webp":di,"../media/gallery/marquise-eternity-band/desktop-02-gold.webp":fi,"../media/gallery/marquise-eternity-band/desktop-03-rose-gold.webp":pi,"../media/gallery/marquise-eternity-band/desktop-04-14k-yellow-gold.webp":mi,"../media/gallery/marquise-eternity-band/desktop-05-14k-rose-gold.webp":hi,"../media/gallery/marquise-eternity-band/desktop-06-14k-white-gold.webp":gi,"../media/gallery/marquise-eternity-band/gallery-01.webp":_i,"../media/gallery/marquise-eternity-band/gallery-02.webp":vi,"../media/gallery/marquise-eternity-band/mobile-01-sterling-silver.webp":yi,"../media/gallery/marquise-eternity-band/mobile-02-gold.webp":bi,"../media/gallery/marquise-eternity-band/mobile-03-rose-gold.webp":xi,"../media/gallery/marquise-eternity-band/mobile-04-14k-yellow-gold.webp":Si,"../media/gallery/marquise-eternity-band/mobile-05-14k-rose-gold.webp":Ci,"../media/gallery/marquise-eternity-band/mobile-06-14k-white-gold.webp":wi,"../media/gallery/marquise-eternity-band/thumb-gallery-01.webp":Ti,"../media/gallery/marquise-eternity-band/thumb-gallery-02.webp":Ei,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/desktop-01-sterling-silver.webp":Di,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/desktop-02-gold.webp":Oi,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/desktop-03-rose-gold.webp":ki,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/desktop-04-14k-yellow-gold.webp":Ai,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/desktop-05-14k-rose-gold.webp":ji,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/desktop-06-14k-white-gold.webp":Mi,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/gallery-01.webp":Ni,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/gallery-02.webp":Pi,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/gallery-03.webp":Fi,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/gallery-04.webp":Ii,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/gallery-05.webp":W,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/gallery-06.webp":Li,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-01-sterling-silver.webp":Ri,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-02-gold.webp":zi,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-03-rose-gold.webp":Bi,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-04-14k-yellow-gold.webp":Vi,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-05-14k-rose-gold.webp":Hi,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/mobile-06-14k-white-gold.webp":Ui,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-gallery-01.webp":Wi,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-gallery-02.webp":Gi,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-gallery-03.webp":Ki,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-gallery-04.webp":qi,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-gallery-05.webp":Ji,"../media/gallery/marquise-gem-and-round-cz-stone-eternity-band/thumb-gallery-06.webp":Yi,"../media/gallery/marquise-gem-eternity-band/desktop-01-sterling-silver.webp":Xi,"../media/gallery/marquise-gem-eternity-band/desktop-02-gold.webp":Zi,"../media/gallery/marquise-gem-eternity-band/desktop-03-rose-gold.webp":Qi,"../media/gallery/marquise-gem-eternity-band/desktop-04-14k-yellow-gold.webp":$i,"../media/gallery/marquise-gem-eternity-band/desktop-05-14k-rose-gold.webp":ea,"../media/gallery/marquise-gem-eternity-band/desktop-06-14k-white-gold.webp":ta,"../media/gallery/marquise-gem-eternity-band/gallery-01.webp":na,"../media/gallery/marquise-gem-eternity-band/gallery-02.webp":ra,"../media/gallery/marquise-gem-eternity-band/gallery-03.webp":ia,"../media/gallery/marquise-gem-eternity-band/gallery-04.webp":aa,"../media/gallery/marquise-gem-eternity-band/mobile-01-sterling-silver.webp":oa,"../media/gallery/marquise-gem-eternity-band/mobile-02-gold.webp":sa,"../media/gallery/marquise-gem-eternity-band/mobile-03-rose-gold.webp":ca,"../media/gallery/marquise-gem-eternity-band/mobile-04-14k-yellow-gold.webp":la,"../media/gallery/marquise-gem-eternity-band/mobile-05-14k-rose-gold.webp":ua,"../media/gallery/marquise-gem-eternity-band/mobile-06-14k-white-gold.webp":da,"../media/gallery/marquise-gem-eternity-band/thumb-gallery-01.webp":fa,"../media/gallery/marquise-gem-eternity-band/thumb-gallery-02.webp":pa,"../media/gallery/marquise-gem-eternity-band/thumb-gallery-03.webp":ma,"../media/gallery/marquise-gem-eternity-band/thumb-gallery-04.webp":ha,"../media/gallery/marquise-gem-eternity-band/thumb-video.webp":ga,"../media/gallery/marquise-gem-eternity-band/video-poster.webp":_a,"../media/gallery/marquise-gem-eternity-band/video.mp4":va,"../media/gallery/mens-bar-bracelet/desktop-01-default.webp":ya,"../media/gallery/mens-bar-bracelet/mobile-01-default.webp":ba,"../media/gallery/nature-ivy-ring/desktop-01-sterling-silver.webp":xa,"../media/gallery/nature-ivy-ring/desktop-02-gold.webp":Sa,"../media/gallery/nature-ivy-ring/desktop-03-rose-gold.webp":Ca,"../media/gallery/nature-ivy-ring/desktop-04-14k-yellow-gold.webp":wa,"../media/gallery/nature-ivy-ring/desktop-05-14k-rose-gold.webp":Ta,"../media/gallery/nature-ivy-ring/desktop-06-14k-white-gold.webp":Ea,"../media/gallery/nature-ivy-ring/gallery-01.webp":Da,"../media/gallery/nature-ivy-ring/gallery-02.webp":Oa,"../media/gallery/nature-ivy-ring/mobile-01-sterling-silver.webp":ka,"../media/gallery/nature-ivy-ring/mobile-02-gold.webp":Aa,"../media/gallery/nature-ivy-ring/mobile-03-rose-gold.webp":ja,"../media/gallery/nature-ivy-ring/mobile-04-14k-yellow-gold.webp":Ma,"../media/gallery/nature-ivy-ring/mobile-05-14k-rose-gold.webp":Na,"../media/gallery/nature-ivy-ring/mobile-06-14k-white-gold.webp":Pa,"../media/gallery/nature-ivy-ring/thumb-gallery-01.webp":Fa,"../media/gallery/nature-ivy-ring/thumb-gallery-02.webp":Ia,"../media/gallery/oval-marquise-gem-ring/desktop-01-sterling-silver.webp":La,"../media/gallery/oval-marquise-gem-ring/desktop-02-gold.webp":Ra,"../media/gallery/oval-marquise-gem-ring/desktop-03-rose-gold.webp":za,"../media/gallery/oval-marquise-gem-ring/desktop-04-14k-yellow-gold.webp":Ba,"../media/gallery/oval-marquise-gem-ring/desktop-05-14k-rose-gold.webp":Va,"../media/gallery/oval-marquise-gem-ring/desktop-06-14k-white-gold.webp":Ha,"../media/gallery/oval-marquise-gem-ring/gallery-01.webp":Ua,"../media/gallery/oval-marquise-gem-ring/gallery-02.webp":Wa,"../media/gallery/oval-marquise-gem-ring/gallery-03.webp":Ga,"../media/gallery/oval-marquise-gem-ring/gallery-04.webp":Ka,"../media/gallery/oval-marquise-gem-ring/mobile-01-sterling-silver.webp":qa,"../media/gallery/oval-marquise-gem-ring/mobile-02-gold.webp":Ja,"../media/gallery/oval-marquise-gem-ring/mobile-03-rose-gold.webp":Ya,"../media/gallery/oval-marquise-gem-ring/mobile-04-14k-yellow-gold.webp":Xa,"../media/gallery/oval-marquise-gem-ring/mobile-05-14k-rose-gold.webp":Za,"../media/gallery/oval-marquise-gem-ring/mobile-06-14k-white-gold.webp":Qa,"../media/gallery/oval-marquise-gem-ring/thumb-gallery-01.webp":$a,"../media/gallery/oval-marquise-gem-ring/thumb-gallery-02.webp":eo,"../media/gallery/oval-marquise-gem-ring/thumb-gallery-03.webp":to,"../media/gallery/oval-marquise-gem-ring/thumb-gallery-04.webp":no,"../media/gallery/oval-rope-ring/desktop-01-sterling-silver.webp":ro,"../media/gallery/oval-rope-ring/desktop-02-gold.webp":io,"../media/gallery/oval-rope-ring/desktop-03-rose-gold.webp":ao,"../media/gallery/oval-rope-ring/desktop-04-14k-yellow-gold.webp":oo,"../media/gallery/oval-rope-ring/desktop-05-14k-rose-gold.webp":so,"../media/gallery/oval-rope-ring/desktop-06-14k-white-gold.webp":co,"../media/gallery/oval-rope-ring/gallery-01.webp":lo,"../media/gallery/oval-rope-ring/gallery-02.webp":uo,"../media/gallery/oval-rope-ring/gallery-03.webp":fo,"../media/gallery/oval-rope-ring/mobile-01-sterling-silver.webp":po,"../media/gallery/oval-rope-ring/mobile-02-gold.webp":mo,"../media/gallery/oval-rope-ring/mobile-03-rose-gold.webp":ho,"../media/gallery/oval-rope-ring/mobile-04-14k-yellow-gold.webp":go,"../media/gallery/oval-rope-ring/mobile-05-14k-rose-gold.webp":_o,"../media/gallery/oval-rope-ring/mobile-06-14k-white-gold.webp":vo,"../media/gallery/oval-rope-ring/thumb-gallery-01.webp":yo,"../media/gallery/oval-rope-ring/thumb-gallery-02.webp":bo,"../media/gallery/oval-rope-ring/thumb-gallery-03.webp":xo,"../media/gallery/paw-print-keepsake-necklace/desktop-01-sterling-silver.webp":So,"../media/gallery/paw-print-keepsake-necklace/desktop-02-gold.webp":Co,"../media/gallery/paw-print-keepsake-necklace/desktop-03-rose-gold.webp":wo,"../media/gallery/paw-print-keepsake-necklace/desktop-04-14k-yellow-gold.webp":To,"../media/gallery/paw-print-keepsake-necklace/desktop-05-14k-rose-gold.webp":Eo,"../media/gallery/paw-print-keepsake-necklace/desktop-06-14k-white-gold.webp":Do,"../media/gallery/paw-print-keepsake-necklace/gallery-01.webp":Oo,"../media/gallery/paw-print-keepsake-necklace/gallery-02.webp":ko,"../media/gallery/paw-print-keepsake-necklace/mobile-01-sterling-silver.webp":Ao,"../media/gallery/paw-print-keepsake-necklace/mobile-02-gold.webp":jo,"../media/gallery/paw-print-keepsake-necklace/mobile-03-rose-gold.webp":Mo,"../media/gallery/paw-print-keepsake-necklace/mobile-04-14k-yellow-gold.webp":No,"../media/gallery/paw-print-keepsake-necklace/mobile-05-14k-rose-gold.webp":Po,"../media/gallery/paw-print-keepsake-necklace/mobile-06-14k-white-gold.webp":Fo,"../media/gallery/paw-print-keepsake-necklace/thumb-gallery-01.webp":Io,"../media/gallery/paw-print-keepsake-necklace/thumb-gallery-02.webp":Lo,"../media/gallery/simple-thin-ring/desktop-01-sterling-silver.webp":Ro,"../media/gallery/simple-thin-ring/desktop-02-gold.webp":zo,"../media/gallery/simple-thin-ring/desktop-03-rose-gold.webp":Bo,"../media/gallery/simple-thin-ring/desktop-04-14k-yellow-gold.webp":Vo,"../media/gallery/simple-thin-ring/desktop-05-14k-rose-gold.webp":Ho,"../media/gallery/simple-thin-ring/desktop-06-14k-white-gold.webp":Uo,"../media/gallery/simple-thin-ring/gallery-01.webp":Wo,"../media/gallery/simple-thin-ring/mobile-01-sterling-silver.webp":Go,"../media/gallery/simple-thin-ring/mobile-02-gold.webp":Ko,"../media/gallery/simple-thin-ring/mobile-03-rose-gold.webp":qo,"../media/gallery/simple-thin-ring/mobile-04-14k-yellow-gold.webp":Jo,"../media/gallery/simple-thin-ring/mobile-05-14k-rose-gold.webp":Yo,"../media/gallery/simple-thin-ring/mobile-06-14k-white-gold.webp":Xo,"../media/gallery/simple-thin-ring/thumb-gallery-01.webp":Zo,"../media/gallery/small-oval-necklace/desktop-01-sterling-silver.webp":Qo,"../media/gallery/small-oval-necklace/desktop-02-gold.webp":$o,"../media/gallery/small-oval-necklace/desktop-03-rose-gold.webp":es,"../media/gallery/small-oval-necklace/desktop-04-14k-yellow-gold.webp":ts,"../media/gallery/small-oval-necklace/desktop-05-14k-rose-gold.webp":ns,"../media/gallery/small-oval-necklace/desktop-06-14k-white-gold.webp":rs,"../media/gallery/small-oval-necklace/gallery-01.webp":is,"../media/gallery/small-oval-necklace/gallery-02.webp":as,"../media/gallery/small-oval-necklace/gallery-03.webp":os,"../media/gallery/small-oval-necklace/gallery-04.webp":ss,"../media/gallery/small-oval-necklace/mobile-01-sterling-silver.webp":cs,"../media/gallery/small-oval-necklace/mobile-02-gold.webp":ls,"../media/gallery/small-oval-necklace/mobile-03-rose-gold.webp":us,"../media/gallery/small-oval-necklace/mobile-04-14k-yellow-gold.webp":ds,"../media/gallery/small-oval-necklace/mobile-05-14k-rose-gold.webp":fs,"../media/gallery/small-oval-necklace/mobile-06-14k-white-gold.webp":ps,"../media/gallery/small-oval-necklace/thumb-gallery-01.webp":ms,"../media/gallery/small-oval-necklace/thumb-gallery-02.webp":hs,"../media/gallery/small-oval-necklace/thumb-gallery-03.webp":gs,"../media/gallery/small-oval-necklace/thumb-gallery-04.webp":_s,"../media/gallery/small-oval-necklace/thumb-video.webp":vs,"../media/gallery/small-oval-necklace/video-poster.webp":ys,"../media/gallery/small-oval-necklace/video.mp4":bs,"../media/gallery/split-stone-cushion-halo-ring/desktop-01-default.webp":xs,"../media/gallery/split-stone-cushion-halo-ring/gallery-01.webp":Ss,"../media/gallery/split-stone-cushion-halo-ring/mobile-01-default.webp":Cs,"../media/gallery/split-stone-cushion-halo-ring/thumb-gallery-01.webp":ws,"../media/gallery/teardrop-gemstone-ring/desktop-01-sterling-silver.webp":Ts,"../media/gallery/teardrop-gemstone-ring/desktop-04-14k-yellow-gold.webp":Es,"../media/gallery/teardrop-gemstone-ring/desktop-05-14k-rose-gold.webp":Ds,"../media/gallery/teardrop-gemstone-ring/desktop-06-14k-white-gold.webp":Os,"../media/gallery/teardrop-gemstone-ring/gallery-01.webp":ks,"../media/gallery/teardrop-gemstone-ring/gallery-02.webp":As,"../media/gallery/teardrop-gemstone-ring/mobile-01-sterling-silver.webp":js,"../media/gallery/teardrop-gemstone-ring/mobile-04-14k-yellow-gold.webp":Ms,"../media/gallery/teardrop-gemstone-ring/mobile-05-14k-rose-gold.webp":Ns,"../media/gallery/teardrop-gemstone-ring/mobile-06-14k-white-gold.webp":Ps,"../media/gallery/teardrop-gemstone-ring/thumb-gallery-01.webp":Fs,"../media/gallery/teardrop-gemstone-ring/thumb-gallery-02.webp":Is,"../media/gallery/teardrop-rope-ring/desktop-01-sterling-silver.webp":Ls,"../media/gallery/teardrop-rope-ring/desktop-02-gold.webp":Rs,"../media/gallery/teardrop-rope-ring/desktop-03-rose-gold.webp":zs,"../media/gallery/teardrop-rope-ring/desktop-04-14k-yellow-gold.webp":Bs,"../media/gallery/teardrop-rope-ring/desktop-05-14k-rose-gold.webp":Vs,"../media/gallery/teardrop-rope-ring/desktop-06-14k-white-gold.webp":Hs,"../media/gallery/teardrop-rope-ring/gallery-01.webp":Us,"../media/gallery/teardrop-rope-ring/gallery-02.webp":Ws,"../media/gallery/teardrop-rope-ring/gallery-03.webp":Gs,"../media/gallery/teardrop-rope-ring/gallery-04.webp":Ks,"../media/gallery/teardrop-rope-ring/mobile-01-sterling-silver.webp":qs,"../media/gallery/teardrop-rope-ring/mobile-02-gold.webp":Js,"../media/gallery/teardrop-rope-ring/mobile-03-rose-gold.webp":Ys,"../media/gallery/teardrop-rope-ring/mobile-04-14k-yellow-gold.webp":Xs,"../media/gallery/teardrop-rope-ring/mobile-05-14k-rose-gold.webp":Zs,"../media/gallery/teardrop-rope-ring/mobile-06-14k-white-gold.webp":Qs,"../media/gallery/teardrop-rope-ring/thumb-gallery-01.webp":$s,"../media/gallery/teardrop-rope-ring/thumb-gallery-02.webp":ec,"../media/gallery/teardrop-rope-ring/thumb-gallery-03.webp":tc,"../media/gallery/teardrop-rope-ring/thumb-gallery-04.webp":nc,"../media/gallery/teardrop-rope-ring/thumb-video.webp":rc,"../media/gallery/teardrop-rope-ring/video-poster.webp":ic,"../media/gallery/teardrop-rope-ring/video.mp4":ac,"../media/gallery/valentina-ring/desktop-01-sterling-silver.webp":oc,"../media/gallery/valentina-ring/desktop-04-14k-yellow-gold.webp":sc,"../media/gallery/valentina-ring/desktop-05-14k-rose-gold.webp":cc,"../media/gallery/valentina-ring/desktop-06-14k-white-gold.webp":lc,"../media/gallery/valentina-ring/gallery-01.webp":uc,"../media/gallery/valentina-ring/mobile-01-sterling-silver.webp":dc,"../media/gallery/valentina-ring/mobile-04-14k-yellow-gold.webp":fc,"../media/gallery/valentina-ring/mobile-05-14k-rose-gold.webp":pc,"../media/gallery/valentina-ring/mobile-06-14k-white-gold.webp":mc,"../media/gallery/valentina-ring/thumb-gallery-01.webp":hc,"../media/gallery/vinnie-necklace/desktop-01-sterling-silver.webp":gc,"../media/gallery/vinnie-necklace/desktop-04-14k-yellow-gold.webp":_c,"../media/gallery/vinnie-necklace/desktop-05-14k-rose-gold.webp":vc,"../media/gallery/vinnie-necklace/desktop-06-14k-white-gold.webp":yc,"../media/gallery/vinnie-necklace/mobile-01-sterling-silver.webp":bc,"../media/gallery/vinnie-necklace/mobile-04-14k-yellow-gold.webp":xc,"../media/gallery/vinnie-necklace/mobile-05-14k-rose-gold.webp":Sc,"../media/gallery/vinnie-necklace/mobile-06-14k-white-gold.webp":Cc}),Dc=/\/(IMG123|New_|KeepsakeDesignInspiration|image_2025-02-18)[^/]*$/,Oc=`<svg width="14" height="26" viewBox="0 0 14 26" fill="none" aria-hidden="true">
  <path d="M13.0605 0.530273L1.06055 12.5303L13.0605 24.5303" stroke="currentColor" stroke-width="1.5"></path></svg>`,K,q=e=>G[`../media/gallery/${e.includes(`video`)&&K.video||K.folder}/${e}`],J=(e,t)=>{let n=t.toLowerCase().replace(` filled`,``).replace(/ /g,`-`),r;for(let[t,i]of Object.entries(G)){let[,a,o,s]=t.match(/gallery\/([^/]+)\/(mobile|desktop)-\d\d-(.+)\.webp$/)||[];if(!(a!==K.folder||o!==e)){if(s===n)return i;s==="default"&&(r=i)}}return r},kc=(e,t)=>e===`video`?`<video class="epdp-gallery__media" src="${q(`video.mp4`)}" poster="${q(`video-poster.webp`)}" muted loop playsinline preload="none"></video>`:`<img class="epdp-gallery__media" src="${q(`${e}.webp`)}" alt="" width="1200" height="1200" loading="lazy">
      ${t&&`<span class="epdp-gallery__zoom" aria-hidden="true">${t}</span>`}`,Ac=e=>e===`video`?`<button type="button" class="epdp-thumbs__item epdp-thumbs__item--video" aria-label="Show video">
        <img src="${q(`thumb-video.webp`)}" alt="" width="52" height="52">
        <span class="epdp-thumbs__play">${wc}</span><span class="epdp-thumbs__pause">${Tc}</span>
      </button>`:`<button type="button" class="epdp-thumbs__item" aria-label="Show photo">
        <img src="${q(`thumb-${e}.webp`)}" alt="" width="52" height="52">
      </button>`,jc=(e,t)=>`
  <div class="epdp-gallery__item epdp-gallery__item--control">
    <img class="epdp-gallery__media" src="${e.src}" srcset="${e.srcset}" sizes="(min-width: 750px) 360px, 100vw" data-full="${e.src}"
      alt="${e.alt.trim().replace(/"/g,`&quot;`)}" width="${e.getAttribute(`width`)}" height="${e.getAttribute(`height`)}" loading="lazy">
    ${t&&`<span class="epdp-gallery__zoom" aria-hidden="true">${t}</span>`}
  </div>`,Mc=e=>{let t=new URL(e.src);return t.searchParams.set(`width`,`120`),`
    <button type="button" class="epdp-thumbs__item" aria-label="Show photo">
      <img src="${t}" alt="" width="52" height="52" loading="lazy">
    </button>`};function Nc(t,n){K=t;let r=K.legacy?Ec:Array.from({length:K.photos},(e,t)=>`gallery-${String(t+1).padStart(2,`0`)}`);K.video&&r.splice(2,0,`video`);let i=J(`mobile`,n),a=J(`desktop`,n);if(!i||!a)throw Error(`No gallery image for "${n}"`);let o=i===J(`mobile`,`default`),s=document.querySelector(`.crs-media slider-component[id^="GalleryViewer"]`),c=s.querySelector(`.crs-gallery__arrow`)?.innerHTML??Oc,l=s.querySelector(`.product__media-icon .svg-wrapper`)?.innerHTML.trim()??``,u=[...s.querySelectorAll(`.product__media-list > li img`)].filter(e=>Dc.test(new URL(e.src).pathname)).slice(-2),d=!r.length&&!u.length?` epdp-gallery--single`:``;s.querySelector(`.product__media-list`).insertAdjacentHTML(`afterend`,`
    <div class="epdp-gallery${K.legacy?` epdp-gallery--legacy`:``}${d}">
      <div class="epdp-gallery__track">
        <div class="epdp-gallery__item epdp-gallery__item--main${o?` epdp-gallery__item--one-image`:``}"${Pc()}>
          <picture>
            <source media="(min-width: 750px)" srcset="${a}">
            <img class="epdp-gallery__media" src="${i}" alt="" fetchpriority="high">
          </picture>
          ${m}
        </div>
        ${r.map(e=>`<div class="epdp-gallery__item epdp-gallery__item--${e}">${kc(e,l)}</div>`).join(``)}
        ${u.map(e=>jc(e,l)).join(``)}
      </div>
      <button type="button" class="epdp-gallery__arrow epdp-gallery__arrow--prev" aria-label="Previous slide">${c}</button>
      <button type="button" class="epdp-gallery__arrow epdp-gallery__arrow--next" aria-label="Next slide">${c}</button>
    </div>`),(document.querySelector(`.crs-media .thumbnail-slider`)??s).insertAdjacentHTML(`afterend`,`
    <div class="epdp-thumbs${d&&` epdp-thumbs--single`}">
      <button type="button" class="epdp-thumbs__item epdp-thumbs__item--active" aria-label="Show product">
        <img class="epdp-thumbs__main" src="${i}" alt="" width="52" height="52"${K.thumbScale?` style="transform: scale(${K.thumbScale}); transform-origin: top"`:``}>
      </button>
      ${r.map(Ac).join(``)}
      ${u.map(Mc).join(``)}
    </div>`);let f=document.querySelector(`.epdp-gallery__item--main`),p=new ResizeObserver(X);p.observe(f),p.observe(f.querySelector(`.epdp-badge`)),f.querySelector(`img`).addEventListener(`load`,X);let h=document.querySelector(`.epdp-gallery__track`),g=document.querySelectorAll(`.epdp-thumbs__item`),_=g.length,v=0,y=e=>h.scrollTo({left:(e+_)%_*h.clientWidth,behavior:`smooth`}),b=document.querySelector(`.epdp-thumbs`);h.addEventListener(`scroll`,()=>{let e=Math.round(h.scrollLeft/h.clientWidth);if(e===v)return;v=e,g.forEach((e,t)=>e.classList.toggle(`epdp-thumbs__item--active`,t===v));let t=g[v];b.scrollTo({left:t.offsetLeft-(b.clientWidth-t.offsetWidth)/2,behavior:`smooth`})}),g.forEach((t,n)=>t.addEventListener(`click`,()=>{y(n),e(`exp_pdp_image_carousel`,String(n+1),`click`,`Product gallery`)})),document.querySelector(`.epdp-gallery__arrow--prev`).addEventListener(`click`,()=>{y(v-1),e(`exp_pdp_arrow`,`Left`,`click`,`Product gallery`)}),document.querySelector(`.epdp-gallery__arrow--next`).addEventListener(`click`,()=>{y(v+1),e(`exp_pdp_arrow`,`Right`,`click`,`Product gallery`)});let x=h.querySelector(`video`);x&&Fc(x),h.querySelectorAll(`.epdp-gallery__item`).forEach((t,n)=>{t.setAttribute(`data-media-id`,`epdp-${n}`),!t.classList.contains(`epdp-gallery__item--video`)&&t.addEventListener(`click`,()=>{e(`exp_pdp_gallery_zoom`,String(Y().indexOf(t)+1),`click`,`Product gallery`),Ic(t)})})}var Pc=()=>{let e=[K.badgeTop&&`--epdp-badge-top: ${K.badgeTop}%`,K.copyTop&&`--epdp-copy-top: ${K.copyTop}%`].filter(Boolean);return e.length?` style="${e.join(`; `)}"`:``};function Fc(e){i(e,`exp_pdp_video_view`,`Product gallery`,`Video`);let t=!1;new IntersectionObserver(([n])=>{t=n.isIntersecting,t?e.play().catch(()=>{}):e.pause()},{threshold:.6}).observe(e),document.body.addEventListener(`modalClosed`,()=>setTimeout(()=>{t&&e.play().catch(()=>{})})),e.addEventListener(`click`,()=>e.paused?e.play().catch(()=>{}):e.pause());let n=document.querySelector(`.epdp-thumbs__item--video`);e.addEventListener(`play`,()=>n.classList.add(`epdp-thumbs__item--playing`)),e.addEventListener(`pause`,()=>n.classList.remove(`epdp-thumbs__item--playing`))}var Y=()=>[...document.querySelectorAll(`.epdp-gallery__item`)].filter(e=>e.offsetWidth).sort((e,t)=>Number(getComputedStyle(e).order)-Number(getComputedStyle(t).order));function Ic(e){let t=document.querySelector(`product-modal.product-media-modal`);t&&(t.querySelector(`.product-media-modal__content`).innerHTML=Y().filter(e=>!e.classList.contains(`epdp-gallery__item--video`)).map(e=>{let t=e.querySelector(`.epdp-gallery__media`);return`<img class="global-media-settings global-media-settings--no-shadow" data-media-id="${e.dataset.mediaId}"
        src="${t.dataset.full||t.currentSrc||t.src}" alt="${t.alt.replace(/"/g,`&quot;`)}"
        width="${t.getAttribute(`width`)||t.naturalWidth||1200}" height="${t.getAttribute(`height`)||t.naturalHeight||1200}">`}).join(``),t.show(e),Lc(t))}function Lc(e){let t=e.querySelector(`.product-media-modal__content`),n=t?.querySelector(`.active`);if(!t||!n)return;let r=document.querySelector(`.crs-sticky`)?.getBoundingClientRect(),i=Math.max(t.getBoundingClientRect().top,0),a=r&&r.height&&r.top<innerHeight?r.top:innerHeight,o=n.getBoundingClientRect();t.scrollTop+=o.top+o.height/2-(i+a)/2}function X(){let e=document.querySelector(`.epdp-gallery__item--main`),t=e?.querySelector(`img`),n=e?.querySelector(`.epdp-badge__dot`);if(!e||!t?.naturalWidth||!n?.offsetWidth)return;let[r,i]=K[matchMedia(`(min-width: 750px)`).matches?`desktop`:`mobile`],a=e.getBoundingClientRect(),o=Math.max(a.width/t.naturalWidth,a.height/t.naturalHeight),s=a.width/2+(r/100-.5)*t.naturalWidth*o,c=a.height/2+(i/100-.5)*t.naturalHeight*o,l=n.getBoundingClientRect(),u=l.left+l.width/2-a.left,d=l.top+l.height/2-a.top,f=Math.hypot(s-u,c-d),p=l.width/2+4,m=e.querySelector(`.epdp-badge__line line`);m.setAttribute(`x1`,String(u+(s-u)/f*p)),m.setAttribute(`y1`,String(d+(c-d)/f*p)),m.setAttribute(`x2`,String(s)),m.setAttribute(`y2`,String(c)),e.querySelectorAll(`.epdp-badge__line circle`).forEach(e=>{e.setAttribute(`cx`,String(s)),e.setAttribute(`cy`,String(c))})}function Rc(e){let t=document.querySelector(`.epdp-gallery__item--main img`),n=J(`mobile`,e),r=J(`desktop`,e);!n||!r||t.getAttribute(`src`)===n||(t.src=n,document.querySelector(`.epdp-thumbs__main`).src=n,document.querySelector(`.epdp-gallery__item--main source`).setAttribute(`srcset`,r),document.querySelector(`.epdp-gallery__track`).scrollTo({left:0,behavior:`smooth`}))}var Z={"7539709214894":{folder:`marquise-gem-and-round-cz-stone-eternity-band`,photos:6,video:`marquise-gem-eternity-band`,mobile:[62.5,51],desktop:[57,50.5]},"7994383564974":{folder:`small-oval-necklace`,photos:4,legacy:!0,mobile:[52,55.2],desktop:[51.5,55.5]},"7538281676974":{folder:`classic-oval-ring`,photos:4,legacy:!0,mobile:[53,44.2],desktop:[52.5,44.5]},"7539715440814":{folder:`double-heart-ring-v2`,photos:5,video:`double-heart-ring`,mobile:[61,49.5],desktop:[58,49],badgeTop:33.3,copyTop:67.3},"7511314923694":{folder:`teardrop-rope-ring`,photos:4,legacy:!0,mobile:[53.5,44.8],desktop:[53,45]},"7980912214190":{folder:`marquise-gem-and-round-cz-stone-eternity-band`,photos:6,video:`marquise-gem-eternity-band`,mobile:[62.5,51],desktop:[57,50.5]},"8950477226158":{folder:`marquise-gem-and-round-cz-stone-eternity-band`,photos:6,video:`marquise-gem-eternity-band`,mobile:[62.5,51],desktop:[57,50.5]},"7944528068782":{folder:`marquise-eternity-band`,photos:2,mobile:[51.4,45.2],desktop:[51,45.1]},"7511315185838":{folder:`oval-rope-ring`,photos:3,mobile:[50.1,39.4],desktop:[53.6,41]},"7527447625902":{folder:`large-oval-necklace`,photos:2,mobile:[49.8,48.8],desktop:[49.8,54.9],copyTop:75.7},"7978538696878":{folder:`oval-marquise-gem-ring`,photos:4,mobile:[50.5,40.2],desktop:[47.4,42.3]},"7511315120302":{folder:`double-rope-band-ring`,photos:3,mobile:[54,38],desktop:[52,38]},"8675901112494":{folder:`nature-ivy-ring`,photos:2,mobile:[45.5,45.9],desktop:[44.5,45.6]},"8948275314862":{folder:`teardrop-gemstone-ring`,photos:2,mobile:[44.4,40.3],desktop:[50.2,34.3]},"9193804464302":{folder:`split-stone-cushion-halo-ring`,photos:1,mobile:[48.2,34.1],desktop:[50.3,33.6],copyTop:73.4},"8943645753518":{folder:`valentina-ring`,photos:1,mobile:[50.7,44],desktop:[50.2,45.1]},"7511311876270":{folder:`classic-teardrop-necklace`,photos:2,mobile:[50.4,56.8],desktop:[52,56.5],copyTop:69.8},"7847945633966":{folder:`dainty-heart-necklace`,photos:0,mobile:[50.8,28.6],desktop:[50.3,25.8],copyTop:68.8},"7701285208238":{folder:`black-memorial-band`,photos:6,mobile:[51.2,24.9],desktop:[50.1,24.5],copyTop:72.6},"7539708952750":{folder:`eternity-heart-band`,photos:2,mobile:[52.6,44.6],desktop:[52.8,40.8]},"8950474506414":{folder:`lauren-ring`,photos:0,mobile:[50.4,45.9],desktop:[50.4,44.1]},"7527428554926":{folder:`dainty-round-bracelet`,photos:1,mobile:[50.5,66],desktop:[50.5,71],copyTop:77.7},"7527450509486":{folder:`large-round-necklace`,photos:1,mobile:[50.4,59.3],desktop:[50.4,59],copyTop:71.9},"8218971570350":{folder:`butterfly-necklace`,photos:2,mobile:[54,41.7],desktop:[50.8,42.2],badgeTop:23.7,copyTop:72,thumbScale:1.25},"8948270530734":{folder:`double-heart-ring-v2`,photos:5,video:`double-heart-ring`,mobile:[61,49.5],desktop:[58,49],badgeTop:33.3,copyTop:67.3},"8943245820078":{folder:`mallori-ring`,photos:0,mobile:[51,40.5],desktop:[51,41.5]},"8947897565358":{folder:`cushion-halo-ring`,photos:1,mobile:[50.1,36.5],desktop:[50.6,36.2],copyTop:69.8},"8920574558382":{folder:`mens-bar-bracelet`,photos:0,mobile:[49.2,28.2],desktop:[49.3,22.1]},"8729327829166":{folder:`horizontal-oval-ring`,photos:1,mobile:[51.9,45.2],desktop:[52.1,43.8]},"8123725021358":{folder:`paw-print-keepsake-necklace`,photos:2,mobile:[50.7,49.4],desktop:[50.7,49]},"8205706821806":{folder:`simple-thin-ring`,photos:1,mobile:[50.3,46.1],desktop:[49.9,45.8]},"8943257190574":{folder:`annie-ring`,photos:0,mobile:[54,37],desktop:[54,37],copyTop:68.8},"8943243886766":{folder:`vinnie-necklace`,photos:0,mobile:[53.2,56],desktop:[47.9,57.2],copyTop:72.6},"9180563505326":{folder:`elegant-oval-halo-ring`,photos:1,mobile:[45.8,33.8],desktop:[45.8,29],badgeTop:31.5,copyTop:67.8}};n({name:`Improving Product Clarity and Purchase Confidence`,dev:``}),r(`exp_pdp`);var Q=()=>document.getElementById(`epdp-antiflicker`)?.remove(),$=[`Material`,`Finish`,`Pendant Material`].map(e=>`input[name^="${e}-"]`).join(),zc=`Made with 58.3% pure gold. Our premium, heirloom-quality option for lasting everyday wear.`,Bc={white:`Bright, cool-toned finish.`,yellow:`Classic warm gold tone.`,rose:`Soft, warm blush tone.`};new class{constructor(){this.init()}async init(){document.readyState===`loading`&&await Promise.race([t(`.crs-info .crs-details + *`),t(`footer.footer`),new Promise(e=>document.addEventListener(`DOMContentLoaded`,e,{once:!0}))]);let e=(await t(`.crs-info input[name="product-id"]`)).value;if(!Z[e]||document.body.classList.contains(`epdp`)){Q();return}try{Nc(Z[e],this.material()),this.addBlocks()}catch{document.querySelectorAll(`.epdp-gallery, .epdp-thumbs, .epdp-trust, .epdp-stones, .epdp-banner`).forEach(e=>e.remove()),Q();return}document.body.classList.add(`epdp`),this.addStyles(),Q(),this.track(),this.watchVariant(),this.recommendations(),this.reviews()}addStyles(){let e=document.createElement(`style`);e.textContent=a,document.head.appendChild(e)}material(){return document.querySelector(`.crs-info :is(${$}):checked`)?.value??``}addBlocks(){let e=document.querySelector(`.crs-info`),t=e.querySelector(`.crs-trust`),n=e.querySelector(`.crs-help`),r=e.querySelector(`.crs-details`);t.insertAdjacentHTML(`afterend`,h(t.querySelector(`img`).src)),n.insertAdjacentHTML(`afterend`,g),r.insertAdjacentHTML(`afterend`,_),n.childNodes.forEach(e=>{e.nodeType===Node.TEXT_NODE&&(e.textContent=e.textContent.replace(`❤️`,``))});let i=e.querySelector(`.crs-created-block`);i&&document.querySelector(`.crs-media`).prepend(i)}track(){i(`.epdp-trust`,`exp_pdp_trust_view`,`Product info`,`Trust badges`),i(`.epdp-stones`,`exp_pdp_stones_view`,`Product info`,`Your stone will be uniquely yours`),i(`.epdp-banner`,`exp_pdp_banner_view`,`Product info`,`Your inclusion is irreplaceable`)}watchVariant(){let e=document.querySelector(`.crs-info`),t=()=>{this.renameSize(),this.materialState()};t(),new MutationObserver(t).observe(e,{childList:!0}),document.addEventListener(`change`,e=>{e.target.matches?.($)&&this.materialState()})}renameSize(){document.querySelectorAll(`.crs-info variant-selects .crs-opt-head__label`).forEach(e=>{let t=e.firstChild;t.textContent.trim()===`Size:`&&(t.textContent=`Ring size: `)})}materialState(){let e=this.material();Rc(e);let t=e.match(/^14k (white|yellow|rose)/i)?.[1].toLowerCase();document.body.classList.toggle(`epdp-14k`,!!t),document.body.dataset.epdpTone=t||``,t&&(document.querySelector(`.epdp-gold`).textContent=`${zc} ${Bc[t]}`,document.querySelector(`.epdp-badge__text`).textContent=e.replace(/^14k/i,`14k Solid`),X())}reviews(){document.body.classList.add(`epdp-reviews-short`),document.addEventListener(`click`,e=>{!document.body.classList.contains(`epdp-reviews-short`)||!e.target.closest(`#reviews .fera-reviews-showMore-btn`)||(document.body.classList.remove(`epdp-reviews-short`),matchMedia(`(max-width: 749px)`).matches&&e.stopPropagation())},!0)}async recommendations(){(await t(`product-recommendations .grid__item a[href^="/products/rush-fee"]`)).closest(`.grid__item`).classList.add(`epdp-hidden`)}}})();