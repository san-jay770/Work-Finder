import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { JobNestStatusBar } from '../../src/jobnest/JobNestStatusBar';
import { RocketLoadingIllustration } from '../../src/jobnest/Illustrations';
import { ScreenNavigatorModal } from '../../src/jobnest/ScreenNavigatorModal';
import { JobNestColors, JobNestTypography } from '../../src/jobnest/JobNestTheme';
import { JobNestContainer } from '../../src/jobnest/JobNestContainer';

export default function ProfileSetupLoadingScreen() {
  const router = useRouter();
  const [progress, setProgress] = useState(20);
  const [statusIndex, setStatusIndex] = useState(0);

  const statusMessages = [
    'Creating your profile...',
    'Finding relevant job categories...',
    'Matching your preferences...',
    'Preparing your opportunities...',
  ];

  useEffect(() => {
    const t1 = setTimeout(() => {
      setProgress(45);
      setStatusIndex(1);
    }, 600);

    const t2 = setTimeout(() => {
      setProgress(75);
      setStatusIndex(2);
    }, 1300);

    const t3 = setTimeout(() => {
      setProgress(98);
      setStatusIndex(3);
    }, 1900);

    const t4 = setTimeout(() => {
      router.replace('/(jobnest)/candidate-home');
    }, 2500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <JobNestContainer>
      <JobNestStatusBar />
      <ScreenNavigatorModal />

      <View style={styles.centerContainer}>
        {/* Rocket Graphic */}
        <View style={styles.rocketWrap}>
          <RocketLoadingIllustration />
        </View>

        {/* Heading & Subheading */}
        <View style={styles.textWrap}>
          <Text style={styles.title}>Setting Up Your Profile...</Text>
          <Text style={styles.subtitle}>
            We're personalizing your job feed based on your details.
          </Text>
        </View>

        {/* Progress Bar (Track: #DFF2E7, Fill: #008C52) */}
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>

        {/* Dynamic Status Message */}
        <Text style={styles.statusText}>{statusMessages[statusIndex]}</Text>

        {/* Manual Skip link */}
        <TouchableOpacity
          onPress={() => router.replace('/(jobnest)/candidate-home')}
          style={styles.skipBtn}
          activeOpacity={0.7}
        >
          <Text style={styles.skipText}>Tap to View Candidate Home →</Text>
        </TouchableOpacity>
      </View>
    </JobNestContainer>
  );
}

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  rocketWrap: {
    marginBottom: 20,
  },
  textWrap: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: JobNestColors.primaryText,
    marginBottom: 8,
    textAlign: 'center',
    lineHeight: 28,
    fontFamily: JobNestTypography.fontFamily,
  },
  subtitle: {
    fontSize: 13,
    color: JobNestColors.secondaryText,
    textAlign: 'center',
    lineHeight: 19,
    maxWidth: 290,
    fontFamily: JobNestTypography.fontFamily,
  },
  progressTrack: {
    width: '90%',
    height: 8,
    backgroundColor: '#DFF2E7',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 14,
  },
  progressFill: {
    height: '100%',
    backgroundColor: JobNestColors.primary,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    color: JobNestColors.darkGreen,
    fontFamily: JobNestTypography.fontFamily,
    marginBottom: 24,
  },
  skipBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  skipText: {
    fontSize: 12,
    color: JobNestColors.primary,
    fontWeight: '600',
  },
});
