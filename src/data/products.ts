import { Product, PaymentMethodInfo } from '../types';

export const PRICE_LIST_DATE = '09 • AUGUST • 2026';
export const PRICE_LIST_TAG = 'RESELLER PRICE LIST';

export const CATEGORIES = [
  { id: 'all', label: 'All Products', icon: 'Sparkles', count: 22 },
  { id: 'ai-pro', label: 'AI Pro', icon: 'Bot', count: 3 },
  { id: 'ai-video-creation', label: 'AI Video & Creation', icon: 'Video', count: 7 },
  { id: 'design-editing', label: 'Design & Editing', icon: 'Palette', count: 4 },
  { id: 'pro-education', label: 'Pro & Education', icon: 'GraduationCap', count: 4 },
  { id: 'streaming', label: 'Streaming', icon: 'Film', count: 4 },
] as const;

export const PRODUCTS: Product[] = [
  // ====================================================
  // 1. AI PRO (3 Products)
  // ====================================================
  {
    id: 'google-ai-pro',
    slug: 'google-ai-pro',
    name: 'Google AI Pro',
    tagline: 'Gemini 2.0 Ultra Advanced Multimodal AI + 2TB Google One Storage',
    description: 'Get full access to Google’s flagship AI model (Gemini 2.0 Ultra) with deep reasoning, coding capabilities, 2TB Google One cloud storage, and integration in Docs, Gmail, and Slides.',
    category: 'ai-pro',
    image: '/products/google-ai-pro.svg',
    fallbackInitials: 'AI',
    iconSlug: 'google',
    iconBgColor: '#4285F4',
    badge: 'BEST SELLER',
    rating: 5.0,
    reviewCount: 420,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: 'Full 18 Months Replacement Warranty',
    instantDelivery: true,
    highlights: [
      'Gemini 2.0 Ultra reasoning model access',
      '2TB high-speed Google One Cloud Storage',
      'Native integration in Google Docs, Gmail & Drive',
      'Massive 1 Million+ token context window',
      'Safe activation on your own or fresh Google account'
    ],
    requirements: 'Works worldwide on any device. Can be activated directly on your personal Gmail or provided as fresh private credentials.',
    plans: [
      {
        id: 'google-ai-18m',
        name: 'Google AI Pro — 18 Months',
        duration: '18 Months',
        pricePKR: 330,
        priceUSD: 1.20,
        originalPricePKR: 8500,
        originalPriceUSD: 29.99,
        isPopular: true,
        accountType: 'Private Account (Personal Mail)',
        features: [
          'Gemini 2.0 Ultra Full Access',
          '2TB Cloud Storage included',
          'Docs, Slides, Gmail AI tools',
          'Full 18 Months Replacement Guarantee'
        ],
        warranty: '18 Months Full Warranty'
      }
    ],
    faq: [
      {
        question: 'Will this affect my existing Google Drive files?',
        answer: 'No, if upgraded on your personal email, all your existing files remain 100% safe and your storage will simply increase to 2TB.'
      },
      {
        question: 'How fast is the delivery after payment?',
        answer: 'Delivery is typically completed in 5 to 15 minutes directly over WhatsApp.'
      }
    ]
  },
  {
    id: 'lovable-lite',
    slug: 'lovable-lite',
    name: 'Lovable Lite',
    tagline: 'AI-Powered Full-Stack Web App & Software Builder',
    description: 'Build complete web applications, interactive software, and dashboards with natural language using Lovable.dev powered by GPT-4o and Claude 3.5 Sonnet.',
    category: 'ai-pro',
    image: '/products/lovable.svg',
    fallbackInitials: 'LV',
    iconSlug: 'code',
    iconBgColor: '#EC4899',
    badge: 'HOT',
    rating: 4.9,
    reviewCount: 164,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: '1 Year Full Replacement Warranty',
    instantDelivery: true,
    highlights: [
      'Full-stack AI app code generation & previews',
      'GitHub integration & continuous sync',
      'Instant 1-click cloud deployment',
      'Export clean React & Node.js codebases',
      '1 Year full access license'
    ],
    requirements: 'Works in browser worldwide. Personal account setup.',
    plans: [
      {
        id: 'lovable-lite-1y',
        name: 'Lovable Lite — 1 Year',
        duration: '1 Year',
        pricePKR: 2980,
        priceUSD: 10.50,
        originalPricePKR: 18000,
        originalPriceUSD: 60.00,
        isPopular: true,
        accountType: 'Private Account (Personal Mail)',
        features: [
          '1 Year Full Access License',
          'Fast AI App Generation',
          'GitHub Sync & Code Export',
          '1 Year Replacement Warranty'
        ],
        warranty: '1 Year Full Warranty'
      }
    ]
  },
  {
    id: 'replit-core',
    slug: 'replit-core',
    name: 'Replit Core',
    tagline: 'Cloud Development IDE & Autonomous AI Agent Workspace',
    description: 'The ultimate cloud development environment with AI Ghostwriter, powerful cloud compute machines, unlimited private Repls, and PostgreSQL database integration.',
    category: 'ai-pro',
    image: '/products/replit.svg',
    fallbackInitials: 'REP',
    iconSlug: 'terminal',
    iconBgColor: '#F97316',
    badge: 'EXCLUSIVE',
    rating: 4.9,
    reviewCount: 198,
    deliveryTime: '10 - 20 Minutes',
    warrantyInfo: '1 Year Full Period Warranty',
    instantDelivery: true,
    highlights: [
      'Advanced Replit AI Agent coding assistant',
      'Unlimited Private Repls & Deployments',
      'High-performance cloud compute machines',
      'Built-in collaborative pair programming',
      '1 Year Full Access membership'
    ],
    requirements: 'Works worldwide. Direct activation on your Replit account.',
    plans: [
      {
        id: 'replit-core-1y',
        name: 'Replit Core — 1 Year',
        duration: '1 Year',
        pricePKR: 7080,
        priceUSD: 25.00,
        originalPricePKR: 42000,
        originalPriceUSD: 149.00,
        isPopular: true,
        accountType: 'Private Account (Personal Mail)',
        features: [
          '1 Year Replit Core Access',
          'Replit AI Agent included',
          'Boosted RAM & CPU Compute',
          'Full 1 Year Warranty'
        ],
        warranty: '1 Year Full Warranty'
      }
    ]
  },

  // ====================================================
  // 2. AI VIDEO & CREATION (7 Products)
  // ====================================================
  {
    id: 'veo-3-ultra',
    slug: 'veo-3-ultra',
    name: 'Veo 3 Ultra',
    tagline: 'High-Definition Cinematic AI Video Suite & Physics Simulation',
    description: 'Create ultra-high definition, cinematic 1080p and 4K AI video clips with prompt consistency, visual control, and studio-grade camera physics with Veo 3 Ultra.',
    category: 'ai-video-creation',
    image: '/products/veo-3-ultra.svg',
    fallbackInitials: 'V3',
    iconSlug: 'video',
    iconBgColor: '#EA4335',
    badge: 'HOT',
    rating: 5.0,
    reviewCount: 310,
    deliveryTime: '10 - 20 Minutes',
    warrantyInfo: 'Full 1 Month Replacement Warranty',
    instantDelivery: true,
    highlights: [
      'State-of-the-art cinematic 1080p AI Video generation',
      'Photorealistic visual dynamics & lighting simulation',
      'Full prompt consistency & camera movement control',
      'Fast server rendering queue',
      'Dedicated private profile with PIN security'
    ],
    requirements: 'Web browser access. Works smoothly on PC, Mac, and mobile.',
    plans: [
      {
        id: 'veo-3-ultra-1m',
        name: 'Veo 3 Ultra — 1 Month',
        duration: '1 Month',
        pricePKR: 6880,
        priceUSD: 24.50,
        originalPricePKR: 28000,
        originalPriceUSD: 99.00,
        isPopular: true,
        accountType: 'Private Profile',
        features: [
          '1 Month Full Veo 3 Ultra Access',
          'Ultra HD Video Generations',
          'Priority Render Queue',
          '30 Days Replacement Warranty'
        ],
        warranty: '30 Days Full Warranty'
      }
    ]
  },
  {
    id: 'veo-3-extension-base',
    slug: 'veo-3-extension-base',
    name: 'Veo 3 Extension Base',
    tagline: 'AI Video Extension Integration & Fast Rendering License',
    description: 'Direct browser extension license for Veo 3 video tools, allowing seamless prompt-to-video workflow and quick AI animation directly inside your workflow.',
    category: 'ai-video-creation',
    image: '/products/veo-3-extension.svg',
    fallbackInitials: 'V3E',
    iconSlug: 'puzzle',
    iconBgColor: '#E11D48',
    badge: 'HOT',
    rating: 4.8,
    reviewCount: 142,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: '1 Month Full Warranty',
    instantDelivery: true,
    highlights: [
      'Veo 3 browser extension license integration',
      'Rapid prompt-to-video rendering pipeline',
      'Full duration guarantee',
      'Instant WhatsApp activation'
    ],
    requirements: 'Chrome / Edge browser extension support.',
    plans: [
      {
        id: 'veo-3-ext-1m',
        name: 'Veo 3 Extension Base — 1 Month',
        duration: '1 Month',
        pricePKR: 1079,
        priceUSD: 3.90,
        originalPricePKR: 6000,
        originalPriceUSD: 21.00,
        isPopular: true,
        accountType: 'Activation Key / Invite',
        features: [
          '1 Month Extension Base License',
          'Quick AI Video Rendering',
          'Zero Setup Hassle',
          '30 Days Full Warranty'
        ],
        warranty: '30 Days Full Warranty'
      }
    ]
  },
  {
    id: 'kling-ai',
    slug: 'kling-ai',
    name: 'Kling AI',
    tagline: 'Next-Gen Ultra-Realistic 1080p AI Video Generation',
    description: 'Generate hyper-realistic AI video clips with unmatched human motion dynamics, high-fidelity physical simulation, and 1080p 30fps text-to-video / image-to-video capabilities.',
    category: 'ai-video-creation',
    image: '/products/kling.svg',
    fallbackInitials: 'KL',
    iconSlug: 'clapperboard',
    iconBgColor: '#8B5CF6',
    badge: 'TRENDING',
    rating: 4.9,
    reviewCount: 275,
    deliveryTime: '10 - 20 Minutes',
    warrantyInfo: '30 Days Full Period Warranty',
    instantDelivery: true,
    highlights: [
      'High-motion physical simulation AI video clips',
      'Both Text-to-Video & Image-to-Video capabilities',
      'Cinematic camera trajectory controls & zoom',
      'High priority rendering credits',
      'Full replacement warranty'
    ],
    requirements: 'Web access on Chrome / Edge / Safari.',
    plans: [
      {
        id: 'kling-ai-1m',
        name: 'Kling AI — 1 Month',
        duration: '1 Month',
        pricePKR: 3080,
        priceUSD: 11.00,
        originalPricePKR: 11000,
        originalPriceUSD: 39.00,
        isPopular: true,
        accountType: 'Private Profile',
        features: [
          '1 Month Kling AI Access',
          'Text & Image to Video',
          '1080p High Motion Dynamics',
          'Full 30 Days Replacement Warranty'
        ],
        warranty: '30 Days Full Warranty'
      }
    ]
  },
  {
    id: 'leonardo-ai',
    slug: 'leonardo-ai',
    name: 'Leonardo AI',
    tagline: 'Studio Quality AI Art, Concept Art & Motion Generator',
    description: 'Unlock Leonardo AI with Alchemy, Phoenix model, PhotoReal v2, and Motion Gen to create gaming assets, concept art, photorealistic portraits, and advertising graphics.',
    category: 'ai-video-creation',
    image: '/products/leonardo.svg',
    fallbackInitials: 'LEO',
    iconSlug: 'sparkles',
    iconBgColor: '#6366F1',
    badge: 'BEST SELLER',
    rating: 4.9,
    reviewCount: 388,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: '30 Days Replacement Guarantee',
    instantDelivery: true,
    highlights: [
      'Alchemy & Phoenix photorealistic image models',
      '8,500 monthly fast generation tokens',
      'Motion Gen for animated visuals',
      'Commercial usage rights for generated artwork',
      'Fast WhatsApp account dispatch'
    ],
    requirements: 'Web browser access worldwide.',
    plans: [
      {
        id: 'leonardo-ai-1m',
        name: 'Leonardo AI — 1 Month',
        duration: '1 Month',
        pricePKR: 460,
        priceUSD: 1.65,
        originalPricePKR: 3500,
        originalPriceUSD: 12.00,
        isPopular: true,
        accountType: 'Private Profile',
        features: [
          '1 Month Full Access',
          'Alchemy & PhotoReal v2 Models',
          '8,500 Generation Tokens',
          '30 Days Full Warranty'
        ],
        warranty: '30 Days Full Warranty'
      }
    ]
  },
  {
    id: 'elevenlabs-creator',
    slug: 'elevenlabs-creator',
    name: 'ElevenLabs Creator',
    tagline: 'Industry-Standard Human AI Voice Generator & Instant Voice Cloning',
    description: 'The world’s most realistic AI voice synthesis tool. Generate natural human voiceovers with emotion, pacing, and clone your own voice with studio quality audio export.',
    category: 'ai-video-creation',
    image: '/products/elevenlabs-creator.svg',
    fallbackInitials: 'ELC',
    iconSlug: 'mic',
    iconBgColor: '#000000',
    badge: 'HOT',
    rating: 5.0,
    reviewCount: 410,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: '30 Days Full Warranty',
    instantDelivery: true,
    highlights: [
      '100,000 characters per month with high-speed rendering',
      'Instant Voice Cloning from short audio samples',
      'Commercial license for YouTube, ads & podcasts',
      'Multilingual v2 & Turbo v2.5 voice models',
      'Private account activated on your personal email'
    ],
    requirements: 'Works worldwide on web browser.',
    plans: [
      {
        id: 'elevenlabs-creator-1m',
        name: 'ElevenLabs Creator — 1 Month',
        duration: '1 Month',
        pricePKR: 1980,
        priceUSD: 7.00,
        originalPricePKR: 6500,
        originalPriceUSD: 22.00,
        isPopular: true,
        accountType: 'Private Account (Personal Mail)',
        features: [
          '100k Characters Monthly',
          'Instant Voice Cloning',
          'Commercial Usage Rights',
          '30 Days Replacement Warranty'
        ],
        warranty: '30 Days Full Warranty'
      }
    ]
  },
  {
    id: 'elevenlabs-portal',
    slug: 'elevenlabs-portal',
    name: 'ElevenLabs Portal',
    tagline: 'Cost-Effective AI Voice Synthesis & Speech Generation Portal',
    description: 'Access top-tier ElevenLabs AI voices through our streamlined shared portal. Perfect for content creators, TikTokers, YouTubers, and course creators on a budget.',
    category: 'ai-video-creation',
    image: '/products/elevenlabs-portal.svg',
    fallbackInitials: 'ELP',
    iconSlug: 'headphones',
    iconBgColor: '#10B981',
    badge: 'TRENDING',
    rating: 4.8,
    reviewCount: 225,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: 'Full 1 Month Warranty',
    instantDelivery: true,
    highlights: [
      'Direct portal access to ElevenLabs AI voices',
      'Natural human emotion, pacing and clarity',
      'Instant audio exports (MP3 / WAV)',
      'Budget-friendly price for creators'
    ],
    requirements: 'Web browser access.',
    plans: [
      {
        id: 'elevenlabs-portal-1m',
        name: 'ElevenLabs Portal — 1 Month',
        duration: '1 Month',
        pricePKR: 1179,
        priceUSD: 4.20,
        originalPricePKR: 4500,
        originalPriceUSD: 16.00,
        isPopular: true,
        accountType: 'Shared Profile',
        features: [
          '1 Month Portal Voice Access',
          'Human-like AI Voice Synthesis',
          'High Quality Audio Exports',
          '30 Days Full Warranty'
        ],
        warranty: '30 Days Full Warranty'
      }
    ]
  },
  {
    id: 'vidiq-max',
    slug: 'vidiq-max',
    name: 'vidIQ Max',
    tagline: 'YouTube SEO, Daily Viral Video Ideas & AI Keyword Optimization',
    description: 'The ultimate toolkit for YouTube creators. Get unlimited daily AI video ideas, competitor keyword tracking, SEO audit tools, and real-time subscriber velocity analytics.',
    category: 'ai-video-creation',
    image: '/products/vidiq.svg',
    fallbackInitials: 'VID',
    iconSlug: 'youtube',
    iconBgColor: '#2563EB',
    badge: 'BEST SELLER',
    rating: 4.9,
    reviewCount: 312,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: '30 Days Full Warranty',
    instantDelivery: true,
    highlights: [
      'Unlimited AI Video title & description generator',
      'Real-time search keyword score & competition analysis',
      'Channel SEO audit & tag generator',
      'Competitor tracking and view velocity comparison',
      'Direct account upgrade on your Google ID'
    ],
    requirements: 'Connects directly to your YouTube channel on Chrome/Edge extension or web app.',
    plans: [
      {
        id: 'vidiq-max-1m',
        name: 'vidIQ Max — 1 Month',
        duration: '1 Month',
        pricePKR: 1380,
        priceUSD: 4.90,
        originalPricePKR: 5900,
        originalPriceUSD: 19.99,
        isPopular: true,
        accountType: 'Private Account (Personal Mail)',
        features: [
          '1 Month vidIQ Max Access',
          'Unlimited AI Video Ideas',
          'SEO Score & Keyword Tool',
          '30 Days Full Warranty'
        ],
        warranty: '30 Days Full Warranty'
      }
    ]
  },

  // ====================================================
  // 3. DESIGN & EDITING (4 Products)
  // ====================================================
  {
    id: 'capcut-pro',
    slug: 'capcut-pro',
    name: 'CapCut Pro',
    tagline: 'Professional Video Editor for PC, Mac, Android & iPhone',
    description: 'Unlock all CapCut Pro features including 4K 60FPS export, AI Auto-Captions with animated styles, background removal, motion tracking, and thousands of premium transitions & effects.',
    category: 'design-editing',
    image: '/products/capcut.svg',
    fallbackInitials: 'CC',
    iconSlug: 'film',
    iconBgColor: '#000000',
    badge: 'BEST SELLER',
    rating: 5.0,
    reviewCount: 780,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: 'Full Period Replacement Warranty',
    instantDelivery: true,
    highlights: [
      'Works seamlessly on PC, Mac, Android and iOS',
      'Auto-captions in English, Urdu, Hindi & 20+ languages',
      '4K 60FPS high-bitrate export with zero watermark',
      'Pro VFX, transitions, filters & sound effects library',
      'Cloud storage sync across all your devices'
    ],
    requirements: 'Works on CapCut official software across Windows, macOS, Android, and iOS.',
    plans: [
      {
        id: 'capcut-pro-7d',
        name: 'CapCut Pro — 7 Days',
        duration: '7 Days',
        pricePKR: 260,
        priceUSD: 0.95,
        originalPricePKR: 850,
        originalPriceUSD: 3.00,
        accountType: 'Private Profile',
        features: [
          '7 Days Full Pro Access',
          'PC, Mac, Android & iOS',
          '4K 60FPS & Auto-Captions',
          '7 Days Full Warranty'
        ],
        warranty: '7 Days Full Warranty'
      },
      {
        id: 'capcut-pro-1m',
        name: 'CapCut Pro — 1 Month',
        duration: '1 Month',
        pricePKR: 490,
        priceUSD: 1.75,
        originalPricePKR: 2200,
        originalPriceUSD: 7.99,
        isPopular: true,
        accountType: 'Private Profile',
        features: [
          '30 Days Full Pro Access',
          'PC, Mac, Android & iOS',
          '4K Export, Auto-Captions, Pro VFX',
          '30 Days Full Replacement Warranty'
        ],
        warranty: '30 Days Full Warranty'
      }
    ]
  },
  {
    id: 'adobe-creative-cloud',
    slug: 'adobe-creative-cloud',
    name: 'Adobe Creative Cloud',
    tagline: '20+ Genuine Adobe Desktop Apps & Generative AI Firefly on Personal Email',
    description: 'Get full genuine access to the entire Adobe suite including Photoshop, Premiere Pro, After Effects, Illustrator, InDesign, Acrobat Pro, and Adobe Firefly AI generative fill credits.',
    category: 'design-editing',
    image: '/products/adobe.svg',
    fallbackInitials: 'AD',
    iconSlug: 'palette',
    iconBgColor: '#FF0000',
    badge: 'EXCLUSIVE',
    rating: 5.0,
    reviewCount: 520,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: 'Full Period Replacement Warranty',
    instantDelivery: true,
    highlights: [
      '20+ genuine apps: Photoshop, Premiere, Illustrator, After Effects',
      'Adobe Firefly AI generative credits included',
      'Direct installation via official Adobe Creative Cloud app',
      '100GB high-speed Adobe Cloud Storage',
      'Activated on your own personal Adobe ID'
    ],
    requirements: 'Windows 10/11 or macOS. Activated directly on your personal Adobe ID.',
    plans: [
      {
        id: 'adobe-cc-14d',
        name: 'Adobe Creative Cloud — 14 Days',
        duration: '14 Days',
        pricePKR: 530,
        priceUSD: 1.90,
        originalPricePKR: 2800,
        originalPriceUSD: 9.99,
        accountType: 'Private Account (Personal Mail)',
        features: [
          '20+ Genuine Apps',
          'Photoshop, Premiere, After Effects',
          'Firefly AI & 100GB Cloud',
          '14 Days Full Warranty'
        ],
        warranty: '14 Days Full Warranty'
      },
      {
        id: 'adobe-cc-4m',
        name: 'Adobe Creative Cloud — 4 Months',
        duration: '4 Months',
        pricePKR: 1079,
        priceUSD: 3.90,
        originalPricePKR: 18500,
        originalPriceUSD: 65.00,
        isPopular: true,
        accountType: 'Private Account (Personal Mail)',
        features: [
          '4 Months Genuine Full Suite',
          '20+ Creative Cloud Apps',
          'Firefly AI Credits & 100GB Cloud',
          '4 Months Full Replacement Warranty'
        ],
        warranty: '4 Months Full Warranty'
      }
    ]
  },
  {
    id: 'canva-admin-panel',
    slug: 'canva-admin-panel',
    name: 'Canva Admin Panel',
    tagline: 'Full Admin Panel Rights, Team Management, Brand Kits & Unlimited Pro',
    description: 'Get your own dedicated Canva Pro Admin Panel. Add up to 500 team members or students, assign Brand Kits, create shared templates, and enjoy unlimited Canva Pro features.',
    category: 'design-editing',
    image: '/products/canva-admin.svg',
    fallbackInitials: 'CA',
    iconSlug: 'canva',
    iconBgColor: '#7D2AE8',
    badge: 'EXCLUSIVE',
    rating: 5.0,
    reviewCount: 410,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: '1–3 Years Full Warranty',
    instantDelivery: true,
    highlights: [
      'Full Admin Panel privileges to invite team/students',
      'Brand Kit creation & font uploads',
      'Unlimited Magic Studio AI tools & 4K exports',
      '100M+ premium stock media assets',
      'Guaranteed 1–3 Years longevity'
    ],
    requirements: 'Works across all browsers and devices.',
    plans: [
      {
        id: 'canva-admin-1-3y',
        name: 'Canva Admin Panel — 1–3 Years',
        duration: '1–3 Years',
        pricePKR: 1880,
        priceUSD: 6.70,
        originalPricePKR: 15000,
        originalPriceUSD: 54.00,
        isPopular: true,
        accountType: 'Activation Key / Invite',
        features: [
          'Full Admin Panel Privileges',
          'Add team members / students',
          'Manage Brand Kits & Folders',
          '1–3 Years Guaranteed Duration'
        ],
        warranty: '1–3 Years Full Warranty'
      }
    ]
  },
  {
    id: 'canva-invitation',
    slug: 'canva-invitation',
    name: 'Canva Invitation',
    tagline: 'Brand Kits, Magic Studio AI, Millions of Premium Stock Photos & 4K Export',
    description: 'Transform your design workflow with Canva Pro. Access 100M+ premium stock photos, graphics, audio, fonts, 1-click Background Remover, Magic Resize, and Unlimited Brand Kits on your personal email.',
    category: 'design-editing',
    image: '/products/canva.svg',
    fallbackInitials: 'CV',
    iconSlug: 'canva',
    iconBgColor: '#00C4CC',
    badge: 'BEST SELLER',
    rating: 5.0,
    reviewCount: 940,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: '1 Year Full Replacement Warranty',
    instantDelivery: true,
    highlights: [
      '100M+ premium stock photos, videos, audio & graphics',
      '1-click background remover for photos and videos',
      'Magic Resize to change designs to any social media format',
      'Magic Studio AI generative tools',
      'Full warranty with instant WhatsApp activation'
    ],
    requirements: 'Works on Canva website, Windows/Mac app, Android and iOS.',
    plans: [
      {
        id: 'canva-invite-1y',
        name: 'Canva Invitation — 1 Year',
        duration: '1 Year',
        pricePKR: 430,
        priceUSD: 1.55,
        originalPricePKR: 3500,
        originalPriceUSD: 12.00,
        isPopular: true,
        accountType: 'Activation Key / Invite',
        features: [
          '1 Year Canva Pro Access',
          'Joined directly on your personal email',
          '100M+ Stock Assets & Magic Tools',
          '1 Year Full Warranty'
        ],
        warranty: '1 Year Full Warranty'
      }
    ]
  },

  // ====================================================
  // 4. PRO & EDUCATION (4 Products)
  // ====================================================
  {
    id: 'duolingo-super',
    slug: 'duolingo-super',
    name: 'Duolingo Super',
    tagline: 'Ad-Free Language Learning, Unlimited Hearts & Mistake Practice',
    description: 'Supercharge your language fluency with Duolingo Super. Learn Spanish, German, French, Arabic, Chinese and 40+ languages with zero ads, unlimited hearts, and personalized practice.',
    category: 'pro-education',
    image: '/products/duolingo.svg',
    fallbackInitials: 'DUO',
    iconSlug: 'languages',
    iconBgColor: '#58CC02',
    badge: 'HOT',
    rating: 4.9,
    reviewCount: 350,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: '1 Year Full Replacement Warranty',
    instantDelivery: true,
    highlights: [
      'Unlimited Hearts with zero interruptions',
      '100% Ad-Free learning experience',
      'Personalized Mistake Review hub',
      'Unlimited Legendary test attempts',
      'Applied on your existing personal Duolingo account'
    ],
    requirements: 'Works on iOS, Android, and web with your existing Duolingo login.',
    plans: [
      {
        id: 'duolingo-super-1y',
        name: 'Duolingo Super — 1 Year',
        duration: '1 Year',
        pricePKR: 3080,
        priceUSD: 11.00,
        originalPricePKR: 16000,
        originalPriceUSD: 59.99,
        isPopular: true,
        accountType: 'Private Account (Personal Mail)',
        features: [
          '1 Year Super Duolingo Access',
          'Unlimited Hearts & Zero Ads',
          'Personalized Mistake Review',
          '365 Days Replacement Warranty'
        ],
        warranty: '1 Year Full Warranty'
      }
    ]
  },
  {
    id: 'linkedin-premium',
    slug: 'linkedin-premium',
    name: 'LinkedIn Premium',
    tagline: 'Direct InMail, See Who Viewed Your Profile & LinkedIn Learning',
    description: 'Supercharge your professional networking, job search, and freelancing leads. Get InMail credits, see 365-day profile viewers, applicant insights, and 16,000+ LinkedIn Learning courses.',
    category: 'pro-education',
    image: '/products/linkedin.svg',
    fallbackInitials: 'IN',
    iconSlug: 'linkedin',
    iconBgColor: '#0A66C2',
    badge: 'HOT',
    rating: 5.0,
    reviewCount: 460,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: '3 Months Full Warranty',
    instantDelivery: true,
    highlights: [
      'InMail credits to message any recruiter or CEO directly',
      'See who viewed your profile over the last 365 days',
      'Unlimited access to 16,000+ expert LinkedIn Learning courses',
      'Competitive applicant insights & salary stats',
      'Golden LinkedIn Premium badge on your profile'
    ],
    requirements: 'Official LinkedIn activation voucher link for your personal profile.',
    plans: [
      {
        id: 'linkedin-prem-3m',
        name: 'LinkedIn Premium — 3 Months',
        duration: '3 Months',
        pricePKR: 1079,
        priceUSD: 3.90,
        originalPricePKR: 28000,
        originalPriceUSD: 99.00,
        isPopular: true,
        accountType: 'Activation Key / Invite',
        features: [
          '3 Months Premium Business/Career',
          'InMail Credits + Learning Access',
          'Golden Premium Profile Badge',
          '90 Days Replacement Warranty'
        ],
        warranty: '90 Days Full Warranty'
      }
    ]
  },
  {
    id: 'microsoft-365',
    slug: 'microsoft-365',
    name: 'Microsoft 365',
    tagline: 'Genuine Office Apps (Word, Excel, PPT) + 1TB High-Speed OneDrive',
    description: 'Get the complete genuine Microsoft Office 365 suite on your PC, Mac, tablet, and smartphone. Includes 1TB personal cloud storage with ransomware protection and real-time file backup.',
    category: 'pro-education',
    image: '/products/microsoft-365.svg',
    fallbackInitials: 'M365',
    iconSlug: 'microsoft',
    iconBgColor: '#0078D4',
    badge: 'BEST SELLER',
    rating: 4.9,
    reviewCount: 390,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: '1 Year Full Replacement Warranty',
    instantDelivery: true,
    highlights: [
      'Word, Excel, PowerPoint, Outlook, OneNote full desktop apps',
      '1TB high-speed personal OneDrive cloud storage',
      'Install on up to 5 devices (PC, Mac, iPhone, Android)',
      'Latest 2026 Office updates with Copilot AI compatibility',
      'Genuine private account license'
    ],
    requirements: 'Works on Windows 10/11, macOS, iOS, and Android.',
    plans: [
      {
        id: 'm365-1y',
        name: 'Microsoft 365 — 1 Year',
        duration: '1 Year',
        pricePKR: 1880,
        priceUSD: 6.70,
        originalPricePKR: 19500,
        originalPriceUSD: 69.99,
        isPopular: true,
        accountType: 'Private Account (Personal Mail)',
        features: [
          '1 Year Office 365 License',
          'Word, Excel, PowerPoint, Outlook',
          '1TB OneDrive Cloud Storage',
          '1 Year Full Replacement Warranty'
        ],
        warranty: '1 Year Full Warranty'
      }
    ]
  },
  {
    id: 'zoom-pro',
    slug: 'zoom-pro',
    name: 'Zoom Pro',
    tagline: 'Unlimited 30-Hour HD Meetings, Cloud Recording & AI Companion',
    description: 'Host professional webinars, online classes, and team meetings without the 40-minute limit. Includes cloud recording, Zoom AI meeting summaries, and up to 100 participants.',
    category: 'pro-education',
    image: '/products/zoom.svg',
    fallbackInitials: 'ZM',
    iconSlug: 'video',
    iconBgColor: '#2D8CFF',
    badge: 'INSTANT',
    rating: 4.8,
    reviewCount: 210,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: '14 Days Replacement Guarantee',
    instantDelivery: true,
    highlights: [
      'Host meetings up to 30 continuous hours (no 40-min limit)',
      'Up to 100 interactive participants with HD video & audio',
      'Cloud recording with shareable password-protected links',
      'AI Meeting Companion for automated summaries & action items',
      'Activated on your own personal email'
    ],
    requirements: 'Works on Zoom desktop and mobile apps across all platforms.',
    plans: [
      {
        id: 'zoom-pro-14d',
        name: 'Zoom Pro — 14 Days',
        duration: '14 Days',
        pricePKR: 530,
        priceUSD: 1.90,
        originalPricePKR: 3200,
        originalPriceUSD: 11.50,
        isPopular: true,
        accountType: 'Private Account (Personal Mail)',
        features: [
          '14 Days Zoom Pro Access',
          'Unlimited 30-Hour Meetings',
          'Cloud Recording & AI Summary',
          '14 Days Replacement Warranty'
        ],
        warranty: '14 Days Full Warranty'
      }
    ]
  },

  // ====================================================
  // 5. STREAMING (4 Products)
  // ====================================================
  {
    id: 'youtube-premium',
    slug: 'youtube-premium',
    name: 'YouTube Premium',
    tagline: '100% Ad-Free Videos, Background Playback & YouTube Music Included',
    description: 'Watch all YouTube videos with zero ads on your Smart TV, phone, laptop, and gaming console. Listen in the background with screen locked and enjoy YouTube Music Premium.',
    category: 'streaming',
    image: '/products/youtube.svg',
    fallbackInitials: 'YT',
    iconSlug: 'youtube',
    iconBgColor: '#FF0000',
    badge: 'BEST SELLER',
    rating: 5.0,
    reviewCount: 890,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: '3 Months Full Warranty',
    instantDelivery: true,
    highlights: [
      '100% Ad-Free experience across all devices (Smart TV, Mobile, PC)',
      'Background play with screen turned off or in picture-in-picture mode',
      'YouTube Music Premium included with millions of high-res tracks',
      'Offline video downloads on mobile devices',
      'Activated directly on your personal Gmail'
    ],
    requirements: 'Works worldwide. Direct family/invite upgrade on your personal Gmail.',
    plans: [
      {
        id: 'yt-prem-3m',
        name: 'YouTube Premium — 3 Months',
        duration: '3 Months',
        pricePKR: 880,
        priceUSD: 3.15,
        originalPricePKR: 3200,
        originalPriceUSD: 11.00,
        isPopular: true,
        accountType: 'Private Account (Personal Mail)',
        features: [
          '3 Months 100% Ad-Free Access',
          'YouTube Music Premium included',
          'TV, Mobile, PC & Console Support',
          '90 Days Replacement Warranty'
        ],
        warranty: '90 Days Full Warranty'
      }
    ]
  },
  {
    id: 'netflix',
    slug: 'netflix',
    name: 'Netflix',
    tagline: '4K Ultra HD + HDR, Dolby Atmos Audio & Private PIN Profile',
    description: 'Enjoy unlimited movies, TV shows, and anime in crisp 4K Ultra HD. Dedicated private profile with your own custom name and PIN protection.',
    category: 'streaming',
    image: '/products/netflix.svg',
    fallbackInitials: 'NF',
    iconSlug: 'film',
    iconBgColor: '#E50914',
    badge: 'BEST SELLER',
    rating: 4.9,
    reviewCount: 920,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: 'Full 30 Days Replacement Warranty',
    instantDelivery: true,
    highlights: [
      '4K Ultra HD + HDR video playback with Dolby Atmos',
      'Private locked profile with 4-digit PIN security',
      'Works on Smart TV, Firestick, PC, Android, iPhone & iPad',
      'Personal watch history, favorites list, and resume playback',
      'Full duration replacement guarantee'
    ],
    requirements: 'Official Netflix app on TV, phone, or web browser.',
    plans: [
      {
        id: 'netflix-1s-1m',
        name: 'Netflix — 1 Screen / 1 Month',
        duration: '1 Month',
        pricePKR: 530,
        priceUSD: 1.90,
        originalPricePKR: 1200,
        originalPriceUSD: 4.50,
        isPopular: true,
        accountType: 'Private Profile',
        features: [
          '1 Screen Private PIN Profile',
          '4K Ultra HD + HDR Quality',
          'Smart TV, Phone, PC Support',
          '30 Days Replacement Warranty'
        ],
        warranty: '30 Days Full Warranty'
      },
      {
        id: 'netflix-full-1m',
        name: 'Netflix Full Account — 1 Month',
        duration: '1 Month',
        pricePKR: 880,
        priceUSD: 3.15,
        originalPricePKR: 2500,
        originalPriceUSD: 9.00,
        accountType: 'Private Profile',
        features: [
          'Full Private Account (All Screens)',
          '4K Ultra HD + HDR Quality',
          'Zero Viewing Conflicts',
          '30 Days Replacement Warranty'
        ],
        warranty: '30 Days Full Warranty'
      }
    ]
  },
  {
    id: 'amazon-prime',
    slug: 'amazon-prime',
    name: 'Amazon Prime',
    tagline: 'Prime Video 4K Movies, Shows, Anime & Twitch Prime Gaming',
    description: 'Stream award-winning Amazon Originals (The Boys, Rings of Power, Fallout) and thousands of blockbuster movies in 4K UHD with HDR10+ and offline downloads.',
    category: 'streaming',
    image: '/products/amazon-prime.svg',
    fallbackInitials: 'PR',
    iconSlug: 'film',
    iconBgColor: '#00A8E1',
    badge: 'HOT',
    rating: 4.8,
    reviewCount: 310,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: '6 Months Full Warranty',
    instantDelivery: true,
    highlights: [
      '4K UHD + HDR10+ streaming with Dolby 5.1 audio',
      'Support for Smart TV, TV Stick, PC, Android, and iOS',
      'Download movies for offline viewing',
      '6 Months uninterrupted warranty'
    ],
    requirements: 'Prime Video app on Smart TV, mobile, or web browser.',
    plans: [
      {
        id: 'amazon-prime-6m',
        name: 'Amazon Prime — 6 Months',
        duration: '6 Months',
        pricePKR: 980,
        priceUSD: 3.50,
        originalPricePKR: 4500,
        originalPriceUSD: 16.00,
        isPopular: true,
        accountType: 'Private Profile',
        features: [
          '6 Months Prime Video Access',
          '4K UHD + HDR Streaming',
          'Smart TV, Mobile, PC Support',
          '180 Days Full Replacement Warranty'
        ],
        warranty: '180 Days Full Warranty'
      }
    ]
  },
  {
    id: 'spotify-premium',
    slug: 'spotify-premium',
    name: 'Spotify Premium',
    tagline: '100% Ad-Free High-Res Music, Unlimited Skips & Offline Songs',
    description: 'Listen to over 100 million songs and podcasts with zero ads, extreme 320kbps audio quality, unlimited skips, and offline listening on your personal Spotify account.',
    category: 'streaming',
    image: '/products/spotify.svg',
    fallbackInitials: 'SP',
    iconSlug: 'music',
    iconBgColor: '#1DB954',
    badge: 'BEST SELLER',
    rating: 4.9,
    reviewCount: 650,
    deliveryTime: '5 - 15 Minutes',
    warrantyInfo: '3 Months Full Warranty',
    instantDelivery: true,
    highlights: [
      '100% Ad-Free music streaming with zero commercial interruptions',
      'Extreme 320kbps high-fidelity audio quality',
      'Unlimited skips & download songs for offline playback',
      'Listen on mobile, PC, Smart TV, Apple CarPlay & Android Auto',
      'Upgraded directly on your personal Spotify ID with all playlists safe'
    ],
    requirements: 'Works on iOS, Android, Windows, Mac, and web apps with your personal account.',
    plans: [
      {
        id: 'spotify-prem-3m',
        name: 'Spotify Premium — 3 Months',
        duration: '3 Months',
        pricePKR: 1580,
        priceUSD: 5.60,
        originalPricePKR: 4200,
        originalPriceUSD: 15.00,
        isPopular: true,
        accountType: 'Private Account (Personal Mail)',
        features: [
          '3 Months Premium Individual',
          'Ad-Free & Unlimited Skips',
          '320kbps Extreme Audio Quality',
          '90 Days Replacement Warranty'
        ],
        warranty: '90 Days Full Warranty'
      }
    ]
  }
];

export const PAYMENT_METHODS: PaymentMethodInfo[] = [
  {
    id: 'jazzcash',
    name: 'JazzCash',
    accountTitle: 'ADNAN ARAIN',
    accountNumber: '03108690538',
    badge: 'Instant Verification',
    icon: 'Smartphone',
    instructions: 'Open your JazzCash app, select Send Money > Mobile Account, enter 03108690538, enter amount, confirm receiver name ADNAN ARAIN, and send transaction screenshot on WhatsApp.'
  },
  {
    id: 'easypaisa',
    name: 'EasyPaisa',
    accountTitle: 'ADNAN ARAIN',
    accountNumber: '03108690538',
    badge: 'Instant Verification',
    icon: 'Smartphone',
    instructions: 'Open your EasyPaisa app, select Send Money > EasyPaisa Account, enter 03108690538, confirm receiver name ADNAN ARAIN, transfer amount, and send screenshot on WhatsApp.'
  },
  {
    id: 'raast',
    name: 'Raast ID (All Banks Zero Fee)',
    accountTitle: 'ADNAN ARAIN',
    accountNumber: '03108690538',
    bankName: 'Raast P2P Instant Transfer',
    badge: 'Zero Transfer Fees',
    icon: 'Zap',
    instructions: 'From any Pakistani bank app (HBL, Meezan, Alfalah, UBL, SadaPay, NayaPay), select Raast > Enter Mobile 03108690538, confirm ADNAN ARAIN, and proceed with zero charges.'
  },
  {
    id: 'binance',
    name: 'Binance Pay / USDT (Crypto)',
    accountTitle: 'ADNANX VIP Crypto',
    accountNumber: 'Pay ID: 521948209',
    badge: 'Global / Overseas Clients',
    icon: 'Coins',
    instructions: 'For international clients and crypto payments, send USDT (TRC-20 or Binance Pay ID 521948209). Share the Binance transfer transaction ID/screenshot on WhatsApp.'
  }
];
