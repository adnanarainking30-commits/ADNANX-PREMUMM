import React from 'react';
import { Flame, ChevronRight, Phone } from 'lucide-react';
import { Product, Currency } from '../types';
import { formatPrice, generateDirectWhatsAppOrderLink } from '../utils/helpers';
import { ProductImage } from './ProductImage';

interface FeaturedProductsProps {
  products: Product[];
  currency?: Currency;
  onViewProduct: (product: Product) => void;
  onViewAll: () => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  products,
  currency = 'PKR',
  onViewProduct,
  onViewAll
}) => {
  // Top featured products: Google AI Pro, Veo 3 Ultra, CapCut Pro, Canva Pro, Netflix, Spotify
  const featuredIds = ['google-ai-pro', 'veo-3-ultra', 'capcut-pro', 'canva-pro-invite', 'netflix-1m', 'spotify-3m'];
  
  const featuredList = featuredIds
    .map(id => products.find(p => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const displayProducts = featuredList.length >= 6 
    ? featuredList.slice(0, 6) 
    : products.slice(0, 6);

  return (
    <section id="featured-products-section" className="w-full py-8 md:py-12 border-b border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#08090d] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-red-600 dark:text-red-500 fill-red-600 dark:fill-red-500 shrink-0" />
            <h2 className="font-heading font-black text-lg sm:text-xl text-slate-900 dark:text-white tracking-wide uppercase">
              FEATURED PRODUCTS
            </h2>
          </div>

          <button
            onClick={onViewAll}
            className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* 6 Featured Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {displayProducts.map((prod) => {
            const defaultPlan = prod.plans[0];
            const whatsappLink = generateDirectWhatsAppOrderLink(prod, defaultPlan, currency);

            return (
              <div
                key={prod.id}
                id={`featured-card-${prod.slug}`}
                className="bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 hover:border-red-400 dark:hover:border-red-500/50 rounded-2xl p-3 sm:p-4 flex flex-col justify-between transition-all duration-200 group hover:-translate-y-1 hover:shadow-md dark:hover:shadow-red-950/20"
              >
                {/* Logo Frame */}
                <div 
                  onClick={() => onViewProduct(prod)}
                  className="w-full aspect-square bg-slate-50 dark:bg-[#181d28] border border-slate-100 dark:border-slate-800 rounded-xl flex items-center justify-center p-2.5 mb-2.5 cursor-pointer group-hover:scale-105 transition-transform"
                  title="Click to view details"
                >
                  <ProductImage
                    src={prod.image}
                    alt={prod.name}
                    fallbackInitials={prod.fallbackInitials}
                    bgColor={prod.iconBgColor}
                    size="md"
                  />
                </div>

                {/* Details */}
                <div className="text-center mb-3">
                  <h3 
                    onClick={() => onViewProduct(prod)}
                    className="font-heading font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate cursor-pointer group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors"
                  >
                    {prod.name}
                  </h3>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    {defaultPlan?.duration || '1 Month'}
                  </div>
                  <div className="font-heading font-black text-xs sm:text-sm text-slate-900 dark:text-white mt-1">
                    {formatPrice(defaultPlan.pricePKR, defaultPlan.priceUSD, currency)}
                  </div>
                </div>

                {/* Direct WhatsApp BUY NOW Button */}
                <a
                  id={`featured-buy-btn-${prod.slug}`}
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-2 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white rounded-xl text-[11px] sm:text-xs font-black uppercase tracking-wide shadow-xs transition-all active:scale-95 text-center flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Phone className="w-3 h-3 fill-white" />
                  <span>BUY NOW</span>
                </a>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
