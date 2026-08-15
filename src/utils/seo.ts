import { Product, ProductCategory } from '../types';

export const SITE_URL = 'https://adnanarainking30-commits.github.io/ADNANX-PREMIUMM';
export const SITE_NAME = 'ADNANX PREMIUM Digital Store';
export const DEFAULT_TITLE = 'ADNANX PREMIUM - AI Tools, Digital Subscriptions & Premium Services';
export const DEFAULT_DESCRIPTION = 'ADNANX PREMIUM is a digital store for AI tools, video creation tools, design software, productivity services and premium digital subscriptions. Browse products and order directly through WhatsApp.';
export const DEFAULT_KEYWORDS = 'ADNANX PREMIUM, ADNANX Premium Digital Store, digital store Pakistan, AI tools Pakistan, AI tools reseller, AI subscription reseller, premium digital services, AI software subscriptions, AI video tools, AI image tools, AI voice tools, video editing tools, design software, productivity tools, Google AI Pro, Veo 3, Veo AI, Kling AI, Leonardo AI, ElevenLabs, vidIQ, CapCut Pro, Adobe Creative Cloud, Canva, Duolingo, LinkedIn Premium, Microsoft 365, Zoom Pro, YouTube Premium, Netflix, Amazon Prime, Spotify Premium';
export const DEFAULT_IMAGE = `${SITE_URL}/hero-store-isometric.svg`;

export interface SEOConfig {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'product';
  breadcrumbs?: { name: string; url: string }[];
  product?: Product;
}

export function updatePageSEO(config: SEOConfig) {
  if (typeof document === 'undefined') return;

  const title = config.title || DEFAULT_TITLE;
  const description = config.description || DEFAULT_DESCRIPTION;
  const keywords = config.keywords || DEFAULT_KEYWORDS;
  const canonicalUrl = config.canonicalUrl || (typeof window !== 'undefined' ? window.location.href : SITE_URL);
  const ogImage = config.ogImage || DEFAULT_IMAGE;
  const ogType = config.ogType || (config.product ? 'product' : 'website');

  // 1. Update Title
  document.title = title;

  // 2. Update Meta Description
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', description);

  // 3. Update Meta Keywords
  let metaKeywords = document.querySelector('meta[name="keywords"]');
  if (!metaKeywords) {
    metaKeywords = document.createElement('meta');
    metaKeywords.setAttribute('name', 'keywords');
    document.head.appendChild(metaKeywords);
  }
  metaKeywords.setAttribute('content', keywords);

  // 4. Update Canonical Link
  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  // 5. Open Graph Meta Tags
  const ogTags: Record<string, string> = {
    'og:title': title,
    'og:description': description,
    'og:url': canonicalUrl,
    'og:image': ogImage,
    'og:type': ogType,
    'og:site_name': SITE_NAME,
    'og:locale': 'en_PK'
  };

  Object.entries(ogTags).forEach(([prop, val]) => {
    let el = document.querySelector(`meta[property="${prop}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('property', prop);
      document.head.appendChild(el);
    }
    el.setAttribute('content', val);
  });

  // 6. Twitter Meta Tags
  const twitterTags: Record<string, string> = {
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': ogImage
  };

  Object.entries(twitterTags).forEach(([name, val]) => {
    let el = document.querySelector(`meta[name="${name}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('name', name);
      document.head.appendChild(el);
    }
    el.setAttribute('content', val);
  });

  // 7. Structured Data (JSON-LD)
  updateStructuredData(config, title, description, canonicalUrl, ogImage);
}

function updateStructuredData(
  config: SEOConfig,
  title: string,
  description: string,
  canonicalUrl: string,
  ogImage: string
) {
  let script = document.getElementById('structured-data-dynamic') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'structured-data-dynamic';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const schemas: any[] = [];

  // WebSite schema
  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    'name': SITE_NAME,
    'url': SITE_URL,
    'description': DEFAULT_DESCRIPTION,
    'potentialAction': {
      '@type': 'SearchAction',
      'target': `${SITE_URL}/products?search={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  });

  // Organization schema
  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'OnlineStore',
    'name': 'ADNANX PREMIUM',
    'legalName': 'ADNANX PREMIUM Digital Store',
    'url': SITE_URL,
    'logo': `${SITE_URL}/hero-store-isometric.svg`,
    'description': 'Independent digital services reseller providing authentic AI tools, video creation licenses, productivity services, and streaming subscriptions in Pakistan and worldwide.',
    'telephone': '+923108690538',
    'currenciesAccepted': 'PKR, USD, USDT',
    'paymentAccepted': 'JazzCash, EasyPaisa, Raast Bank Transfer, Binance Pay',
    'priceRange': 'PKR 260 - PKR 7080',
    'contactPoint': {
      '@type': 'ContactPoint',
      'telephone': '+923108690538',
      'contactType': 'customer support',
      'availableLanguage': ['English', 'Urdu']
    }
  });

  // Breadcrumbs schema
  if (config.breadcrumbs && config.breadcrumbs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': config.breadcrumbs.map((b, index) => ({
        '@type': 'ListItem',
        'position': index + 1,
        'name': b.name,
        'item': b.url.startsWith('http') ? b.url : `${SITE_URL}${b.url}`
      }))
    });
  }

  // Product schema if active page is a product
  if (config.product) {
    const prod = config.product;
    const defaultPlan = prod.plans[0];
    const absImage = prod.image.startsWith('http') ? prod.image : `${SITE_URL}${prod.image}`;

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Product',
      'name': prod.seoTitle || prod.name,
      'image': [absImage],
      'description': prod.seoDescription || prod.description || prod.tagline,
      'sku': prod.id,
      'brand': {
        '@type': 'Brand',
        'name': 'ADNANX PREMIUM'
      },
      'offers': {
        '@type': 'Offer',
        'url': canonicalUrl,
        'priceCurrency': 'PKR',
        'price': defaultPlan ? defaultPlan.pricePKR : 0,
        'priceValidUntil': '2026-12-31',
        'itemCondition': 'https://schema.org/NewCondition',
        'availability': 'https://schema.org/InStock',
        'seller': {
          '@type': 'OnlineStore',
          'name': 'ADNANX PREMIUM Digital Store'
        }
      },
      'aggregateRating': {
        '@type': 'AggregateRating',
        'ratingValue': prod.rating || 5.0,
        'reviewCount': prod.reviewCount || 100,
        'bestRating': '5',
        'worstRating': '1'
      }
    });
  }

  script.textContent = JSON.stringify(schemas.length === 1 ? schemas[0] : schemas, null, 2);
}
