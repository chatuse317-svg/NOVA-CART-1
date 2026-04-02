import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star, ShieldCheck, Truck, Clock, ShoppingCart, Heart } from 'lucide-react';
import { toast } from 'sonner';
import { products, categories } from '../data/products';
import { useCartStore } from '../store/useCartStore';
import { useWishlistStore } from '../store/useWishlistStore';

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const addItem = useCartStore((state) => state.addItem);
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop"
            alt="Luxury Lifestyle"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/80" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold uppercase tracking-[0.3em] text-sm font-semibold mb-6 block">
              Uncompromising Quality
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 leading-tight">
              Upgrade Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-200">Lifestyle</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
              Discover our curated collection of premium, brand new essentials. Elevate your everyday with NovaCart.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-gold text-[#0A0A0A] px-8 py-4 rounded-sm font-semibold uppercase tracking-wider hover:bg-yellow-500 transition-all duration-300 hover:scale-105"
            >
              Shop Collection <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-[#141414] border-y border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center p-6">
              <ShieldCheck className="w-12 h-12 text-gold mb-4" />
              <h3 className="text-xl font-serif text-white mb-2">100% Brand New</h3>
              <p className="text-gray-400 text-sm">We only sell factory-sealed, authentic products. No used items, ever.</p>
            </div>
            <div className="flex flex-col items-center p-6">
              <Truck className="w-12 h-12 text-gold mb-4" />
              <h3 className="text-xl font-serif text-white mb-2">Fast Delivery</h3>
              <p className="text-gray-400 text-sm">Secure and swift shipping straight to your doorstep.</p>
            </div>
            <div className="flex flex-col items-center p-6">
              <Clock className="w-12 h-12 text-gold mb-4" />
              <h3 className="text-xl font-serif text-white mb-2">24/7 Support</h3>
              <p className="text-gray-400 text-sm">Our dedicated team is always here to assist you via WhatsApp.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Featured Collection</h2>
            <div className="w-24 h-1 bg-gold mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ y: -10 }}
                className="group bg-[#141414] border border-[#262626] rounded-sm overflow-hidden flex flex-col"
              >
                <Link to={`/product/${product.id}`} className="block relative aspect-[4/5] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {product.isNew && (
                    <span className="absolute top-4 left-4 bg-gold text-[#0A0A0A] text-xs font-bold px-3 py-1 uppercase tracking-wider">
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
                    className="absolute top-4 right-4 z-10 p-2 bg-[#0A0A0A]/80 backdrop-blur-sm border border-[#262626] rounded-full text-gray-400 hover:text-gold hover:border-gold transition-all duration-300"
                  >
                    <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-gold text-gold' : ''}`} />
                  </button>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white border border-white px-6 py-2 uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-colors">
                      View Details
                    </span>
                  </div>
                </Link>
                <div className="p-6 text-center flex flex-col flex-grow">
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
          
          <div className="text-center mt-12">
            <Link to="/shop" className="inline-block border border-gold text-gold px-8 py-3 uppercase tracking-widest text-sm hover:bg-gold hover:text-black transition-colors">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-[#141414]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <Link
                key={category}
                to={`/shop?category=${category}`}
                className="relative h-80 group overflow-hidden"
              >
                <img
                  src={`https://images.unsplash.com/photo-${
                    index === 0 ? '1618366712010-f4ae9c647dcb' : 
                    index === 1 ? '1524592094714-0f0654e20314' : 
                    index === 2 ? '1594035910387-fea47794261f' : 
                    '1521572163474-6864f9cf17ab'
                  }?q=80&w=800&auto=format&fit=crop`}
                  alt={category}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-2xl font-serif text-white uppercase tracking-widest border-b-2 border-transparent group-hover:border-gold pb-1 transition-all">
                    {category}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Client Testimonials</h2>
            <div className="w-24 h-1 bg-gold mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'James L.', text: 'The quality of the Chronos watch is outstanding. Truly a premium experience from unboxing to wearing.' },
              { name: 'Sarah M.', text: 'Fast delivery and the perfume was exactly as described. 100% authentic and brand new.' },
              { name: 'David K.', text: 'NovaCart Sonic Pro headphones blew me away. The noise cancellation is top-tier. Highly recommend this store.' }
            ].map((review, i) => (
              <div key={i} className="bg-[#141414] p-8 border border-[#262626] relative">
                <div className="flex text-gold mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-gray-300 italic mb-6 leading-relaxed">"{review.text}"</p>
                <p className="text-white font-serif uppercase tracking-widest text-sm">— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
