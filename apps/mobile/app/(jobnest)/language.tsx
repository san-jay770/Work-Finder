import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { JobNestStatusBar } from '../../src/jobnest/JobNestStatusBar';
import { JobNestButton } from '../../src/jobnest/JobNestButton';
import { JobNestColors, JobNestTypography } from '../../src/jobnest/JobNestTheme';
import { ScreenNavigatorModal } from '../../src/jobnest/ScreenNavigatorModal';
import { JobNestContainer } from '../../src/jobnest/JobNestContainer';
import { useJobNest } from '../../src/jobnest/JobNestContext';

interface LanguageItem {
  id: string;
  name: string;
  nativeName: string;
  flagEmoji: string;
}

const LANGUAGES: LanguageItem[] = [
  { id: 'en', name: 'English', nativeName: 'English', flagEmoji: '🇬🇧' },
  { id: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flagEmoji: '🇮🇳' },
  { id: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flagEmoji: '🇮🇳' },
  { id: 'te', name: 'Telugu', nativeName: 'తెలుగు', flagEmoji: '🇮🇳' },
  { id: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flagEmoji: '🇮🇳' },
];

export default function LanguageScreen() {
  const router = useRouter();
  const { selectedLanguage, setSelectedLanguage } = useJobNest();

  const handleContinue = () => {
    router.push('/(jobnest)/role-select');
  };

  return (
    <JobNestContainer>
      <JobNestStatusBar />
      <ScreenNavigatorModal />

      <View style={styles.contentWrap}>
        {/* Top Back Navigation Bar */}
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
          style={styles.scrollList}
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Heading and Helper */}
          <View style={styles.headerBlock}>
            <Text style={styles.heading}>Select Language</Text>
            <Text style={styles.helperText}>
              Choose your preferred language to continue.
            </Text>
          </View>

          {/* Language Options List */}
          <View style={styles.list}>
            {LANGUAGES.map((lang) => {
              const isSelected = selectedLanguage === lang.nativeName || selectedLanguage === lang.name;
              return (
                <TouchableOpacity
                  key={lang.id}
                  activeOpacity={0.8}
                  onPress={() => setSelectedLanguage(lang.nativeName)}
                  style={[
                    styles.row,
                    isSelected ? styles.rowSelected : styles.rowUnselected,
                  ]}
                >
                  <View style={styles.rowLeft}>
                    <Text style={styles.flagEmoji}>{lang.flagEmoji}</Text>
                    <Text
                      style={[
                        styles.langName,
                        isSelected && styles.langNameSelected,
                      ]}
                    >
                      {lang.nativeName}
                    </Text>
                  </View>

                  {/* Radio Indicator */}
                  <View
                    style={[
                      styles.radioCircle,
                      isSelected && styles.radioCircleSelected,
                    ]}
                  >
                    {isSelected && <View style={styles.radioInnerDot} />}
                  </View>
                </TouchableOpacity>
              );
            })}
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
  scrollList: {
    flex: 1,
  },
  scrollContainer: {
    paddingTop: 12,
    paddingBottom: 20,
  },
  headerBlock: {
    marginBottom: 24,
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
  list: {
    gap: 8,
  },
  row: {
    height: 54,
    borderRadius: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowSelected: {
    backgroundColor: JobNestColors.paleGreen,
    borderWidth: 1.5,
    borderColor: JobNestColors.primary,
  },
  rowUnselected: {
    backgroundColor: JobNestColors.white,
    borderWidth: 1,
    borderColor: JobNestColors.border,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  flagEmoji: {
    fontSize: 20,
  },
  langName: {
    fontSize: 14.5,
    fontWeight: '500',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  langNameSelected: {
    fontWeight: '700',
    color: JobNestColors.darkGreen,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircleSelected: {
    borderColor: JobNestColors.primary,
  },
  radioInnerDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: JobNestColors.primary,
  },
  bottomBar: {
    paddingVertical: 18,
  },
});
