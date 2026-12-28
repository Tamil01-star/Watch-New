import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, LogOut, MapPin, Package, User } from 'lucide-react';
import { useDemoAuth } from '../context/DemoAuthContext';
import { useWishlist } from '../context/WishlistContext';
import { formatINR } from '../utils/formatCurrency';

export function Account() {
  const { user, addresses, orders, demoLogout } = useDemoAuth();
  const { items: wishlist } = useWishlist();
  const [section, setSection] = useState<'profile' | 'orders' | 'addresses' | 'wishlist'>('profile');

  if (!user) {
    return (
      <div className="pt-[110px] pb-24 px-5 bg-[#F8F7F3] min-h-screen text-center">
        <div className="max-w-md mx-auto bg-white border border-[#E8E5DE] p-10 space-y-5">
          <p className="eyebrow">Client Atelier</p>
          <h1 className="font-display text-4xl">My Account</h1>
          <p className="text-sm text-[#777777]">
            Sign in with our frontend demo account to view saved addresses, orders, and wishlist.
          </p>
          <div className="flex flex-col gap-2.5">
            <Link to="/login" className="btn-luxury-primary w-full">Sign In</Link>
            <Link to="/register" className="btn-luxury-secondary w-full">Create Account</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-[64px] sm:pt-[72px] bg-[#F8F7F3] min-h-screen">
      <div className="bg-white border-b border-[#E8E5DE] py-10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          <div>
            <p className="eyebrow">Demo Client Profile</p>
            <h1 className="font-display text-4xl mt-1">{user.name}</h1>
          </div>
          <button type="button" onClick={demoLogout} className="btn-luxury-secondary py-2 px-4 text-[10px]">
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3 space-y-1.5">
          {([
            ['profile', 'Profile', User],
            ['orders', `Order History (${orders.length})`, Package],
            ['addresses', 'Saved Addresses', MapPin],
            ['wishlist', `Wishlist (${wishlist.length})`, Heart],
          ] as const).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSection(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-[0.16em] border cursor-pointer ${
                section === id ? 'bg-white border-[#C2A16A] text-[#171717]' : 'border-transparent text-[#777777] hover:bg-white'
              }`}
            >
              <Icon className="w-4 h-4 text-[#C2A16A]" />
              <span>{label}</span>
            </button>
          ))}
        </aside>

        <div className="lg:col-span-9 bg-white border border-[#E8E5DE] p-6 sm:p-10">
          {section === 'profile' && (
            <div className="space-y-4 max-w-md">
              <h2 className="font-display text-3xl">Profile Information</h2>
              <div className="p-4 bg-[#F8F7F3] border border-[#E8E5DE] text-sm">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#777777]">Name</p>
                <p className="font-medium mt-0.5">{user.name}</p>
              </div>
              <div className="p-4 bg-[#F8F7F3] border border-[#E8E5DE] text-sm">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#777777]">Email</p>
                <p className="font-medium mt-0.5">{user.email}</p>
              </div>
            </div>
          )}
          {section === 'orders' && (
            <div className="space-y-4">
              <h2 className="font-display text-3xl">Demo Order History</h2>
              {orders.length === 0 ? (
                <p className="text-sm text-[#777777]">No demo orders yet.</p>
              ) : (
                orders.map((ord) => (
                  <div key={ord.id} className="border border-[#E8E5DE] p-5 flex justify-between gap-4">
                    <div>
                      <p className="font-medium text-sm">{ord.id}</p>
                      <p className="text-xs text-[#777777]">{ord.date} · {ord.items.length} item(s)</p>
                    </div>
                    <p className="font-medium text-sm">{formatINR(ord.total)}</p>
                  </div>
                ))
              )}
            </div>
          )}
          {section === 'addresses' && (
            <div className="space-y-4">
              <h2 className="font-display text-3xl">Saved Addresses</h2>
              {addresses.map((a) => (
                <div key={a.id} className="border border-[#E8E5DE] bg-[#F8F7F3] p-5 max-w-md text-sm">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#C2A16A]">{a.label}</p>
                  <p className="font-medium mt-1">{a.fullName}</p>
                  <p className="text-[#666666]">{a.street}, {a.city}, {a.state} {a.pinCode}</p>
                </div>
              ))}
            </div>
          )}
          {section === 'wishlist' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="font-display text-3xl">Wishlist</h2>
                <Link to="/wishlist" className="text-xs uppercase tracking-[0.16em] text-[#C2A16A] underline">Open Full Wishlist</Link>
              </div>
              {wishlist.length === 0 ? (
                <p className="text-sm text-[#777777]">No saved watches yet.</p>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {wishlist.map((p) => (
                    <Link key={p.id} to={`/product/${p.slug}`} className="flex gap-3 items-center border border-[#E8E5DE] p-3 hover:border-[#C2A16A]">
                      <img src={p.images[0]} alt={p.name} className="w-16 h-16 object-cover bg-[#F8F7F3]" />
                      <div>
                        <p className="font-display text-lg">{p.name}</p>
                        <p className="text-xs text-[#777777]">{formatINR(p.price)}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
