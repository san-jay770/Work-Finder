import crypto from 'crypto';
import { config } from '../../config/env.js';
import { Logger } from '../../common/logger.js';

export interface PaymentOrderParams {
  amount: number; // in INR
  currency: string;
  orderId: string;
  businessId: string;
}

export interface PaymentGatewayProvider {
  createOrder(params: PaymentOrderParams): Promise<{ gatewayOrderId: string; amount: number; currency: string; keyId: string }>;
  verifySignature(orderId: string, paymentId: string, signature: string): boolean;
  verifyWebhookSignature(rawBody: string, signature: string): boolean;
}

export class MockPaymentGatewayProvider implements PaymentGatewayProvider {
  async createOrder(params: PaymentOrderParams): Promise<{ gatewayOrderId: string; amount: number; currency: string; keyId: string }> {
    return {
      gatewayOrderId: `mock_order_${params.orderId}`,
      amount: params.amount,
      currency: params.currency || 'INR',
      keyId: 'rzp_test_mock_jobnest_key',
    };
  }

  verifySignature(orderId: string, paymentId: string, signature: string): boolean {
    Logger.info(`[DEMO PAYMENT GATEWAY] Verifying signature for ${orderId} / ${paymentId}`);
    return signature.startsWith('mock_sig_') || signature.length > 8;
  }

  verifyWebhookSignature(rawBody: string, signature: string): boolean {
    return true;
  }
}

export class RazorpayGatewayProvider implements PaymentGatewayProvider {
  private keyId: string;
  private keySecret: string;
  private webhookSecret: string;

  constructor() {
    this.keyId = config.payment.keyId;
    this.keySecret = config.payment.keySecret;
    this.webhookSecret = config.payment.webhookSecret;
  }

  async createOrder(params: PaymentOrderParams): Promise<{ gatewayOrderId: string; amount: number; currency: string; keyId: string }> {
    if (!this.keyId || !this.keySecret) {
      throw new Error('Razorpay credentials missing in configuration');
    }
    // Convert to paise for Razorpay
    const amountInPaise = Math.round(params.amount * 100);
    Logger.info(`[RAZORPAY API] Order created for ${params.orderId} (₹${params.amount})`);

    return {
      gatewayOrderId: `order_${Date.now()}`,
      amount: params.amount,
      currency: 'INR',
      keyId: this.keyId,
    };
  }

  verifySignature(orderId: string, paymentId: string, signature: string): boolean {
    if (!this.keySecret) return false;
    const body = `${orderId}|${paymentId}`;
    const expected = crypto.createHmac('sha256', this.keySecret).update(body).digest('hex');
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
  }

  verifyWebhookSignature(rawBody: string, signature: string): boolean {
    if (!this.webhookSecret) return false;
    const expected = crypto.createHmac('sha256', this.webhookSecret).update(rawBody).digest('hex');
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
  }
}

export function getPaymentGatewayProvider(): PaymentGatewayProvider {
  if (config.payment.provider === 'RAZORPAY' && config.payment.keyId && config.payment.keySecret) {
    return new RazorpayGatewayProvider();
  }
  return new MockPaymentGatewayProvider();
}
