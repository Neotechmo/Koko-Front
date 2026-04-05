import { useEffect, useState } from 'react';
import { ArrowLeft, LoaderCircle, MapPin, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { useCart } from '../context/CartContext';
import type { DeliveryAddress, FulfillmentType } from '../types/checkout';
import { type Language, translations } from '../utils/translations';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';

interface CheckoutPageProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
}

const EMPTY_ADDRESS: DeliveryAddress = {
  line1: '',
  line2: '',
  city: '',
  state: '',
  postalCode: '',
  reference: '',
};

export function CheckoutPage({ language, onLanguageChange }: CheckoutPageProps) {
  const { cart, isBootstrapping, isMutating, error, setFulfillment, getQuote, createOrder, createPreference } = useCart();
  const [fulfillmentType, setFulfillmentType] = useState<FulfillmentType>('pickup');
  const [address, setAddress] = useState<DeliveryAddress>(EMPTY_ADDRESS);
  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const t = translations[language];
  const isDev = import.meta.env.DEV;

  useEffect(() => {
    if (!cart) {
      return;
    }

    setFulfillmentType(cart.fulfillmentType);
    setAddress(
      cart.deliveryAddress ?? EMPTY_ADDRESS,
    );
  }, [cart]);

  const formatter = new Intl.NumberFormat(language === 'fr' ? 'fr-FR' : language === 'en' ? 'en-US' : 'es-MX', {
    style: 'currency',
    currency: cart?.pricing.currency ?? 'MXN',
    maximumFractionDigits: 2,
  });

  async function handleFulfillmentChange(nextType: FulfillmentType) {
    setFormError(null);
    setFulfillmentType(nextType);
    if (nextType === 'pickup') {
      await setFulfillment('pickup');
      return;
    }
    await setFulfillment('delivery', address);
  }

  function isDeliveryAddressValid() {
    return (
      address.line1.trim() &&
      address.city.trim() &&
      address.state.trim() &&
      address.postalCode.trim()
    );
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    if (!cart || cart.items.length === 0) {
      setFormError(t.checkout.emptyCartGuard);
      return;
    }

    if (!customer.name.trim() || !customer.email.trim() || !customer.phone.trim()) {
      setFormError(t.checkout.completeCustomer);
      return;
    }

    if (fulfillmentType === 'delivery' && !isDeliveryAddressValid()) {
      setFormError(t.checkout.completeAddress);
      return;
    }

    setIsSubmitting(true);

    try {
      const normalizedAddress = fulfillmentType === 'delivery'
        ? {
            line1: address.line1.trim(),
            line2: (address.line2 ?? '').trim(),
            city: address.city.trim(),
            state: address.state.trim(),
            postalCode: address.postalCode.trim(),
            reference: (address.reference ?? '').trim(),
          }
        : null;

      await setFulfillment(fulfillmentType, normalizedAddress);
      await getQuote();
      const order = await createOrder({
        name: customer.name.trim(),
        email: customer.email.trim(),
        phone: customer.phone.trim(),
      });
      const preference = await createPreference(order.orderId);
      const checkoutUrl =
        (isDev ? preference.sandboxInitPoint : undefined) ??
        preference.initPoint;

      if (!checkoutUrl) {
        throw new Error(t.checkout.missingCheckoutUrl);
      }

      window.location.href = checkoutUrl;
    } catch (submitError) {
      setFormError(submitError instanceof Error ? submitError.message : t.checkout.submitError);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!isBootstrapping && cart && cart.items.length === 0) {
    return (
      <div className="min-h-screen" style={{ background: 'var(--app-page-bg)' }}>
        <AppHeader language={language} onLanguageChange={onLanguageChange} subtitle={t.checkout.title} />
        <main className="max-w-3xl mx-auto px-4 py-10">
          <div
            className="rounded-3xl shadow-sm p-8 text-center space-y-4"
            style={{ background: 'var(--app-surface)', border: '1px solid var(--app-surface-border)' }}
          >
            <p className="text-4xl">🛍️</p>
            <h2 className="text-2xl font-bold" style={{ color: 'var(--app-title)' }}>{t.cart.empty}</h2>
            <p style={{ color: 'var(--app-body-muted)' }}>{t.checkout.emptyCartGuard}</p>
            <Button asChild className="rounded-xl text-white" style={{ background: 'var(--app-brand)' }}>
              <Link to="/">{t.checkout.backToMenu}</Link>
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--app-page-bg)' }}>
      <AppHeader language={language} onLanguageChange={onLanguageChange} subtitle={t.checkout.title} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <Button asChild variant="ghost" className="hover:opacity-90" style={{ color: 'var(--app-brand)' }}>
            <Link to="/">
              <ArrowLeft className="size-4" />
              {t.checkout.backToMenu}
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <form onSubmit={handleSubmit} className="space-y-6">
            <section className="rounded-3xl shadow-sm p-5 sm:p-6" style={{ background: 'var(--app-surface)', border: '1px solid var(--app-surface-border)' }}>
              <h2 className="text-xl font-bold" style={{ color: 'var(--app-title)' }}>{t.checkout.customerTitle}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 sm:col-span-2">
                  <span className="text-sm font-medium" style={{ color: 'var(--app-body)' }}>{t.checkout.fields.name}</span>
                  <Input
                    value={customer.name}
                    onChange={event => setCustomer(prev => ({ ...prev, name: event.target.value }))}
                    placeholder={t.checkout.placeholders.name}
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-medium" style={{ color: 'var(--app-body)' }}>{t.checkout.fields.email}</span>
                  <Input
                    type="email"
                    value={customer.email}
                    onChange={event => setCustomer(prev => ({ ...prev, email: event.target.value }))}
                    placeholder={t.checkout.placeholders.email}
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-medium" style={{ color: 'var(--app-body)' }}>{t.checkout.fields.phone}</span>
                  <Input
                    value={customer.phone}
                    onChange={event => setCustomer(prev => ({ ...prev, phone: event.target.value }))}
                    placeholder={t.checkout.placeholders.phone}
                  />
                </label>
              </div>
            </section>

            <section className="rounded-3xl shadow-sm p-5 sm:p-6" style={{ background: 'var(--app-surface)', border: '1px solid var(--app-surface-border)' }}>
              <h2 className="text-xl font-bold" style={{ color: 'var(--app-title)' }}>{t.checkout.fulfillmentTitle}</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => void handleFulfillmentChange('pickup')}
                  className={`rounded-2xl border px-4 py-4 text-left transition-all ${
                    fulfillmentType === 'pickup' ? '' : ''
                  }`}
                  style={
                    fulfillmentType === 'pickup'
                      ? { border: '1px solid var(--app-brand)', background: 'var(--app-brand-soft)' }
                      : { border: '1px solid var(--app-surface-border)', background: 'var(--app-surface)' }
                  }
                >
                  <Store className="size-5" style={{ color: 'var(--app-brand)' }} />
                  <p className="mt-3 font-semibold" style={{ color: 'var(--app-title)' }}>{t.checkout.pickup}</p>
                  <p className="mt-1 text-sm" style={{ color: 'var(--app-body-muted)' }}>{t.checkout.pickupHint}</p>
                </button>
                <button
                  type="button"
                  onClick={() => void handleFulfillmentChange('delivery')}
                  className={`rounded-2xl border px-4 py-4 text-left transition-all ${
                    fulfillmentType === 'delivery' ? '' : ''
                  }`}
                  style={
                    fulfillmentType === 'delivery'
                      ? { border: '1px solid var(--app-brand)', background: 'var(--app-brand-soft)' }
                      : { border: '1px solid var(--app-surface-border)', background: 'var(--app-surface)' }
                  }
                >
                  <MapPin className="size-5" style={{ color: 'var(--app-brand)' }} />
                  <p className="mt-3 font-semibold" style={{ color: 'var(--app-title)' }}>{t.checkout.delivery}</p>
                  <p className="mt-1 text-sm" style={{ color: 'var(--app-body-muted)' }}>{t.checkout.deliveryHint}</p>
                </button>
              </div>

              {fulfillmentType === 'delivery' ? (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 sm:col-span-2">
                    <span className="text-sm font-medium" style={{ color: 'var(--app-body)' }}>{t.checkout.fields.line1}</span>
                    <Input
                      value={address.line1}
                      onChange={event => setAddress(prev => ({ ...prev, line1: event.target.value }))}
                      placeholder={t.checkout.placeholders.line1}
                    />
                  </label>
                  <label className="space-y-2 sm:col-span-2">
                    <span className="text-sm font-medium" style={{ color: 'var(--app-body)' }}>{t.checkout.fields.line2}</span>
                    <Input
                      value={address.line2 ?? ''}
                      onChange={event => setAddress(prev => ({ ...prev, line2: event.target.value }))}
                      placeholder={t.checkout.placeholders.line2}
                    />
                  </label>
                  <label className="space-y-2">
                    <span className="text-sm font-medium" style={{ color: 'var(--app-body)' }}>{t.checkout.fields.city}</span>
                    <Input
                      value={address.city}
                      onChange={event => setAddress(prev => ({ ...prev, city: event.target.value }))}
                      placeholder={t.checkout.placeholders.city}
                    />
                  </label>
                  <label className="space-y-2">
                    <span className="text-sm font-medium" style={{ color: 'var(--app-body)' }}>{t.checkout.fields.state}</span>
                    <Input
                      value={address.state}
                      onChange={event => setAddress(prev => ({ ...prev, state: event.target.value }))}
                      placeholder={t.checkout.placeholders.state}
                    />
                  </label>
                  <label className="space-y-2">
                    <span className="text-sm font-medium" style={{ color: 'var(--app-body)' }}>{t.checkout.fields.postalCode}</span>
                    <Input
                      value={address.postalCode}
                      onChange={event => setAddress(prev => ({ ...prev, postalCode: event.target.value }))}
                      placeholder={t.checkout.placeholders.postalCode}
                    />
                  </label>
                  <label className="space-y-2 sm:col-span-2">
                    <span className="text-sm font-medium" style={{ color: 'var(--app-body)' }}>{t.checkout.fields.reference}</span>
                    <Textarea
                      value={address.reference ?? ''}
                      onChange={event => setAddress(prev => ({ ...prev, reference: event.target.value }))}
                      placeholder={t.checkout.placeholders.reference}
                    />
                  </label>
                </div>
              ) : null}
            </section>

            {(formError || error) && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-red-700">
                <p className="font-semibold">{formError ?? error}</p>
              </div>
            )}

            <Button
              type="submit"
              disabled={isSubmitting || isMutating || isBootstrapping}
              className="w-full h-12 rounded-2xl text-white text-base font-semibold"
              style={{ background: 'var(--app-brand)' }}
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" />
                  {t.checkout.redirecting}
                </>
              ) : (
                t.checkout.payButton
              )}
            </Button>
          </form>

          <aside className="rounded-3xl shadow-sm p-5 sm:p-6 h-fit lg:sticky lg:top-28" style={{ background: 'var(--app-surface)', border: '1px solid var(--app-surface-border)' }}>
            <h2 className="text-xl font-bold" style={{ color: 'var(--app-title)' }}>{t.checkout.summaryTitle}</h2>
            <div className="mt-4 space-y-4">
              {cart?.items.map(item => (
                <div key={item.id} className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium" style={{ color: 'var(--app-title)' }}>{item.quantity} x {item.name}</p>
                    {item.notes ? <p className="text-xs" style={{ color: 'var(--app-body-muted)' }}>{item.notes}</p> : null}
                  </div>
                  <span className="text-sm font-semibold" style={{ color: 'var(--app-body)' }}>{formatter.format(item.totalPrice)}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-3 pt-4 text-sm" style={{ borderTop: '1px solid var(--app-surface-border)' }}>
              <div className="flex items-center justify-between" style={{ color: 'var(--app-body)' }}>
                <span>{t.cart.subtotal}</span>
                <span>{formatter.format(cart?.pricing.subtotal ?? 0)}</span>
              </div>
              <div className="flex items-center justify-between" style={{ color: 'var(--app-body)' }}>
                <span>{t.checkout.deliveryFee}</span>
                <span>{formatter.format(cart?.pricing.deliveryFee ?? 0)}</span>
              </div>
              <div className="flex items-center justify-between text-lg font-bold" style={{ color: 'var(--app-title)' }}>
                <span>{t.cart.total}</span>
                <span>{formatter.format(cart?.pricing.total ?? 0)}</span>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
