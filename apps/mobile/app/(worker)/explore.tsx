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
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { EmploymentType, WorkMode } from '@workapp/shared-types';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import { JobCard } from '../../src/components/JobCard';
import {
  Search,
  SlidersHorizontal,
  X,
  Check,
  CheckCircle2,
  MapPin,
  RefreshCw,
} from 'lucide-react-native';

const RECENT_SEARCHES = ['Tea Shop Rasipuram', 'React Native Developer', 'Supermarket Cashier', 'Delivery Salem'];

export default function ExploreScreen() {
  const { jobs, searchQuery, setSearchQuery } = useAppStore();

  // Filters State
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedType, setSelectedType] = useState<EmploymentType | null>(null);
  const [selectedMode, setSelectedMode] = useState<WorkMode | null>(null);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [maxDistance, setMaxDistance] = useState<number>(50);

  const clearFilters = () => {
    setSelectedType(null);
    setSelectedMode(null);
    setVerifiedOnly(false);
    setMaxDistance(50);
  };

  const filteredJobs = jobs.filter((j) => {
    const matchesSearch =
      searchQuery === '' ||
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (j.requiredSkills && j.requiredSkills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())));

    const matchesType = !selectedType || j.employmentType === selectedType;
    const matchesMode = !selectedMode || j.workMode === selectedMode;
    const matchesVerified = !verifiedOnly || j.isVerifiedEmployer;
    const matchesDistance = j.distanceKm === undefined || j.distanceKm <= maxDistance;

    return matchesSearch && matchesType && matchesMode && matchesVerified && matchesDistance;
  });

  return (
    <View style={styles.container}>
      <AppHeader title="Explore Jobs" />

      {/* Search Input Bar */}
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Search size={18} color={Colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by role, company, skill or city..."
            placeholderTextColor={Colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <X size={16} color={Colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          style={[styles.filterToggleBtn, showFilterModal && styles.filterToggleActive]}
          onPress={() => setShowFilterModal(!showFilterModal)}
        >
          <SlidersHorizontal
            size={18}
            color={showFilterModal ? Colors.primaryDark : Colors.textPrimary}
          />
        </TouchableOpacity>
      </View>

      {/* Filter Drawer / Panel */}
      {showFilterModal && (
        <View style={styles.filterDrawer}>
          <View style={styles.filterHeader}>
            <Text style={styles.filterTitle}>Filter Search Results</Text>
            <TouchableOpacity onPress={clearFilters}>
              <Text style={styles.clearText}>Reset</Text>
            </TouchableOpacity>
          </View>

          {/* Type Filter */}
          <Text style={styles.filterLabel}>Employment Type</Text>
          <View style={styles.pillRow}>
            {[
              { label: 'All', value: null },
              { label: 'Part-Time', value: EmploymentType.PART_TIME },
              { label: 'Full-Time', value: EmploymentType.FULL_TIME },
            ].map((opt) => (
              <TouchableOpacity
                key={opt.label}
                onPress={() => setSelectedType(opt.value)}
                style={[styles.filterPill, selectedType === opt.value && styles.filterPillActive]}
              >
                <Text
                  style={[
                    styles.filterPillText,
                    selectedType === opt.value && styles.filterPillTextActive,
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Work Mode */}
          <Text style={styles.filterLabel}>Work Mode</Text>
          <View style={styles.pillRow}>
            {[
              { label: 'All Modes', value: null },
              { label: 'On-Site', value: WorkMode.ON_SITE },
              { label: 'Hybrid', value: WorkMode.HYBRID },
              { label: 'Remote', value: WorkMode.REMOTE },
            ].map((opt) => (
              <TouchableOpacity
                key={opt.label}
                onPress={() => setSelectedMode(opt.value)}
                style={[styles.filterPill, selectedMode === opt.value && styles.filterPillActive]}
              >
                <Text
                  style={[
                    styles.filterPillText,
                    selectedMode === opt.value && styles.filterPillTextActive,
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Verified Toggle */}
          <TouchableOpacity
            style={styles.verifiedRow}
            onPress={() => setVerifiedOnly(!verifiedOnly)}
          >
            <View style={[styles.checkbox, verifiedOnly && styles.checkboxActive]}>
              {verifiedOnly && <Check size={12} color="#FFF" />}
            </View>
            <Text style={styles.verifiedLabel}>Verified employers & shops only</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Recent Search Suggestions when search is empty */}
      {searchQuery === '' && !showFilterModal && (
        <View style={styles.recentSearches}>
          <Text style={styles.recentTitle}>Trending Searches</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tagScroll}>
            {RECENT_SEARCHES.map((tag) => (
              <TouchableOpacity
                key={tag}
                onPress={() => setSearchQuery(tag)}
                style={styles.recentTag}
              >
                <Text style={styles.recentTagText}>{tag}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Search Results List */}
      <FlatList
        data={filteredJobs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <JobCard job={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.resultsCountRow}>
            <Text style={styles.resultsCount}>
              Showing <Text style={{ fontWeight: '700', color: Colors.primaryDark }}>{filteredJobs.length}</Text> opportunities
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No matching jobs found</Text>
            <Text style={styles.emptySubtitle}>
              Try relaxing your filters or searching with broader keywords like "Tea", "Cashier", or "Software".
            </Text>
            <TouchableOpacity onPress={clearFilters} style={styles.resetBtn}>
              <RefreshCw size={14} color={Colors.primary} />
              <Text style={styles.resetBtnText}>Clear All Filters</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  searchSection: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    gap: 10,
    backgroundColor: '#FFFFFF',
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
  },
  filterToggleBtn: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceHover,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterToggleActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  filterDrawer: {
    backgroundColor: Colors.surfaceCard,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    gap: Spacing.xs,
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  filterTitle: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  clearText: {
    fontSize: 12,
    color: Colors.danger,
    fontWeight: '600',
  },
  filterLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginTop: 4,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  filterPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceHover,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterPillActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  filterPillText: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  filterPillTextActive: {
    color: Colors.primaryDark,
    fontWeight: '700',
  },
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: Colors.borderStrong,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  verifiedLabel: {
    fontSize: 12,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  recentSearches: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  recentTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  tagScroll: {
    gap: 8,
  },
  recentTag: {
    backgroundColor: Colors.surfaceHover,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  recentTagText: {
    fontSize: 12,
    color: Colors.textPrimary,
  },
  resultsCountRow: {
    paddingVertical: Spacing.sm,
  },
  resultsCount: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxxl,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.huge,
    paddingHorizontal: Spacing.xl,
  },
  emptyTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: Spacing.lg,
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.primaryLight,
    borderRadius: Radius.md,
  },
  resetBtnText: {
    fontSize: 12,
    color: Colors.primaryDark,
    fontWeight: '600',
  },
});
