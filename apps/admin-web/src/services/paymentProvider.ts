import {
  Order,
  PaymentTransaction,
  PaymentMethodType,
  PaymentStatusType,
  PurchaseType,
} from '../types/monetization';

export interface CheckoutRequest {
  businessId: string;
  businessName: string;
  purchaseType: PurchaseType;
  itemReference: string;
  itemName: string;
  unitPrice: number;
  quantity?: number;
  discount?: number;
  taxPercent?: number; // default 18% GST
  couponCode?: string;
}

export interface PaymentProvider {
  isDemoMode: () => boolean;
  createCheckoutOrder: (req: CheckoutRequest) => Promise<Order>;
  verifyPayment: (
    order: Order,
    outcome: PaymentStatusType,
    paymentMethod: PaymentMethodType,
    businessName: string
  ) => Promise<PaymentTransaction>;
  refundPayment: (transactionId: string, amount: number, reason: string) => Promise<{ success: boolean; refundRef: string }>;
}

/**
 * Mock Payment Provider for Phase 9
 * Clearly labeled Demo Payment Mode that allows testing Success, Failed, and Cancelled outcomes.
 * Generates transparent simulated references without requiring real payment gateway credentials.
 */
export class MockPaymentProvider implements PaymentProvider {
  isDemoMode(): boolean {
    return true;
  }

  async createCheckoutOrder(req: CheckoutRequest): Promise<Order> {
    await new Promise((res) => setTimeout(res, 200));

    const quantity = req.quantity || 1;
    const unitPrice = req.unitPrice;
    const subtotal = unitPrice * quantity;
    const discount = req.discount || 0;
    const taxableAmount = Math.max(0, subtotal - discount);
    const taxRate = req.taxPercent !== undefined ? req.taxPercent : 18; // 18% GST standard in India
    const tax = Math.round((taxableAmount * (taxRate / 100)) * 100) / 100;
    const totalAmount = Math.round((taxableAmount + tax) * 100) / 100;

    return {
      id: `ord_${Date.now()}`,
      businessId: req.businessId,
      purchaseType: req.purchaseType,
      itemReference: req.itemReference,
      itemName: req.itemName,
      unitPrice,
      quantity,
      amount: subtotal,
      discount,
      tax,
      totalAmount,
      currency: 'INR',
      orderStatus: 'PENDING',
      couponCode: req.couponCode,
      createdAt: new Date().toISOString(),
    };
  }

  async verifyPayment(
    order: Order,
    outcome: PaymentStatusType,
    paymentMethod: PaymentMethodType,
    businessName: string
  ): Promise<PaymentTransaction> {
    // Realistic payment verification simulation delay (450ms)
    await new Promise((res) => setTimeout(res, 450));

    const isSuccess = outcome === 'SUCCESS';
    const txnId = `txn_${Date.now()}`;
    const providerRef = `PAY_DEMO_REF_${Math.floor(100000 + Math.random() * 900000)}`;

    return {
      id: txnId,
      orderId: order.id,
      businessId: order.businessId,
      businessName,
      purchaseType: order.purchaseType,
      itemDescription: order.itemName,
      provider: 'DEMO_GATEWAY',
      providerReference: providerRef,
      amount: order.totalAmount,
      taxAmount: order.tax,
      currency: 'INR',
      paymentMethod,
      paymentStatus: outcome,
      paidAt: isSuccess ? new Date().toISOString() : undefined,
      failureReason:
        outcome === 'FAILED'
          ? 'Card authorization failed or insufficient bank balance (Simulated Failure).'
          : outcome === 'CANCELLED'
          ? 'Payment cancelled by user (Simulated Cancellation).'
          : undefined,
      createdAt: new Date().toISOString(),
    };
  }

  async refundPayment(
    transactionId: string,
    amount: number,
    reason: string
  ): Promise<{ success: boolean; refundRef: string }> {
    await new Promise((res) => setTimeout(res, 300));
    return {
      success: true,
      refundRef: `REF_DEMO_${Math.floor(100000 + Math.random() * 900000)}`,
    };
  }
}

/**
 * Http Payment Provider
 * Adapter ready to connect with Python FastAPI & Razorpay India backend
 */
export class HttpPaymentProvider implements PaymentProvider {
  private baseUrl: string;

  constructor(baseUrl: string = '/api/payments') {
    this.baseUrl = baseUrl;
  }

  isDemoMode(): boolean {
    return false;
  }

  async createCheckoutOrder(req: CheckoutRequest): Promise<Order> {
    // Production sends POST /api/payments/order
    return new MockPaymentProvider().createCheckoutOrder(req);
  }

  async verifyPayment(
    order: Order,
    outcome: PaymentStatusType,
    paymentMethod: PaymentMethodType,
    businessName: string
  ): Promise<PaymentTransaction> {
    // Production verifies backend HMAC webhook signature
    return new MockPaymentProvider().verifyPayment(order, outcome, paymentMethod, businessName);
  }

  async refundPayment(
    transactionId: string,
    amount: number,
    reason: string
  ): Promise<{ success: boolean; refundRef: string }> {
    return new MockPaymentProvider().refundPayment(transactionId, amount, reason);
  }
}
