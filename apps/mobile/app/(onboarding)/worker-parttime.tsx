import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import { AppButton } from '../../src/components/AppButton';
import {
  User,
  GraduationCap,
  Clock,
  Calendar,
  IndianRupee,
  MapPin,
  ShieldAlert,
} from 'lucide-react-native';

const CATEGORIES = [
  'Tea Shop',
  'Bakery',
  'Supermarket',
  'Restaurant',
  'Retail Store',
  'Delivery Business',
  'Warehouse',
  'Customer Support',
  'Data Entry',
  'Other',
];

const SHIFTS = [
  'Morning (6 AM - 12 PM)',
  'Afternoon (12 PM - 5 PM)',
  'Evening (5 PM - 10 PM)',
  'Night (10 PM - 6 AM)',
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function WorkerPartTimeScreen() {
  const router = useRouter();
  const { updateWorkerOnboarding, workerOnboardingData } = useAppStore();

  const [fullName, setFullName] = useState(workerOnboardingData.fullName || 'Karthik S');
  const [age, setAge] = useState(workerOnboardingData.age?.toString() || '20');
  const [mobile, setMobile] = useState(workerOnboardingData.mobile || '+91 98765 43210');
  const [location, setLocation] = useState(workerOnboardingData.location || 'Rasipuram, Namakkal');
  const [isStudent, setIsStudent] = useState(workerOnboardingData.isStudent ?? true);
  const [institutionType, setInstitutionType] = useState(workerOnboardingData.institutionType || 'College');
  const [studyYear, setStudyYear] = useState(workerOnboardingData.studyYear || '3rd Year B.Sc Computer Science');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    workerOnboardingData.preferredCategories || ['Tea Shop', 'Supermarket', 'Retail Store']
  );
  const [selectedShifts, setSelectedShifts] = useState<string[]>(
    workerOnboardingData.shifts || ['Evening (5 PM - 10 PM)']
  );
  const [selectedDays, setSelectedDays] = useState<string[]>(
    workerOnboardingData.workingDays || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  );
  const [expectedDailyPay, setExpectedDailyPay] = useState(
    workerOnboardingData.expectedDailyPay?.toString() || '350'
  );
  const [maxTravelKm, setMaxTravelKm] = useState(workerOnboardingData.maxTravelKm?.toString() || '10');

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleShift = (shift: string) => {
    const ageNum = parseInt(age, 10) || 18;
    if (ageNum < 18 && shift.includes('Night')) {
      Alert.alert(
        'Legal Work Protection',
        'Night shifts are legally restricted for candidates under 18 years of age. Please select morning, afternoon, or early evening slots.'
      );
      return;
    }
    setSelectedShifts((prev) =>
      prev.includes(shift) ? prev.filter((s) => s !== shift) : [...prev, shift]
    );
  };

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleNext = () => {
    const ageNum = parseInt(age, 10);
    if (!fullName.trim()) {
      Alert.alert('Required Field', 'Please enter your full name.');
      return;
    }
    if (!age || ageNum < 15) {
      Alert.alert('Age Requirement', 'Applicants must be at least 15 years old to register for eligible local work.');
      return;
    }
    if (selectedShifts.length === 0) {
      Alert.alert('Availability', 'Please select at least one preferred shift.');
      return;
    }

    updateWorkerOnboarding({
      fullName,
      age: ageNum,
      mobile,
      location,
      isStudent,
      institutionType: institutionType as any,
      studyYear,
      preferredCategories: selectedCategories,
      shifts: selectedShifts as any,
      workingDays: selectedDays,
      expectedDailyPay: parseFloat(expectedDailyPay) || 350,
      maxTravelKm: parseInt(maxTravelKm, 10) || 10,
    });

    router.push('/(onboarding)/worker-review');
  };

  const ageNum = parseInt(age, 10) || 18;

  return (
    <View style={styles.container}>
      <AppHeader showBack showRoleSwitcher={false} showNotifications={false} />

      {/* Progress Step Header */}
      <View style={styles.progressContainer}>
        <View style={styles.stepInfoRow}>
          <Text style={styles.stepLabel}>STEP 2 OF 3 • PART-TIME PROFILE</Text>
          <Text style={styles.stepPercent}>66% Completed</Text>
        </View>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '66%' }]} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Title */}
        <Text style={styles.pageTitle}>Availability & Preferences</Text>
        <Text style={styles.pageSubtitle}>
          Help local business owners in your town discover your availability and daily wage preference.
        </Text>

        {/* SECTION 1: Personal Info */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <User size={18} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Personal Details</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.textInput}
              value={fullName}
              onChangeText={setFullName}
              placeholder="e.g. Karthik S"
              placeholderTextColor={Colors.textMuted}
            />
          </View>

          <View style={styles.rowInputs}>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Age (Years) *</Text>
              <TextInput
                style={styles.textInput}
                value={age}
                onChangeText={setAge}
                keyboardType="numeric"
                placeholder="20"
                placeholderTextColor={Colors.textMuted}
              />
            </View>

            <View style={[styles.inputGroup, { flex: 2 }]}>
              <Text style={styles.label}>Mobile Number</Text>
              <TextInput
                style={styles.textInput}
                value={mobile}
                onChangeText={setMobile}
                keyboardType="phone-pad"
                placeholder="+91"
                placeholderTextColor={Colors.textMuted}
              />
            </View>
          </View>

          {/* Under 18 Safeguard Alert */}
          {ageNum < 18 && (
            <View style={styles.minorNotice}>
              <ShieldAlert size={16} color="#B45309" />
              <Text style={styles.minorNoticeText}>
                Minor work protection rules active: Daily limit capped to permitted hours, no hazardous machinery or night shifts.
              </Text>
            </View>
          )}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Location / Town Area *</Text>
            <View style={styles.iconInputWrap}>
              <MapPin size={16} color={Colors.textSecondary} style={styles.inputIcon} />
              <TextInput
                style={[styles.textInput, styles.iconPaddedInput]}
                value={location}
                onChangeText={setLocation}
                placeholder="e.g. Rasipuram, Namakkal"
                placeholderTextColor={Colors.textMuted}
              />
            </View>
          </View>
        </View>

        {/* SECTION 2: Education Status */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <GraduationCap size={18} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Education Status</Text>
          </View>

          <Text style={styles.label}>Are you currently studying?</Text>
          <View style={styles.toggleRow}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setIsStudent(true)}
              style={[styles.toggleBtn, isStudent && styles.toggleBtnActive]}
            >
              <Text style={[styles.toggleBtnText, isStudent && styles.toggleBtnTextActive]}>
                Yes, Student
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setIsStudent(false)}
              style={[styles.toggleBtn, !isStudent && styles.toggleBtnActive]}
            >
              <Text style={[styles.toggleBtnText, !isStudent && styles.toggleBtnTextActive]}>
                Not Studying
              </Text>
            </TouchableOpacity>
          </View>

          {isStudent && (
            <>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Institution Type</Text>
                <View style={styles.pillRow}>
                  {['College', 'School', 'Polytechnic / ITI'].map((type) => (
                    <TouchableOpacity
                      key={type}
                      onPress={() => setInstitutionType(type as any)}
                      style={[styles.smallPill, institutionType === type && styles.smallPillActive]}
                    >
                      <Text style={[styles.smallPillText, institutionType === type && styles.smallPillTextActive]}>
                        {type}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Course / Year of Study</Text>
                <TextInput
                  style={styles.textInput}
                  value={studyYear}
                  onChangeText={setStudyYear}
                  placeholder="e.g. 3rd Year B.Sc Computer Science"
                  placeholderTextColor={Colors.textMuted}
                />
              </View>
            </>
          )}
        </View>

        {/* SECTION 3: Availability & Shifts */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Clock size={18} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Work Availability</Text>
          </View>

          <Text style={styles.label}>Preferred Shift Timings *</Text>
          <View style={styles.shiftsGrid}>
            {SHIFTS.map((shift) => {
              const isSelected = selectedShifts.includes(shift);
              return (
                <TouchableOpacity
                  key={shift}
                  activeOpacity={0.8}
                  onPress={() => toggleShift(shift)}
                  style={[styles.shiftCard, isSelected && styles.shiftCardActive]}
                >
                  <Text style={[styles.shiftCardText, isSelected && styles.shiftCardTextActive]}>
                    {shift}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={[styles.label, { marginTop: Spacing.md }]}>Available Days</Text>
          <View style={styles.daysRow}>
            {DAYS.map((day) => {
              const isSelected = selectedDays.includes(day);
              return (
                <TouchableOpacity
                  key={day}
                  onPress={() => toggleDay(day)}
                  style={[styles.dayCircle, isSelected && styles.dayCircleActive]}
                >
                  <Text style={[styles.dayText, isSelected && styles.dayTextActive]}>{day}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* SECTION 4: Categories & Pay Expectations */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <IndianRupee size={18} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Categories & Expected Pay</Text>
          </View>

          <Text style={styles.label}>Preferred Job Categories</Text>
          <View style={styles.categoryWrap}>
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategories.includes(cat);
              return (
                <TouchableOpacity
                  key={cat}
                  activeOpacity={0.8}
                  onPress={() => toggleCategory(cat)}
                  style={[styles.categoryChip, isSelected && styles.categoryChipActive]}
                >
                  <Text style={[styles.categoryChipText, isSelected && styles.categoryChipTextActive]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={[styles.rowInputs, { marginTop: Spacing.md }]}>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Expected Daily Pay (₹)</Text>
              <TextInput
                style={styles.textInput}
                value={expectedDailyPay}
                onChangeText={setExpectedDailyPay}
                keyboardType="numeric"
                placeholder="350"
                placeholderTextColor={Colors.textMuted}
              />
            </View>

            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Max Travel (km)</Text>
              <TextInput
                style={styles.textInput}
                value={maxTravelKm}
                onChangeText={setMaxTravelKm}
                keyboardType="numeric"
                placeholder="10"
                placeholderTextColor={Colors.textMuted}
              />
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <AppButton title="Review Profile" size="lg" onPress={handleNext} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  progressContainer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  stepInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  stepLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primaryDark,
    letterSpacing: 0.5,
  },
  stepPercent: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  progressBarTrack: {
    height: 4,
    backgroundColor: Colors.surfaceHover,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.primary,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.lg,
  },
  pageTitle: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: '800',
    color: Colors.textPrimary,
    fontFamily: Typography.fontFamily,
    letterSpacing: -0.4,
  },
  pageSubtitle: {
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    lineHeight: 22,
    marginTop: -8,
  },
  sectionCard: {
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.surfaceHover,
    paddingBottom: Spacing.sm,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  inputGroup: {
    gap: 6,
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 12,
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
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: Typography.fontSize.base,
    color: Colors.textPrimary,
  },
  iconInputWrap: {
    position: 'relative',
    justifyContent: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: 12,
    zIndex: 2,
  },
  iconPaddedInput: {
    paddingLeft: 38,
  },
  minorNotice: {
    flexDirection: 'row',
    backgroundColor: '#FEF3C7',
    padding: 10,
    borderRadius: Radius.md,
    gap: 8,
    alignItems: 'center',
  },
  minorNoticeText: {
    flex: 1,
    fontSize: 12,
    color: '#92400E',
    lineHeight: 16,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 10,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceHover,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  toggleBtnActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  toggleBtnText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  toggleBtnTextActive: {
    color: Colors.primaryDark,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  smallPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceHover,
  },
  smallPillActive: {
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  smallPillText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  smallPillTextActive: {
    color: Colors.primaryDark,
    fontWeight: '700',
  },
  shiftsGrid: {
    gap: 8,
  },
  shiftCard: {
    backgroundColor: Colors.surfaceHover,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: Radius.md,
  },
  shiftCardActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  shiftCardText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  shiftCardTextActive: {
    color: Colors.primaryDark,
    fontWeight: '700',
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.surfaceHover,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dayCircleActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  dayText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  dayTextActive: {
    color: '#FFF',
  },
  categoryWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceHover,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryChipActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  categoryChipText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  categoryChipTextActive: {
    color: Colors.primaryDark,
    fontWeight: '700',
  },
  footer: {
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: '#FFF',
  },
});
