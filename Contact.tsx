import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <div className="py-12 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">Contact Us</h1>
            <div className="w-24 h-1 bg-gold mx-auto mb-8" />
            <p className="text-gray-300 text-lg max-w-2xl mx-auto font-light">
              We are here to assist you with any inquiries regarding our premium collection. Reach out to our dedicated concierge team.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-2xl font-serif text-white mb-8">Get in Touch</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-[#141414] border border-[#262626] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-white font-serif text-lg mb-2">Phone</h3>
                    <p className="text-gray-400 mb-1">03182406003</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-[#141414] border border-[#262626] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-white font-serif text-lg mb-2">WhatsApp</h3>
                    <p className="text-gray-400 mb-4">Available 24/7 for instant support and orders.</p>
                    <a 
                      href="https://wa.me/923182406003?text=Hello%20NovaCart%2C%20I%20want%20to%20order%20a%20product" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#25D366] hover:text-white transition-colors uppercase tracking-widest text-sm font-semibold"
                    >
                      Chat Now <MessageCircle className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-[#141414] border border-[#262626] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-white font-serif text-lg mb-2">Email</h3>
                    <p className="text-gray-400">support@novacart.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-[#141414] border border-[#262626] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-white font-serif text-lg mb-2">Headquarters</h3>
                    <p className="text-gray-400 leading-relaxed">
                      NovaCart Tower<br />
                      Premium District<br />
                      Global Shipping Available
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-[#141414] border border-[#262626] p-8 md:p-12"
          >
            <h2 className="text-2xl font-serif text-white mb-8">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-transparent border border-[#262626] text-white px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-transparent border border-[#262626] text-white px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  className="w-full bg-transparent border border-[#262626] text-white px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                  placeholder="Inquiry about..."
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={5}
                  className="w-full bg-transparent border border-[#262626] text-white px-4 py-3 focus:outline-none focus:border-gold transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-gold text-[#0A0A0A] px-8 py-4 uppercase tracking-widest font-semibold hover:bg-yellow-500 transition-colors"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
