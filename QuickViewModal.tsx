import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingCart, CheckCircle2 } from 'lucide-react';
import { Product } from '../data/products';
import { useCartStore } from '../store/useCartStore';
import { toast } from 'sonner';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const addItem = useCartStore((state) => state.addItem);

  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#141414] border border-[#262626] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-[#0A0A0A]/80 backdrop-blur-sm border border-[#262626] rounded-full text-gray-400 hover:text-white hover:border-white transition-all duration-300"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Image Section */}
          <div className="w-full md:w-1/2 relative bg-[#0A0A0A] shrink-0">
            <div className="aspect-square md:aspect-auto md:h-full relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.isNew && (
                <span className="absolute top-4 left-4 bg-gold text-[#0A0A0A] text-xs font-bold px-3 py-1 uppercase tracking-wider z-10">
                  New
                </span>
              )}
              {!product.inStock && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-10">
                  <span className="bg-red-600 text-white text-sm font-bold px-6 py-2 uppercase tracking-widest border border-red-500">
                    Out of Stock
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Details Section */}
          <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto">
            <p className="text-gray-400 text-xs uppercase tracking-widest mb-2">{product.category}</p>
            <h2 className="text-3xl font-serif text-white mb-4">{product.name}</h2>
            <p className="text-2xl text-gold font-light mb-6">${product.price}</p>
            
            <p className="text-gray-300 leading-relaxed text-sm mb-8">
              {product.description}
            </p>

            <div className="mb-8">
              <h3 className="text-white font-serif text-lg mb-4 border-b border-[#262626] pb-2">Key Features</h3>
              <ul className="space-y-3">
                {product.features.slice(0, 3).map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-300 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto pt-6 border-t border-[#262626]">
              <button
                onClick={() => {
                  addItem(product);
                  toast.success(`${product.name} added to cart`);
                  onClose();
                }}
                disabled={!product.inStock}
                className="w-full flex items-center justify-center gap-2 bg-gold text-[#0A0A0A] px-8 py-4 uppercase tracking-widest font-semibold hover:bg-yellow-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gold"
              >
                <ShoppingCart className="w-5 h-5" /> 
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
