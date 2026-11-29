import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import { AppButton } from '../../src/components/AppButton';
import {
  FileText,
  Upload,
  Sparkles,
  CheckCircle2,
  Trash2,
  Eye,
  RefreshCw,
} from 'lucide-react-native';

export default function ResumeManagerScreen() {
  const { workerProfile, updateWorkerOnboarding } = useAppStore();

  const [hasResume, setHasResume] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [showExtracted, setShowExtracted] = useState(false);

  const [extractedData, setExtractedData] = useState({
    name: 'Karthik S',
    education: 'B.Sc Computer Science, 3rd Year (Rasipuram Arts & Science College)',
    extractedSkills: ['Customer Greeting', 'Counter Service', 'UPI Billing', 'Inventory Count', 'Basic Math'],
    totalExperience: 'College Part-time Project Work & Local Retail Assistance',
  });

  const handleSimulateUpload = () => {
    Alert.alert(
      'Upload Resume',
      'Select a PDF or DOCX file from your device.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Upload "karthik_resume_2026.pdf"',
          onPress: () => {
            setHasResume(true);
            triggerAiAnalysis();
          },
        },
      ]
    );
  };

  const triggerAiAnalysis = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setShowExtracted(true);
    }, 1200);
  };

  const confirmAiExtraction = () => {
    Alert.alert(
      'Profile Updated',
      'The AI-verified skills and education have been confirmed and saved to your live profile.'
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader showBack title="Resume & AI Parser" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Upload Card */}
        <View style={styles.uploadCard}>
          <View style={styles.fileIconWrap}>
            <FileText size={28} color={Colors.primary} />
          </View>

          {hasResume ? (
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.fileName}>karthik_profile_resume.pdf</Text>
              <Text style={styles.fileMeta}>Uploaded • 245 KB • Primary Document</Text>
            </View>
          ) : (
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.fileName}>No resume attached</Text>
              <Text style={styles.fileMeta}>PDF, DOCX up to 5 MB</Text>
            </View>
          )}

          <TouchableOpacity onPress={handleSimulateUpload} style={styles.iconBtn}>
            <Upload size={18} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* AI Resume Analyzer Feature */}
        <View style={styles.aiAnalyzerCard}>
          <View style={styles.aiHeader}>
            <Sparkles size={20} color={Colors.primary} />
            <Text style={styles.aiTitle}>AI Resume Parser & Skill Extractor</Text>
          </View>
          <Text style={styles.aiSubtitle}>
            Our neural parser reads your resume and structures skills, education, and timings to maximize employer match rates.
          </Text>

          <AppButton
            title={analyzing ? 'Analyzing Document...' : 'Run AI Analysis'}
            loading={analyzing}
            variant="secondary"
            icon={<Sparkles size={16} color={Colors.primaryDark} />}
            onPress={triggerAiAnalysis}
          />
        </View>

        {/* User Confirmation Required for AI Extracted Info */}
        {showExtracted && (
          <View style={styles.extractedCard}>
            <View style={styles.extractedTop}>
              <CheckCircle2 size={18} color={Colors.primary} />
              <Text style={styles.extractedTitle}>Extracted Information (Review & Confirm)</Text>
            </View>
            <Text style={styles.extractedNote}>
              In accordance with our trust & verification guidelines, please verify the extracted fields before saving to your profile.
            </Text>

            <View style={styles.fieldBlock}>
              <Text style={styles.fieldLabel}>Verified Name</Text>
              <Text style={styles.fieldValue}>{extractedData.name}</Text>
            </View>

            <View style={styles.fieldBlock}>
              <Text style={styles.fieldLabel}>Education</Text>
              <Text style={styles.fieldValue}>{extractedData.education}</Text>
            </View>

            <View style={styles.fieldBlock}>
              <Text style={styles.fieldLabel}>Extracted Core Skills</Text>
              <View style={styles.skillsTagRow}>
                {extractedData.extractedSkills.map((s) => (
                  <View key={s} style={styles.skillTag}>
                    <Text style={styles.skillTagText}>{s}</Text>
                  </View>
                ))}
              </View>
            </View>

            <AppButton
              title="Confirm & Save to Profile"
              size="md"
              onPress={confirmAiExtraction}
              style={{ marginTop: Spacing.sm }}
            />
          </View>
        )}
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
    gap: Spacing.lg,
  },
  uploadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    gap: 14,
  },
  fileIconWrap: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fileName: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  fileMeta: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  iconBtn: {
    padding: 8,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceHover,
  },
  aiAnalyzerCard: {
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  aiTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  aiSubtitle: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    lineHeight: 18,
    marginBottom: Spacing.xs,
  },
  extractedCard: {
    backgroundColor: Colors.surfaceCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  extractedTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  extractedTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  extractedNote: {
    fontSize: 11,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  fieldBlock: {
    gap: 4,
    backgroundColor: Colors.surfaceHover,
    padding: 10,
    borderRadius: Radius.md,
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  fieldValue: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  skillsTagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 2,
  },
  skillTag: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  skillTagText: {
    fontSize: 11,
    color: Colors.primaryDark,
    fontWeight: '600',
  },
});
