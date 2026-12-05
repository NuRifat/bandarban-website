import React, { useState } from 'react';
import { X, UserCheck, LogOut, ShoppingBag, BedDouble } from 'lucide-react';
import type { Lang } from '../data/translations';
import { translations } from '../data/translations';
import type { AuthUser } from './Navbar';
import type { OrderRecord } from './CartDrawer';
import type { HotelBookingRecord } from '../pages/TourismPage';

interface AuthModalProps {
  lang: Lang;
  isOpen: boolean;
  onClose: () => void;
  user: AuthUser | null;
  onLogin: (user: AuthUser) => void;
  onLogout: () => void;
  orders: OrderRecord[];
  bookings: HotelBookingRecord[];
}

export const AuthModal: React.FC<AuthModalProps> = ({
  lang,
  isOpen,
  onClose,
  user,
  onLogin,
  onLogout,
  orders,
  bookings,
}) => {
  const t = translations[lang].auth;
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      name: isSignUp && name ? name : contact.split('@')[0] || 'Bandarban Member',
      contact: contact || '01811-223344',
    });
    onClose();
  };

  const handleDemoLogin = () => {
    onLogin({
      name: lang === 'bn' ? 'রাশেদ মারমা' : 'Rashed Marma',
      contact: 'rashed@bandarbanone.bd',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="text-lg font-extrabold text-slate-900">
            {user ? user.name : isSignUp ? t.createAccount : t.welcomeBack}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {user ? (
          <div className="mt-4 space-y-5">
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-extrabold text-slate-900">{user.name}</p>
                <p className="text-xs text-slate-600">{user.contact}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-rose-600 border border-rose-200 text-xs font-bold hover:bg-rose-50 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                {translations[lang].logout}
              </button>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-2">
                <ShoppingBag className="w-4 h-4 text-emerald-600" />
                {t.myOrders}
              </h3>
              {orders.length === 0 ? (
                <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl">{t.noOrders}</p>
              ) : (
                <div className="space-y-2">
                  {orders.map((o) => (
                    <div
                      key={o.id}
                      className="text-xs bg-slate-50 p-3 rounded-xl border border-slate-200 flex justify-between"
                    >
                      <div>
                        <p className="font-bold text-slate-900">#{o.id}</p>
                        <p className="text-slate-500">
                          {o.area} • {o.itemsCount} items
                        </p>
                      </div>
                      <span className="font-extrabold text-emerald-700">৳{o.total}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-2">
                <BedDouble className="w-4 h-4 text-orange-500" />
                {t.myBookings}
              </h3>
              {bookings.length === 0 ? (
                <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl">{t.noBookings}</p>
              ) : (
                <div className="space-y-2">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className="text-xs bg-slate-50 p-3 rounded-xl border border-slate-200 flex justify-between"
                    >
                      <div>
                        <p className="font-bold text-slate-900">{b.hotelName[lang]}</p>
                        <p className="text-slate-500">
                          {b.checkIn} → {b.checkOut} ({b.id})
                        </p>
                      </div>
                      <span className="font-extrabold text-orange-600">
                        ৳{b.totalPrice.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            <p className="text-xs text-slate-500">{t.subtitle}</p>

            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <UserCheck className="w-4 h-4" />
              <span>{t.demoLogin}</span>
            </button>

            <form onSubmit={handleSubmit} className="space-y-3">
              {isSignUp && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t.emailOrPhone}
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t.password}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#0B4DA2] hover:bg-blue-800 text-white font-bold text-sm shadow-md cursor-pointer"
              >
                {isSignUp ? t.signUpBtn : t.signInBtn}
              </button>
            </form>

            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="w-full text-center text-xs font-semibold text-[#0B4DA2] hover:underline cursor-pointer"
            >
              {isSignUp ? t.switchToSignIn : t.switchToSignUp}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
