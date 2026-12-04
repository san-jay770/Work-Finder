export type BillingInterval = 'MONTHLY' | 'YEARLY';

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  currency: string; // 'INR'
  activeJobLimit: number; // e.g. 2 for Free, 10 for Starter, 50 for Pro, -1 for unlimited Enterprise
  includedCredits: number;
  features: string[];
  isRecommended?: boolean;
  isActive: boolean;
  suitableFor: string;
}

export type SubscriptionStatusType =
  | 'ACTIVE'
  | 'TRIAL'
  | 'PAST_DUE'
  | 'CANCELLED'
  | 'EXPIRED'
  | 'SUSPENDED';

export interface BusinessSubscription {
  id: string;
  businessId: string;
  planId: string;
  planName: string;
  billingPeriod: BillingInterval;
  startDate: string;
  endDate: string;
  renewalStatus: 'AUTO_RENEW' | 'MANUAL';
  subscriptionStatus: SubscriptionStatusType;
  paymentReference?: string;
  activeJobsCount: number;
  cancelledAt?: string;
}

export type PurchaseType = 'SUBSCRIPTION' | 'FEATURED_JOB' | 'CREDITS';

export interface PromotionPackage {
  id: string;
  name: string;
  durationDays: number;
  price: number;
  badgeLabel: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  price: number;
  bonusCredits: number;
  description: string;
}

export type OrderStatusType = 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';

export interface Order {
  id: string;
  businessId: string;
  purchaseType: PurchaseType;
  itemReference: string; // planId or promoPackageId or creditPackId
  itemName: string;
  unitPrice: number;
  quantity: number;
  amount: number;
  discount: number;
  tax: number;
  totalAmount: number;
  currency: string;
  orderStatus: OrderStatusType;
  couponCode?: string;
  createdAt: string;
}

export type PaymentMethodType = 'UPI' | 'CARD' | 'NETBANKING' | 'WALLET';
export type PaymentStatusType = 'SUCCESS' | 'FAILED' | 'CANCELLED' | 'REFUNDED';

export interface PaymentTransaction {
  id: string;
  orderId: string;
  businessId: string;
  businessName: string;
  purchaseType: PurchaseType;
  itemDescription: string;
  provider: string; // 'DEMO_GATEWAY' | 'RAZORPAY'
  providerReference: string;
  amount: number;
  taxAmount: number;
  currency: string;
  paymentMethod: PaymentMethodType;
  paymentStatus: PaymentStatusType;
  paidAt?: string;
  failureReason?: string;
  createdAt: string;
}

export interface HiringCreditWallet {
  id: string;
  businessId: string;
  availableCredits: number;
  purchasedCredits: number;
  usedCredits: number;
}

export type CreditTransactionType = 'PURCHASE' | 'USAGE' | 'REFUND' | 'BONUS';

export interface CreditLedgerEntry {
  id: string;
  walletId: string;
  transactionType: CreditTransactionType;
  creditChange: number; // + or -
  balanceAfter: number;
  description: string;
  relatedOrderId?: string;
  relatedJobId?: string;
  createdAt: string;
}

export type PromotionStatusType = 'ACTIVE' | 'EXPIRED' | 'CANCELLED';

export interface FeaturedPromotion {
  id: string;
  jobId: string;
  jobTitle: string;
  businessId: string;
  packageId: string;
  packageName: string;
  startDate: string;
  endDate: string;
  promotionStatus: PromotionStatusType;
  pricePaid: number;
  paymentReference: string;
}

export type InvoiceStatusType = 'PAID' | 'REFUNDED' | 'VOID';

export interface Invoice {
  id: string;
  businessId: string;
  businessName: string;
  transactionId: string;
  invoiceNumber: string;
  invoiceStatus: InvoiceStatusType;
  subtotal: number;
  tax: number;
  total: number;
  billingAddress: string;
  city: string;
  state: string;
  pincode: string;
  gstin?: string;
  issuedAt: string;
  items: {
    description: string;
    amount: number;
  }[];
}

export type RefundStatusType =
  | 'NOT_REQUESTED'
  | 'UNDER_REVIEW'
  | 'APPROVED'
  | 'REJECTED'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'FAILED';

export interface RefundRequest {
  id: string;
  transactionId: string;
  orderId: string;
  businessId: string;
  businessName: string;
  refundAmount: number;
  refundReason: string;
  refundStatus: RefundStatusType;
  providerRefundReference?: string;
  reviewedBy?: string;
  reviewNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export type DiscountType = 'PERCENTAGE' | 'FIXED';

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: DiscountType;
  discountValue: number; // e.g. 20 for 20% or 200 for ₹200
  maximumDiscount?: number;
  minimumPurchase: number;
  usageLimit: number;
  usedCount: number;
  perBusinessLimit: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
  applicableTypes: PurchaseType[];
}

export interface BillingDetails {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstin?: string;
}
