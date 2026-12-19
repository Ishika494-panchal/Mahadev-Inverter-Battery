import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaSearch,
  FaFilter,
  FaTimes,
  FaBolt,
  FaBatteryFull,
  FaFire,
  FaListUl,
  FaImage,
} from 'react-icons/fa';
import ProductCard from '../components/ui/ProductCard';
import { PRODUCTS, BRANDS, BUSINESS_INFO } from '../data/products';
import { filterProducts } from '../utils/helpers';
import { useAppContext } from '../context/AppContext';

const ALL_BRANDS = ['All', ...BRANDS.map((b) => b.name.split(' ')[0])];
const ALL_CATEGORIES = [
  { value: '', label: 'All Items', icon: FaListUl },
  { value: 'combo', label: 'Combo Offers', icon: FaFire },
  { value: 'inverter', label: 'Inverters', icon: FaBolt },
  { value: 'battery', label: 'Batteries', icon: FaBatteryFull },
];

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const category = searchParams.get('category') || '';
  const brand = searchParams.get('brand') || '';
  const [filterOpen, setFilterOpen] = useState(false);
  const { openFlyerModal } = useAppContext();

  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    setSearchParams(params);
  };

  const handleCategory = (val) => {
    updateFilter('category', val);
  };

  const handleBrand = (val) => {
    const realVal = val === 'All' ? '' : val;
    updateFilter('brand', realVal);
  };

  const clearFilters = () => {
    setSearch('');
    setSearchParams({});
  };

  const filtered = useMemo(
    () => filterProducts(PRODUCTS, { category, brand, search }),
    [category, brand, search]
  );

  const hasActiveFilters = category || brand || search;

  return (
    <div className="pt-[100px] min-h-screen bg-slate-50">
      {/* Page Header */}
      <section className="bg-hero-gradient py-12 px-4 md:px-8 lg:px-16">
        <div className="container-max flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="section-tag">Official Store Catalogue</span>
            <h1 className="text-3xl md:text-5xl font-black text-white mb-3">
              {category === 'combo'
                ? 'Inverter + Battery Combo Offers'
                : category === 'inverter'
                ? 'Inverters'
                : category === 'battery'
                ? 'Tubular Batteries'
                : 'Products & Combo Offers'}
            </h1>
            <p className="text-gray-300 max-w-2xl text-sm sm:text-base">
              Explore Luminous, AUTOBAT EnerRed & Livfast combos starting at{' '}
              <strong className="text-electric-400">Rs. 19,000/-</strong>.{' '}
              <span className="text-gray-400">{BUSINESS_INFO.disclaimer}</span>
            </p>
          </motion.div>
          <button
            onClick={openFlyerModal}
            className="btn-primary text-xs sm:text-sm w-fit"
          >
            <FaImage className="w-4 h-4" /> View Official Offer Flyer
          </button>
        </div>
      </section>

      <div className="container-max px-4 md:px-8 lg:px-16 py-10">
        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-28 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-navy-900 flex items-center gap-2">
                  <FaFilter className="w-3.5 h-3.5 text-crimson-500" /> Filters
                </h3>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-crimson-600 hover:text-crimson-500 font-semibold cursor-pointer"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
                  Category
                </h4>
                <div className="space-y-1.5">
                  {ALL_CATEGORIES.map(({ value, label, icon: Icon }) => (
                    <button
                      key={value}
                      onClick={() => handleCategory(value)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-all cursor-pointer ${
                        category === value
                          ? 'bg-navy-900 text-electric-400 font-bold shadow-sm'
                          : 'text-gray-700 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
                  Brand
                </h4>
                <div className="space-y-1.5">
                  {ALL_BRANDS.map((b) => {
                    const isSelected = (b === 'All' && !brand) || brand.toLowerCase() === b.toLowerCase();
                    return (
                      <button
                        key={b}
                        onClick={() => handleBrand(b)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-navy-900 text-electric-400 font-bold shadow-sm'
                            : 'text-gray-700 hover:bg-slate-100'
                        }`}
                      >
                        {b === 'AUTOBAT' ? 'AUTOBAT EnerRed' : b}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Search + mobile filter toggle */}
            <div className="flex gap-3 mb-5">
              <div className="relative flex-1">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search 150 AH, 200 AH, EVO D, Livfast, 19000..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-11 pr-10 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-electric-400 focus:border-electric-400 shadow-sm"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    aria-label="Clear search"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
                  >
                    <FaTimes className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                onClick={() => setFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-bold text-navy-900 shadow-sm"
              >
                <FaFilter className="w-3.5 h-3.5 text-crimson-500" />
                Filters
              </button>
            </div>

            {/* Active pills */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <p className="text-gray-600 text-sm">
                Showing <span className="font-extrabold text-navy-900">{filtered.length}</span>{' '}
                item{filtered.length !== 1 ? 's' : ''}
              </p>

              {hasActiveFilters && (
                <div className="flex flex-wrap items-center gap-2">
                  {category && (
                    <span className="inline-flex items-center gap-1.5 bg-navy-900 text-electric-400 text-xs font-bold px-3 py-1 rounded-full">
                      {category}
                      <button onClick={() => handleCategory('')} className="cursor-pointer">
                        <FaTimes className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {brand && (
                    <span className="inline-flex items-center gap-1.5 bg-navy-900 text-electric-400 text-xs font-bold px-3 py-1 rounded-full">
                      {brand}
                      <button onClick={() => handleBrand('All')} className="cursor-pointer">
                        <FaTimes className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  <button
                    onClick={clearFilters}
                    className="text-xs text-crimson-600 font-bold hover:underline cursor-pointer"
                  >
                    Clear all
                  </button>
                </div>
              )}
            </div>

            {/* Grid */}
            {filtered.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-2xl flex flex-col items-center justify-center py-20 px-4 text-center">
                <FaSearch className="w-10 h-10 text-gray-300 mb-3" />
                <h3 className="text-navy-900 font-bold mb-1">No matching items found</h3>
                <p className="text-gray-500 text-sm mb-5">
                  Try clearing filters or searching for 150 AH, 200 AH, Luminous, or Livfast.
                </p>
                <button onClick={clearFilters} className="btn-primary text-sm">
                  Show All Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {filterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFilterOpen(false)}
              className="fixed inset-0 z-50 bg-black/55 lg:hidden"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl p-6 max-h-[85vh] overflow-y-auto lg:hidden"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-extrabold text-navy-900 text-lg">Filter Products</h3>
                <button onClick={() => setFilterOpen(false)}>
                  <FaTimes className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
                  Category
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {ALL_CATEGORIES.map(({ value, label, icon: Icon }) => (
                    <button
                      key={value}
                      onClick={() => {
                        handleCategory(value);
                        setFilterOpen(false);
                      }}
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl text-xs font-bold border ${
                        category === value
                          ? 'bg-navy-900 text-electric-400 border-navy-900'
                          : 'bg-gray-50 text-gray-700 border-gray-200'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" /> {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
                  Brand
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {ALL_BRANDS.map((b) => {
                    const isSelected = (b === 'All' && !brand) || brand.toLowerCase() === b.toLowerCase();
                    return (
                      <button
                        key={b}
                        onClick={() => {
                          handleBrand(b);
                          setFilterOpen(false);
                        }}
                        className={`p-3 rounded-xl text-xs font-bold border ${
                          isSelected
                            ? 'bg-navy-900 text-electric-400 border-navy-900'
                            : 'bg-gray-50 text-gray-700 border-gray-200'
                        }`}
                      >
                        {b === 'AUTOBAT' ? 'AUTOBAT EnerRed' : b}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    clearFilters();
                    setFilterOpen(false);
                  }}
                  className="flex-1 bg-gray-100 text-navy-900 font-bold text-sm py-3 rounded-xl"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setFilterOpen(false)}
                  className="flex-1 btn-primary text-sm py-3"
                >
                  Apply
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductsPage;
