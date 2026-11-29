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
  Search,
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

export default function FullTimeDetailsScreen() {
  const router = useRouter();
  const { preferences, updatePreferences } = useJobNest();

  const [role, setRole] = useState(preferences.preferredRole || 'Software Developer');
  const [education, setEducation] = useState(preferences.education || 'B.E Computer Science');
  const [experience, setExperience] = useState(preferences.experience || '1–3 years');
  const [salary, setSalary] = useState(preferences.expectedSalary || '₹4.5 LPA – ₹7 LPA');
  const [selectedSkills, setSelectedSkills] = useState<string[]>(
    preferences.skills || ['React', 'Node.js', 'JavaScript', 'MongoDB']
  );
  const [location, setLocation] = useState(preferences.preferredLocation || 'Coimbatore');
  const [workPreference, setWorkPreference] = useState(preferences.workPreference || 'On-site');

  // Dropdown modal state
  const [modalType, setModalType] = useState<'education' | 'experience' | 'salary' | null>(null);

  const educationOptions = [
    'B.E Computer Science',
    'B.Tech Information Technology',
    'B.Sc Computer Science',
    'BCA / MCA',
    'B.Com / M.Com',
    'MBA',
    'Other Degree',
  ];

  const experienceOptions = [
    'Fresher',
    'Less than 1 year',
    '1–3 years',
    '3–5 years',
    '5–10 years',
    '10+ years',
  ];

  const salaryOptions = [
    '₹3 LPA – ₹5 LPA',
    '₹5 LPA – ₹8 LPA',
    '₹8 LPA – ₹12 LPA',
    '₹12 LPA – ₹20 LPA',
    'Above ₹20 LPA',
    'Negotiable',
  ];

  const skillOptions = [
    'Python',
    'Java',
    'React',
    'Node.js',
    'SQL',
    'JavaScript',
    'Communication',
    'Marketing',
    'Management',
  ];

  const workOptions = ['On-site', 'Hybrid', 'Remote', 'Any'];

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleContinue = () => {
    updatePreferences({
      jobType: 'full-time',
      preferredRole: role,
      education,
      experience,
      expectedSalary: salary,
      skills: selectedSkills,
      preferredLocation: location,
      workPreference,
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
            <Text style={styles.heading}>Full Time Job Details</Text>
            <Text style={styles.helperText}>
              Tell us about your professional background to get better job matches.
            </Text>
          </View>

          {/* FIELD 1: Preferred Role / Job Title */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Preferred Role / Job Title</Text>
            <View style={styles.inputWrap}>
              <TextInput
                value={role}
                onChangeText={setRole}
                placeholder="e.g. Software Developer, Data Analyst"
                placeholderTextColor={JobNestColors.mutedText}
                style={styles.textInputWithIcon}
              />
              <Search size={18} color={JobNestColors.mutedText} />
            </View>
          </View>

          {/* FIELD 2: Field of Study / Education */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Field of Study / Education</Text>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setModalType('education')}
              style={styles.dropdownBtn}
            >
              <Text style={education ? styles.dropdownVal : styles.dropdownPlaceholder}>
                {education || 'e.g. B.E Computer Science, BSc, MBA'}
              </Text>
              <ChevronDown size={18} color={JobNestColors.secondaryText} />
            </TouchableOpacity>
          </View>

          {/* FIELD 3: Experience Level */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Experience Level</Text>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setModalType('experience')}
              style={styles.dropdownBtn}
            >
              <Text style={experience ? styles.dropdownVal : styles.dropdownPlaceholder}>
                {experience || 'Select experience level'}
              </Text>
              <ChevronDown size={18} color={JobNestColors.secondaryText} />
            </TouchableOpacity>
          </View>

          {/* FIELD 4: Expected Salary (Optional) */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Expected Salary (Optional)</Text>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setModalType('salary')}
              style={styles.dropdownBtn}
            >
              <Text style={salary ? styles.dropdownVal : styles.dropdownPlaceholder}>
                {salary || 'e.g. ₹3 LPA - ₹5 LPA'}
              </Text>
              <ChevronDown size={18} color={JobNestColors.secondaryText} />
            </TouchableOpacity>
          </View>

          {/* FIELD 5: Skills */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Skills (Select multiple)</Text>
            <View style={styles.chipsWrap}>
              {skillOptions.map((s) => {
                const active = selectedSkills.includes(s);
                return (
                  <TouchableOpacity
                    key={s}
                    activeOpacity={0.7}
                    onPress={() => toggleSkill(s)}
                    style={[styles.skillChip, active && styles.skillChipActive]}
                  >
                    <Text style={[styles.skillChipText, active && styles.skillChipTextActive]}>
                      {s}
                    </Text>
                    {active && <Check size={12} color={JobNestColors.white} />}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* FIELD 6: Preferred Location */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Preferred Location</Text>
            <View style={styles.inputWrap}>
              <MapPin size={18} color={JobNestColors.mutedText} style={styles.inputIcon} />
              <TextInput
                value={location}
                onChangeText={setLocation}
                placeholder="e.g. Chennai, Coimbatore"
                placeholderTextColor={JobNestColors.mutedText}
                style={styles.textInputWithIcon}
              />
            </View>
          </View>

          {/* FIELD 7: Work Preference */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Work Preference</Text>
            <View style={styles.workPrefRow}>
              {workOptions.map((opt) => {
                const active = workPreference === opt;
                return (
                  <TouchableOpacity
                    key={opt}
                    activeOpacity={0.8}
                    onPress={() => setWorkPreference(opt)}
                    style={[styles.workChip, active && styles.workChipActive]}
                  >
                    <Text style={[styles.workChipText, active && styles.workChipTextActive]}>
                      {opt}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </ScrollView>

        {/* Bottom Sticky Action Button */}
        <View style={styles.bottomBar}>
          <JobNestButton
            title="Continue  →"
            onPress={handleContinue}
          />
        </View>
      </View>

      {/* Dropdown Selection Modal */}
      <Modal visible={modalType !== null} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {modalType === 'education'
                  ? 'Select Education'
                  : modalType === 'experience'
                  ? 'Select Experience'
                  : 'Select Expected Salary'}
              </Text>
              <TouchableOpacity onPress={() => setModalType(null)}>
                <X size={20} color={JobNestColors.secondaryText} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalList}>
              {(modalType === 'education'
                ? educationOptions
                : modalType === 'experience'
                ? experienceOptions
                : salaryOptions
              ).map((item) => (
                <TouchableOpacity
                  key={item}
                  style={styles.modalItem}
                  onPress={() => {
                    if (modalType === 'education') setEducation(item);
                    if (modalType === 'experience') setExperience(item);
                    if (modalType === 'salary') setSalary(item);
                    setModalType(null);
                  }}
                >
                  <Text style={styles.modalItemText}>{item}</Text>
                  {((modalType === 'education' && education === item) ||
                    (modalType === 'experience' && experience === item) ||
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
  skillChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  skillChipActive: {
    backgroundColor: JobNestColors.primary,
    borderColor: JobNestColors.primary,
  },
  skillChipText: {
    fontSize: 12,
    fontWeight: '500',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  skillChipTextActive: {
    color: JobNestColors.white,
    fontWeight: '600',
  },
  workPrefRow: {
    flexDirection: 'row',
    gap: 8,
  },
  workChip: {
    flex: 1,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  workChipActive: {
    backgroundColor: JobNestColors.paleGreen,
    borderColor: JobNestColors.primary,
  },
  workChipText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: JobNestColors.secondaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  workChipTextActive: {
    color: JobNestColors.primary,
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
