import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { AppHeader } from '../../src/components/AppHeader';
import {
  TrendingUp,
  Eye,
  Users,
  Calendar,
  CheckCircle2,
  Clock,
  BarChart2,
} from 'lucide-react-native';

export default function OwnerAnalyticsScreen() {
  return (
    <View style={styles.container}>
      <AppHeader showBack title="Hiring Analytics" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* KPI Grid */}
        <View style={styles.kpiGrid}>
          <View style={styles.kpiCard}>
            <View style={styles.kpiIconWrap}>
              <Eye size={18} color={Colors.primary} />
            </View>
            <Text style={styles.kpiVal}>1,240</Text>
            <Text style={styles.kpiLabel}>Total Job Impressions</Text>
          </View>

          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconWrap, { backgroundColor: '#E0F2FE' }]}>
              <Users size={18} color="#0284C7" />
            </View>
            <Text style={[styles.kpiVal, { color: '#0284C7' }]}>34</Text>
            <Text style={styles.kpiLabel}>Candidates Applied</Text>
          </View>

          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconWrap, { backgroundColor: '#FEF3C7' }]}>
              <Calendar size={18} color="#D97706" />
            </View>
            <Text style={[styles.kpiVal, { color: '#D97706' }]}>12</Text>
            <Text style={styles.kpiLabel}>Interviews Held</Text>
          </View>

          <View style={styles.kpiCard}>
            <View style={styles.kpiIconWrap}>
              <Clock size={18} color={Colors.primaryDark} />
            </View>
            <Text style={[styles.kpiVal, { color: Colors.primaryDark }]}>3.2 Days</Text>
            <Text style={styles.kpiLabel}>Avg Time-to-Fill</Text>
          </View>
        </View>

        {/* Funnel Conversion Rates */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Application Funnel Performance</Text>

          <View style={styles.funnelItem}>
            <View style={styles.funnelRow}>
              <Text style={styles.funnelStage}>Views to Applications</Text>
              <Text style={styles.funnelPercent}>2.7%</Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: '27%', backgroundColor: Colors.primary }]} />
            </View>
          </View>

          <View style={styles.funnelItem}>
            <View style={styles.funnelRow}>
              <Text style={styles.funnelStage}>Application Shortlist Rate</Text>
              <Text style={styles.funnelPercent}>35.2%</Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: '35%', backgroundColor: '#0284C7' }]} />
            </View>
          </View>

          <View style={styles.funnelItem}>
            <View style={styles.funnelRow}>
              <Text style={styles.funnelStage}>Interview Acceptance Rate</Text>
              <Text style={styles.funnelPercent}>88.0%</Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: '88%', backgroundColor: '#10B981' }]} />
            </View>
          </View>
        </View>

        {/* Local Performance Note */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Local Market Insight (Rasipuram)</Text>
          <Text style={styles.infoText}>
            Evening shift vacancies (5 PM – 10 PM) attract 3.4x more college student applicants than morning slots. Your ₹350/day offer is highly competitive for the local market.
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
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  kpiCard: {
    width: '48%',
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.md,
    gap: 4,
  },
  kpiIconWrap: {
    width: 36,
    height: 36,
    borderRadius: Radius.sm,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  kpiVal: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  kpiLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  card: {
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  cardTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  funnelItem: {
    gap: 6,
  },
  funnelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  funnelStage: {
    fontSize: 12,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  funnelPercent: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  track: {
    height: 6,
    backgroundColor: Colors.surfaceHover,
    borderRadius: 3,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
  infoCard: {
    backgroundColor: Colors.surfaceHover,
    borderRadius: Radius.card,
    padding: Spacing.md,
    gap: 4,
  },
  infoTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  infoText: {
    fontSize: 11,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
});
