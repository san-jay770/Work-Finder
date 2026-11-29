import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { JobNestStatusBar } from '../../src/jobnest/JobNestStatusBar';
import { JobNestLogo } from '../../src/jobnest/JobNestLogo';
import { SplashIllustration } from '../../src/jobnest/Illustrations';
import { JobNestButton } from '../../src/jobnest/JobNestButton';
import { ScreenNavigatorModal } from '../../src/jobnest/ScreenNavigatorModal';
import { JobNestColors, JobNestTypography } from '../../src/jobnest/JobNestTheme';
import { JobNestContainer } from '../../src/jobnest/JobNestContainer';

export default function SplashScreen() {
  const router = useRouter();

  return (
    <JobNestContainer>
      <JobNestStatusBar />
      <ScreenNavigatorModal />

      <View style={styles.contentWrap}>
        {/* Top Header Logo */}
        <View style={styles.header}>
          <JobNestLogo size="lg" withTagline center />
        </View>

        {/* Center Illustration */}
        <View style={styles.illustrationWrap}>
          <SplashIllustration />
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          {/* Centered Heading */}
          <View style={styles.textWrap}>
            <Text style={styles.titleLine}>Find the right job,</Text>
            <Text style={styles.titleLine}>for your next chapter.</Text>
          </View>

          {/* 3 Onboarding Indicator Dots */}
          <View style={styles.dotsRow}>
            <View style={styles.activeDot} />
            <View style={styles.inactiveDot} />
            <View style={styles.inactiveDot} />
          </View>

          {/* Full-width CTA Button */}
          <JobNestButton
            title="Get Started  →"
            onPress={() => router.push('/(jobnest)/language')}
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
  header: {
    paddingTop: 24,
    alignItems: 'center',
  },
  illustrationWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    maxHeight: 320,
  },
  bottomSection: {
    paddingBottom: 28,
    alignItems: 'center',
    gap: 20,
  },
  textWrap: {
    alignItems: 'center',
  },
  titleLine: {
    fontSize: 18,
    fontWeight: '700',
    color: JobNestColors.primaryText,
    textAlign: 'center',
    lineHeight: 26,
    fontFamily: JobNestTypography.fontFamily,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  activeDot: {
    width: 22,
    height: 7,
    borderRadius: 4,
    backgroundColor: JobNestColors.primary,
  },
  inactiveDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#D1D5DB',
  },
});
