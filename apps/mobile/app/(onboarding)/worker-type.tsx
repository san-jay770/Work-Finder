import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { EmploymentType } from '@workapp/shared-types';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import { AppButton } from '../../src/components/AppButton';
import { Clock, Briefcase, GraduationCap, Laptop, FileSignature, Timer, Check } from 'lucide-react-native';

interface OpportunityOption {
  type: EmploymentType;
  title: string;
  description: string;
  badge: string;
  icon: any;
}

const OPTIONS: OpportunityOption[] = [
  {
    type: EmploymentType.PART_TIME,
    title: 'Part-Time Jobs',
    description: 'Hourly, daily, evening shifts for students, shop assistants, and local roles.',
    badge: 'Popular for College Students',
    icon: Clock,
  },
  {
    type: EmploymentType.FULL_TIME,
    title: 'Full-Time Employment',
    description: 'Permanent corporate, IT, retail managerial, and long-term career positions.',
    badge: 'Monthly / Annual CTC',
    icon: Briefcase,
  },
  {
    type: EmploymentType.INTERNSHIP,
    title: 'Internship Opportunity',
    description: 'Practical training for freshers and undergraduates with stipend.',
    badge: 'Fresher Friendly',
    icon: GraduationCap,
  },
  {
    type: EmploymentType.FREELANCE,
    title: 'Freelance & Contract',
    description: 'Independent client projects, hourly assignments, and deliverable-based gigs.',
    badge: 'Flexible Hours',
    icon: Laptop,
  },
  {
    type: EmploymentType.CONTRACT,
    title: 'Fixed Contract',
    description: 'Short to medium term employment with defined contract period.',
    badge: 'Structured Terms',
    icon: FileSignature,
  },
  {
    type: EmploymentType.TEMPORARY,
    title: 'Temporary & Seasonal',
    description: 'Festival seasons, peak harvest/event shifts, and quick turnaround work.',
    badge: 'Instant Payouts',
    icon: Timer,
  },
];

export default function WorkerTypeScreen() {
  const router = useRouter();
  const { updateWorkerOnboarding, workerOnboardingData } = useAppStore();
  const [selected, setSelected] = useState<EmploymentType>(
    workerOnboardingData.employmentType || EmploymentType.PART_TIME
  );

  const handleContinue = () => {
    updateWorkerOnboarding({ employmentType: selected });
    if (selected === EmploymentType.FULL_TIME) {
      router.push('/(onboarding)/worker-fulltime');
    } else {
      router.push('/(onboarding)/worker-parttime');
    }
  };

  return (
    <View style={styles.container}>
      <AppHeader showBack showRoleSwitcher={false} showNotifications={false} />

      {/* Progress Step Header */}
      <View style={styles.progressContainer}>
        <View style={styles.stepInfoRow}>
          <Text style={styles.stepLabel}>STEP 1 OF 3</Text>
          <Text style={styles.stepPercent}>33% Completed</Text>
        </View>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '33%' }]} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>What type of opportunity are you looking for?</Text>
        <Text style={styles.subtitle}>
          Select your primary focus. The next profile questions will dynamically adapt to your choice.
        </Text>

        <View style={styles.optionsGrid}>
          {OPTIONS.map((item) => {
            const Icon = item.icon;
            const isSelected = selected === item.type;
            return (
              <TouchableOpacity
                key={item.type}
                activeOpacity={0.85}
                onPress={() => setSelected(item.type)}
                style={[styles.card, isSelected && styles.selectedCard]}
              >
                <View style={styles.cardTopRow}>
                  <View style={[styles.iconWrap, isSelected && styles.selectedIconWrap]}>
                    <Icon size={22} color={isSelected ? Colors.primaryDark : Colors.textPrimary} />
                  </View>
                  <View style={[styles.badge, isSelected && styles.selectedBadge]}>
                    <Text style={[styles.badgeText, isSelected && styles.selectedBadgeText]}>
                      {item.badge}
                    </Text>
                  </View>
                </View>

                <View style={styles.cardTextWrap}>
                  <Text style={[styles.cardTitle, isSelected && styles.selectedCardTitle]}>
                    {item.title}
                  </Text>
                  <Text style={styles.cardDesc}>{item.description}</Text>
                </View>

                <View style={styles.checkCircleRow}>
                  <View style={[styles.radioCircle, isSelected && styles.selectedRadioCircle]}>
                    {isSelected && <Check size={14} color="#FFF" />}
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Sticky Bottom Continue Button */}
      <View style={styles.footer}>
        <AppButton
          title="Continue to Profile Details"
          size="lg"
          onPress={handleContinue}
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
  },
  title: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: '800',
    color: Colors.textPrimary,
    fontFamily: Typography.fontFamily,
    letterSpacing: -0.4,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    lineHeight: 22,
    marginBottom: Spacing.xl,
  },
  optionsGrid: {
    gap: Spacing.md,
  },
  card: {
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    position: 'relative',
  },
  selectedCard: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.surfaceHover,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedIconWrap: {
    backgroundColor: '#FFF',
  },
  badge: {
    backgroundColor: Colors.surfaceHover,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  selectedBadge: {
    backgroundColor: '#FFF',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  selectedBadgeText: {
    color: Colors.primaryDark,
  },
  cardTextWrap: {
    marginBottom: Spacing.sm,
  },
  cardTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  selectedCardTitle: {
    color: Colors.primaryDark,
  },
  cardDesc: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  checkCircleRow: {
    alignItems: 'flex-end',
    marginTop: Spacing.xs,
  },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: Colors.borderStrong,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedRadioCircle: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  footer: {
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: '#FFF',
  },
});
