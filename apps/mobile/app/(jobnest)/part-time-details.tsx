import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  ChevronLeft,
  ChevronDown,
  Check,
  MapPin,
  X,
} from 'lucide-react-native';
import { JobNestStatusBar } from '../../src/jobnest/JobNestStatusBar';
import { JobNestButton } from '../../src/jobnest/JobNestButton';
import { JobNestColors, JobNestTypography } from '../../src/jobnest/JobNestTheme';
import { ScreenNavigatorModal } from '../../src/jobnest/ScreenNavigatorModal';
import { JobNestContainer } from '../../src/jobnest/JobNestContainer';
import { useJobNest } from '../../src/jobnest/JobNestContext';

export default function PartTimeDetailsScreen() {
  const router = useRouter();
  const { preferences, updatePreferences } = useJobNest();

  const [college, setCollege] = useState(preferences.schoolOrCollege || 'Sri Ramakrishna College');
  const [course, setCourse] = useState(preferences.courseOrGrade || 'B.Com');
  const [currentYear, setCurrentYear] = useState(preferences.currentYear || '3rd Year');
  const [workingHours, setWorkingHours] = useState(preferences.preferredHours || 'Evening');
  const [availableDays, setAvailableDays] = useState<string[]>(
    preferences.availableDays || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  );
  const [location, setLocation] = useState(preferences.preferredLocation || 'Rasipuram, Nearby Areas');
  const [salary, setSalary] = useState('₹300–₹500/day');
  const [maxDistance, setMaxDistance] = useState(preferences.maxDistance || '5 km');

  // Modal selector state
  const [modalType, setModalType] = useState<'course' | 'hours' | 'salary' | null>(null);

  const courseOptions = [
    'B.Com',
    'B.Sc',
    'B.E Computer Science',
    'Diploma',
    '12th Grade',
    '10th Grade',
    'Other',
  ];

  const yearOptions = [
    '1st Year',
    '2nd Year',
    '3rd Year',
    '4th Year',
    'Completed',
    'School Student',
  ];

  const hourOptions = ['Morning', 'Afternoon', 'Evening', 'Night', 'Flexible'];

  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const salaryOptions = [
    '₹200–₹300/day',
    '₹300–₹500/day',
    '₹500–₹700/day',
    'Negotiable',
  ];

  const distanceOptions = ['2 km', '5 km', '10 km', '15 km', 'Any distance'];

  const toggleDay = (day: string) => {
    if (availableDays.includes(day)) {
      setAvailableDays(availableDays.filter((d) => d !== day));
    } else {
      setAvailableDays([...availableDays, day]);
    }
  };

  const handleContinue = () => {
    updatePreferences({
      jobType: 'part-time',
      schoolOrCollege: college,
      courseOrGrade: course,
      currentYear,
      preferredHours: workingHours,
      availableDays,
      preferredLocation: location,
      maxDistance,
    });
    router.push('/(jobnest)/profile-loading');
  };

  return (
    <JobNestContainer>
      <JobNestStatusBar />
      <ScreenNavigatorModal />

      <View style={styles.contentWrap}>
        {/* Top Back Nav */}
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backBtn}
            activeOpacity={0.7}
          >
            <ChevronLeft size={22} color={JobNestColors.primaryText} />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.formScroll}
          contentContainerStyle={styles.formContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.headerBlock}>
            <Text style={styles.heading}>Part Time Job Details</Text>
            <Text style={styles.helperText}>
              Tell us about your current education and availability to find part-time jobs.
            </Text>
          </View>

          {/* FIELD 1: School / College Name */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>College / School Name</Text>
            <TextInput
              value={college}
              onChangeText={setCollege}
              placeholder="e.g. Sri Ramakrishna College"
              placeholderTextColor={JobNestColors.mutedText}
              style={styles.textInput}
            />
          </View>

          {/* FIELD 2: Course / Grade */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Course / Grade</Text>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setModalType('course')}
              style={styles.dropdownBtn}
            >
              <Text style={course ? styles.dropdownVal : styles.dropdownPlaceholder}>
                {course || 'e.g. B.Com, 12th Grade'}
              </Text>
              <ChevronDown size={18} color={JobNestColors.secondaryText} />
            </TouchableOpacity>
          </View>

          {/* FIELD 3: Preferred Working Hours */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Preferred Working Hours</Text>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setModalType('hours')}
              style={styles.dropdownBtn}
            >
              <Text style={workingHours ? styles.dropdownVal : styles.dropdownPlaceholder}>
                {workingHours || 'Select time slot'}
              </Text>
              <ChevronDown size={18} color={JobNestColors.secondaryText} />
            </TouchableOpacity>
          </View>

          {/* FIELD 4: Location Preference */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Location Preference</Text>
            <View style={styles.inputWrap}>
              <TextInput
                value={location}
                onChangeText={setLocation}
                placeholder="e.g. Coimbatore, Nearby Areas"
                placeholderTextColor={JobNestColors.mutedText}
                style={styles.textInputWithIcon}
              />
              <MapPin size={18} color={JobNestColors.mutedText} />
            </View>
          </View>

          {/* FIELD 5: Current Year */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Current Year</Text>
            <View style={styles.chipsWrap}>
              {yearOptions.map((yr) => {
                const active = currentYear === yr;
                return (
                  <TouchableOpacity
                    key={yr}
                    activeOpacity={0.7}
                    onPress={() => setCurrentYear(yr)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>
                      {yr}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* FIELD 6: Available Days */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Available Days</Text>
            <View style={styles.daysRow}>
              {daysOfWeek.map((day) => {
                const isSelected = availableDays.includes(day);
                return (
                  <TouchableOpacity
                    key={day}
                    activeOpacity={0.7}
                    onPress={() => toggleDay(day)}
                    style={[styles.dayChip, isSelected && styles.dayChipSelected]}
                  >
                    <Text
                      style={[
                        styles.dayChipText,
                        isSelected && styles.dayChipTextSelected,
                      ]}
                    >
                      {day}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* FIELD 7: Expected Salary */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Expected Salary</Text>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setModalType('salary')}
              style={styles.dropdownBtn}
            >
              <Text style={salary ? styles.dropdownVal : styles.dropdownPlaceholder}>
                {salary || 'e.g. ₹300–₹500/day'}
              </Text>
              <ChevronDown size={18} color={JobNestColors.secondaryText} />
            </TouchableOpacity>
          </View>

          {/* FIELD 8: Maximum Travel Distance */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Maximum Travel Distance</Text>
            <View style={styles.chipsWrap}>
              {distanceOptions.map((d) => {
                const active = maxDistance === d;
                return (
                  <TouchableOpacity
                    key={d}
                    activeOpacity={0.7}
                    onPress={() => setMaxDistance(d)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>
                      {d}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </ScrollView>

        {/* Bottom Action Button */}
        <View style={styles.bottomBar}>
          <JobNestButton
            title="Continue  →"
            onPress={handleContinue}
          />
        </View>
      </View>

      {/* Dropdown Modal */}
      <Modal visible={modalType !== null} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {modalType === 'course'
                  ? 'Select Course / Grade'
                  : modalType === 'hours'
                  ? 'Select Preferred Hours'
                  : 'Select Expected Salary'}
              </Text>
              <TouchableOpacity onPress={() => setModalType(null)}>
                <X size={20} color={JobNestColors.secondaryText} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalList}>
              {(modalType === 'course'
                ? courseOptions
                : modalType === 'hours'
                ? hourOptions
                : salaryOptions
              ).map((item) => (
                <TouchableOpacity
                  key={item}
                  style={styles.modalItem}
                  onPress={() => {
                    if (modalType === 'course') setCourse(item);
                    if (modalType === 'hours') setWorkingHours(item);
                    if (modalType === 'salary') setSalary(item);
                    setModalType(null);
                  }}
                >
                  <Text style={styles.modalItemText}>{item}</Text>
                  {((modalType === 'course' && course === item) ||
                    (modalType === 'hours' && workingHours === item) ||
                    (modalType === 'salary' && salary === item)) && (
                    <Check size={18} color={JobNestColors.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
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
  formScroll: {
    flex: 1,
  },
  formContainer: {
    paddingTop: 12,
    paddingBottom: 24,
  },
  headerBlock: {
    marginBottom: 20,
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
  fieldGroup: {
    marginBottom: 14,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: JobNestColors.primaryText,
    marginBottom: 6,
    fontFamily: JobNestTypography.fontFamily,
  },
  textInput: {
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: JobNestColors.border,
    backgroundColor: JobNestColors.inputBackground,
    paddingHorizontal: 12,
    fontSize: 13,
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: JobNestColors.border,
    backgroundColor: JobNestColors.inputBackground,
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 8,
  },
  textInputWithIcon: {
    flex: 1,
    fontSize: 13,
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  dropdownBtn: {
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: JobNestColors.border,
    backgroundColor: JobNestColors.inputBackground,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownVal: {
    fontSize: 13,
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  dropdownPlaceholder: {
    fontSize: 13,
    color: JobNestColors.mutedText,
    fontFamily: JobNestTypography.fontFamily,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  chipActive: {
    backgroundColor: JobNestColors.paleGreen,
    borderColor: JobNestColors.primary,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '500',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  chipTextActive: {
    color: JobNestColors.primary,
    fontWeight: '700',
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 4,
  },
  dayChip: {
    flex: 1,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  dayChipSelected: {
    backgroundColor: JobNestColors.primary,
  },
  dayChipText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  dayChipTextSelected: {
    color: JobNestColors.white,
    fontWeight: '700',
  },
  bottomBar: {
    paddingVertical: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: JobNestColors.white,
    borderRadius: 16,
    width: '100%',
    maxWidth: 360,
    maxHeight: 400,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: JobNestColors.primaryText,
  },
  modalList: {
    maxHeight: 300,
  },
  modalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  modalItemText: {
    fontSize: 13.5,
    color: JobNestColors.primaryText,
  },
});
