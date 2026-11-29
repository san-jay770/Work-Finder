import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, User, Store, ArrowRight, Check } from 'lucide-react-native';
import { JobNestStatusBar } from '../../src/jobnest/JobNestStatusBar';
import { JobNestButton } from '../../src/jobnest/JobNestButton';
import { JobNestColors, JobNestTypography } from '../../src/jobnest/JobNestTheme';
import { JobNestContainer } from '../../src/jobnest/JobNestContainer';
import { useJobNest } from '../../src/jobnest/JobNestContext';

export default function RoleSelectScreen() {
  const router = useRouter();
  const { preferences, updatePreferences } = useJobNest();
  const [selectedRole, setSelectedRole] = useState<'worker' | 'owner'>(
    preferences.userRole || 'worker'
  );

  const handleSelectRole = (role: 'worker' | 'owner') => {
    setSelectedRole(role);
    updatePreferences({ userRole: role });
  };

  const handleContinue = () => {
    updatePreferences({ userRole: selectedRole });
    if (selectedRole === 'worker') {
      router.push('/(jobnest)/job-type');
    } else {
      router.push('/(jobnest)/employer-home');
    }
  };

  return (
    <JobNestContainer>
      <JobNestStatusBar />

      <View style={styles.contentWrap}>
        {/* Top Back Nav */}
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backBtn}
            activeOpacity={0.7}
          >
            <ChevronLeft size={22} color={JobNestColors.primaryText} />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scrollArea}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Block */}
          <View style={styles.headerBlock}>
            <Text style={styles.heading}>Welcome! Who are you?</Text>
            <Text style={styles.helperText}>
              Choose how you want to use the platform.
            </Text>
          </View>

          {/* Selection Cards */}
          <View style={styles.cardsWrap}>
            {/* CARD 1 — WORKER */}
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={() => handleSelectRole('worker')}
              style={[
                styles.roleCard,
                selectedRole === 'worker' ? styles.cardSelected : styles.cardUnselected,
              ]}
            >
              <View style={styles.cardHeader}>
                <View
                  style={[
                    styles.iconBox,
                    selectedRole === 'worker' ? styles.iconBoxActive : styles.iconBoxInactive,
                  ]}
                >
                  <User
                    size={22}
                    color={selectedRole === 'worker' ? JobNestColors.white : JobNestColors.primary}
                  />
                </View>

                {/* Radio Circle */}
                <View
                  style={[
                    styles.radioCircle,
                    selectedRole === 'worker' && styles.radioCircleActive,
                  ]}
                >
                  {selectedRole === 'worker' && <View style={styles.radioInnerDot} />}
                </View>
              </View>

              <View style={styles.cardBody}>
                <View style={styles.titleRow}>
                  <Text
                    style={[
                      styles.cardTitle,
                      selectedRole === 'worker' && styles.cardTitleActive,
                    ]}
                  >
                    I'm a Worker
                  </Text>
                  <View style={styles.tagBadge}>
                    <Text style={styles.tagText}>Job Seeker / Student</Text>
                  </View>
                </View>
                <Text style={styles.cardDesc}>
                  Discover jobs that match your skills, education and availability.
                </Text>
              </View>
            </TouchableOpacity>

            {/* CARD 2 — OWNER */}
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={() => handleSelectRole('owner')}
              style={[
                styles.roleCard,
                selectedRole === 'owner' ? styles.cardSelected : styles.cardUnselected,
              ]}
            >
              <View style={styles.cardHeader}>
                <View
                  style={[
                    styles.iconBox,
                    selectedRole === 'owner' ? styles.iconBoxActive : styles.iconBoxInactive,
                  ]}
                >
                  <Store
                    size={22}
                    color={selectedRole === 'owner' ? JobNestColors.white : JobNestColors.primary}
                  />
                </View>

                {/* Radio Circle */}
                <View
                  style={[
                    styles.radioCircle,
                    selectedRole === 'owner' && styles.radioCircleActive,
                  ]}
                >
                  {selectedRole === 'owner' && <View style={styles.radioInnerDot} />}
                </View>
              </View>

              <View style={styles.cardBody}>
                <View style={styles.titleRow}>
                  <Text
                    style={[
                      styles.cardTitle,
                      selectedRole === 'owner' && styles.cardTitleActive,
                    ]}
                  >
                    I'm an Owner
                  </Text>
                  <View style={[styles.tagBadge, styles.ownerTagBadge]}>
                    <Text style={[styles.tagText, styles.ownerTagText]}>Business / Employer</Text>
                  </View>
                </View>
                <Text style={styles.cardDesc}>
                  Post job opportunities, review applications and hire the right people.
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Bottom Action Button */}
        <View style={styles.bottomBar}>
          <JobNestButton
            title={selectedRole === 'worker' ? 'Find Jobs  →' : 'Hire Workers  →'}
            onPress={handleContinue}
          />

          <TouchableOpacity
            onPress={() => {
              if (selectedRole === 'worker') {
                router.push('/(jobnest)/worker-login');
              } else {
                router.push('/(jobnest)/owner-login' as any);
              }
            }}
            style={styles.alreadyLoginRow}
            activeOpacity={0.7}
          >
            <Text style={styles.alreadyLoginText}>Already have an account? </Text>
            <Text style={styles.alreadyLoginBold}>
              {selectedRole === 'worker' ? 'Login as Worker' : 'Login as Owner'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </JobNestContainer>
  );
}

const styles = StyleSheet.create({
  contentWrap: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topBar: {
    paddingTop: 14,
    paddingBottom: 6,
    alignItems: 'flex-start',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 16,
    paddingBottom: 20,
  },
  headerBlock: {
    marginBottom: 24,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: JobNestColors.primaryText,
    lineHeight: 28,
    fontFamily: JobNestTypography.fontFamily,
  },
  helperText: {
    fontSize: 13,
    color: JobNestColors.secondaryText,
    marginTop: 4,
    lineHeight: 19,
    fontFamily: JobNestTypography.fontFamily,
  },
  cardsWrap: {
    gap: 16,
  },
  roleCard: {
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
  },
  cardSelected: {
    backgroundColor: JobNestColors.paleGreen,
    borderColor: JobNestColors.primary,
    borderWidth: 1.5,
  },
  cardUnselected: {
    backgroundColor: JobNestColors.white,
    borderColor: JobNestColors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxActive: {
    backgroundColor: JobNestColors.primary,
  },
  iconBoxInactive: {
    backgroundColor: JobNestColors.lightGreen,
  },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircleActive: {
    borderColor: JobNestColors.primary,
  },
  radioInnerDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: JobNestColors.primary,
  },
  cardBody: {},
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  cardTitleActive: {
    color: JobNestColors.darkGreen,
  },
  tagBadge: {
    backgroundColor: JobNestColors.lightGreen,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: JobNestColors.darkGreen,
  },
  ownerTagBadge: {
    backgroundColor: '#EFF6FF',
  },
  ownerTagText: {
    color: '#2563EB',
  },
  cardDesc: {
    fontSize: 12.5,
    color: JobNestColors.secondaryText,
    lineHeight: 18,
    fontFamily: JobNestTypography.fontFamily,
  },
  bottomBar: {
    paddingVertical: 18,
    gap: 12,
  },
  alreadyLoginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 4,
  },
  alreadyLoginText: {
    fontSize: 13,
    color: JobNestColors.secondaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  alreadyLoginBold: {
    fontSize: 13,
    fontWeight: '700',
    color: JobNestColors.primary,
    fontFamily: JobNestTypography.fontFamily,
  },
});
