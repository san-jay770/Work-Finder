import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '@workapp/design-system';
import { useAppStore } from '../../src/store/useAppStore';
import { AppHeader } from '../../src/components/AppHeader';
import { JobCard } from '../../src/components/JobCard';
import { Bookmark, Compass } from 'lucide-react-native';

export default function SavedJobsScreen() {
  const router = useRouter();
  const { jobs, savedJobIds } = useAppStore();

  const savedJobs = jobs.filter((j) => savedJobIds.includes(j.id));

  return (
    <View style={styles.container}>
      <AppHeader title="Saved Jobs" />

      <FlatList
        data={savedJobs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <JobCard job={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          savedJobs.length > 0 ? (
            <View style={styles.headerInfo}>
              <Text style={styles.countText}>
                You have saved <Text style={{ fontWeight: '700', color: Colors.primaryDark }}>{savedJobs.length}</Text> jobs for later review
              </Text>
            </View>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconCircle}>
              <Bookmark size={32} color={Colors.textMuted} />
            </View>
            <Text style={styles.emptyTitle}>No saved jobs yet</Text>
            <Text style={styles.emptySubtitle}>
              Save interesting shifts, supermarket roles, or tech vacancies while browsing to compare and apply later.
            </Text>
            <TouchableOpacity
              style={styles.exploreBtn}
              onPress={() => router.push('/(worker)/explore')}
            >
              <Compass size={16} color="#FFF" />
              <Text style={styles.exploreBtnText}>Discover Opportunities</Text>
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
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxxl,
  },
  headerInfo: {
    paddingBottom: Spacing.md,
  },
  countText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.huge,
    paddingHorizontal: Spacing.xl,
  },
  emptyIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.surfaceHover,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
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
    marginBottom: Spacing.xl,
  },
  exploreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: Radius.md,
  },
  exploreBtnText: {
    color: '#FFF',
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
  },
});
