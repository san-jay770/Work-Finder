import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import { VerificationBadge } from '../../src/components/VerificationBadge';
import {
  Store,
  PlusCircle,
  Users,
  Briefcase,
  Calendar,
  TrendingUp,
  BarChart3,
  CreditCard,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react-native';

export default function OwnerDashboardScreen() {
  const router = useRouter();
  const { currentBusiness, jobs, applications, interviews } = useAppStore();

  const activeJobs = jobs.filter((j) => j.status === 'ACTIVE');
  const totalApplicants = applications.length;
  const shortlistedCount = applications.filter((a) => a.status === 'SHORTLISTED').length;
  const scheduledInterviews = interviews.filter((i) => i.status === 'SCHEDULED').length;

  return (
    <View style={styles.container}>
      <AppHeader />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Business Identity Banner */}
        <View style={styles.businessBanner}>
          <View style={styles.businessMeta}>
            <View style={styles.storeIconWrap}>
              <Store size={22} color={Colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.bizNameRow}>
                <Text style={styles.bizName}>{currentBusiness?.name || 'Murugan Tea Stall'}</Text>
                <VerificationBadge size="sm" />
              </View>
              <Text style={styles.bizLocation}>
                {currentBusiness?.address || 'Rasipuram, Namakkal'}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.profileBtn}
            onPress={() => router.push('/(owner)/profile')}
          >
            <Text style={styles.profileBtnText}>Shop Profile</Text>
            <ChevronRight size={14} color={Colors.primaryDark} />
          </TouchableOpacity>
        </View>

        {/* Quick Action Bar: Post Job CTA */}
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={() => router.push('/(owner)/post-job')}
          style={styles.postJobBanner}
        >
          <View style={styles.postJobLeft}>
            <View style={styles.plusCircleBox}>
              <PlusCircle size={22} color="#FFF" />
            </View>
            <View>
              <Text style={styles.postJobTitle}>Publish Vacancy</Text>
              <Text style={styles.postJobSub}>Quick local shop mode or advanced IT mode</Text>
            </View>
          </View>
          <ChevronRight size={20} color="#FFF" />
        </TouchableOpacity>

        {/* 6 Key Operational Metrics */}
        <Text style={styles.sectionTitle}>Hiring Overview</Text>
        <View style={styles.metricsGrid}>
          <TouchableOpacity
            onPress={() => router.push('/(owner)/jobs')}
            style={styles.metricCard}
          >
            <Briefcase size={18} color={Colors.primary} />
            <Text style={styles.metricValue}>{activeJobs.length}</Text>
            <Text style={styles.metricLabel}>Active Vacancies</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/(owner)/applicants')}
            style={styles.metricCard}
          >
            <Users size={18} color="#0284C7" />
            <Text style={[styles.metricValue, { color: '#0284C7' }]}>{totalApplicants}</Text>
            <Text style={styles.metricLabel}>Total Applicants</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/(owner)/applicants')}
            style={styles.metricCard}
          >
            <TrendingUp size={18} color={Colors.primaryDark} />
            <Text style={[styles.metricValue, { color: Colors.primaryDark }]}>{shortlistedCount}</Text>
            <Text style={styles.metricLabel}>Shortlisted</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/(owner)/interviews')}
            style={styles.metricCard}
          >
            <Calendar size={18} color="#D97706" />
            <Text style={[styles.metricValue, { color: '#D97706' }]}>{scheduledInterviews}</Text>
            <Text style={styles.metricLabel}>Interviews</Text>
          </TouchableOpacity>
        </View>

        {/* Action Center Links: Analytics & Billing */}
        <View style={styles.actionCenterRow}>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => router.push('/(owner)/analytics')}
          >
            <BarChart3 size={20} color={Colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.actionCardTitle}>Hiring Analytics</Text>
              <Text style={styles.actionCardSub}>Views & funnel conversion</Text>
            </View>
            <ChevronRight size={16} color={Colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => router.push('/(owner)/billing')}
          >
            <CreditCard size={20} color={Colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.actionCardTitle}>Subscription & Plans</Text>
              <Text style={styles.actionCardSub}>Starter / Pro billing</Text>
            </View>
            <ChevronRight size={16} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Live Recent Vacancies */}
        <View style={styles.recentJobsHeader}>
          <Text style={styles.sectionTitle}>Your Posted Vacancies</Text>
          <TouchableOpacity onPress={() => router.push('/(owner)/jobs')}>
            <Text style={styles.viewAllText}>Manage all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.jobsList}>
          {activeJobs.map((job) => (
            <View key={job.id} style={styles.jobRowCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.jobRowTitle}>{job.title}</Text>
                <Text style={styles.jobRowMeta}>
                  ₹{job.salaryMin} {job.payFrequency === 'DAILY' ? '/ day' : 'CTC'} • {job.workTiming}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.applicantsPill}
                onPress={() => router.push('/(owner)/applicants')}
              >
                <Users size={12} color={Colors.primaryDark} />
                <Text style={styles.applicantsCount}>
                  {job.applicantCount || 0} Applied
                </Text>
              </TouchableOpacity>
            </View>
          ))}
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
    gap: Spacing.lg,
  },
  businessBanner: {
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.md,
    gap: 10,
  },
  businessMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  storeIconWrap: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bizNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  bizName: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  bizLocation: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  profileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surfaceHover,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: Radius.sm,
  },
  profileBtnText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
  postJobBanner: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  postJobLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  plusCircleBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  postJobTitle: {
    fontSize: Typography.fontSize.base,
    fontWeight: '800',
    color: '#FFF',
  },
  postJobSub: {
    fontSize: 11,
    color: '#EAF7EE',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  metricCard: {
    width: '48%',
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    borderRadius: Radius.card,
    gap: 4,
  },
  metricValue: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginTop: 4,
  },
  metricLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  actionCenterRow: {
    gap: 10,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    borderRadius: Radius.md,
    gap: 12,
  },
  actionCardTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  actionCardSub: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  recentJobsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  viewAllText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: '600',
    color: Colors.primary,
  },
  jobsList: {
    gap: 8,
  },
  jobRowCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    borderRadius: Radius.md,
  },
  jobRowTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  jobRowMeta: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  applicantsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
  applicantsCount: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
});
