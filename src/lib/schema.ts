// JSON-LD (schema.org) in un unico @graph per pagina: entità collegate da @id stabili.
import { site, qualifiche, incarichi } from "../data/site";
import { servizi } from "../data/servizi";
import { media } from "./media";
import { plain } from "./md";

export const abs = (path: string) => new URL(path, site.url).href;
export type Crumb = { name: string; path: string };

const ORG = abs("/#studio");
const WEBSITE = abs("/#website");
const LOGO = abs("/#logo");
export const PERSON = abs("/chi-sono/#matteo-casari");

export const imageObject = (id: string, extra: Record<string, unknown> = {}) => {
  const m = media(id);
  return { "@type": "ImageObject", contentUrl: abs(m.large), url: abs(m.large), width: m.widths.at(-1), height: Math.round(m.widths.at(-1)! / m.ratio), caption: m.alt, ...extra };
};

const address = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  postalCode: site.address.postalCode,
  addressLocality: site.address.city,
  addressRegion: site.address.province,
  addressCountry: "IT",
};

export function organization() {
  return {
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": ORG,
    additionalType: "https://www.wikidata.org/wiki/Q42973",
    name: site.name,
    alternateName: [site.fullName, "Studio di Architettura in Mirandola Matteo Casari Architetto", "Arch. Matteo Casari", "Matteo Casari @rchitetto"],
    description: site.description,
    url: abs("/"),
    email: site.email,
    telephone: site.phone.tel,
    vatID: `IT${site.piva}`,
    taxID: site.piva,
    priceRange: "€€",
    foundingDate: String(site.studioSince),
    logo: { "@type": "ImageObject", "@id": LOGO, url: abs("/logo-matteo-casari-architetto.png"), width: 800, height: 800, caption: "Logo Matteo Casari Architetto" },
    image: [imageObject("home/architettura"), imageObject("progetti/villa-molza/foto-01"), imageObject("progetti/cimitero-san-possidonio/foto-03")],
    address,
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}`,
    contactPoint: { "@type": "ContactPoint", telephone: site.phone.tel, email: site.email, contactType: "customer service", areaServed: "IT", availableLanguage: ["it"] },
    areaServed: site.areaServed.map((name) => ({ "@type": /Provincia|Emilia/.test(name) ? "AdministrativeArea" : "City", name })),
    founder: { "@id": PERSON },
    employee: { "@id": PERSON },
    knowsAbout: ["Progettazione architettonica", "Progettazione urbanistica", "Direzione lavori", "Collaudo", "Restauro", "Architettura d'interni", "Rendering architettonico", "Acustica ambientale", "Acustica edilizia", "Requisiti acustici passivi", "Valutazione di impatto acustico", "Certificazione energetica", "APE", "Sisma Bonus", "Miglioramento sismico", "Ricostruzione post-sisma Emilia 2012", "Coordinamento sicurezza cantieri", "D.Lgs. 81/2008", "Garden design", "Progettazione giardini", "Valutazioni immobiliari", "Conformità urbanistica e catastale", "Piani di sicurezza per manifestazioni di pubblico spettacolo", "Light Steel Frame", "Isotex", "X-LAM"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servizi dello studio di architettura Matteo Casari",
      itemListElement: servizi.map((s) => ({ "@type": "Offer", itemOffered: { "@id": abs(`/${s.slug}/#servizio`) } })),
    },
    disambiguatingDescription: "Studio di architettura dell'Arch. Matteo Casari con sede a Mirandola (MO), nella bassa modenese. Non è lo studio \"Matteo Casari Architetti\" di Verdellino (BG).",
    sameAs: [site.facebook, "https://matteocasariarchitetto.weebly.com/", "https://www.paginegialle.it/arch-matteo-casari-mirandola"],
  };
}

export function person() {
  return {
    "@type": "Person",
    "@id": PERSON,
    name: "Matteo Casari",
    givenName: "Matteo",
    familyName: "Casari",
    honorificPrefix: "Arch.",
    jobTitle: "Architetto",
    description: "Architetto a Mirandola (MO), tecnico competente in acustica ambientale, coordinatore della sicurezza, garden designer, certificatore energetico e CTU presso il Tribunale di Modena. Autore del romanzo Skypass.",
    birthPlace: { "@type": "Place", name: "Mirandola" },
    image: imageObject("chi-sono/ritratto"),
    worksFor: { "@id": ORG },
    workLocation: { "@type": "Place", name: "Mirandola", address },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Università degli Studi di Firenze" },
      { "@type": "HighSchool", name: "I.T.G. G. Guarini di Modena" },
    ],
    disambiguatingDescription: "Architetto nato a Mirandola nel 1978, con studio a Mirandola (MO), iscritto all'Ordine degli Architetti di Modena con il n. 678; consigliere dell'Ordine degli Architetti di Modena dal 2025. Non va confuso con lo studio \"Matteo Casari Architetti\" di Verdellino (BG).",
    memberOf: [{ "@type": "OrganizationRole", roleName: "Iscritto n. 678", memberOf: { "@type": "Organization", name: "Ordine degli Architetti, Pianificatori, Paesaggisti e Conservatori della Provincia di Modena", url: "https://www.ordinearchitetti.mo.it/" } }],
    hasCredential: qualifiche.map((q) => ({ "@type": "EducationalOccupationalCredential", name: q })),
    hasOccupation: { "@type": "Occupation", name: "Architetto", occupationLocation: { "@type": "City", name: "Mirandola" } },
    award: incarichi,
    knowsAbout: ["Architettura", "Acustica ambientale", "Sicurezza nei cantieri", "Garden design", "Certificazione energetica", "Ricostruzione post-sisma"],
    sameAs: [site.facebookPersonal, "https://www.linkedin.com/in/matteo-casari-2b206746/"],
    // fonte terza autorevole che lo nomina come consigliere (pagina del Consiglio dell'Ordine)
    subjectOf: { "@type": "WebPage", name: "Consiglio dell'Ordine degli Architetti PPC della Provincia di Modena", url: "https://www.ordinearchitetti.mo.it/ordine/consiglio/" },
  };
}

// Guide (pagine domanda → risposta): Article con autore, date e fonti citate
export function articleSchema(o: { path: string; headline: string; description: string; image: string; published: string; modified: string; about?: string[]; citations?: string[] }) {
  const url = abs(o.path);
  return {
    "@type": "Article",
    "@id": `${url}#articolo`,
    headline: o.headline,
    description: o.description,
    image: imageObject(o.image),
    datePublished: o.published,
    dateModified: o.modified,
    inLanguage: "it-IT",
    author: { "@id": PERSON },
    publisher: { "@id": ORG },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    isPartOf: { "@id": abs("/guide/#raccolta") },
    ...(o.about?.length ? { about: o.about.map((name) => ({ "@type": "Thing", name })) } : {}),
    ...(o.citations?.length ? { citation: o.citations } : {}),
  };
}

export function website() {
  return { "@type": "WebSite", "@id": WEBSITE, url: abs("/"), name: site.name, description: site.tagline, inLanguage: "it-IT", publisher: { "@id": ORG } };
}

export function webPage(o: { path: string; title: string; description: string; image?: string; type?: string; crumbs?: Crumb[]; published?: Date; modified?: Date }) {
  const url = abs(o.path);
  return {
    "@type": o.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: o.title,
    description: o.description,
    inLanguage: "it-IT",
    isPartOf: { "@id": WEBSITE },
    about: { "@id": ORG },
    ...(o.image ? { primaryImageOfPage: imageObject(o.image) } : {}),
    ...(o.crumbs?.length ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    ...(o.published ? { datePublished: o.published.toISOString() } : {}),
    ...(o.modified ? { dateModified: o.modified.toISOString() } : {}),
  };
}

export function breadcrumb(path: string, crumbs: Crumb[]) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(path)}#breadcrumb`,
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

export function faqPage(path: string, faq: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${abs(path)}#faq`,
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function serviceSchema(slug: string) {
  const s = servizi.find((x) => x.slug === slug)!;
  return {
    "@type": "Service",
    "@id": abs(`/${s.slug}/#servizio`),
    name: s.name,
    serviceType: s.serviceType,
    description: plain(s.lead),
    url: abs(`/${s.slug}/`),
    image: imageObject(s.hero),
    provider: { "@id": ORG },
    areaServed: [{ "@type": "City", name: "Mirandola" }, { "@type": "AdministrativeArea", name: "Provincia di Modena" }, { "@type": "AdministrativeArea", name: "Emilia-Romagna" }],
    audience: { "@type": "Audience", audienceType: "Privati, condomini, imprese, enti pubblici, organizzatori di eventi e studi tecnici" },
  };
}

export const videoObject = (v: { id: string; thumb: string; title: string }, description: string, date?: string) => ({
  "@type": "VideoObject",
  name: v.title,
  description,
  thumbnailUrl: abs(media(v.thumb).large),
  embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
  contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
  ...(date ? { uploadDate: date } : {}),
});
