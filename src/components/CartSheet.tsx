import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { type Language, translations } from '../utils/translations';
import { Button } from './ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from './ui/sheet';

interface CartSheetProps {
  language: Language;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CartSheet({ language, open, onOpenChange }: CartSheetProps) {
  const navigate = useNavigate();
  const { cart, isMutating, incrementItem, decrementItem, removeItem } = useCart();
  const t = translations[language];
  const currency = cart?.pricing.currency ?? 'MXN';
  const itemCount = cart?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0;
  const formatter = new Intl.NumberFormat(language === 'fr' ? 'fr-FR' : language === 'en' ? 'en-US' : 'es-MX', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  });

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md p-0" style={{ background: 'var(--app-surface)' }}>
        <SheetHeader className="border-b px-5 py-4" style={{ borderColor: 'var(--app-surface-border)' }}>
          <SheetTitle className="flex items-center gap-2 text-lg">
            <ShoppingBag className="size-5" style={{ color: 'var(--app-brand)' }} />
            {t.cart.title}
          </SheetTitle>
          <SheetDescription>
            {itemCount > 0 ? t.cart.itemCount(itemCount) : t.cart.empty}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {!cart || cart.items.length === 0 ? (
            <div className="py-14 text-center space-y-3">
              <div className="text-5xl">🛍️</div>
              <p className="font-semibold" style={{ color: 'var(--app-title)' }}>{t.cart.empty}</p>
              <p className="text-sm" style={{ color: 'var(--app-body-muted)' }}>{t.cart.emptyHint}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.items.map(item => (
                <div
                  key={item.id}
                  className="rounded-2xl p-4 shadow-sm"
                  style={{
                    background: 'var(--app-surface)',
                    border: '1px solid var(--app-surface-border)',
                    boxShadow: 'var(--app-card-shadow)',
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold leading-snug" style={{ color: 'var(--app-title)' }}>{item.name}</p>
                      {item.notes ? (
                        <p className="mt-1 text-xs" style={{ color: 'var(--app-body-muted)' }}>{item.notes}</p>
                      ) : null}
                      <p className="mt-2 text-sm font-medium" style={{ color: 'var(--app-brand)' }}>
                        {formatter.format(item.totalPrice)}
                      </p>
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => void removeItem(item.id)}
                      disabled={isMutating}
                      className="text-red-500 hover:text-red-600"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div
                      className="inline-flex items-center rounded-full p-1"
                      style={{
                        border: '1px solid var(--app-brand-soft-border)',
                        background: 'var(--app-brand-soft)',
                      }}
                    >
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => void decrementItem(item.id, item.quantity)}
                        disabled={isMutating}
                        className="rounded-full"
                      >
                        <Minus className="size-4" />
                      </Button>
                      <span className="w-10 text-center text-sm font-semibold" style={{ color: 'var(--app-title)' }}>
                        {item.quantity}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => void incrementItem(item.id, item.quantity)}
                        disabled={isMutating}
                        className="rounded-full"
                      >
                        <Plus className="size-4" />
                      </Button>
                    </div>

                    <span className="text-xs" style={{ color: 'var(--app-body-muted)' }}>
                      {formatter.format(item.unitPrice)} c/u
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <SheetFooter className="border-t px-5 py-4" style={{ borderColor: 'var(--app-surface-border)', background: 'var(--app-surface)' }}>
          <div className="w-full space-y-3">
            <div
              className="rounded-2xl px-4 py-3"
              style={{
                background: 'var(--app-brand-soft)',
                border: '1px solid var(--app-brand-soft-border)',
              }}
            >
              <div className="flex items-center justify-between text-sm" style={{ color: 'var(--app-body)' }}>
                <span>{t.cart.subtotal}</span>
                <span>{formatter.format(cart?.pricing.subtotal ?? 0)}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-base font-bold" style={{ color: 'var(--app-title)' }}>
                <span>{t.cart.total}</span>
                <span>{formatter.format(cart?.pricing.total ?? 0)}</span>
              </div>
            </div>

            <Button
              type="button"
              disabled={!cart || cart.items.length === 0 || isMutating}
              onClick={() => {
                onOpenChange(false);
                navigate('/checkout');
              }}
              className="w-full h-11 rounded-xl disabled:opacity-70"
              style={{ background: 'var(--app-cta-bg)', color: 'var(--app-cta-text)' }}
            >
              {t.cart.goToCheckout}
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
