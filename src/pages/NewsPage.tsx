import React, { useState } from 'react';
import { Newspaper, Search, Clock, ArrowRight, X, Globe, MapPin } from 'lucide-react';
import type { Lang } from '../data/translations';
import { translations } from '../data/translations';
import { NEWS_ITEMS, type NewsItem } from '../data/mockData';

interface NewsPageProps {
  lang: Lang;
}

export const NewsPage: React.FC<NewsPageProps> = ({ lang }) => {
  const t = translations[lang].newsPage;
  const [tab, setTab] = useState<'all' | 'bandarban' | 'national'>('all');
  const [query, setQuery] = useState('');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const filtered = NEWS_ITEMS.filter((item) => {
    const matchTab = tab === 'all' || item.type === tab;
    const q = query.trim().toLowerCase();
    const matchSearch =
      !q ||
      item.title.bn.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q) ||
      item.summary.bn.toLowerCase().includes(q) ||
      item.summary.en.toLowerCase().includes(q);
    return matchTab && matchSearch;
  });

  const leadStory = filtered[0];
  const restStories = filtered.slice(1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#0B4DA2] to-blue-700 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
        <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full text-xs font-semibold mb-2">
          <Newspaper className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? 'সর্বশেষ সংবাদ' : 'News & Updates'}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">{t.title}</h1>
        <p className="text-blue-100 text-sm sm:text-base mt-1 max-w-2xl">{t.subtitle}</p>
      </div>

      {/* Filter Tabs + Search */}
      <div className="mt-6 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: t.allNews, icon: <Newspaper className="w-4 h-4" /> },
            { id: 'bandarban', label: t.bandarbanNews, icon: <MapPin className="w-4 h-4" /> },
            { id: 'national', label: t.nationalNews, icon: <Globe className="w-4 h-4" /> },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as 'all' | 'bandarban' | 'national')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                tab === item.id
                  ? 'bg-[#0B4DA2] text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchNews}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Lead Story */}
      {leadStory && (
        <div
          onClick={() => setSelectedNews(leadStory)}
          className="mt-7 bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all cursor-pointer grid grid-cols-1 lg:grid-cols-2"
        >
          <div className="h-64 lg:h-80 overflow-hidden bg-slate-100">
            <img
              src={leadStory.image}
              alt={leadStory.title[lang]}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    leadStory.type === 'bandarban'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {leadStory.category[lang]}
                </span>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {leadStory.date[lang]}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                {leadStory.title[lang]}
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                {leadStory.summary[lang]}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                {t.source}: {leadStory.source[lang]}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B4DA2]">
                {t.readMore} <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Remaining News Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {restStories.map((item) => (
          <article
            key={item.id}
            onClick={() => setSelectedNews(item)}
            className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col"
          >
            <div className="h-44 overflow-hidden bg-slate-100">
              <img
                src={item.image}
                alt={item.title[lang]}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                    item.type === 'bandarban'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-blue-50 text-blue-700'
                  }`}
                >
                  {item.category[lang]}
                </span>
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {item.date[lang]}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 leading-snug line-clamp-2">
                {item.title[lang]}
              </h3>
              <p className="text-xs text-slate-600 mt-2 line-clamp-3 flex-1">
                {item.summary[lang]}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">{item.source[lang]}</span>
                <span className="font-bold text-[#0B4DA2] inline-flex items-center gap-1">
                  {t.readMore} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Article Reader Modal */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="relative h-56 sm:h-64">
              <img
                src={selectedNews.image}
                alt={selectedNews.title[lang]}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-slate-800 hover:bg-white flex items-center justify-center shadow-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    selectedNews.type === 'bandarban'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {selectedNews.category[lang]}
                </span>
                <span className="text-xs text-slate-500">
                  {selectedNews.date[lang]} • {selectedNews.source[lang]}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                {selectedNews.title[lang]}
              </h2>
              <p className="mt-4 text-slate-700 text-sm sm:text-base leading-relaxed">
                {selectedNews.content[lang]}
              </p>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedNews(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 cursor-pointer"
                >
                  {t.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
