import React from 'react';
import { 
  Bot, 
  Video, 
  Palette, 
  GraduationCap, 
  Film, 
  LayoutGrid
} from 'lucide-react';
import { ProductCategory } from '../types';

interface CategoriesSectionProps {
  onSelectCategory: (category: ProductCategory) => void;
  selectedCategory?: ProductCategory;
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({ 
  onSelectCategory,
  selectedCategory = 'all'
}) => {
  const categoryItems = [
    {
      id: 'ai-pro' as ProductCategory,
      label: 'AI Pro',
      icon: Bot,
      color: 'hover:border-cyan-400 dark:hover:border-cyan-500/50 hover:bg-cyan-50/50 dark:hover:bg-cyan-950/20',
      iconBg: 'bg-cyan-100 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-400',
    },
    {
      id: 'ai-video-creation' as ProductCategory,
      label: 'AI Video & Creation',
      icon: Video,
      color: 'hover:border-purple-400 dark:hover:border-purple-500/50 hover:bg-purple-50/50 dark:hover:bg-purple-950/20',
      iconBg: 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400',
    },
    {
      id: 'design-editing' as ProductCategory,
      label: 'Design & Editing',
      icon: Palette,
      color: 'hover:border-pink-400 dark:hover:border-pink-500/50 hover:bg-pink-50/50 dark:hover:bg-pink-950/20',
      iconBg: 'bg-pink-100 dark:bg-pink-950/60 text-pink-700 dark:text-pink-400',
    },
    {
      id: 'pro-education' as ProductCategory,
      label: 'Pro & Education',
      icon: GraduationCap,
      color: 'hover:border-emerald-400 dark:hover:border-emerald-500/50 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20',
      iconBg: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400',
    },
    {
      id: 'streaming' as ProductCategory,
      label: 'Streaming',
      icon: Film,
      color: 'hover:border-amber-400 dark:hover:border-amber-500/50 hover:bg-amber-50/50 dark:hover:bg-amber-950/20',
      iconBg: 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400',
    },
    {
      id: 'all' as ProductCategory,
      label: 'All Products',
      icon: LayoutGrid,
      color: 'hover:border-red-400 dark:hover:border-red-500/50 hover:bg-red-50/50 dark:hover:bg-red-950/20',
      iconBg: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300',
    }
  ];

  return (
    <section id="categories-section" className="w-full py-8 md:py-12 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0c0e14] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-heading font-black text-lg sm:text-xl text-slate-900 dark:text-white tracking-wide uppercase">
              EXPLORE CATEGORIES
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Select a category to filter genuine subscription licenses
            </p>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {categoryItems.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                id={`cat-btn-${cat.id}`}
                onClick={() => onSelectCategory(cat.id)}
                className={`group p-4 rounded-2xl bg-white dark:bg-[#12151e] border transition-all duration-200 flex flex-col items-center justify-center text-center cursor-pointer shadow-xs ${
                  isSelected 
                    ? 'border-red-500 ring-2 ring-red-500/20 bg-red-50/30 dark:bg-red-950/30' 
                    : `border-slate-200 dark:border-slate-800 ${cat.color} hover:-translate-y-0.5 hover:shadow-md dark:hover:shadow-black/40`
                }`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-2.5 transition-transform group-hover:scale-110 ${cat.iconBg}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-heading font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-200 tracking-tight leading-snug">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
