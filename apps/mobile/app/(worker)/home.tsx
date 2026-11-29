import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { EmploymentType } from '@workapp/shared-types';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import { JobCard } from '../../src/components/JobCard';
import {
  Search,
  MapPin,
  Sparkles,
  SlidersHorizontal,
  ChevronRight,
  TrendingUp,
  Clock,
  Briefcase,
} from 'lucide-react-native';

const CATEGORY_CHIPS = ['All', 'Tea Shop', 'Supermarket', 'IT & Software', 'Delivery', 'Bakery'];

export default function WorkerHomeScreen() {
  const router = useRouter();
  const { user, workerProfile, jobs, searchQuery, setSearchQuery, selectedCategory, setSelectedCategory } =
    useAppStore();

  const [activeChip, setActiveChip] = useState('All');

  // Filter jobs based on search & category
  const filteredJobs = jobs.filter((j) => {
    const matchesSearch =
      searchQuery === '' ||
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.city.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      activeChip === 'All' || j.businessCategory.toLowerCase() === activeChip.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  const recommendedJobs = filteredJobs.filter((j) => (j.matchScore || 0) >= 85);
  const partTimeJobs = filteredJobs.filter((j) => j.employmentType === EmploymentType.PART_TIME);
  const fullTimeJobs = filteredJobs.filter((j) => j.employmentType === EmploymentType.FULL_TIME);

  const handleChipPress = (chip: string) => {
    setActiveChip(chip);
    setSelectedCategory(chip === 'All' ? null : chip);
  };

  return (
    <View style={styles.container}>
      {/* Top Header with Role Switcher & Notification Badge */}
      <AppHeader />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* User Greeting & Profile Completion */}
        <View style={styles.greetingSection}>
          <View style={styles.greetingMeta}>
            <Text style={styles.welcomeText}>Vanakkam, {workerProfile?.fullName || user?.name || 'Worker'} 👋</Text>
            <View style={styles.locationRow}>
              <MapPin size={13} color={Colors.primary} />
              <Text style={styles.locationText}>{workerProfile?.location || 'Rasipuram, Tamil Nadu'}</Text>
            </View>
          </View>

          {/* Profile Progress Pill */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push('/(worker)/profile')}
            style={styles.profileProgressCard}
          >
            <View style={styles.profileCircle}>
              <Text style={styles.profileCircleText}>{workerProfile?.profileCompletionPercentage || 92}%</Text>
            </View>
            <View>
              <Text style={styles.profileProgressTitle}>Profile Match</Text>
              <Text style={styles.profileProgressSub}>High visibility</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Search Bar & Filter Button */}
        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Search size={18} color={Colors.textSecondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search tea shops, software, supermarket..."
              placeholderTextColor={Colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity
            style={styles.filterBtn}
            onPress={() => router.push('/(worker)/explore')}
          >
            <SlidersHorizontal size={18} color={Colors.primaryDark} />
          </TouchableOpacity>
        </View>

        {/* Category Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {CATEGORY_CHIPS.map((chip) => {
            const isActive = activeChip === chip;
            return (
              <TouchableOpacity
                key={chip}
                onPress={() => handleChipPress(chip)}
                style={[styles.catChip, isActive && styles.catChipActive]}
              >
                <Text style={[styles.catChipText, isActive && styles.catChipTextActive]}>{chip}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Personalized Recommended Section */}
        <View style={styles.sectionHeaderRow}>
          <View style={styles.sectionTitleWrap}>
            <Sparkles size={18} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Recommended For You</Text>
          </View>
          <TouchableOpacity onPress={() => router.push('/(worker)/explore')}>
            <Text style={styles.viewAllText}>View all</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.personalizeSub}>
          Matches your evening schedule (5 PM - 10 PM) and Rasipuram location preferences.
        </Text>

        <View style={styles.jobsList}>
          {recommendedJobs.slice(0, 2).map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </View>

        {/* Nearby Geolocation Banner (PostGIS discovery) */}
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={() => router.push('/(worker)/nearby')}
          style={styles.nearbyBanner}
        >
          <View style={styles.nearbyBannerContent}>
            <View style={styles.nearbyIconBox}>
              <MapPin size={22} color={Colors.primaryDark} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.nearbyBannerTitle}>Discover Nearby Local Jobs</Text>
              <Text style={styles.nearbyBannerSub}>
                Find vacancies within 1 to 15 km of your current location.
              </Text>
            </View>
            <ChevronRight size={20} color={Colors.primaryDark} />
          </View>
        </TouchableOpacity>

        {/* Part-Time & Shift Jobs */}
        <View style={styles.sectionHeaderRow}>
          <View style={styles.sectionTitleWrap}>
            <Clock size={18} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Part-Time & Daily Shifts</Text>
          </View>
          <Text style={styles.countBadge}>{partTimeJobs.length} active</Text>
        </View>

        <View style={styles.jobsList}>
          {partTimeJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </View>

        {/* Full-Time & Professional Corporate */}
        <View style={styles.sectionHeaderRow}>
          <View style={styles.sectionTitleWrap}>
            <Briefcase size={18} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Full-Time & Corporate Jobs</Text>
          </View>
          <Text style={styles.countBadge}>{fullTimeJobs.length} active</Text>
        </View>

        <View style={styles.jobsList}>
          {fullTimeJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </View>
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
  greetingSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.xs,
  },
  greetingMeta: {
    gap: 4,
  },
  welcomeText: {
    fontSize: Typography.fontSize.xl,
    fontWeight: '800',
    color: Colors.textPrimary,
    fontFamily: Typography.fontFamily,
    letterSpacing: -0.3,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  profileProgressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: Radius.md,
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
  },
  profileCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileCircleText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '800',
  },
  profileProgressTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  profileProgressSub: {
    fontSize: 10,
    color: Colors.primaryDark,
    opacity: 0.8,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceHover,
    borderRadius: Radius.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: Typography.fontSize.sm,
    color: Colors.textPrimary,
    fontFamily: Typography.fontFamily,
  },
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryScroll: {
    gap: 8,
    paddingVertical: 2,
  },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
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
    fontSize: Typography.fontSize.xs,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  catChipTextActive: {
    color: Colors.primaryDark,
    fontWeight: '700',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  sectionTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  viewAllText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: '600',
    color: Colors.primary,
  },
  countBadge: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  personalizeSub: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    marginTop: -8,
    marginBottom: Spacing.xs,
  },
  jobsList: {
    gap: Spacing.xs,
  },
  nearbyBanner: {
    backgroundColor: '#F0FDF4',
    borderWidth: 1.5,
    borderColor: Colors.primaryBorder,
    borderRadius: Radius.card,
    padding: Spacing.md,
    marginVertical: Spacing.xs,
  },
  nearbyBannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  nearbyIconBox: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nearbyBannerTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  nearbyBannerSub: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
  },
});
