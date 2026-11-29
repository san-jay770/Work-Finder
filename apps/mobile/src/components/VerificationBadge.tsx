import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Radius, Typography } from '@workapp/design-system';
import { CheckCircle2 } from 'lucide-react-native';

interface VerificationBadgeProps {
  label?: string;
  size?: 'sm' | 'md';
}

export const VerificationBadge: React.FC<VerificationBadgeProps> = ({
  label = 'Verified Employer',
  size = 'sm',
}) => {
  const isSm = size === 'sm';
  return (
    <View style={[styles.badge, isSm ? styles.badgeSm : styles.badgeMd]}>
      <CheckCircle2 size={isSm ? 12 : 14} color={Colors.primary} />
      <Text style={[styles.text, isSm ? styles.textSm : styles.textMd]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
    gap: 4,
  },
  badgeSm: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeMd: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  text: {
    color: Colors.primaryDark,
    fontFamily: Typography.fontFamily,
    fontWeight: '600',
  },
  textSm: {
    fontSize: 11,
  },
  textMd: {
    fontSize: 12,
  },
});
