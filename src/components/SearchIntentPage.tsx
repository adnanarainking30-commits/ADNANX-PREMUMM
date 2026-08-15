import React from 'react';
import { 
  ChevronRight, 
  ShieldCheck, 
  Zap, 
  Headphones, 
  CheckCircle2, 
  Phone,
  ArrowLeft,
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { Product, Currency, ProductCategory } from '../types';
import { ProductCard } from './ProductCard';
import { CATEGORY_INTENT_SEO, getProductSEO } from '../data/seoData';
import { WHATSAPP_LINK_DIRECT, WHATSAPP_DISPLAY } from '../utils/helpers';

interface SearchIntentPageProps {
  intentKey: string;
  products: Product[];
  currency?: Currency;
  onViewProduct: (product: Product, defaultPlanIndex?: number) => void;
  onNavigateCategory: (cat: ProductCategory) => void;
  onBackToHome: () => void;
}

export const SearchIntentPage: React.FC<SearchIntentPageProps> = ({
  intentKey,
  products,
  currency = 'PKR',
  onViewProduct,
  onNavigateCategory,
  onBackToHome,
}) => {
  const seoInfo = CATEGORY_INTENT_SEO[intentKey] || CATEGORY_INTENT_SEO['digital-subscriptions'];

  // Filter relevant products based on intentKey
  let filteredProducts = products;
  if (intentKey === 'ai-tools') {
    filteredProducts = products.filter(p => p.category === 'ai-pro');
  } else if (intentKey === 'ai-video-tools') {
    filteredProducts = products.filter(p => p.category === 'ai-video-creation' && p.id !== 'elevenlabs-creator' && p.id !== 'elevenlabs-portal');
  } else if (intentKey === 'ai-voice-tools') {
    filteredProducts = products.filter(p => p.id.includes('elevenlabs') || p.category === 'ai-video-creation');
  } else if (intentKey === 'design-tools') {
    filteredProducts = products.filter(p => p.category === 'design-editing');
  } else if (intentKey === 'education-tools') {
    filteredProducts = products.filter(p => p.category === 'pro-education');
  } else if (intentKey === 'streaming-services') {
    filteredProducts = products.filter(p => p.category === 'streaming');
  } else if (intentKey === 'digital-services' || intentKey === 'digital-subscriptions') {
    filteredProducts = products;
  }

  return (
    <div id={`intent-page-${intentKey}`} className="w-full bg-slate-50/70 dark:bg-[#08090d] py-6 sm:py-10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-6">
          <button 
            onClick={onBackToHome}
            className="hover:text-slate-900 dark:hover:text-white cursor-pointer font-medium"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 dark:text-white font-bold">{seoInfo.heading}</span>
        </nav>

        {/* Hero Section of Category / Search Intent Page */}
        <div className="bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 md:p-10 shadow-xs mb-8">
          <div className="max-w-3xl">
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50 text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Verified Digital Subscriptions</span>
            </div>

            {/* H1 Primary Heading */}
            <h1 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-slate-900 dark:text-white tracking-tight leading-tight mb-3">
              {seoInfo.heading}
            </h1>

            {/* Subtitle / Description */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium mb-6">
              {seoInfo.subheading || seoInfo.description}
            </p>

            {/* Quick Guarantees Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200">
                <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                <span>5-15 Min Delivery</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200">
                <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>Full Warranty</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200">
                <Headphones className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>WhatsApp Support</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
                <span>Verified Licenses</span>
              </div>
            </div>

          </div>
        </div>

        {/* Product Catalog Grid */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading font-black text-xl sm:text-2xl text-slate-900 dark:text-white uppercase tracking-wide">
              Available Plans & Products ({filteredProducts.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                currency={currency}
                onViewDetails={onViewProduct}
              />
            ))}
          </div>
        </section>

        {/* How To Order & Activation Workflow */}
        <section className="bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs mb-8">
          <h2 className="font-heading font-black text-xl sm:text-2xl text-slate-900 dark:text-white mb-6">
            How Direct WhatsApp Ordering Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-800">
              <div className="w-8 h-8 rounded-lg bg-red-600 text-white font-black text-sm flex items-center justify-center mb-3">
                1
              </div>
              <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white mb-1">
                Select Your Plan
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Choose your required duration or license type and click BUY NOW to generate your direct order message.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-800">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white font-black text-sm flex items-center justify-center mb-3">
                2
              </div>
              <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white mb-1">
                WhatsApp Confirmation
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Send your pre-filled message to our official helpline at {WHATSAPP_DISPLAY}. Our team confirms payment details via JazzCash, EasyPaisa, Raast, or Binance Pay.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-800">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-black text-sm flex items-center justify-center mb-3">
                3
              </div>
              <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white mb-1">
                Instant 5-15 Min Delivery
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Receive your login credentials or email invite with step-by-step guidance and active replacement warranty protection.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="font-heading font-bold text-sm text-slate-900 dark:text-white block">
                Need customized plans or bulk team licenses?
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Contact our customer support team directly on WhatsApp for tailored quotes.
              </span>
            </div>

            <a
              href={WHATSAPP_LINK_DIRECT}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-xs transition-all flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </section>

        {/* Reseller Disclaimer Box */}
        <div className="p-4 rounded-2xl bg-slate-100 dark:bg-[#151924] border border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 text-center leading-relaxed">
          <p className="font-semibold text-slate-700 dark:text-slate-300 mb-1">
            ADNANX PREMIUM Reseller Disclaimer:
          </p>
          <p>
            ADNANX PREMIUM is an independent digital services reseller/store. Product names and trademarks belong to their respective owners. We are not affiliated with or endorsed by third-party brands unless explicitly stated.
          </p>
        </div>

      </div>
    </div>
  );
};
