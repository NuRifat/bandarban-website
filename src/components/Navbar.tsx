import React, { useState } from 'react';
import {
  Home,
  Newspaper,
  ShoppingBag,
  Mountain,
  Briefcase,
  Wrench,
  Users,
  Search,
  ShoppingCart,
  Menu,
  X,
  Globe,
  User as UserIcon,
} from 'lucide-react';
import { Logo } from './Logo';
import type { Lang } from '../data/translations';
import { translations } from '../data/translations';

export type PageId =
  | 'home'
  | 'news'
  | 'shopping'
  | 'tourism'
  | 'jobs'
  | 'services'
  | 'community';

export interface AuthUser {
  name: string;
  contact: string;
}

interface NavbarProps {
  lang: Lang;
  setLang: (l: Lang) => void;
  activePage: PageId;
  setActivePage: (p: PageId) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  user: AuthUser | null;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  activePage,
  setActivePage,
  cartCount,
  onOpenCart,
  onOpenSearch,
  user,
  onOpenAuth,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = translations[lang];

  const navItems: { id: PageId; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: t.nav.home, icon: <Home className="w-4 h-4" /> },
    { id: 'news', label: t.nav.news, icon: <Newspaper className="w-4 h-4" /> },
    { id: 'shopping', label: t.nav.shopping, icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'tourism', label: t.nav.tourism, icon: <Mountain className="w-4 h-4" /> },
    { id: 'jobs', label: t.nav.jobs, icon: <Briefcase className="w-4 h-4" /> },
    { id: 'services', label: t.nav.services, icon: <Wrench className="w-4 h-4" /> },
    { id: 'community', label: t.nav.community, icon: <Users className="w-4 h-4" /> },
  ];

  const handleSelect = (id: PageId) => {
    setActivePage(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 gap-3">
          {/* Logo */}
          <Logo onClick={() => handleSelect('home')} />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-2 text-sm font-semibold transition-all cursor-pointer border-b-2 ${
                    isActive
                      ? 'text-emerald-600 border-emerald-600'
                      : 'text-slate-600 border-transparent hover:text-blue-700 hover:border-blue-200'
                  }`}
                >
                  <span className={isActive ? 'text-emerald-600' : 'text-blue-600/80'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Switcher */}
            <button
              type="button"
              onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs sm:text-sm font-semibold text-slate-700 transition-colors cursor-pointer"
              title="Switch Language / ভাষা পরিবর্তন করুন"
            >
              <Globe className="w-3.5 h-3.5 text-blue-600" />
              <span>{lang === 'bn' ? 'বাংলা' : 'English'}</span>
              <span className="text-[10px] text-slate-400">
                ({lang === 'bn' ? 'EN' : 'বাং'})
              </span>
            </button>

            {/* Search Icon */}
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search"
              className="p-2 rounded-lg text-slate-600 hover:text-blue-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Shopping Cart"
              className="relative p-2 rounded-lg text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-emerald-600 text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Login / User Button */}
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B4DA2] hover:bg-blue-800 text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
            >
              {user ? (
                <>
                  <UserIcon className="w-4 h-4" />
                  <span className="max-w-24 truncate">{user.name.split(' ')[0]}</span>
                </>
              ) : (
                <span>{t.login}</span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 shadow-lg">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B4DA2] text-white text-sm font-semibold"
            >
              <UserIcon className="w-4 h-4" />
              <span>{user ? `${user.name} (${t.profile})` : t.login}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
