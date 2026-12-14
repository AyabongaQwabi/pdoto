/**
 * Central SEO helpers: canonical base URL, absolute URL builder, and shared
 * JSON-LD building blocks (Person/MusicGroup, Organization, WebSite).
 *
 * NEXT_PUBLIC_SITE_URL overrides the domain. It falls back to the live domain,
 * so a deploy without the variable never publishes localhost URLs.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.SITE_URL ||
  "https://pdoto.umculo.app"
).replace(/\/+$/, "");

export function absoluteUrl(path: string = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath}`;
}

export const SITE_NAME = "PdotO";

export const ARTIST_PERSON_ID = `${SITE_URL}/#person`;
export const ARTIST_MUSICGROUP_ID = `${SITE_URL}/#musicgroup`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const artistSameAs = [
  "https://music.apple.com/us/artist/pdoto/640037749",
  "https://www.okayafrica.com/interview-pdot-os-recently-completed-trilogy-of-albums-tells-a-tragic-tale-of-forbidden-love/112091"
];

/** Person JSON-LD node for Siphelele Mnyande / PdotO. */
export function personJsonLd() {
  return {
    "@type": "Person",
    "@id": ARTIST_PERSON_ID,
    name: "Siphelele Mnyande",
    alternateName: "PdotO",
    url: absoluteUrl("/about"),
    image: absoluteUrl("/images/gallery-portrait.jpg"),
    birthPlace: "East London, Eastern Cape, South Africa",
    nationality: "South African",
    jobTitle: ["Rapper", "Songwriter"],
    sameAs: artistSameAs
  };
}

/** MusicGroup JSON-LD node, linked to the Person as its member. */
export function musicGroupJsonLd() {
  return {
    "@type": "MusicGroup",
    "@id": ARTIST_MUSICGROUP_ID,
    name: "PdotO",
    url: SITE_URL,
    image: absoluteUrl("/images/hero-portrait.jpg"),
    genre: "Hip hop",
    foundingLocation: {
      "@type": "Place",
      name: "East London, Eastern Cape, South Africa"
    },
    member: { "@id": ARTIST_PERSON_ID },
    sameAs: artistSameAs
  };
}

/** WebSite JSON-LD with SearchAction (music catalogue filter doubles as on-site search). */
export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: `${SITE_NAME} Official Website`,
    description: "The official archive and music store for South African rapper and songwriter PdotO.",
    publisher: { "@id": ARTIST_MUSICGROUP_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/music?format={format}`
      },
      "query-input": "required name=format"
    }
  };
}

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

export function jsonLdScriptProps(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
