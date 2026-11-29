import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { UserRoleType } from '@workapp/shared-types';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import { AppButton } from '../../src/components/AppButton';
import { Phone, ShieldCheck, ArrowRight } from 'lucide-react-native';

export default function LoginScreen() {
  const router = useRouter();
  const {
    activeRole,
    onboardingSelectedRole,
    completeWorkerRegistration,
    completeOwnerRegistration,
    workerOnboardingData,
    ownerOnboardingData,
  } = useAppStore();

  const [mobile, setMobile] = useState('+91 98765 43210');
  const [name, setName] = useState(
    onboardingSelectedRole === UserRoleType.OWNER
      ? ownerOnboardingData.name || 'Arun Kumar'
      : workerOnboardingData.fullName || 'Karthik S'
  );
  const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');
  const [otp, setOtp] = useState('4321');
  const [loading, setLoading] = useState(false);

  const handleSendOtp = () => {
    if (!mobile || mobile.length < 10) {
      Alert.alert('Invalid Number', 'Please enter a valid 10-digit mobile number.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('OTP');
    }, 700);
  };

  const handleVerifyOtp = () => {
    if (otp !== '4321' && otp.length < 4) {
      Alert.alert('Invalid Code', 'Please enter the 4-digit verification code (Demo code: 4321).');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const targetRole = onboardingSelectedRole || activeRole;

      if (targetRole === UserRoleType.OWNER) {
        completeOwnerRegistration(mobile, name);
        router.replace('/(owner)/dashboard');
      } else {
        completeWorkerRegistration(mobile, name);
        router.replace('/(worker)/home');
      }
    }, 800);
  };

  return (
    <View style={styles.container}>
      <AppHeader showBack showRoleSwitcher={false} showNotifications={false} />

      <View style={styles.content}>
        {/* Security Badge */}
        <View style={styles.shieldBadge}>
          <ShieldCheck size={28} color={Colors.primary} />
        </View>

        <Text style={styles.title}>
          {step === 'PHONE' ? 'Verify Mobile Number' : 'Enter 4-Digit Code'}
        </Text>
        <Text style={styles.subtitle}>
          {step === 'PHONE'
            ? 'We will send a one-time verification code to securely protect your account and applications.'
            : `Code sent to ${mobile}. Enter the demo code 4321 to authenticate.`}
        </Text>

        {step === 'PHONE' ? (
          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Your Name</Text>
              <TextInput
                style={styles.textInput}
                value={name}
                onChangeText={setName}
                placeholder="Full Name"
                placeholderTextColor={Colors.textMuted}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Mobile Number *</Text>
              <View style={styles.phoneInputWrap}>
                <Phone size={18} color={Colors.textSecondary} style={styles.phoneIcon} />
                <TextInput
                  style={[styles.textInput, styles.phoneTextInput]}
                  value={mobile}
                  onChangeText={setMobile}
                  keyboardType="phone-pad"
                  placeholder="+91 98765 43210"
                  placeholderTextColor={Colors.textMuted}
                />
              </View>
            </View>

            <AppButton
              title="Send Verification Code"
              size="lg"
              loading={loading}
              onPress={handleSendOtp}
              style={{ marginTop: Spacing.md }}
            />
          </View>
        ) : (
          <View style={styles.form}>
            <View style={styles.otpRow}>
              <TextInput
                style={styles.otpInput}
                value={otp}
                onChangeText={setOtp}
                keyboardType="numeric"
                maxLength={4}
                autoFocus
              />
            </View>
            <Text style={styles.hint}>Demo code: 4321</Text>

            <AppButton
              title="Verify & Access Platform"
              size="lg"
              loading={loading}
              onPress={handleVerifyOtp}
              style={{ marginTop: Spacing.lg }}
            />

            <TouchableOpacity onPress={() => setStep('PHONE')} style={styles.changeNumberBtn}>
              <Text style={styles.changeNumberText}>Change Mobile Number</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerNote}>
          By continuing, you agree to our Terms of Employment, Zero Discrimination Charter & Privacy Standards.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
  },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xxl,
  },
  shieldBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: '800',
    color: Colors.textPrimary,
    fontFamily: Typography.fontFamily,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    lineHeight: 22,
    marginBottom: Spacing.xl,
  },
  form: {
    gap: Spacing.md,
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    fontSize: Typography.fontSize.xs,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  textInput: {
    backgroundColor: Colors.surfaceHover,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: Typography.fontSize.base,
    color: Colors.textPrimary,
  },
  phoneInputWrap: {
    position: 'relative',
    justifyContent: 'center',
  },
  phoneIcon: {
    position: 'absolute',
    left: 14,
    zIndex: 2,
  },
  phoneTextInput: {
    paddingLeft: 42,
  },
  otpRow: {
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  otpInput: {
    width: 180,
    height: 56,
    borderRadius: Radius.md,
    borderWidth: 2,
    borderColor: Colors.primary,
    backgroundColor: Colors.surfaceHover,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 16,
    textAlign: 'center',
    color: Colors.textPrimary,
  },
  hint: {
    textAlign: 'center',
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 6,
  },
  changeNumberBtn: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  changeNumberText: {
    color: Colors.primary,
    fontSize: Typography.fontSize.sm,
    fontWeight: '600',
  },
  footer: {
    padding: Spacing.xl,
  },
  footerNote: {
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 16,
  },
});
