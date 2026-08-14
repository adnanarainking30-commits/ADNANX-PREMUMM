import React from 'react';
import { Flame, Phone, ShieldCheck } from 'lucide-react';
import { Product, Currency } from '../types';
import { formatPrice, generateDirectWhatsAppOrderLink } from '../utils/helpers';
import { ProductImage } from './ProductImage';

interface SpecialOffersSectionProps {
  products: Product[];
  currency?: Currency;
  onViewProduct: (product: Product) => void;
}

export const SpecialOffersSection: React.FC<SpecialOffersSectionProps> = ({
  products,
  currency = 'PKR',
  onViewProduct,
}) => {
  // Handpick special offer products from the catalog
  const offerIds = [
    'google-ai-pro',
    'veo-3-ultra',
    'canva-pro-invite',
    'netflix-1m',
    'spotify-3m',
    'capcut-pro',
    'adobe-creative-cloud',
    'duolingo-super'
  ];

  const offerProducts = offerIds
    .map(id => products.find(p => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <section id="special-offers-section" className="w-full py-8 md:py-12 border-b border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#08090d] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400">
              <Flame className="w-5 h-5 fill-red-600 dark:fill-red-400" />
            </div>
            <div>
              <h2 className="font-heading font-black text-lg sm:text-xl text-slate-900 dark:text-white tracking-wide uppercase">
                SPECIAL OFFERS
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Exclusive reseller deals and popular subscription bundles
              </p>
            </div>
          </div>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {offerProducts.map((prod) => {
            const plan = prod.plans[0];
            const whatsappLink = generateDirectWhatsAppOrderLink(prod, plan, currency);

            return (
              <div
                key={prod.id}
                id={`offer-card-${prod.slug}`}
                className="bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 hover:border-red-400 dark:hover:border-red-500/50 rounded-2xl p-4 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:hover:shadow-red-950/20"
              >
                <div>
                  {/* Top Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2 py-0.5 rounded-md bg-red-50 dark:bg-red-950/60 text-red-600 dark:text-red-400 text-[10px] font-black uppercase tracking-wider border border-red-200 dark:border-red-900/50">
                      SPECIAL DEAL
                    </span>
                    <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{prod.warrantyInfo.split(' ')[0]} Warranty</span>
                    </span>
                  </div>

                  {/* Logo Centerpiece */}
                  <div 
                    onClick={() => onViewProduct(prod)}
                    className="w-full aspect-square max-h-36 bg-slate-50 dark:bg-[#181d28] border border-slate-100 dark:border-slate-800 rounded-xl flex items-center justify-center p-3 mb-3 cursor-pointer group hover:bg-slate-100/80 dark:hover:bg-[#202636] transition-colors"
                  >
                    <ProductImage
                      src={prod.image}
                      alt={prod.name}
                      fallbackInitials={prod.fallbackInitials}
                      bgColor={prod.iconBgColor}
                      size="lg"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="text-center mb-3">
                    <h3 
                      onClick={() => onViewProduct(prod)}
                      className="font-heading font-black text-sm sm:text-base text-slate-900 dark:text-white truncate cursor-pointer hover:text-red-600 dark:hover:text-red-400 transition-colors"
                    >
                      {prod.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                      {plan.duration} • {plan.accountType}
                    </p>
                  </div>
                </div>

                {/* Price & Direct BUY NOW */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-baseline justify-between mb-3">
                    <div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold block uppercase">
                        Price
                      </span>
                      <span className="font-heading font-black text-xl text-slate-900 dark:text-white">
                        {formatPrice(plan.pricePKR, plan.priceUSD, currency)}
                      </span>
                    </div>

                    {plan.originalPricePKR && (
                      <span className="text-xs text-slate-400 dark:text-slate-500 line-through">
                        {formatPrice(plan.originalPricePKR, plan.originalPriceUSD || 0, currency)}
                      </span>
                    )}
                  </div>

                  <a
                    id={`offer-buy-btn-${prod.slug}`}
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-3 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-xs transition-all active:scale-95 flex items-center justify-center gap-1.5 text-center cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5 fill-white" />
                    <span>BUY NOW</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
