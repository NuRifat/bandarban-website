import React, { useState, useEffect } from 'react';
import { X, Search, ShoppingBag, Mountain, Newspaper } from 'lucide-react';
import type { Lang } from '../data/translations';
import { translations } from '../data/translations';
import { PRODUCTS, HOTELS, NEWS_ITEMS } from '../data/mockData';
import type { PageId } from './Navbar';

interface SearchModalProps {
  lang: Lang;
  isOpen: boolean;
  initialQuery: string;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  lang,
  isOpen,
  initialQuery,
  onClose,
  onNavigate,
}) => {
  const t = translations[lang].searchModal;
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matchedProducts = q
    ? PRODUCTS.filter(
        (p) => p.name.bn.toLowerCase().includes(q) || p.name.en.toLowerCase().includes(q)
      )
    : [];
  const matchedHotels = q
    ? HOTELS.filter(
        (h) =>
          h.name.bn.toLowerCase().includes(q) ||
          h.name.en.toLowerCase().includes(q) ||
          h.location.bn.toLowerCase().includes(q) ||
          h.location.en.toLowerCase().includes(q)
      )
    : [];
  const matchedNews = q
    ? NEWS_ITEMS.filter(
        (n) => n.title.bn.toLowerCase().includes(q) || n.title.en.toLowerCase().includes(q)
      )
    : [];

  const hasResults =
    matchedProducts.length > 0 || matchedHotels.length > 0 || matchedNews.length > 0;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-start justify-center p-4 pt-16">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[80vh] overflow-y-auto shadow-2xl p-5">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={translations[lang].searchPlaceholder}
            className="flex-1 text-sm sm:text-base focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {!q ? (
            <p className="text-xs text-slate-500 text-center py-6">
              {translations[lang].searchPlaceholder}
            </p>
          ) : !hasResults ? (
            <p className="text-sm text-slate-500 text-center py-8">{t.noResults}</p>
          ) : (
            <>
              {matchedProducts.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-emerald-700 uppercase mb-2 flex items-center gap-1.5">
                    <ShoppingBag className="w-3.5 h-3.5" /> {t.products}
                  </h4>
                  <div className="space-y-1.5">
                    {matchedProducts.slice(0, 4).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          onNavigate('shopping');
                          onClose();
                        }}
                        className="w-full text-left p-2.5 rounded-xl hover:bg-emerald-50 flex items-center justify-between text-sm cursor-pointer"
                      >
                        <span>
                          {p.emoji} {p.name[lang]}
                        </span>
                        <span className="font-bold text-emerald-700">৳{p.price}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedHotels.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-orange-600 uppercase mb-2 flex items-center gap-1.5">
                    <Mountain className="w-3.5 h-3.5" /> {t.hotels}
                  </h4>
                  <div className="space-y-1.5">
                    {matchedHotels.slice(0, 4).map((h) => (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => {
                          onNavigate('tourism');
                          onClose();
                        }}
                        className="w-full text-left p-2.5 rounded-xl hover:bg-orange-50 flex items-center justify-between text-sm cursor-pointer"
                      >
                        <span>{h.name[lang]}</span>
                        <span className="text-xs font-semibold text-orange-600">
                          {h.location[lang]} • ৳{h.pricePerNight}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedNews.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-blue-700 uppercase mb-2 flex items-center gap-1.5">
                    <Newspaper className="w-3.5 h-3.5" /> {t.news}
                  </h4>
                  <div className="space-y-1.5">
                    {matchedNews.slice(0, 4).map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          onNavigate('news');
                          onClose();
                        }}
                        className="w-full text-left p-2.5 rounded-xl hover:bg-blue-50 text-sm cursor-pointer"
                      >
                        {n.title[lang]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
