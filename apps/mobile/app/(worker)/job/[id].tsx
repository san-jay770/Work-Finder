import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { EmploymentType, PayFrequency } from '@workapp/shared-types';
import { useAppStore } from '../../../src/store/useAppStore';
import { AppHeader } from '../../../src/components/AppHeader';
import { AppButton } from '../../../src/components/AppButton';
import { VerificationBadge } from '../../../src/components/VerificationBadge';
import {
  MapPin,
  Clock,
  Calendar,
  IndianRupee,
  Users,
  Sparkles,
  Bookmark,
  CheckCircle2,
  FileText,
  Building,
  ShieldCheck,
  Send,
} from 'lucide-react-native';

export default function JobDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { jobs, savedJobIds, toggleSaveJob, applyForJob, applications, workerProfile } = useAppStore();

  const job = jobs.find((j) => j.id === id) || jobs[0];
  const isSaved = savedJobIds.includes(job.id);
  const alreadyApplied = applications.some((a) => a.jobId === job.id);

  // Apply Modal State
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverNote, setCoverNote] = useState(
    `Hello, I am interested in this vacancy at ${job.businessName}. My availability fits your timings and I am ready to start immediately.`
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleApplyPress = () => {
    if (alreadyApplied) {
      Alert.alert('Already Applied', 'You have already applied for this job.');
      return;
    }
    setShowApplyModal(true);
  };

  const handleConfirmSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const res = applyForJob(job.id, coverNote, workerProfile?.resumeUrl);
      setShowApplyModal(false);
      if (res.success) {
        Alert.alert(
          'Application Submitted!',
          'Your profile and note have been sent to the employer. You can track progress in your Applications tab.',
          [{ text: 'View Application', onPress: () => router.push('/(worker)/applications') }]
        );
      } else {
        Alert.alert('Notice', res.message);
      }
    }, 700);
  };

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
    <View style={styles.container}>
      <AppHeader showBack title={job.title} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header Block */}
        <View style={styles.headerBlock}>
          <View style={styles.businessHeader}>
            <View style={styles.bizIcon}>
              <Building size={20} color={Colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.bizName}>{job.businessName}</Text>
              <Text style={styles.bizCategory}>{job.businessCategory} • {job.city}</Text>
            </View>
            {job.isVerifiedEmployer && <VerificationBadge />}
          </View>

          <Text style={styles.jobTitle}>{job.title}</Text>

          {/* Highlights Row */}
          <View style={styles.salaryHighlight}>
            <View>
              <Text style={styles.salaryLabel}>Offered Pay</Text>
              <Text style={styles.salaryValue}>{formatSalary()}</Text>
            </View>
            {job.matchScore !== undefined && (
              <View style={styles.matchScoreBadge}>
                <Sparkles size={14} color="#92400E" />
                <Text style={styles.matchScoreText}>{job.matchScore}% Match</Text>
              </View>
            )}
          </View>
        </View>

        {/* AI Match Explanation Card */}
        {job.matchReasons && job.matchReasons.length > 0 && (
          <View style={styles.matchCard}>
            <View style={styles.matchCardTop}>
              <Sparkles size={16} color={Colors.primary} />
              <Text style={styles.matchCardTitle}>Why you match this role</Text>
            </View>
            {job.matchReasons.map((reason, idx) => (
              <View key={idx} style={styles.reasonRow}>
                <CheckCircle2 size={13} color={Colors.primary} />
                <Text style={styles.reasonText}>{reason}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Schedule & Logistics Grid */}
        <View style={styles.gridSection}>
          <View style={styles.gridCard}>
            <Clock size={16} color={Colors.textSecondary} />
            <Text style={styles.gridLabel}>Work Timing</Text>
            <Text style={styles.gridValue}>{job.workTiming}</Text>
          </View>

          <View style={styles.gridCard}>
            <Calendar size={16} color={Colors.textSecondary} />
            <Text style={styles.gridLabel}>Working Days</Text>
            <Text style={styles.gridValue}>{job.workingDays.slice(0, 3).join(', ')}...</Text>
          </View>

          <View style={styles.gridCard}>
            <MapPin size={16} color={Colors.textSecondary} />
            <Text style={styles.gridLabel}>Location</Text>
            <Text style={styles.gridValue}>
              {job.city} {job.distanceKm ? `(${job.distanceKm} km)` : ''}
            </Text>
          </View>

          <View style={styles.gridCard}>
            <Users size={16} color={Colors.textSecondary} />
            <Text style={styles.gridLabel}>Vacancies</Text>
            <Text style={styles.gridValue}>{job.vacancies} Openings</Text>
          </View>
        </View>

        {/* Job Description */}
        <View style={styles.textSection}>
          <Text style={styles.sectionHeader}>About the Job</Text>
          <Text style={styles.bodyText}>{job.description}</Text>
        </View>

        {/* Responsibilities */}
        {job.responsibilities && (
          <View style={styles.textSection}>
            <Text style={styles.sectionHeader}>Daily Responsibilities</Text>
            {job.responsibilities.map((resp, i) => (
              <View key={i} style={styles.bulletRow}>
                <View style={styles.bulletDot} />
                <Text style={styles.bulletText}>{resp}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Required Skills */}
        <View style={styles.textSection}>
          <Text style={styles.sectionHeader}>Required Skills & Qualifications</Text>
          <View style={styles.skillWrap}>
            {job.requiredSkills.map((sk) => (
              <View key={sk} style={styles.skillPill}>
                <Text style={styles.skillText}>{sk}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Benefits */}
        {job.benefits && (
          <View style={styles.textSection}>
            <Text style={styles.sectionHeader}>Perks & Benefits</Text>
            {job.benefits.map((b, i) => (
              <View key={i} style={styles.bulletRow}>
                <CheckCircle2 size={14} color={Colors.primary} />
                <Text style={styles.bulletText}>{b}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Employer Safety Notice */}
        <View style={styles.safetyNotice}>
          <ShieldCheck size={18} color={Colors.primary} />
          <Text style={styles.safetyText}>
            WorkApp Trust & Safety: No employer is permitted to charge registration or processing fees. Report any suspicious requests directly.
          </Text>
        </View>
      </ScrollView>

      {/* Sticky Bottom Actions */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          onPress={() => toggleSaveJob(job.id)}
          style={[styles.saveBtn, isSaved && styles.saveBtnActive]}
        >
          <Bookmark size={20} color={isSaved ? Colors.primary : Colors.textPrimary} fill={isSaved ? Colors.primary : 'transparent'} />
        </TouchableOpacity>

        <AppButton
          title={alreadyApplied ? 'Applied ✓' : 'Apply Now'}
          size="lg"
          disabled={alreadyApplied}
          variant={alreadyApplied ? 'secondary' : 'primary'}
          onPress={handleApplyPress}
          style={{ flex: 1 }}
        />
      </View>

      {/* SCREEN 12: APPLICATION MODAL */}
      <Modal visible={showApplyModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Apply for Position</Text>
              <TouchableOpacity onPress={() => setShowApplyModal(false)}>
                <Text style={styles.closeText}>Cancel</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalBody}>
              <View style={styles.applicantSummary}>
                <Text style={styles.applicantName}>{workerProfile?.fullName || 'Candidate'}</Text>
                <Text style={styles.applicantMeta}>
                  {workerProfile?.employmentType === EmploymentType.PART_TIME
                    ? 'Part-Time Candidate'
                    : 'Full-Time Professional'}{' '}
                  • {workerProfile?.location || 'Rasipuram'}
                </Text>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Personal Note to Employer</Text>
                <TextInput
                  style={styles.textArea}
                  multiline
                  numberOfLines={4}
                  value={coverNote}
                  onChangeText={setCoverNote}
                  placeholder="Introduce yourself and explain why you're a good fit..."
                  placeholderTextColor={Colors.textMuted}
                />
              </View>

              <View style={styles.resumeBox}>
                <FileText size={18} color={Colors.primary} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.resumeTitle}>Platform Profile Application</Text>
                  <Text style={styles.resumeSub}>Includes verified skills, availability, and contact details</Text>
                </View>
                <CheckCircle2 size={16} color={Colors.primary} />
              </View>

              <AppButton
                title="Submit Application"
                size="lg"
                loading={isSubmitting}
                icon={<Send size={16} color="#FFF" />}
                onPress={handleConfirmSubmit}
                style={{ marginTop: Spacing.md }}
              />
            </ScrollView>
          </View>
        </View>
      </Modal>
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
    paddingBottom: 100,
    gap: Spacing.lg,
  },
  headerBlock: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingBottom: Spacing.md,
    gap: Spacing.xs,
  },
  businessHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 6,
  },
  bizIcon: {
    width: 38,
    height: 38,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceHover,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bizName: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  bizCategory: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  jobTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: '800',
    color: Colors.textPrimary,
    fontFamily: Typography.fontFamily,
    lineHeight: 28,
  },
  salaryHighlight: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    padding: Spacing.md,
    borderRadius: Radius.card,
    marginTop: Spacing.sm,
  },
  salaryLabel: {
    fontSize: 11,
    color: Colors.primaryDark,
    fontWeight: '500',
  },
  salaryValue: {
    fontSize: Typography.fontSize.md,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  matchScoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
  matchScoreText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#92400E',
  },
  matchCard: {
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
    borderRadius: Radius.card,
    padding: Spacing.md,
    gap: 8,
  },
  matchCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  matchCardTitle: {
    fontSize: Typography.fontSize.xs,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  reasonText: {
    fontSize: 12,
    color: Colors.textPrimary,
  },
  gridSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  gridCard: {
    width: '48%',
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    borderRadius: Radius.md,
    gap: 4,
  },
  gridLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  gridValue: {
    fontSize: Typography.fontSize.xs,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  textSection: {
    gap: Spacing.xs,
  },
  sectionHeader: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  bodyText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginVertical: 3,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
    marginTop: 7,
  },
  bulletText: {
    flex: 1,
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  skillWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  skillPill: {
    backgroundColor: Colors.surfaceHover,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  skillText: {
    fontSize: 12,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  safetyNotice: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceHover,
    padding: Spacing.md,
    borderRadius: Radius.md,
    alignItems: 'center',
    gap: 10,
    marginTop: Spacing.sm,
  },
  safetyText: {
    flex: 1,
    fontSize: 11,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 76,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingHorizontal: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  saveBtn: {
    width: 52,
    height: 50,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveBtnActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primaryBorder,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    padding: Spacing.xl,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingBottom: Spacing.md,
  },
  modalTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  closeText: {
    color: Colors.textSecondary,
    fontSize: Typography.fontSize.sm,
  },
  modalBody: {
    paddingTop: Spacing.md,
    gap: Spacing.md,
  },
  applicantSummary: {
    backgroundColor: Colors.surfaceHover,
    padding: Spacing.md,
    borderRadius: Radius.md,
  },
  applicantName: {
    fontSize: Typography.fontSize.base,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  applicantMeta: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  textArea: {
    backgroundColor: Colors.surfaceHover,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: 12,
    height: 100,
    textAlignVertical: 'top',
    fontSize: Typography.fontSize.sm,
    color: Colors.textPrimary,
  },
  resumeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.primaryLight,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
  },
  resumeTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  resumeSub: {
    fontSize: 10,
    color: Colors.primaryDark,
    opacity: 0.8,
  },
});
