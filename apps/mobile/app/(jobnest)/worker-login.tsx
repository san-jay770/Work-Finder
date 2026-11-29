import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  Phone,
  ShieldCheck,
  ChevronLeft,
  ArrowRight,
  RefreshCw,
  Edit2,
  CheckCircle2,
} from 'lucide-react-native';
import Svg, { Path } from 'react-native-svg';
import { JobNestStatusBar } from '../../src/jobnest/JobNestStatusBar';
import { JobNestLogo } from '../../src/jobnest/JobNestLogo';
import { JobNestButton } from '../../src/jobnest/JobNestButton';
import { JobNestColors, JobNestTypography } from '../../src/jobnest/JobNestTheme';
import { JobNestContainer } from '../../src/jobnest/JobNestContainer';
import { useJobNest } from '../../src/jobnest/JobNestContext';

export default function WorkerLoginScreen() {
  const router = useRouter();
  const { preferences, updatePreferences } = useJobNest();

  // Screen steps: 'PHONE' | 'OTP'
  const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');

  // Phone state
  const [mobileNumber, setMobileNumber] = useState('');
  const [phoneError, setPhoneError] = useState('');

  // OTP state
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [loading, setLoading] = useState(false);

  // References for OTP inputs
  const inputRefs = useRef<Array<TextInput | null>>([]);

  // Countdown timer for Resend OTP
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === 'OTP' && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  // Validation: 10 digit Indian mobile number
  const handlePhoneChange = (text: string) => {
    const cleaned = text.replace(/[^0-9]/g, '').slice(0, 10);
    setMobileNumber(cleaned);
    if (phoneError) setPhoneError('');
  };

  const handleSendOtp = () => {
    if (!mobileNumber || mobileNumber.length !== 10) {
      setPhoneError('Please enter a valid 10-digit mobile number');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('OTP');
      setTimer(30);
      setCanResend(false);
      // Auto-fill demo OTP 123456 for smooth testing
      setOtp(['1', '2', '3', '4', '5', '6']);
    }, 600);
  };

  // OTP box input handling
  const handleOtpChange = (value: string, index: number) => {
    const sanitized = value.replace(/[^0-9]/g, '');
    const newOtp = [...otp];
    newOtp[index] = sanitized ? sanitized[sanitized.length - 1] : '';
    setOtp(newOtp);
    if (otpError) setOtpError('');

    // Auto-focus next input
    if (sanitized && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResendOtp = () => {
    if (!canResend) return;
    setCanResend(false);
    setTimer(30);
    setOtp(['', '', '', '', '', '']);
    setOtpError('');
    Alert.alert('OTP Sent', `A new verification code has been sent to +91 ${mobileNumber}`);
  };

  const handleVerifyOtp = () => {
    const enteredCode = otp.join('');
    if (enteredCode.length !== 6) {
      setOtpError('Please enter the complete 6-digit code');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);

      // Save user role as worker
      updatePreferences({ userRole: 'worker' });

      // If user previously has jobType set, route to corresponding Home
      // Part-time -> candidate-home with part-time view
      // Full-time -> candidate-home with full-time view
      if (preferences.jobType === 'part-time') {
        router.replace('/(jobnest)/candidate-home');
      } else {
        router.replace('/(jobnest)/candidate-home');
      }
    }, 700);
  };

  return (
    <JobNestContainer>
      <JobNestStatusBar />

      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scrollArea}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Top Bar with Back Action */}
          <View style={styles.topBar}>
            <TouchableOpacity
              onPress={() => {
                if (step === 'OTP') {
                  setStep('PHONE');
                } else {
                  router.back();
                }
              }}
              style={styles.backBtn}
              activeOpacity={0.7}
            >
              <ChevronLeft size={22} color={JobNestColors.primaryText} />
            </TouchableOpacity>

            <View style={styles.roleBadge}>
              <Text style={styles.roleBadgeText}>WORKER LOGIN</Text>
            </View>
          </View>

          {/* ========================================================= */}
          {/* STEP 1: PHONE LOGIN FORM                                 */}
          {/* ========================================================= */}
          {step === 'PHONE' ? (
            <View style={styles.formContainer}>
              {/* Header */}
              <View style={styles.logoRow}>
                <JobNestLogo size="md" />
              </View>

              <View style={styles.welcomeBanner}>
                <Text style={styles.welcomeTag}>Welcome Back!</Text>
                <Text style={styles.heading}>Find Your Next Opportunity</Text>
                <Text style={styles.description}>
                  Login to discover jobs that match your skills and preferences.
                </Text>
              </View>

              {/* Login Form */}
              <View style={styles.inputSection}>
                <Text style={styles.inputLabel}>Mobile Number</Text>
                <View
                  style={[
                    styles.phoneInputRow,
                    phoneError ? styles.inputRowError : null,
                  ]}
                >
                  <View style={styles.countryCodeBox}>
                    <Text style={styles.flagEmoji}>🇮🇳</Text>
                    <Text style={styles.countryCodeText}>+91</Text>
                  </View>
                  <View style={styles.codeDivider} />
                  <TextInput
                    value={mobileNumber}
                    onChangeText={handlePhoneChange}
                    placeholder="Enter your mobile number"
                    placeholderTextColor={JobNestColors.mutedText}
                    keyboardType="phone-pad"
                    maxLength={10}
                    style={styles.phoneTextInput}
                    autoFocus={true}
                  />
                </View>
                {phoneError ? (
                  <Text style={styles.errorText}>{phoneError}</Text>
                ) : (
                  <Text style={styles.helperText}>
                    We will send a 6-digit OTP verification code.
                  </Text>
                )}
              </View>

              {/* Primary CTA */}
              <View style={styles.ctaWrap}>
                <JobNestButton
                  title="Send OTP"
                  onPress={handleSendOtp}
                  loading={loading}
                />
              </View>

              {/* Alternative Login: Google */}
              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.dividerLine} />
              </View>

              <TouchableOpacity
                style={styles.googleBtn}
                activeOpacity={0.85}
                onPress={() => {
                  Alert.alert('Google Sign-In', 'Google Authentication initiated for Worker Account.');
                }}
              >
                {/* Google G Icon */}
                <Svg width={20} height={20} viewBox="0 0 24 24">
                  <Path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <Path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <Path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    fill="#FBBC05"
                  />
                  <Path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    fill="#EA4335"
                  />
                </Svg>
                <Text style={styles.googleBtnText}>Continue with Google</Text>
              </TouchableOpacity>

              {/* Account Options */}
              <View style={styles.accountLinksWrap}>
                <TouchableOpacity
                  onPress={() => router.push('/(jobnest)/role-select')}
                  style={styles.linkRow}
                  activeOpacity={0.7}
                >
                  <Text style={styles.plainLinkText}>New to JobNest? </Text>
                  <Text style={styles.boldGreenText}>Create Worker Account</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => router.push('/(jobnest)/owner-login' as any)}
                  style={styles.linkRow}
                  activeOpacity={0.7}
                >
                  <Text style={styles.plainLinkText}>Are you an employer? </Text>
                  <Text style={styles.boldBlueText}>Login as Owner</Text>
                </TouchableOpacity>
              </View>

              {/* Legal Footer */}
              <View style={styles.legalFooter}>
                <Text style={styles.legalText}>
                  By continuing, you agree to our{' '}
                  <Text style={styles.legalLink}>Terms & Conditions</Text> and{' '}
                  <Text style={styles.legalLink}>Privacy Policy</Text>.
                </Text>
              </View>
            </View>
          ) : (
            /* ========================================================= */
            /* STEP 2: OTP VERIFICATION                                  */
            /* ========================================================= */
            <View style={styles.formContainer}>
              <View style={styles.shieldWrap}>
                <View style={styles.shieldIconCircle}>
                  <ShieldCheck size={32} color={JobNestColors.primary} />
                </View>
              </View>

              <View style={styles.welcomeBanner}>
                <Text style={styles.heading}>Verify Your Mobile Number</Text>
                <Text style={styles.description}>
                  We've sent a 6-digit verification code to:
                </Text>

                {/* Displayed Mobile Number with Edit Link */}
                <View style={styles.phonePillRow}>
                  <Text style={styles.phonePillText}>+91 {mobileNumber || '9876543210'}</Text>
                  <TouchableOpacity
                    onPress={() => setStep('PHONE')}
                    style={styles.changePhoneBtn}
                    activeOpacity={0.7}
                  >
                    <Edit2 size={13} color={JobNestColors.primary} />
                    <Text style={styles.changePhoneText}>Change</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* 6-Digit OTP Box Grid */}
              <View style={styles.otpSection}>
                <View style={styles.otpGrid}>
                  {otp.map((digit, idx) => (
                    <TextInput
                      key={idx}
                      ref={(ref) => {
                        inputRefs.current[idx] = ref;
                      }}
                      value={digit}
                      onChangeText={(val) => handleOtpChange(val, idx)}
                      onKeyPress={(e) => handleOtpKeyPress(e, idx)}
                      keyboardType="number-pad"
                      maxLength={1}
                      selectTextOnFocus
                      style={[
                        styles.otpBox,
                        digit ? styles.otpBoxFilled : null,
                        otpError ? styles.otpBoxError : null,
                      ]}
                    />
                  ))}
                </View>
                {otpError ? (
                  <Text style={styles.errorTextCenter}>{otpError}</Text>
                ) : (
                  <Text style={styles.demoCodeHelper}>Demo Code: 123456</Text>
                )}
              </View>

              {/* Resend OTP Row */}
              <View style={styles.resendRow}>
                {canResend ? (
                  <TouchableOpacity
                    onPress={handleResendOtp}
                    style={styles.resendBtn}
                    activeOpacity={0.7}
                  >
                    <RefreshCw size={14} color={JobNestColors.primary} />
                    <Text style={styles.resendActiveText}>Resend OTP</Text>
                  </TouchableOpacity>
                ) : (
                  <Text style={styles.resendTimerText}>
                    Resend OTP in <Text style={styles.timerBold}>{timer}s</Text>
                  </Text>
                )}
              </View>

              {/* Verify & Continue Button */}
              <View style={styles.ctaWrap}>
                <JobNestButton
                  title="Verify & Continue"
                  onPress={handleVerifyOtp}
                  loading={loading}
                />
              </View>

              {/* Help & Return Option */}
              <TouchableOpacity
                onPress={() => setStep('PHONE')}
                style={styles.changeMobileRow}
                activeOpacity={0.7}
              >
                <Text style={styles.changeMobileText}>Change Mobile Number</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </JobNestContainer>
  );
}

const styles = StyleSheet.create({
  keyboardAvoid: {
    flex: 1,
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 12,
    paddingBottom: 32,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleBadge: {
    backgroundColor: JobNestColors.paleGreen,
    borderWidth: 1,
    borderColor: JobNestColors.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  roleBadgeText: {
    fontSize: 10.5,
    fontWeight: '800',
    color: JobNestColors.primary,
    letterSpacing: 0.5,
  },
  formContainer: {
    paddingTop: 8,
  },
  logoRow: {
    marginBottom: 18,
  },
  welcomeBanner: {
    marginBottom: 24,
  },
  welcomeTag: {
    fontSize: 13,
    fontWeight: '700',
    color: JobNestColors.primary,
    marginBottom: 4,
    fontFamily: JobNestTypography.fontFamily,
  },
  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: JobNestColors.primaryText,
    letterSpacing: -0.3,
    marginBottom: 8,
    fontFamily: JobNestTypography.fontFamily,
  },
  description: {
    fontSize: 13.5,
    color: JobNestColors.secondaryText,
    lineHeight: 20,
    fontFamily: JobNestTypography.fontFamily,
  },
  inputSection: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    color: JobNestColors.primaryText,
    marginBottom: 8,
    fontFamily: JobNestTypography.fontFamily,
  },
  phoneInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: JobNestColors.border,
    backgroundColor: JobNestColors.inputBackground,
    paddingHorizontal: 12,
  },
  inputRowError: {
    borderColor: JobNestColors.error,
  },
  countryCodeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  flagEmoji: {
    fontSize: 16,
  },
  countryCodeText: {
    fontSize: 14,
    fontWeight: '600',
    color: JobNestColors.primaryText,
  },
  codeDivider: {
    width: 1,
    height: 22,
    backgroundColor: JobNestColors.border,
    marginHorizontal: 12,
  },
  phoneTextInput: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: JobNestColors.primaryText,
    letterSpacing: 0.5,
  },
  helperText: {
    fontSize: 11.5,
    color: JobNestColors.mutedText,
    marginTop: 6,
    fontFamily: JobNestTypography.fontFamily,
  },
  errorText: {
    fontSize: 12,
    color: JobNestColors.error,
    marginTop: 6,
    fontWeight: '500',
  },
  errorTextCenter: {
    fontSize: 12,
    color: JobNestColors.error,
    marginTop: 8,
    fontWeight: '500',
    textAlign: 'center',
  },
  demoCodeHelper: {
    fontSize: 11.5,
    color: JobNestColors.mutedText,
    marginTop: 8,
    textAlign: 'center',
  },
  ctaWrap: {
    marginBottom: 22,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: JobNestColors.border,
  },
  dividerText: {
    marginHorizontal: 12,
    fontSize: 11.5,
    fontWeight: '600',
    color: JobNestColors.mutedText,
  },
  googleBtn: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: JobNestColors.border,
    backgroundColor: JobNestColors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 24,
  },
  googleBtnText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: JobNestColors.primaryText,
  },
  accountLinksWrap: {
    alignItems: 'center',
    gap: 12,
    marginBottom: 28,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  plainLinkText: {
    fontSize: 13,
    color: JobNestColors.secondaryText,
  },
  boldGreenText: {
    fontSize: 13,
    fontWeight: '700',
    color: JobNestColors.primary,
  },
  boldBlueText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2563EB',
  },
  legalFooter: {
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 16,
    alignItems: 'center',
  },
  legalText: {
    fontSize: 11,
    color: JobNestColors.mutedText,
    textAlign: 'center',
    lineHeight: 16,
  },
  legalLink: {
    color: JobNestColors.primary,
    fontWeight: '600',
  },
  shieldWrap: {
    alignItems: 'center',
    marginBottom: 16,
  },
  shieldIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: JobNestColors.paleGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phonePillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  phonePillText: {
    fontSize: 14,
    fontWeight: '700',
    color: JobNestColors.primaryText,
  },
  changePhoneBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: JobNestColors.paleGreen,
  },
  changePhoneText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: JobNestColors.primary,
  },
  otpSection: {
    marginBottom: 16,
  },
  otpGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  otpBox: {
    flex: 1,
    height: 52,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: JobNestColors.border,
    backgroundColor: JobNestColors.inputBackground,
    fontSize: 20,
    fontWeight: '700',
    color: JobNestColors.primaryText,
    textAlign: 'center',
  },
  otpBoxFilled: {
    borderColor: JobNestColors.primary,
    backgroundColor: JobNestColors.paleGreen,
  },
  otpBoxError: {
    borderColor: JobNestColors.error,
  },
  resendRow: {
    alignItems: 'center',
    marginBottom: 20,
  },
  resendBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  resendActiveText: {
    fontSize: 13,
    fontWeight: '700',
    color: JobNestColors.primary,
  },
  resendTimerText: {
    fontSize: 12.5,
    color: JobNestColors.secondaryText,
  },
  timerBold: {
    fontWeight: '700',
    color: JobNestColors.primaryText,
  },
  changeMobileRow: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  changeMobileText: {
    fontSize: 12.5,
    color: JobNestColors.secondaryText,
    textDecorationLine: 'underline',
  },
});
