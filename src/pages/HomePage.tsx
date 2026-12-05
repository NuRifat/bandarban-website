import React, { useState } from 'react';
import {
  Search,
  ShoppingBag,
  Newspaper,
  Mountain,
  Briefcase,
  Wrench,
  Users,
  ArrowRight,
} from 'lucide-react';
import type { Lang } from '../data/translations';
import { translations } from '../data/translations';
import type { PageId } from '../components/Navbar';

interface HomePageProps {
  lang: Lang;
  setActivePage: (p: PageId) => void;
  onGlobalSearch: (query: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  setActivePage,
  onGlobalSearch,
}) => {
  const t = translations[lang];
  const [heroQuery, setHeroQuery] = useState('');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroQuery.trim()) {
      onGlobalSearch(heroQuery.trim());
    }
  };

  const categoryCards: {
    id: PageId;
    title: string;
    sub: string;
    icon: React.ReactNode;
    cardClass: string;
    titleClass: string;
    subClass: string;
    iconWrapClass: string;
  }[] = [
    {
      id: 'shopping',
      title: t.categories.shopping.title,
      sub: t.categories.shopping.sub,
      icon: <ShoppingBag className="w-8 h-8 text-amber-300 drop-shadow-xs" />,
      cardClass: 'bg-gradient-to-br from-emerald-500 to-green-600 shadow-emerald-500/25',
      titleClass: 'text-white',
      subClass: 'text-emerald-50',
      iconWrapClass: 'bg-white/15',
    },
    {
      id: 'news',
      title: t.categories.news.title,
      sub: t.categories.news.sub,
      icon: <Newspaper className="w-8 h-8 text-blue-600" />,
      cardClass: 'bg-gradient-to-br from-blue-100 to-sky-200 shadow-blue-200/50',
      titleClass: 'text-slate-900',
      subClass: 'text-slate-700',
      iconWrapClass: 'bg-white/60',
    },
    {
      id: 'tourism',
      title: t.categories.tourism.title,
      sub: t.categories.tourism.sub,
      icon: <Mountain className="w-8 h-8 text-amber-900" />,
      cardClass: 'bg-gradient-to-br from-amber-300 to-orange-300 shadow-amber-300/40',
      titleClass: 'text-slate-900',
      subClass: 'text-slate-800',
      iconWrapClass: 'bg-white/40',
    },
    {
      id: 'jobs',
      title: t.categories.jobs.title,
      sub: t.categories.jobs.sub,
      icon: <Briefcase className="w-8 h-8 text-indigo-700" />,
      cardClass: 'bg-gradient-to-br from-violet-200 to-purple-200 shadow-purple-200/50',
      titleClass: 'text-slate-900',
      subClass: 'text-slate-700',
      iconWrapClass: 'bg-white/50',
    },
    {
      id: 'services',
      title: t.categories.services.title,
      sub: t.categories.services.sub,
      icon: <Wrench className="w-8 h-8 text-teal-800" />,
      cardClass: 'bg-gradient-to-br from-cyan-100 to-teal-200 shadow-cyan-200/50',
      titleClass: 'text-slate-900',
      subClass: 'text-slate-700',
      iconWrapClass: 'bg-white/50',
    },
    {
      id: 'community',
      title: t.categories.community.title,
      sub: t.categories.community.sub,
      icon: <Users className="w-8 h-8 text-rose-700" />,
      cardClass: 'bg-gradient-to-br from-pink-200 to-rose-200 shadow-pink-200/50',
      titleClass: 'text-slate-900',
      subClass: 'text-slate-700',
      iconWrapClass: 'bg-white/50',
    },
  ];

  const featuredCards: {
    id: PageId;
    title: string;
    sub: string;
    image: string;
  }[] = [
    {
      id: 'shopping',
      title: t.featured.business.title,
      sub: t.featured.business.sub,
      image: '/images/local-market.jpg',
    },
    {
      id: 'tourism',
      title: t.featured.hotel.title,
      sub: t.featured.hotel.sub,
      image: '/images/hotel-resort.jpg',
    },
    {
      id: 'tourism',
      title: t.featured.attractions.title,
      sub: t.featured.attractions.sub,
      image: '/images/attraction-waterfall.jpg',
    },
    {
      id: 'news',
      title: t.featured.news.title,
      sub: t.featured.news.sub,
      image: '/images/hero-bandarban.jpg',
    },
  ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden">
        <div
          className="relative min-h-[360px] sm:min-h-[420px] flex items-center justify-center bg-cover bg-center"
          style={{ backgroundImage: `url('/images/hero-bandarban.jpg')` }}
        >
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/55 via-slate-900/40 to-slate-900/65" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 text-center w-full">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white drop-shadow-md leading-tight">
              <span>{t.heroTitlePart1}</span>
              <br />
              <span className="text-[#FACC15]">{t.heroTitlePart2}</span>
            </h1>
            <p className="mt-3 text-base sm:text-lg font-medium text-white/95 drop-shadow-sm">
              {t.heroSubtitle}
            </p>

            {/* Search Bar */}
            <form
              onSubmit={handleHeroSearch}
              className="mt-7 max-w-xl mx-auto flex items-center bg-white rounded-full p-1.5 shadow-xl border border-white/60"
            >
              <div className="pl-3.5 pr-2 text-slate-400">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="flex-1 bg-transparent text-slate-800 placeholder-slate-400 text-sm sm:text-base focus:outline-none py-2"
              />
              <button
                type="submit"
                className="px-5 sm:px-7 py-2.5 rounded-full bg-[#0B4DA2] hover:bg-blue-800 text-white text-sm sm:text-base font-bold transition-colors cursor-pointer shrink-0"
              >
                {t.searchBtn}
              </button>
            </form>
          </div>

          {/* Handwritten "Explore Bandarban" Badge (bottom-right) */}
          <button
            type="button"
            onClick={() => setActivePage('tourism')}
            className="hidden md:block absolute right-10 bottom-14 z-10 -rotate-6 text-right group cursor-pointer"
          >
            <div className="font-script text-3xl lg:text-4xl font-bold text-white drop-shadow-lg group-hover:text-yellow-300 transition-colors leading-none">
              Explore
              <br />
              Bandarban
            </div>
            <svg viewBox="0 0 120 14" className="w-28 h-3 mt-1 text-yellow-400" fill="none">
              <path
                d="M4 10C38 2 78 2 116 8"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* 6 Category Tiles overlapping hero bottom */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
            {categoryCards.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  setActivePage(card.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`${card.cardClass} rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-200 cursor-pointer border border-white/60`}
              >
                <div
                  className={`w-14 h-14 rounded-2xl ${card.iconWrapClass} flex items-center justify-center mb-3`}
                >
                  {card.icon}
                </div>
                <span className={`text-base font-extrabold ${card.titleClass}`}>
                  {card.title}
                </span>
                <span className={`text-xs font-medium mt-0.5 ${card.subClass}`}>
                  {card.sub}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px flex-1 max-w-32 bg-slate-300" />
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 text-center">
            {t.featuredHeading}
          </h2>
          <div className="h-px flex-1 max-w-32 bg-slate-300" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredCards.map((card, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setActivePage(card.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg transition-all duration-200 text-left cursor-pointer flex flex-col"
            >
              <div className="h-40 w-full overflow-hidden bg-slate-100">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-3 flex-1">
                <div>
                  <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-700 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{card.sub}</p>
                </div>
                <span className="w-8 h-8 rounded-full bg-[#0B2240] group-hover:bg-emerald-600 text-white flex items-center justify-center shrink-0 transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
