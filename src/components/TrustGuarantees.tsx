import React from 'react';
import { 
  Zap, 
  Headphones, 
  ShieldCheck, 
  BadgeCheck 
} from 'lucide-react';

export const TrustGuarantees: React.FC = () => {
  const items = [
    {
      icon: Zap,
      title: 'Instant Delivery',
      subtitle: 'Fast 5-15 minute setup',
      color: 'bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 border-red-100 dark:border-red-900/50'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      subtitle: 'Direct WhatsApp assistance',
      color: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50'
    },
    {
      icon: ShieldCheck,
      title: 'Replacement Warranty',
      subtitle: 'Full term guarantee',
      color: 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-900/50'
    },
    {
      icon: BadgeCheck,
      title: 'Genuine Subscriptions',
      subtitle: 'Authentic licenses & invites',
      color: 'bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-900/50'
    }
  ];

  return (
    <section id="trust-guarantees-section" className="w-full py-8 md:py-10 border-b border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#08090d] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all flex items-center gap-3.5 shadow-xs"
              >
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-black text-sm text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
