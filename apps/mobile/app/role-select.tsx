import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { UserRoleType } from '@workapp/shared-types';
import { useAppStore } from '../src/store/useAppStore';
import { User, Store, ArrowRight } from 'lucide-react-native';

export default function RoleSelectScreen() {
  const router = useRouter();
  const { selectOnboardingRole } = useAppStore();

  const handleSelectWorker = () => {
    selectOnboardingRole(UserRoleType.WORKER);
    router.push('/(onboarding)/worker-type');
  };

  const handleSelectOwner = () => {
    selectOnboardingRole(UserRoleType.OWNER);
    router.push('/(onboarding)/owner-onboarding');
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.brandBadge}>
          <Text style={styles.brandLetter}>W</Text>
        </View>
        <Text style={styles.heading}>Welcome! Who are you?</Text>
        <Text style={styles.subheading}>
          Choose how you want to use the platform. You can easily switch or add another role later.
        </Text>
      </View>

      {/* Cards Area */}
      <View style={styles.cardsContainer}>
        {/* CARD 1 — WORKER */}
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={handleSelectWorker}
          style={styles.card}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.iconBox, styles.workerIconBox]}>
              <User size={28} color={Colors.primaryDark} />
            </View>
            <View style={styles.tagBadge}>
              <Text style={styles.tagText}>Students & Job Seekers</Text>
            </View>
          </View>

          <Text style={styles.cardTitle}>I'm a Worker</Text>
          <Text style={styles.cardDescription}>
            Discover part-time shifts, full-time jobs, and internships tailored to your availability, location, and salary goals.
          </Text>

          <View style={styles.ctaRow}>
            <Text style={styles.ctaText}>Find Jobs</Text>
            <View style={styles.arrowCircle}>
              <ArrowRight size={16} color="#FFF" />
            </View>
          </View>
        </TouchableOpacity>

        {/* CARD 2 — OWNER */}
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={handleSelectOwner}
          style={[styles.card, styles.ownerCard]}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.iconBox, styles.ownerIconBox]}>
              <Store size={28} color={Colors.primaryDark} />
            </View>
            <View style={styles.tagBadge}>
              <Text style={styles.tagText}>Local Shops & Companies</Text>
            </View>
          </View>

          <Text style={styles.cardTitle}>I'm an Owner</Text>
          <Text style={styles.cardDescription}>
            Post vacancies for tea shops, retail stores, delivery hubs, or corporate roles. Hire trustworthy local and professional talent.
          </Text>

          <View style={styles.ctaRow}>
            <Text style={styles.ctaText}>Hire Workers</Text>
            <View style={styles.arrowCircle}>
              <ArrowRight size={16} color="#FFF" />
            </View>
          </View>
        </TouchableOpacity>
      </View>

      {/* Footer Info */}
      <View style={styles.footerNote}>
        <Text style={styles.footerNoteText}>
          Single Unified Account • Safe & Verified Employers
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xxxl,
    paddingBottom: Spacing.xl,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
  },
  brandBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  brandLetter: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '800',
  },
  heading: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: '800',
    color: Colors.textPrimary,
    fontFamily: Typography.fontFamily,
    letterSpacing: -0.5,
    marginBottom: Spacing.xs,
  },
  subheading: {
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    lineHeight: 22,
  },
  cardsContainer: {
    gap: Spacing.lg,
  },
  card: {
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  ownerCard: {
    borderColor: Colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  workerIconBox: {
    backgroundColor: Colors.primaryLight,
  },
  ownerIconBox: {
    backgroundColor: '#FEF9C3',
  },
  tagBadge: {
    backgroundColor: Colors.surfaceHover,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
  },
  cardTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: '700',
    color: Colors.textPrimary,
    fontFamily: Typography.fontFamily,
    marginBottom: Spacing.xs,
  },
  cardDescription: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    lineHeight: 20,
    marginBottom: Spacing.lg,
  },
  ctaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.md,
  },
  ctaText: {
    fontSize: Typography.fontSize.base,
    fontWeight: '700',
    color: Colors.primaryDark,
    fontFamily: Typography.fontFamily,
  },
  arrowCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerNote: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  footerNoteText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textMuted,
    fontFamily: Typography.fontFamily,
  },
});
