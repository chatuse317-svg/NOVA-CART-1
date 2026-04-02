import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingCart, Heart, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useWishlistStore } from '../store/useWishlistStore';
import { useCartStore } from '../store/useCartStore';

export default function Wishlist() {
  const { items, removeItem } = useWishlistStore();
  const addItemToCart = useCartStore((state) => state.addItem);

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <Heart className="w-16 h-16 text-gray-600 mb-6" />
        <h2 className="text-3xl font-serif text-white mb-4">Your Wishlist is Empty</h2>
        <p className="text-gray-400 mb-8">Save items you love to your wishlist and review them later.</p>
        <Link to="/shop" className="bg-gold text-[#0A0A0A] px-8 py-4 uppercase tracking-widest font-semibold hover:bg-yellow-500 transition-colors">
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="py-12 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">My Wishlist</h1>
          <div className="w-24 h-1 bg-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((product) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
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
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    removeItem(product.id);
                    toast.success('Removed from Wishlist');
                  }}
                  className="absolute top-4 right-4 z-10 p-2 bg-[#0A0A0A]/80 backdrop-blur-sm border border-[#262626] rounded-full text-gray-400 hover:text-red-500 hover:border-red-500 transition-all duration-300"
                >
                  <Trash2 className="w-4 h-4" />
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
                      addItemToCart(product);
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
      </div>
    </div>
  );
}
