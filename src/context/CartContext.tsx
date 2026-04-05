import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from 'react';
import type {
  Cart,
  CustomerInput,
  DeliveryAddress,
  FulfillmentType,
  Order,
  PaymentPreference,
  Quote,
} from '../types/checkout';
import type { MenuItem } from '../types/menu';
import {
  addCartItem,
  createCart,
  createCheckoutOrder,
  createMercadoPagoPreference,
  deleteCartItem,
  getCart,
  requestCheckoutQuote,
  updateCartFulfillment,
  updateCartItemQuantity,
} from '../services/checkout';

const CART_STORAGE_KEY = 'koko-cart-token';
const LAST_ORDER_STORAGE_KEY = 'koko-last-order-id';

interface CartContextValue {
  cart: Cart | null;
  isBootstrapping: boolean;
  isMutating: boolean;
  error: string | null;
  addMenuItem: (item: MenuItem) => Promise<void>;
  incrementItem: (itemId: string, quantity: number) => Promise<void>;
  decrementItem: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  refreshCart: () => Promise<void>;
  setFulfillment: (fulfillmentType: FulfillmentType, deliveryAddress?: DeliveryAddress | null) => Promise<Cart>;
  getQuote: () => Promise<Quote>;
  createOrder: (customer: CustomerInput) => Promise<Order>;
  createPreference: (orderId: string) => Promise<PaymentPreference>;
  resetCart: () => Promise<void>;
  clearError: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function readStoredCartToken() {
  return window.localStorage.getItem(CART_STORAGE_KEY);
}

function writeStoredCartToken(cartToken: string) {
  window.localStorage.setItem(CART_STORAGE_KEY, cartToken);
}

function clearStoredCartToken() {
  window.localStorage.removeItem(CART_STORAGE_KEY);
}

export function readLastOrderId() {
  return window.localStorage.getItem(LAST_ORDER_STORAGE_KEY);
}

function writeLastOrderId(orderId: string) {
  window.localStorage.setItem(LAST_ORDER_STORAGE_KEY, orderId);
}

async function createFreshCart() {
  const cart = await createCart();
  writeStoredCartToken(cart.cartToken);
  return cart;
}

export function CartProvider({ children }: PropsWithChildren) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function bootstrapCart() {
      setIsBootstrapping(true);
      setError(null);

      try {
        const storedToken = readStoredCartToken();

        if (!storedToken) {
          const freshCart = await createFreshCart();
          if (isMounted) {
            setCart(freshCart);
          }
          return;
        }

        try {
          const existingCart = await getCart(storedToken);
          if (existingCart.status === 'converted') {
            const freshCart = await createFreshCart();
            if (isMounted) {
              setCart(freshCart);
            }
            return;
          }

          if (isMounted) {
            setCart(existingCart);
          }
        } catch {
          clearStoredCartToken();
          const freshCart = await createFreshCart();
          if (isMounted) {
            setCart(freshCart);
          }
        }
      } catch (bootstrapError) {
        if (isMounted) {
          setError(bootstrapError instanceof Error ? bootstrapError.message : 'No se pudo iniciar el carrito.');
        }
      } finally {
        if (isMounted) {
          setIsBootstrapping(false);
        }
      }
    }

    void bootstrapCart();

    return () => {
      isMounted = false;
    };
  }, []);

  async function withMutation<T>(work: (activeCart: Cart) => Promise<T>, syncCart?: (result: T) => Cart | null): Promise<T> {
    if (!cart) {
      throw new Error('El carrito todavía no está listo.');
    }

    setIsMutating(true);
    setError(null);

    try {
      const result = await work(cart);
      if (syncCart) {
        const nextCart = syncCart(result);
        if (nextCart) {
          setCart(nextCart);
        }
      }
      return result;
    } catch (mutationError) {
      const message =
        mutationError instanceof Error ? mutationError.message : 'No se pudo actualizar el carrito.';
      setError(message);
      throw mutationError;
    } finally {
      setIsMutating(false);
    }
  }

  async function refreshCart() {
    await withMutation(
      activeCart => getCart(activeCart.cartToken),
      nextCart => nextCart,
    );
  }

  async function addMenuItem(item: MenuItem) {
    await withMutation(
      activeCart =>
        addCartItem(activeCart.cartToken, {
          menuItemId: item.menuItemId,
          quantity: 1,
          selectedModifiers: [],
          notes: '',
        }),
      nextCart => nextCart,
    );
  }

  async function incrementItem(itemId: string, quantity: number) {
    await withMutation(
      activeCart => updateCartItemQuantity(activeCart.cartToken, itemId, quantity + 1),
      nextCart => nextCart,
    );
  }

  async function decrementItem(itemId: string, quantity: number) {
    if (quantity <= 1) {
      await removeItem(itemId);
      return;
    }

    await withMutation(
      activeCart => updateCartItemQuantity(activeCart.cartToken, itemId, quantity - 1),
      nextCart => nextCart,
    );
  }

  async function removeItem(itemId: string) {
    await withMutation(
      activeCart => deleteCartItem(activeCart.cartToken, itemId),
      nextCart => nextCart,
    );
  }

  async function setFulfillment(fulfillmentType: FulfillmentType, deliveryAddress?: DeliveryAddress | null) {
    return await withMutation(
      activeCart => updateCartFulfillment(activeCart.cartToken, fulfillmentType, deliveryAddress),
      nextCart => nextCart,
    );
  }

  async function getQuote() {
    return await withMutation(activeCart => requestCheckoutQuote(activeCart.cartToken));
  }

  async function createOrder(customer: CustomerInput) {
    return await withMutation(async activeCart => {
      const order = await createCheckoutOrder(activeCart.cartToken, customer);
      writeLastOrderId(order.orderId);
      return order;
    });
  }

  async function createPreference(orderId: string) {
    return await withMutation(() => createMercadoPagoPreference(orderId));
  }

  async function resetCart() {
    setIsMutating(true);
    setError(null);

    try {
      clearStoredCartToken();
      const freshCart = await createFreshCart();
      setCart(freshCart);
    } catch (resetError) {
      setError(resetError instanceof Error ? resetError.message : 'No se pudo reiniciar el carrito.');
      throw resetError;
    } finally {
      setIsMutating(false);
    }
  }

  function clearError() {
    setError(null);
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        isBootstrapping,
        isMutating,
        error,
        addMenuItem,
        incrementItem,
        decrementItem,
        removeItem,
        refreshCart,
        setFulfillment,
        getQuote,
        createOrder,
        createPreference,
        resetCart,
        clearError,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart debe usarse dentro de CartProvider.');
  }

  return context;
}
