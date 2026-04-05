export type FulfillmentType = 'pickup' | 'delivery';

export interface DeliveryAddress {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  reference?: string;
}

export interface CartPricing {
  currency: string;
  subtotal: number;
  deliveryFee: number;
  serviceFee: number;
  discounts: number;
  total: number;
}

export interface CartModifierSelection {
  groupId: string;
  optionId: string;
}

export interface CartItem {
  id: string;
  menuItemId: string;
  slug: string;
  name: string;
  notes: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  selectedModifiers: CartModifierSelection[];
}

export interface Cart {
  cartToken: string;
  userId: string | null;
  status: string;
  fulfillmentType: FulfillmentType;
  deliveryAddress: DeliveryAddress | null;
  items: CartItem[];
  pricing: CartPricing;
}

export interface Quote {
  pricing: CartPricing;
}

export interface CustomerInput {
  name: string;
  email: string;
  phone: string;
}

export interface Order {
  orderId: string;
  orderNumber: string;
  status: string;
  pricing: CartPricing;
}

export interface PaymentPreference {
  preferenceId: string;
  initPoint: string;
  sandboxInitPoint?: string;
  publicKey?: string;
  externalReference?: string;
}

export interface OrderStatus {
  orderId: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  mercadoPago?: {
    preferenceId?: string;
    paymentId?: string;
    merchantOrderId?: string;
    externalReference?: string;
    lastWebhookAt?: string;
  };
  pricing: CartPricing;
}
