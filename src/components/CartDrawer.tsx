import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2, ShoppingBag } from 'lucide-react';
import type { Lang } from '../data/translations';
import { translations } from '../data/translations';
import { DELIVERY_AREAS } from '../data/mockData';
import type { CartItem } from '../pages/ShoppingPage';

export interface OrderRecord {
  id: string;
  date: string;
  total: number;
  itemsCount: number;
  area: string;
}

interface CartDrawerProps {
  lang: Lang;
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onClearCart: () => void;
  onOrderPlaced: (order: OrderRecord) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  lang,
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onClearCart,
  onOrderPlaced,
}) => {
  const t = translations[lang].shoppingPage;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState(DELIVERY_AREAS[0].id);
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState<'cod' | 'bkash' | 'nagad'>('cod');
  const [orderDone, setOrderDone] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = cart.length > 0 ? 40 : 0;
  const total = subtotal + deliveryFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;
    const areaObj = DELIVERY_AREAS.find((a) => a.id === area);
    onOrderPlaced({
      id: orderId,
      date: new Date().toLocaleDateString(),
      total,
      itemsCount: cart.reduce((s, c) => s + c.quantity, 0),
      area: areaObj ? (lang === 'bn' ? areaObj.bn : areaObj.en) : area,
    });
    onClearCart();
    setOrderDone(orderId);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-extrabold text-slate-900">{t.cartTitle}</h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrderDone(null);
              onClose();
            }}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {orderDone ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">{t.orderSuccess}</h3>
              <p className="text-sm text-slate-600">{t.orderSuccessDesc}</p>
              <div className="inline-block bg-slate-100 px-4 py-2 rounded-xl text-sm font-bold text-slate-800">
                #{orderDone}
              </div>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setOrderDone(null);
                    onClose();
                  }}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 cursor-pointer"
                >
                  {t.continueShopping}
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center text-slate-500 text-sm">{t.emptyCart}</div>
          ) : (
            <div className="space-y-4">
              {cart.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200/70"
                >
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-2xl shrink-0">
                    {product.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-slate-900 truncate">
                      {product.name[lang]}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {t.currency}
                      {product.price} × {quantity}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, -1)}
                      className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                    >
                      {quantity === 1 ? (
                        <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                      ) : (
                        <Minus className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <span className="text-xs font-bold w-5 text-center">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, 1)}
                      className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-700 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Checkout Form */}
              <form id="checkout-form" onSubmit={handleCheckout} className="pt-4 border-t border-slate-200 space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.customerName}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.phone}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.deliveryArea}
                  </label>
                  <select
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {DELIVERY_AREAS.map((a) => (
                      <option key={a.id} value={a.id}>
                        {lang === 'bn' ? a.bn : a.en}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.address}
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.paymentMethod}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'cod', label: t.cod },
                      { id: 'bkash', label: 'bKash' },
                      { id: 'nagad', label: 'Nagad' },
                    ].map((pm) => (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPayment(pm.id as 'cod' | 'bkash' | 'nagad')}
                        className={`py-2 px-2 rounded-xl text-xs font-bold border cursor-pointer ${
                          payment === pm.id
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                            : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        {pm.label}
                      </button>
                    ))}
                  </div>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {cart.length > 0 && !orderDone && (
          <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>{t.subtotal}</span>
                <span>
                  {t.currency}
                  {subtotal}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>{t.deliveryFee}</span>
                <span>
                  {t.currency}
                  {deliveryFee}
                </span>
              </div>
              <div className="flex justify-between font-extrabold text-slate-900 text-base pt-1 border-t border-slate-200">
                <span>{t.total}</span>
                <span>
                  {t.currency}
                  {total}
                </span>
              </div>
            </div>
            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md cursor-pointer"
            >
              {t.checkout}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
