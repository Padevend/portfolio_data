import type { Locale } from '../i18n/utils';

export interface SEOProps {
  title: string;
  description: string;
  canonicalUrl: string;
  locale: Locale;
  alternateEnUrl?: string;
  alternateFrUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function buildPersonSchema(params: {
  name: string;
  jobTitle: string;
  description: string;
  url: string;
  affiliation: string;
  location: string;
  sameAs: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: params.name,
    jobTitle: params.jobTitle,
    description: params.description,
    url: params.url,
    affiliation: {
      '@type': 'EducationalOrganization',
      name: params.affiliation,
    },
    homeLocation: {
      '@type': 'Place',
      name: params.location,
    },
    ...(params.sameAs.length > 0 ? { sameAs: params.sameAs } : {}),
  };
}

export function buildArticleSchema(params: {
  title: string;
  description: string;
  url: string;
  author: string;
  datePublished: string;
  dateModified?: string;
  inLanguage: Locale;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.title,
    description: params.description,
    url: params.url,
    inLanguage: params.inLanguage,
    author: {
      '@type': 'Person',
      name: params.author,
    },
    datePublished: params.datePublished,
    ...(params.dateModified ? { dateModified: params.dateModified } : {}),
    ...(params.image ? { image: params.image } : {}),
  };
}

export function buildCreativeWorkSchema(params: {
  name: string;
  description: string;
  url: string;
  author: string;
  inLanguage: Locale;
  keywords: string[];
  datePublished?: string;
  codeRepository?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: params.name,
    description: params.description,
    url: params.url,
    inLanguage: params.inLanguage,
    author: {
      '@type': 'Person',
      name: params.author,
    },
    keywords: params.keywords.join(', '),
    ...(params.datePublished ? { datePublished: params.datePublished } : {}),
    ...(params.codeRepository ? { sameAs: params.codeRepository } : {}),
  };
}
