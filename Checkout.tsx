import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Trash2, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { useCartStore } from '../store/useCartStore';

export default function Checkout() {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    phone: '',
    address: '',
    city: ''
  });

  const [shippingOption, setShippingOption] = useState<'standard' | 'express'>('standard');
  const shippingCost = shippingOption === 'express' ? 15 : 0;

  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  const validateField = (name: string, value: string) => {
    let error = '';
    if (!value.trim()) {
      error = 'This field is required';
    } else if (name === 'phone' && !/^\+?[\d\s-]{10,}$/.test(value)) {
      error = 'Invalid phone number';
    }
    return error;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleApplyDiscount = () => {
    if (!discountCode.trim()) return;
    
    if (discountCode.toUpperCase() === 'NOVA10') {
      setAppliedDiscount(10); // 10% off
      toast.success('10% discount applied successfully!');
    } else if (discountCode.toUpperCase() === 'SAVE20') {
      setAppliedDiscount(20); // $20 off
      toast.success('$20 discount applied successfully!');
    } else {
      setAppliedDiscount(0);
      toast.error('Invalid discount code');
    }
  };

  const calculateTotal = () => {
    let total = totalPrice();
    if (appliedDiscount === 10) {
      total = total * 0.9;
    } else if (appliedDiscount === 20) {
      total = Math.max(0, total - 20);
    }
    return total + shippingCost;
  };

  const handleProceedToConfirmation = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = {
      name: validateField('name', formData.name),
      phone: validateField('phone', formData.phone),
      address: validateField('address', formData.address),
      city: validateField('city', formData.city)
    };
    
    setErrors(newErrors);
    
    if (Object.values(newErrors).some(err => err !== '')) {
      toast.error('Please fix the errors in the form');
      return;
    }

    if (items.length === 0) return;

    navigate('/order-confirmation', {
      state: {
        formData,
        items,
        subtotal: totalPrice(),
        shippingCost,
        shippingOption,
        discountAmount: totalPrice() + shippingCost - calculateTotal(),
        total: calculateTotal()
      }
    });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl font-serif text-white mb-4">Your Cart is Empty</h2>
        <p className="text-gray-400 mb-8">Looks like you haven't added any premium items to your cart yet.</p>
        <Link to="/shop" className="bg-gold text-[#0A0A0A] px-8 py-4 uppercase tracking-widest font-semibold hover:bg-yellow-500 transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="py-12 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">Checkout</h1>
          <div className="w-24 h-1 bg-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Cart Items */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-serif text-white mb-8 border-b border-[#262626] pb-4">Order Summary</h2>
            
            <div className="space-y-6">
              {items.map((item) => (
                <motion.div 
                  layout
                  key={item.id} 
                  className="flex gap-6 bg-[#141414] p-4 border border-[#262626]"
                >
                  <div className="w-24 h-24 shrink-0 bg-[#0A0A0A]">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-grow flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">{item.category}</p>
                        <h3 className="text-white font-serif text-lg line-clamp-1">{item.name}</h3>
                      </div>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <div className="flex justify-between items-center mt-4">
                      <div className="flex items-center border border-[#262626]">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1 text-gray-400 hover:text-white hover:bg-[#262626] transition-colors"
                        >-</button>
                        <span className="px-4 py-1 text-white text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1 text-gray-400 hover:text-white hover:bg-[#262626] transition-colors"
                        >+</button>
                      </div>
                      <p className="text-gold font-semibold">${item.price * item.quantity}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 space-y-4 border-t border-[#262626] pt-8">
              <div className="flex justify-between items-center">
                <span className="text-gray-400 uppercase tracking-widest text-sm">Subtotal</span>
                <span className="text-xl text-white">${totalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 uppercase tracking-widest text-sm">Shipping ({shippingOption})</span>
                <span className="text-xl text-white">${shippingCost.toFixed(2)}</span>
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between items-center text-gold">
                  <span className="uppercase tracking-widest text-sm">Discount</span>
                  <span className="text-xl">-${(totalPrice() + shippingCost - calculateTotal()).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between items-center border-t border-[#262626] pt-4">
                <span className="text-gray-400 uppercase tracking-widest text-sm">Total</span>
                <span className="text-3xl font-serif text-white">${calculateTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Checkout Form */}
          <div className="lg:col-span-5">
            <div className="bg-[#141414] border border-[#262626] p-8 sticky top-28">
              <h2 className="text-2xl font-serif text-white mb-8">Shipping Details</h2>
              
              <form onSubmit={handleProceedToConfirmation} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full bg-transparent border ${errors.name ? 'border-red-500' : 'border-[#262626]'} text-white px-4 py-3 focus:outline-none focus:border-gold transition-colors`}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Phone Number *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full bg-transparent border ${errors.phone ? 'border-red-500' : 'border-[#262626]'} text-white px-4 py-3 focus:outline-none focus:border-gold transition-colors`}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                
                <div>
                  <label htmlFor="address" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Delivery Address *</label>
                  <textarea 
                    id="address" 
                    name="address"
                    rows={3}
                    value={formData.address}
                    onChange={handleInputChange}
                    className={`w-full bg-transparent border ${errors.address ? 'border-red-500' : 'border-[#262626]'} text-white px-4 py-3 focus:outline-none focus:border-gold transition-colors resize-none`}
                  ></textarea>
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>
                
                <div>
                  <label htmlFor="city" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">City *</label>
                  <input 
                    type="text" 
                    id="city" 
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`w-full bg-transparent border ${errors.city ? 'border-red-500' : 'border-[#262626]'} text-white px-4 py-3 focus:outline-none focus:border-gold transition-colors`}
                  />
                  {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                </div>

                <div className="pt-4 border-t border-[#262626]">
                  <h3 className="text-white font-serif text-lg mb-4">Shipping Method</h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between p-4 border border-[#262626] cursor-pointer hover:border-gold transition-colors">
                      <div className="flex items-center gap-3">
                        <input 
                          type="radio" 
                          name="shipping" 
                          value="standard"
                          checked={shippingOption === 'standard'}
                          onChange={() => setShippingOption('standard')}
                          className="accent-gold"
                        />
                        <span className="text-gray-300">Standard Shipping (3-5 days)</span>
                      </div>
                      <span className="text-white">Free</span>
                    </label>
                    <label className="flex items-center justify-between p-4 border border-[#262626] cursor-pointer hover:border-gold transition-colors">
                      <div className="flex items-center gap-3">
                        <input 
                          type="radio" 
                          name="shipping" 
                          value="express"
                          checked={shippingOption === 'express'}
                          onChange={() => setShippingOption('express')}
                          className="accent-gold"
                        />
                        <span className="text-gray-300">Express Shipping (1-2 days)</span>
                      </div>
                      <span className="text-white">$15.00</span>
                    </label>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#262626]">
                  <h3 className="text-white font-serif text-lg mb-4">Discount Code</h3>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value)}
                      placeholder="Enter code (e.g., NOVA10)"
                      className="flex-grow bg-transparent border border-[#262626] text-white px-4 py-3 focus:outline-none focus:border-gold transition-colors uppercase"
                    />
                    <button 
                      type="button"
                      onClick={handleApplyDiscount}
                      className="bg-[#262626] text-white px-6 py-3 uppercase tracking-widest text-sm hover:bg-gold hover:text-black transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                </div>

                <div className="pt-6">
                  <button 
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-gold text-[#0A0A0A] px-8 py-4 uppercase tracking-widest font-semibold hover:bg-yellow-500 transition-colors"
                  >
                    Review Order <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
