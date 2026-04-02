import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ShoppingCart, MessageCircle, CheckCircle2, Heart } from 'lucide-react';
import { toast } from 'sonner';
import { products } from '../data/products';
import { useCartStore } from '../store/useCartStore';
import { useWishlistStore } from '../store/useWishlistStore';
import ProductReviews from '../components/ProductReviews';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  const addItem = useCartStore((state) => state.addItem);
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();
  const [mainImage, setMainImage] = useState(product?.image || '');

  useEffect(() => {
    if (product) {
      setMainImage(product.image);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl font-serif text-white mb-4">Product Not Found</h2>
        <p className="text-gray-400 mb-8">The product you are looking for does not exist.</p>
        <Link to="/shop" className="text-gold hover:underline uppercase tracking-widest text-sm">
          Return to Shop
        </Link>
      </div>
    );
  }

  const handleWhatsAppOrder = () => {
    const phoneNumber = '923182406003';
    const message = `Hello NovaCart, I want to order a product:\n\n*${product.name}*\nPrice: $${product.price}\nLink: ${window.location.href}`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="py-12 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-gold transition-colors mb-12 uppercase tracking-widest text-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Image & Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4"
          >
            <div className="relative aspect-square bg-[#141414] border border-[#262626] rounded-sm overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={mainImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={mainImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              {product.isNew && (
                <span className="absolute top-6 left-6 bg-gold text-[#0A0A0A] text-sm font-bold px-4 py-1 uppercase tracking-wider z-10">
                  Brand New
                </span>
              )}
              {!product.inStock && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-10 pointer-events-none">
                  <span className="bg-red-600 text-white text-sm font-bold px-6 py-2 uppercase tracking-widest border border-red-500">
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
                className="absolute top-6 right-6 z-10 p-3 bg-[#0A0A0A]/80 backdrop-blur-sm border border-[#262626] rounded-full text-gray-400 hover:text-gold hover:border-gold transition-all duration-300"
              >
                <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-gold text-gold' : ''}`} />
              </button>
            </div>
            
            {/* Thumbnails */}
            {product.gallery && product.gallery.length > 0 && (
              <div className="grid grid-cols-4 gap-4">
                {product.gallery.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setMainImage(image)}
                    className={`relative aspect-square bg-[#141414] border rounded-sm overflow-hidden transition-all duration-300 ${
                      mainImage === image 
                        ? 'border-gold shadow-[0_0_10px_rgba(212,175,55,0.3)]' 
                        : 'border-[#262626] hover:border-gray-500 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <p className="text-gray-400 text-sm uppercase tracking-widest mb-4">{product.category}</p>
            <h1 className="text-4xl md:text-5xl font-serif text-white mb-6">{product.name}</h1>
            <p className="text-3xl text-gold font-light mb-8">${product.price}</p>
            
            <div className="prose prose-invert max-w-none mb-10">
              <p className="text-gray-300 leading-relaxed text-lg">{product.description}</p>
            </div>

            <div className="mb-12">
              <h3 className="text-white font-serif text-xl mb-6 border-b border-[#262626] pb-4">Key Features</h3>
              <ul className="space-y-4">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-auto">
              <button
                onClick={() => {
                  addItem(product);
                  toast.success(`${product.name} added to cart`);
                }}
                disabled={!product.inStock}
                className="flex-1 flex items-center justify-center gap-2 bg-gold text-[#0A0A0A] px-8 py-4 uppercase tracking-widest font-semibold hover:bg-yellow-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gold"
              >
                <ShoppingCart className="w-5 h-5" /> 
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
              <button
                onClick={handleWhatsAppOrder}
                className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 uppercase tracking-widest font-semibold hover:bg-[#128C7E] transition-colors"
              >
                <MessageCircle className="w-5 h-5" /> Order via WhatsApp
              </button>
            </div>
            
            <p className="text-center text-gray-500 text-xs mt-6 uppercase tracking-widest">
              100% Authentic & Factory Sealed
            </p>
          </motion.div>
        </div>

        {/* Product Reviews Section */}
        <ProductReviews productId={product.id} />

      </div>
    </div>
  );
}
