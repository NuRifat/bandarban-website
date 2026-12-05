import { useState, useEffect } from 'react';
import { Navbar, type PageId, type AuthUser } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ShoppingPage, type CartItem } from './pages/ShoppingPage';
import { NewsPage } from './pages/NewsPage';
import { TourismPage, type HotelBookingRecord } from './pages/TourismPage';
import { CartDrawer, type OrderRecord } from './components/CartDrawer';
import { AuthModal } from './components/AuthModal';
import { SearchModal } from './components/SearchModal';
import type { Lang } from './data/translations';
import { translations } from './data/translations';
import type { Product } from './data/mockData';
import { Sparkles, ArrowLeft } from 'lucide-react';

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('bdo_lang');
    return saved === 'en' ? 'en' : 'bn';
  });
  const [activePage, setActivePage] = useState<PageId>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [user, setUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem('bdo_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [bookings, setBookings] = useState<HotelBookingRecord[]>([]);

  useEffect(() => {
    localStorage.setItem('bdo_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('bdo_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('bdo_user');
    }
  }, [user]);

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.product.id === product.id);
      if (existing) {
        return prev.map((c) =>
          c.product.id === product.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.product.id === productId ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const t = translations[lang];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar
        lang={lang}
        setLang={setLang}
        activePage={activePage}
        setActivePage={setActivePage}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => {
          setSearchQuery('');
          setIsSearchOpen(true);
        }}
        user={user}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            lang={lang}
            setActivePage={setActivePage}
            onGlobalSearch={(q) => {
              setSearchQuery(q);
              setIsSearchOpen(true);
            }}
          />
        )}

        {activePage === 'shopping' && (
          <ShoppingPage
            lang={lang}
            cart={cart}
            onAddToCart={handleAddToCart}
            onUpdateQty={handleUpdateQty}
            onOpenCart={() => setIsCartOpen(true)}
          />
        )}

        {activePage === 'news' && <NewsPage lang={lang} />}

        {activePage === 'tourism' && (
          <TourismPage
            lang={lang}
            onBookHotel={(b) => setBookings((prev) => [b, ...prev])}
          />
        )}

        {(activePage === 'jobs' ||
          activePage === 'services' ||
          activePage === 'community') && (
          <div className="max-w-2xl mx-auto px-4 py-20 text-center">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#0B4DA2] text-xs font-bold">
                <Sparkles className="w-4 h-4" />
                <span>{t.comingSoon.badge}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {t.nav[activePage]}
              </h1>
              <p className="text-sm sm:text-base text-slate-600">{t.comingSoon.desc}</p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setActivePage('home')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B4DA2] text-white text-sm font-bold hover:bg-blue-800 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.comingSoon.backHome}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer lang={lang} setActivePage={setActivePage} />

      <CartDrawer
        lang={lang}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onClearCart={() => setCart([])}
        onOrderPlaced={(o) => setOrders((prev) => [o, ...prev])}
      />

      <AuthModal
        lang={lang}
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        user={user}
        onLogin={setUser}
        onLogout={() => setUser(null)}
        orders={orders}
        bookings={bookings}
      />

      <SearchModal
        lang={lang}
        isOpen={isSearchOpen}
        initialQuery={searchQuery}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={setActivePage}
      />
    </div>
  );
}

export default App;
