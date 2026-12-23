import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://excellentacademyschool.in';

const defaultSEO = {
  title: 'Best UP Board School Bridgmanganj | EXCELLENT ACADEMY',
  description:
    'EXCELLENT ACADEMY is a UP Board English medium school in Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157 for Pre-Nursery to Class 10th students.',
  keywords:
    'Best UP Board School in Lalajot Mahulani Bridgmanganj Maharajganj UP273157, UP Board School Admission 2026-27, Top Inter College in Bridgmanganj Maharajganj, EXCELLENT ACADEMY Lalajot Mahulani Bridgmanganj Maharajganj UP273157, Nursery to Class 10th UP Board School',
  siteUrl: SITE_URL,
  image: `${SITE_URL}/logo.png`,
  imageAlt: 'EXCELLENT ACADEMY Official Crest - Lalajot Mahulani, Bridgmanganj, Maharajganj'
};

const fitTitleLength = (rawTitle) => {
  const clean = (rawTitle || defaultSEO.title).replace(/\s+/g, ' ').trim();
  if (clean.length >= 50 && clean.length <= 55) return clean;

  if (clean.length > 55) {
    const brand = ' | EXCELLENT ACADEMY';
    if (clean.includes('|')) {
      const prefix = clean.split('|')[0].trim();
      const maxPrefix = 55 - brand.length;
      if (prefix.length > maxPrefix && maxPrefix >= 20) {
        const sliced = prefix.slice(0, maxPrefix);
        const spaceIdx = sliced.lastIndexOf(' ');
        const cleanPrefix = (spaceIdx >= 15 ? sliced.slice(0, spaceIdx) : sliced).replace(/[,:\-–|]+$/, '').trim();
        const combined = `${cleanPrefix}${brand}`;
        if (combined.length >= 50 && combined.length <= 55) return combined;
        if (combined.length < 50) return `${prefix.slice(0, 55 - brand.length).trim()}${brand}`.slice(0, 55);
      }
    }
    const cut = clean.slice(0, 52);
    const lastSpace = cut.lastIndexOf(' ');
    const base = lastSpace >= 47 ? cut.slice(0, lastSpace) : cut;
    return `${base.replace(/[,:\-–|]+$/, '').trim()}...`;
  }

  const suffix = ' | EXCELLENT ACADEMY, Bridgmanganj, UP';
  const combined = `${clean}${suffix}`;
  if (combined.length >= 50 && combined.length <= 55) return combined;
  if (combined.length > 55) return combined.slice(0, 55).trim();
  return `${clean} — EXCELLENT ACADEMY School, Maharajganj`.slice(0, 55).padEnd(50, ' ');
};

const fitDescriptionLength = (rawDesc) => {
  const clean = (rawDesc || defaultSEO.description).replace(/\s+/g, ' ').trim();
  if (clean.length >= 150 && clean.length <= 155) return clean;

  if (clean.length > 155) {
    const cut = clean.slice(0, 152);
    const lastSpace = cut.lastIndexOf(' ');
    const base = lastSpace >= 147 ? cut.slice(0, lastSpace) : cut;
    return `${base.replace(/[,;:\-–]+$/, '').trim()}...`;
  }

  const tail = ' EXCELLENT ACADEMY, Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157.';
  const needPeriod = /[.!?]$/.test(clean) ? clean : `${clean}.`;
  const combined = `${needPeriod}${tail}`;
  if (combined.length >= 150 && combined.length <= 155) return combined;
  if (combined.length > 155) {
    const cut = combined.slice(0, 155);
    const lastSpace = cut.lastIndexOf(' ');
    if (lastSpace >= 150) return cut.slice(0, lastSpace);
    return `${combined.slice(0, 152).trimEnd()}...`;
  }
  return `${combined} Admission & UP Board guidance.`.slice(0, 155);
};

const normalizePath = (rawPath) => {
  if (!rawPath || rawPath === '/') return '/';
  const withLeadingSlash = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  return withLeadingSlash.replace(/\/+$/, '') || '/';
};

const toIsoDate = (dateString) => {
  if (!dateString) return undefined;
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString().split('T')[0];
};

const SEO = ({
  title = defaultSEO.title,
  description = defaultSEO.description,
  keywords = defaultSEO.keywords,
  path,
  image = defaultSEO.image,
  imageAlt = defaultSEO.imageAlt,
  type = 'website',
  noIndex = false,
  schemaType = 'WebPage',
  breadcrumbs = [],
  articleMeta = null,
  extraSchema = null
}) => {
  const fittedTitle = fitTitleLength(title);
  const fittedDescription = fitDescriptionLength(description);
  const location = useLocation();
  const normalizedPath = normalizePath(path !== undefined ? path : location.pathname);
  const currentUrl = normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;
  const resolvedImage = image?.startsWith('http') ? image : `${SITE_URL}${image?.startsWith('/') ? image : `/${image || 'logo.png'}`}`;

  const schoolNode = {
    '@type': 'School',
    '@id': `${SITE_URL}/#school`,
    name: 'EXCELLENT ACADEMY',
    alternateName: ['Excellent Academy School', 'Excellent Academy Bridgmanganj'],
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/logo.png`
    },
    image: `${SITE_URL}/logo.png`,
    description: defaultSEO.description,
    slogan: 'Education With Ethics',
    hasCredential: 'UP Board Recognised English Medium School (Nursery to Class 10th)',
    knowsAbout: [
      'UP Board Curriculum (UPMSP)',
      'Nursery to Class 10th Education',
      'Mathematics, Science & Languages',
      'Computer & STEM Practicals',
      'Value Education With Ethics'
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Lalajot Mahulani, Bridgmanganj',
      addressLocality: 'Pharenda, Maharajganj',
      addressRegion: 'Uttar Pradesh',
      postalCode: '273157',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 27.1983,
      longitude: 83.1964
    },
    hasMap: 'https://www.google.com/maps/search/?api=1&query=27.1983,83.1964',
    areaServed: ['Lalajot Mahulani', 'Bridgmanganj', 'Brijmanganj', 'Pharenda', 'Maharajganj', '273157'],
    telephone: ['+91-9670487829', '+91-8795373906'],
    email: 'info@excellentacademyschool.in',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+91-9670487829',
        contactType: 'admissions',
        email: 'admission@excellentacademyschool.in',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi']
      },
      {
        '@type': 'ContactPoint',
        telephone: '+91-8795373906',
        contactType: 'customer service',
        email: 'info@excellentacademyschool.in',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi']
      }
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '14:00'
      }
    ],
    sameAs: [
      'https://excellentacademyschool.in',
      'https://student.excellentacademyschool.in/',
      'https://wa.me/919670487829'
    ]
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: 'EXCELLENT ACADEMY',
    description: defaultSEO.description,
    publisher: { '@id': `${SITE_URL}/#school` },
    inLanguage: 'en-IN'
  };

  const breadcrumbId = `${currentUrl}#breadcrumb`;
  const webPageNode = {
    '@type': schemaType,
    '@id': `${currentUrl}#webpage`,
    url: currentUrl,
    name: fittedTitle,
    description: fittedDescription,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#school` },
    inLanguage: 'en-IN',
    ...(breadcrumbs.length > 0 ? { breadcrumb: { '@id': breadcrumbId } } : {})
  };

  const graph = [schoolNode, websiteNode, webPageNode];

  if (breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: breadcrumbs.map((crumb, idx) => {
        const crumbPath = normalizePath(crumb.path);
        const itemUrl = crumbPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${crumbPath}`;
        return {
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: itemUrl
        };
      })
    });
  }

  if (extraSchema) {
    const extras = Array.isArray(extraSchema) ? extraSchema : [extraSchema];
    graph.push(...extras);
  }

  const jsonLdSchema = {
    '@context': 'https://schema.org',
    '@graph': graph
  };

  const publishedIso = articleMeta?.publishedTime ? toIsoDate(articleMeta.publishedTime) : undefined;

  return (
    <Helmet>
      <html lang="en" />
      <title>{fittedTitle}</title>
      <meta name="description" content={fittedDescription} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="EXCELLENT ACADEMY" />
      <meta
        name="robots"
        content={
          noIndex
            ? 'noindex, nofollow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      <meta name="geo.region" content="IN-UP" />
      <meta name="geo.placename" content="Lalajot Mahulani, Bridgmanganj, Maharajganj, Uttar Pradesh 273157" />
      <meta name="geo.position" content="27.1983;83.1964" />
      <meta name="ICBM" content="27.1983, 83.1964" />
      {!noIndex && <link rel="canonical" href={currentUrl} />}

      {/* Open Graph / Facebook */}
      <meta property="og:locale" content="en_IN" />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="EXCELLENT ACADEMY" />
      <meta property="og:title" content={fittedTitle} />
      <meta property="og:description" content={fittedDescription} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:image" content={resolvedImage} />
      <meta property="og:image:alt" content={imageAlt} />

      {type === 'article' && publishedIso && (
        <meta property="article:published_time" content={publishedIso} />
      )}
      {type === 'article' && articleMeta?.author && (
        <meta property="article:author" content={articleMeta.author} />
      )}
      {type === 'article' && articleMeta?.section && (
        <meta property="article:section" content={articleMeta.section} />
      )}

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fittedTitle} />
      <meta name="twitter:description" content={fittedDescription} />
      <meta name="twitter:image" content={resolvedImage} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {/* Structured Data JSON-LD */}
      {!noIndex && (
        <script type="application/ld+json">{JSON.stringify(jsonLdSchema)}</script>
      )}
    </Helmet>
  );
};

export default SEO;
