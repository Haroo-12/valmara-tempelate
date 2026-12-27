import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Check, Lock, Minus, Plus, Trash2 } from 'lucide-react';
import { brand } from '../arrays/perfumes';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  postalCode: '',
  country: '',
  notes: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (values.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!values.address.trim()) {
    errors.address = 'Please enter your delivery address.';
  }
  if (!values.city.trim()) {
    errors.city = 'Please enter your city.';
  }
  if (!values.postalCode.trim()) {
    errors.postalCode = 'Please enter your postal code.';
  }
  if (!values.country.trim()) {
    errors.country = 'Please enter your country.';
  }
  return errors;
}

const inputBaseClass =
  'w-full border border-line bg-stone-deep/60 px-4 py-3 text-sm text-bone outline-none transition-colors placeholder:text-bone-dim/60 focus:border-gold';

const labelBaseClass =
  'mb-1.5 block text-[0.58rem] uppercase tracking-[0.3em] text-bone-dim';

export default function Checkout({
  items,
  subtotal,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
  onBack,
  onOpenBag,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [orderConfirmation, setOrderConfirmation] = useState(null);
  const [isGoingBack, setIsGoingBack] = useState(false);
  const resetTimerRef = useRef(null);

  useEffect(
    () => () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    },
    []
  );

  const handleBackClick = () => {
    if (isGoingBack) return;
    setIsGoingBack(true);
    // Let the "Going Back..." feedback paint before navigating.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        try {
          onBack();
        } catch {
          setIsGoingBack(false);
          return;
        }
        // Safety reset if navigation somehow does not happen.
        resetTimerRef.current = window.setTimeout(() => setIsGoingBack(false), 4000);
      });
    });
  };

  const shipping = 0;
  const total = subtotal + shipping;

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const el = document.getElementById(`checkout-${firstErrorField}`);
      if (el) el.focus();
      return;
    }

    const orderNumber = `VLM-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderConfirmation({
      orderNumber,
      customerName: form.fullName.trim(),
      email: form.email.trim(),
      address: `${form.address.trim()}, ${form.city.trim()}${form.state.trim() ? `, ${form.state.trim()}` : ''} ${form.postalCode.trim()}, ${form.country.trim()}`,
      items: items.map((item) => ({ ...item })),
      subtotal,
      total,
    });
    onClearBag();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="grain min-h-[100svh] bg-obsidian text-bone">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-line bg-obsidian/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-10">
          <button
            type="button"
            onClick={onBack}
            className="cursor-pointer text-left leading-none"
          >
            <span className="font-display text-2xl tracking-[0.32em] text-bone md:text-3xl">
              {brand.name}
            </span>
            <span className="mt-1 block text-[0.52rem] uppercase tracking-[0.42em] text-bone-dim">
              {brand.tagline}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            className="flex cursor-pointer items-center gap-2 rounded-full border border-line bg-black/45 px-4 py-2 text-sm text-bone transition-colors hover:border-gold"
          >
            Bag
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[0.65rem] font-medium text-obsidian">
              {totalCount}
            </span>
          </button>
        </div>
      </header>

      <main className="fade-up mx-auto max-w-6xl px-6 py-10 md:px-10 md:py-14">
        <button
          type="button"
          onClick={handleBackClick}
          disabled={isGoingBack}
          aria-busy={isGoingBack}
          className="mb-8 inline-flex cursor-pointer items-center gap-2 text-[0.63rem] uppercase tracking-[0.32em] text-bone-dim transition-colors hover:text-gold disabled:cursor-wait disabled:opacity-60"
        >
          <ArrowLeft size={13} /> {isGoingBack ? 'Going Back...' : 'Back to Collection'}
        </button>

        {orderConfirmation ? (
          <section className="mx-auto max-w-2xl border border-line bg-[#0f0d0a] px-6 py-10 md:px-12 md:py-14">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-gold/10 text-gold">
              <Check size={20} />
            </div>
            <p className="eyebrow">Order Confirmed · {orderConfirmation.orderNumber}</p>
            <h1 className="mt-2 font-display text-4xl font-medium text-bone md:text-5xl">
              Thank you, <span className="italic text-gold">{orderConfirmation.customerName}</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-bone-dim">
              Your order has been received. A confirmation will be sent to{' '}
              <span className="text-bone">{orderConfirmation.email}</span>.
            </p>

            <div className="mt-8 border-t border-line pt-6">
              <p className="text-[0.58rem] uppercase tracking-[0.32em] text-bone-dim">
                Delivery Address
              </p>
              <p className="mt-2 text-sm text-bone">{orderConfirmation.address}</p>
            </div>

            <div className="mt-6 border-t border-line pt-6">
              <p className="mb-4 text-[0.58rem] uppercase tracking-[0.32em] text-bone-dim">
                Items Ordered
              </p>
              <ul className="space-y-3">
                {orderConfirmation.items.map((item) => (
                  <li key={item.id} className="flex items-center justify-between text-sm">
                    <span className="text-bone">
                      {item.name} <span className="text-bone-dim">× {item.quantity}</span>
                    </span>
                    <span className="font-display text-lg text-bone">${item.lineTotal}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-baseline justify-between border-t border-line pt-4">
                <span className="text-[0.62rem] uppercase tracking-[0.32em] text-bone-dim">
                  Total Paid
                </span>
                <span className="font-display text-2xl font-light text-gold">
                  ${orderConfirmation.total}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onBack}
              className="mt-10 cursor-pointer bg-gold px-7 py-3.5 text-[0.68rem] font-medium uppercase tracking-[0.32em] text-obsidian transition-colors hover:bg-gold-soft"
            >
              Return to collection
            </button>
          </section>
        ) : items.length === 0 ? (
          <section className="mx-auto max-w-xl border border-line bg-[#0f0d0a] px-6 py-14 text-center md:px-10">
            <p className="eyebrow">Checkout</p>
            <h1 className="mt-3 font-display text-4xl font-light italic text-bone">
              Your bag is empty
            </h1>
            <p className="mt-3 text-sm text-bone-dim">
              Add an extrait from The Obsidian Hours collection before proceeding to checkout.
            </p>
            <button
              type="button"
              onClick={onBack}
              className="mt-8 cursor-pointer bg-gold px-7 py-3.5 text-[0.68rem] font-medium uppercase tracking-[0.32em] text-obsidian transition-colors hover:bg-gold-soft"
            >
              Explore collection
            </button>
          </section>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            {/* Customer & Delivery Form */}
            <section>
              <p className="eyebrow">VELMARA Checkout</p>
              <h1 className="mt-2 font-display text-4xl font-medium text-bone md:text-5xl">
                Complete your <span className="italic text-gold">order</span>
              </h1>
              <p className="mt-2 text-sm text-bone-dim">
                Enter your contact and delivery details below.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-9 space-y-8">
                {/* Contact Details */}
                <div>
                  <h2 className="mb-4 border-b border-line pb-2 text-[0.63rem] uppercase tracking-[0.34em] text-gold">
                    Customer Details
                  </h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="checkout-fullName" className={labelBaseClass}>
                        Full Name *
                      </label>
                      <input
                        id="checkout-fullName"
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={handleChange('fullName')}
                        aria-invalid={Boolean(errors.fullName)}
                        placeholder="Clara Moreau"
                        className={`${inputBaseClass} ${errors.fullName ? 'border-[#d65a6d]' : ''}`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-[#e88a97]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="checkout-email" className={labelBaseClass}>
                        Email Address *
                      </label>
                      <input
                        id="checkout-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="clara@example.com"
                        className={`${inputBaseClass} ${errors.email ? 'border-[#d65a6d]' : ''}`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#e88a97]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="checkout-phone" className={labelBaseClass}>
                        Phone Number *
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={handleChange('phone')}
                        aria-invalid={Boolean(errors.phone)}
                        placeholder="+1 555 234 5678"
                        className={`${inputBaseClass} ${errors.phone ? 'border-[#d65a6d]' : ''}`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#e88a97]">{errors.phone}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Delivery Information */}
                <div>
                  <h2 className="mb-4 border-b border-line pb-2 text-[0.63rem] uppercase tracking-[0.34em] text-gold">
                    Delivery Information
                  </h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="checkout-address" className={labelBaseClass}>
                        Street Address *
                      </label>
                      <input
                        id="checkout-address"
                        type="text"
                        autoComplete="street-address"
                        value={form.address}
                        onChange={handleChange('address')}
                        aria-invalid={Boolean(errors.address)}
                        placeholder="14 Rue Saint-Honoré"
                        className={`${inputBaseClass} ${errors.address ? 'border-[#d65a6d]' : ''}`}
                      />
                      {errors.address && (
                        <p className="mt-1.5 text-xs text-[#e88a97]">{errors.address}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="checkout-city" className={labelBaseClass}>
                        City *
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        autoComplete="address-level2"
                        value={form.city}
                        onChange={handleChange('city')}
                        aria-invalid={Boolean(errors.city)}
                        placeholder="Paris"
                        className={`${inputBaseClass} ${errors.city ? 'border-[#d65a6d]' : ''}`}
                      />
                      {errors.city && (
                        <p className="mt-1.5 text-xs text-[#e88a97]">{errors.city}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="checkout-state" className={labelBaseClass}>
                        State / Province
                      </label>
                      <input
                        id="checkout-state"
                        type="text"
                        autoComplete="address-level1"
                        value={form.state}
                        onChange={handleChange('state')}
                        placeholder="Île-de-France"
                        className={inputBaseClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="checkout-postalCode" className={labelBaseClass}>
                        Postal Code *
                      </label>
                      <input
                        id="checkout-postalCode"
                        type="text"
                        autoComplete="postal-code"
                        value={form.postalCode}
                        onChange={handleChange('postalCode')}
                        aria-invalid={Boolean(errors.postalCode)}
                        placeholder="75001"
                        className={`${inputBaseClass} ${errors.postalCode ? 'border-[#d65a6d]' : ''}`}
                      />
                      {errors.postalCode && (
                        <p className="mt-1.5 text-xs text-[#e88a97]">{errors.postalCode}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="checkout-country" className={labelBaseClass}>
                        Country *
                      </label>
                      <input
                        id="checkout-country"
                        type="text"
                        autoComplete="country-name"
                        value={form.country}
                        onChange={handleChange('country')}
                        aria-invalid={Boolean(errors.country)}
                        placeholder="France"
                        className={`${inputBaseClass} ${errors.country ? 'border-[#d65a6d]' : ''}`}
                      />
                      {errors.country && (
                        <p className="mt-1.5 text-xs text-[#e88a97]">{errors.country}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="checkout-notes" className={labelBaseClass}>
                        Delivery Notes (Optional)
                      </label>
                      <textarea
                        id="checkout-notes"
                        rows={3}
                        value={form.notes}
                        onChange={handleChange('notes')}
                        placeholder="Gate code, concierge instructions, or gift note."
                        className={`${inputBaseClass} resize-none`}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center gap-2.5 bg-gold px-6 py-4 text-[0.68rem] font-medium uppercase tracking-[0.32em] text-obsidian transition-colors hover:bg-gold-soft"
                  >
                    <Lock size={13} />
                    Place order · ${total}
                  </button>
                  <p className="mt-3 text-center text-[0.65rem] text-bone-dim">
                    Insured packaging · Dispatched within 1–2 business days.
                  </p>
                </div>
              </form>
            </section>

            {/* Order Summary */}
            <aside className="h-fit border border-line bg-[#0f0d0a] p-6 md:p-8 lg:sticky lg:top-28">
              <div className="flex items-baseline justify-between border-b border-line pb-4">
                <h2 className="font-display text-2xl font-normal text-bone">
                  Order Summary
                </h2>
                <span className="text-[0.58rem] uppercase tracking-[0.3em] text-bone-dim">
                  {totalCount} {totalCount === 1 ? 'item' : 'items'}
                </span>
              </div>

              <ul className="divide-y divide-line">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4 py-5">
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden border border-line bg-stone-deep">
                      <img
                        src={item.image}
                        alt={item.name}
                        decoding="async"
                        className="h-full w-full object-cover object-[50%_38%]"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-display text-lg font-light text-bone">
                            {item.name}
                          </p>
                          <p className="text-[0.56rem] uppercase tracking-[0.26em] text-bone-dim">
                            {item.size} · ${item.price}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="cursor-pointer p-1 text-bone-dim transition-colors hover:text-gold"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center border border-line">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="flex h-6 w-6 cursor-pointer items-center justify-center text-bone-dim transition-colors hover:bg-stone-soft hover:text-bone"
                          >
                            <Minus size={11} />
                          </button>
                          <span className="min-w-[1.75rem] text-center text-xs tabular-nums text-bone">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="flex h-6 w-6 cursor-pointer items-center justify-center text-bone-dim transition-colors hover:bg-stone-soft hover:text-bone"
                          >
                            <Plus size={11} />
                          </button>
                        </div>

                        <p className="font-display text-lg font-light text-bone">
                          ${item.lineTotal}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 border-t border-line pt-5 text-sm">
                <div className="flex items-center justify-between text-bone-dim">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-bone">${subtotal}</span>
                </div>
                <div className="flex items-center justify-between text-bone-dim">
                  <span>Delivery</span>
                  <span className="text-[0.65rem] uppercase tracking-[0.26em] text-gold">
                    Complimentary
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-t border-line pt-4">
                  <span className="text-[0.65rem] uppercase tracking-[0.32em] text-bone">
                    Total
                  </span>
                  <span className="font-display text-3xl font-light text-bone">
                    ${total}
                  </span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
