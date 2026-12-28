import { Link } from 'react-router-dom';
import { CheckCircle2, PackageCheck } from 'lucide-react';
import { useDemoAuth } from '../context/DemoAuthContext';
import { formatINR } from '../utils/formatCurrency';

export function OrderConfirmation() {
  const { lastOrder } = useDemoAuth();

  return (
    <div className="pt-[104px] pb-24 px-5 bg-[#F8F7F3] min-h-screen">
      <div className="max-w-2xl mx-auto bg-white border border-[#E8E5DE] p-8 sm:p-12 space-y-6 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#F2EEE6] border border-[#C2A16A] flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-[#C2A16A]" strokeWidth={1.5} />
        </div>
        <p className="eyebrow">Demonstration Order Confirmed</p>
        <h1 className="font-display text-4xl sm:text-5xl">Thank You for Your Selection</h1>
        <p className="text-sm text-[#666666]">
          Demo Order ID:{' '}
          <strong className="text-[#171717]">{lastOrder?.id || 'WN-DEMO-000001'}</strong>
        </p>

        {lastOrder && (
          <div className="text-left bg-[#F8F7F3] border border-[#E8E5DE] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C2A16A]">
              <PackageCheck className="w-4 h-4" />
              <span>Estimated Delivery: 3–6 Business Days (Demo)</span>
            </div>
            <div className="divide-y divide-[#E8E5DE] text-sm">
              {lastOrder.items.map((item, idx) => (
                <div key={idx} className="py-2.5 flex justify-between">
                  <span>{item.name} × {item.quantity}</span>
                  <span className="font-medium">{formatINR(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-[#E8E5DE] flex justify-between font-medium">
              <span>Total</span>
              <span>{formatINR(lastOrder.total)}</span>
            </div>
            <div className="text-xs text-[#666666] pt-2">
              <p className="font-medium text-[#171717]">Delivery To:</p>
              <p>{lastOrder.shippingAddress.fullName} · {lastOrder.shippingAddress.phone}</p>
              <p>{lastOrder.shippingAddress.street}, {lastOrder.shippingAddress.city}, {lastOrder.shippingAddress.state} {lastOrder.shippingAddress.pinCode}</p>
            </div>
          </div>
        )}

        <p className="text-xs text-[#888888]">
          Note: This order is demonstration data stored locally in your browser. No real payment was charged.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link to="/shop" className="btn-luxury-primary">Continue Shopping</Link>
          <Link to="/account" className="btn-luxury-secondary">View Demo Orders</Link>
        </div>
      </div>
    </div>
  );
}
