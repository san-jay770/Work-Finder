import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  Bell,
  PlusCircle,
  Briefcase,
  Users,
  UserCheck,
  ChevronRight,
  Eye,
  CheckCircle,
  Home,
  FileCheck,
  Building2,
  User,
  Sparkles,
} from 'lucide-react-native';
import { JobNestStatusBar } from '../../src/jobnest/JobNestStatusBar';
import { JobNestLogo } from '../../src/jobnest/JobNestLogo';
import { ScreenNavigatorModal } from '../../src/jobnest/ScreenNavigatorModal';
import { JobNestColors, JobNestTypography } from '../../src/jobnest/JobNestTheme';
import { JobNestContainer } from '../../src/jobnest/JobNestContainer';

export default function EmployerHomeScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'home' | 'my-jobs' | 'candidates' | 'profile'>('home');
  const [shortlisted, setShortlisted] = useState<string[]>([]);

  const toggleShortlist = (id: string) => {
    if (shortlisted.includes(id)) {
      setShortlisted(shortlisted.filter((i) => i !== id));
    } else {
      setShortlisted([...shortlisted, id]);
    }
  };

  const applications = [
    {
      id: '1',
      name: 'Rohit Kumar',
      role: 'Sales Associate · Part-Time',
      time: 'Applied 2 hours ago',
      avatar: 'RK',
      avatarBg: '#E0E7FF',
      avatarColor: '#3730A3',
    },
    {
      id: '2',
      name: 'Priya S',
      role: 'Cashier · Part-Time',
      time: 'Applied 4 hours ago',
      avatar: 'PS',
      avatarBg: '#DCFCE7',
      avatarColor: '#065F46',
    },
    {
      id: '3',
      name: 'Karthik R',
      role: 'Store Helper · Part-Time',
      time: 'Applied 6 hours ago',
      avatar: 'KR',
      avatarBg: '#FEF3C7',
      avatarColor: '#92400E',
    },
  ];

  return (
    <JobNestContainer disableHorizontalPadding>
      <JobNestStatusBar />
      <ScreenNavigatorModal />

      {/* Top Header */}
      <View style={styles.topHeader}>
        <JobNestLogo size="sm" />
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconCircle} activeOpacity={0.7}>
            <Bell size={18} color={JobNestColors.primaryText} />
            <View style={styles.bellBadge} />
          </TouchableOpacity>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>A</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Business Profile Info */}
        <View style={styles.profileBadge}>
          <View style={styles.storeLogoBox}>
            <Building2 size={20} color={JobNestColors.primary} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.businessName}>ABC Retail Store</Text>
            <View style={styles.tagBadge}>
              <Text style={styles.tagBadgeText}>Employer Account</Text>
            </View>
          </View>
        </View>

        {/* Main Green Action Card: Post Jobs & Hire Talent */}
        <View style={styles.actionCard}>
          <View style={styles.actionCardTop}>
            <View style={styles.actionCardText}>
              <Text style={styles.actionCardTitle}>Post Jobs & Hire Talent</Text>
              <Text style={styles.actionCardDesc}>
                Find the right people for your business.
              </Text>
            </View>
            <View style={styles.actionCardIconWrap}>
              <Sparkles size={24} color={JobNestColors.white} />
            </View>
          </View>

          <View style={styles.actionBtnsRow}>
            <TouchableOpacity style={styles.postJobBtn} activeOpacity={0.85}>
              <PlusCircle size={16} color={JobNestColors.primary} />
              <Text style={styles.postJobBtnText}>Post Job</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickPostBtn} activeOpacity={0.85}>
              <Text style={styles.quickPostBtnText}>Quick Post</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Dashboard Metrics: 3 Stat Cards */}
        <View style={styles.metricsRow}>
          <View style={styles.metricCard}>
            <View style={[styles.metricIconWrap, { backgroundColor: '#E7F6EE' }]}>
              <Briefcase size={16} color={JobNestColors.primary} />
            </View>
            <Text style={styles.metricNumber}>12</Text>
            <Text style={styles.metricLabel}>Active Jobs</Text>
          </View>

          <View style={styles.metricCard}>
            <View style={[styles.metricIconWrap, { backgroundColor: '#EFF6FF' }]}>
              <Users size={16} color="#2563EB" />
            </View>
            <Text style={styles.metricNumber}>28</Text>
            <Text style={styles.metricLabel}>Applications</Text>
          </View>

          <View style={styles.metricCard}>
            <View style={[styles.metricIconWrap, { backgroundColor: '#FEF3C7' }]}>
              <UserCheck size={16} color="#D97706" />
            </View>
            <Text style={styles.metricNumber}>5</Text>
            <Text style={styles.metricLabel}>Hired</Text>
          </View>
        </View>

        {/* Recent Applications Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Applications</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.viewAllText}>View All →</Text>
          </TouchableOpacity>
        </View>

        {/* Candidates List */}
        <View style={styles.candidatesList}>
          {applications.map((cand) => {
            const isShort = shortlisted.includes(cand.id);
            return (
              <View key={cand.id} style={styles.candidateCard}>
                <View style={styles.candidateTop}>
                  <View
                    style={[
                      styles.candidateAvatar,
                      { backgroundColor: cand.avatarBg },
                    ]}
                  >
                    <Text
                      style={[
                        styles.candidateAvatarText,
                        { color: cand.avatarColor },
                      ]}
                    >
                      {cand.avatar}
                    </Text>
                  </View>

                  <View style={styles.candidateInfo}>
                    <Text style={styles.candidateName}>{cand.name}</Text>
                    <Text style={styles.candidateRole}>{cand.role}</Text>
                    <Text style={styles.candidateTime}>{cand.time}</Text>
                  </View>
                </View>

                {/* Candidate Action Buttons */}
                <View style={styles.candidateActions}>
                  <TouchableOpacity style={styles.viewBtn} activeOpacity={0.7}>
                    <Eye size={13} color={JobNestColors.secondaryText} />
                    <Text style={styles.viewBtnText}>View</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => toggleShortlist(cand.id)}
                    style={[styles.shortlistBtn, isShort && styles.shortlistBtnActive]}
                    activeOpacity={0.8}
                  >
                    <CheckCircle
                      size={13}
                      color={isShort ? JobNestColors.white : JobNestColors.primary}
                    />
                    <Text
                      style={[
                        styles.shortlistBtnText,
                        isShort && styles.shortlistBtnTextActive,
                      ]}
                    >
                      {isShort ? 'Shortlisted' : 'Shortlist'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* 4 Bottom Navigation Tabs (Height 64px) */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navTab}
          onPress={() => setActiveTab('home')}
        >
          <Home
            size={20}
            color={activeTab === 'home' ? JobNestColors.primary : JobNestColors.secondaryText}
          />
          <Text
            style={[
              styles.navLabel,
              activeTab === 'home' && styles.navLabelActive,
            ]}
          >
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navTab}
          onPress={() => setActiveTab('my-jobs')}
        >
          <Briefcase
            size={20}
            color={activeTab === 'my-jobs' ? JobNestColors.primary : JobNestColors.secondaryText}
          />
          <Text
            style={[
              styles.navLabel,
              activeTab === 'my-jobs' && styles.navLabelActive,
            ]}
          >
            My Jobs
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navTab}
          onPress={() => setActiveTab('candidates')}
        >
          <Users
            size={20}
            color={activeTab === 'candidates' ? JobNestColors.primary : JobNestColors.secondaryText}
          />
          <Text
            style={[
              styles.navLabel,
              activeTab === 'candidates' && styles.navLabelActive,
            ]}
          >
            Candidates
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navTab}
          onPress={() => setActiveTab('profile')}
        >
          <User
            size={20}
            color={activeTab === 'profile' ? JobNestColors.primary : JobNestColors.secondaryText}
          />
          <Text
            style={[
              styles.navLabel,
              activeTab === 'profile' && styles.navLabelActive,
            ]}
          >
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </JobNestContainer>
  );
}

const styles = StyleSheet.create({
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 12,
    backgroundColor: JobNestColors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  bellBadge: {
    position: 'absolute',
    top: 7,
    right: 8,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: JobNestColors.primary,
  },
  avatarCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: JobNestColors.paleGreen,
    borderWidth: 1.5,
    borderColor: JobNestColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '700',
    color: JobNestColors.primary,
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 30,
  },
  profileBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
    padding: 12,
    borderRadius: 12,
    backgroundColor: JobNestColors.paleGreen,
    borderWidth: 1,
    borderColor: JobNestColors.border,
  },
  storeLogoBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: JobNestColors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  businessName: {
    fontSize: 15,
    fontWeight: '700',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  tagBadge: {
    alignSelf: 'flex-start',
    backgroundColor: JobNestColors.lightGreen,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 2,
  },
  tagBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: JobNestColors.darkGreen,
  },
  actionCard: {
    backgroundColor: JobNestColors.primary,
    borderRadius: 14,
    padding: 18,
    marginBottom: 18,
  },
  actionCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  actionCardText: {
    flex: 1,
  },
  actionCardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: JobNestColors.white,
    marginBottom: 4,
    fontFamily: JobNestTypography.fontFamily,
  },
  actionCardDesc: {
    fontSize: 12,
    color: '#D1FAE5',
    lineHeight: 16,
    fontFamily: JobNestTypography.fontFamily,
  },
  actionCardIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtnsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  postJobBtn: {
    flex: 1,
    height: 42,
    backgroundColor: JobNestColors.white,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  postJobBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: JobNestColors.primary,
  },
  quickPostBtn: {
    flex: 1,
    height: 42,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickPostBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: JobNestColors.white,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  metricCard: {
    flex: 1,
    backgroundColor: JobNestColors.white,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: JobNestColors.cardBorder,
    alignItems: 'center',
    shadowColor: 'rgba(20, 50, 35, 0.04)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  metricIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  metricNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  metricLabel: {
    fontSize: 11,
    color: JobNestColors.secondaryText,
    marginTop: 2,
    fontFamily: JobNestTypography.fontFamily,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  viewAllText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: JobNestColors.primary,
    fontFamily: JobNestTypography.fontFamily,
  },
  candidatesList: {
    gap: 12,
  },
  candidateCard: {
    backgroundColor: JobNestColors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: JobNestColors.cardBorder,
    padding: 14,
    shadowColor: 'rgba(20, 50, 35, 0.04)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  candidateTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  candidateAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  candidateAvatarText: {
    fontSize: 14,
    fontWeight: '700',
  },
  candidateInfo: {
    flex: 1,
  },
  candidateName: {
    fontSize: 14.5,
    fontWeight: '700',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  candidateRole: {
    fontSize: 12,
    color: JobNestColors.secondaryText,
    marginTop: 2,
    fontFamily: JobNestTypography.fontFamily,
  },
  candidateTime: {
    fontSize: 11,
    color: JobNestColors.mutedText,
    marginTop: 2,
  },
  candidateActions: {
    flexDirection: 'row',
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 10,
  },
  viewBtn: {
    flex: 1,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  viewBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: JobNestColors.secondaryText,
  },
  shortlistBtn: {
    flex: 1,
    height: 36,
    borderRadius: 8,
    backgroundColor: JobNestColors.paleGreen,
    borderWidth: 1,
    borderColor: JobNestColors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  shortlistBtnActive: {
    backgroundColor: JobNestColors.primary,
  },
  shortlistBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: JobNestColors.primary,
  },
  shortlistBtnTextActive: {
    color: JobNestColors.white,
  },
  bottomNav: {
    height: 64,
    backgroundColor: JobNestColors.white,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 12,
  },
  navTab: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  navLabel: {
    fontSize: 10.5,
    fontWeight: '500',
    color: JobNestColors.secondaryText,
    marginTop: 4,
    fontFamily: JobNestTypography.fontFamily,
  },
  navLabelActive: {
    color: JobNestColors.primary,
    fontWeight: '700',
  },
});
