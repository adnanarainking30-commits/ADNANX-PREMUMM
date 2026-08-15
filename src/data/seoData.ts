import { Product } from '../types';

export interface PageSEO {
  title: string;
  description: string;
  keywords?: string;
  heading: string;
  subheading?: string;
  breadcrumbs: { name: string; url: string }[];
}

export const CATEGORY_INTENT_SEO: Record<string, PageSEO> = {
  'home': {
    title: 'ADNANX PREMIUM - AI Tools, Digital Subscriptions & Premium Services',
    description: 'ADNANX PREMIUM is a digital store for AI tools, video creation tools, design software, productivity services and premium digital subscriptions. Browse products and order directly through WhatsApp.',
    keywords: 'ADNANX PREMIUM, ADNANX Premium Digital Store, digital store Pakistan, AI tools Pakistan, AI tools reseller, AI subscription reseller, premium digital services, AI software subscriptions, AI video tools, AI image tools, AI voice tools, video editing tools, design software, productivity tools',
    heading: 'ADNANX PREMIUM - Digital Store for AI Tools & Digital Services',
    subheading: 'Authentic AI Tools, Creative Software & Premium Subscriptions with Instant WhatsApp Delivery',
    breadcrumbs: [{ name: 'Home', url: '/' }]
  },
  'ai-tools': {
    title: 'AI Tools & AI Subscriptions | ADNANX PREMIUM',
    description: 'Explore genuine AI tools and artificial intelligence subscriptions from ADNANX PREMIUM. Gemini 2.0 Ultra, Lovable Lite, and Replit Core with instant WhatsApp activation.',
    keywords: 'AI tools Pakistan, buy AI tools, Google AI Pro, Gemini Ultra subscription, Lovable Lite, Replit Core, AI subscription reseller, AI software, coding AI tools',
    heading: 'AI Tools & Artificial Intelligence Subscriptions',
    subheading: 'Flagship LLM reasoning models, full-stack AI app builders, and cloud developer IDEs with full warranty.',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'AI Tools', url: '/ai-tools' }
    ]
  },
  'ai-video-tools': {
    title: 'AI Video Tools & Video Creation Services | ADNANX PREMIUM',
    description: 'Explore Veo 3, Kling AI, Leonardo AI, and AI video creation tools from ADNANX PREMIUM. Order directly on WhatsApp with replacement warranty.',
    keywords: 'AI video tools, Veo 3 AI, Kling AI, Leonardo AI, text to video AI, AI video generation Pakistan, AI video creator, cinematic AI videos',
    heading: 'AI Video Tools & Generative Creation Services',
    subheading: 'High-definition 1080p AI video generators, physics simulation suites, and studio-grade prompt-to-video tools.',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'AI Video Tools', url: '/ai-video-tools' }
    ]
  },
  'ai-voice-tools': {
    title: 'AI Voice & Audio Tools | ADNANX PREMIUM',
    description: 'Explore ElevenLabs AI voice tools and speech synthesis services available from ADNANX PREMIUM. Contact us on WhatsApp for product information and ordering.',
    keywords: 'ElevenLabs AI voice, AI voice generator, ElevenLabs creator, text to speech AI, voice cloning tool, audio AI tools, ElevenLabs Pakistan reseller',
    heading: 'AI Voice Synthesis & Audio Generation Tools',
    subheading: 'Human-like AI voice synthesis, instant voice cloning, and multilingual narration for creators and agencies.',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'AI Voice Tools', url: '/ai-voice-tools' }
    ]
  },
  'design-tools': {
    title: 'Design Tools & Video Editing Software | ADNANX PREMIUM',
    description: 'Explore CapCut Pro, Adobe Creative Cloud, and Canva Pro digital subscription options from ADNANX PREMIUM. Contact us on WhatsApp for availability and ordering.',
    keywords: 'CapCut Pro subscription, Adobe Creative Cloud, Photoshop license, Canva Pro invite, Canva Admin panel, video editing software, graphic design subscriptions',
    heading: 'Design Tools, Photo & Video Editing Software',
    subheading: 'Professional creative suites, 4K video editors, and design asset libraries for designers, video editors, and agencies.',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Design Tools', url: '/design-tools' }
    ]
  },
  'education-tools': {
    title: 'Education Tools & Professional Subscriptions | ADNANX PREMIUM',
    description: 'Get Duolingo Super, LinkedIn Premium, Microsoft 365, and Zoom Pro subscriptions from ADNANX PREMIUM. Verified accounts with full replacement guarantee.',
    keywords: 'Duolingo Super, LinkedIn Premium 3 months, Microsoft 365 Office, Zoom Pro unlimited, education tools, professional subscriptions, career tools',
    heading: 'Education & Professional Productivity Subscriptions',
    subheading: 'Language learning platforms, career networking tools, genuine Office suites, and enterprise webinar licenses.',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Education Tools', url: '/education-tools' }
    ]
  },
  'streaming-services': {
    title: 'Streaming Services & Entertainment Subscriptions | ADNANX PREMIUM',
    description: 'Buy YouTube Premium, Netflix 4K, Amazon Prime, and Spotify Premium subscriptions from ADNANX PREMIUM. Fast 5-15 minute setup on WhatsApp.',
    keywords: 'YouTube Premium 3 months, Netflix 4K private profile, Amazon Prime Video, Spotify Premium 3 months, streaming subscriptions Pakistan, ad-free music, 4K entertainment',
    heading: 'Streaming Services & Entertainment Subscriptions',
    subheading: '100% ad-free music, 4K Ultra HD video streaming, and private profile entertainment subscriptions with uninterrupted warranty.',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Streaming Services', url: '/streaming-services' }
    ]
  },
  'digital-subscriptions': {
    title: 'Digital Subscriptions & Premium Plans | ADNANX PREMIUM',
    description: 'Browse all premium digital subscriptions and verified software plans from ADNANX PREMIUM. Order directly on WhatsApp with instant delivery.',
    keywords: 'digital subscriptions Pakistan, buy software subscription, premium accounts reseller, verified digital store, software licenses, instant subscription activation',
    heading: 'Digital Subscriptions & Premium Software Licenses',
    subheading: 'Comprehensive catalog of AI tools, creative software, productivity suites, and streaming plans with dedicated support.',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Digital Subscriptions', url: '/digital-subscriptions' }
    ]
  },
  'digital-services': {
    title: 'Digital Services & AI Tools | ADNANX PREMIUM',
    description: 'ADNANX PREMIUM offers specialized digital services, AI software activations, and subscription management with 24/7 WhatsApp assistance.',
    keywords: 'digital services Pakistan, AI services, subscription activation service, software licenses reseller, WhatsApp ordering digital store',
    heading: 'Digital Services & Subscription Management',
    subheading: 'Reliable digital license fulfillment, private account setup, and dedicated customer support across Pakistan and worldwide.',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Digital Services', url: '/digital-services' }
    ]
  },
  'about': {
    title: 'About ADNANX PREMIUM Digital Store | AI Tools & Subscriptions',
    description: 'Learn about ADNANX PREMIUM, an independent digital services reseller providing authentic AI tools, software subscriptions, and fast WhatsApp order fulfillment.',
    keywords: 'about ADNANX PREMIUM, ADNANX digital store, digital services reseller, trusted AI tools seller Pakistan, ADNANX warranty and support',
    heading: 'About ADNANX PREMIUM Digital Store',
    subheading: 'Connecting creators, students, and businesses with authentic digital tools at accessible rates.',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'About Us', url: '/about' }
    ]
  },
  'support': {
    title: 'Customer Support & WhatsApp Helpline | ADNANX PREMIUM',
    description: 'Get 24/7 customer support from ADNANX PREMIUM on WhatsApp. Fast assistance with digital tool delivery, warranty claims, and order inquiries.',
    keywords: 'ADNANX support, WhatsApp helpline 03108690538, customer service ADNANX PREMIUM, digital tool warranty support, order help',
    heading: 'ADNANX PREMIUM Customer Support',
    subheading: 'Direct human assistance, instant order verification, and comprehensive replacement warranty protection.',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Support', url: '/support' }
    ]
  },
  'products': {
    title: 'All Products & Digital Subscriptions Catalog | ADNANX PREMIUM',
    description: 'Browse the complete catalog of 22 premium AI tools, creative design software, educational platforms, and streaming services from ADNANX PREMIUM.',
    keywords: 'all digital products, AI tools catalog, software price list, digital store products, buy subscriptions online Pakistan',
    heading: 'All Products & Subscription Catalog',
    subheading: 'Explore our complete selection of 22 verified digital tools and subscription licenses.',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Products', url: '/products' }
    ]
  }
};

export const PRODUCT_SEO_DATA: Record<string, { seoTitle: string; seoDescription: string; imageAlt: string }> = {
  'google-ai-pro': {
    seoTitle: 'Google AI Pro 18 Months | ADNANX PREMIUM',
    seoDescription: 'Google AI Pro digital subscription available from ADNANX PREMIUM. View the current plan and contact us through WhatsApp for ordering.',
    imageAlt: 'Google AI Pro digital subscription'
  },
  'lovable-lite': {
    seoTitle: 'Lovable Lite AI Web App Builder | ADNANX PREMIUM',
    seoDescription: 'Get 1-year Lovable Lite AI web application builder license from ADNANX PREMIUM. Order directly on WhatsApp with instant delivery.',
    imageAlt: 'Lovable Lite AI web application builder'
  },
  'replit-core': {
    seoTitle: 'Replit Core 1 Year Cloud IDE & AI Agent | ADNANX PREMIUM',
    seoDescription: 'Replit Core 1-year cloud development subscription with AI agent and compute access. Available from ADNANX PREMIUM with replacement warranty.',
    imageAlt: 'Replit Core 1 Year subscription'
  },
  'veo-3-ultra': {
    seoTitle: 'Veo 3 AI Video Tool | ADNANX PREMIUM',
    seoDescription: 'Explore Veo 3 AI video services from ADNANX PREMIUM. View the available plan and contact us directly through WhatsApp.',
    imageAlt: 'Veo 3 AI video tool'
  },
  'veo-3-extension-base': {
    seoTitle: 'Veo 3 Extension Base AI Video Tool | ADNANX PREMIUM',
    seoDescription: 'Explore Veo 3 Extension Base AI video services from ADNANX PREMIUM. Quick setup and instant WhatsApp activation.',
    imageAlt: 'Veo 3 Extension Base AI video tool'
  },
  'kling-ai': {
    seoTitle: 'Kling AI Video Generator 1080p | ADNANX PREMIUM',
    seoDescription: 'Generate realistic 1080p AI video clips with Kling AI from ADNANX PREMIUM. Contact us on WhatsApp for fast activation.',
    imageAlt: 'Kling AI video generation tool'
  },
  'leonardo-ai': {
    seoTitle: 'Leonardo AI Art & Motion Generator | ADNANX PREMIUM',
    seoDescription: 'Get Leonardo AI premium subscription with Alchemy and Motion Gen from ADNANX PREMIUM. Instant WhatsApp delivery.',
    imageAlt: 'Leonardo AI art and motion generator'
  },
  'elevenlabs-creator': {
    seoTitle: 'ElevenLabs AI Voice Tool | ADNANX PREMIUM',
    seoDescription: 'Explore ElevenLabs AI voice services available through ADNANX PREMIUM. Contact us on WhatsApp for product information and ordering.',
    imageAlt: 'ElevenLabs AI voice tool'
  },
  'elevenlabs-portal': {
    seoTitle: 'ElevenLabs Portal AI Speech Synthesis | ADNANX PREMIUM',
    seoDescription: 'Budget-friendly ElevenLabs AI voice synthesis portal access from ADNANX PREMIUM. Fast delivery via WhatsApp.',
    imageAlt: 'ElevenLabs voice synthesis portal'
  },
  'vidiq-max': {
    seoTitle: 'vidIQ Max YouTube SEO & AI Video Ideas | ADNANX PREMIUM',
    seoDescription: 'Boost your YouTube channel with vidIQ Max from ADNANX PREMIUM. Get daily viral video ideas and keyword optimization.',
    imageAlt: 'vidIQ Max YouTube SEO tool'
  },
  'capcut-pro': {
    seoTitle: 'CapCut Pro Subscription | ADNANX PREMIUM',
    seoDescription: 'Explore CapCut Pro digital subscription options from ADNANX PREMIUM. Contact us directly through WhatsApp for availability and ordering.',
    imageAlt: 'CapCut Pro subscription'
  },
  'adobe-creative-cloud': {
    seoTitle: 'Adobe Creative Cloud 20+ Genuine Apps | ADNANX PREMIUM',
    seoDescription: 'Access genuine Adobe Creative Cloud with Photoshop, Premiere Pro, and Firefly AI on your personal email from ADNANX PREMIUM.',
    imageAlt: 'Adobe Creative Cloud digital subscription'
  },
  'canva-admin-panel': {
    seoTitle: 'Canva Admin Panel 1–3 Years Team License | ADNANX PREMIUM',
    seoDescription: 'Get Canva Admin Panel rights for team management, brand kits, and unlimited Pro design access from ADNANX PREMIUM.',
    imageAlt: 'Canva Admin Panel license'
  },
  'canva-invitation': {
    seoTitle: 'Canva Pro 1 Year Subscription Invite | ADNANX PREMIUM',
    seoDescription: 'Canva Pro 1-year invite on your personal email. Access 100M+ stock assets and Magic Studio from ADNANX PREMIUM.',
    imageAlt: 'Canva digital service'
  },
  'duolingo-super': {
    seoTitle: 'Duolingo Super 1 Year Language Learning | ADNANX PREMIUM',
    seoDescription: 'Ad-free language learning with unlimited hearts on Duolingo Super from ADNANX PREMIUM. Instant WhatsApp upgrade.',
    imageAlt: 'Duolingo Super language subscription'
  },
  'linkedin-premium': {
    seoTitle: 'LinkedIn Premium Career & Business 3 Months | ADNANX PREMIUM',
    seoDescription: 'Boost your career and networking with LinkedIn Premium 3 months voucher from ADNANX PREMIUM. Includes InMail and Learning.',
    imageAlt: 'LinkedIn Premium subscription'
  },
  'microsoft-365': {
    seoTitle: 'Microsoft 365 Genuine Office Apps & 1TB OneDrive | ADNANX PREMIUM',
    seoDescription: 'Genuine Microsoft Office 365 1-year subscription with Word, Excel, PowerPoint, and 1TB cloud storage from ADNANX PREMIUM.',
    imageAlt: 'Microsoft 365 Office subscription'
  },
  'zoom-pro': {
    seoTitle: 'Zoom Pro Unlimited HD Meetings & Cloud Recording | ADNANX PREMIUM',
    seoDescription: 'Host unlimited 30-hour Zoom Pro webinars and classes with AI companion and cloud recording from ADNANX PREMIUM.',
    imageAlt: 'Zoom Pro subscription'
  },
  'youtube-premium': {
    seoTitle: 'YouTube Premium 3 Months Ad-Free & Music | ADNANX PREMIUM',
    seoDescription: 'Enjoy 100% ad-free YouTube streaming, background playback, and YouTube Music Premium from ADNANX PREMIUM.',
    imageAlt: 'YouTube Premium subscription'
  },
  'netflix': {
    seoTitle: 'Netflix 4K Ultra HD Private Profile & Account | ADNANX PREMIUM',
    seoDescription: 'Stream 4K Ultra HD movies and series with dedicated private PIN profile from ADNANX PREMIUM. Full warranty.',
    imageAlt: 'Netflix 4K subscription'
  },
  'amazon-prime': {
    seoTitle: 'Amazon Prime Video 6 Months 4K UHD | ADNANX PREMIUM',
    seoDescription: 'Watch Amazon Prime Video 4K HDR originals and movies with 6 months warranty from ADNANX PREMIUM.',
    imageAlt: 'Amazon Prime Video subscription'
  },
  'spotify-premium': {
    seoTitle: 'Spotify Premium 3 Months Ad-Free Music | ADNANX PREMIUM',
    seoDescription: 'Listen to ad-free 320kbps music with unlimited skips and offline downloads on Spotify Premium from ADNANX PREMIUM.',
    imageAlt: 'Spotify Premium subscription'
  }
};

export function getProductSEO(product: Product) {
  const custom = PRODUCT_SEO_DATA[product.id] || PRODUCT_SEO_DATA[product.slug];
  if (custom) {
    return custom;
  }
  return {
    seoTitle: `${product.name} Subscription | ADNANX PREMIUM`,
    seoDescription: `${product.name} digital subscription from ADNANX PREMIUM. View available plans, prices, and contact us directly through WhatsApp.`,
    imageAlt: `${product.name} digital subscription`
  };
}
