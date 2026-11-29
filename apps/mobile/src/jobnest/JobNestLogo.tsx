import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { JobNestColors, JobNestTypography } from './JobNestTheme';

interface JobNestLogoProps {
  size?: 'sm' | 'md' | 'lg';
  withTagline?: boolean;
  center?: boolean;
}

export const JobNestLogo: React.FC<JobNestLogoProps> = ({
  size = 'md',
  withTagline = false,
  center = false,
}) => {
  // Exact dimensions from Part 2:
  // lg (Splash Screen): Icon 42x42px, Brand name 28px bold, Tagline 12px
  // md: Icon 32x32px, Brand name 22px bold
  // sm (Top bar): Icon 24x24px, Brand name 18px bold
  const iconSize = size === 'lg' ? 42 : size === 'sm' ? 24 : 32;
  const fontSize = size === 'lg' ? 28 : size === 'sm' ? 18 : 22;

  return (
    <View style={[styles.container, center && styles.centered]}>
      <View style={styles.brandRow}>
        {/* Leaf sprout brand icon */}
        <Svg width={iconSize} height={iconSize} viewBox="0 0 28 28" fill="none">
          <Path
            d="M23.5 4.5C23.5 4.5 13 4 7.5 11.5C3.5 17 4.5 23 4.5 23C4.5 23 10.5 24 16 20C23 14.5 23.5 4.5 23.5 4.5Z"
            fill={JobNestColors.primary}
          />
          <Path
            d="M7.5 20.5C11.5 16.5 16 12 23.5 4.5"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </Svg>
        <Text style={[styles.logoText, { fontSize }]}>JobNest</Text>
      </View>
      {withTagline && (
        <Text style={styles.tagline}>Your Skills. Our Opportunities.</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
  },
  centered: {
    alignItems: 'center',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoText: {
    fontWeight: '800',
    color: JobNestColors.primaryText,
    letterSpacing: -0.5,
    fontFamily: JobNestTypography.fontFamily,
  },
  tagline: {
    marginTop: 3,
    fontSize: 12,
    color: JobNestColors.secondaryText,
    fontWeight: '500',
    fontFamily: JobNestTypography.fontFamily,
    letterSpacing: 0.2,
  },
});
