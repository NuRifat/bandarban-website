import React from 'react';
import { MapPin } from 'lucide-react';
import type { Lang } from '../data/translations';
import { translations } from '../data/translations';
import type { PageId } from './Navbar';

interface FooterProps {
  lang: Lang;
  setActivePage: (p: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, setActivePage }) => {
  const t = translations[lang];

  return (
    <footer className="bg-[#0B2240] text-white mt-16 border-t-4 border-emerald-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Mountain Silhouette + Brand */}
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 64 36" className="w-12 h-8 text-sky-300/80" fill="none">
              <path
                d="M2 30L18 10L30 23L42 8L62 30"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M12 30H54" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <div>
              <p className="text-base sm:text-lg font-extrabold tracking-wide">
                BANDARBAN ONE <span className="font-normal text-sky-200">— {t.footer.slogan}</span>
              </p>
              <p className="text-xs text-slate-300 mt-0.5">{t.footer.rights}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-200">
            <button
              type="button"
              onClick={() => setActivePage('home')}
              className="hover:text-emerald-400 transition-colors cursor-pointer"
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              onClick={() => setActivePage('shopping')}
              className="hover:text-emerald-400 transition-colors cursor-pointer"
            >
              {t.nav.shopping}
            </button>
            <button
              type="button"
              onClick={() => setActivePage('news')}
              className="hover:text-emerald-400 transition-colors cursor-pointer"
            >
              {t.nav.news}
            </button>
            <button
              type="button"
              onClick={() => setActivePage('tourism')}
              className="hover:text-emerald-400 transition-colors cursor-pointer"
            >
              {t.nav.tourism}
            </button>
          </div>

          {/* Right: Location */}
          <div className="flex items-center gap-2 text-sm font-semibold text-white bg-white/10 px-3.5 py-2 rounded-full">
            <MapPin className="w-4 h-4 text-emerald-400" />
            <span>{t.footer.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
