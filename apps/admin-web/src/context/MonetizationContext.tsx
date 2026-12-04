import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  SubscriptionPlan,
  BusinessSubscription,
  PromotionPackage,
  CreditPackage,
  Order,
  PaymentTransaction,
  HiringCreditWallet,
  CreditLedgerEntry,
  FeaturedPromotion,
  Invoice,
  RefundRequest,
  Coupon,
  BillingDetails,
  PurchaseType,
  PaymentMethodType,
  PaymentStatusType,
  BillingInterval,
} from '../types/monetization';
import {
  SEED_SUBSCRIPTION_PLANS,
  SEED_PROMOTION_PACKAGES,
  SEED_CREDIT_PACKAGES,
  SEED_COUPONS,
  DEFAULT_BILLING_DETAILS,
  INITIAL_BUSINESS_SUBSCRIPTION,
  INITIAL_CREDIT_WALLET,
  SEED_CREDIT_LEDGER,
  SEED_TRANSACTIONS,
  SEED_INVOICES,
  SEED_PROMOTED_JOBS,
} from '../data/monetizationMockData';
import { PaymentProvider, MockPaymentProvider } from '../services/paymentProvider';
import { useJobs } from './JobContext';
import { useAuth } from './AuthContext';

interface MonetizationContextType {
  // Plans & Subscription
  plans: SubscriptionPlan[];
  subscription: BusinessSubscription;
  promotionPackages: PromotionPackage[];
  creditPackages: CreditPackage[];
  promotions: FeaturedPromotion[];

  // Credit Wallet & Ledger
  creditWallet: HiringCreditWallet;
  creditLedger: CreditLedgerEntry[];

  // Billing, Invoices & Transactions
  transactions: PaymentTransaction[];
  invoices: Invoice[];
  coupons: Coupon[];
  billingDetails: BillingDetails;
  refundRequests: RefundRequest[];

  // Checkout State
  activeOrder: Order | null;
  activeCoupon: Coupon | null;
  isProcessingPayment: boolean;
  lastPaymentResult: { transaction: PaymentTransaction; order: Order } | null;

  // Entitlement Service
  canPublishJob: (currentActiveCount?: number) => { allowed: boolean; reason?: string; limit: number };
  getActiveJobLimit: () => number;
  getRemainingJobSlots: (currentActiveCount?: number) => number;
  isJobFeatured: (jobId: string) => boolean;
  hasFeature: (featureName: string) => boolean;

  // Actions
  initiateCheckout: (
    purchaseType: PurchaseType,
    itemReference: string,
    itemName: string,
    unitPrice: number,
    quantity?: number
  ) => Promise<Order>;
  applyCoupon: (code: string) => { success: boolean; message: string; discount?: number };
  removeCoupon: () => void;
  processPayment: (
    outcome: PaymentStatusType,
    paymentMethod: PaymentMethodType
  ) => Promise<{ success: boolean; transaction: PaymentTransaction }>;
  cancelSubscription: () => void;
  changeSubscriptionPlan: (planId: string, billingPeriod: BillingInterval) => void;
  promoteJobWithPackage: (jobId: string, jobTitle: string, packageId: string) => Promise<boolean>;
  promoteJobWithCredits: (jobId: string, jobTitle: string, creditCost: number, durationDays: number) => { success: boolean; error?: string };
  useCredits: (amount: number, description: string, relatedJobId?: string) => { success: boolean; error?: string };
  requestRefund: (transactionId: string, reason: string) => { success: boolean; message: string };
  updateBillingDetails: (details: Partial<BillingDetails>) => void;

  // Admin Management
  adminUpdatePlan: (id: string, updates: Partial<SubscriptionPlan>) => void;
  adminCreatePlan: (plan: Partial<SubscriptionPlan>) => void;
  adminTogglePlanStatus: (id: string) => void;
  adminReviewRefund: (refundId: string, approve: boolean, notes?: string) => void;
  adminCreateCoupon: (coupon: Partial<Coupon>) => void;
  adminToggleCouponStatus: (id: string) => void;
}

const MonetizationContext = createContext<MonetizationContextType | undefined>(undefined);

const SUB_KEY = 'jobnest_business_subscription_v1';
const WALLET_KEY = 'jobnest_credit_wallet_v1';
const LEDGER_KEY = 'jobnest_credit_ledger_v1';
const PROMO_KEY = 'jobnest_promotions_v1';
const TXN_KEY = 'jobnest_transactions_v1';
const INV_KEY = 'jobnest_invoices_v1';
const BILLING_KEY = 'jobnest_billing_details_v1';
const PLANS_KEY = 'jobnest_plans_v1';
const COUPONS_KEY = 'jobnest_coupons_v1';

export const MonetizationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const paymentProvider: PaymentProvider = useMemo(() => new MockPaymentProvider(), []);

  // 1. Subscription Plans (Admin editable)
  const [plans, setPlans] = useState<SubscriptionPlan[]>(() => {
    try {
      const stored = localStorage.getItem(PLANS_KEY);
      if (stored) return JSON.parse(stored);
    } catch {}
    return SEED_SUBSCRIPTION_PLANS;
  });

  // 2. Current Business Subscription
  const [subscription, setSubscription] = useState<BusinessSubscription>(() => {
    try {
      const stored = localStorage.getItem(SUB_KEY);
      if (stored) return JSON.parse(stored);
    } catch {}
    return INITIAL_BUSINESS_SUBSCRIPTION;
  });

  // 3. Credit Wallet
  const [creditWallet, setCreditWallet] = useState<HiringCreditWallet>(() => {
    try {
      const stored = localStorage.getItem(WALLET_KEY);
      if (stored) return JSON.parse(stored);
    } catch {}
    return INITIAL_CREDIT_WALLET;
  });

  // 4. Credit Ledger
  const [creditLedger, setCreditLedger] = useState<CreditLedgerEntry[]>(() => {
    try {
      const stored = localStorage.getItem(LEDGER_KEY);
      if (stored) return JSON.parse(stored);
    } catch {}
    return SEED_CREDIT_LEDGER;
  });

  // 5. Featured Promotions
  const [promotions, setPromotions] = useState<FeaturedPromotion[]>(() => {
    try {
      const stored = localStorage.getItem(PROMO_KEY);
      if (stored) return JSON.parse(stored);
    } catch {}
    return SEED_PROMOTED_JOBS;
  });

  // 6. Transactions
  const [transactions, setTransactions] = useState<PaymentTransaction[]>(() => {
    try {
      const stored = localStorage.getItem(TXN_KEY);
      if (stored) return JSON.parse(stored);
    } catch {}
    return SEED_TRANSACTIONS;
  });

  // 7. Invoices
  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    try {
      const stored = localStorage.getItem(INV_KEY);
      if (stored) return JSON.parse(stored);
    } catch {}
    return SEED_INVOICES;
  });

  // 8. Coupons
  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    try {
      const stored = localStorage.getItem(COUPONS_KEY);
      if (stored) return JSON.parse(stored);
    } catch {}
    return SEED_COUPONS;
  });

  // 9. Billing Details
  const [billingDetails, setBillingDetails] = useState<BillingDetails>(() => {
    try {
      const stored = localStorage.getItem(BILLING_KEY);
      if (stored) return JSON.parse(stored);
    } catch {}
    return DEFAULT_BILLING_DETAILS;
  });

  // 10. Refund Requests
  const [refundRequests, setRefundRequests] = useState<RefundRequest[]>([
    {
      id: 'ref_req_1',
      transactionId: 'txn_99103',
      orderId: 'ord_demo_103',
      businessId: 'biz_annapoorna',
      businessName: 'Annapoorna Hospitality Group',
      refundAmount: 588.82,
      refundReason: 'Accidentally purchased duplicate credits pack.',
      refundStatus: 'UNDER_REVIEW',
      createdAt: '2026-11-21 11:00',
      updatedAt: '2026-11-21 11:00',
    },
  ]);

  // Checkout states
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [lastPaymentResult, setLastPaymentResult] = useState<{
    transaction: PaymentTransaction;
    order: Order;
  } | null>(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem(PLANS_KEY, JSON.stringify(plans));
  }, [plans]);

  useEffect(() => {
    localStorage.setItem(SUB_KEY, JSON.stringify(subscription));
  }, [subscription]);

  useEffect(() => {
    localStorage.setItem(WALLET_KEY, JSON.stringify(creditWallet));
  }, [creditWallet]);

  useEffect(() => {
    localStorage.setItem(LEDGER_KEY, JSON.stringify(creditLedger));
  }, [creditLedger]);

  useEffect(() => {
    localStorage.setItem(PROMO_KEY, JSON.stringify(promotions));
  }, [promotions]);

  useEffect(() => {
    localStorage.setItem(TXN_KEY, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(INV_KEY, JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem(COUPONS_KEY, JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem(BILLING_KEY, JSON.stringify(billingDetails));
  }, [billingDetails]);

  // Entitlement Checkers
  const currentPlan = useMemo(() => {
    return plans.find((p) => p.id === subscription.planId) || plans[0];
  }, [plans, subscription.planId]);

  const getActiveJobLimit = useCallback((): number => {
    return currentPlan.activeJobLimit;
  }, [currentPlan]);

  const getRemainingJobSlots = useCallback(
    (currentActiveCount: number = 4): number => {
      const limit = getActiveJobLimit();
      if (limit === -1) return 999; // Unlimited
      return Math.max(0, limit - currentActiveCount);
    },
    [getActiveJobLimit]
  );

  const canPublishJob = useCallback(
    (currentActiveCount: number = 4): { allowed: boolean; reason?: string; limit: number } => {
      const limit = getActiveJobLimit();
      if (limit === -1) return { allowed: true, limit };

      if (currentActiveCount >= limit) {
        return {
          allowed: false,
          reason: `Active job quota reached for ${currentPlan.name} plan (${currentActiveCount}/${limit} slots used). Please upgrade your plan or close an inactive job to publish.`,
          limit,
        };
      }
      return { allowed: true, limit };
    },
    [getActiveJobLimit, currentPlan.name]
  );

  const isJobFeatured = useCallback(
    (jobId: string): boolean => {
      return promotions.some((p) => p.jobId === jobId && p.promotionStatus === 'ACTIVE');
    },
    [promotions]
  );

  const hasFeature = useCallback(
    (featureName: string): boolean => {
      return currentPlan.features.some((f) => f.toLowerCase().includes(featureName.toLowerCase()));
    },
    [currentPlan]
  );

  // Checkout and Order Creation
  const initiateCheckout = async (
    purchaseType: PurchaseType,
    itemReference: string,
    itemName: string,
    unitPrice: number,
    quantity: number = 1
  ): Promise<Order> => {
    setActiveCoupon(null);
    const order = await paymentProvider.createCheckoutOrder({
      businessId: subscription.businessId,
      businessName: billingDetails.businessName,
      purchaseType,
      itemReference,
      itemName,
      unitPrice,
      quantity,
      discount: 0,
      taxPercent: 18,
    });
    setActiveOrder(order);
    return order;
  };

  const applyCoupon = (code: string) => {
    if (!activeOrder) return { success: false, message: 'No active checkout found.' };

    const c = coupons.find((cp) => cp.code.toUpperCase() === code.trim().toUpperCase() && cp.isActive);
    if (!c) {
      return { success: false, message: 'Invalid or expired coupon code.' };
    }

    if (activeOrder.amount < c.minimumPurchase) {
      return {
        success: false,
        message: `Minimum purchase of ₹${c.minimumPurchase} required for this coupon.`,
      };
    }

    let discount = 0;
    if (c.discountType === 'PERCENTAGE') {
      discount = (activeOrder.amount * c.discountValue) / 100;
      if (c.maximumDiscount && discount > c.maximumDiscount) {
        discount = c.maximumDiscount;
      }
    } else {
      discount = c.discountValue;
    }
    discount = Math.round(discount * 100) / 100;

    const taxableAmount = Math.max(0, activeOrder.amount - discount);
    const tax = Math.round(taxableAmount * 0.18 * 100) / 100;
    const totalAmount = Math.round((taxableAmount + tax) * 100) / 100;

    const updatedOrder: Order = {
      ...activeOrder,
      discount,
      tax,
      totalAmount,
      couponCode: c.code,
    };

    setActiveCoupon(c);
    setActiveOrder(updatedOrder);

    return {
      success: true,
      message: `Coupon "${c.code}" applied! You saved ₹${discount}.`,
      discount,
    };
  };

  const removeCoupon = () => {
    if (!activeOrder) return;
    const taxableAmount = activeOrder.amount;
    const tax = Math.round(taxableAmount * 0.18 * 100) / 100;
    const totalAmount = Math.round((taxableAmount + tax) * 100) / 100;

    setActiveCoupon(null);
    setActiveOrder({
      ...activeOrder,
      discount: 0,
      tax,
      totalAmount,
      couponCode: undefined,
    });
  };

  // Payment Execution & Entitlement Application
  const processPayment = async (
    outcome: PaymentStatusType,
    paymentMethod: PaymentMethodType
  ): Promise<{ success: boolean; transaction: PaymentTransaction }> => {
    if (!activeOrder) {
      throw new Error('No active order to process.');
    }

    setIsProcessingPayment(true);
    try {
      const txn = await paymentProvider.verifyPayment(
        activeOrder,
        outcome,
        paymentMethod,
        billingDetails.businessName
      );

      // Record transaction
      setTransactions((prev) => [txn, ...prev]);

      if (outcome === 'SUCCESS') {
        // Generate Invoice
        const invNumber = `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
        const newInvoice: Invoice = {
          id: `inv_${Date.now()}`,
          businessId: activeOrder.businessId,
          businessName: billingDetails.businessName,
          transactionId: txn.id,
          invoiceNumber: invNumber,
          invoiceStatus: 'PAID',
          subtotal: activeOrder.amount,
          tax: activeOrder.tax,
          total: activeOrder.totalAmount,
          billingAddress: billingDetails.address,
          city: billingDetails.city,
          state: billingDetails.state,
          pincode: billingDetails.pincode,
          gstin: billingDetails.gstin,
          issuedAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
          items: [
            {
              description: activeOrder.itemName,
              amount: activeOrder.amount,
            },
          ],
        };
        setInvoices((prev) => [newInvoice, ...prev]);

        // APPLY ENTITLEMENTS BASED ON PURCHASE TYPE
        if (activeOrder.purchaseType === 'SUBSCRIPTION') {
          const targetPlan = plans.find((p) => p.id === activeOrder.itemReference);
          const isYearly = activeOrder.itemName.toLowerCase().includes('year');
          const now = new Date();
          const nextDate = new Date();
          if (isYearly) nextDate.setFullYear(now.getFullYear() + 1);
          else nextDate.setMonth(now.getMonth() + 1);

          setSubscription((prev) => ({
            ...prev,
            planId: targetPlan?.id || 'plan_starter',
            planName: targetPlan?.name || 'Starter',
            billingPeriod: isYearly ? 'YEARLY' : 'MONTHLY',
            startDate: now.toISOString().slice(0, 10),
            endDate: nextDate.toISOString().slice(0, 10),
            subscriptionStatus: 'ACTIVE',
            paymentReference: txn.providerReference,
          }));

          // If plan has included credits, grant them
          if (targetPlan && targetPlan.includedCredits > 0) {
            setCreditWallet((prev) => ({
              ...prev,
              availableCredits: prev.availableCredits + targetPlan.includedCredits,
              purchasedCredits: prev.purchasedCredits + targetPlan.includedCredits,
            }));
            setCreditLedger((prev) => [
              {
                id: `cledg_${Date.now()}`,
                walletId: creditWallet.id,
                transactionType: 'PURCHASE',
                creditChange: targetPlan.includedCredits,
                balanceAfter: creditWallet.availableCredits + targetPlan.includedCredits,
                description: `Included credits with ${targetPlan.name} Plan`,
                createdAt: new Date().toISOString().slice(0, 16),
              },
              ...prev,
            ]);
          }
        } else if (activeOrder.purchaseType === 'CREDITS') {
          const creditPack = SEED_CREDIT_PACKAGES.find((c) => c.id === activeOrder.itemReference);
          const totalCreditsAdded = (creditPack?.credits || 50) + (creditPack?.bonusCredits || 0);

          setCreditWallet((prev) => ({
            ...prev,
            availableCredits: prev.availableCredits + totalCreditsAdded,
            purchasedCredits: prev.purchasedCredits + totalCreditsAdded,
          }));

          setCreditLedger((prev) => [
            {
              id: `cledg_${Date.now()}`,
              walletId: creditWallet.id,
              transactionType: 'PURCHASE',
              creditChange: totalCreditsAdded,
              balanceAfter: creditWallet.availableCredits + totalCreditsAdded,
              description: `Purchased ${creditPack?.name || 'Credit Pack'} (+${creditPack?.bonusCredits || 0} Bonus)`,
              relatedOrderId: activeOrder.id,
              createdAt: new Date().toISOString().slice(0, 16),
            },
            ...prev,
          ]);
        } else if (activeOrder.purchaseType === 'FEATURED_JOB') {
          const promoPack = SEED_PROMOTION_PACKAGES.find((p) => p.id === activeOrder.itemReference);
          const duration = promoPack?.durationDays || 7;
          const start = new Date();
          const end = new Date();
          end.setDate(start.getDate() + duration);

          setPromotions((prev) => [
            {
              id: `fprom_${Date.now()}`,
              jobId: 'job_pt_1',
              jobTitle: activeOrder.itemName.split('for ')[1] || 'Promoted Vacancy',
              businessId: subscription.businessId,
              packageId: promoPack?.id || 'promo_standard',
              packageName: promoPack?.name || 'Standard Boost',
              startDate: start.toISOString().slice(0, 10),
              endDate: end.toISOString().slice(0, 10),
              promotionStatus: 'ACTIVE',
              pricePaid: activeOrder.totalAmount,
              paymentReference: txn.providerReference,
            },
            ...prev,
          ]);
        }
      }

      setLastPaymentResult({ transaction: txn, order: activeOrder });
      return { success: outcome === 'SUCCESS', transaction: txn };
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const cancelSubscription = () => {
    setSubscription((prev) => ({
      ...prev,
      subscriptionStatus: 'CANCELLED',
      renewalStatus: 'MANUAL',
      cancelledAt: new Date().toISOString().slice(0, 10),
    }));
  };

  const changeSubscriptionPlan = (planId: string, billingPeriod: BillingInterval) => {
    const targetPlan = plans.find((p) => p.id === planId) || plans[0];
    const now = new Date();
    const nextDate = new Date();
    if (billingPeriod === 'YEARLY') nextDate.setFullYear(now.getFullYear() + 1);
    else nextDate.setMonth(now.getMonth() + 1);

    setSubscription((prev) => ({
      ...prev,
      planId: targetPlan.id,
      planName: targetPlan.name,
      billingPeriod,
      startDate: now.toISOString().slice(0, 10),
      endDate: nextDate.toISOString().slice(0, 10),
      subscriptionStatus: 'ACTIVE',
    }));
  };

  const promoteJobWithPackage = async (
    jobId: string,
    jobTitle: string,
    packageId: string
  ): Promise<boolean> => {
    const pkg = SEED_PROMOTION_PACKAGES.find((p) => p.id === packageId) || SEED_PROMOTION_PACKAGES[0];
    await initiateCheckout('FEATURED_JOB', pkg.id, `${pkg.name} for ${jobTitle}`, pkg.price);
    return true;
  };

  const promoteJobWithCredits = (
    jobId: string,
    jobTitle: string,
    creditCost: number,
    durationDays: number
  ): { success: boolean; error?: string } => {
    if (creditWallet.availableCredits < creditCost) {
      return {
        success: false,
        error: `Insufficient credits. You need ${creditCost} credits, but only have ${creditWallet.availableCredits} available.`,
      };
    }

    // Deduct credits atomically
    setCreditWallet((prev) => ({
      ...prev,
      availableCredits: prev.availableCredits - creditCost,
      usedCredits: prev.usedCredits + creditCost,
    }));

    setCreditLedger((prev) => [
      {
        id: `cledg_${Date.now()}`,
        walletId: creditWallet.id,
        transactionType: 'USAGE',
        creditChange: -creditCost,
        balanceAfter: creditWallet.availableCredits - creditCost,
        description: `${durationDays}-Day Job Promotion for "${jobTitle}"`,
        relatedJobId: jobId,
        createdAt: new Date().toISOString().slice(0, 16),
      },
      ...prev,
    ]);

    const start = new Date();
    const end = new Date();
    end.setDate(start.getDate() + durationDays);

    setPromotions((prev) => [
      {
        id: `fprom_${Date.now()}`,
        jobId,
        jobTitle,
        businessId: subscription.businessId,
        packageId: 'credits_promoted',
        packageName: `${durationDays} Days Credit Boost`,
        startDate: start.toISOString().slice(0, 10),
        endDate: end.toISOString().slice(0, 10),
        promotionStatus: 'ACTIVE',
        pricePaid: 0,
        paymentReference: `CREDITS_${creditCost}`,
      },
      ...prev,
    ]);

    return { success: true };
  };

  const useCredits = (
    amount: number,
    description: string,
    relatedJobId?: string
  ): { success: boolean; error?: string } => {
    if (creditWallet.availableCredits < amount) {
      return {
        success: false,
        error: `Insufficient credits. Required: ${amount}, Available: ${creditWallet.availableCredits}`,
      };
    }

    setCreditWallet((prev) => ({
      ...prev,
      availableCredits: prev.availableCredits - amount,
      usedCredits: prev.usedCredits + amount,
    }));

    setCreditLedger((prev) => [
      {
        id: `cledg_${Date.now()}`,
        walletId: creditWallet.id,
        transactionType: 'USAGE',
        creditChange: -amount,
        balanceAfter: creditWallet.availableCredits - amount,
        description,
        relatedJobId,
        createdAt: new Date().toISOString().slice(0, 16),
      },
      ...prev,
    ]);

    return { success: true };
  };

  const requestRefund = (transactionId: string, reason: string): { success: boolean; message: string } => {
    const txn = transactions.find((t) => t.id === transactionId);
    if (!txn) return { success: false, message: 'Transaction record not found.' };

    const newReq: RefundRequest = {
      id: `ref_req_${Date.now()}`,
      transactionId,
      orderId: txn.orderId,
      businessId: txn.businessId,
      businessName: txn.businessName,
      refundAmount: txn.amount,
      refundReason: reason,
      refundStatus: 'UNDER_REVIEW',
      createdAt: new Date().toISOString().slice(0, 16),
      updatedAt: new Date().toISOString().slice(0, 16),
    };

    setRefundRequests((prev) => [newReq, ...prev]);
    return {
      success: true,
      message: 'Refund request submitted for administrative compliance review.',
    };
  };

  const updateBillingDetails = (details: Partial<BillingDetails>) => {
    setBillingDetails((prev) => ({ ...prev, ...details }));
  };

  // Admin Methods
  const adminUpdatePlan = (id: string, updates: Partial<SubscriptionPlan>) => {
    setPlans((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  };

  const adminCreatePlan = (plan: Partial<SubscriptionPlan>) => {
    const newPlan: SubscriptionPlan = {
      id: `plan_${Date.now()}`,
      name: plan.name || 'New Plan',
      description: plan.description || 'Custom employer subscription package',
      monthlyPrice: plan.monthlyPrice || 999,
      yearlyPrice: plan.yearlyPrice || 9999,
      currency: 'INR',
      activeJobLimit: plan.activeJobLimit || 20,
      includedCredits: plan.includedCredits || 50,
      features: plan.features || ['Active Job Listings', 'Standard Support'],
      isActive: true,
      suitableFor: plan.suitableFor || 'Growing businesses',
    };
    setPlans((prev) => [...prev, newPlan]);
  };

  const adminTogglePlanStatus = (id: string) => {
    setPlans((prev) => prev.map((p) => (p.id === id ? { ...p, isActive: !p.isActive } : p)));
  };

  const adminReviewRefund = (refundId: string, approve: boolean, notes?: string) => {
    setRefundRequests((prev) =>
      prev.map((r) => {
        if (r.id === refundId) {
          return {
            ...r,
            refundStatus: approve ? 'APPROVED' : 'REJECTED',
            reviewNotes: notes,
            updatedAt: new Date().toISOString().slice(0, 16),
          };
        }
        return r;
      })
    );
  };

  const adminCreateCoupon = (coupon: Partial<Coupon>) => {
    const newCoup: Coupon = {
      id: `coup_${Date.now()}`,
      code: (coupon.code || 'SAVE10').toUpperCase().trim(),
      description: coupon.description || 'Promotional discount',
      discountType: coupon.discountType || 'PERCENTAGE',
      discountValue: coupon.discountValue || 10,
      maximumDiscount: coupon.maximumDiscount,
      minimumPurchase: coupon.minimumPurchase || 199,
      usageLimit: coupon.usageLimit || 1000,
      usedCount: 0,
      perBusinessLimit: 1,
      startDate: coupon.startDate || '2026-01-01',
      endDate: coupon.endDate || '2026-12-31',
      isActive: true,
      applicableTypes: coupon.applicableTypes || ['SUBSCRIPTION', 'FEATURED_JOB', 'CREDITS'],
    };
    setCoupons((prev) => [newCoup, ...prev]);
  };

  const adminToggleCouponStatus = (id: string) => {
    setCoupons((prev) => prev.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c)));
  };

  return (
    <MonetizationContext.Provider
      value={{
        plans,
        subscription,
        promotionPackages: SEED_PROMOTION_PACKAGES,
        creditPackages: SEED_CREDIT_PACKAGES,
        promotions,
        creditWallet,
        creditLedger,
        transactions,
        invoices,
        coupons,
        billingDetails,
        refundRequests,
        activeOrder,
        activeCoupon,
        isProcessingPayment,
        lastPaymentResult,
        canPublishJob,
        getActiveJobLimit,
        getRemainingJobSlots,
        isJobFeatured,
        hasFeature,
        initiateCheckout,
        applyCoupon,
        removeCoupon,
        processPayment,
        cancelSubscription,
        changeSubscriptionPlan,
        promoteJobWithPackage,
        promoteJobWithCredits,
        useCredits,
        requestRefund,
        updateBillingDetails,
        adminUpdatePlan,
        adminCreatePlan,
        adminTogglePlanStatus,
        adminReviewRefund,
        adminCreateCoupon,
        adminToggleCouponStatus,
      }}
    >
      {children}
    </MonetizationContext.Provider>
  );
};

export const useMonetization = (): MonetizationContextType => {
  const context = useContext(MonetizationContext);
  if (!context) {
    throw new Error('useMonetization must be used within a MonetizationProvider');
  }
  return context;
};
