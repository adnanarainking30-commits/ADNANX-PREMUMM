import React from 'react';
import { 
  Home, 
  ShoppingBag, 
  LayoutGrid, 
  Flame, 
  Phone
} from 'lucide-react';
import { ActivePage } from './Header';
import { WHATSAPP_LINK_DIRECT } from '../utils/helpers';

interface MobileBottomNavProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activePage,
  onNavigate
}) => {
  return (
    <div 
      id="mobile-bottom-nav" 
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0c0e14]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 py-1.5 flex items-center justify-around shadow-lg transition-colors duration-200"
    >
      {/* Home */}
      <button
        id="mobile-nav-home"
        onClick={() => {
          onNavigate('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
          activePage === 'home' ? 'text-red-600 dark:text-red-500 font-bold' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
        }`}
      >
        <Home className="w-4 h-4" />
        <span className="text-[10px]">Home</span>
      </button>

      {/* Products */}
      <button
        id="mobile-nav-products"
        onClick={() => {
          onNavigate('products');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
          activePage === 'products' ? 'text-red-600 dark:text-red-500 font-bold' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
        }`}
      >
        <ShoppingBag className="w-4 h-4" />
        <span className="text-[10px]">Products</span>
      </button>

      {/* Categories */}
      <button
        id="mobile-nav-categories"
        onClick={() => {
          onNavigate('categories');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
          activePage === 'categories' ? 'text-red-600 dark:text-red-500 font-bold' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
        }`}
      >
        <LayoutGrid className="w-4 h-4" />
        <span className="text-[10px]">Categories</span>
      </button>

      {/* Offers */}
      <button
        id="mobile-nav-offers"
        onClick={() => {
          onNavigate('offers');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
          activePage === 'offers' ? 'text-red-600 dark:text-red-500 font-bold' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
        }`}
      >
        <Flame className="w-4 h-4" />
        <span className="text-[10px]">Offers</span>
      </button>

      {/* WhatsApp */}
      <a
        id="mobile-nav-whatsapp"
        href={WHATSAPP_LINK_DIRECT}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl transition-all cursor-pointer text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 font-bold"
      >
        <Phone className="w-4 h-4 fill-emerald-600 dark:fill-emerald-400" />
        <span className="text-[10px]">WhatsApp</span>
      </a>
    </div>
  );
};
