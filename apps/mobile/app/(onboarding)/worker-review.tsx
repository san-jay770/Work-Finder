import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { EmploymentType } from '@workapp/shared-types';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import { AppButton } from '../../src/components/AppButton';
import {
  User,
  GraduationCap,
  Clock,
  Briefcase,
  IndianRupee,
  MapPin,
  Edit2,
  CheckCircle2,
} from 'lucide-react-native';

export default function WorkerReviewScreen() {
  const router = useRouter();
  const { workerOnboardingData, completeWorkerRegistration } = useAppStore();

  const isPartTime = workerOnboardingData.employmentType !== EmploymentType.FULL_TIME;

  const handleCreateProfile = () => {
    // Navigate to Auth login/registration step to secure profile with OTP
    router.push('/(auth)/login');
  };

  return (
    <View style={styles.container}>
      <AppHeader showBack showRoleSwitcher={false} showNotifications={false} />

      {/* Progress Step Header */}
      <View style={styles.progressContainer}>
        <View style={styles.stepInfoRow}>
          <Text style={styles.stepLabel}>STEP 3 OF 3 • PROFILE SUMMARY</Text>
          <Text style={styles.stepPercent}>100% Ready</Text>
        </View>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '100%' }]} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.readyBadgeRow}>
          <CheckCircle2 size={20} color={Colors.primary} />
          <Text style={styles.readyBadgeText}>Your profile is ready to publish</Text>
        </View>

        <Text style={styles.pageTitle}>Review Your Profile</Text>
        <Text style={styles.pageSubtitle}>
          Ensure your contact details and job preferences are correct. You can update these at any time from your profile tab.
        </Text>

        {/* Section 1: Personal & Opportunity Type */}
        <View style={styles.card}>
          <View style={styles.cardTop}>
            <View style={styles.cardTitleWrap}>
              <User size={18} color={Colors.primary} />
              <Text style={styles.cardTitle}>Identity & Opportunity</Text>
            </View>
            <TouchableOpacity
              onPress={() => router.push('/(onboarding)/worker-type')}
              style={styles.editBtn}
            >
              <Edit2 size={14} color={Colors.primary} />
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Full Name</Text>
            <Text style={styles.infoValue}>{workerOnboardingData.fullName || 'Not provided'}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Opportunity Type</Text>
            <Text style={styles.infoValueHighlight}>
              {workerOnboardingData.employmentType === EmploymentType.FULL_TIME
                ? 'Full-Time Corporate / IT'
                : 'Part-Time / Shift Based'}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Location</Text>
            <Text style={styles.infoValue}>{workerOnboardingData.location || 'Rasipuram, TN'}</Text>
          </View>
        </View>

        {/* Section 2: Education or Student Status */}
        <View style={styles.card}>
          <View style={styles.cardTop}>
            <View style={styles.cardTitleWrap}>
              <GraduationCap size={18} color={Colors.primary} />
              <Text style={styles.cardTitle}>Education</Text>
            </View>
          </View>

          {isPartTime ? (
            <>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Student Status</Text>
                <Text style={styles.infoValue}>
                  {workerOnboardingData.isStudent ? 'Enrolled Student' : 'Not Currently Studying'}
                </Text>
              </View>
              {workerOnboardingData.isStudent && (
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Institution</Text>
                  <Text style={styles.infoValue}>
                    {workerOnboardingData.institutionType} • {workerOnboardingData.studyYear}
                  </Text>
                </View>
              )}
            </>
          ) : (
            <>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Qualification</Text>
                <Text style={styles.infoValue}>
                  {workerOnboardingData.highestQualification} ({workerOnboardingData.graduationYear})
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Institution</Text>
                <Text style={styles.infoValue}>{workerOnboardingData.institution}</Text>
              </View>
            </>
          )}
        </View>

        {/* Section 3: Availability or Experience */}
        <View style={styles.card}>
          <View style={styles.cardTop}>
            <View style={styles.cardTitleWrap}>
              {isPartTime ? <Clock size={18} color={Colors.primary} /> : <Briefcase size={18} color={Colors.primary} />}
              <Text style={styles.cardTitle}>{isPartTime ? 'Availability & Shifts' : 'Experience & Skills'}</Text>
            </View>
          </View>

          {isPartTime ? (
            <>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Preferred Shifts</Text>
                <Text style={styles.infoValue}>
                  {workerOnboardingData.shifts?.join(', ') || 'Evening'}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Working Days</Text>
                <Text style={styles.infoValue}>
                  {workerOnboardingData.workingDays?.join(', ') || 'Mon-Sat'}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Expected Pay</Text>
                <Text style={styles.infoValueHighlight}>
                  ₹{workerOnboardingData.expectedDailyPay} / Day
                </Text>
              </View>
            </>
          ) : (
            <>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Experience</Text>
                <Text style={styles.infoValue}>
                  {workerOnboardingData.isExperienced
                    ? `${workerOnboardingData.totalExperienceYears} Years (${workerOnboardingData.currentRole})`
                    : 'Fresher'}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Expected Annual CTC</Text>
                <Text style={styles.infoValueHighlight}>
                  ₹{(workerOnboardingData.expectedSalary || 0).toLocaleString('en-IN')} PA
                </Text>
              </View>

              <View style={styles.skillsTagRow}>
                {workerOnboardingData.skills?.map((s) => (
                  <View key={s} style={styles.tag}>
                    <Text style={styles.tagText}>{s}</Text>
                  </View>
                ))}
              </View>
            </>
          )}
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <AppButton
          title="Create My Profile"
          size="lg"
          onPress={handleCreateProfile}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  progressContainer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  stepInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  stepLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primaryDark,
    letterSpacing: 0.5,
  },
  stepPercent: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  progressBarTrack: {
    height: 4,
    backgroundColor: Colors.surfaceHover,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.primary,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.lg,
  },
  readyBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
  },
  readyBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
  pageTitle: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: '800',
    color: Colors.textPrimary,
    fontFamily: Typography.fontFamily,
    letterSpacing: -0.4,
  },
  pageSubtitle: {
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    lineHeight: 22,
    marginTop: -8,
  },
  card: {
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceHover,
    paddingBottom: Spacing.sm,
  },
  cardTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  editText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
  },
  infoValue: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '600',
    color: Colors.textPrimary,
    maxWidth: '60%',
    textAlign: 'right',
  },
  infoValueHighlight: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  skillsTagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4,
  },
  tag: {
    backgroundColor: Colors.surfaceHover,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.sm,
  },
  tagText: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  footer: {
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: '#FFF',
  },
});
