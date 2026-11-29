import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import {
  User,
  Shield,
  Bell,
  Globe,
  HelpCircle,
  AlertTriangle,
  Trash2,
  LogOut,
  ChevronRight,
} from 'lucide-react-native';

export default function WorkerSettingsScreen() {
  const router = useRouter();
  const { logout, user } = useAppStore();

  const [pushNotifs, setPushNotifs] = useState(true);
  const [whatsappAlerts, setWhatsappAlerts] = useState(true);
  const [language, setLanguage] = useState<'EN' | 'TA'>('EN');

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/role-select');
        },
      },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This will permanently delete your worker profile, saved applications, and verification data in accordance with Indian DPDP Act privacy rules.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm Delete',
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/role-select');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader showBack title="Settings & Privacy" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Section 1: Account & Security */}
        <Text style={styles.sectionHeader}>Account & Security</Text>
        <View style={styles.card}>
          <TouchableOpacity style={styles.row}>
            <User size={18} color={Colors.textSecondary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>Registered Mobile</Text>
              <Text style={styles.rowSub}>{user?.mobile || '+91 98765 43210'}</Text>
            </View>
            <ChevronRight size={16} color={Colors.textSecondary} />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.row}>
            <Shield size={18} color={Colors.textSecondary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>Two-Factor & OTP Protection</Text>
              <Text style={styles.rowSub}>Active on every login</Text>
            </View>
            <ChevronRight size={16} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Section 2: Notifications */}
        <Text style={styles.sectionHeader}>Notifications & Alerts</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Bell size={18} color={Colors.textSecondary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>Push Notifications</Text>
              <Text style={styles.rowSub}>Interview invites & application status</Text>
            </View>
            <Switch
              value={pushNotifs}
              onValueChange={setPushNotifs}
              trackColor={{ true: Colors.primary }}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Globe size={18} color={Colors.textSecondary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>WhatsApp Shift Reminders</Text>
              <Text style={styles.rowSub}>Receive instant shift notifications</Text>
            </View>
            <Switch
              value={whatsappAlerts}
              onValueChange={setWhatsappAlerts}
              trackColor={{ true: Colors.primary }}
            />
          </View>
        </View>

        {/* Section 3: Localization */}
        <Text style={styles.sectionHeader}>Language / மொழி</Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.row}
            onPress={() => setLanguage(language === 'EN' ? 'TA' : 'EN')}
          >
            <Globe size={18} color={Colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>App Language</Text>
              <Text style={styles.rowSub}>
                {language === 'EN' ? 'English (Default)' : 'தமிழ் (Tamil)'}
              </Text>
            </View>
            <Text style={styles.langPill}>{language === 'EN' ? 'தமிழ்' : 'English'}</Text>
          </TouchableOpacity>
        </View>

        {/* Section 4: Support & Legal */}
        <Text style={styles.sectionHeader}>Support & Trust</Text>
        <View style={styles.card}>
          <TouchableOpacity style={styles.row}>
            <HelpCircle size={18} color={Colors.textSecondary} />
            <Text style={[styles.rowTitle, { flex: 1 }]}>Help Center & FAQ</Text>
            <ChevronRight size={16} color={Colors.textSecondary} />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.row}>
            <AlertTriangle size={18} color={Colors.textSecondary} />
            <Text style={[styles.rowTitle, { flex: 1 }]}>Report Unverified / Fraud Employer</Text>
            <ChevronRight size={16} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Section 5: Dangerous Actions */}
        <View style={styles.dangerSection}>
          <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
            <LogOut size={18} color={Colors.primaryDark} />
            <Text style={styles.logoutText}>Sign Out of WorkApp</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleDeleteAccount} style={styles.deleteBtn}>
            <Trash2 size={16} color={Colors.danger} />
            <Text style={styles.deleteText}>Delete Account & Data</Text>
          </TouchableOpacity>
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
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.xs,
  },
  sectionHeader: {
    fontSize: Typography.fontSize.xs,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginTop: Spacing.md,
    marginBottom: Spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  rowTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  rowSub: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.surfaceHover,
    marginVertical: 4,
  },
  langPill: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  dangerSection: {
    marginTop: Spacing.lg,
    gap: 12,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primaryLight,
    paddingVertical: 14,
    borderRadius: Radius.md,
  },
  logoutText: {
    color: Colors.primaryDark,
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
  },
  deleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
  },
  deleteText: {
    color: Colors.danger,
    fontSize: Typography.fontSize.xs,
    fontWeight: '600',
  },
});
