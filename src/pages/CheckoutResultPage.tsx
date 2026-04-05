import { useEffect, useState } from 'react';
import { CheckCircle2, Clock3, RefreshCw, XCircle } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { Button } from '../components/ui/button';
import { readLastOrderId, useCart } from '../context/CartContext';
import { getCheckoutOrderStatus } from '../services/checkout';
import type { OrderStatus } from '../types/checkout';
import { type Language, translations } from '../utils/translations';

interface CheckoutResultPageProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
}

function resolveOrderId(searchParams: URLSearchParams) {
  return (
    searchParams.get('external_reference') ??
    searchParams.get('orderId') ??
    readLastOrderId()
  );
}

export function CheckoutResultPage({ language, onLanguageChange }: CheckoutResultPageProps) {
  const [searchParams] = useSearchParams();
  const { resetCart } = useCart();
  const [orderStatus, setOrderStatus] = useState<OrderStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const t = translations[language];
  const orderId = resolveOrderId(searchParams);

  useEffect(() => {
    let intervalId: number | undefined;
    let isMounted = true;

    async function loadStatus() {
      if (!orderId) {
        setError(t.checkoutResult.missingOrder);
        setIsLoading(false);
        return;
      }

      setError(null);

      try {
        const nextStatus = await getCheckoutOrderStatus(orderId);
        if (!isMounted) {
          return;
        }

        setOrderStatus(nextStatus);

        if (nextStatus.status === 'paid') {
          await resetCart();
        }
      } catch (loadError) {
        if (isMounted) {
          setError(loadError instanceof Error ? loadError.message : t.checkoutResult.statusError);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadStatus();

    intervalId = window.setInterval(() => {
      void loadStatus();
    }, 6000);

    return () => {
      isMounted = false;
      if (intervalId) {
        window.clearInterval(intervalId);
      }
    };
  }, [orderId, resetCart, t.checkoutResult.missingOrder, t.checkoutResult.statusError]);

  const formatter = new Intl.NumberFormat(language === 'fr' ? 'fr-FR' : language === 'en' ? 'en-US' : 'es-MX', {
    style: 'currency',
    currency: orderStatus?.pricing.currency ?? 'MXN',
    maximumFractionDigits: 2,
  });

  const visual =
    orderStatus?.status === 'paid'
      ? {
          icon: <CheckCircle2 className="size-14 text-green-500" />,
          title: t.checkoutResult.paidTitle,
          description: t.checkoutResult.paidDescription,
        }
      : orderStatus?.status === 'pending_payment' || orderStatus?.paymentStatus === 'pending'
        ? {
            icon: <Clock3 className="size-14 text-amber-500" />,
            title: t.checkoutResult.pendingTitle,
            description: t.checkoutResult.pendingDescription,
          }
        : {
            icon: <XCircle className="size-14 text-red-500" />,
            title: t.checkoutResult.failedTitle,
            description: t.checkoutResult.failedDescription,
          };

  return (
    <div className="min-h-screen" style={{ background: '#f9f5ff' }}>
      <AppHeader language={language} onLanguageChange={onLanguageChange} subtitle={t.checkoutResult.title} />

      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="rounded-3xl bg-white shadow-sm border border-purple-100 p-6 sm:p-8">
          {isLoading ? (
            <div className="py-16 text-center">
              <RefreshCw className="size-8 mx-auto animate-spin text-[#7c3aed]" />
              <p className="mt-4 font-medium text-gray-700">{t.checkoutResult.loading}</p>
            </div>
          ) : error ? (
            <div className="space-y-4 text-center">
              <XCircle className="size-14 mx-auto text-red-500" />
              <h2 className="text-2xl font-bold text-gray-900">{t.checkoutResult.errorTitle}</h2>
              <p className="text-gray-500">{error}</p>
            </div>
          ) : (
            <div className="space-y-6 text-center">
              <div className="flex justify-center">{visual.icon}</div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{visual.title}</h2>
                <p className="mt-2 text-gray-500">{visual.description}</p>
              </div>

              <div className="rounded-2xl bg-purple-50 px-5 py-4 text-left space-y-2">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-500">{t.checkoutResult.orderNumber}</span>
                  <span className="font-semibold text-gray-900">{orderStatus?.orderNumber ?? orderStatus?.orderId}</span>
                </div>
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-500">{t.checkoutResult.paymentStatus}</span>
                  <span className="font-semibold text-gray-900">{orderStatus?.paymentStatus ?? orderStatus?.status}</span>
                </div>
                <div className="flex justify-between gap-3 text-base">
                  <span className="text-gray-700">{t.cart.total}</span>
                  <span className="font-bold text-gray-900">{formatter.format(orderStatus?.pricing.total ?? 0)}</span>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button asChild className="flex-1 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9]">
              <Link to="/">{t.checkoutResult.backHome}</Link>
            </Button>
            <Button
              type="button"
              variant="outline"
              className="flex-1 rounded-xl"
              onClick={() => window.location.reload()}
            >
              {t.checkoutResult.refresh}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
