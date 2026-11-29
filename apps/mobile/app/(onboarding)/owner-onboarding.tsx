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
import { BusinessCategory, UserRoleType } from '@workapp/shared-types';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import { AppButton } from '../../src/components/AppButton';
import {
  Store,
  MapPin,
  FileCheck2,
  Phone,
  Building,
} from 'lucide-react-native';

const CATEGORIES = [
  BusinessCategory.TEA_SHOP,
  BusinessCategory.BAKERY,
  BusinessCategory.SUPERMARKET,
  BusinessCategory.RESTAURANT,
  BusinessCategory.RETAIL,
  BusinessCategory.DELIVERY,
  BusinessCategory.WAREHOUSE,
  BusinessCategory.IT_COMPANY,
  BusinessCategory.STARTUP,
  BusinessCategory.CORPORATE,
  BusinessCategory.PETROL_BUNK,
  BusinessCategory.OTHER,
];

export default function OwnerOnboardingScreen() {
  const router = useRouter();
  const { updateOwnerOnboarding, ownerOnboardingData, selectOnboardingRole } = useAppStore();

  const [businessName, setBusinessName] = useState(
    ownerOnboardingData.name || 'Murugan Tea Stall & Evening Snacks'
  );
  const [category, setCategory] = useState<BusinessCategory>(
    ownerOnboardingData.category || BusinessCategory.TEA_SHOP
  );
  const [description, setDescription] = useState(
    ownerOnboardingData.description || 'Authentic tea, coffee and evening snacks point in Rasipuram market.'
  );
  const [address, setAddress] = useState(
    ownerOnboardingData.address || 'Old Bus Stand Road, Near Clock Tower'
  );
  const [city, setCity] = useState(ownerOnboardingData.city || 'Rasipuram');
  const [district, setDistrict] = useState(ownerOnboardingData.district || 'Namakkal');
  const [pincode, setPincode] = useState(ownerOnboardingData.pincode || '637408');
  const [ownerName, setOwnerName] = useState('Arun Kumar');
  const [contactMobile, setContactMobile] = useState('+91 98765 43210');
  const [verificationDocType, setVerificationDocType] = useState('FSSAI / Local Trade License');

  const handleContinue = () => {
    if (!businessName.trim() || !address.trim()) {
      Alert.alert('Required Fields', 'Please enter your business name and address.');
      return;
    }

    selectOnboardingRole(UserRoleType.OWNER);
    updateOwnerOnboarding({
      name: businessName,
      category,
      type: category === BusinessCategory.IT_COMPANY ? 'Startup' : 'Local Shop',
      description,
      address,
      city,
      district,
      pincode,
      contactMobile,
    });

    router.push('/(auth)/login');
  };

  return (
    <View style={styles.container}>
      <AppHeader showBack showRoleSwitcher={false} showNotifications={false} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.badgeRow}>
          <Store size={20} color={Colors.primary} />
          <Text style={styles.badgeText}>Employer & Business Portal Setup</Text>
        </View>

        <Text style={styles.pageTitle}>Register Your Business</Text>
        <Text style={styles.pageSubtitle}>
          Whether you run a local tea shop in Rasipuram, a supermarket, or a tech enterprise, start hiring workers in minutes.
        </Text>

        {/* Section 1: Business Details */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Building size={18} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Business Profile</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Business / Shop Name *</Text>
            <TextInput
              style={styles.textInput}
              value={businessName}
              onChangeText={setBusinessName}
              placeholder="e.g. Murugan Tea Stall"
              placeholderTextColor={Colors.textMuted}
            />
          </View>

          <Text style={styles.label}>Business Category *</Text>
          <View style={styles.catWrap}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                onPress={() => setCategory(cat)}
                style={[styles.catChip, category === cat && styles.catChipActive]}
              >
                <Text style={[styles.catChipText, category === cat && styles.catChipTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Brief Description</Text>
            <TextInput
              style={[styles.textInput, styles.multilineInput]}
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={3}
              placeholder="Tell candidates what your business does..."
              placeholderTextColor={Colors.textMuted}
            />
          </View>
        </View>

        {/* Section 2: Location */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <MapPin size={18} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Shop / Office Location</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Street Address *</Text>
            <TextInput
              style={styles.textInput}
              value={address}
              onChangeText={setAddress}
              placeholder="Street or Landmark"
              placeholderTextColor={Colors.textMuted}
            />
          </View>

          <View style={styles.rowInputs}>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Town / City *</Text>
              <TextInput
                style={styles.textInput}
                value={city}
                onChangeText={setCity}
                placeholder="Rasipuram"
                placeholderTextColor={Colors.textMuted}
              />
            </View>

            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>District</Text>
              <TextInput
                style={styles.textInput}
                value={district}
                onChangeText={setDistrict}
                placeholder="Namakkal"
                placeholderTextColor={Colors.textMuted}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>PIN Code</Text>
            <TextInput
              style={styles.textInput}
              value={pincode}
              onChangeText={setPincode}
              keyboardType="numeric"
              placeholder="637408"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
        </View>

        {/* Section 3: Verification */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <FileCheck2 size={18} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Verification Method</Text>
          </View>
          <Text style={styles.verificationNote}>
            We support flexible verification for small vendors: FSSAI, Trade License, Udyam MSME, or GST.
          </Text>

          <View style={styles.pillWrap}>
            {['FSSAI / Food License', 'GST Certificate', 'Udyam MSME', 'Electricity / Shop Bill'].map(
              (doc) => (
                <TouchableOpacity
                  key={doc}
                  onPress={() => setVerificationDocType(doc)}
                  style={[styles.pill, verificationDocType === doc && styles.pillActive]}
                >
                  <Text style={[styles.pillText, verificationDocType === doc && styles.pillTextActive]}>
                    {doc}
                  </Text>
                </TouchableOpacity>
              )
            )}
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <AppButton title="Continue to Verification" size="lg" onPress={handleContinue} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.lg,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primaryDark,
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
  card: {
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
  multilineInput: {
    height: 72,
    textAlignVertical: 'top',
  },
  catWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  catChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceHover,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  catChipActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  catChipText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  catChipTextActive: {
    color: Colors.primaryDark,
    fontWeight: '700',
  },
  verificationNote: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  pillWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceHover,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pillActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  pillText: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  pillTextActive: {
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
