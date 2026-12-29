const origin = "https://viviluxnailsnewton.com";
const metadata = {
  index: [
    "Vivilux Nails | Nail Salon in Newton, MA",
    "Book a manicure, spa pedicure or custom nail art at Vivilux Nails in Newton, MA. Visit us at 150 California St, Room 509. Call (617) 283-5167.",
    "WebPage",
  ],
  about: [
    "About Vivilux Nails | Nail Care in Newton, MA",
    "Learn how Vivilux Nails in Newton cares for your nails, from single-use tools and sterilization to our choice of products. See our daily hours.",
    "AboutPage",
  ],
  services: [
    "Nail Services & Prices in Newton, MA | Vivilux Nails",
    "Compare prices for manicures, pedicures, BIAB, builder gel, Gel-X, dip powder and waxing at Vivilux Nails in Newton. Classic manicures start at $28.",
    "CollectionPage",
  ],
  gallery: [
    "Nail Art Gallery & Manicure Ideas | Vivilux Nails, Newton",
    "Explore sheer pink polish, burgundy almond nails, floral gold accents and classic French tips for your next manicure at Vivilux Nails in Newton, MA.",
    "ImageGallery",
  ],
  contact: [
    "Contact Vivilux Nails | Hours & Directions in Newton, MA",
    "Find Vivilux Nails at 150 California St, Room 509, Newton, MA 02458. Open Monday to Saturday 9:30 AM to 7 PM and Sunday 10 AM to 5:30 PM. Call (617) 283-5167.",
    "ContactPage",
  ],
};
const urlFor = (page) =>
  origin + (page === "index" ? "/" : "/" + page + ".html");
const escape = (text) =>
  text.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
export function searchFiles() {
  const urls = Object.keys(metadata)
    .map((page) => `  <url><loc>${urlFor(page)}</loc></url>`)
    .join("\n");
  return {
    "robots.txt": `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
    "sitemap.xml": `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  };
}

export function seoHead(page, { tel, fb, google, weekdays, desktopHero }) {
  const [title, description, type] = metadata[page];
  const url = urlFor(page);
  const image = origin + "/" + desktopHero;
  const salon = {
    "@type": "NailSalon",
    "@id": origin + "/#salon",
    name: "Vivilux Nails",
    url: origin + "/",
    image,
    logo: origin + "/images/vivilux-nails.png",
    telephone: tel.slice(4),
    address: {
      "@type": "PostalAddress",
      streetAddress: "150 California St, Room 509",
      addressLocality: "Newton",
      addressRegion: "MA",
      postalCode: "02458",
      addressCountry: "US",
    },
    sameAs: [fb, google],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: weekdays.slice(0, 6),
        opens: "09:30",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "10:00",
        closes: "17:30",
      },
    ],
  };
  const webPage = {
    "@type": type,
    "@id": url + "#page",
    url,
    name: title,
    description,
    inLanguage: "en-US",
    about: { "@id": salon["@id"] },
  };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [salon, webPage],
  };
  return `<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_US">
<meta property="og:site_name" content="Vivilux Nails">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:image" content="${image}">
<meta property="og:image:alt" content="Soft nude manicure and a ring among white daisies">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(description)}">
<meta name="twitter:image" content="${image}">
<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}
