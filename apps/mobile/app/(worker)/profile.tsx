import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { EmploymentType } from '@workapp/shared-types';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import {
  User,
  GraduationCap,
  Briefcase,
  Clock,
  IndianRupee,
  MapPin,
  FileText,
  Settings,
  Calendar,
  Sparkles,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react-native';

export default function WorkerProfileScreen() {
  const router = useRouter();
  const { workerProfile, user } = useAppStore();

  const isPartTime = workerProfile?.employmentType === EmploymentType.PART_TIME;

  return (
    <View style={styles.container}>
      <AppHeader
        title="Worker Profile"
        rightAction={
          <TouchableOpacity
            style={styles.settingsBtn}
            onPress={() => router.push('/(worker)/settings')}
          >
            <Settings size={20} color={Colors.textPrimary} />
          </TouchableOpacity>
        }
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Profile Identity Card */}
        <View style={styles.profileHeaderCard}>
          <View style={styles.avatarWrap}>
            <Text style={styles.avatarText}>
              {(workerProfile?.fullName || 'W')[0].toUpperCase()}
            </Text>
          </View>

          <View style={{ flex: 1 }}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{workerProfile?.fullName || 'Karthik S'}</Text>
              <View style={styles.verifiedBadge}>
                <ShieldCheck size={14} color={Colors.primary} />
                <Text style={styles.verifiedText}>Verified</Text>
              </View>
            </View>

            <Text style={styles.roleSub}>
              {isPartTime
                ? workerProfile?.studyYear || 'Part-Time Shift Worker'
                : workerProfile?.currentRole || 'Full-Time Professional'}
            </Text>

            <View style={styles.locationRow}>
              <MapPin size={13} color={Colors.textSecondary} />
              <Text style={styles.locationText}>{workerProfile?.location || 'Rasipuram, Namakkal'}</Text>
            </View>
          </View>
        </View>

        {/* Profile Strength Indicator */}
        <View style={styles.strengthCard}>
          <View style={styles.strengthTop}>
            <View style={styles.strengthTitleWrap}>
              <Sparkles size={16} color={Colors.primary} />
              <Text style={styles.strengthTitle}>Profile Completion</Text>
            </View>
            <Text style={styles.strengthPercent}>{workerProfile?.profileCompletionPercentage || 92}%</Text>
          </View>
          <View style={styles.progressBarTrack}>
            <View
              style={[
                styles.progressBarFill,
                { width: `${workerProfile?.profileCompletionPercentage || 92}%` },
              ]}
            />
          </View>
          <Text style={styles.strengthHint}>
            Employers prioritize complete profiles for instant hiring decisions.
          </Text>
        </View>

        {/* Quick Nav Cards: Resume & Interviews */}
        <View style={styles.quickNavRow}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push('/(worker)/resume')}
            style={styles.quickNavCard}
          >
            <View style={styles.quickNavIconBox}>
              <FileText size={20} color={Colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.quickNavTitle}>Resume & AI Parser</Text>
              <Text style={styles.quickNavSub}>Smart extraction</Text>
            </View>
            <ChevronRight size={16} color={Colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push('/(worker)/interviews')}
            style={styles.quickNavCard}
          >
            <View style={[styles.quickNavIconBox, { backgroundColor: '#FEF3C7' }]}>
              <Calendar size={20} color="#92400E" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.quickNavTitle}>Interview Schedules</Text>
              <Text style={styles.quickNavSub}>Walk-ins & invites</Text>
            </View>
            <ChevronRight size={16} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Section: Education & College */}
        <View style={styles.infoCard}>
          <View style={styles.cardHeader}>
            <GraduationCap size={18} color={Colors.primary} />
            <Text style={styles.cardTitle}>Education</Text>
          </View>

          {isPartTime ? (
            <View style={styles.infoBlock}>
              <Text style={styles.infoBold}>
                {workerProfile?.studyYear || '3rd Year B.Sc Computer Science'}
              </Text>
              <Text style={styles.infoMeta}>
                {workerProfile?.institutionType || 'College'} • Student Active
              </Text>
            </View>
          ) : (
            <View style={styles.infoBlock}>
              <Text style={styles.infoBold}>
                {workerProfile?.highestQualification || 'B.Tech Information Technology'}
              </Text>
              <Text style={styles.infoMeta}>
                {workerProfile?.institution || 'Anna University'} ({workerProfile?.graduationYear || 2024})
              </Text>
            </View>
          )}
        </View>

        {/* Section: Availability / Experience */}
        <View style={styles.infoCard}>
          <View style={styles.cardHeader}>
            {isPartTime ? <Clock size={18} color={Colors.primary} /> : <Briefcase size={18} color={Colors.primary} />}
            <Text style={styles.cardTitle}>{isPartTime ? 'Availability & Shifts' : 'Professional Experience'}</Text>
          </View>

          {isPartTime ? (
            <>
              <View style={styles.metaRow}>
                <Text style={styles.metaKey}>Shifts:</Text>
                <Text style={styles.metaVal}>{workerProfile?.shifts?.join(', ') || 'Evening (5 PM - 10 PM)'}</Text>
              </View>
              <View style={styles.metaRow}>
                <Text style={styles.metaKey}>Days:</Text>
                <Text style={styles.metaVal}>{workerProfile?.workingDays?.join(', ') || 'Mon-Sat'}</Text>
              </View>
              <View style={styles.metaRow}>
                <Text style={styles.metaKey}>Expected Pay:</Text>
                <Text style={[styles.metaVal, { color: Colors.primaryDark, fontWeight: '700' }]}>
                  ₹{workerProfile?.expectedDailyPay || 350} / day
                </Text>
              </View>
            </>
          ) : (
            <>
              <View style={styles.metaRow}>
                <Text style={styles.metaKey}>Experience:</Text>
                <Text style={styles.metaVal}>
                  {workerProfile?.isExperienced
                    ? `${workerProfile?.totalExperienceYears} Years (${workerProfile?.currentRole})`
                    : 'Fresher'}
                </Text>
              </View>
              <View style={styles.metaRow}>
                <Text style={styles.metaKey}>Annual CTC Expectation:</Text>
                <Text style={[styles.metaVal, { color: Colors.primaryDark, fontWeight: '700' }]}>
                  ₹{(workerProfile?.expectedSalary || 850000).toLocaleString('en-IN')} PA
                </Text>
              </View>
            </>
          )}
        </View>

        {/* Skills */}
        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>Verified Skills</Text>
          <View style={styles.skillsWrap}>
            {(workerProfile?.skills || ['Counter Service', 'Customer Greeting', 'Basic Math']).map((sk) => (
              <View key={sk} style={styles.skillPill}>
                <Text style={styles.skillText}>{sk}</Text>
              </View>
            ))}
          </View>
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
  settingsBtn: {
    padding: 6,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.md,
  },
  profileHeaderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.lg,
  },
  avatarWrap: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFF',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    fontSize: Typography.fontSize.lg,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.full,
  },
  verifiedText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  roleSub: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    fontWeight: '500',
    marginTop: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  locationText: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  strengthCard: {
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
    borderRadius: Radius.card,
    padding: Spacing.md,
    gap: 6,
  },
  strengthTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  strengthTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  strengthTitle: {
    fontSize: Typography.fontSize.xs,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  strengthPercent: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  progressBarTrack: {
    height: 6,
    backgroundColor: '#DCFCE7',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.primary,
  },
  strengthHint: {
    fontSize: 10,
    color: Colors.primaryDark,
    opacity: 0.85,
  },
  quickNavRow: {
    gap: 10,
  },
  quickNavCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    borderRadius: Radius.md,
    gap: 12,
  },
  quickNavIconBox: {
    width: 40,
    height: 40,
    borderRadius: Radius.sm,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickNavTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  quickNavSub: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  infoCard: {
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceHover,
    paddingBottom: Spacing.xs,
  },
  cardTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  infoBlock: {
    gap: 2,
    marginTop: 4,
  },
  infoBold: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  infoMeta: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  metaKey: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  metaVal: {
    fontSize: 12,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 6,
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
});
