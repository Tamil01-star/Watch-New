import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, CreditCard, ShieldCheck, Smartphone, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useDemoAuth } from '../context/DemoAuthContext';
import { formatINR } from '../utils/formatCurrency';

export function Checkout() {
  const navigate = useNavigate();
  const {
    items,
    subtotal,
    discountAmount,
    deliveryMethod,
    setDeliveryMethod,
    shippingFee,
    total,
    clearCart,
  } = useCart();
  const { user, recordDemoOrder } = useDemoAuth();

  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [country, setCountry] = useState('India');
  const [paymentChoice, setPaymentChoice] = useState<'upi' | 'card' | 'netbanking' | 'cod'>('upi');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !street.trim() || !city.trim() || !stateName.trim() || !pinCode.trim()) {
      setError('Please complete all required customer and delivery address fields.');
      return;
    }
    setError('');
    const orderId = `WN-DEMO-${Date.now().toString().slice(-6)}`;
    recordDemoOrder({
      id: orderId,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'Confirmed',
      items: items.map((i) => ({
        productId: i.product.id,
        name: i.product.name,
        image: i.product.images[0],
        price: i.product.price,
        quantity: i.quantity,
        selectedStrap: i.selectedStrap,
      })),
      subtotal,
      shipping: shippingFee,
      total,
      shippingAddress: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        street: `${street.trim()}, ${country}`,
        city: city.trim(),
        state: stateName.trim(),
        pinCode: pinCode.trim(),
      },
      paymentMethod: paymentChoice === 'netbanking' ? 'upi' : paymentChoice,
      paymentStatus: paymentChoice === 'cod' ? 'Cash on Delivery' : 'Pending Integration',
    });
    clearCart();
    navigate('/order-confirmation');
  };

  if (items.length === 0) {
    return (
      <div className="pt-[120px] pb-24 px-5 bg-[#F8F7F3] min-h-screen text-center">
        <div className="max-w-md mx-auto bg-white border border-[#E8E5DE] p-10 space-y-5">
          <h1 className="font-display text-3xl">Your bag is empty</h1>
          <p className="text-sm text-[#777777]">Add a timepiece before proceeding to checkout.</p>
          <Link to="/shop" className="btn-luxury-primary">Browse Watches</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-[64px] sm:pt-[72px] bg-[#F8F7F3] min-h-screen">
      <div className="bg-white border-b border-[#E8E5DE] py-10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="eyebrow">Frontend Demonstration Checkout</p>
          <h1 className="font-display text-4xl sm:text-5xl mt-1">Checkout</h1>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        <div className="lg:col-span-7 space-y-6">
          {/* Customer Info */}
          <div className="bg-white border border-[#E8E5DE] p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl">1. Customer Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name *"
                className="sm:col-span-2 border border-[#E8E5DE] bg-[#F8F7F3]/50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C2A16A]"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address *"
                className="border border-[#E8E5DE] bg-[#F8F7F3]/50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C2A16A]"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number *"
                className="border border-[#E8E5DE] bg-[#F8F7F3]/50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C2A16A]"
              />
            </div>
          </div>

          {/* Delivery Address */}
          <div className="bg-white border border-[#E8E5DE] p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl">2. Delivery Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="Street Address, Apt / Suite *"
                className="sm:col-span-2 border border-[#E8E5DE] bg-[#F8F7F3]/50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C2A16A]"
              />
              <input type="text" required value={city} onChange={(e) => setCity(e.target.value)} placeholder="City *" className="border border-[#E8E5DE] bg-[#F8F7F3]/50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C2A16A]" />
              <input type="text" required value={stateName} onChange={(e) => setStateName(e.target.value)} placeholder="State *" className="border border-[#E8E5DE] bg-[#F8F7F3]/50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C2A16A]" />
              <input type="text" required value={pinCode} onChange={(e) => setPinCode(e.target.value)} placeholder="Postal / PIN Code *" className="border border-[#E8E5DE] bg-[#F8F7F3]/50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C2A16A]" />
              <input type="text" required value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Country *" className="border border-[#E8E5DE] bg-[#F8F7F3]/50 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C2A16A]" />
            </div>
          </div>

          {/* Delivery Method */}
          <div className="bg-white border border-[#E8E5DE] p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl">3. Delivery Method</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <label className={`p-4 border cursor-pointer flex items-start gap-3 ${deliveryMethod === 'standard' ? 'border-[#C2A16A] bg-[#F8F7F3]' : 'border-[#E8E5DE]'}`}>
                <input type="radio" checked={deliveryMethod === 'standard'} onChange={() => setDeliveryMethod('standard')} className="mt-1 accent-[#C2A16A]" />
                <div>
                  <p className="text-sm font-medium">Standard Insured Delivery</p>
                  <p className="text-xs text-[#777777]">4–6 business days · {subtotal >= 9999 ? 'Complimentary' : '₹299'}</p>
                </div>
              </label>
              <label className={`p-4 border cursor-pointer flex items-start gap-3 ${deliveryMethod === 'express' ? 'border-[#C2A16A] bg-[#F8F7F3]' : 'border-[#E8E5DE]'}`}>
                <input type="radio" checked={deliveryMethod === 'express'} onChange={() => setDeliveryMethod('express')} className="mt-1 accent-[#C2A16A]" />
                <div>
                  <p className="text-sm font-medium">Express Air Delivery</p>
                  <p className="text-xs text-[#777777]">2–3 business days · ₹599</p>
                </div>
              </label>
            </div>
          </div>

          {/* Payment Selection UI ONLY */}
          <div className="bg-white border border-[#E8E5DE] p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl">4. Payment Selection (UI Demo)</h2>
              <ShieldCheck className="w-4 h-4 text-[#C2A16A]" />
            </div>
            <div className="space-y-2.5">
              {([
                ['upi', 'UPI (GPay / PhonePe / Paytm)', Smartphone],
                ['card', 'Credit Card / Debit Card (visual only)', CreditCard],
                ['netbanking', 'Net Banking', Building2],
                ['cod', 'Cash on Delivery', Truck],
              ] as const).map(([id, label, Icon]) => (
                <label
                  key={id}
                  className={`flex items-center gap-3 p-3.5 border cursor-pointer ${paymentChoice === id ? 'border-[#C2A16A] bg-[#F8F7F3]' : 'border-[#E8E5DE]'}`}
                >
                  <input type="radio" name="pay" checked={paymentChoice === id} onChange={() => setPaymentChoice(id)} className="accent-[#C2A16A]" />
                  <Icon className="w-4 h-4 text-[#C2A16A]" />
                  <span className="text-sm">{label}</span>
                </label>
              ))}
            </div>
            <p className="text-xs text-[#777777] bg-[#F8F7F3] border border-[#E8E5DE] p-3">
              <strong>Demo Notice:</strong> No real card details are collected or stored, and no
              payment is processed. Submitting creates a demonstration order confirmation page.
            </p>
            {error && <p className="text-xs text-[#B3261E]">{error}</p>}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-white border border-[#E8E5DE] p-6 sm:p-8 space-y-5 sticky top-24">
            <h2 className="font-display text-2xl">Order Summary</h2>
            <div className="divide-y divide-[#F2EEE6] max-h-72 overflow-y-auto">
              {items.map((item) => (
                <div key={`${item.product.id}-${item.selectedStrap}`} className="py-3 flex items-center gap-3">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-14 h-16 object-cover bg-[#F8F7F3] border border-[#E8E5DE]" />
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-lg truncate">{item.product.name}</p>
                    <p className="text-xs text-[#777777]">{item.selectedStrap} × {item.quantity}</p>
                  </div>
                  <span className="text-sm font-medium">{formatINR(item.product.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2 text-sm border-t border-[#E8E5DE] pt-4">
              <div className="flex justify-between text-[#777777]"><span>Subtotal</span><span className="text-[#171717]">{formatINR(subtotal)}</span></div>
              {discountAmount > 0 && <div className="flex justify-between text-[#2E6F40]"><span>Discount</span><span>-{formatINR(discountAmount)}</span></div>}
              <div className="flex justify-between text-[#777777]"><span>Shipping</span><span className="text-[#171717]">{shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}</span></div>
              <div className="flex justify-between pt-3 border-t border-[#E8E5DE] text-base font-medium"><span>Final Amount</span><span>{formatINR(total)}</span></div>
            </div>
            <button type="submit" className="btn-luxury-primary w-full py-4">
              Complete Demo Order · {formatINR(total)}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
