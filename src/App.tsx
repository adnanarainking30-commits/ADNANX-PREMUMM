import React, { useState, useEffect } from 'react';
import { Header, ActivePage } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { FeaturedProducts } from './components/FeaturedProducts';
import { CategoriesSection } from './components/CategoriesSection';
import { SpecialOffersSection } from './components/SpecialOffersSection';
import { CustomerSupportSection } from './components/CustomerSupportSection';
import { AboutUsSection } from './components/AboutUsSection';
import { AllProductsPage } from './components/AllProductsPage';
import { ProductDetailsPage } from './components/ProductDetailsPage';
import { TrustGuarantees } from './components/TrustGuarantees';
import { ReviewsSection } from './components/ReviewsSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';

import { Product, Currency, ProductCategory, Theme } from './types';
import { PRODUCTS } from './data/products';

export default function App() {
  // Navigation & View State
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [currency, setCurrency] = useState<Currency>('PKR');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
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

  // Active Selected Product for details page
  const [activeProduct, setActiveProduct] = useState<Product>(PRODUCTS[0]);

  // Scroll to top on page navigation
  const navigateTo = (page: ActivePage, category?: ProductCategory) => {
    if (category) {
      setSelectedCategory(category);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // View a product's details page
  const handleViewProduct = (product: Product) => {
    setActiveProduct(product);
    setActivePage('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
                navigateTo('products', cat);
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

        {/* 2. ALL PRODUCTS CATALOG VIEW */}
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

        {/* 3. CATEGORIES PAGE VIEW */}
        {activePage === 'categories' && (
          <div className="w-full bg-slate-50 dark:bg-[#08090d] py-6 sm:py-10 transition-colors duration-200">
            <CategoriesSection
              onSelectCategory={(cat) => {
                navigateTo('products', cat);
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

        {/* 4. SPECIAL OFFERS VIEW */}
        {activePage === 'offers' && (
          <div className="w-full bg-slate-50 dark:bg-[#08090d] py-6 sm:py-10 transition-colors duration-200">
            <SpecialOffersSection
              products={PRODUCTS}
              currency={currency}
              onViewProduct={handleViewProduct}
            />
          </div>
        )}

        {/* 5. CUSTOMER SUPPORT VIEW */}
        {activePage === 'support' && (
          <div className="w-full bg-slate-50 dark:bg-[#08090d] py-6 sm:py-10 transition-colors duration-200">
            <CustomerSupportSection />
          </div>
        )}

        {/* 6. ABOUT US VIEW */}
        {activePage === 'about' && (
          <div className="w-full bg-slate-50 dark:bg-[#08090d] py-6 sm:py-10 transition-colors duration-200">
            <AboutUsSection />
          </div>
        )}

        {/* 7. PRODUCT DETAILS VIEW */}
        {activePage === 'product-details' && (
          <ProductDetailsPage
            product={activeProduct}
            currency={currency}
            onBackToProducts={() => navigateTo('products')}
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
