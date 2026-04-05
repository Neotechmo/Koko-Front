import type {
  Cart,
  CartItem,
  CartModifierSelection,
  CartPricing,
  CustomerInput,
  DeliveryAddress,
  FulfillmentType,
  Order,
  OrderStatus,
  PaymentPreference,
  Quote,
} from "../types/checkout";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "/api").replace(
  /\/$/,
  "",
);

interface BackendCartItem {
  _id?: string;
  id?: string;
  menuItemId?: string;
  itemId?: string;
  slug?: string;
  name?: string;
  nameSnapshot?: string;
  title?: string;
  notes?: string | null;
  quantity?: number;
  unitPrice?: number;
  totalPrice?: number;
  lineTotal?: number;
  selectedModifiers?: CartModifierSelection[] | null;
}

interface BackendCartResponse {
  cartToken?: string;
  userId?: string | null;
  status?: string;
  fulfillmentType?: FulfillmentType;
  deliveryAddress?: DeliveryAddress | null;
  items?: BackendCartItem[];
  pricing?: Partial<CartPricing>;
}

interface BackendOrderResponse {
  orderId?: string;
  _id?: string;
  orderNumber?: string;
  status?: string;
  pricing?: Partial<CartPricing>;
}

interface BackendOrderStatusResponse extends BackendOrderResponse {
  paymentStatus?: string;
  mercadoPago?: OrderStatus["mercadoPago"];
}

const EMPTY_PRICING: CartPricing = {
  currency: "MXN",
  subtotal: 0,
  deliveryFee: 0,
  serviceFee: 0,
  discounts: 0,
  total: 0,
};

function buildPricing(pricing?: Partial<CartPricing>): CartPricing {
  return {
    currency: pricing?.currency ?? EMPTY_PRICING.currency,
    subtotal: pricing?.subtotal ?? EMPTY_PRICING.subtotal,
    deliveryFee: pricing?.deliveryFee ?? EMPTY_PRICING.deliveryFee,
    serviceFee: pricing?.serviceFee ?? EMPTY_PRICING.serviceFee,
    discounts: pricing?.discounts ?? EMPTY_PRICING.discounts,
    total: pricing?.total ?? EMPTY_PRICING.total,
  };
}

function normalizeCartItem(item: BackendCartItem): CartItem {
  return {
    id:
      item._id ??
      item.id ??
      item.itemId ??
      item.menuItemId ??
      crypto.randomUUID(),
    menuItemId: item.menuItemId ?? item.itemId ?? "",
    slug: item.slug ?? item.menuItemId ?? item.itemId ?? "",
    name: item.nameSnapshot ?? item.name ?? item.title ?? "Producto",
    notes: item.notes ?? "",
    quantity: item.quantity ?? 1,
    unitPrice: item.unitPrice ?? 0,
    totalPrice:
      item.totalPrice ??
      item.lineTotal ??
      (item.unitPrice ?? 0) * (item.quantity ?? 1),
    selectedModifiers: item.selectedModifiers ?? [],
  };
}

function normalizeCart(data: BackendCartResponse): Cart {
  return {
    cartToken: data.cartToken ?? "",
    userId: data.userId ?? null,
    status: data.status ?? "active",
    fulfillmentType: data.fulfillmentType ?? "pickup",
    deliveryAddress: data.deliveryAddress ?? null,
    items: (data.items ?? []).map(normalizeCartItem),
    pricing: buildPricing(data.pricing),
  };
}

function normalizeOrder(data: BackendOrderResponse): Order {
  return {
    orderId: data.orderId ?? data._id ?? "",
    orderNumber: data.orderNumber ?? "",
    status: data.status ?? "pending_payment",
    pricing: buildPricing(data.pricing),
  };
}

function normalizeOrderStatus(data: BackendOrderStatusResponse): OrderStatus {
  return {
    orderId: data.orderId ?? data._id ?? "",
    orderNumber: data.orderNumber ?? "",
    status: data.status ?? "pending_payment",
    paymentStatus: data.paymentStatus ?? data.status ?? "pending",
    mercadoPago: data.mercadoPago,
    pricing: buildPricing(data.pricing),
  };
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!response.ok) {
    let message = "No se pudo completar la solicitud.";
    try {
      const errorData = (await response.json()) as { message?: string };
      if (errorData.message) {
        message = errorData.message;
      }
    } catch {
      // noop
    }
    throw new Error(message);
  }

  return (await response.json()) as T;
}

export async function createCart(userId?: string): Promise<Cart> {
  const data = await requestJson<BackendCartResponse>("/cart", {
    method: "POST",
    body: JSON.stringify(userId ? { userId } : {}),
  });

  return normalizeCart(data);
}

export async function getCart(cartToken: string): Promise<Cart> {
  const data = await requestJson<BackendCartResponse>(`/cart/${cartToken}`);
  return normalizeCart(data);
}

export async function addCartItem(
  cartToken: string,
  input: {
    menuItemId: string;
    quantity?: number;
    notes?: string;
    selectedModifiers?: CartModifierSelection[];
  },
): Promise<Cart> {
  const data = await requestJson<BackendCartResponse>(
    `/cart/${cartToken}/items`,
    {
      method: "POST",
      body: JSON.stringify({
        menuItemId: input.menuItemId,
        quantity: input.quantity ?? 1,
        notes: input.notes ?? "",
        selectedModifiers: input.selectedModifiers ?? [],
      }),
    },
  );

  return normalizeCart(data);
}

export async function updateCartItemQuantity(
  cartToken: string,
  itemId: string,
  quantity: number,
): Promise<Cart> {
  const data = await requestJson<BackendCartResponse>(
    `/cart/${cartToken}/items/${itemId}`,
    {
      method: "PATCH",
      body: JSON.stringify({ quantity }),
    },
  );

  return normalizeCart(data);
}

export async function deleteCartItem(
  cartToken: string,
  itemId: string,
): Promise<Cart> {
  const data = await requestJson<BackendCartResponse>(
    `/cart/${cartToken}/items/${itemId}`,
    {
      method: "DELETE",
    },
  );

  return normalizeCart(data);
}

export async function updateCartFulfillment(
  cartToken: string,
  fulfillmentType: FulfillmentType,
  deliveryAddress?: DeliveryAddress | null,
): Promise<Cart> {
  const data = await requestJson<BackendCartResponse>(
    `/cart/${cartToken}/fulfillment`,
    {
      method: "PATCH",
      body: JSON.stringify(
        fulfillmentType === "delivery"
          ? { fulfillmentType, deliveryAddress }
          : { fulfillmentType },
      ),
    },
  );

  return normalizeCart(data);
}

export async function requestCheckoutQuote(cartToken: string): Promise<Quote> {
  const data = await requestJson<{ pricing?: Partial<CartPricing> }>(
    `/checkout/${cartToken}/quote`,
    {
      method: "POST",
    },
  );

  return { pricing: buildPricing(data.pricing) };
}

export async function createCheckoutOrder(
  cartToken: string,
  customer: CustomerInput,
): Promise<Order> {
  const data = await requestJson<BackendOrderResponse>(
    `/checkout/${cartToken}/order`,
    {
      method: "POST",
      body: JSON.stringify({ customer }),
    },
  );

  return normalizeOrder(data);
}

export async function createMercadoPagoPreference(
  orderId: string,
): Promise<PaymentPreference> {
  return await requestJson<PaymentPreference>(
    `/checkout/orders/${orderId}/mercado-pago/preference`,
    {
      method: "POST",
    },
  );
}

export async function getCheckoutOrderStatus(
  orderId: string,
): Promise<OrderStatus> {
  const data = await requestJson<BackendOrderStatusResponse>(
    `/checkout/orders/${orderId}/status`,
  );
  return normalizeOrderStatus(data);
}
