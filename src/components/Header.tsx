import React, { useState, useEffect, useRef } from 'react';
import { 
  Crown, 
  Search, 
  MoreVertical, 
  X, 
  Home, 
  ShoppingBag, 
  FolderTree, 
  Flame, 
  MessageCircle, 
  Phone, 
  Info,
  ExternalLink,
  Sun,
  Moon,
  Check
} from 'lucide-react';
import { ProductCategory, Theme } from '../types';
import { WHATSAPP_LINK_DIRECT, WHATSAPP_DISPLAY } from '../utils/helpers';

export type ActivePage = 
  | 'home' 
  | 'products' 
  | 'categories' 
  | 'offers' 
  | 'support' 
  | 'about' 
  | 'product-details'
  | 'ai-tools'
  | 'ai-video-tools'
  | 'ai-voice-tools'
  | 'design-tools'
  | 'education-tools'
  | 'streaming-services'
  | 'digital-subscriptions'
  | 'digital-services';

interface HeaderProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage, category?: ProductCategory) => void;
  selectedCategory: ProductCategory;
  setSelectedCategory: (cat: ProductCategory) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  currency: string;
  setCurrency: (c: any) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onNavigate,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  theme,
  setTheme,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isMenuOpen]);

  // Lock body scroll slightly when drawer is open on mobile
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const handleItemClick = (page: ActivePage, category?: ProductCategory) => {
    onNavigate(page, category);
    setIsMenuOpen(false);
  };

  const navMenuItems = [
    {
      id: 'home' as ActivePage,
      label: 'Home',
      icon: Home,
      action: () => handleItemClick('home'),
      badge: null,
    },
    {
      id: 'products' as ActivePage,
      label: 'All Products',
      icon: ShoppingBag,
      action: () => handleItemClick('products', 'all'),
      badge: '22 Items',
    },
    {
      id: 'categories' as ActivePage,
      label: 'Categories',
      icon: FolderTree,
      action: () => handleItemClick('categories'),
      badge: null,
    },
    {
      id: 'offers' as ActivePage,
      label: 'Special Offers',
      icon: Flame,
      action: () => handleItemClick('offers'),
      badge: 'Hot',
      badgeColor: 'bg-red-50 text-red-600 border border-red-200 dark:bg-red-950/50 dark:text-red-400 dark:border-red-800',
    },
    {
      id: 'support' as ActivePage,
      label: 'Customer Support',
      icon: MessageCircle,
      action: () => handleItemClick('support'),
      badge: '24/7',
      badgeColor: 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-400 dark:border-emerald-800',
    },
    {
      id: 'whatsapp' as any,
      label: 'WhatsApp Support',
      icon: Phone,
      action: () => {
        setIsMenuOpen(false);
        window.open(WHATSAPP_LINK_DIRECT, '_blank', 'noopener,noreferrer');
      },
      isExternal: true,
      badge: WHATSAPP_DISPLAY,
      badgeColor: 'bg-green-50 text-green-700 border border-green-200 dark:bg-green-950/50 dark:text-green-400 dark:border-green-800',
    },
    {
      id: 'about' as ActivePage,
      label: 'About Us',
      icon: Info,
      action: () => handleItemClick('about'),
      badge: null,
    },
  ];

  return (
    <>
      <header id="main-header" className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#0c0e14]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 shadow-xs transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18 gap-2 sm:gap-4">
            
            {/* LEFT: 👑 ADNANX PREMIUM DIGITAL STORE */}
            <button
              id="brand-logo-btn"
              onClick={() => handleItemClick('home')}
              className="flex items-center gap-2 text-left group cursor-pointer focus:outline-none shrink-0"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-red-600 via-red-500 to-amber-500 p-0.5 shadow-md shadow-red-500/20 flex items-center justify-center">
                <div className="w-full h-full bg-white dark:bg-[#12151e] rounded-[10px] flex items-center justify-center">
                  <Crown className="w-5 h-5 text-red-600 fill-red-600" />
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1 leading-none">
                  <span className="font-heading font-black text-base sm:text-lg tracking-tight text-slate-900 dark:text-white">
                    ADNANX
                  </span>
                  <span className="font-heading font-black text-base sm:text-lg tracking-tight text-red-600 dark:text-red-500">
                    PREMIUM
                  </span>
                </div>
                <span className="text-[9px] sm:text-[10px] font-bold tracking-widest text-slate-500 dark:text-slate-400 uppercase mt-0.5">
                  DIGITAL STORE
                </span>
              </div>
            </button>

            {/* CENTER: Search Products... */}
            <div className="flex-1 max-w-md mx-2 sm:mx-4">
              <div className="relative w-full">
                <input
                  id="header-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (activePage !== 'products' && activePage !== 'home') {
                      onNavigate('products');
                    }
                  }}
                  placeholder="Search Products..."
                  className="w-full pl-3.5 pr-9 py-2 sm:py-2.5 bg-slate-50 dark:bg-[#151822] border border-slate-200 dark:border-slate-700/80 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:bg-white dark:focus:bg-[#181d28] focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all shadow-inner"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500 pointer-events-none" />
              </div>
            </div>

            {/* RIGHT: WhatsApp Support, Theme quick indicator, ⋮ Three-dot button */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              
              {/* Direct WhatsApp Support quick link (Desktop / Tablet) */}
              <a
                id="header-whatsapp-btn"
                href={WHATSAPP_LINK_DIRECT}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-xs font-bold transition-all"
                title="Direct WhatsApp Support"
              >
                <Phone className="w-3.5 h-3.5 fill-emerald-600 dark:fill-emerald-400 text-emerald-600 dark:text-emerald-400" />
                <span>WhatsApp Support</span>
              </a>

              {/* THREE-DOT MENU BUTTON (Clearly visible in top-right corner) */}
              <button
                ref={buttonRef}
                id="three-dot-menu-button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Navigation Menu"
                aria-expanded={isMenuOpen}
                className={`p-2 sm:p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
                  isMenuOpen
                    ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-500/30 ring-2 ring-red-500/20'
                    : 'bg-slate-100 dark:bg-[#151822] hover:bg-slate-200 dark:hover:bg-[#1f2433] text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                }`}
                title="Open Navigation & Theme Menu"
              >
                <MoreVertical className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

            </div>

          </div>
        </div>
      </header>

      {/* THREE-DOT RIGHT-SIDE DRAWER MENU */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop overlay */}
          <div 
            id="drawer-backdrop"
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
          />

          {/* Right-Side Compact Drawer */}
          <div 
            ref={menuRef}
            id="three-dot-drawer"
            className="fixed inset-y-0 right-0 max-w-xs sm:max-w-sm w-full bg-white dark:bg-[#0c0e14] shadow-2xl border-l border-slate-200 dark:border-slate-800 flex flex-col z-50 animate-in slide-in-from-right duration-200 transition-colors"
          >
            {/* Drawer Header */}
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-[#12151e]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white shadow-sm">
                  <Crown className="w-4 h-4 fill-white" />
                </div>
                <div>
                  <h3 className="font-heading font-black text-sm text-slate-900 dark:text-white leading-tight">
                    ADNANX PREMIUM
                  </h3>
                  <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Store Menu & Theme
                  </p>
                </div>
              </div>

              {/* Close Button */}
              <button
                id="drawer-close-btn"
                onClick={() => setIsMenuOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                title="Close Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* THEME TOGGLE SECTION IN THREE-DOT MENU */}
            <div className="p-3 border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-[#10131b]">
              <div className="flex items-center justify-between mb-2 px-1">
                <span className="text-[11px] font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                  Theme Appearance
                </span>
                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  {theme === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode'}
                </span>
              </div>

              {/* Two explicit toggle buttons matching user spec: ☀️ Light Mode / 🌙 Dark Mode */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-[#161a24] rounded-xl border border-slate-200/70 dark:border-slate-700/60">
                
                {/* ☀️ Light Mode Button */}
                <button
                  id="theme-toggle-light"
                  onClick={() => setTheme('light')}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    theme === 'light'
                      ? 'bg-white text-slate-900 shadow-sm border border-slate-200 ring-1 ring-red-500/20 text-red-600'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Sun className={`w-4 h-4 ${theme === 'light' ? 'text-amber-500' : 'text-slate-400'}`} />
                  <span>☀️ Light Mode</span>
                  {theme === 'light' && <Check className="w-3 h-3 text-red-600 ml-0.5" />}
                </button>

                {/* 🌙 Dark Mode Button */}
                <button
                  id="theme-toggle-dark"
                  onClick={() => setTheme('dark')}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-[#1e2330] text-white shadow-sm border border-slate-600 ring-1 ring-red-500/30 text-red-400'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Moon className={`w-4 h-4 ${theme === 'dark' ? 'text-indigo-400' : 'text-slate-400'}`} />
                  <span>🌙 Dark Mode</span>
                  {theme === 'dark' && <Check className="w-3 h-3 text-red-400 ml-0.5" />}
                </button>

              </div>
            </div>

            {/* Menu List */}
            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {navMenuItems.map((item) => {
                const Icon = item.icon;
                const isSelected = activePage === item.id;

                return (
                  <button
                    key={item.id}
                    id={`menu-item-${item.id}`}
                    onClick={item.action}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-bold transition-all text-left cursor-pointer group ${
                      isSelected
                        ? 'bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50 shadow-xs'
                        : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                        isSelected 
                          ? 'bg-red-600 text-white' 
                          : item.id === 'whatsapp' 
                          ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white'
                          : item.id === 'offers'
                          ? 'bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 group-hover:bg-red-600 group-hover:text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-slate-200 dark:group-hover:bg-slate-700 group-hover:text-slate-900 dark:group-hover:text-white'
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-semibold">{item.label}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {item.badge && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                          item.badgeColor || 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                      {item.isExternal && (
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Drawer Footer with Quick WhatsApp Contact */}
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-[#12151e]">
              <a
                id="drawer-whatsapp-footer-btn"
                href={WHATSAPP_LINK_DIRECT}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <Phone className="w-4 h-4 fill-white" />
                <span>Chat on WhatsApp (03108690538)</span>
              </a>
              <p className="text-[10px] text-center text-slate-400 dark:text-slate-500 mt-2 font-medium">
                Instant delivery & verified subscriptions
              </p>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
