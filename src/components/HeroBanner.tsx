import React from 'react';
import { 
  Crown, 
  Zap, 
  Headphones, 
  ShieldCheck, 
  BadgePercent, 
  ArrowRight,
  Phone
} from 'lucide-react';
import { WHATSAPP_LINK_DIRECT } from '../utils/helpers';

interface HeroBannerProps {
  onShopNow: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onShopNow }) => {
  return (
    <section id="hero-section" className="relative w-full overflow-hidden bg-white dark:bg-[#08090d] border-b border-slate-200 dark:border-slate-800/80 py-10 md:py-14 transition-colors duration-200">
      
      {/* Background Subtle Ambient Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[300px] bg-red-500/5 dark:bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[400px] h-[300px] bg-amber-500/5 dark:bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Headings, Subtitle, Badges, Action Buttons */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Crown + Brand Name */}
            <div className="flex items-center gap-2 mb-2">
              <Crown className="w-6 h-6 sm:w-7 sm:h-7 text-red-600 fill-red-600 shrink-0" />
              <h1 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight text-slate-900 dark:text-white">
                <span>ADNANX </span>
                <span className="text-red-600 dark:text-red-500">PREMIUM</span>
              </h1>
            </div>

            {/* DIGITAL STORE Subheading */}
            <h2 className="font-heading font-black text-xl sm:text-2xl text-slate-700 dark:text-slate-300 tracking-wider uppercase mb-2.5">
              DIGITAL STORE
            </h2>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mb-6 font-medium">
              Premium AI Tools, Digital Services & Subscriptions
            </p>

            {/* 4 Feature Badges Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 w-full max-w-xl mb-6">
              <div className="flex items-center justify-center lg:justify-start gap-1.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                <span className="truncate">Instant Delivery</span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-1.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                <Headphones className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="truncate">24/7 Support</span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-1.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="truncate">Verified Accounts</span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-1.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                <BadgePercent className="w-3.5 h-3.5 text-red-600 dark:text-red-400 shrink-0" />
                <span className="truncate">Best Prices</span>
              </div>
            </div>

            {/* Buttons: SHOP PRODUCTS & WHATSAPP SUPPORT */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 w-full">
              <button
                id="hero-shop-btn"
                onClick={onShopNow}
                className="px-6 sm:px-7 py-3 rounded-xl bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-heading font-black text-xs sm:text-sm uppercase tracking-wider shadow-md shadow-red-500/25 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <span>SHOP PRODUCTS</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                id="hero-whatsapp-btn"
                href={WHATSAPP_LINK_DIRECT}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 sm:px-7 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-heading font-black text-xs sm:text-sm uppercase tracking-wider shadow-md shadow-emerald-600/25 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 text-center"
              >
                <Phone className="w-4 h-4 fill-white" />
                <span>WHATSAPP SUPPORT</span>
              </a>
            </div>

          </div>

          {/* Right Column: 3D Isometric Digital Online Store Artwork */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <div className="relative w-full max-w-md aspect-[5/4] flex items-center justify-center p-2 group">
              <img
                src={`${import.meta.env.BASE_URL.replace(/\/$/, '')}/hero-store-isometric.svg`}
                alt="ADNANX Digital Online Shop 3D Isometric Store"
                className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.08)] dark:drop-shadow-[0_10px_25px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-102"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
