import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { authenticateJwt } from '../../common/auth.middleware.js';
import { requireRole } from '../../common/rbac.guard.js';
import { validateRequest } from '../../common/validation.middleware.js';
import { getPaymentGatewayProvider } from './payment.provider.js';
import { Repository } from '../../database/repository.js';
import crypto from 'crypto';

export const paymentsRouter = Router();
const paymentGateway = getPaymentGatewayProvider();

const createOrderSchema = z.object({
  businessId: z.string(),
  purchaseType: z.enum(['SUBSCRIPTION', 'FEATURED_JOB', 'CREDITS']),
  subtotalAmount: z.number().min(1),
  couponCode: z.string().optional(),
  metadata: z.any().optional(),
});

const verifyPaymentSchema = z.object({
  orderId: z.string(),
  paymentId: z.string(),
  signature: z.string(),
  purchaseType: z.enum(['SUBSCRIPTION', 'FEATURED_JOB', 'CREDITS']),
  planId: z.string().optional(),
  creditsAmount: z.number().optional(),
  jobId: z.string().optional(),
  packageId: z.string().optional(),
});

const processedTransactions = new Set<string>();

// POST /payments/orders - Server-side order creation with GST & Coupons
paymentsRouter.post(
  '/orders',
  authenticateJwt,
  requireRole('OWNER'),
  validateRequest({ body: createOrderSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { businessId, purchaseType, subtotalAmount, couponCode, metadata } = req.body;

      // Validate Coupon
      let discountAmount = 0;
      if (couponCode === 'JOBNEST50') {
        discountAmount = Math.round(subtotalAmount * 0.5);
      } else if (couponCode === 'WELCOME200') {
        discountAmount = Math.min(subtotalAmount, 200);
      }

      const taxableAmount = Math.max(0, subtotalAmount - discountAmount);
      const taxAmount = Math.round(taxableAmount * 0.18 * 100) / 100; // 18% GST
      const totalAmount = taxableAmount + taxAmount;

      const orderId = `ORD_${Date.now()}_${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

      const gatewayOrder = await paymentGateway.createOrder({
        amount: totalAmount,
        currency: 'INR',
        orderId,
        businessId,
      });

      res.status(201).json({
        orderId,
        gatewayOrderId: gatewayOrder.gatewayOrderId,
        keyId: gatewayOrder.keyId,
        subtotalAmount,
        discountAmount,
        taxAmount,
        totalAmount,
        currency: 'INR',
        purchaseType,
        metadata,
      });
    } catch (err) {
      next(err);
    }
  }
);

// POST /payments/verify - Server-side cryptographic signature check & atomic activation
paymentsRouter.post(
  '/verify',
  authenticateJwt,
  requireRole('OWNER'),
  validateRequest({ body: verifyPaymentSchema }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { orderId, paymentId, signature, purchaseType, planId, creditsAmount, jobId } = req.body;

      // Idempotency check: prevent duplicate credit or subscription activation
      if (processedTransactions.has(paymentId)) {
        return res.status(200).json({
          success: true,
          message: 'Payment already processed and activated (idempotent)',
        });
      }

      // Verify signature
      const isValid = paymentGateway.verifySignature(orderId, paymentId, signature);
      if (!isValid) {
        return res.status(400).json({
          statusCode: 400,
          error: 'SignatureVerificationFailed',
          message: 'Invalid gateway payment signature',
        });
      }

      processedTransactions.add(paymentId);

      const business = await Repository.getBusinessByOwnerId(req.user!.id);
      if (!business) {
        return res.status(404).json({ statusCode: 404, message: 'Business not found' });
      }

      // Atomic activation based on purchase type
      if (purchaseType === 'CREDITS' && creditsAmount) {
        await Repository.addCredits(business.id, creditsAmount, `Purchased pack: ${orderId}`);
      } else if (purchaseType === 'SUBSCRIPTION' && planId) {
        await Repository.addCredits(business.id, planId === 'pro' ? 200 : 50, `Subscription bonus credits (${planId})`);
      }

      await Repository.logAudit(req.user!.id, 'PAYMENT_VERIFIED', 'ORDER', orderId, {
        paymentId,
        purchaseType,
      });

      res.status(200).json({
        success: true,
        message: 'Payment verified and service entitlements activated successfully',
        paymentId,
        orderId,
      });
    } catch (err) {
      next(err);
    }
  }
);
