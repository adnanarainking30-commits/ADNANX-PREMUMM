import React, { useState, useMemo } from 'react';
import { 
  ChevronRight, 
  SlidersHorizontal,
  RotateCcw
} from 'lucide-react';
import { Product, Currency, ProductCategory } from '../types';
import { CATEGORIES } from '../data/products';
import { ProductCard } from './ProductCard';

interface AllProductsPageProps {
  products: Product[];
  currency?: Currency;
  selectedCategory: ProductCategory;
  setSelectedCategory: (cat: ProductCategory) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onViewProduct: (product: Product, defaultPlanIndex?: number) => void;
}

export const AllProductsPage: React.FC<AllProductsPageProps> = ({
  products,
  currency = 'PKR',
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  onViewProduct,
}) => {
  const [priceMax, setPriceMax] = useState<number>(10000);
  const [appliedPriceMax, setAppliedPriceMax] = useState<number>(10000);
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'rating'>('popular');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 12;

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let list = [...products];

    // Category Filter
    if (selectedCategory !== 'all') {
      list = list.filter(p => p.category === selectedCategory);
    }

    // Search Filter (name, category, plan name)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.plans.some(pl => pl.name.toLowerCase().includes(q) || pl.duration.toLowerCase().includes(q))
      );
    }

    // Price Filter (PKR basis)
    list = list.filter(p => p.plans[0].pricePKR <= appliedPriceMax);

    // Sorting
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.plans[0].pricePKR - b.plans[0].pricePKR);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.plans[0].pricePKR - a.plans[0].pricePKR);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    } else {
      // Default / popular
      list.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return list;
  }, [products, selectedCategory, searchQuery, appliedPriceMax, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleApplyFilter = () => {
    setAppliedPriceMax(priceMax);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setPriceMax(10000);
    setAppliedPriceMax(10000);
    setSearchQuery('');
    setCurrentPage(1);
  };

  return (
    <div id="all-products-page" className="w-full bg-slate-50/70 dark:bg-[#08090d] py-6 sm:py-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-6">
          <span 
            className="hover:text-slate-900 dark:hover:text-white cursor-pointer font-medium" 
            onClick={() => setSelectedCategory('all')}
          >
            Home
          </span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 dark:text-white font-bold">All Products</span>
          {selectedCategory !== 'all' && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-red-600 dark:text-red-400 font-bold uppercase">
                {CATEGORIES.find(c => c.id === selectedCategory)?.label}
              </span>
            </>
          )}
        </div>

        {/* Two-Column Grid: Left Sidebar & Main Products Catalog */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          
          {/* Left Sidebar */}
          <div className="lg:col-span-3 space-y-5">
            
            {/* CATEGORIES Box */}
            <div className="bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs">
              <h3 className="font-heading font-black text-xs sm:text-sm text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                CATEGORIES
              </h3>

              <div className="space-y-1">
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      id={`sidebar-cat-${cat.id}`}
                      onClick={() => {
                        setSelectedCategory(cat.id as ProductCategory);
                        setCurrentPage(1);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-red-600 text-white shadow-xs'
                          : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1a202c]'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-md ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                      }`}>
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* PRICE FILTER Box */}
            <div className="bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-heading font-black text-xs sm:text-sm text-slate-900 dark:text-white uppercase tracking-wider">
                  PRICE FILTER
                </h3>
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300 font-bold">
                  <span>Rs. 0</span>
                  <span className="text-red-600 dark:text-red-400">Rs. {priceMax.toLocaleString()}</span>
                </div>

                {/* Range Slider */}
                <input
                  type="range"
                  min="0"
                  max="10000"
                  step="100"
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  className="w-full accent-red-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
                />

                {/* Apply Filter Button */}
                <button
                  onClick={handleApplyFilter}
                  className="w-full py-2 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer"
                >
                  Apply Filter
                </button>
              </div>
            </div>

            {/* Reset Filters Option if any active filter */}
            {(selectedCategory !== 'all' || searchQuery || appliedPriceMax < 10000) && (
              <button
                onClick={handleResetFilters}
                className="w-full py-2.5 px-3 bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Filters</span>
              </button>
            )}

          </div>

          {/* Main Products Grid */}
          <div className="lg:col-span-9">
            
            {/* Header Toolbar: ALL PRODUCTS + Sort by Dropdown */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <h2 className="font-heading font-black text-lg sm:text-xl text-slate-900 dark:text-white">
                  ALL PRODUCTS
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold bg-slate-100 dark:bg-[#181d28] px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-800">
                  {filteredProducts.length} items
                </span>
              </div>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2 self-end sm:self-auto bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-600 dark:text-slate-300 shadow-xs">
                <span className="text-slate-400 dark:text-slate-500 font-medium">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent text-slate-800 dark:text-slate-200 font-bold focus:outline-none cursor-pointer"
                >
                  <option value="popular" className="dark:bg-[#12151e] dark:text-white">Most Popular</option>
                  <option value="price-asc" className="dark:bg-[#12151e] dark:text-white">Price: Low to High</option>
                  <option value="price-desc" className="dark:bg-[#12151e] dark:text-white">Price: High to Low</option>
                  <option value="rating" className="dark:bg-[#12151e] dark:text-white">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Grid of Product Cards */}
            {paginatedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {paginatedProducts.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    currency={currency}
                    onViewDetails={onViewProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white dark:bg-[#12151e] rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-xs">
                <p className="text-slate-600 dark:text-slate-300 text-sm font-semibold mb-2">No products found matching your search or filters.</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mb-6">Try clearing your filters or searching for another keyword.</p>
                <button
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-xs cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => {
                      setCurrentPage(pageNum);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      currentPage === pageNum
                        ? 'bg-red-600 text-white shadow-xs'
                        : 'bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-[#181d28]'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}

                {currentPage < totalPages && (
                  <button
                    onClick={() => {
                      setCurrentPage(prev => Math.min(totalPages, prev + 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-3 h-8 rounded-lg bg-white dark:bg-[#12151e] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-[#181d28] text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shadow-xs"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
