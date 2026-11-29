import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  Search,
  MapPin,
  Bell,
  Heart,
  Briefcase,
  CheckCircle2,
  Clock,
  Sparkles,
  Compass,
  FileText,
  MessageSquare,
  User,
  Home,
  ChevronRight,
  IndianRupee,
  Building2,
} from 'lucide-react-native';
import { JobNestStatusBar } from '../../src/jobnest/JobNestStatusBar';
import { JobNestLogo } from '../../src/jobnest/JobNestLogo';
import { LaptopWorkerIllustration } from '../../src/jobnest/Illustrations';
import { ScreenNavigatorModal } from '../../src/jobnest/ScreenNavigatorModal';
import { JobNestColors, JobNestTypography } from '../../src/jobnest/JobNestTheme';
import { JobNestContainer } from '../../src/jobnest/JobNestContainer';
import { useJobNest } from '../../src/jobnest/JobNestContext';

export default function CandidateHomeScreen() {
  const router = useRouter();
  const { preferences } = useJobNest();

  const [activeTab, setActiveTab] = useState<'home' | 'apps' | 'messages' | 'profile'>('home');
  const [selectedCategory, setSelectedCategory] = useState<'Recommended' | 'Nearby' | 'Part-Time' | 'Full-Time'>('Recommended');
  const [savedJobs, setSavedJobs] = useState<string[]>(['1']);

  const userLocation = preferences.preferredLocation || 'Coimbatore';
  const isPartTimePref = preferences.jobType === 'part-time';

  const toggleSave = (id: string) => {
    if (savedJobs.includes(id)) {
      setSavedJobs(savedJobs.filter((j) => j !== id));
    } else {
      setSavedJobs([...savedJobs, id]);
    }
  };

  const categories: Array<'Recommended' | 'Nearby' | 'Part-Time' | 'Full-Time'> = [
    'Recommended',
    'Nearby',
    'Part-Time',
    'Full-Time',
  ];

  const featuredJobs = [
    {
      id: '1',
      title: 'Software Developer',
      company: 'TechNova Solutions',
      location: userLocation,
      type: 'Full-time',
      salary: '₹4.5 LPA – ₹7 LPA',
      experience: '1–3 Years',
      badge: 'High Match',
      badgeType: 'high',
      isVerified: true,
      logoColor: '#2563EB',
      logoLetter: 'TN',
    },
    {
      id: '2',
      title: 'Sales Executive (Part-Time)',
      company: 'GreenMart Supermarket',
      location: userLocation,
      type: 'Part-time',
      salary: '₹300 – ₹450/day',
      experience: 'Fresher',
      badge: 'New',
      badgeType: 'new',
      isVerified: true,
      logoColor: '#059669',
      logoLetter: 'GM',
    },
    {
      id: '3',
      title: 'Store Assistant / Billing',
      company: 'Sri Murugan Bakery',
      location: 'Rasipuram, Nearby',
      type: 'Part-time',
      salary: '₹350/day (5 PM - 10 PM)',
      experience: 'Students welcome',
      badge: 'Nearby',
      badgeType: 'nearby',
      isVerified: true,
      logoColor: '#D97706',
      logoLetter: 'MB',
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
            <Text style={styles.avatarText}>RS</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Search Bar & Location Selector */}
        <View style={styles.searchSection}>
          <View style={styles.searchBar}>
            <Search size={18} color={JobNestColors.mutedText} />
            <TextInput
              placeholder="Search jobs, companies, or skills..."
              placeholderTextColor={JobNestColors.mutedText}
              style={styles.searchInput}
            />
          </View>

          <TouchableOpacity style={styles.locationRow} activeOpacity={0.8}>
            <MapPin size={15} color={JobNestColors.primary} />
            <Text style={styles.locationText}>{userLocation}</Text>
            <ChevronRight size={14} color={JobNestColors.secondaryText} />
          </TouchableOpacity>
        </View>

        {/* Hero Card */}
        <View style={styles.heroBanner}>
          <View style={styles.heroLeft}>
            <Text style={styles.heroTitle}>Your next opportunity is here!</Text>
            <Text style={styles.heroSubtitle}>
              Explore jobs that match your skills, experience and goals.
            </Text>
          </View>
          <View style={styles.heroRight}>
            <LaptopWorkerIllustration />
          </View>
        </View>

        {/* Quick Category Cards (Icon on Top, Label Below as in Reference Image) */}
        <View style={styles.categoryRow}>
          {[
            { id: 'Recommended', label: 'Recommended', icon: Sparkles },
            { id: 'Nearby', label: 'Nearby', icon: Compass },
            { id: 'Part-Time', label: 'Part-Time', icon: Clock },
            { id: 'Full-Time', label: 'Full-Time', icon: Briefcase },
          ].map((item) => {
            const isActive = selectedCategory === item.id;
            const IconComp = item.icon;
            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.8}
                onPress={() => setSelectedCategory(item.id as any)}
                style={[styles.categoryCard, isActive && styles.categoryCardActive]}
              >
                <View
                  style={[
                    styles.categoryIconCircle,
                    isActive && styles.categoryIconCircleActive,
                  ]}
                >
                  <IconComp
                    size={16}
                    color={isActive ? JobNestColors.primary : JobNestColors.secondaryText}
                  />
                </View>
                <Text
                  numberOfLines={1}
                  style={[styles.categoryText, isActive && styles.categoryTextActive]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Featured Jobs Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {selectedCategory === 'Recommended'
              ? isPartTimePref
                ? 'Recommended Part-Time Opportunities'
                : 'Featured Jobs for You'
              : `${selectedCategory} Jobs`}
          </Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.viewAllText}>View All →</Text>
          </TouchableOpacity>
        </View>

        {/* Job Cards */}
        <View style={styles.jobsList}>
          {featuredJobs.map((job) => {
            const isSaved = savedJobs.includes(job.id);
            return (
              <TouchableOpacity
                key={job.id}
                activeOpacity={0.9}
                onPress={() => router.push('/(jobnest)/job-details')}
                style={styles.jobCard}
              >
                <View style={styles.cardTopRow}>
                  <View style={styles.cardHeaderLeft}>
                    <View style={[styles.companyLogo, { backgroundColor: job.logoColor }]}>
                      <Text style={styles.companyLogoText}>{job.logoLetter}</Text>
                    </View>
                    <View style={styles.titleInfo}>
                      <Text style={styles.jobCardTitle}>{job.title}</Text>
                      <View style={styles.companyRow}>
                        <Text style={styles.companyNameText}>{job.company}</Text>
                        {job.isVerified && (
                          <CheckCircle2 size={13} color={JobNestColors.primary} fill="#E7F6EE" />
                        )}
                      </View>
                    </View>
                  </View>

                  {/* High Match / New Badge */}
                  <View
                    style={[
                      styles.matchBadge,
                      job.badgeType === 'high' && styles.highMatchBadge,
                      job.badgeType === 'new' && styles.newMatchBadge,
                      job.badgeType === 'nearby' && styles.nearbyMatchBadge,
                    ]}
                  >
                    <Text
                      style={[
                        styles.matchBadgeText,
                        job.badgeType === 'high' && styles.highMatchText,
                        job.badgeType === 'new' && styles.newMatchText,
                        job.badgeType === 'nearby' && styles.nearbyMatchText,
                      ]}
                    >
                      {job.badge}
                    </Text>
                  </View>
                </View>

                {/* Job Meta Information */}
                <View style={styles.cardMetaRow}>
                  <View style={styles.metaItem}>
                    <MapPin size={13} color={JobNestColors.secondaryText} />
                    <Text style={styles.metaLabel}>{job.location}</Text>
                  </View>
                  <Text style={styles.metaDot}>•</Text>
                  <View style={styles.metaItem}>
                    <Briefcase size={13} color={JobNestColors.secondaryText} />
                    <Text style={styles.metaLabel}>{job.type}</Text>
                  </View>
                  <Text style={styles.metaDot}>•</Text>
                  <View style={styles.metaItem}>
                    <Clock size={13} color={JobNestColors.secondaryText} />
                    <Text style={styles.metaLabel}>{job.experience}</Text>
                  </View>
                </View>

                {/* Card Footer: Salary & Save Button */}
                <View style={styles.cardBottomRow}>
                  <View style={styles.salaryWrap}>
                    <IndianRupee size={15} color={JobNestColors.primary} />
                    <Text style={styles.salaryValue}>{job.salary}</Text>
                  </View>

                  <TouchableOpacity
                    onPress={() => toggleSave(job.id)}
                    style={styles.saveBtn}
                    activeOpacity={0.7}
                  >
                    <Heart
                      size={18}
                      color={isSaved ? '#EF4444' : JobNestColors.secondaryText}
                      fill={isSaved ? '#EF4444' : 'none'}
                    />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Recently Posted Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recently Posted</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.viewAllText}>View All →</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.recentJobCard}
          activeOpacity={0.9}
          onPress={() => router.push('/(jobnest)/job-details')}
        >
          <View style={styles.recentLogo}>
            <Building2 size={20} color={JobNestColors.primary} />
          </View>
          <View style={styles.recentInfo}>
            <Text style={styles.recentTitle}>Frontend Developer (React Native)</Text>
            <Text style={styles.recentCompany}>CloudScale Technologies • 2h ago</Text>
            <Text style={styles.recentSalary}>₹6 LPA – ₹8.5 LPA</Text>
          </View>
          <ChevronRight size={18} color={JobNestColors.secondaryText} />
        </TouchableOpacity>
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
          onPress={() => setActiveTab('apps')}
        >
          <FileText
            size={20}
            color={activeTab === 'apps' ? JobNestColors.primary : JobNestColors.secondaryText}
          />
          <Text
            style={[
              styles.navLabel,
              activeTab === 'apps' && styles.navLabelActive,
            ]}
          >
            Applications
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navTab}
          onPress={() => setActiveTab('messages')}
        >
          <MessageSquare
            size={20}
            color={activeTab === 'messages' ? JobNestColors.primary : JobNestColors.secondaryText}
          />
          <Text
            style={[
              styles.navLabel,
              activeTab === 'messages' && styles.navLabelActive,
            ]}
          >
            Messages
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
    fontSize: 13,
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
  searchSection: {
    marginBottom: 14,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: 10,
    backgroundColor: JobNestColors.inputBackground,
    borderWidth: 1,
    borderColor: JobNestColors.border,
    paddingHorizontal: 12,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    paddingLeft: 4,
  },
  locationText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  heroBanner: {
    flexDirection: 'row',
    backgroundColor: JobNestColors.primary,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  heroLeft: {
    flex: 1,
    paddingRight: 8,
  },
  heroTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: JobNestColors.white,
    lineHeight: 22,
    marginBottom: 4,
    fontFamily: JobNestTypography.fontFamily,
  },
  heroSubtitle: {
    fontSize: 11.5,
    color: '#D1FAE5',
    lineHeight: 16,
    fontFamily: JobNestTypography.fontFamily,
  },
  heroRight: {
    width: 90,
    height: 90,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 18,
  },
  categoryCard: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 2,
    borderRadius: 12,
    backgroundColor: JobNestColors.white,
    borderWidth: 1,
    borderColor: JobNestColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryCardActive: {
    backgroundColor: JobNestColors.paleGreen,
    borderColor: JobNestColors.primary,
    borderWidth: 1.5,
  },
  categoryIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  categoryIconCircleActive: {
    backgroundColor: JobNestColors.lightGreen,
  },
  categoryText: {
    fontSize: 10.5,
    fontWeight: '500',
    color: JobNestColors.secondaryText,
    fontFamily: JobNestTypography.fontFamily,
    textAlign: 'center',
  },
  categoryTextActive: {
    color: JobNestColors.darkGreen,
    fontWeight: '700',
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
  jobsList: {
    gap: 12,
    marginBottom: 20,
  },
  jobCard: {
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
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  companyLogo: {
    width: 38,
    height: 38,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  companyLogoText: {
    fontSize: 14,
    fontWeight: '700',
    color: JobNestColors.white,
  },
  titleInfo: {
    flex: 1,
  },
  jobCardTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: JobNestColors.primaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  companyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  companyNameText: {
    fontSize: 12,
    color: JobNestColors.secondaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  matchBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  matchBadgeText: {
    fontSize: 10.5,
    fontWeight: '700',
    fontFamily: JobNestTypography.fontFamily,
  },
  highMatchBadge: {
    backgroundColor: '#E7F6EE',
  },
  highMatchText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: JobNestColors.primary,
  },
  newMatchBadge: {
    backgroundColor: '#EFF6FF',
  },
  newMatchText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#2563EB',
  },
  nearbyMatchBadge: {
    backgroundColor: '#FEF3C7',
  },
  nearbyMatchText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#D97706',
  },
  cardMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  metaLabel: {
    fontSize: 11.5,
    color: JobNestColors.secondaryText,
    fontFamily: JobNestTypography.fontFamily,
  },
  metaDot: {
    fontSize: 12,
    color: JobNestColors.mutedText,
  },
  cardBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 10,
  },
  salaryWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  salaryValue: {
    fontSize: 14,
    fontWeight: '700',
    color: JobNestColors.primary,
    fontFamily: JobNestTypography.fontFamily,
  },
  saveBtn: {
    padding: 4,
  },
  recentJobCard: {
    backgroundColor: JobNestColors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: JobNestColors.border,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  recentLogo: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: JobNestColors.paleGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recentInfo: {
    flex: 1,
  },
  recentTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: JobNestColors.primaryText,
  },
  recentCompany: {
    fontSize: 11.5,
    color: JobNestColors.secondaryText,
    marginTop: 2,
  },
  recentSalary: {
    fontSize: 12,
    fontWeight: '700',
    color: JobNestColors.primary,
    marginTop: 2,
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
