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
      <SheetContent side="right" className="w-full sm:max-w-md p-0">
        <SheetHeader className="border-b px-5 py-4">
          <SheetTitle className="flex items-center gap-2 text-lg">
            <ShoppingBag className="size-5 text-[#7c3aed]" />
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
              <p className="font-semibold text-gray-800">{t.cart.empty}</p>
              <p className="text-sm text-gray-500">{t.cart.emptyHint}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.items.map(item => (
                <div key={item.id} className="rounded-2xl border border-purple-100 bg-white p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold text-gray-900 leading-snug">{item.name}</p>
                      {item.notes ? (
                        <p className="mt-1 text-xs text-gray-500">{item.notes}</p>
                      ) : null}
                      <p className="mt-2 text-sm font-medium text-[#7c3aed]">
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
                    <div className="inline-flex items-center rounded-full border border-purple-100 bg-purple-50 p-1">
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
                      <span className="w-10 text-center text-sm font-semibold text-gray-800">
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

                    <span className="text-xs text-gray-500">
                      {formatter.format(item.unitPrice)} c/u
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <SheetFooter className="border-t bg-white px-5 py-4">
          <div className="w-full space-y-3">
            <div className="rounded-2xl bg-purple-50 px-4 py-3">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>{t.cart.subtotal}</span>
                <span>{formatter.format(cart?.pricing.subtotal ?? 0)}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-base font-bold text-gray-900">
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
              className="w-full h-11 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white"
            >
              {t.cart.goToCheckout}
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
