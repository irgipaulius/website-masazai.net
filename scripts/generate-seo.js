#!/usr/bin/env node
/**
 * generate-seo.js
 * Runs as "prebuild" before every `npm run build`.
 * Reads src/data/services.js, builds LocalBusiness + hasOfferCatalog JSON-LD,
 * and injects it into public/index.html at <!-- JSON_LD_PLACEHOLDER -->.
 */

const fs = require("fs");
const path = require("path");
const vm = require("vm");

// ─── Load services data without ES module toolchain ──────────────────────
function loadPricingPanel() {
  const filePath = path.join(__dirname, "../src/data/services.js");
  let src = fs.readFileSync(filePath, "utf8");
  src = src.replace(/export const /g, "const ");
  src += "\n__result__ = { SERVICES, SERVICE_GROUPS };";
  const sandbox = { __result__: null };
  vm.runInNewContext(src, sandbox);
  return sandbox.__result__;
}

// ─── Strip markdown syntax to plain text ────────────────────────────────────
function stripMarkdown(md) {
  return md
    .replace(/!\[.*?\]\(.*?\)/g, "")        // images
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // links
    .replace(/#{1,6}\s+/gm, "")             // headings
    .replace(/\*\*(.*?)\*\*/g, "$1")        // bold
    .replace(/\*(.*?)\*/g, "$1")            // italic
    .replace(/^\s*[-*+]\s+/gm, "")         // list bullets
    .replace(/\|[^\n]+\|/g, "")            // table rows
    .replace(/[-:]+\|[-: |]+/g, "")        // table separators
    .replace(/&nbsp;/g, " ")               // html entities
    .replace(/&euro;/g, "€")
    .replace(/\n{2,}/g, " ")
    .replace(/\n/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

// ─── Business constants ───────────────────────────────────────────────────────
const BUSINESS = {
  name: "Masažas Pas Jeleną",
  url: "https://masazai.net",
  telephone: "+37067273695",
  description:
    "Profesionalus privatus masažas Kaune, Gričiupyje. Vakuuminis masažas Starvac SP2 aparatu, " +
    "terapinis ir sportinis masažas, chiromasažas, nėščiųjų, segmentinis sprando masažas ir kt. Virš 30 metų patirtis.",
  priceRange: "€–€€",
  facebook: "https://www.facebook.com/Masazuotoja",
  neighbourhood: "Gričiupis",
  city: "Kaunas",
  country: "LT",
  image: "https://masazai.net/images/starvac-sp2-vakuuminio-masazo-aparatas.jpg",
};

// ─── Build JSON-LD ────────────────────────────────────────────────────────────
function buildJsonLd(pricingPanel) {

  const groups = {};
  pricingPanel.SERVICES.forEach((svc) => {
    const offer = {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: svc.name,
        description: stripMarkdown(svc.description).slice(0, 300),
      },
      price: String(svc.price),
      priceCurrency: "EUR",
    };
    (groups[svc.group] = groups[svc.group] || []).push(offer);
  });
  const offers = Object.entries(groups).map(([name, itemListElement]) => ({
    "@type": "OfferCatalog",
    name,
    itemListElement,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: BUSINESS.name,
    image: BUSINESS.image,
    areaServed: "Kaunas",
    url: BUSINESS.url,
    telephone: BUSINESS.telephone,
    description: BUSINESS.description,
    priceRange: BUSINESS.priceRange,
    address: {
      "@type": "PostalAddress",
      addressLocality: BUSINESS.city,
      addressRegion: "Kauno apskritis",
      addressCountry: BUSINESS.country,
      description: BUSINESS.neighbourhood,
    },
    sameAs: [BUSINESS.facebook],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Masažo paslaugos ir kainos",
      itemListElement: offers,
    },
  };

  return JSON.stringify(jsonLd, null, 2);
}

// ─── Inject into index.html ───────────────────────────────────────────────────
function injectIntoHtml(jsonLdString) {
  const htmlPath = path.join(__dirname, "../public/index.html");
  let html = fs.readFileSync(htmlPath, "utf8");

  const scriptTag = `<script type="application/ld+json">\n${jsonLdString}\n</script>`;

  if (html.includes("<!-- JSON_LD_PLACEHOLDER -->")) {
    html = html.replace("<!-- JSON_LD_PLACEHOLDER -->", scriptTag);
  } else if (html.includes('<script type="application/ld+json">')) {
    html = html.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      scriptTag
    );
  } else {
    html = html.replace("</head>", `  ${scriptTag}\n</head>`);
  }

  fs.writeFileSync(htmlPath, html, "utf8");
  console.log("✅ SEO JSON-LD injected into public/index.html");
}

// ─── Run ──────────────────────────────────────────────────────────────────────
try {
  const pricingPanel = loadPricingPanel();
  const jsonLdString = buildJsonLd(pricingPanel);
  injectIntoHtml(jsonLdString);
} catch (err) {
  console.error("❌ generate-seo.js failed:", err.message);
  process.exit(1);
}
