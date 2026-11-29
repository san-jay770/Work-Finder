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
import {
  EmploymentType,
  PayFrequency,
  WorkMode,
  BusinessCategory,
} from '@workapp/shared-types';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import { AppButton } from '../../src/components/AppButton';
import {
  Store,
  Building,
  Clock,
  IndianRupee,
  MapPin,
  Calendar,
  Sparkles,
  Check,
} from 'lucide-react-native';

export default function PostJobScreen() {
  const router = useRouter();
  const { createJob, currentBusiness } = useAppStore();

  const [mode, setMode] = useState<'QUICK' | 'ADVANCED'>('QUICK');

  // Shared / Mode A Form State
  const [title, setTitle] = useState('Tea Shop Assistant & Evening Service');
  const [category, setCategory] = useState<BusinessCategory>(
    currentBusiness?.category || BusinessCategory.TEA_SHOP
  );
  const [vacancies, setVacancies] = useState('2');
  const [salaryAmount, setSalaryAmount] = useState('350');
  const [payFrequency, setPayFrequency] = useState<PayFrequency>(PayFrequency.DAILY);
  const [workTiming, setWorkTiming] = useState('5:00 PM – 10:00 PM');
  const [workingDays, setWorkingDays] = useState('Monday - Saturday');
  const [locationName, setLocationName] = useState(
    currentBusiness?.address || 'Old Bus Stand Road, Rasipuram'
  );
  const [minExp, setMinExp] = useState('0');
  const [description, setDescription] = useState(
    'Assisting with customer tea/coffee service, packing evening snacks, and keeping the service desk clean.'
  );

  // Mode B Specific State
  const [employmentType, setEmploymentType] = useState<EmploymentType>(EmploymentType.PART_TIME);
  const [workMode, setWorkMode] = useState<WorkMode>(WorkMode.ON_SITE);
  const [requiredSkills, setRequiredSkills] = useState('Counter Service, Customer Greeting, Basic Math');
  const [benefits, setBenefits] = useState('Daily cash/UPI payout, evening refreshments');

  const handlePublish = () => {
    if (!title.trim() || !salaryAmount) {
      Alert.alert('Required Fields', 'Please provide job title and salary amount.');
      return;
    }

    const skillsArray = requiredSkills.split(',').map((s) => s.trim()).filter(Boolean);
    const benefitsArray = benefits.split(',').map((b) => b.trim()).filter(Boolean);

    const newJob = createJob({
      title,
      businessCategory: category,
      vacancies: parseInt(vacancies, 10) || 1,
      salaryMin: parseFloat(salaryAmount) || 350,
      salaryMax: parseFloat(salaryAmount) || 350,
      payFrequency,
      workTiming,
      workingDays: workingDays.split(',').map((d) => d.trim()),
      locationName,
      minExperienceYears: parseFloat(minExp) || 0,
      description,
      employmentType: mode === 'ADVANCED' ? employmentType : EmploymentType.PART_TIME,
      workMode: mode === 'ADVANCED' ? workMode : WorkMode.ON_SITE,
      postingMode: mode,
      requiredSkills: skillsArray,
      benefits: benefitsArray,
    });

    Alert.alert(
      'Job Published Live!',
      `"${newJob.title}" is now active in the Rasipuram & regional employment marketplace.`,
      [{ text: 'View in My Jobs', onPress: () => router.push('/(owner)/jobs') }]
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader title="Create Job Opening" />

      {/* Mode Switcher: Mode A vs Mode B */}
      <View style={styles.modeToggleContainer}>
        <TouchableOpacity
          onPress={() => {
            setMode('QUICK');
            setTitle('Tea Shop Assistant & Evening Service');
            setSalaryAmount('350');
            setPayFrequency(PayFrequency.DAILY);
          }}
          style={[styles.modeTab, mode === 'QUICK' && styles.modeTabActive]}
        >
          <Store size={16} color={mode === 'QUICK' ? Colors.primaryDark : Colors.textSecondary} />
          <View>
            <Text style={[styles.modeTabTitle, mode === 'QUICK' && styles.modeTabTitleActive]}>
              Quick Posting (Mode A)
            </Text>
            <Text style={styles.modeTabSub}>Tea shops, retail, supermarkets</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            setMode('ADVANCED');
            setTitle('Full Stack TypeScript / React Developer');
            setSalaryAmount('850000');
            setPayFrequency(PayFrequency.ANNUAL_CTC);
            setEmploymentType(EmploymentType.FULL_TIME);
            setWorkMode(WorkMode.HYBRID);
          }}
          style={[styles.modeTab, mode === 'ADVANCED' && styles.modeTabActive]}
        >
          <Building
            size={16}
            color={mode === 'ADVANCED' ? Colors.primaryDark : Colors.textSecondary}
          />
          <View>
            <Text style={[styles.modeTabTitle, mode === 'ADVANCED' && styles.modeTabTitleActive]}>
              Advanced (Mode B)
            </Text>
            <Text style={styles.modeTabSub}>IT, startups, corporate roles</Text>
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Core Vacancy Details */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Vacancy Information</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Job Title *</Text>
            <TextInput
              style={styles.textInput}
              value={title}
              onChangeText={setTitle}
              placeholder="e.g. Tea Shop Assistant"
              placeholderTextColor={Colors.textMuted}
            />
          </View>

          <View style={styles.rowInputs}>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Vacancies *</Text>
              <TextInput
                style={styles.textInput}
                value={vacancies}
                onChangeText={setVacancies}
                keyboardType="numeric"
                placeholder="2"
                placeholderTextColor={Colors.textMuted}
              />
            </View>

            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Min Experience (Yrs)</Text>
              <TextInput
                style={styles.textInput}
                value={minExp}
                onChangeText={setMinExp}
                keyboardType="numeric"
                placeholder="0"
                placeholderTextColor={Colors.textMuted}
              />
            </View>
          </View>
        </View>

        {/* SCREEN 23: Transparent Compensation Configuration */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <IndianRupee size={18} color={Colors.primary} />
            <Text style={styles.cardTitle}>Compensation Configuration</Text>
          </View>

          <Text style={styles.label}>Payment Frequency *</Text>
          <View style={styles.freqPillRow}>
            {[
              { label: 'Daily (₹/day)', value: PayFrequency.DAILY },
              { label: 'Hourly (₹/hr)', value: PayFrequency.HOURLY },
              { label: 'Weekly', value: PayFrequency.WEEKLY },
              { label: 'Monthly (₹/mo)', value: PayFrequency.MONTHLY },
              { label: 'Annual CTC (₹)', value: PayFrequency.ANNUAL_CTC },
            ].map((freq) => (
              <TouchableOpacity
                key={freq.value}
                onPress={() => setPayFrequency(freq.value)}
                style={[styles.freqPill, payFrequency === freq.value && styles.freqPillActive]}
              >
                <Text
                  style={[
                    styles.freqPillText,
                    payFrequency === freq.value && styles.freqPillTextActive,
                  ]}
                >
                  {freq.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Salary Amount (₹) *</Text>
            <TextInput
              style={styles.textInput}
              value={salaryAmount}
              onChangeText={setSalaryAmount}
              keyboardType="numeric"
              placeholder={payFrequency === PayFrequency.DAILY ? '350' : '850000'}
              placeholderTextColor={Colors.textMuted}
            />
          </View>
        </View>

        {/* Schedule & Timing */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Clock size={18} color={Colors.primary} />
            <Text style={styles.cardTitle}>Shift & Schedule</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Working Hours *</Text>
            <TextInput
              style={styles.textInput}
              value={workTiming}
              onChangeText={setWorkTiming}
              placeholder="e.g. 5:00 PM – 10:00 PM"
              placeholderTextColor={Colors.textMuted}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Working Days</Text>
            <TextInput
              style={styles.textInput}
              value={workingDays}
              onChangeText={setWorkingDays}
              placeholder="Monday - Saturday"
              placeholderTextColor={Colors.textMuted}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Shop / Job Location *</Text>
            <TextInput
              style={styles.textInput}
              value={locationName}
              onChangeText={setLocationName}
              placeholder="Rasipuram, Namakkal"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
        </View>

        {/* Job Description & Requirements */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Description & Skills</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Job Description</Text>
            <TextInput
              style={[styles.textInput, styles.multilineInput]}
              multiline
              numberOfLines={3}
              value={description}
              onChangeText={setDescription}
              placeholder="Brief details about the work..."
              placeholderTextColor={Colors.textMuted}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Required Skills (Comma separated)</Text>
            <TextInput
              style={styles.textInput}
              value={requiredSkills}
              onChangeText={setRequiredSkills}
              placeholder="e.g. Counter Service, UPI Billing"
              placeholderTextColor={Colors.textMuted}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Perks & Benefits</Text>
            <TextInput
              style={styles.textInput}
              value={benefits}
              onChangeText={setBenefits}
              placeholder="e.g. Evening tea, performance bonus"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
        </View>

        <AppButton
          title="Publish Job Vacancy"
          size="lg"
          onPress={handlePublish}
          style={{ marginBottom: Spacing.xl }}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  modeToggleContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceHover,
    padding: 6,
    gap: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modeTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: Radius.md,
  },
  modeTabActive: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: Colors.border,
    elevation: 1,
  },
  modeTabTitle: {
    fontSize: Typography.fontSize.xs,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  modeTabTitleActive: {
    color: Colors.primaryDark,
    fontWeight: '700',
  },
  modeTabSub: {
    fontSize: 9,
    color: Colors.textMuted,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.md,
  },
  card: {
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontSize: Typography.fontSize.sm,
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
    fontSize: Typography.fontSize.sm,
    color: Colors.textPrimary,
  },
  multilineInput: {
    height: 70,
    textAlignVertical: 'top',
  },
  freqPillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  freqPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceHover,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  freqPillActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  freqPillText: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  freqPillTextActive: {
    color: Colors.primaryDark,
    fontWeight: '700',
  },
});
