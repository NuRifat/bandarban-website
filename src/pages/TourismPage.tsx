import React, { useState } from 'react';
import {
  Mountain,
  MapPin,
  Search,
  Star,
  Calendar,
  Users,
  CheckCircle2,
  X,
  BedDouble,
} from 'lucide-react';
import type { Lang } from '../data/translations';
import { translations } from '../data/translations';
import { HOTELS, HOTEL_LOCATIONS, type Hotel } from '../data/mockData';

export interface HotelBookingRecord {
  id: string;
  hotelName: { bn: string; en: string };
  location: { bn: string; en: string };
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType: string;
  totalPrice: number;
  guestName: string;
  phone: string;
}

interface TourismPageProps {
  lang: Lang;
  onBookHotel: (booking: HotelBookingRecord) => void;
}

export const TourismPage: React.FC<TourismPageProps> = ({ lang, onBookHotel }) => {
  const t = translations[lang].tourismPage;
  const [selectedLoc, setSelectedLoc] = useState('all');
  const [query, setQuery] = useState('');
  const [bookingHotel, setBookingHotel] = useState<Hotel | null>(null);

  // Booking form state
  const [checkIn, setCheckIn] = useState('2026-05-15');
  const [checkOut, setCheckOut] = useState('2026-05-17');
  const [guests, setGuests] = useState(2);
  const [roomType, setRoomType] = useState('Deluxe Hill View');
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const filtered = HOTELS.filter((hotel) => {
    const matchLoc = selectedLoc === 'all' || hotel.locationId === selectedLoc;
    const q = query.trim().toLowerCase();
    const matchSearch =
      !q ||
      hotel.name.bn.toLowerCase().includes(q) ||
      hotel.name.en.toLowerCase().includes(q) ||
      hotel.location.bn.toLowerCase().includes(q) ||
      hotel.location.en.toLowerCase().includes(q) ||
      hotel.address.bn.toLowerCase().includes(q) ||
      hotel.address.en.toLowerCase().includes(q);
    return matchLoc && matchSearch;
  });

  const calcNights = () => {
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const diff = Math.round((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  };

  const handleOpenBooking = (hotel: Hotel) => {
    setBookingHotel(hotel);
    setConfirmedRef(null);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingHotel) return;
    const nights = calcNights();
    const refId = `BDO-${Math.floor(100000 + Math.random() * 900000)}`;
    onBookHotel({
      id: refId,
      hotelName: bookingHotel.name,
      location: bookingHotel.location,
      checkIn,
      checkOut,
      guests,
      roomType,
      totalPrice: bookingHotel.pricePerNight * nights,
      guestName: guestName || 'Guest User',
      phone: phone || '01700-000000',
    });
    setConfirmedRef(refId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
        <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-semibold mb-2">
          <Mountain className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? 'ভ্রমণ ও হোটেল বুকিং' : 'Bandarban Hotels & Resorts'}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">{t.title}</h1>
        <p className="text-amber-50 text-sm sm:text-base mt-1 max-w-2xl">{t.subtitle}</p>
      </div>

      {/* Location-Based Search & Pills */}
      <div className="mt-6 bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-4">
        <div className="relative">
          <MapPin className="w-4 h-4 text-orange-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchHotel}
            className="w-full pl-10 pr-10 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
        </div>

        <div className="flex flex-wrap gap-2">
          {HOTEL_LOCATIONS.map((loc) => (
            <button
              key={loc.id}
              type="button"
              onClick={() => setSelectedLoc(loc.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                selectedLoc === loc.id
                  ? 'bg-orange-500 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? loc.bn : loc.en}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Hotels Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 text-center py-12 bg-white rounded-2xl border border-slate-200 text-slate-500">
          {t.noHotels}
        </div>
      ) : (
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((hotel) => (
            <div
              key={hotel.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-lg transition-all flex flex-col"
            >
              <div className="relative h-48 bg-slate-100 overflow-hidden">
                <img
                  src={hotel.image}
                  alt={hotel.name[lang]}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-slate-800 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-xs">
                  <MapPin className="w-3.5 h-3.5 text-orange-500" />
                  <span>{hotel.location[lang]}</span>
                </div>
                <div className="absolute top-3 right-3 bg-slate-900/80 text-white px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                  <span>{hotel.rating}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-extrabold text-slate-900">
                  {hotel.name[lang]}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{hotel.address[lang]}</p>
                <p className="text-xs text-slate-600 mt-2.5 line-clamp-2">
                  {hotel.description[lang]}
                </p>

                {/* Amenities */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {hotel.amenities[lang].slice(0, 4).map((am, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-md bg-orange-50 text-orange-800 text-[11px] font-medium"
                    >
                      {am}
                    </span>
                  ))}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-extrabold text-slate-900">
                        ৳{hotel.pricePerNight.toLocaleString()}
                      </span>
                      <span className="text-xs text-slate-500">{t.perNight}</span>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-600">
                      {hotel.availableRooms} {t.roomsAvailable}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenBooking(hotel)}
                    className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold shadow-xs transition-colors cursor-pointer"
                  >
                    {t.bookNow}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Hotel Booking Modal */}
      {bookingHotel && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">{t.bookingTitle}</h2>
                <p className="text-xs text-slate-500">{bookingHotel.name[lang]}</p>
              </div>
              <button
                type="button"
                onClick={() => setBookingHotel(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {confirmedRef ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">{t.bookingSuccess}</h3>
                <p className="text-sm text-slate-600">
                  {bookingHotel.name[lang]} ({checkIn} → {checkOut})
                </p>
                <div className="inline-block bg-slate-100 px-4 py-2 rounded-xl text-sm font-bold text-slate-800">
                  {t.bookingRef}: {confirmedRef}
                </div>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => setBookingHotel(null)}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 cursor-pointer"
                  >
                    {lang === 'bn' ? 'সম্পন্ন' : 'Done'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} className="mt-4 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      <Calendar className="w-3.5 h-3.5 inline mr-1 text-orange-500" />
                      {t.checkIn}
                    </label>
                    <input
                      type="date"
                      required
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      <Calendar className="w-3.5 h-3.5 inline mr-1 text-orange-500" />
                      {t.checkOut}
                    </label>
                    <input
                      type="date"
                      required
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      <Users className="w-3.5 h-3.5 inline mr-1 text-orange-500" />
                      {t.guests}
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      <BedDouble className="w-3.5 h-3.5 inline mr-1 text-orange-500" />
                      {t.roomType}
                    </label>
                    <select
                      value={roomType}
                      onChange={(e) => setRoomType(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                    >
                      <option value="Deluxe Hill View">Deluxe Hill View</option>
                      <option value="Family Cottage">Family Cottage</option>
                      <option value="Couple Suite">Couple Suite</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {translations[lang].shoppingPage.customerName}
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={lang === 'bn' ? 'আপনার নাম লিখুন' : 'Enter full name'}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {translations[lang].shoppingPage.phone}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 flex items-center justify-between">
                  <div className="text-xs text-slate-700">
                    <div>
                      ৳{bookingHotel.pricePerNight.toLocaleString()} × {calcNights()} {t.nights}
                    </div>
                  </div>
                  <div className="text-xl font-extrabold text-orange-700">
                    ৳{(bookingHotel.pricePerNight * calcNights()).toLocaleString()}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
                >
                  {t.confirmBooking}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
