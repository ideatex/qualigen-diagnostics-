/**
 * schema.org JSON-LD builders. Every node uses a stable @id so pages can
 * reference the clinic and website without repeating them.
 */
import { AREAS_SERVED, LEAD_DOCTOR, SERVICES, SITE_CONFIG } from './data';
import { absoluteUrl, DEFAULT_OG_IMAGE } from './seo';

type Service = (typeof SERVICES)[number];
type Json = Record<string, unknown>;

export const ORG_ID = absoluteUrl('/#organization');
export const WEBSITE_ID = absoluteUrl('/#website');
export const DOCTOR_ID = absoluteUrl('/about#dr-dinakaran');

/** How each service is described in schema.org terms. */
const SERVICE_SCHEMA: Record<string, Json> = {
  'ultrasound-scan': { '@type': 'ImagingTest', imagingTechnique: 'https://schema.org/Ultrasound', relevantSpecialty: 'https://schema.org/Radiography' },
  doppler: { '@type': 'ImagingTest', imagingTechnique: 'https://schema.org/Ultrasound', relevantSpecialty: 'https://schema.org/Cardiovascular' },
  'digital-xray': { '@type': 'ImagingTest', imagingTechnique: 'https://schema.org/XRay', relevantSpecialty: 'https://schema.org/Radiography' },
  echo: { '@type': 'ImagingTest', imagingTechnique: 'https://schema.org/Ultrasound', relevantSpecialty: 'https://schema.org/Cardiovascular' },
  'ecg-test': { '@type': 'MedicalTest', relevantSpecialty: 'https://schema.org/Cardiovascular' },
  'pft-test': { '@type': 'MedicalTest', relevantSpecialty: 'https://schema.org/Pulmonary' },
  'biochemistry-lab-tests': { '@type': 'BloodTest', relevantSpecialty: 'https://schema.org/LaboratoryScience' },
  'hormone-assay': { '@type': 'BloodTest', relevantSpecialty: 'https://schema.org/Endocrine' },
  'microbiology-testing': { '@type': 'MedicalTest', relevantSpecialty: 'https://schema.org/Infectious' },
  'pathology-services': { '@type': 'PathologyTest', relevantSpecialty: 'https://schema.org/Pathology' },
};

/** The test or service itself, as a schema.org entity. */
function serviceEntity(service: Service): Json {
  const url = absoluteUrl(`/services/${service.slug}`);
  const base = {
    '@id': `${url}#service`,
    name: service.title,
    alternateName: service.alternateNames,
    description: service.summary,
    url,
    image: absoluteUrl(service.image),
  };
  const kind = SERVICE_SCHEMA[service.slug];
  if (kind) return { ...kind, ...base };
  // Consultations are services the clinic provides rather than tests.
  return { '@type': 'MedicalProcedure', procedureType: 'https://schema.org/NoninvasiveProcedure', ...base };
}

export function organizationSchema(): Json {
  const { addressParts: a, geo, openingHours: h } = SITE_CONFIG;
  return {
    '@type': ['MedicalClinic', 'DiagnosticLab'],
    '@id': ORG_ID,
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: absoluteUrl('/'),
    logo: { '@type': 'ImageObject', url: absoluteUrl('/logo.png'), width: 900, height: 220 },
    image: [absoluteUrl(DEFAULT_OG_IMAGE), absoluteUrl('/images/clinic-reception.jpg')],
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.streetAddress,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: geo.latitude, longitude: geo.longitude },
    hasMap: SITE_CONFIG.mapsUrl,
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes },
    ],
    contactPoint: [SITE_CONFIG.phone, SITE_CONFIG.phone2].filter(Boolean).map((telephone) => ({
      '@type': 'ContactPoint',
      telephone,
      contactType: 'customer service',
      areaServed: 'IN',
    })),
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    medicalSpecialty: [
      'https://schema.org/Radiography',
      'https://schema.org/Cardiovascular',
      'https://schema.org/Pulmonary',
      'https://schema.org/LaboratoryScience',
      'https://schema.org/Pathology',
      'https://schema.org/Endocrine',
    ],
    areaServed: [
      { '@type': 'City', name: 'Chennai' },
      ...AREAS_SERVED.map((name) => ({ '@type': 'Place', name: `${name}, Chennai` })),
    ],
    availableService: SERVICES.map((s) => ({ '@id': absoluteUrl(`/services/${s.slug}#service`), name: s.title, '@type': (SERVICE_SCHEMA[s.slug]?.['@type'] as string) ?? 'MedicalProcedure' })),
    parentOrganization: { '@type': 'Organization', name: SITE_CONFIG.parentCompany },
    employee: { '@id': DOCTOR_ID },
  };
}

export function doctorSchema(): Json {
  return {
    '@type': 'Physician',
    '@id': DOCTOR_ID,
    name: LEAD_DOCTOR.name,
    honorificSuffix: LEAD_DOCTOR.credentials,
    description: LEAD_DOCTOR.description,
    url: absoluteUrl('/about'),
    medicalSpecialty: 'https://schema.org/PrimaryCare',
    worksFor: { '@id': ORG_ID },
    sameAs: LEAD_DOCTOR.sameAs,
  };
}

export function websiteSchema(): Json {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: absoluteUrl('/'),
    name: SITE_CONFIG.name,
    inLanguage: 'en-IN',
    publisher: { '@id': ORG_ID },
  };
}

/** Site-wide graph rendered once in the root layout. */
export function siteGraph(): Json {
  return { '@context': 'https://schema.org', '@graph': [organizationSchema(), doctorSchema(), websiteSchema()] };
}

export function breadcrumbSchema(crumbs: { label: string; href?: string }[], currentPath?: string): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => {
      const href = c.href ?? (i === crumbs.length - 1 ? currentPath : undefined);
      return {
        '@type': 'ListItem',
        position: i + 1,
        name: c.label,
        ...(href ? { item: absoluteUrl(href) } : {}),
      };
    }),
  };
}

export function faqSchema(items: { question: string; answer: string }[], path: string): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': absoluteUrl(`${path}#faq`),
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

/** A service page: the page itself plus the test or service it describes. */
export function servicePageSchema(service: Service): Json {
  const path = `/services/${service.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': absoluteUrl(path),
    url: absoluteUrl(path),
    name: `${service.title} in Thoraipakkam, Chennai`,
    description: service.metaDescription,
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
    about: serviceEntity(service),
    mainEntity: { '@id': absoluteUrl(`${path}#service`) },
    audience: { '@type': 'MedicalAudience', audienceType: 'Patient' },
  };
}

/** List of services for the /services hub. */
export function serviceListSchema(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Diagnostic services at Qualigen Diagnostics',
    itemListElement: SERVICES.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: absoluteUrl(`/services/${s.slug}`),
      name: s.title,
    })),
  };
}

interface ArticleInput {
  slug: string;
  title: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  about?: Service[];
}

export function articleSchema(a: ArticleInput): Json {
  const url = absoluteUrl(`/blog/${a.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    headline: a.title,
    description: a.description,
    image: [absoluteUrl(a.image)],
    datePublished: a.datePublished,
    dateModified: a.dateModified ?? a.datePublished,
    inLanguage: 'en-IN',
    author: { '@id': ORG_ID, '@type': 'Organization', name: SITE_CONFIG.name, url: absoluteUrl('/') },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': WEBSITE_ID },
    ...(a.about?.length
      ? { about: a.about.map((s) => ({ '@id': absoluteUrl(`/services/${s.slug}#service`), name: s.title })) }
      : {}),
  };
}
