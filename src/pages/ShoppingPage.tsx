import React, { useState } from 'react';
import { Search, ShoppingBag, Plus, Minus, ShoppingCart } from 'lucide-react';
import type { Lang } from '../data/translations';
import { translations } from '../data/translations';
import { PRODUCTS, PRODUCT_CATEGORIES, type Product } from '../data/mockData';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface ShoppingPageProps {
  lang: Lang;
  cart: CartItem[];
  onAddToCart: (product: Product) => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onOpenCart: () => void;
}

export const ShoppingPage: React.FC<ShoppingPageProps> = ({
  lang,
  cart,
  onAddToCart,
  onUpdateQty,
  onOpenCart,
}) => {
  const t = translations[lang].shoppingPage;
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = selectedCat === 'all' || p.category === selectedCat;
    const q = query.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.name.bn.toLowerCase().includes(q) ||
      p.name.en.toLowerCase().includes(q) ||
      p.description.bn.toLowerCase().includes(q) ||
      p.description.en.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const getQty = (id: string) => cart.find((c) => c.product.id === id)?.quantity ?? 0;
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-green-700 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full text-xs font-semibold mb-2">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'নিত্যপ্রয়োজনীয় বাজার' : 'Daily Essentials Market'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">{t.title}</h1>
          <p className="text-emerald-50 text-sm sm:text-base mt-1 max-w-2xl">{t.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onOpenCart}
          className="inline-flex items-center gap-2.5 bg-white text-emerald-800 hover:bg-emerald-50 font-bold px-5 py-3 rounded-2xl shadow-md transition-colors cursor-pointer shrink-0"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>{t.cartTitle}</span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-xs">
            {totalItems}
          </span>
        </button>
      </div>

      {/* Search & Category Filters */}
      <div className="mt-6 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchProducts}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                selectedCat === cat.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {lang === 'bn' ? cat.bn : cat.en}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((product) => {
          const qty = getQty(product.id);
          return (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col overflow-hidden"
            >
              <div
                className={`relative h-36 bg-gradient-to-br ${product.bgClass} flex items-center justify-center`}
              >
                <span className="text-6xl select-none drop-shadow-xs">{product.emoji}</span>
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs">
                    {product.badge[lang]}
                  </span>
                )}
                <span className="absolute bottom-2.5 right-3 bg-white/90 text-slate-700 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                  {product.unit[lang]}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <span className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wide">
                  {product.categoryLabel[lang]}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  {product.name[lang]}
                </h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2 flex-1">
                  {product.description[lang]}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-lg font-extrabold text-slate-900">
                      {t.currency}
                      {product.price}
                    </span>
                    {product.oldPrice && (
                      <span className="ml-1.5 text-xs text-slate-400 line-through">
                        {t.currency}
                        {product.oldPrice}
                      </span>
                    )}
                  </div>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{t.addToCart}</span>
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl p-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        className="w-7 h-7 rounded-lg bg-white text-emerald-700 hover:bg-emerald-100 flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-sm font-bold text-emerald-900 min-w-5 text-center">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        className="w-7 h-7 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
