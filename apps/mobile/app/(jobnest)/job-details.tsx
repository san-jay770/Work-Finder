import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  ChevronLeft,
  Share2,
  Heart,
  Building2,
  CheckCircle2,
  MapPin,
  IndianRupee,
  Briefcase,
  GraduationCap,
  Sparkles,
  Check,
  Clock,
  Laptop,
  CheckSquare,
  Gift,
} from 'lucide-react-native';
import { JobNestStatusBar } from '../../src/jobnest/JobNestStatusBar';
import { JobNestColors, JobNestTypography } from '../../src/jobnest/JobNestTheme';
import { OfficeBuildingBanner } from '../../src/jobnest/Illustrations';
import { ScreenNavigatorModal } from '../../src/jobnest/ScreenNavigatorModal';
import { JobNestContainer } from '../../src/jobnest/JobNestContainer';

export default function JobDetailsScreen() {
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const [applied, setApplied] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const tags = [
    { id: '1', label: '1–3 Years', icon: Clock },
    { id: '2', label: 'B.E / B.Tech', icon: GraduationCap },
    { id: '3', label: 'On-site', icon: Laptop },
  ];

  const skills = ['React', 'Node.js', 'JavaScript', 'MongoDB', 'REST APIs', 'Git'];

  const responsibilities = [
    'Develop high-performance front-end web and mobile applications using React.',
    'Build reliable RESTful microservices with Node.js and MongoDB.',
    'Collaborate with UI/UX designers and product managers to craft seamless user experiences.',
    'Participate in code reviews, automated unit testing and agile sprint cycles.',
  ];

  const benefits = [
    'Health insurance coverage for self & family',
    'Annual performance bonus & increments',
    'Flexible learning & certification allowances',
    'Paid leave, casual leave and festival holidays',
  ];

  const handleApply = () => {
    setApplied(true);
    setShowSuccessModal(true);
  };

  return (
    <JobNestContainer disableHorizontalPadding>
      <JobNestStatusBar />
      <ScreenNavigatorModal />

      {/* Top Action Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.iconBtn}
          activeOpacity={0.7}
        >
          <ChevronLeft size={22} color={JobNestColors.primaryText} />
        </TouchableOpacity>

        <View style={styles.topBarRight}>
          <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
            <Share2 size={18} color={JobNestColors.primaryText} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setSaved(!saved)}
            style={styles.iconBtn}
            activeOpacity={0.7}
          >
            <Heart
              size={18}
              color={saved ? '#EF4444' : JobNestColors.primaryText}
              fill={saved ? '#EF4444' : 'none'}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scrollContent}
        contentContainerStyle={styles.scrollContentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Company Cover Image (height ~170px, radius 14px) */}
        <View style={styles.bannerContainer}>
          <OfficeBuildingBanner />
        </View>

        {/* Main Job Information Card */}
        <View style={styles.infoCard}>
          <Text style={styles.jobTitle}>Software Developer</Text>

          {/* Company & Verification Row */}
          <View style={styles.companyRow}>
            <View style={styles.companyIconBox}>
              <Building2 size={15} color={JobNestColors.primary} />
            </View>
            <Text style={styles.companyName}>TechNova Solutions</Text>
            <View style={styles.verifiedBadge}>
              <CheckCircle2 size={13} color={JobNestColors.primary} fill="#E7F6EE" />
              <Text style={styles.verifiedText}>Verified Employer</Text>
            </View>
          </View>

          {/* Location & Employment Type */}
          <View style={styles.metaRow}>
            <MapPin size={14} color={JobNestColors.secondaryText} />
            <Text style={styles.metaText}>Coimbatore • Full-time</Text>
          </View>

          {/* Salary Row */}
          <View style={styles.salaryRow}>
            <View style={styles.salaryIconCircle}>
              <IndianRupee size={15} color={JobNestColors.primary} />
            </View>
            <Text style={styles.salaryText}>₹4.5 LPA – ₹7 LPA</Text>
          </View>

          {/* Tag Pills */}
          <View style={styles.tagsRow}>
            {tags.map((t) => {
              const IconComp = t.icon;
              return (
                <View key={t.id} style={styles.tagPill}>
                  <IconComp size={12} color={JobNestColors.primary} />
                  <Text style={styles.tagText}>{t.label}</Text>
                </View>
              );
            })}
          </View>

          <View style={styles.divider} />

          {/* Job Description */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionHeading}>Job Description</Text>
            <Text style={styles.descriptionText}>
              We are looking for a passionate Software Developer to join our growing team.
              You will work on modern web technologies and contribute to exciting projects.
            </Text>
          </View>

          {/* Skills Required */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionHeading}>Skills Required</Text>
            <View style={styles.skillsRow}>
              {skills.map((skill) => (
                <View key={skill} style={styles.skillPill}>
                  <Text style={styles.skillText}>{skill}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Key Responsibilities */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionHeading}>Key Responsibilities</Text>
            <View style={styles.bulletList}>
              {responsibilities.map((r, i) => (
                <View key={i} style={styles.bulletItem}>
                  <CheckSquare size={14} color={JobNestColors.primary} style={styles.bulletIcon} />
                  <Text style={styles.bulletText}>{r}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Benefits */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionHeading}>Benefits & Perks</Text>
            <View style={styles.bulletList}>
              {benefits.map((b, i) => (
                <View key={i} style={styles.bulletItem}>
                  <Gift size={14} color={JobNestColors.primary} style={styles.bulletIcon} />
                  <Text style={styles.bulletText}>{b}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Apply Action (Height 50px, Green #008C52, Radius 12px) */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          onPress={handleApply}
          disabled={applied}
          style={[styles.applyButton, applied && styles.appliedButton]}
          activeOpacity={0.85}
        >
          {applied ? (
            <View style={styles.applyBtnContent}>
              <Check size={18} color={JobNestColors.white} />
              <Text style={styles.applyBtnText}>Applied Successfully</Text>
            </View>
          ) : (
            <Text style={styles.applyBtnText}>Apply Now</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Application Success Modal */}
      <Modal visible={showSuccessModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalSuccessCircle}>
              <Check size={32} color={JobNestColors.primary} />
            </View>
            <Text style={styles.modalTitle}>Application Submitted!</Text>
            <Text style={styles.modalBody}>
              Your application has been received by TechNova Solutions. The recruiting team will review your profile and update your application status.
            </Text>
            <TouchableOpacity
              onPress={() => setShowSuccessModal(false)}
              style={styles.modalCloseBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.modalCloseBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </JobNestContainer>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
    backgroundColor: JobNestColors.white,
  },
  topBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    flex: 1,
  },
  scrollContentContainer: {
    paddingBottom: 20,
  },
  bannerContainer: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 6,
  },
  infoCard: {
    paddingHorizontal: 18,
    paddingTop: 8,
  },
  jobTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: JobNestColors.primaryText,
    marginBottom: 6,
    fontFamily: JobNestTypography.fontFamily,
  },
  companyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  companyIconBox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    backgroundColor: JobNestColors.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  companyName: {
    fontSize: 14,
    fontWeight: '600',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: JobNestColors.lightGreen,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  verifiedText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: JobNestColors.darkGreen,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 10,
  },
  metaText: {
    fontSize: 12.5,
    color: JobNestColors.secondaryText,
    fontWeight: '500',
    fontFamily: JobNestTypography.fontFamily,
  },
  salaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  salaryIconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: JobNestColors.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  salaryText: {
    fontSize: 16,
    fontWeight: '700',
    color: JobNestColors.primary,
    fontFamily: JobNestTypography.fontFamily,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  tagPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: JobNestColors.primaryText,
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 12,
  },
  sectionBlock: {
    marginBottom: 16,
  },
  sectionHeading: {
    fontSize: 15,
    fontWeight: '600',
    color: JobNestColors.primaryText,
    marginBottom: 6,
    fontFamily: JobNestTypography.fontFamily,
  },
  descriptionText: {
    fontSize: 13,
    color: JobNestColors.secondaryText,
    lineHeight: 20,
    fontFamily: JobNestTypography.fontFamily,
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillPill: {
    backgroundColor: JobNestColors.paleGreen,
    borderWidth: 1,
    borderColor: JobNestColors.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  skillText: {
    fontSize: 12,
    fontWeight: '600',
    color: JobNestColors.darkGreen,
    fontFamily: JobNestTypography.fontFamily,
  },
  bulletList: {
    gap: 8,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  bulletIcon: {
    marginTop: 2,
  },
  bulletText: {
    flex: 1,
    fontSize: 12.5,
    color: JobNestColors.secondaryText,
    lineHeight: 18,
    fontFamily: JobNestTypography.fontFamily,
  },
  bottomBar: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    backgroundColor: JobNestColors.white,
  },
  applyButton: {
    backgroundColor: JobNestColors.primary,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appliedButton: {
    backgroundColor: JobNestColors.darkGreen,
  },
  applyBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  applyBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: JobNestColors.white,
    fontFamily: JobNestTypography.fontFamily,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    backgroundColor: JobNestColors.white,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    width: '100%',
    maxWidth: 340,
  },
  modalSuccessCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: JobNestColors.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: JobNestColors.primaryText,
    marginBottom: 8,
  },
  modalBody: {
    fontSize: 12.5,
    color: JobNestColors.secondaryText,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 20,
  },
  modalCloseBtn: {
    backgroundColor: JobNestColors.primary,
    height: 44,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCloseBtnText: {
    color: JobNestColors.white,
    fontSize: 14,
    fontWeight: '600',
  },
});
