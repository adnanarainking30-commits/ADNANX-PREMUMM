import React, { useState } from 'react';
import { 
  ChevronRight, 
  Check, 
  Zap, 
  Headphones, 
  ShieldCheck, 
  Phone,
  ArrowLeft,
  Star,
  Clock,
  Sparkles
} from 'lucide-react';
import { Product, Currency, ProductCategory } from '../types';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { formatPrice, generateDirectWhatsAppOrderLink, WHATSAPP_DISPLAY } from '../utils/helpers';
import { ProductImage } from './ProductImage';
import { ProductCard } from './ProductCard';
import { getProductSEO } from '../data/seoData';

interface ProductDetailsPageProps {
  product: Product;
  currency?: Currency;
  onBackToProducts: () => void;
  onViewProduct?: (product: Product, defaultPlanIndex?: number) => void;
  onNavigateCategory?: (category: ProductCategory) => void;
}

export const ProductDetailsPage: React.FC<ProductDetailsPageProps> = ({
  product,
  currency = 'PKR',
  onBackToProducts,
  onViewProduct,
  onNavigateCategory
}) => {
  const [selectedPlanIndex, setSelectedPlanIndex] = useState<number>(0);
  const selectedPlan = product.plans[selectedPlanIndex] || product.plans[0];
  const categoryObj = CATEGORIES.find(c => c.id === product.category);
  const seo = getProductSEO(product);

  const whatsappLink = generateDirectWhatsAppOrderLink(product, selectedPlan, currency);

  // Related products from the same category
  const relatedProducts = PRODUCTS.filter(
    p => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  return (
    <div id="product-details-page" className="w-full bg-slate-50/70 dark:bg-[#08090d] py-6 sm:py-10 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Back Button & Breadcrumbs */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBackToProducts}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 hover:border-slate-300 dark:hover:border-slate-700 transition-colors shadow-xs cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Products</span>
          </button>

          <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <button 
              onClick={onBackToProducts}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer font-medium"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <button 
              onClick={() => onNavigateCategory ? onNavigateCategory(product.category) : onBackToProducts()}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer font-medium"
            >
              {categoryObj?.label || 'Products'}
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900 dark:text-white font-bold truncate max-w-[220px]">{product.name}</span>
          </nav>
        </div>

        {/* Showcase Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm dark:shadow-black/50 mb-8">
          
          {/* Left: Product Visual Frame */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full aspect-square max-w-sm rounded-2xl bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-800 p-8 flex flex-col items-center justify-center relative overflow-hidden shadow-inner">
              <ProductImage
                src={product.image}
                alt={seo.imageAlt || product.imageAlt || product.name}
                fallbackInitials={product.fallbackInitials}
                bgColor={product.iconBgColor}
                size="xl"
              />

              <div className="mt-4 text-center">
                <span className="font-heading font-black text-lg sm:text-xl text-slate-900 dark:text-white uppercase tracking-wider">
                  {product.name}
                </span>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                  Verified Digital Subscription
                </p>
              </div>
            </div>

            {/* Quick Guarantees Pill Strip */}
            <div className="grid grid-cols-2 gap-2 w-full max-w-sm mt-4 text-center">
              <div className="p-2 rounded-xl bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-300 flex items-center justify-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span>{product.deliveryTime}</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-300 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Full Warranty</span>
              </div>
            </div>
          </div>

          {/* Right: Info, Price, Plans, BUY NOW */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            
            <div>
              {/* Product Badge & Rating */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-md bg-red-50 dark:bg-red-950/60 text-red-600 dark:text-red-400 text-[10px] font-black uppercase tracking-wider border border-red-200 dark:border-red-900/50">
                  {product.badge || 'VERIFIED'}
                </span>

                <div className="flex items-center gap-1 text-xs text-slate-700 dark:text-slate-300 font-bold">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{product.rating.toFixed(1)}</span>
                  <span className="text-slate-400 dark:text-slate-500 font-normal">({product.reviewCount} reviews)</span>
                </div>
              </div>

              {/* Title (H1 Heading) */}
              <h1 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight">
                {product.name}
              </h1>

              {/* Tagline / Description */}
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 mb-4 leading-relaxed">
                {product.description || product.tagline}
              </p>

              {/* Price & Account Type */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-800 mb-4">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                      Current Price:
                    </span>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="font-heading font-black text-2xl sm:text-3xl text-red-600 dark:text-red-500">
                        {formatPrice(selectedPlan.pricePKR, selectedPlan.priceUSD, currency)}
                      </span>
                      {selectedPlan.originalPricePKR && (
                        <span className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 line-through">
                          {formatPrice(selectedPlan.originalPricePKR, selectedPlan.originalPriceUSD || 0, currency)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                      Account Type:
                    </span>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 bg-white dark:bg-[#12151e] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 inline-block mt-0.5">
                      {selectedPlan.accountType}
                    </span>
                  </div>
                </div>
              </div>

              {/* Duration Plan Selector (if more than 1 plan exists) */}
              {product.plans.length > 1 && (
                <div className="mb-4">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-2">
                    Select Plan / Duration:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.plans.map((p, idx) => (
                      <button
                        key={p.id}
                        onClick={() => setSelectedPlanIndex(idx)}
                        className={`p-2.5 rounded-xl text-xs font-bold transition-all text-left border cursor-pointer flex items-center justify-between ${
                          selectedPlanIndex === idx
                            ? 'bg-red-50 dark:bg-red-950/60 border-red-500 dark:border-red-600 text-red-600 dark:text-red-400 ring-1 ring-red-500/30'
                            : 'bg-white dark:bg-[#141824] border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                        }`}
                      >
                        <span>{p.duration}</span>
                        <span>{formatPrice(p.pricePKR, p.priceUSD, currency)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Feature Highlights */}
              <div className="space-y-1.5 py-3 border-y border-slate-100 dark:border-slate-800 mb-5 text-xs text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="font-semibold">{selectedPlan.duration} Full Duration Plan</span>
                </div>
                {product.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <span className="text-slate-600 dark:text-slate-400 font-medium">Warranty: {selectedPlan.warranty}</span>
                </div>
              </div>
            </div>

            {/* Direct BUY NOW -> WhatsApp */}
            <div className="pt-2">
              <a
                id="details-buy-now-btn"
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-xl bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-black text-sm uppercase tracking-wider shadow-md shadow-red-500/25 transition-all hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-2 text-center cursor-pointer"
              >
                <Phone className="w-4 h-4 fill-white" />
                <span>BUY NOW ON WHATSAPP</span>
              </a>

              <p className="text-[11px] text-center text-slate-400 dark:text-slate-500 mt-2">
                Clicking BUY NOW opens WhatsApp directly with your pre-filled order details.
              </p>
            </div>

          </div>

        </div>

        {/* Bottom Trust Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-2xl bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 flex items-center gap-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-100 dark:border-red-900/50 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <div className="font-heading font-bold text-xs sm:text-sm text-slate-900 dark:text-white">Instant Delivery</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Fast 5-15 minute setup</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 flex items-center gap-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-100 dark:border-emerald-900/50 flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <div className="font-heading font-bold text-xs sm:text-sm text-slate-900 dark:text-white">WhatsApp Support</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">{WHATSAPP_DISPLAY}</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 flex items-center gap-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/50 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="font-heading font-bold text-xs sm:text-sm text-slate-900 dark:text-white">Replacement Guarantee</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Full term protection</div>
            </div>
          </div>
        </div>

        {/* Related Products in this Category */}
        {relatedProducts.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading font-black text-lg sm:text-xl text-slate-900 dark:text-white uppercase tracking-wide">
                Related {categoryObj?.label || 'Products'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedProducts.map((relProd) => (
                <ProductCard
                  key={relProd.id}
                  product={relProd}
                  currency={currency}
                  onViewDetails={(p, planIdx) => {
                    if (onViewProduct) {
                      onViewProduct(p, planIdx);
                    }
                  }}
                />
              ))}
            </div>
          </section>
        )}

        {/* Reseller Disclaimer */}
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

