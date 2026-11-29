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
import { WorkMode, EmploymentType } from '@workapp/shared-types';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import { AppButton } from '../../src/components/AppButton';
import {
  User,
  GraduationCap,
  Briefcase,
  IndianRupee,
  Upload,
  Plus,
  X,
} from 'lucide-react-native';

export default function WorkerFullTimeScreen() {
  const router = useRouter();
  const { updateWorkerOnboarding, workerOnboardingData } = useAppStore();

  const [fullName, setFullName] = useState(workerOnboardingData.fullName || 'Deepa Murugan');
  const [email, setEmail] = useState(workerOnboardingData.email || 'deepa.engineer@example.com');
  const [mobile, setMobile] = useState(workerOnboardingData.mobile || '+91 98765 43213');
  const [location, setLocation] = useState(workerOnboardingData.location || 'Chennai, Tamil Nadu');
  const [highestQualification, setHighestQualification] = useState(
    workerOnboardingData.highestQualification || 'B.Tech Information Technology'
  );
  const [institution, setInstitution] = useState(
    workerOnboardingData.institution || 'Anna University'
  );
  const [graduationYear, setGraduationYear] = useState(
    workerOnboardingData.graduationYear?.toString() || '2024'
  );
  const [isExperienced, setIsExperienced] = useState(workerOnboardingData.isExperienced ?? true);
  const [experienceYears, setExperienceYears] = useState(
    workerOnboardingData.totalExperienceYears?.toString() || '2.5'
  );
  const [currentRole, setCurrentRole] = useState(
    workerOnboardingData.currentRole || 'Frontend Software Engineer'
  );
  const [noticePeriod, setNoticePeriod] = useState(
    workerOnboardingData.noticePeriodDays?.toString() || '30'
  );
  const [expectedCtc, setExpectedCtc] = useState(
    workerOnboardingData.expectedSalary?.toString() || '850000'
  );
  const [workMode, setWorkMode] = useState<WorkMode>(
    workerOnboardingData.workMode || WorkMode.HYBRID
  );

  const [skillInput, setSkillInput] = useState('');
  const [skills, setSkills] = useState<string[]>(
    workerOnboardingData.skills?.length
      ? workerOnboardingData.skills
      : ['TypeScript', 'React Native', 'Node.js', 'PostgreSQL']
  );

  const addSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const removeSkill = (s: string) => {
    setSkills(skills.filter((sk) => sk !== s));
  };

  const handleNext = () => {
    if (!fullName.trim()) {
      Alert.alert('Required Field', 'Please enter your full name.');
      return;
    }

    updateWorkerOnboarding({
      fullName,
      email,
      mobile,
      location,
      employmentType: EmploymentType.FULL_TIME,
      highestQualification,
      institution,
      graduationYear: parseInt(graduationYear, 10) || 2024,
      isExperienced,
      totalExperienceYears: isExperienced ? parseFloat(experienceYears) || 0 : 0,
      currentRole: isExperienced ? currentRole : 'Fresher',
      noticePeriodDays: parseInt(noticePeriod, 10) || 0,
      expectedSalary: parseFloat(expectedCtc) || 600000,
      workMode,
      skills,
    });

    router.push('/(onboarding)/worker-review');
  };

  return (
    <View style={styles.container}>
      <AppHeader showBack showRoleSwitcher={false} showNotifications={false} />

      {/* Progress Step Header */}
      <View style={styles.progressContainer}>
        <View style={styles.stepInfoRow}>
          <Text style={styles.stepLabel}>STEP 2 OF 3 • FULL-TIME PROFILE</Text>
          <Text style={styles.stepPercent}>66% Completed</Text>
        </View>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: '66%' }]} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>Professional & Education Profile</Text>
        <Text style={styles.pageSubtitle}>
          Complete your career credentials to be matched with verified IT, corporate, and engineering employers.
        </Text>

        {/* Section 1: Personal Info */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <User size={18} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Basic Information</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.textInput}
              value={fullName}
              onChangeText={setFullName}
              placeholder="e.g. Deepa Murugan"
              placeholderTextColor={Colors.textMuted}
            />
          </View>

          <View style={styles.rowInputs}>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={styles.textInput}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder="deepa@example.com"
                placeholderTextColor={Colors.textMuted}
              />
            </View>

            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Location / City</Text>
              <TextInput
                style={styles.textInput}
                value={location}
                onChangeText={setLocation}
                placeholder="Chennai, Tamil Nadu"
                placeholderTextColor={Colors.textMuted}
              />
            </View>
          </View>
        </View>

        {/* Section 2: Education */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <GraduationCap size={18} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Education</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Highest Qualification *</Text>
            <TextInput
              style={styles.textInput}
              value={highestQualification}
              onChangeText={setHighestQualification}
              placeholder="e.g. B.Tech Computer Science / B.Sc / MBA"
              placeholderTextColor={Colors.textMuted}
            />
          </View>

          <View style={styles.rowInputs}>
            <View style={[styles.inputGroup, { flex: 2 }]}>
              <Text style={styles.label}>Institution / College</Text>
              <TextInput
                style={styles.textInput}
                value={institution}
                onChangeText={setInstitution}
                placeholder="Anna University / NIT"
                placeholderTextColor={Colors.textMuted}
              />
            </View>

            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Grad Year</Text>
              <TextInput
                style={styles.textInput}
                value={graduationYear}
                onChangeText={setGraduationYear}
                keyboardType="numeric"
                placeholder="2024"
                placeholderTextColor={Colors.textMuted}
              />
            </View>
          </View>
        </View>

        {/* Section 3: Professional Experience */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Briefcase size={18} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Experience & Role</Text>
          </View>

          <Text style={styles.label}>Experience Level</Text>
          <View style={styles.toggleRow}>
            <TouchableOpacity
              onPress={() => setIsExperienced(false)}
              style={[styles.toggleBtn, !isExperienced && styles.toggleBtnActive]}
            >
              <Text style={[styles.toggleBtnText, !isExperienced && styles.toggleBtnTextActive]}>
                Fresher (0 Years)
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setIsExperienced(true)}
              style={[styles.toggleBtn, isExperienced && styles.toggleBtnActive]}
            >
              <Text style={[styles.toggleBtnText, isExperienced && styles.toggleBtnTextActive]}>
                Experienced Professional
              </Text>
            </TouchableOpacity>
          </View>

          {isExperienced && (
            <View style={styles.rowInputs}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>Total Exp (Years)</Text>
                <TextInput
                  style={styles.textInput}
                  value={experienceYears}
                  onChangeText={setExperienceYears}
                  keyboardType="numeric"
                  placeholder="2.5"
                  placeholderTextColor={Colors.textMuted}
                />
              </View>

              <View style={[styles.inputGroup, { flex: 2 }]}>
                <Text style={styles.label}>Current / Last Role</Text>
                <TextInput
                  style={styles.textInput}
                  value={currentRole}
                  onChangeText={setCurrentRole}
                  placeholder="Software Engineer"
                  placeholderTextColor={Colors.textMuted}
                />
              </View>
            </View>
          )}

          {/* Skills Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Core Skills</Text>
            <View style={styles.addSkillRow}>
              <TextInput
                style={[styles.textInput, { flex: 1 }]}
                value={skillInput}
                onChangeText={setSkillInput}
                placeholder="Add skill (e.g. React Native, Docker)"
                placeholderTextColor={Colors.textMuted}
                onSubmitEditing={addSkill}
              />
              <TouchableOpacity onPress={addSkill} style={styles.addSkillBtn}>
                <Plus size={18} color="#FFF" />
              </TouchableOpacity>
            </View>

            <View style={styles.skillsTagRow}>
              {skills.map((s) => (
                <View key={s} style={styles.skillPill}>
                  <Text style={styles.skillPillText}>{s}</Text>
                  <TouchableOpacity onPress={() => removeSkill(s)}>
                    <X size={14} color={Colors.textSecondary} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Section 4: Expectations & Work Mode */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <IndianRupee size={18} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Expectations</Text>
          </View>

          <View style={styles.rowInputs}>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Expected Annual CTC (₹)</Text>
              <TextInput
                style={styles.textInput}
                value={expectedCtc}
                onChangeText={setExpectedCtc}
                keyboardType="numeric"
                placeholder="850000"
                placeholderTextColor={Colors.textMuted}
              />
            </View>

            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Notice Period (Days)</Text>
              <TextInput
                style={styles.textInput}
                value={noticePeriod}
                onChangeText={setNoticePeriod}
                keyboardType="numeric"
                placeholder="30"
                placeholderTextColor={Colors.textMuted}
              />
            </View>
          </View>

          <Text style={styles.label}>Preferred Work Mode</Text>
          <View style={styles.workModeRow}>
            {[WorkMode.HYBRID, WorkMode.ON_SITE, WorkMode.REMOTE].map((mode) => (
              <TouchableOpacity
                key={mode}
                onPress={() => setWorkMode(mode)}
                style={[styles.modeBtn, workMode === mode && styles.modeBtnActive]}
              >
                <Text style={[styles.modeBtnText, workMode === mode && styles.modeBtnTextActive]}>
                  {mode.replace('_', '-')}
                </Text>
              </TouchableOpacity>
            ))}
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
  addSkillRow: {
    flexDirection: 'row',
    gap: 8,
  },
  addSkillBtn: {
    backgroundColor: Colors.primary,
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skillsTagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 6,
  },
  skillPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
  },
  skillPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
  workModeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  modeBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceHover,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  modeBtnActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  modeBtnText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  modeBtnTextActive: {
    color: Colors.primaryDark,
  },
  footer: {
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: '#FFF',
  },
});
