import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { Job, EmploymentType, PayFrequency } from '@workapp/shared-types';
import { MapPin, Clock, Bookmark, Sparkles } from 'lucide-react-native';
import { VerificationBadge } from './VerificationBadge';
import { useAppStore } from '../store/useAppStore';
import { useRouter } from 'expo-router';

interface JobCardProps {
  job: Job;
}

export const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const router = useRouter();
  const { savedJobIds, toggleSaveJob } = useAppStore();
  const isSaved = savedJobIds.includes(job.id);

  const formatSalary = () => {
    const min = job.salaryMin.toLocaleString('en-IN');
    const max = job.salaryMax.toLocaleString('en-IN');
    const isRange = job.salaryMin !== job.salaryMax;
    const amountStr = isRange ? `₹${min} - ₹${max}` : `₹${min}`;

    let freqText = '';
    switch (job.payFrequency) {
      case PayFrequency.DAILY:
        freqText = '/ day';
        break;
      case PayFrequency.HOURLY:
        freqText = '/ hour';
        break;
      case PayFrequency.WEEKLY:
        freqText = '/ week';
        break;
      case PayFrequency.MONTHLY:
        freqText = '/ month';
        break;
      case PayFrequency.ANNUAL_CTC:
        freqText = 'PA (CTC)';
        break;
      default:
        freqText = '';
    }
    return `${amountStr} ${freqText}`;
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => router.push(`/(worker)/job/${job.id}` as any)}
      style={styles.card}
    >
      {/* Top Header: Business & Actions */}
      <View style={styles.headerRow}>
        <View style={styles.businessMeta}>
          <Text style={styles.businessName} numberOfLines={1}>{job.businessName}</Text>
          {job.isVerifiedEmployer && <VerificationBadge size="sm" />}
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => toggleSaveJob(job.id)}
          style={[styles.saveBtn, isSaved && styles.savedBtn]}
        >
          <Bookmark
            size={18}
            color={isSaved ? Colors.primary : Colors.textSecondary}
            fill={isSaved ? Colors.primary : 'transparent'}
          />
        </TouchableOpacity>
      </View>

      {/* Job Title */}
      <Text style={styles.jobTitle} numberOfLines={2}>{job.title}</Text>

      {/* Salary & Match Score Badge Row */}
      <View style={styles.metricsRow}>
        <View style={styles.salaryBadge}>
          <Text style={styles.salaryText}>{formatSalary()}</Text>
        </View>

        {job.matchScore !== undefined && (
          <View style={styles.matchScoreBadge}>
            <Sparkles size={12} color={Colors.primaryDark} />
            <Text style={styles.matchScoreText}>{job.matchScore}% Match</Text>
          </View>
        )}
      </View>

      {/* Tags: Type, Work Timing, Location */}
      <View style={styles.detailsRow}>
        <View style={styles.detailItem}>
          <Clock size={13} color={Colors.textSecondary} />
          <Text style={styles.detailText}>{job.workTiming}</Text>
        </View>

        <View style={styles.detailItem}>
          <MapPin size={13} color={Colors.textSecondary} />
          <Text style={styles.detailText}>
            {job.city}
            {job.distanceKm !== undefined ? ` (${job.distanceKm} km)` : ''}
          </Text>
        </View>
      </View>

      {/* Footer: Employment Type Pill & Posted Date */}
      <View style={styles.footerRow}>
        <View style={styles.typePill}>
          <Text style={styles.typePillText}>
            {job.employmentType === EmploymentType.PART_TIME ? 'Part-Time' : 'Full-Time'}
          </Text>
        </View>
        <Text style={styles.vacanciesText}>
          {job.vacancies} {job.vacancies > 1 ? 'Openings' : 'Opening'}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceCard,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  businessMeta: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginRight: 8,
  },
  businessName: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    fontWeight: '500',
    fontFamily: Typography.fontFamily,
  },
  saveBtn: {
    padding: 4,
    borderRadius: Radius.sm,
  },
  savedBtn: {
    backgroundColor: Colors.primaryLight,
  },
  jobTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.textPrimary,
    fontFamily: Typography.fontFamily,
    marginBottom: 10,
    lineHeight: 22,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  salaryBadge: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.sm,
  },
  salaryText: {
    color: Colors.primaryDark,
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    fontFamily: Typography.fontFamily,
  },
  matchScoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.sm,
  },
  matchScoreText: {
    color: '#92400E',
    fontSize: 11,
    fontWeight: '700',
    fontFamily: Typography.fontFamily,
  },
  detailsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 14,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceHover,
    paddingBottom: 10,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typePill: {
    backgroundColor: Colors.surfaceHover,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.sm,
  },
  typePillText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  vacanciesText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textMuted,
    fontFamily: Typography.fontFamily,
  },
});
