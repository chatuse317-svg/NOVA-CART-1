import { motion } from 'motion/react';
import { Shield, Award, Gem } from 'lucide-react';

export default function About() {
  return (
    <div className="py-12 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">Our Story</h1>
            <div className="w-24 h-1 bg-gold mx-auto mb-8" />
            <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
              NovaCart was founded on a simple principle: uncompromising quality. We believe that luxury isn't just about the price tag; it's about the experience, the authenticity, and the guarantee of perfection.
            </p>
          </motion.div>
        </div>

        {/* Image & Text */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/3] bg-[#141414] border border-[#262626] p-2"
          >
            <img
              src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop"
              alt="Luxury Store"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-serif text-white mb-6">The NovaCart Promise</h2>
            <p className="text-gray-300 mb-6 leading-relaxed">
              In a market flooded with refurbished and second-hand goods, we stand apart. Every single item in our collection is guaranteed 100% brand new, factory-sealed, and authentic. 
            </p>
            <p className="text-gray-300 leading-relaxed">
              We curate only the finest headphones, timepieces, fragrances, and apparel for discerning individuals who refuse to settle for anything less than pristine condition. When you shop with NovaCart, you are investing in untouched perfection.
            </p>
          </motion.div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#141414] p-10 border border-[#262626]"
          >
            <Shield className="w-12 h-12 text-gold mx-auto mb-6" />
            <h3 className="text-xl font-serif text-white mb-4">Authenticity Guaranteed</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Sourced directly from authorized distributors. Every product is verified for authenticity before it reaches your hands.</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#141414] p-10 border border-[#262626]"
          >
            <Gem className="w-12 h-12 text-gold mx-auto mb-6" />
            <h3 className="text-xl font-serif text-white mb-4">Strictly Brand New</h3>
            <p className="text-gray-400 text-sm leading-relaxed">We have a zero-tolerance policy for used or refurbished items. You are always the first owner of your purchase.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-[#141414] p-10 border border-[#262626]"
          >
            <Award className="w-12 h-12 text-gold mx-auto mb-6" />
            <h3 className="text-xl font-serif text-white mb-4">Premium Service</h3>
            <p className="text-gray-400 text-sm leading-relaxed">From our seamless online experience to our dedicated WhatsApp concierge, we provide white-glove service at every step.</p>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
