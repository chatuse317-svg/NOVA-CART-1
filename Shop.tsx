import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Search, Heart, Eye } from 'lucide-react';
import { toast } from 'sonner';
import { products, categories, Product } from '../data/products';
import { useCartStore } from '../store/useCartStore';
import { useWishlistStore } from '../store/useWishlistStore';
import QuickViewModal from '../components/QuickViewModal';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [activeCategory, setActiveCategory] = useState<string>(categoryParam || 'All');
  const [sortBy, setSortBy] = useState<string>('newest');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  
  const addItem = useCartStore((state) => state.addItem);
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();

  useEffect(() => {
    if (categoryParam && categories.includes(categoryParam)) {
      setActiveCategory(categoryParam);
    } else {
      setActiveCategory('All');
    }
  }, [categoryParam]);

  useEffect(() => {
    let result = [...products];
    
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query)
      );
    }

    if (minPrice !== '') {
      result = result.filter(p => p.price >= Number(minPrice));
    }
    
    if (maxPrice !== '') {
      result = result.filter(p => p.price <= Number(maxPrice));
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    setFilteredProducts(result);
    setCurrentPage(1);
  }, [activeCategory, sortBy, searchQuery, minPrice, maxPrice]);

  const handleCategoryChange = (cat: string) => {
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const PRODUCTS_PER_PAGE = 8;
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12 pt-8">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">The Collection</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Discover our curated selection of premium, brand new items designed to elevate your lifestyle.</p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12 relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-500" />
          </div>
          <input
            type="text"
            placeholder="Search products by name or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#141414] border border-[#262626] text-white pl-12 pr-4 py-4 focus:outline-none focus:border-gold transition-colors placeholder-gray-600"
          />
        </div>

        {/* Filters & Sort */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12 border-b border-[#262626] pb-8">
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <button
              onClick={() => handleCategoryChange('All')}
              className={`px-6 py-2 text-sm uppercase tracking-widest transition-colors border ${
                activeCategory === 'All' 
                  ? 'bg-gold text-black border-gold' 
                  : 'bg-transparent text-gray-400 border-[#262626] hover:border-gold hover:text-gold'
              }`}
            >
              All
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-6 py-2 text-sm uppercase tracking-widest transition-colors border ${
                  activeCategory === cat 
                    ? 'bg-gold text-black border-gold' 
                    : 'bg-transparent text-gray-400 border-[#262626] hover:border-gold hover:text-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full lg:w-auto">
            {/* Price Filter */}
            <div className="flex items-center gap-2">
              <label className="text-sm uppercase tracking-widest text-gray-400 hidden sm:block">Price:</label>
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-20 bg-[#141414] border border-[#262626] text-white px-2 py-2 text-sm focus:outline-none focus:border-gold transition-colors"
              />
              <span className="text-gray-500">-</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-20 bg-[#141414] border border-[#262626] text-white px-2 py-2 text-sm focus:outline-none focus:border-gold transition-colors"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-3 shrink-0">
              <label htmlFor="sort" className="text-sm uppercase tracking-widest text-gray-400 hidden sm:block">Sort by:</label>
              <div className="relative">
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#141414] border border-[#262626] text-white px-4 py-2 pr-10 text-sm uppercase tracking-widest focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer w-full sm:w-auto"
                >
                  <option value="newest">Newest Arrivals</option>
                  <option value="price-low">Price (Low to High)</option>
                  <option value="price-high">Price (High to Low)</option>
                  <option value="name-asc">Name (A-Z)</option>
                  <option value="name-desc">Name (Z-A)</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {currentProducts.map((product) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={product.id}
              className="group bg-[#141414] border border-[#262626] rounded-sm overflow-hidden flex flex-col transition-all duration-300 hover:scale-105 hover:shadow-[0_15px_40px_-10px_rgba(0,0,0,0.8)] hover:border-gold/30 z-0 hover:z-10"
            >
              <div className="block relative aspect-square overflow-hidden">
                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </Link>
                {product.isNew && (
                  <span className="absolute top-4 left-4 bg-gold text-[#0A0A0A] text-xs font-bold px-3 py-1 uppercase tracking-wider z-10">
                    New
                  </span>
                )}
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-10 pointer-events-none">
                    <span className="bg-red-600 text-white text-sm font-bold px-4 py-1 uppercase tracking-widest border border-red-500">
                      Out of Stock
                    </span>
                  </div>
                )}
                <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      if (isInWishlist(product.id)) {
                        removeFromWishlist(product.id);
                        toast.success('Removed from Wishlist');
                      } else {
                        addToWishlist(product);
                        toast.success('Added to Wishlist');
                      }
                    }}
                    className="p-2 bg-[#0A0A0A]/80 backdrop-blur-sm border border-[#262626] rounded-full text-gray-400 hover:text-gold hover:border-gold transition-all duration-300"
                  >
                    <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-gold text-gold' : ''}`} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setQuickViewProduct(product);
                    }}
                    className="p-2 bg-[#0A0A0A]/80 backdrop-blur-sm border border-[#262626] rounded-full text-gray-400 hover:text-white hover:border-white transition-all duration-300 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow text-center">
                <p className="text-gray-400 text-xs uppercase tracking-widest mb-2">{product.category}</p>
                <Link to={`/product/${product.id}`} className="hover:text-gold transition-colors">
                  <h3 className="text-lg font-serif text-white mb-2 line-clamp-1">{product.name}</h3>
                </Link>
                <p className="text-gold font-semibold mb-6">${product.price}</p>
                
                <div className="mt-auto pt-4">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      addItem(product);
                      toast.success(`${product.name} added to cart`);
                    }}
                    disabled={!product.inStock}
                    className="w-full relative overflow-hidden group/btn flex items-center justify-center gap-2 bg-[#0A0A0A] border border-[#333] text-white px-4 py-3 uppercase tracking-widest text-sm transition-all duration-300 hover:border-gold hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-[#333] disabled:hover:shadow-none"
                  >
                    <div className="absolute inset-0 bg-gold translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out"></div>
                    <ShoppingCart className="w-4 h-4 relative z-10 group-hover/btn:text-black transition-colors duration-300" /> 
                    <span className="relative z-10 group-hover/btn:text-black font-medium transition-colors duration-300">
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-16 pt-8 border-t border-[#262626]">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-6 py-2 border border-[#262626] text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#262626] transition-colors uppercase tracking-widest text-xs"
            >
              Previous
            </button>
            <div className="flex items-center gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-8 h-8 flex items-center justify-center text-sm transition-colors ${
                    currentPage === i + 1 
                      ? 'bg-gold text-black font-bold' 
                      : 'text-gray-400 hover:text-white hover:bg-[#262626]'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-6 py-2 border border-[#262626] text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#262626] transition-colors uppercase tracking-widest text-xs"
            >
              Next
            </button>
          </div>
        )}

        {filteredProducts.length === 0 && (
          <div className="text-center py-24">
            <p className="text-gray-400 text-lg">No products found matching your criteria.</p>
          </div>
        )}
      </div>

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
}
