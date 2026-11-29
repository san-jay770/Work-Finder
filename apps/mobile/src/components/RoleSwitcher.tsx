import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Radius, Typography } from '@workapp/design-system';
import { UserRoleType } from '@workapp/shared-types';
import { useAppStore } from '../store/useAppStore';
import { Briefcase, Store } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export const RoleSwitcher: React.FC = () => {
  const router = useRouter();
  const { activeRole, switchRole } = useAppStore();

  const handleToggle = (role: UserRoleType) => {
    if (activeRole === role) return;
    switchRole(role);
    if (role === UserRoleType.WORKER) {
      router.replace('/(worker)/home');
    } else {
      router.replace('/(owner)/dashboard');
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => handleToggle(UserRoleType.WORKER)}
        style={[styles.segment, activeRole === UserRoleType.WORKER && styles.activeSegment]}
      >
        <Briefcase
          size={14}
          color={activeRole === UserRoleType.WORKER ? Colors.primaryDark : Colors.textSecondary}
        />
        <Text
          style={[
            styles.segmentText,
            activeRole === UserRoleType.WORKER && styles.activeSegmentText,
          ]}
        >
          Worker
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => handleToggle(UserRoleType.OWNER)}
        style={[styles.segment, activeRole === UserRoleType.OWNER && styles.activeSegment]}
      >
        <Store
          size={14}
          color={activeRole === UserRoleType.OWNER ? Colors.primaryDark : Colors.textSecondary}
        />
        <Text
          style={[
            styles.segmentText,
            activeRole === UserRoleType.OWNER && styles.activeSegmentText,
          ]}
        >
          Owner
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceHover,
    borderRadius: Radius.full,
    padding: 3,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  segment: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: Radius.full,
    gap: 4,
  },
  activeSegment: {
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
  },
  segmentText: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
  },
  activeSegmentText: {
    color: Colors.primaryDark,
    fontWeight: '700',
  },
});
