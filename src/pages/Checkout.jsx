import { useState } from 'react';
import { ShoppingBag, MapPin, CheckCircle2, AlertCircle, Banknote, StickyNote, MessageCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const deliveryOptions = [
  { id: 'inside-dhaka', name: 'Inside Dhaka (ঢাকার ভেতর)', charge: 60 },
  { id: 'outside-dhaka', name: 'Outside Dhaka (ঢাকার বাইরে)', charge: 120 },
  { id: 'buet-pickup', name: 'BUET Campus (বুয়েট)', charge: 0 },
  { id: 'kuet-pickup', name: 'KUET Campus (কুয়েট)', charge: 0 },
];

// Accepts 01XXXXXXXXX, +8801XXXXXXXXX and 8801XXXXXXXXX (operators 013–019)
const BD_PHONE = /^(?:\+?88)?01[3-9]\d{8}$/;

const SHOP_WHATSAPP = '8801522123642';

// Turns 01XXXXXXXXX / +8801XXXXXXXXX / 8801XXXXXXXXX into 8801XXXXXXXXX (what WhatsApp links expect)
function toWhatsAppNumber(raw) {
  const digits = raw.replace(/[\s-]/g, '').replace(/^\+/, '');
  if (!BD_PHONE.test(digits)) return null;
  return digits.startsWith('88') ? digits : `88${digits}`;
}

function makeOrderId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 5; i += 1) suffix += chars[Math.floor(Math.random() * chars.length)];
  return `DE-${suffix}`;
}

const inputClass =
  'w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm font-medium text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/30 transition-all';

export default function Checkout({ cartItems = [], onClearCart }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    whatsapp: '',
    whatsappSame: true,
    address: '',
    deliveryArea: 'inside-dhaka',
    paymentMethod: 'Cash on Delivery',
    specialInstruction: '',
    website: '', // honeypot — real people never fill this in
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [error, setError] = useState('');

  const subtotal = cartItems.reduce((acc, item) => acc + item.finalPrice * (item.quantity || 1), 0);
  const currentDelivery = deliveryOptions.find((opt) => opt.id === formData.deliveryArea) || deliveryOptions[0];
  const deliveryCharge = currentDelivery.charge;
  const grandTotal = subtotal + deliveryCharge;
  const isPickup = formData.deliveryArea.includes('pickup');

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (error) setError('');
  };

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (cartItems.length === 0) {
      setError('আপনার কার্ট খালি! আগে কিছু আতর যোগ করুন।');
      return;
    }
    if (!BD_PHONE.test(formData.phone.replace(/[\s-]/g, ''))) {
      setError('সঠিক মোবাইল নম্বর দিন (যেমন: 01XXXXXXXXX)।');
      return;
    }
    const whatsappNumber = toWhatsAppNumber(formData.whatsappSame ? formData.phone : formData.whatsapp);
    if (!whatsappNumber) {
      setError('সঠিক হোয়াটসঅ্যাপ নম্বর দিন (যেমন: 01XXXXXXXXX)।');
      return;
    }
    // Without a sheet URL the order would go nowhere — never pretend it succeeded.
    const sheetUrl = import.meta.env.VITE_GOOGLE_SHEET_URL;
    if (!sheetUrl) {
      setError('অর্ডার সিস্টেম এই মুহূর্তে সেট করা নেই। দয়া করে আমাদের হোয়াটসঅ্যাপে যোগাযোগ করুন।');
      return;
    }
    // Bots fill hidden fields; pretend all is well and drop the order.
    if (formData.website) {
      setPlacedOrder({ orderId: makeOrderId(), total: grandTotal, whatsappNumber, lines: [] });
      setOrderComplete(true);
      window.scrollTo({ top: 0 });
      return;
    }

    setIsSubmitting(true);
    setError('');

    const orderId = makeOrderId();
    const itemLines = cartItems.map((item) => `${item.name} (${item.selectedSize}) x ${item.quantity || 1}`);

    const orderPayload = {
      orderId,
      customerName: formData.name.trim(),
      customerPhone: formData.phone.trim(),
      whatsappNumber,
      deliveryAddress: formData.address.trim(),
      deliveryArea: currentDelivery.name,
      deliveryCharge,
      items: itemLines.join(' | '),
      subtotal,
      grandTotal,
      paymentMethod: formData.paymentMethod,
      trxId: '',
      specialInstruction: formData.specialInstruction.trim(),
      orderDate: new Date().toLocaleString('en-US', { timeZone: 'Asia/Dhaka' }),
    };

    try {
      // Google Apps Script web app — no-cors means we can't read the reply, only that it was sent
      await fetch(sheetUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      setPlacedOrder({
        orderId,
        total: grandTotal,
        whatsappNumber,
        lines: itemLines,
        deliveryName: currentDelivery.name,
      });
      onClearCart?.();
      setOrderComplete(true);
      window.scrollTo({ top: 0 });
    } catch (err) {
      console.error('Order submission error:', err);
      setError('অর্ডার সাবমিট করতে সমস্যা হয়েছে। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderComplete) {
    const order = placedOrder || { orderId: '', total: 0, whatsappNumber: '', lines: [] };
    const shownNumber = order.whatsappNumber ? `0${order.whatsappNumber.slice(3)}` : '';
    const confirmText = [
      'আসসালামু আলাইকুম, আমি Deeniyat Essence-এ অর্ডার করেছি।',
      `অর্ডার আইডি: ${order.orderId}`,
      `নাম: ${formData.name}`,
      ...order.lines.map((line) => `• ${line}`),
      `ডেলিভারি: ${order.deliveryName || ''}`,
      `সর্বমোট: ${order.total} BDT`,
    ].join('\n');

    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 bg-brand-sage text-brand-primary border-2 border-brand-accent rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-11 h-11" />
        </div>
        <p lang="ar" dir="rtl" className="font-arabic text-brand-accent text-3xl">
          جَزَاكَ ٱللَّٰهُ خَيْرًا
        </p>
        <h2 className="font-serif text-4xl font-semibold text-brand-primary">অর্ডার সফলভাবে সম্পন্ন হয়েছে!</h2>

        <div className="inline-block bg-white border border-brand-accent/50 rounded-xl px-5 py-3">
          <p className="text-[11px] uppercase tracking-widest text-zinc-400 font-bold">অর্ডার আইডি</p>
          <p className="font-serif text-3xl font-bold text-brand-primary tracking-wider">{order.orderId}</p>
        </div>

        <p className="text-sm text-zinc-600 leading-relaxed">
          ধন্যবাদ, <strong>{formData.name}</strong>। আপনার অর্ডারটি গ্রহণ করা হয়েছে (মোট {order.total} BDT)। আমরা আপনার
          হোয়াটসঅ্যাপ নম্বর <strong>{shownNumber}</strong>-এ অর্ডার কনফার্মেশন জানাব।
        </p>

        <a
          href={`https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(confirmText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-[#1f8f4e] hover:bg-[#187a41] text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full transition-colors"
        >
          <MessageCircle className="w-4 h-4" /> হোয়াটসঅ্যাপে কনফার্ম করুন
        </a>
        <p className="text-[11px] text-zinc-400">
          এই বাটনে চাপলে আপনার অর্ডারের বিবরণ সহ আমাদের হোয়াটসঅ্যাপ চ্যাট খুলবে — দ্রুত কনফার্মেশনের জন্য।
        </p>

        <div>
          <button
            onClick={() => navigate('/')}
            className="bg-brand-primary hover:bg-brand-emerald text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full transition-colors cursor-pointer"
          >
            হোম পেজে ফিরে যান
          </button>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-5">
        <ShoppingBag className="w-12 h-12 text-brand-accent mx-auto" />
        <h2 className="font-serif text-4xl font-semibold text-brand-primary">আপনার কার্ট খালি</h2>
        <p className="text-sm text-zinc-500">অর্ডার করতে আগে পছন্দের আতর বা কম্বো প্যাকেজ কার্টে যোগ করুন।</p>
        <Link
          to="/shop"
          className="inline-block bg-brand-primary hover:bg-brand-emerald text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full transition-colors"
        >
          আতর দেখুন
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-10 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-accent mb-2">Checkout</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-brand-primary">চেকআউট ও অর্ডার কনফার্মেশন</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleOrderSubmit} className="space-y-6 text-left" noValidate>
            <div className="bg-white border border-brand-primary/10 rounded-2xl p-6 sm:p-7 space-y-5 shadow-sm">
              <h3 className="font-serif text-2xl font-semibold text-brand-primary flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-accent" /> ডেলিভারি তথ্য
              </h3>

              <div>
                <label htmlFor="name" className="text-xs font-bold text-zinc-700 block mb-1.5">আপনার নাম *</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="আপনার পুরো নাম লিখুন"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="phone" className="text-xs font-bold text-zinc-700 block mb-1.5">মোবাইল নম্বর *</label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="01XXXXXXXXX"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="whatsapp" className="text-xs font-bold text-zinc-700 mb-1.5 flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5 text-brand-accent" /> হোয়াটসঅ্যাপ নম্বর * (অর্ডার কনফার্মেশনের জন্য)
                </label>
                <label className="flex items-center gap-2 text-xs text-zinc-600 mb-2 cursor-pointer w-fit">
                  <input
                    type="checkbox"
                    name="whatsappSame"
                    checked={formData.whatsappSame}
                    onChange={handleInputChange}
                    className="accent-brand-primary"
                  />
                  মোবাইল নম্বরই আমার হোয়াটসঅ্যাপ নম্বর
                </label>
                {!formData.whatsappSame && (
                  <input
                    id="whatsapp"
                    type="tel"
                    name="whatsapp"
                    required
                    inputMode="tel"
                    value={formData.whatsapp}
                    onChange={handleInputChange}
                    placeholder="01XXXXXXXXX"
                    className={inputClass}
                  />
                )}
              </div>

              <fieldset>
                <legend className="text-xs font-bold text-zinc-700 mb-2">ডেলিভারি এরিয়া সিলেক্ট করুন *</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {deliveryOptions.map((option) => {
                    const selected = formData.deliveryArea === option.id;
                    return (
                      <label
                        key={option.id}
                        className={`border rounded-xl p-3.5 cursor-pointer flex flex-col gap-1 transition-all ${
                          selected
                            ? 'border-brand-accent bg-brand-sage ring-2 ring-brand-accent/30'
                            : 'border-zinc-200 bg-white hover:border-brand-accent/60'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="deliveryArea"
                            value={option.id}
                            checked={selected}
                            onChange={handleInputChange}
                            className="accent-brand-primary"
                          />
                          <span className="text-xs font-bold text-zinc-900">{option.name}</span>
                        </span>
                        <span className="text-xs font-semibold text-brand-primary pl-6">
                          {option.charge === 0 ? '০৳ (ফ্রি)' : `${option.charge}৳`}
                        </span>
                      </label>
                    );
                  })}
                </div>

                {isPickup && (
                  <div className="mt-3 bg-brand-sage border border-brand-accent/40 rounded-xl p-3.5 flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                    <p className="text-xs font-medium text-brand-primary leading-relaxed">
                      <strong>বিশেষ দ্রষ্টব্য:</strong> আপনি ক্যাম্পাস পিকআপ সিলেক্ট করেছেন। বুয়েট বা কুয়েট ক্যাম্পাসে সরাসরি
                      হ্যান্ড-টু-হ্যান্ড ডেলিভারি দেওয়া হবে, তাই কোনো ডেলিভারি চার্জ প্রযোজ্য নয় (সম্পূর্ণ ফ্রি)।
                    </p>
                  </div>
                )}
              </fieldset>

              <div>
                <label htmlFor="address" className="text-xs font-bold text-zinc-700 block mb-1.5">
                  {isPickup ? 'ক্যাম্পাসের হল/ডিপার্টমেন্টের বিবরণ *' : 'সম্পূর্ণ ঠিকানা *'}
                </label>
                <textarea
                  id="address"
                  name="address"
                  required
                  rows="3"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder={
                    isPickup
                      ? 'যেমন: আহসানউল্লাহ হল / ড. এম. এ. রশিদ হল / ডিপার্টমেন্ট ইত্যাদি'
                      : 'বাসা নং, রোড নং, এলাকা এবং থানা'
                  }
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div>
                <label htmlFor="specialInstruction" className="text-xs font-bold text-zinc-700 mb-1.5 flex items-center gap-1.5">
                  <StickyNote className="w-3.5 h-3.5 text-brand-accent" /> অর্ডার নোট (ঐচ্ছিক)
                </label>
                <textarea
                  id="specialInstruction"
                  name="specialInstruction"
                  rows="2"
                  value={formData.specialInstruction}
                  onChange={handleInputChange}
                  placeholder="কোনো বিশেষ অনুরোধ থাকলে লিখুন"
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Honeypot: hidden from people and screen readers */}
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="bg-white border border-brand-primary/10 rounded-2xl p-6 sm:p-7 shadow-sm">
              <h3 className="font-serif text-2xl font-semibold text-brand-primary flex items-center gap-2 mb-3">
                <Banknote className="w-5 h-5 text-brand-accent" /> পেমেন্ট
              </h3>
              <div className="flex items-start gap-3 bg-brand-sage border border-brand-accent/40 rounded-xl p-3.5">
                <input type="radio" checked readOnly className="accent-brand-primary mt-1" aria-label="ক্যাশ অন ডেলিভারি" />
                <div>
                  <p className="text-sm font-bold text-brand-primary">ক্যাশ অন ডেলিভারি</p>
                  <p className="text-xs text-zinc-600 mt-0.5">পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন।</p>
                </div>
              </div>
            </div>

            {error && (
              <div role="alert" className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-3.5 flex items-start gap-2.5 text-xs font-medium">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <p className="text-center text-xs text-zinc-500">
              অর্ডার করার মাধ্যমে আপনি আমাদের{' '}
              <Link to="/policy" target="_blank" className="font-semibold text-brand-primary underline decoration-brand-accent">
                ডেলিভারি ও রিটার্ন পলিসি
              </Link>{' '}
              মেনে নিচ্ছেন।
            </p>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-brand-primary hover:bg-brand-emerald text-white font-bold text-xs uppercase tracking-widest py-4 rounded-full transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
            >
              {isSubmitting ? 'অর্ডার প্রসেস হচ্ছে...' : `অর্ডার কনফার্ম করুন • ${grandTotal} BDT`}
            </button>
          </form>
        </div>

        {/* Summary */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-brand-accent/40 rounded-2xl p-6 sm:p-7 space-y-5 text-left lg:sticky lg:top-28 shadow-sm">
            <h3 className="font-serif text-2xl font-semibold text-brand-primary flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-brand-accent" /> অর্ডার সামারি
            </h3>

            <div className="divide-y divide-brand-primary/10 max-h-72 overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item.id} className="py-3 flex items-start justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <p className="font-bold text-zinc-900">
                      {item.name}
                      {item.quantity > 1 && <span className="text-brand-accent"> × {item.quantity}</span>}
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-0.5 line-clamp-2">{item.selectedSize}</p>
                  </div>
                  <span className="font-bold text-zinc-800 shrink-0">{item.finalPrice * item.quantity} BDT</span>
                </div>
              ))}
            </div>

            <div className="border-t border-dashed border-brand-accent/50 pt-4 space-y-2 text-xs">
              <div className="flex justify-between text-zinc-600">
                <span>সাবটোটাল</span>
                <span className="font-bold text-zinc-900">{subtotal} BDT</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>ডেলিভারি চার্জ</span>
                <span className={`font-bold ${deliveryCharge === 0 ? 'text-brand-primary' : 'text-zinc-900'}`}>
                  {deliveryCharge === 0 ? '০ BDT (Free)' : `${deliveryCharge} BDT`}
                </span>
              </div>
              <div className="flex justify-between items-baseline border-t border-brand-primary/10 pt-3">
                <span className="text-sm font-black text-zinc-900">সর্বমোট</span>
                <span className="font-serif text-3xl font-bold text-brand-primary">{grandTotal} BDT</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
