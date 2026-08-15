import React, { useState, useEffect, useCallback } from 'react';
import { Header, ActivePage } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { FeaturedProducts } from './components/FeaturedProducts';
import { CategoriesSection } from './components/CategoriesSection';
import { SpecialOffersSection } from './components/SpecialOffersSection';
import { CustomerSupportSection } from './components/CustomerSupportSection';
import { AboutUsSection } from './components/AboutUsSection';
import { AllProductsPage } from './components/AllProductsPage';
import { ProductDetailsPage } from './components/ProductDetailsPage';
import { SearchIntentPage } from './components/SearchIntentPage';
import { TrustGuarantees } from './components/TrustGuarantees';
import { ReviewsSection } from './components/ReviewsSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';

import { Product, Currency, ProductCategory, Theme } from './types';
import { PRODUCTS } from './data/products';
import { updatePageSEO, SITE_URL } from './utils/seo';
import { CATEGORY_INTENT_SEO, getProductSEO } from './data/seoData';

export default function App() {
  // Navigation & View State
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [currency, setCurrency] = useState<Currency>('PKR');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProduct, setActiveProduct] = useState<Product>(PRODUCTS[0]);
  
  // Theme State: persisted in localStorage with 'light' as fallback
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const savedTheme = localStorage.getItem('adnanx_theme') as Theme;
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
    } catch {
      // fallback
    }
    return 'light';
  });

  // Synchronize theme with document <html> class and localStorage
  useEffect(() => {
    try {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      localStorage.setItem('adnanx_theme', theme);
    } catch (e) {
      console.error('Failed to sync theme with localStorage', e);
    }
  }, [theme]);

  // Sync SEO metadata whenever activePage or activeProduct changes
  const syncSEO = useCallback((page: ActivePage, prod?: Product) => {
    if (page === 'product-details' && prod) {
      const prodSEO = getProductSEO(prod);
      updatePageSEO({
        title: prodSEO.seoTitle,
        description: prodSEO.seoDescription,
        canonicalUrl: `${SITE_URL}/products/${prod.slug}`,
        product: prod,
        breadcrumbs: [
          { name: 'Home', url: '/' },
          { name: 'Products', url: '/products' },
          { name: prod.name, url: `/products/${prod.slug}` }
        ]
      });
    } else {
      const pageKey = page === 'home' ? 'home' : page;
      const seoConfig = CATEGORY_INTENT_SEO[pageKey] || CATEGORY_INTENT_SEO['home'];
      const pagePath = page === 'home' ? '/' : `/${page}`;
      
      updatePageSEO({
        title: seoConfig.title,
        description: seoConfig.description,
        keywords: seoConfig.keywords,
        canonicalUrl: `${SITE_URL}${pagePath}`,
        breadcrumbs: seoConfig.breadcrumbs
      });
    }
  }, []);

  // Parse path to route
  const handleLocationChange = useCallback(() => {
    if (typeof window === 'undefined') return;
    
    // Get base URL and remove trailing slash
    const base = import.meta.env.BASE_URL.toLowerCase().replace(/\/$/, '');
    let pathname = window.location.pathname.toLowerCase().replace(/\/$/, '') || '/';
    
    // Strip base URL from pathname if it starts with it
    if (base && pathname.startsWith(base)) {
      pathname = pathname.slice(base.length);
      if (!pathname) pathname = '/';
    }

    if (pathname.startsWith('/products/')) {
      const slug = pathname.replace('/products/', '');
      const found = PRODUCTS.find(p => p.slug === slug || p.id === slug);
      if (found) {
        setActiveProduct(found);
        setActivePage('product-details');
        syncSEO('product-details', found);
        return;
      }
    }

    if (pathname === '/products') {
      setActivePage('products');
      syncSEO('products');
    } else if (pathname === '/ai-tools') {
      setActivePage('ai-tools');
      syncSEO('ai-tools');
    } else if (pathname === '/ai-video-tools') {
      setActivePage('ai-video-tools');
      syncSEO('ai-video-tools');
    } else if (pathname === '/ai-voice-tools') {
      setActivePage('ai-voice-tools');
      syncSEO('ai-voice-tools');
    } else if (pathname === '/design-tools') {
      setActivePage('design-tools');
      syncSEO('design-tools');
    } else if (pathname === '/education-tools') {
      setActivePage('education-tools');
      syncSEO('education-tools');
    } else if (pathname === '/streaming-services') {
      setActivePage('streaming-services');
      syncSEO('streaming-services');
    } else if (pathname === '/digital-subscriptions') {
      setActivePage('digital-subscriptions');
      syncSEO('digital-subscriptions');
    } else if (pathname === '/digital-services') {
      setActivePage('digital-services');
      syncSEO('digital-services');
    } else if (pathname === '/about') {
      setActivePage('about');
      syncSEO('about');
    } else if (pathname === '/support') {
      setActivePage('support');
      syncSEO('support');
    } else if (pathname === '/categories') {
      setActivePage('categories');
      syncSEO('categories');
    } else if (pathname === '/offers') {
      setActivePage('offers');
      syncSEO('offers');
    } else {
      setActivePage('home');
      syncSEO('home');
    }
  }, [syncSEO]);

  // Initial URL check and popstate listener
  useEffect(() => {
    handleLocationChange();
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, [handleLocationChange]);

  // Navigate to a page with URL pushState
  const navigateTo = (page: ActivePage, category?: ProductCategory) => {
    if (category) {
      setSelectedCategory(category);
    }

    let path = '/';
    if (page === 'products') path = '/products';
    else if (page === 'ai-tools') path = '/ai-tools';
    else if (page === 'ai-video-tools') path = '/ai-video-tools';
    else if (page === 'ai-voice-tools') path = '/ai-voice-tools';
    else if (page === 'design-tools') path = '/design-tools';
    else if (page === 'education-tools') path = '/education-tools';
    else if (page === 'streaming-services') path = '/streaming-services';
    else if (page === 'digital-subscriptions') path = '/digital-subscriptions';
    else if (page === 'digital-services') path = '/digital-services';
    else if (page === 'about') path = '/about';
    else if (page === 'support') path = '/support';
    else if (page === 'categories') path = '/categories';
    else if (page === 'offers') path = '/offers';

    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    const fullPath = `${base}${path}`;

    if (window.location.pathname !== fullPath) {
      window.history.pushState(null, '', fullPath);
    }

    setActivePage(page);
    syncSEO(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // View a product's details page with URL pushState
  const handleViewProduct = (product: Product) => {
    setActiveProduct(product);
    setActivePage('product-details');

    const path = `/products/${product.slug}`;
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    const fullPath = `${base}${path}`;

    if (window.location.pathname !== fullPath) {
      window.history.pushState(null, '', fullPath);
    }

    syncSEO('product-details', product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Intent page keys list
  const intentKeys = [
    'ai-tools',
    'ai-video-tools',
    'ai-voice-tools',
    'design-tools',
    'education-tools',
    'streaming-services',
    'digital-subscriptions',
    'digital-services'
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#08090d] text-slate-900 dark:text-slate-100 flex flex-col selection:bg-red-600 selection:text-white pb-16 md:pb-0 transition-colors duration-200">
      
      {/* Global Header with 3-Dot Navigation & Theme Menu */}
      <Header
        activePage={activePage}
        onNavigate={navigateTo}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        currency={currency}
        setCurrency={setCurrency}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Main Routed Content */}
      <main className="flex-1 w-full">
        
        {/* 1. HOME VIEW */}
        {activePage === 'home' && (
          <>
            {/* Hero Banner with Store Visual & Direct CTA */}
            <HeroBanner 
              onShopNow={() => navigateTo('products', 'all')} 
            />

            {/* Featured Products (6 cards) */}
            <FeaturedProducts
              products={PRODUCTS}
              currency={currency}
              onViewProduct={handleViewProduct}
              onViewAll={() => navigateTo('products', 'all')}
            />

            {/* Categories Section */}
            <CategoriesSection
              onSelectCategory={(cat) => {
                if (cat === 'ai-pro') navigateTo('ai-tools');
                else if (cat === 'ai-video-creation') navigateTo('ai-video-tools');
                else if (cat === 'design-editing') navigateTo('design-tools');
                else if (cat === 'pro-education') navigateTo('education-tools');
                else if (cat === 'streaming') navigateTo('streaming-services');
                else navigateTo('products', cat);
              }}
              selectedCategory={selectedCategory}
            />

            {/* Special Offers Section */}
            <SpecialOffersSection
              products={PRODUCTS}
              currency={currency}
              onViewProduct={handleViewProduct}
            />

            {/* 4 Trust Guarantee cards */}
            <TrustGuarantees />

            {/* Customer Reviews */}
            <ReviewsSection />

            {/* Frequently Asked Questions */}
            <FAQSection />

            {/* Customer Support CTA */}
            <CustomerSupportSection />

            {/* About Us Summary */}
            <AboutUsSection />
          </>
        )}

        {/* 2. SEARCH INTENT / CATEGORY LANDING PAGES */}
        {intentKeys.includes(activePage) && (
          <SearchIntentPage
            intentKey={activePage}
            products={PRODUCTS}
            currency={currency}
            onViewProduct={handleViewProduct}
            onNavigateCategory={(cat) => navigateTo('products', cat)}
            onBackToHome={() => navigateTo('home')}
          />
        )}

        {/* 3. ALL PRODUCTS CATALOG VIEW */}
        {activePage === 'products' && (
          <AllProductsPage
            products={PRODUCTS}
            currency={currency}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onViewProduct={handleViewProduct}
          />
        )}

        {/* 4. CATEGORIES PAGE VIEW */}
        {activePage === 'categories' && (
          <div className="w-full bg-slate-50 dark:bg-[#08090d] py-6 sm:py-10 transition-colors duration-200">
            <CategoriesSection
              onSelectCategory={(cat) => {
                if (cat === 'ai-pro') navigateTo('ai-tools');
                else if (cat === 'ai-video-creation') navigateTo('ai-video-tools');
                else if (cat === 'design-editing') navigateTo('design-tools');
                else if (cat === 'pro-education') navigateTo('education-tools');
                else if (cat === 'streaming') navigateTo('streaming-services');
                else navigateTo('products', cat);
              }}
              selectedCategory={selectedCategory}
            />
            <div className="mt-8">
              <AllProductsPage
                products={PRODUCTS}
                currency={currency}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                onViewProduct={handleViewProduct}
              />
            </div>
          </div>
        )}

        {/* 5. SPECIAL OFFERS VIEW */}
        {activePage === 'offers' && (
          <div className="w-full bg-slate-50 dark:bg-[#08090d] py-6 sm:py-10 transition-colors duration-200">
            <SpecialOffersSection
              products={PRODUCTS}
              currency={currency}
              onViewProduct={handleViewProduct}
            />
          </div>
        )}

        {/* 6. CUSTOMER SUPPORT VIEW */}
        {activePage === 'support' && (
          <div className="w-full bg-slate-50 dark:bg-[#08090d] py-6 sm:py-10 transition-colors duration-200">
            <CustomerSupportSection />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
              <FAQSection />
            </div>
          </div>
        )}

        {/* 7. ABOUT US VIEW */}
        {activePage === 'about' && (
          <div className="w-full bg-slate-50 dark:bg-[#08090d] py-6 sm:py-10 transition-colors duration-200">
            <AboutUsSection />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
              <TrustGuarantees />
            </div>
          </div>
        )}

        {/* 8. PRODUCT DETAILS VIEW */}
        {activePage === 'product-details' && (
          <ProductDetailsPage
            product={activeProduct}
            currency={currency}
            onBackToProducts={() => navigateTo('products')}
            onViewProduct={handleViewProduct}
            onNavigateCategory={(cat) => navigateTo('products', cat)}
          />
        )}

      </main>

      {/* Global Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Mobile Sticky Bottom Navigation Bar */}
      <MobileBottomNav
        activePage={activePage}
        onNavigate={navigateTo}
      />

    </div>
  );
}
