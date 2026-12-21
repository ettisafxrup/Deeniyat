import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clipboard,
  Loader2,
  Lock,
  MessageCircle,
  ShoppingBag,
} from 'lucide-react';
import { useId, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BOTTLE_OPTIONS,
  DELIVERY_OPTIONS,
  PAYMENT_METHODS,
  SIZE_OPTIONS,
  getAttar,
  getAttarPrice,
  getLineImage,
  getLineKey,
  getLineSubtitle,
  getLineTitle,
  getLineUnitPrice,
} from '../../data/catalog';
import { SITE } from '../../data/site';
import type { CartLine } from '../../data/types';
import { useCart } from '../../features/cart/CartContext';
import { saveLastOrder } from '../../features/order/lastOrder';
import { whatsappOrderLink } from '../../features/order/message';
import { buildOrder, getOrderSubtotal, type OrderRecord } from '../../features/order/payload';
import { submitOrder } from '../../features/order/submitOrder';
import { findPromo, promoDiscount, type AppliedPromo, type Promo } from '../../data/promos';
import {
  orderFormSchema,
  type FieldErrors,
  type OrderFormValues,
} from '../../features/order/validation';
import { cn } from '../../lib/cn';
import { formatBdt } from '../../lib/format';
import { OptionGroup } from '../ui/OptionGroup';
import { QuantityStepper } from '../ui/QuantityStepper';

const initialValues: OrderFormValues = {
  name: '',
  phone: '',
  whatsappSame: true,
  whatsapp: '',
  address: '',
  deliveryArea: 'inside-dhaka',
  paymentMethod: 'cod',
  bkashSender: '',
  trxId: '',
  note: '',
};

const fieldOrder: (keyof OrderFormValues)[] = [
  'name',
  'phone',
  'whatsapp',
  'deliveryArea',
  'address',
  'paymentMethod',
  'bkashSender',
  'trxId',
  'note',
];

type OrderFormProps = {
  initialLine: CartLine | null;
  mode: 'single' | 'cart';
  embedded?: boolean;
  onDone: () => void;
};

export function OrderForm({ initialLine, mode, embedded = false, onDone }: OrderFormProps) {
  const navigate = useNavigate();
  const { lines: cartLines, clearCart } = useCart();
  const [line, setLine] = useState<CartLine | null>(initialLine);
  const [values, setValues] = useState<OrderFormValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState('');
  const [fallbackOrder, setFallbackOrder] = useState<OrderRecord | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [company, setCompany] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [promo, setPromo] = useState<Promo | null>(null);
  const [promoMessage, setPromoMessage] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();

  const lines = useMemo(
    () => (mode === 'cart' ? cartLines : line ? [line] : []),
    [mode, cartLines, line],
  );
  const lineAttar = line?.kind === 'attar' ? getAttar(line.slug) : undefined;
  const subtotal = getOrderSubtotal(lines);
  const delivery =
    DELIVERY_OPTIONS.find((option) => option.id === values.deliveryArea) ?? DELIVERY_OPTIONS[0];
  const appliedPromo: AppliedPromo | null = promo
    ? { code: promo.code, percent: promo.percent, discount: promoDiscount(promo, subtotal) }
    : null;
  const discount = appliedPromo?.discount ?? 0;
  const grandTotal = subtotal - discount + delivery.charge;

  const applyPromo = () => {
    if (!promoInput.trim()) {
      setPromo(null);
      setPromoMessage('');
      return;
    }
    const found = findPromo(promoInput);
    if (found === 'expired') {
      setPromo(null);
      setPromoMessage('This code has expired. (কোডটির মেয়াদ শেষ)');
    } else if (!found) {
      setPromo(null);
      setPromoMessage('This code is not valid. (কোডটি সঠিক নয়)');
    } else {
      setPromo(found);
      setPromoInput(found.code);
      setPromoMessage('');
    }
  };

  const removePromo = () => {
    setPromo(null);
    setPromoInput('');
    setPromoMessage('');
  };
  const isPickup = Boolean(delivery.isPickup);
  const isBkash = values.paymentMethod === 'bkash';

  const deliveryLabel = isPickup ? 'Hall or department at the campus' : 'Full delivery address';
  const deliveryLabelBn = isPickup ? 'হল বা ডিপার্টমেন্ট' : 'পূর্ণ ঠিকানা';

  const setValue = <K extends keyof OrderFormValues>(key: K, value: OrderFormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
    if (formError) setFormError('');
  };

  const setQuantity = (quantity: number) => {
    if (!line) return;
    setLine({ ...line, quantity });
  };

  const copyBkash = async () => {
    try {
      await navigator.clipboard.writeText(SITE.bkash.display);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // The number is visible on screen if the clipboard is blocked.
    }
  };

  const complete = (record: OrderRecord) => {
    saveLastOrder(record);
    if (mode === 'cart') clearCart();
    onDone();
    navigate('/order/confirmation');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    setFallbackOrder(null);

    const parsed = orderFormSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof OrderFormValues | undefined;
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      setFormError('A couple of details need a quick look. Please fix the highlighted fields.');
      const first = fieldOrder.find((key) => nextErrors[key]);
      if (first) {
        const element = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
        element?.focus({ preventScroll: true });
        // Wait for the error text to render, then bring the field (and its message) into view.
        requestAnimationFrame(() => {
          element?.scrollIntoView({ block: 'center', behavior: 'smooth' });
        });
      }
      return;
    }

    if (lines.length === 0) {
      setFormError('Your order is empty. Add an item first, then place the order.');
      return;
    }

    // Re-check the code at the moment of ordering (it may have expired while the page was open).
    const livePromo = promo && findPromo(promo.code);
    if (promo && (!livePromo || livePromo === 'expired')) {
      removePromo();
      setFormError('Your promo code has expired, so the discount was removed. Please check the total and order again.');
      return;
    }

    const built = buildOrder(parsed.data, lines, promo);

    // Honeypot: real customers never fill this in.
    if (company.trim()) {
      window.setTimeout(() => complete(built.record), 400);
      return;
    }

    setIsSubmitting(true);
    setFormError('');

    try {
      await submitOrder(built.payload);
      complete(built.record);
    } catch {
      setFallbackOrder(built.record);
      setFormError(
        "অনলাইনে অর্ডার দেওয়া যায়নি। ইন্টারনেট চেক করে আবার চেষ্টা করুন, অথবা নিচের বাটনে হোয়াটসঅ্যাপে অর্ডারটি পাঠিয়ে দিন। (We couldn't place the order online. Try again, or send it to us on WhatsApp — your order details are ready.)",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (lines.length === 0) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center px-6 text-center',
          embedded ? 'border border-line bg-white py-20' : 'flex-1 py-16',
        )}
      >
        <ShoppingBag className="h-8 w-8 text-brass-ink" />
        <p className="mt-4 font-display text-[28px] text-forest">Nothing in your order yet</p>
        <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-ink-soft">
          Pick an attar or a combo, then come back here to finish up.
        </p>
        <Link to="/shop" onClick={onDone} className="btn btn-primary mt-5">
          Shop the collection
        </Link>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className={embedded ? '' : 'flex min-h-0 flex-1 flex-col'}
      noValidate
    >
      <div className={embedded ? '' : 'flex-1 overflow-y-auto px-5 py-5 sm:px-6'}>
        <section aria-labelledby={`${uid}-items`}>
          <h3 id={`${uid}-items`} className="eyebrow mb-3">
            {mode === 'single' ? 'Your item' : 'Your items'}
          </h3>
          <ul className="space-y-3">
            {lines.map((currentLine) => {
              const image = getLineImage(currentLine);
              return (
                <li
                  key={getLineKey(currentLine)}
                  className="flex gap-3 rounded-[2px] border border-line bg-white p-3"
                >
                  <img
                    src={image.src}
                    srcSet={image.srcSet}
                    sizes="68px"
                    alt=""
                    width={68}
                    height={68}
                    loading="lazy"
                    decoding="async"
                    className="h-[68px] w-[68px] shrink-0 rounded-[2px] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[14px] font-semibold leading-tight text-ink">
                          {getLineTitle(currentLine)}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-ink-soft/75">
                          {getLineSubtitle(currentLine)}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-[13px] font-semibold text-forest">
                          {formatBdt(getLineUnitPrice(currentLine) * currentLine.quantity)}
                        </p>
                        {appliedPromo && (
                          <p className="text-[10.5px] font-semibold text-brass-ink">−{appliedPromo.percent}% with code</p>
                        )}
                      </div>
                    </div>

                    {mode === 'single' && line && (
                      <div className="mt-3 space-y-3 border-t border-line-soft pt-3">
                        {line.kind === 'attar' && (
                          <>
                            <OptionGroup
                              label="Size"
                              options={SIZE_OPTIONS.map((option) => ({
                                ...option,
                                disabled: !lineAttar || getAttarPrice(lineAttar, option.id, 'roll-on') === null,
                              }))}
                              value={line.size}
                              onChange={(size) => {
                                // Keep the bottle if it exists in the new size, otherwise fall back to roll-on.
                                const keep = lineAttar && getAttarPrice(lineAttar, size, line.bottle) !== null;
                                setLine({ ...line, size, bottle: keep ? line.bottle : 'roll-on' });
                              }}
                            />
                            <OptionGroup
                              label="Bottle"
                              options={BOTTLE_OPTIONS.map((option) => ({
                                ...option,
                                disabled: !lineAttar || getAttarPrice(lineAttar, line.size, option.id) === null,
                              }))}
                              value={line.bottle}
                              onChange={(bottle) => setLine({ ...line, bottle })}
                            />
                          </>
                        )}
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[12px] text-ink-soft">Quantity</span>
                          <QuantityStepper value={line.quantity} onChange={setQuantity} />
                        </div>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby={`${uid}-delivery`} className="mt-7">
          <h3 id={`${uid}-delivery`} className="eyebrow mb-3">
            Delivery
          </h3>

          <fieldset>
            <legend className="field-label">Where should we send it?<span lang="bn" className="ml-1.5 font-normal text-ink-soft/65">কোথায় পাঠাব?</span></legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {DELIVERY_OPTIONS.map((option) => {
                const selected = values.deliveryArea === option.id;
                return (
                  <label
                    key={option.id}
                    className={cn(
                      'flex cursor-pointer items-start justify-between gap-3 rounded-[2px] border p-3 transition-colors focus-within:ring-2 focus-within:ring-forest/20',
                      selected
                        ? 'border-forest bg-paper-2'
                        : 'border-line bg-white hover:border-forest/40',
                    )}
                  >
                    <span className="min-w-0">
                      <span className="block text-[13px] font-semibold text-ink">{option.label}</span>
                      <span lang="bn" className="block text-[11px] text-ink-soft/70">
                        {option.labelBn}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-olive">{option.estimate}</span>
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="block text-[12px] font-semibold text-forest">
                        {option.charge === 0 ? 'Free' : formatBdt(option.charge)}
                      </span>
                      <input
                        type="radio"
                        name="deliveryArea"
                        value={option.id}
                        checked={selected}
                        onChange={() => setValue('deliveryArea', option.id)}
                        className="sr-only"
                      />
                      <span
                        className={cn(
                          'mt-1 inline-flex h-4 w-4 items-center justify-center rounded-full border',
                          selected ? 'border-forest bg-forest text-paper' : 'border-line bg-white',
                        )}
                        aria-hidden="true"
                      >
                        {selected && <Check className="h-2.5 w-2.5" />}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
            {errors.deliveryArea && <p className="field-error">{errors.deliveryArea}</p>}
          </fieldset>

          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor={`${uid}-name`} className="field-label">
                Full name<span lang="bn" className="ml-1.5 font-normal text-ink-soft/65">পূর্ণ নাম</span>
              </label>
              <input
                id={`${uid}-name`}
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(event) => setValue('name', event.target.value)}
                placeholder="Your full name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? `${uid}-name-error` : undefined}
                className={cn('field', errors.name && 'border-danger')}
              />
              {errors.name && (
                <p id={`${uid}-name-error`} className="field-error">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={`${uid}-phone`} className="field-label">
                Mobile number<span lang="bn" className="ml-1.5 font-normal text-ink-soft/65">মোবাইল নম্বর</span>
              </label>
              <input
                id={`${uid}-phone`}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(event) => setValue('phone', event.target.value)}
                placeholder="01XXXXXXXXX"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? `${uid}-phone-error` : `${uid}-phone-hint`}
                className={cn('field', errors.phone && 'border-danger')}
              />
              {errors.phone ? (
                <p id={`${uid}-phone-error`} className="field-error">
                  {errors.phone}
                </p>
              ) : (
                <span id={`${uid}-phone-hint`} className="field-hint">
                  We use this number to confirm the order. <span lang="bn">এই নম্বরে অর্ডার কনফার্ম করা হবে।</span>
                </span>
              )}
            </div>

            <label className="flex w-fit cursor-pointer items-center gap-2 text-[12px] text-ink-soft">
              <input
                type="checkbox"
                name="whatsappSame"
                checked={values.whatsappSame}
                onChange={(event) => setValue('whatsappSame', event.target.checked)}
                className="h-4 w-4 accent-forest"
              />
              This number is also on WhatsApp<span lang="bn" className="ml-1.5 font-normal text-ink-soft/65">এই নম্বরে হোয়াটসঅ্যাপ আছে</span>
            </label>

            {!values.whatsappSame && (
              <div>
                <label htmlFor={`${uid}-whatsapp`} className="field-label">
                  WhatsApp number<span lang="bn" className="ml-1.5 font-normal text-ink-soft/65">হোয়াটসঅ্যাপ নম্বর</span>
                </label>
                <input
                  id={`${uid}-whatsapp`}
                  name="whatsapp"
                  type="tel"
                  inputMode="tel"
                  value={values.whatsapp}
                  onChange={(event) => setValue('whatsapp', event.target.value)}
                  placeholder="01XXXXXXXXX"
                  aria-invalid={Boolean(errors.whatsapp)}
                  aria-describedby={errors.whatsapp ? `${uid}-whatsapp-error` : undefined}
                  className={cn('field', errors.whatsapp && 'border-danger')}
                />
                {errors.whatsapp && (
                  <p id={`${uid}-whatsapp-error`} className="field-error">
                    {errors.whatsapp}
                  </p>
                )}
              </div>
            )}

            <div>
              <label htmlFor={`${uid}-address`} className="field-label">
                {deliveryLabel}
                <span lang="bn" className="ml-1.5 font-normal text-ink-soft/65">{deliveryLabelBn}</span>
              </label>
              <textarea
                id={`${uid}-address`}
                name="address"
                rows={3}
                value={values.address}
                onChange={(event) => setValue('address', event.target.value)}
                placeholder={
                  isPickup
                    ? 'Example: Ahsanullah Hall, room 210 / Department of EEE'
                    : 'House, road, area and thana / বাসা, রোড, এলাকা ও থানা'
                }
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? `${uid}-address-error` : undefined}
                className={cn('field resize-none', errors.address && 'border-danger')}
              />
              {errors.address && (
                <p id={`${uid}-address-error`} className="field-error">
                  {errors.address}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={`${uid}-note`} className="field-label">
                Order note <span className="font-normal text-ink-soft/60">(optional)</span><span lang="bn" className="ml-1.5 font-normal text-ink-soft/65">নোট (ঐচ্ছিক)</span>
              </label>
              <textarea
                id={`${uid}-note`}
                name="note"
                rows={2}
                value={values.note}
                onChange={(event) => setValue('note', event.target.value)}
                placeholder="Anything we should know? (e.g. a gate code or a preferred time)"
                className="field resize-none"
              />
            </div>
          </div>
        </section>

        <section aria-labelledby={`${uid}-payment`} className="mt-7">
          <h3 id={`${uid}-payment`} className="eyebrow mb-3">
            Payment
          </h3>
          <fieldset>
            <legend className="sr-only">Payment method</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {PAYMENT_METHODS.map((method) => {
                const selected = values.paymentMethod === method.id;
                return (
                  <label
                    key={method.id}
                    className={cn(
                      'cursor-pointer rounded-[2px] border p-3 transition-colors focus-within:ring-2 focus-within:ring-forest/20',
                      selected
                        ? 'border-forest bg-paper-2'
                        : 'border-line bg-white hover:border-forest/40',
                    )}
                  >
                    <span className="flex items-start justify-between gap-2">
                      <span>
                        <span className="block text-[13px] font-semibold text-ink">
                          {method.label}
                        </span>
                        <span lang="bn" className="block text-[11px] text-ink-soft/70">
                          {method.labelBn}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-snug text-olive">
                          {method.hint}
                        </span>
                      </span>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={selected}
                        onChange={() => setValue('paymentMethod', method.id)}
                        className="sr-only"
                      />
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {isBkash && (
            <div className="mt-4 space-y-4 rounded-[2px] border border-brass/40 bg-paper-2/60 p-4">
              <p className="text-[12px] leading-relaxed text-ink-soft">
                Send <strong className="text-forest">{formatBdt(grandTotal)}</strong> to this bKash
                number, then enter the sender number and TrxID from the confirmation message.
              </p>
              <p lang="bn" className="-mt-2 text-[12px] leading-relaxed text-ink-soft">
                নিচের বিকাশ নম্বরে <strong className="text-forest">{formatBdt(grandTotal)}</strong> পাঠান,
                তারপর যে নম্বর থেকে পাঠিয়েছেন সেটি আর TrxID নিচে লিখুন।
              </p>
              <div className="flex items-center justify-between gap-3 rounded-[2px] border border-line bg-white px-3 py-2.5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-olive">bKash number</p>
                  <p className="font-display text-[22px] leading-none text-forest">
                    {SITE.bkash.display}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={copyBkash}
                  className="inline-flex items-center gap-1.5 rounded-[2px] border border-line px-3 py-1.5 text-[11px] font-medium text-forest transition-colors hover:border-forest"
                >
                  {copied ? <Check className="h-3 w-3" /> : <Clipboard className="h-3 w-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${uid}-bkash-sender`} className="field-label">
                    Sender number<span lang="bn" className="ml-1.5 font-normal text-ink-soft/65">যে নম্বর থেকে পাঠিয়েছেন</span>
                  </label>
                  <input
                    id={`${uid}-bkash-sender`}
                    name="bkashSender"
                    type="tel"
                    inputMode="tel"
                    value={values.bkashSender}
                    onChange={(event) => setValue('bkashSender', event.target.value)}
                    placeholder="01XXXXXXXXX"
                    aria-invalid={Boolean(errors.bkashSender)}
                    aria-describedby={errors.bkashSender ? `${uid}-bkash-error` : undefined}
                    className={cn('field', errors.bkashSender && 'border-danger')}
                  />
                  {errors.bkashSender && (
                    <p id={`${uid}-bkash-error`} className="field-error">
                      {errors.bkashSender}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor={`${uid}-trx`} className="field-label">
                    TrxID<span lang="bn" className="ml-1.5 font-normal text-ink-soft/65">ট্রানজেকশন আইডি</span>
                  </label>
                  <input
                    id={`${uid}-trx`}
                    name="trxId"
                    type="text"
                    autoComplete="off"
                    autoCapitalize="characters"
                    maxLength={14}
                    value={values.trxId}
                    onChange={(event) => setValue('trxId', event.target.value.toUpperCase())}
                    placeholder="8N7A6D5EE3"
                    aria-invalid={Boolean(errors.trxId)}
                    aria-describedby={errors.trxId ? `${uid}-trx-error` : undefined}
                    className={cn('field uppercase placeholder:normal-case', errors.trxId && 'border-danger')}
                  />
                  {errors.trxId && (
                    <p id={`${uid}-trx-error`} className="field-error">
                      {errors.trxId}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </section>

        <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor={`${uid}-company`}>Company</label>
          <input
            id={`${uid}-company`}
            name="company"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
          />
        </div>

        <p className="mt-6 flex items-start gap-2 text-[11px] leading-relaxed text-ink-soft/60">
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          No account needed. We only use these details to deliver your order and confirm it with
          you on WhatsApp.
        </p>

        {formError && (
          <div
            role="alert"
            className="mt-4 rounded-[2px] border border-danger/30 bg-danger-soft p-3 text-[12px] leading-relaxed text-danger"
          >
            <p className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{formError}</span>
            </p>
            {fallbackOrder && (
              <a
                href={whatsappOrderLink(fallbackOrder)}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-[2px] bg-[#1f8f4e] px-4 py-2.5 text-[12px] font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" /> Send order on WhatsApp
              </a>
            )}
          </div>
        )}
      </div>

      <div
        className={cn(
          'bg-white',
          embedded
            ? 'mt-7 border border-line p-4'
            : 'border-t border-line px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-6',
        )}
      >
        <div className="mb-3">
          <label htmlFor={`${uid}-promo`} className="text-[11px] font-semibold uppercase tracking-[0.12em] text-olive">
            Promo code <span lang="bn" className="ml-1 font-normal normal-case tracking-normal text-ink-soft/65">প্রোমো কোড</span>
          </label>
          {appliedPromo ? (
            <div className="mt-1.5 flex items-center justify-between gap-2 rounded-[2px] border border-forest/40 bg-paper-2/60 px-3 py-2 text-[12px]">
              <span className="font-semibold text-forest">
                {appliedPromo.code} applied — {appliedPromo.percent}% off
              </span>
              <button type="button" onClick={removePromo} className="text-ink-soft underline underline-offset-2 hover:text-forest">
                Remove
              </button>
            </div>
          ) : (
            <div className="mt-1.5 flex gap-2">
              <input
                id={`${uid}-promo`}
                name="promoCode"
                value={promoInput}
                onChange={(event) => {
                  setPromoInput(event.target.value);
                  if (promoMessage) setPromoMessage('');
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault();
                    applyPromo();
                  }
                }}
                maxLength={24}
                autoComplete="off"
                autoCapitalize="characters"
                placeholder="Enter code"
                className="field min-w-0 flex-1 uppercase"
              />
              <button type="button" onClick={applyPromo} className="btn btn-secondary shrink-0">
                Apply
              </button>
            </div>
          )}
          {promoMessage && <p className="field-error mt-1">{promoMessage}</p>}
        </div>

        <div className="mb-3 space-y-1 text-[12px]">
          <div className="flex justify-between text-ink-soft">
            <span>Subtotal</span>
            <span>{formatBdt(subtotal)}</span>
          </div>
          {appliedPromo && (
            <div className="flex justify-between font-semibold text-forest">
              <span>
                Promo {appliedPromo.code} · {appliedPromo.percent}% off
              </span>
              <span>−{formatBdt(appliedPromo.discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-ink-soft">
            <span>Delivery · {delivery.label}</span>
            <span>{delivery.charge === 0 ? 'Free' : formatBdt(delivery.charge)}</span>
          </div>
          <div className="flex items-baseline justify-between border-t border-line-soft pt-2">
            <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-olive">
              Total
            </span>
            <span className="font-display text-[26px] leading-none text-forest">
              {appliedPromo && (
                <s className="mr-2 align-middle font-sans text-[14px] text-ink-soft/55">
                  <span className="sr-only">Without code </span>
                  {formatBdt(subtotal + delivery.charge)}
                </s>
              )}
              {formatBdt(grandTotal)}
            </span>
          </div>
        </div>

        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Placing your order…
            </>
          ) : (
            <>
              <CheckCircle2 className="h-4 w-4" /> Place order · {formatBdt(grandTotal)}
            </>
          )}
        </button>
        <p className="mt-2 text-center text-[10px] text-ink-soft/55">
          By ordering you agree to our{' '}
          <Link to="/delivery" className="underline underline-offset-2 hover:text-forest">
            delivery and returns policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
