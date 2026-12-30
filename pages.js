import { seoHead } from "./seo.js";
import menu, { refreshments } from "./menu.js";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

// Vite copies public files without fingerprinting their names.
function heroAsset(name) {
  const path = `images/${name}.webp`;
  const bytes = readFileSync(new URL(`./public/${path}`, import.meta.url));
  const version = createHash("sha256").update(bytes).digest("hex").slice(0, 12);
  return `${path}?v=${version}`;
}
const desktopHero = heroAsset("hero");
const mobileHero = heroAsset("hero-mobile");
const pages = {
  index: "Home",
  about: "About Us",
  services: "Services",
  gallery: "Gallery",
  contact: "Contact Us",
};
const bookingUrl = "https://www.lldtek.org/salon/appt/VFVGZk1USTFOekE9";
const tel = "tel:+16172835167",
  phone = "(617) 283-5167",
  fb = "https://www.facebook.com/viviluxnails/";
const google = "https://share.google/33vtEeFR5cwbrAPre";
// Brand SVGs from https://thesvg.org/icon/google and https://thesvg.org/icon/facebook
const googleIcon =
  '<img src="images/google.svg" width="24" height="24" alt="">';
const facebookIcon =
  '<img src="images/facebook.svg" width="24" height="24" alt="">';
const socialLinks = `<div class="social-links">
<a href="${google}" aria-label="Vivilux Nails on Google" target="_blank" rel="noopener noreferrer">${googleIcon}</a>
<a href="${fb}" aria-label="Vivilux Nails on Facebook" target="_blank" rel="noopener noreferrer">${facebookIcon}</a>
</div>`;
const address = "150 California St, Room 509, Newton, MA 02458";
const location = encodeURIComponent(address);
const map = "https://www.google.com/maps/search/?api=1&query=" + location;
const brand =
  '<a class="brand" href="index.html"><img src="images/vivilux-nails.png" width="767" height="601" alt="Vivilux Nails"></a>';
const icon =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h3l2 5-2.4 2.4a16 16 0 0 0 6 6L16 14l5 2v3q0 2-2 2C11 21 3 13 3 5Q3 3 5 3Z"/></svg>';
const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const dailyHours = (i) =>
  i === 6 ? "10:00 AM – 5:30 PM" : "9:30 AM – 7:00 PM";
const hoursList = `<ul class="hours-list">${weekdays.map((day, i) => `<li data-day="${(i + 1) % 7}"><span>${day}</span><span class="time-range">${dailyHours(i)}</span></li>`).join("")}</ul>`;
const directions = `<a href="https://www.google.com/maps/dir/?api=1&amp;destination=${location}" target="_blank" rel="noopener noreferrer">Get Directions</a>`;
const hero = `<section class="hero">
<picture>
  <source media="(max-width: 760px)" srcset="${mobileHero}" width="1024" height="1536">
  <img src="${desktopHero}" width="2400" height="1372" alt="Soft nude manicure" fetchpriority="high">
</picture>
<div class="intro"><p class="eyebrow">Welcome to</p><h1>Vivilux Nails</h1>
<p class="description">Personalized nail care and relaxing spa treatments in Newton, Massachusetts.</p>
<a class="button" href="${bookingUrl}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 10h18M8 15l3 3 5-5"/></svg> Book Appointment</a></div>
<a class="down" href="#about" aria-label="Scroll to About Us">
  <svg viewBox="0 0 28 28" aria-hidden="true">
    <g><path d="M14 5v18m-7-7 7 7 7-7"/><path d="M14 -23v18m-7-7 7 7 7-7"/></g>
  </svg>
</a></section>`;
const about = `<section class="about" id="about"><div class="about__layout"><div class="about__visual"><div class="about__image-frame">
<video class="about__video" poster="images/video/about-nail-care-poster.webp" autoplay muted loop playsinline preload="metadata" aria-hidden="true" src="images/video/about-nail-care.mp4"></video>
<div class="about__image-caption"><span>Newton, MA</span><strong>Vivilux Nails</strong></div></div></div>
<div class="about__content">
<div class="about-heading">
  <p class="section-kicker">About Us</p>
  <h2 class="about__title">Vivilux <span>Nails<svg aria-hidden="true" viewBox="0 0 168 18" fill="currentColor"><path d="M2 14C43 2 118-5 166 8C118 0 55 5 2 14Z"/><path d="M32 15Q86 4 132 9Q87 6 32 15Z"/></svg></span></h2>
</div>
<p>Welcome to Vivilux Nails in Newton, MA. Whether you love a soft, natural finish or intricate nail art, we’ll help you choose a shape, color, and design that feel like you.</p>
<p>Settle in for a classic manicure or unwind with a hot stone pedicure. Enjoy a complimentary drink and a sweet treat while we take care of the details.</p>
<div class="about__details">
  <a class="detail-card" href="${map}"><span class="detail-card__number">01</span><span><strong>Location</strong>${address}</span></a>
  <a class="detail-card" href="${tel}"><span class="detail-card__number">02</span><span><strong>Phone</strong>${phone}</span></a>
  <div class="detail-card"><span class="detail-card__number">03</span><span><strong>Style</strong>Soft neutrals, classic French tips, and hand-painted details.</span></div>
</div></div>
<div class="commitment"><h3>Our Commitment</h3>
<p><strong>Sterilization & Safety</strong><br>We use single-use tools for each guest and follow a comprehensive four-stage autoclave sterilization process for all reusable instruments.</p>
<p><strong>Premium Quality Materials</strong><br>We carefully select high-quality, safe products that offer long-lasting results while being gentle on your nails.</p>
<a class="about__call" href="${tel}">Call to Book</a></div>
<div class="hours-card"><div class="hours-card__header"><h3>Business Hours</h3><span class="hours-card__status" data-open-status></span></div>
${hoursList}</div>
</div></section>`;
function row(name, price) {
  return `<div class="item"><span>${name}</span>${price ? `<b>${Number(price) === price ? "" : "+"}$${Number(price).toFixed(2)}</b>` : ""}</div>`;
}
const serviceTitles = [
  "Classic & Gel Manicures",
  "Deluxe & Vivilux Pedicures",
  "BIAB & Builder Gel",
  "Aprés Gel-X Extensions",
  "Dip Powder",
  "Press-On Nails",
  "Nail Removal",
  "Waxing Services",
  "Add-On Services",
];
const filterNames = [
  "Manicure",
  "Pedicure",
  "Builder Gel",
  "Gel-X",
  "Dip Powder",
  "Press-Ons",
  "Removal",
  "Waxing",
  "Add-Ons",
  "Food & Drink",
];
function serviceCard(i) {
  const [title, items] = menu[i];
  return `<article data-service-category="${i}">
  <div class="category-label">${title}</div><h3>${serviceTitles[i]}</h3>
  ${items.some(([, price]) => price) ? '<div class="price-header"><span>Service</span><span>Price</span></div>' : ""}
  ${items.map(([name, price, details]) => `<div class="service">${Array.isArray(price) ? row(name) + `<div class="options">${price.map((option) => row(...option)).join("")}</div>` : row(name, price)}${details ? `<p>${details}</p>` : ""}</div>`).join("")}</article>`;
}
function services(preview = false) {
  return `<section class="services" id="services"><p class="eyebrow">Our Menu</p><h2>Vivilux Services</h2>
<p class="menu-intro">Explore our manicures, spa pedicures, nail extensions, and waxing services. Find your favorite finish or try something new.</p>
<p class="menu-note"><strong>With every service</strong> Enjoy complimentary beverages and sweet treats.</p>

<div class="filters" role="group" aria-label="Filter by category"><button class="is-active" aria-pressed="true" data-service-filter="all">All</button>${filterNames.map((name, i) => `<button aria-pressed="false" data-service-filter="${i}">${name}</button>`).join("")}</div>
<div data-services-grid>${[
    [1, 0, 3, 4, 5],
    [2, 6, 7, 8],
  ]
    .map(
      (group) =>
        `<div class="menu-column">${group.map(serviceCard).join("")}</div>`,
    )
    .join("")}${foodMenu(preview)}</div></section>`;
}
const galleryImages = [
  [45, "Icy blue nails with crystal flowers and copper tips"],
  [46, "Pale yellow French tips with gold swirls and white flowers"],
  [47, "Black and white star nails with silver rings"],
  [48, "Red French tips with bows and pearl accents"],
  [49, "Taupe and cream shimmer nails with leopard print"],
  [50, "White stiletto nails with gold snowflakes and Christmas trees"],
  [51, "Metallic blue tips with white stripes and crystal snowflakes"],
  [52, "Ivory French tips with black polka dots and tiny bows"],
  [53, "Rose pink pedicure with glitter accents"],
  [54, "Dark teal shimmer pedicure with white stars"],
  [55, "Silver holographic pedicure with fine heart outlines"],
  [56, "Ruby red and cobalt blue abstract pedicure"],
];

const gallery = `<section class="gallery" id="gallery"><div class="gallery__header"><p class="eyebrow">Design Inspiration</p><h2>Nail Gallery</h2></div>
<div class="gallery__grid">${galleryImages.map(([id, design]) => `<figure class="gallery__item"><button data-gallery-item aria-label="View ${design}"><img loading="lazy" src="images/gallery/${id}.webp" alt="${design}"></button></figure>`).join("")}</div>
<div class="gallery__cta"><p>See the latest from Vivilux Nails.</p><a href="${fb}">${facebookIcon}Follow on Facebook</a></div></section>`;
const guestReviews = [
  [
    "Claire M.",
    "Classic Manicure",
    "I play piano, so I keep my nails really short. The soft pink is just sheer enough to see the tips, and the edges feel perfectly smooth.",
  ],
  [
    "Nina R.",
    "Vivilux Pedicure",
    "I booked this for the hot stones. Turns out my favorite part was settling in with that warm wrap around my neck. I almost fell asleep!",
  ],
  [
    "Maya L.",
    "BIAB Gel Manicure",
    "I wanted to grow out my own nails and keep the little bit of length I had. I love how light the overlay feels, especially at the tips.",
  ],
  [
    "Elena S.",
    "Aprés Gel-X Extensions",
    "I picked short almond tips for my sister’s wedding. The fine French line looked so pretty in the close-ups of us holding our bouquets.",
  ],
  [
    "Grace T.",
    "Deluxe Pedicure",
    "The fresh orange in the sugar scrub smelled wonderful. My heels got a little extra attention with the warm paraffin, too.",
  ],
  [
    "Avery J.",
    "Press-On Nails",
    "My thumbnails are wider than most press-ons, so getting to choose the size for each nail made such a difference. I went with a deep cherry red.",
  ],
];
const reviews = `<section class="reviews" id="reviews" aria-labelledby="reviews-title">
<p class="eyebrow">Client Love</p>
<h2 id="reviews-title">What Our Guests Say</h2>
<p class="reviews-intro">Read what guests have shared about their visits to Vivilux Nails on Google.</p>
<a class="review-banner" href="${google}" target="_blank" rel="noopener noreferrer"><span class="avatar" aria-hidden="true">${googleIcon}</span><span><strong>Vivilux Nails</strong>Newton, MA</span><span class="review-link">Visit Google ↗</span></a>
${
  guestReviews.length
    ? `<p id="review-note">The stories below are fictional examples, not customer reviews.</p>
<div data-nosnippet class="review-track" id="review-track" aria-describedby="review-note">${guestReviews
        .map(
          ([name, , quote]) => `<article class="review-card">
<div class="guest"><span class="avatar" aria-hidden="true">${name[0]}</span><strong>${name}</strong></div>
<div class="stars" aria-hidden="true">★★★★★</div>
<blockquote>${quote}</blockquote></article>`,
        )
        .join("")}</div>
<div class="review-controls" aria-controls="review-track">
<button type="button" aria-label="Previous reviews" data-step="-1">‹</button>
<div class="review-dots"></div>
<button type="button" aria-label="Next reviews" data-step="1">›</button>
</div>
`
    : ""
}
<div class="review-cta">Have you visited <strong>Vivilux Nails</strong>? Share your experience on Google.
<a href="${google}" target="_blank" rel="noopener noreferrer">Leave a Review</a></div>
</section>`;
const contact = `<section class="contact" id="contact"><p class="eyebrow">Get in Touch</p><h2>Contact Us</h2>
<p class="contact-intro">Visit Vivilux Nails in Newton, MA for a manicure, a relaxing spa pedicure, or a fresh set of nails.</p>
<div class="contact-grid">
  <div class="contact-card contact-hours">
    <svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg>
    <p class="contact-label">Business Hours</p>
    <div class="hours-card__header"><h3>Open Hours</h3><span class="hours-card__status" data-open-status></span></div>
    ${hoursList}
  </div>
  <div class="contact-card">
    <svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
    <p class="contact-label">Address</p><h3>Visit Our Salon</h3>
    <address>${address.replace(", Newton", "<br>Newton")}</address>
    <div class="contact-actions">${directions}<a href="${tel}">Call to Book</a></div>
  </div>
  <div class="contact-card contact-phone">
    <div class="contact-icon">${icon}</div>
    <p class="contact-label">Phone</p><h3>Call Us Today</h3>
    <strong>Ready for your next appointment?</strong>
    <p>Give us a call during business hours.</p>
    <div class="contact-actions"><a href="${tel}">${phone}</a></div>
    <div class="contact-social"><strong>Follow Us</strong>${socialLinks}</div>
  </div>
</div>
<iframe title="Map of Vivilux Nails" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2947.98412291648!2d-71.19726252342002!3d42.364177634841184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e383f8e0b1606f%3A0xd57c1b3cabcb1584!2sVivilux%20nails!5e0!3m2!1sen!2s!4v1798565795239!5m2!1sen!2s" width="600" height="450" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></section>`;
const footer = `<footer class="site-footer" id="footer">
  <div class="footer-grid">
    <div class="footer-intro">${brand}
      <p>Visit Vivilux Nails in Newton, MA for classic manicures, relaxing spa pedicures, and custom nail art.</p>
      ${socialLinks}
    </div>
    <nav class="footer-panel footer-links" aria-label="Footer">
      <h2>Quick Links</h2>
      <a href="index.html">Home</a><a href="about.html">About Us</a>
      <a href="services.html">Services</a><a href="gallery.html">Gallery</a>
      <a href="index.html#reviews">Reviews</a><a href="contact.html">Contact</a>
    </nav>
    <div class="footer-panel footer-contact">
      <h2>Contact Info</h2>
      <address><strong>Address</strong><a href="${map}">${address.replace(", Newton", "<br>Newton")}</a>
      <strong>Phone</strong><a href="${tel}">${phone}</a></address>
      ${directions}
    </div>
    <div class="footer-panel footer-hours">
      <h2>Business Hours</h2>
      <ul>
        <li><span>Mon–Sat</span><span>${dailyHours(0)}</span></li>
        <li><span>Sun</span><span>${dailyHours(6)}</span></li>
      </ul>
    </div>
  </div>
  <div class="footer-base"><span>© ${new Date().getFullYear()} Vivilux Nails. All rights reserved.</span><a href="${bookingUrl}">Book Appointment</a></div>
</footer>`;
export function render(page) {
  const content = {
    index: hero + about + services(true) + gallery + reviews + contact,
    about,
    services: services(),
    gallery,
    contact,
  };
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" type="image/png" href="images/vivilux-nails.png">${seoHead(page, { tel, fb, google, weekdays, desktopHero })}
<link rel="stylesheet" href="./assets/css/common.css"></head><body>
<header class="site-header">${brand}
<button class="menu-toggle" aria-label="Open navigation" aria-controls="nav" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path id="menu-icon" d="M4 6h16M4 12h16M4 18h16"/></svg></button>
<nav class="main-nav" id="nav">${Object.entries(pages)
    .map(
      ([id, label]) =>
        `<a href="${id}.html" ${id === page ? 'class="active" aria-current="page"' : ""}>${label}</a>`,
    )
    .join("")}</nav>
<a class="phone-button" href="${tel}" aria-label="Call to book ${phone}">${icon}<span>${phone}</span></a></header>
<main>${page === "index" ? content.index : content[page].replace("<h2", "<h1").replace("</h2>", "</h1>")}</main>
${footer}
<script type="module" src="./assets/js/main.js"></script></body></html>`;
}
function refreshmentImage(file) {
  return `<img loading="lazy" decoding="async" src="images/refreshments/${file}.webp" alt="">`;
}
function foodMenu(preview) {
  const heading = `<div class="food-heading">
    <p class="eyebrow">Complimentary</p><h3>Food <span>&amp;</span> Drink</h3>
    <p>Enjoy a drink and a sweet treat with every service.</p>
  </div>`;
  return `<article class="refreshments" id="food-drink" data-service-category="9">
    <div class="menu-frame" aria-hidden="true">${'<img src="images/refreshments/corner.svg" alt=""/>'.repeat(4)}</div>
    ${
      preview
        ? `<div class="food-preview">
      <div>${heading}<a class="food-link" href="services.html#food-drink" aria-label="Learn more about Food and Drink">Learn More <span aria-hidden="true">→</span></a></div>
      <div class="drink-trio">${["guava", "trio", "blue-hawaiian"].map(refreshmentImage).join("")}</div>
    </div>`
        : `${heading}
      <div class="food-grid">${refreshments
        .map(
          ([
            file,
            name,
            details,
          ]) => `<figure class="flavor-${file}"><div class="drink-art">${refreshmentImage(file)}</div>
        <figcaption>${name}${details ? `<small>${details}</small>` : ""}</figcaption></figure>`,
        )
        .join("")}</div>`
    }
  </article>`;
}
