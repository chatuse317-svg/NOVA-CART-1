import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, MessageCircle, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { useCartStore } from '../store/useCartStore';

export default function OrderConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const clearCart = useCartStore((state) => state.clearCart);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const orderData = location.state;

  useEffect(() => {
    if (!orderData) {
      navigate('/shop');
    }
  }, [orderData, navigate]);

  if (!orderData) return null;

  const { formData, items, subtotal, shippingCost, shippingOption, discountAmount, total } = orderData;

  const handleWhatsAppConfirm = () => {
    setIsRedirecting(true);
    
    let orderDetails = `Hello NovaCart, I want to order a product\n\n*NEW ORDER*\n\n`;
    orderDetails += `*Customer Details:*\n`;
    orderDetails += `Name: ${formData.name}\n`;
    orderDetails += `Phone: ${formData.phone}\n`;
    orderDetails += `Address: ${formData.address}, ${formData.city}\n\n`;
    
    orderDetails += `*Order Items:*\n`;
    items.forEach((item: any) => {
      orderDetails += `- ${item.quantity}x ${item.name} ($${item.price * item.quantity})\n`;
    });
    
    orderDetails += `\n*Summary:*\n`;
    orderDetails += `Subtotal: $${subtotal.toFixed(2)}\n`;
    orderDetails += `Shipping (${shippingOption}): $${shippingCost.toFixed(2)}\n`;
    if (discountAmount > 0) {
      orderDetails += `Discount: -$${discountAmount.toFixed(2)}\n`;
    }
    orderDetails += `*Total Amount: $${total.toFixed(2)}*\n`;
    orderDetails += `\nPlease confirm my order.`;

    const phoneNumber = '923182406003';
    
    toast.success('Order Confirmed!', {
      description: 'Redirecting to WhatsApp...',
      duration: 2000,
    });

    setTimeout(() => {
      window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(orderDetails)}`, '_blank');
      clearCart();
      navigate('/');
    }, 2000);
  };

  return (
    <div className="py-12 md:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-gold transition-colors mb-8 uppercase tracking-widest text-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Checkout
        </button>

        <div className="bg-[#141414] border border-[#262626] p-8 md:p-12 text-center">
          <CheckCircle2 className="w-16 h-16 text-gold mx-auto mb-6" />
          <h1 className="text-3xl md:text-4xl font-serif text-white mb-4">Review Your Order</h1>
          <p className="text-gray-400 mb-8">Please review your details before confirming via WhatsApp.</p>

          <div className="text-left space-y-8">
            <div>
              <h3 className="text-white font-serif text-xl mb-4 border-b border-[#262626] pb-2">Shipping Details</h3>
              <p className="text-gray-300"><span className="text-gray-500">Name:</span> {formData.name}</p>
              <p className="text-gray-300"><span className="text-gray-500">Phone:</span> {formData.phone}</p>
              <p className="text-gray-300"><span className="text-gray-500">Address:</span> {formData.address}, {formData.city}</p>
            </div>

            <div>
              <h3 className="text-white font-serif text-xl mb-4 border-b border-[#262626] pb-2">Order Items</h3>
              <ul className="space-y-3">
                {items.map((item: any) => (
                  <li key={item.id} className="flex justify-between text-gray-300">
                    <span>{item.quantity}x {item.name}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#262626] pt-4 space-y-2">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span className="capitalize">Shipping ({shippingOption})</span>
                <span>${shippingCost.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-gold">
                  <span>Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-white text-xl font-serif pt-4 border-t border-[#262626]">
                <span>Total</span>
                <span className="text-gold">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <button 
              onClick={handleWhatsAppConfirm}
              disabled={isRedirecting}
              className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 uppercase tracking-widest font-semibold hover:bg-[#128C7E] transition-colors disabled:opacity-50"
            >
              <MessageCircle className="w-5 h-5" /> 
              {isRedirecting ? 'Redirecting...' : 'Confirm & Send via WhatsApp'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
