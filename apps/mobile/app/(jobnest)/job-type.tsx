import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Briefcase, Clock } from 'lucide-react-native';
import { JobNestStatusBar } from '../../src/jobnest/JobNestStatusBar';
import { JobNestButton } from '../../src/jobnest/JobNestButton';
import { JobNestColors, JobNestTypography } from '../../src/jobnest/JobNestTheme';
import { ScreenNavigatorModal } from '../../src/jobnest/ScreenNavigatorModal';
import { JobNestContainer } from '../../src/jobnest/JobNestContainer';
import { useJobNest } from '../../src/jobnest/JobNestContext';

export default function JobTypeScreen() {
  const router = useRouter();
  const { preferences, updatePreferences } = useJobNest();
  const selectedType = preferences.jobType || 'full-time';

  const handleContinue = () => {
    if (selectedType === 'full-time') {
      router.push('/(jobnest)/full-time-details');
    } else {
      router.push('/(jobnest)/part-time-details');
    }
  };

  return (
    <JobNestContainer>
      <JobNestStatusBar />
      <ScreenNavigatorModal />

      <View style={styles.contentWrap}>
        {/* Back navigation */}
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backBtn}
            activeOpacity={0.7}
          >
            <ChevronLeft size={22} color={JobNestColors.primaryText} />
          </TouchableOpacity>
        </View>

        <View style={styles.mainContent}>
          {/* Header block */}
          <View style={styles.headerBlock}>
            <Text style={styles.heading}>What type of job are you looking for?</Text>
            <Text style={styles.helperText}>
              Choose one option to get the best recommendations for you.
            </Text>
          </View>

          {/* Cards List */}
          <View style={styles.cardsWrap}>
            {/* Card 1: Full Time */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => updatePreferences({ jobType: 'full-time' })}
              style={[
                styles.jobCard,
                selectedType === 'full-time' ? styles.cardSelected : styles.cardUnselected,
              ]}
            >
              <View
                style={[
                  styles.iconWrap,
                  selectedType === 'full-time' ? styles.iconWrapActive : styles.iconWrapInactive,
                ]}
              >
                <Briefcase
                  size={20}
                  color={selectedType === 'full-time' ? JobNestColors.white : JobNestColors.primary}
                />
              </View>

              <View style={styles.cardInfo}>
                <Text
                  style={[
                    styles.cardTitle,
                    selectedType === 'full-time' && styles.cardTitleActive,
                  ]}
                >
                  Full Time Job
                </Text>
                <Text style={styles.cardDesc}>
                  Long term, stable career opportunities
                </Text>
              </View>

              {/* Radio indicator */}
              <View
                style={[
                  styles.radioCircle,
                  selectedType === 'full-time' && styles.radioCircleActive,
                ]}
              >
                {selectedType === 'full-time' && <View style={styles.radioInnerDot} />}
              </View>
            </TouchableOpacity>

            {/* Card 2: Part Time */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => updatePreferences({ jobType: 'part-time' })}
              style={[
                styles.jobCard,
                selectedType === 'part-time' ? styles.cardSelected : styles.cardUnselected,
              ]}
            >
              <View
                style={[
                  styles.iconWrap,
                  selectedType === 'part-time' ? styles.iconWrapActive : styles.iconWrapInactive,
                ]}
              >
                <Clock
                  size={20}
                  color={selectedType === 'part-time' ? JobNestColors.white : JobNestColors.primary}
                />
              </View>

              <View style={styles.cardInfo}>
                <Text
                  style={[
                    styles.cardTitle,
                    selectedType === 'part-time' && styles.cardTitleActive,
                  ]}
                >
                  Part Time Job
                </Text>
                <Text style={styles.cardDesc}>
                  Flexible hours, work & study balance
                </Text>
              </View>

              {/* Radio indicator */}
              <View
                style={[
                  styles.radioCircle,
                  selectedType === 'part-time' && styles.radioCircleActive,
                ]}
              >
                {selectedType === 'part-time' && <View style={styles.radioInnerDot} />}
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom Action Button */}
        <View style={styles.bottomBar}>
          <JobNestButton
            title="Continue  →"
            onPress={handleContinue}
          />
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
  mainContent: {
    flex: 1,
    paddingTop: 16,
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
    gap: 12,
  },
  jobCard: {
    minHeight: 100,
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardSelected: {
    backgroundColor: JobNestColors.paleGreen,
    borderWidth: 1.5,
    borderColor: JobNestColors.primary,
  },
  cardUnselected: {
    backgroundColor: JobNestColors.white,
    borderWidth: 1,
    borderColor: JobNestColors.border,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: {
    backgroundColor: JobNestColors.primary,
  },
  iconWrapInactive: {
    backgroundColor: JobNestColors.lightGreen,
  },
  cardInfo: {
    flex: 1,
    paddingHorizontal: 14,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  cardTitleActive: {
    fontWeight: '700',
    color: JobNestColors.darkGreen,
  },
  cardDesc: {
    fontSize: 12,
    color: JobNestColors.secondaryText,
    marginTop: 3,
    fontFamily: JobNestTypography.fontFamily,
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
  bottomBar: {
    paddingVertical: 18,
  },
});
