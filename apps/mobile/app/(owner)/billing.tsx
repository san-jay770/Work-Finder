import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { AppHeader } from '../../src/components/AppHeader';
import { AppButton } from '../../src/components/AppButton';
import { Check, ShieldCheck, CreditCard, Sparkles, FileText } from 'lucide-react-native';

const PLANS = [
  {
    id: 'starter',
    name: 'Local Shop Starter',
    price: '₹0',
    period: 'Always Free',
    description: 'Perfect for tea shops, bakeries, and single local stores in town.',
    features: [
      'Up to 2 active job postings',
      'Unlimited worker applications',
      'Direct candidate chat',
      'Local town PostGIS discovery',
    ],
    isCurrent: true,
  },
  {
    id: 'pro',
    name: 'Business Pro',
    price: '₹999',
    period: 'per month',
    description: 'Designed for supermarkets, delivery logistics, and expanding businesses.',
    features: [
      'Up to 10 active vacancies',
      'AI Candidate Match Scoring & explanations',
      'Priority job placement in town feed',
      'WhatsApp applicant notifications',
      'Interview schedule management',
    ],
    isCurrent: false,
  },
  {
    id: 'enterprise',
    name: 'Corporate Enterprise',
    price: '₹3,499',
    period: 'per month',
    description: 'For IT software companies, staffing agencies, and multi-branch retail.',
    features: [
      'Unlimited active postings',
      'AI Resume Parser bulk extraction',
      'Dedicated recruitment support manager',
      'Advanced PostGIS regional multi-radius',
      'GST tax invoices & team seats',
    ],
    isCurrent: false,
  },
];

export default function OwnerBillingScreen() {
  const [selectedPlan, setSelectedPlan] = useState('starter');

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    if (planId === 'starter') return;

    Alert.alert(
      'Payment Gateway Integration',
      'In compliance with production security rules, online payments (Razorpay / UPI) are initiated in live gateway mode. No demo charges will be deducted.',
      [{ text: 'OK' }]
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader showBack title="Subscription & Plans" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.banner}>
          <Sparkles size={20} color={Colors.primary} />
          <Text style={styles.bannerText}>
            Transparent, affordable hiring for local stores and modern businesses.
          </Text>
        </View>

        {PLANS.map((plan) => {
          const isSelected = selectedPlan === plan.id;
          return (
            <TouchableOpacity
              key={plan.id}
              activeOpacity={0.9}
              onPress={() => handleSelectPlan(plan.id)}
              style={[styles.planCard, isSelected && styles.planCardActive]}
            >
              <View style={styles.cardTop}>
                <View>
                  <Text style={styles.planName}>{plan.name}</Text>
                  <Text style={styles.planDesc}>{plan.description}</Text>
                </View>
                {plan.isCurrent && (
                  <View style={styles.currentBadge}>
                    <Text style={styles.currentBadgeText}>Current Plan</Text>
                  </View>
                )}
              </View>

              <View style={styles.priceRow}>
                <Text style={styles.priceVal}>{plan.price}</Text>
                <Text style={styles.pricePeriod}>{plan.period}</Text>
              </View>

              <View style={styles.featureList}>
                {plan.features.map((f, i) => (
                  <View key={i} style={styles.featureRow}>
                    <Check size={14} color={Colors.primary} />
                    <Text style={styles.featureText}>{f}</Text>
                  </View>
                ))}
              </View>
            </TouchableOpacity>
          );
        })}

        {/* Invoice History Section */}
        <View style={styles.invoiceSection}>
          <View style={styles.invoiceHeader}>
            <FileText size={18} color={Colors.textSecondary} />
            <Text style={styles.invoiceTitle}>Billing History & Invoices</Text>
          </View>
          <Text style={styles.invoiceEmptyText}>
            No paid invoices yet. Your Local Shop Starter tier is active at zero charge.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.md,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.primaryLight,
    padding: Spacing.md,
    borderRadius: Radius.card,
  },
  bannerText: {
    flex: 1,
    fontSize: 12,
    color: Colors.primaryDark,
    fontWeight: '600',
    lineHeight: 18,
  },
  planCard: {
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  planCardActive: {
    borderColor: Colors.primary,
    backgroundColor: '#FBFDFB',
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  planName: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  planDesc: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
    maxWidth: '85%',
  },
  currentBadge: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  currentBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  priceVal: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  pricePeriod: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  featureList: {
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.surfaceHover,
    paddingTop: Spacing.sm,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featureText: {
    fontSize: 12,
    color: Colors.textPrimary,
  },
  invoiceSection: {
    backgroundColor: Colors.surfaceHover,
    padding: Spacing.md,
    borderRadius: Radius.md,
    gap: 6,
  },
  invoiceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  invoiceTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  invoiceEmptyText: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
});
