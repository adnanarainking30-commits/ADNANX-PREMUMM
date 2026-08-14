import React, { useState } from 'react';
import { 
  Star, 
  Check, 
  ShieldCheck, 
  Zap, 
  ChevronRight, 
  Phone
} from 'lucide-react';
import { Product, Currency } from '../types';
import { formatPrice, generateDirectWhatsAppOrderLink } from '../utils/helpers';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  currency?: Currency;
  onViewDetails: (product: Product, defaultPlanIndex?: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency = 'PKR',
  onViewDetails,
}) => {
  const [selectedPlanIndex, setSelectedPlanIndex] = useState<number>(0);
  const selectedPlan = product.plans[selectedPlanIndex] || product.plans[0];

  const whatsappLink = generateDirectWhatsAppOrderLink(product, selectedPlan, currency);

  return (
    <div 
      id={`product-card-${product.slug}`}
      className="card-store bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-4.5 flex flex-col justify-between relative transition-all duration-200 hover:-translate-y-1 hover:border-red-300 dark:hover:border-red-500/50 hover:shadow-lg dark:hover:shadow-red-950/20 group"
    >
      <div>
        {/* Top Header Row: Badge & Rating */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-1.5">
            {product.badge && (
              <span className={`px-2 py-0.5 rounded-md text-[10px] font-black tracking-wide uppercase ${
                product.badge === 'BEST SELLER' 
                  ? 'bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-800' 
                  : product.badge === 'HOT'
                  ? 'bg-red-50 text-red-700 border border-red-200 dark:bg-red-950/50 dark:text-red-400 dark:border-red-800'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-400 dark:border-emerald-800'
              }`}>
                {product.badge}
              </span>
            )}
            <span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
              <span>{product.deliveryTime}</span>
            </span>
          </div>

          <div className="flex items-center gap-1 text-xs text-slate-700 dark:text-slate-300 font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="text-slate-400 dark:text-slate-500 text-[10px]">({product.reviewCount})</span>
          </div>
        </div>

        {/* Product Visual Centerpiece */}
        <div 
          onClick={() => onViewDetails(product, selectedPlanIndex)}
          className="flex flex-col items-center justify-center py-2 cursor-pointer group-hover:scale-105 transition-transform duration-200"
          title="Click to view details"
        >
          <div className="p-2 rounded-2xl bg-slate-50 dark:bg-[#181d28] border border-slate-100 dark:border-slate-800 shadow-xs flex items-center justify-center">
            <ProductImage
              src={product.image}
              alt={product.name}
              fallbackInitials={product.fallbackInitials}
              bgColor={product.iconBgColor}
              size="lg"
            />
          </div>
        </div>

        {/* Product Title & Tagline */}
        <div className="text-center mb-2.5">
          <h3 
            onClick={() => onViewDetails(product, selectedPlanIndex)}
            className="font-heading font-black text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-500 transition-colors truncate cursor-pointer"
          >
            {product.name}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5 px-1">
            {product.tagline}
          </p>
        </div>

        {/* Plan / Duration Selector (if multiple plans exist) */}
        <div className="my-2">
          <div className="text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>Plan:</span>
            <span className="text-slate-500 dark:text-slate-400 font-medium normal-case text-[11px] truncate max-w-[130px]">
              {selectedPlan.duration}
            </span>
          </div>

          {product.plans.length > 1 ? (
            <div className={`grid gap-1 ${product.plans.length > 2 ? 'grid-cols-3' : 'grid-cols-2'}`}>
              {product.plans.map((plan, idx) => (
                <button
                  key={plan.id}
                  onClick={() => setSelectedPlanIndex(idx)}
                  className={`py-1 px-1.5 rounded-lg text-[11px] font-bold transition-all text-center cursor-pointer border truncate ${
                    selectedPlanIndex === idx
                      ? 'bg-red-50 dark:bg-red-950/60 border-red-500 dark:border-red-600 text-red-600 dark:text-red-400 shadow-xs'
                      : 'bg-slate-50 dark:bg-[#181d28] border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#202736]'
                  }`}
                >
                  {plan.duration}
                </button>
              ))}
            </div>
          ) : (
            <div className="py-1 px-2.5 rounded-lg bg-slate-50 dark:bg-[#181d28] border border-slate-200 dark:border-slate-700/80 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
              <span className="truncate">{selectedPlan.name || selectedPlan.duration}</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400">{selectedPlan.accountType.split(' ')[0]}</span>
            </div>
          )}
        </div>

        {/* Key Features Bullet points */}
        <div className="space-y-1 py-2 border-y border-slate-100 dark:border-slate-800 my-2 text-xs text-slate-600 dark:text-slate-300">
          {selectedPlan.features.slice(0, 2).map((feat, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="truncate">{feat}</span>
            </div>
          ))}
          <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-[11px]">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
            <span className="truncate">{selectedPlan.warranty}</span>
          </div>
        </div>
      </div>

      {/* Pricing & Direct WhatsApp BUY NOW */}
      <div className="pt-2">
        <div className="flex items-baseline justify-between mb-2.5">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-heading font-black text-xl sm:text-2xl text-slate-900 dark:text-white tracking-tight">
                {formatPrice(selectedPlan.pricePKR, selectedPlan.priceUSD, currency)}
              </span>
              {selectedPlan.originalPricePKR && (
                <span className="text-xs text-slate-400 dark:text-slate-500 line-through">
                  {formatPrice(selectedPlan.originalPricePKR, selectedPlan.originalPriceUSD || 0, currency)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium block">
              Instant WhatsApp Activation
            </span>
          </div>
        </div>

        {/* Direct BUY NOW Button -> WhatsApp */}
        <a
          id={`buy-now-btn-${product.slug}`}
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-black text-xs sm:text-sm tracking-wide uppercase flex items-center justify-center gap-1.5 shadow-md shadow-red-500/20 transition-all hover:scale-[1.01] active:scale-95 text-center cursor-pointer"
        >
          <Phone className="w-4 h-4 fill-white" />
          <span>BUY NOW</span>
        </a>

        {/* View Details Link */}
        <button
          onClick={() => onViewDetails(product, selectedPlanIndex)}
          className="w-full mt-2 text-center text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 flex items-center justify-center gap-0.5 transition-colors cursor-pointer py-0.5"
        >
          <span>View Details</span>
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>

    </div>
  );
};
